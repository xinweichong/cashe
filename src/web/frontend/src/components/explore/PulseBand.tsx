import { formatMoney, type SpendingFacts } from '@/api/briefing';
import { useEvidenceLink } from './useEvidenceLink';
import { StatCard } from '@/components/ui/StatCard';
import { StatusDot } from '@/components/ui/StatusDot';
import { Skeleton } from '@/components/ui/skeleton';
import { getCategoryColor } from '@/lib/utils';
import { formatChange, formatRange, shortMonth } from './format';

/**
 * The month at a glance: a double-width hero for spend so far, then the
 * change against the same days last month and income. Every value comes
 * from the shared month facts, so they agree with Home and Telegram; each
 * tile opens the evidence behind it.
 */
export function PulseBand({ facts }: { facts: SpendingFacts | undefined }) {
  const evidenceHref = useEvidenceLink();
  const current = facts?.current;

  if (!facts || !current) {
    return (
      <div role="status" className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <span className="sr-only">Loading…</span>
        <Skeleton className="h-[112px] rounded-group" />
        <Skeleton className="h-[112px] rounded-group" />
        <Skeleton className="h-[112px] rounded-group" />
        <Skeleton className="h-[112px] rounded-group" />
      </div>
    );
  }

  const { previous } = facts;
  // A change over a few days is noise, and a red-orange number on the 1st
  // reads as an alarm; wait for a week of comparable days.
  const comparableDays = Math.round((Date.parse(`${facts.comparison_current.end}T00:00:00Z`) - Date.parse(`${facts.comparison_current.start}T00:00:00Z`)) / 86_400_000) + 1;
  const tooEarly = !!facts.change && comparableDays < 7;
  const change = tooEarly ? null : facts.change;
  const changePercent = change && previous.spending.minor_units > 0
    ? (change.minor_units / previous.spending.minor_units) * 100
    : undefined;

  const spentNote = current.unresolved_count
    ? `${current.unresolved_count} ${current.unresolved_count === 1 ? 'record needs' : 'records need'} review`
    : `${current.transaction_count} ${current.transaction_count === 1 ? 'record' : 'records'}${current.status === 'indicative' ? ', includes indicative FX' : ''}`;

  const netNote = current.recorded_net_flow
    ? `${formatChange(current.recorded_net_flow)} after spending`
    : current.income
      ? 'Left after spending shows once records are reviewed'
      : 'No income recorded this month';

  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
      <StatCard
        label="Spent this month"
        value={formatMoney(current.spending)}
        subtext={<>{formatRange(current.start, current.end)}<br />{spentNote}</>}
        href={evidenceHref(current)}
      />
      <StatCard
        label="vs. last month"
        value={change?.minor_units === 0 ? `Same as ${shortMonth(previous.start)}` : change ? formatChange(change) : tooEarly ? 'Too early' : 'Unavailable'}
        color={!change?.minor_units ? 'default' : change.minor_units > 0 ? 'coral' : 'mint'}
        subtext={change
          ? `${changePercent !== undefined ? `${changePercent > 0 ? '+' : ''}${changePercent.toFixed(1)}% vs ` : ''}${formatRange(previous.start, previous.end)}, ${formatMoney(previous.spending)}`
          : tooEarly ? 'Compare after the first week' : 'Resolve records needing review to compare'}
        href={change ? '/explore?mode=by-category#explore-patterns' : tooEarly ? undefined : '/review'}
      />
      <StatCard
        label="Income"
        value={current.income ? formatMoney(current.income) : 'None yet'}
        color={current.income ? 'teal' : 'default'}
        subtext={netNote}
        href={evidenceHref(current, undefined, 'income')}
      />
      <BiggestMoverTile facts={facts} />
    </div>
  );
}

/** The category that moved most against the same days last month. */
export function BiggestMoverTile({ facts }: { facts: SpendingFacts | undefined }) {
  const evidenceHref = useEvidenceLink();
  if (!facts) return <Skeleton className="h-[112px] rounded-lg" />;
  const top = facts.category_changes[0];
  return (
    <StatCard
      label="Biggest mover"
      value={top
        ? <span className="flex items-center gap-2 min-w-0"><StatusDot color={getCategoryColor(top.category)} /><span className="truncate" title={top.category}>{top.category}</span></span>
        : 'None'}
      subtext={top ? `${formatChange(top.change)} vs. the same days last month` : 'No category changed against last month'}
      href={top ? evidenceHref(facts.comparison_current, top.category) : undefined}
    />
  );
}
