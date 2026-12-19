import * as React from 'react';

/** A square release cover signed with the label's compact mark. */
export interface ReleaseCoverProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Cover artwork URL (artist-supplied). */
  image?: string;
  /** Rendered edge in px. Master is 3000. */
  size?: number;
  /** `top` = centred 10% from the top · `corner` = bottom-right · `none`. Default `top`. */
  mark?: 'top' | 'corner' | 'none';
  /** Mark colour; white on dark artwork, `#0D0D0D` on light. Default white. */
  markColor?: string;
  /** Corner radius when the cover is shown inside another frame (10% of edge, e.g. 60 at 600px). Default 0. */
  radius?: number;
}
export declare function ReleaseCover(props: ReleaseCoverProps): JSX.Element;
export default ReleaseCover;
