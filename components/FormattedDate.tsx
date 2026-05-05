import { getFormattedDate } from "@/lib/date";

interface Props {
  date: Date;
  dateTimeOptions?: Intl.DateTimeFormatOptions;
  className?: string;
}

export default function FormattedDate({
  date,
  dateTimeOptions,
  className,
}: Props) {
  const postDate = getFormattedDate(date, dateTimeOptions);
  const iso = date.toISOString();

  return (
    <time dateTime={iso} title={iso} className={className}>
      {postDate}
    </time>
  );
}
