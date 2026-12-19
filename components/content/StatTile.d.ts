import * as React from 'react';

/** One figure in a bento grid of key numbers. */
export interface StatTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The figure, e.g. "30 000 000+". */
  value: React.ReactNode;
  /** What it counts, lowercase, e.g. "прослушиваний". */
  label: React.ReactNode;
  /** Tile ground. Default periwinkle `#D0CCFF` on a tropical-indigo slide. */
  background?: string;
  /** Text colour. Default oxford blue. */
  ink?: string;
  /** Corner radius in px or a CSS radius string; the bento rounds only its outer corners (e.g. `0 30px 0 0`). Default 0. */
  radius?: number | string;
  /** Multiplier on the 1920-wide slide size. Default 1. */
  scale?: number;
}
export declare function StatTile(props: StatTileProps): JSX.Element;
export default StatTile;
