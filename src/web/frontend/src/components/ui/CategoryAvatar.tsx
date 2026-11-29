import { cn, getCategoryColor, getCategoryIcon } from '@/lib/utils';

interface CategoryAvatarProps {
  category: string | null | undefined;
  isIncome?: boolean;
  /** "detail" is the 40px header size (approved P4/U09, 2026-09-25). */
  size?: 'row' | 'detail';
  /** Replaces the category's chosen icon (or its initial when it has none). */
  glyph?: string;
  className?: string;
}

/**
 * The 20%-tint category icon (its initial when none is set, or income "+") shared across
 * Activity, Home and Evidence rows — docs plan §4. Decorative: every caller
 * shows the category name as visible adjacent text, so this is aria-hidden
 * rather than duplicating an accessible name.
 */
export function CategoryAvatar({ category, isIncome = false, size = 'row', glyph, className }: CategoryAvatarProps) {
  const color = getCategoryColor(category ?? 'Other');
  return (
    <div
      aria-hidden
      className={cn(
        'rounded-md flex items-center justify-center font-bold shrink-0',
        size === 'detail' ? 'w-10 h-10 text-lg' : 'w-8 h-8 text-sm',
        className,
      )}
      // The raw category hue on its own 20% tint is too faint in light mode
      // (as low as 1.6:1); pulling it toward the text colour reads in both themes.
      style={{ background: `${color}33`, color: `color-mix(in srgb, ${color} 45%, var(--color-foreground))` }}
    >
      {isIncome ? '+' : glyph ?? getCategoryIcon(category || 'Other') ?? (category || 'Other').charAt(0)}
    </div>
  );
}
