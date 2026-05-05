import Link from "next/link";
import { menuLinks, siteConfig } from "@/lib/site-config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="text-muted mt-auto flex w-full flex-col items-center justify-center gap-y-2 pt-20 pb-4 text-center align-top font-semibold sm:flex-row sm:justify-between sm:text-xs">
      <div className="me-0 sm:me-4">
        &copy; {siteConfig.author} {year}.
        <span className="inline-block">
          &nbsp;{siteConfig.title}&nbsp;
        </span>
      </div>
      <nav
        aria-label="Footer links"
        className="sm:divide-muted flex gap-x-2 sm:gap-x-0 sm:divide-x"
      >
        {menuLinks.map((link) => (
          <Link
            key={link.path}
            className="hover:text-global-text px-4 py-2 hover:underline sm:py-0"
            href={link.path}
          >
            {link.title}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
