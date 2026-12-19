import * as React from 'react';

/** One rounded list row; stack several 10px apart. */
export interface ListChipProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Main line, SemiBold. */
  title: React.ReactNode;
  /** Optional second line at 50% opacity. */
  subtitle?: React.ReactNode;
  /** Chip ground. Lavender inside a periwinkle card, blue-100 inside a blue-50 card, or the blue ramp (blue-600 → navy-deep → oxford blue) on white. */
  background?: string;
  /** Text colour. Oxford blue on light chips, lavender on the blue ramp. */
  ink?: string;
  /** Multiplier on the 1920-wide slide size. Default 1. */
  scale?: number;
}
export declare function ListChip(props: ListChipProps): JSX.Element;
export default ListChip;
