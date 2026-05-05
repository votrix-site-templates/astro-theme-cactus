import { generateToc, type TocItem } from "@/lib/generate-toc";

interface Props {
  headings: { depth: number; slug: string; text: string }[];
}

function TOCHeading({ heading }: { heading: TocItem }) {
  return (
    <li className={heading.depth > 2 ? "ms-2" : ""}>
      <a
        className={`line-clamp-2 hover:text-accent ${
          heading.depth <= 2 ? "mt-3" : "mt-2 text-xs"
        }`}
        href={`#${heading.slug}`}
      >
        <span aria-hidden="true" className="me-0.5">
          #
        </span>
        {heading.text}
      </a>
      {heading.children.length > 0 && (
        <ol>
          {heading.children.map((child) => (
            <TOCHeading key={child.slug} heading={child} />
          ))}
        </ol>
      )}
    </li>
  );
}

export default function TOC({ headings }: Props) {
  const toc = generateToc(headings);
  if (toc.length === 0) return null;

  return (
    <details open className="lg:sticky lg:top-12 lg:order-2 lg:-me-32 lg:basis-64">
      <summary className="title cursor-pointer text-lg hover:marker:text-accent">
        Table of Contents
      </summary>
      <nav className="ms-4 lg:w-full">
        <ol className="mt-4">
          {toc.map((heading) => (
            <TOCHeading key={heading.slug} heading={heading} />
          ))}
        </ol>
      </nav>
    </details>
  );
}
