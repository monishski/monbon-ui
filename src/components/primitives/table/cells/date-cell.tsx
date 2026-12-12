import { DateFormatter } from "@internationalized/date";
import { useLocale } from "react-aria-components";

import { Typography, type TypographyProps } from "../../typography";

export type DateCellProps = Pick<TypographyProps, "color"> & {
  date: string;
};

export function DateCell({ date, color }: DateCellProps) {
  const { locale } = useLocale();

  const formatter = new DateFormatter(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Typography color={color} truncate>
      {formatter.format(new Date(date))}
    </Typography>
  );
}
