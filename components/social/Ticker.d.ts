import * as React from 'react';

/** Repeated-word ticker in lime with a dark stroke. */
export interface TickerProps extends React.HTMLAttributes<HTMLElement> {
  /** The word. Default 'backstage'. */
  word?: string;
  /** Font size. Default 64. */
  size?: number;
  /** Fill. Default lime. */
  fill?: string;
  /** Stroke. Default near-black. */
  stroke?: string;
  /** Stroke width. Default 9% of size. */
  strokeWidth?: number;
  /** Gap as a share of size. Default 0.6. */
  gap?: number;
  /** Repetitions. Default 8. */
  count?: number;
}
export declare function Ticker(props: TickerProps): JSX.Element;
export default Ticker;
