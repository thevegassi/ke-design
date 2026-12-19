import * as React from 'react';

/** Hand-drawn lime underline. */
export interface SwashProps extends React.HTMLAttributes<HTMLElement> {
  /** Width in px. Default 640. */
  width?: number;
  /** Stroke colour. Default lime. */
  color?: string;
  /** Stroke width. Default 4. */
  strokeWidth?: number;
}
export declare function Swash(props: SwashProps): JSX.Element;
export default Swash;
