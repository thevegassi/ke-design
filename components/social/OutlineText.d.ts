import * as React from 'react';

/** Outlined display type (transparent fill, stroked). */
export interface OutlineTextProps extends React.HTMLAttributes<HTMLElement> {
  /** Stroke colour. Default white. */
  color?: string;
  /** Stroke width in px. Default 3. */
  stroke?: number;
  /** Font size in px. Default 120. */
  size?: number;
  /** Font weight. Default 600. */
  weight?: number;
  /** Fill. Default transparent. */
  fill?: string;
}
export declare function OutlineText(props: OutlineTextProps): JSX.Element;
export default OutlineText;
