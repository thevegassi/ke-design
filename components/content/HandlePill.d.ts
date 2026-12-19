import * as React from 'react';

/** Outlined pill carrying the account handle or URL in a running header. */
export interface HandlePillProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Ink and border colour. Oxford blue on light grounds, white on dark. */
  color?: string;
  /** Multiplier on the 1920-wide slide size (60px tall). Default 1. */
  scale?: number;
}
export declare function HandlePill(props: HandlePillProps): JSX.Element;
export default HandlePill;
