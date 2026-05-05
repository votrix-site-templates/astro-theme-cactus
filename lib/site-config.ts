export interface SiteConfig {
  author: string;
  date: {
    locale: string | string[] | undefined;
    options: Intl.DateTimeFormatOptions;
  };
  description: string;
  lang: string;
  ogLocale: string;
  title: string;
  url: string;
}

export const siteConfig: SiteConfig = {
  url: "https://astro-cactus.chriswilliams.dev/",
  title: "Cactus Blog",
  author: "Chris Williams",
  description: "An opinionated blog theme built with Next.js",
  lang: "en-GB",
  ogLocale: "en_GB",
  date: {
    locale: "en-GB",
    options: {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
  },
};

export const menuLinks: { path: string; title: string }[] = [
  { path: "/", title: "Home" },
  { path: "/about/", title: "About" },
  { path: "/posts/", title: "Blog" },
  { path: "/notes/", title: "Notes" },
];
