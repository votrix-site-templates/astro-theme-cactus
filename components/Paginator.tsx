import Link from "next/link";

interface PaginationLink {
  text?: string;
  srLabel?: string;
  url: string;
}

interface Props {
  prevUrl?: PaginationLink;
  nextUrl?: PaginationLink;
}

export default function Paginator({ prevUrl, nextUrl }: Props) {
  if (!prevUrl && !nextUrl) return null;

  return (
    <nav className="mt-8 flex items-center gap-x-4">
      {prevUrl && (
        <Link className="hover:text-accent me-auto py-2" href={prevUrl.url}>
          {prevUrl.srLabel && <span className="sr-only">{prevUrl.srLabel}</span>}
          {prevUrl.text || "Previous"}
        </Link>
      )}
      {nextUrl && (
        <Link className="hover:text-accent ms-auto py-2" href={nextUrl.url}>
          {nextUrl.srLabel && <span className="sr-only">{nextUrl.srLabel}</span>}
          {nextUrl.text || "Next"}
        </Link>
      )}
    </nav>
  );
}
