export interface TocItem {
  depth: number;
  slug: string;
  text: string;
  children: TocItem[];
}

function injectChild(items: TocItem[], item: TocItem): void {
  const lastItem = items.at(-1);
  if (!lastItem || lastItem.depth >= item.depth) {
    items.push(item);
  } else {
    injectChild(lastItem.children, item);
  }
}

export function generateToc(
  headings: { depth: number; slug: string; text: string }[],
  {
    maxHeadingLevel = 4,
    minHeadingLevel = 2,
  }: { maxHeadingLevel?: number; minHeadingLevel?: number } = {}
) {
  const bodyHeadings = headings.filter(
    ({ depth }) => depth >= minHeadingLevel && depth <= maxHeadingLevel
  );
  const toc: TocItem[] = [];
  for (const heading of bodyHeadings) {
    injectChild(toc, { ...heading, children: [] });
  }
  return toc;
}
