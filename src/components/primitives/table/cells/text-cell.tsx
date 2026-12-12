import { Typography, type TypographyProps } from "../../typography";

export type TextCellProps = Pick<TypographyProps, "children" | "color">;

export function TextCell({ children, color }: TextCellProps) {
  return (
    <Typography color={color} truncate>
      {children}
    </Typography>
  );
}
