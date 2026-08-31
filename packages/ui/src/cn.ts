/**
 * Minimal className combiner. Filters falsy values and joins with spaces.
 * Kept dependency-free for the scaffold; can be replaced with clsx +
 * tailwind-merge when shadcn/ui components are introduced.
 */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}
