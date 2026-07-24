/** Tiny className joiner (keeps deps minimal — no clsx/tailwind-merge needed). */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
