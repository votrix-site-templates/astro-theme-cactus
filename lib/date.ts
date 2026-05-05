import { siteConfig } from "./site-config";

export function getFormattedDate(
  date: Date | undefined,
  options?: Intl.DateTimeFormatOptions
): string {
  if (date === undefined) {
    return "Invalid Date";
  }
  return new Intl.DateTimeFormat(siteConfig.date.locale, {
    ...(siteConfig.date.options as Intl.DateTimeFormatOptions),
    ...options,
  }).format(date);
}

export function sortByDate<T extends { publishDate: Date }>(a: T, b: T) {
  return b.publishDate.getTime() - a.publishDate.getTime();
}
