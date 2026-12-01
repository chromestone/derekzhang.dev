/** One entry in the sidebar's table of contents. */
export interface TocItem {
  /** Fragment (e.g. "#about") or path the entry links to. */
  href: string;
  label: string;
  /** Nesting level, 1 = top level. Defaults to 1. */
  depth?: number;
}
