import { Typography, type TypographyProps } from "../../typography";

export type NumericCellProps = Pick<TypographyProps, "children" | "color">;

export function NumericCell({ children, color }: NumericCellProps) {
  return (
    <Typography family="number" align="right" color={color} truncate>
      {children}
    </Typography>
  );
}
