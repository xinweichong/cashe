import { useQuery } from '@tanstack/react-query';
import { Plus, TriangleAlert } from 'lucide-react';
import { api } from '@/api/client';
import { PageCard } from '@/components/ui/cards';
import { Button } from '@/components/ui/button';
import { SelectableRow } from '@/components/ui/selectable-row';
import { StatusDot } from '@/components/ui/StatusDot';
import { cn, formatCurrency, formatShortDate, minorToMajor } from '@/lib/utils';
import { useState } from 'react';
import { SubscriptionForm } from './SubscriptionForm';
import { FREQUENCY_LABELS } from '@/lib/subscriptionFrequency';
import { MONEY_TONE_CLASS } from '@/lib/moneyTone';

interface SubscriptionsSectionProps {
  selectedSubId: number | null;
  onSelectSub: (id: number) => void;
}

export function SubscriptionsSection({ selectedSubId, onSelectSub }: SubscriptionsSectionProps) {
  const [showForm, setShowForm] = useState(false);

  const { data, refetch } = useQuery({
    queryKey: ['subscriptions'],
    queryFn: () => api.getSubscriptions(),
    staleTime: 30_000,
  });
  const { data: review } = useQuery({
    queryKey: ['subscription-review'],
    queryFn: () => api.getSubscriptionReviewV2(),
    staleTime: 30_000,
  });

  const subs = data?.subscriptions ?? [];
  const summary = data?.summary;
  const hasReviewItems = !!review && (review.price_changes.length > 0 || review.annual_renewals.length > 0);

  return (
    <>
      {hasReviewItems && (
        <PageCard title="Needs attention" contentClassName="p-0">
          <div className="space-y-3">
            {review!.price_changes.map((change) => (
              <SelectableRow
                key={`price-${change.subscription_id}`}
                onClick={() => onSelectSub(change.subscription_id)}
                className="flex-col items-start gap-0.5"
              >
                <p className="font-medium text-foreground">{change.label} price changed</p>
                <p className="text-xs text-muted">
                  {formatCurrency(minorToMajor(change.old_amount.minor_units, change.old_amount.currency), change.old_amount.currency)} →{' '}
                  {formatCurrency(minorToMajor(change.new_amount.minor_units, change.new_amount.currency), change.new_amount.currency)}
                  {' · '}
                  {change.annualized_impact.minor_units >= 0 ? '+' : '−'}
                  {formatCurrency(Math.abs(change.annualized_impact.minor_units) / 100, change.annualized_impact.currency)}/year
                </p>
              </SelectableRow>
            ))}
            {review!.annual_renewals.map((renewal) => (
              <SelectableRow
                key={`renewal-${renewal.subscription_id}`}
                onClick={() => onSelectSub(renewal.subscription_id)}
                className="flex-col items-start gap-0.5"
              >
                <p className="font-medium text-foreground">{renewal.label} renews soon</p>
                <p className="text-xs text-muted">
                  {renewal.renewal_date} · in {renewal.days_until_renewal} day{renewal.days_until_renewal === 1 ? '' : 's'}
                </p>
              </SelectableRow>
            ))}
          </div>
        </PageCard>
      )}
      <PageCard
        title="Subscriptions"
        contentClassName="p-0"
        action={
          <div className="flex items-center gap-2">
            {summary && (summary.estimated_count > 0 ? (
              <span
                className={cn('text-sm font-semibold tabular-nums', MONEY_TONE_CLASS.estimate)}
                title="Estimated from the subscription amounts; no charges matched yet"
              >
                ≈ {formatCurrency(summary.total_monthly_sgd)}/mo
                <span className="sr-only">, estimated from the subscription amounts; no charges matched yet</span>
              </span>
            ) : (
              <span className="text-sm font-semibold text-teal tabular-nums">
                {formatCurrency(summary.total_monthly_sgd)}/mo
              </span>
            ))}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowForm(true)}
              aria-label="Add subscription"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        }
      >
        {summary && summary.possibly_cancelled_count > 0 && (
          <p className="flex items-center gap-1.5 px-4 pt-3 pb-2 text-xs text-warning">
            <TriangleAlert className="w-3.5 h-3.5 shrink-0" aria-hidden />{summary.possibly_cancelled_count} subscription
            {summary.possibly_cancelled_count === 1 ? '' : 's'} may have been cancelled
          </p>
        )}
        <div>
          {subs.map((sub) => {
            const selected = selectedSubId === sub.id;
            // On the teal selection, secondary text follows on-teal.
            const muted = selected ? 'text-on-teal/80' : 'text-muted';
            return (
            <SelectableRow
              key={sub.id}
              onClick={() => onSelectSub(sub.id)}
              selected={selected}
              className="justify-between"
            >
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-sm font-medium truncate">
                  {sub.label ?? sub.merchant}
                </span>
                <div className={`flex items-center gap-2 flex-wrap text-xs ${muted}`}>
                  <span>{FREQUENCY_LABELS[sub.frequency]}</span>
                  {sub.status === 'possibly_cancelled' && (
                    <StatusDot
                      tone="active"
                      label={`Check${(() => {
                        const overdue = review?.overdue.find((o) => o.subscription_id === sub.id);
                        return overdue ? ` · ${overdue.days_since_last_charge}d since last charge` : '';
                      })()}`}
                    />
                  )}
                  {sub.status === 'paused' && <span>· Tracking paused</span>}
                  {sub.status === 'cancelled' && <span>· Cancelled</span>}
                  {sub.next_expected_date && (sub.status === 'active' || sub.status === 'possibly_cancelled') && (
                    <span>· Next {formatShortDate(sub.next_expected_date)}</span>
                  )}
                </div>
              </div>
              {sub.last_amount != null
                ? <span className="font-mono text-sm tabular-nums shrink-0 ml-2">{formatCurrency(sub.last_amount)}</span>
                : <span className={`text-sm shrink-0 ml-2 ${muted}`}>No charge yet</span>}
            </SelectableRow>
            );
          })}
          {subs.length === 0 && (
            <p className="px-4 py-4 text-center text-sm text-muted">No subscriptions yet</p>
          )}
        </div>
      </PageCard>

      {showForm && (
        <SubscriptionForm
          onClose={() => setShowForm(false)}
          onSave={() => {
            refetch();
            setShowForm(false);
          }}
        />
      )}
    </>
  );
}
