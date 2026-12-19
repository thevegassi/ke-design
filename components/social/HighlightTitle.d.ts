import * as React from 'react';

/** Two-line title on a full-bleed bar (thumbnails). */
export interface HighlightTitleProps extends React.HTMLAttributes<HTMLElement> {
  /** Light first line. */
  light?: React.ReactNode;
  /** Bold second line. */
  bold?: React.ReactNode;
  /** Bar colour. Default lime; white on blue grounds. */
  bar?: string;
  /** Type colour. Default near-black. */
  ink?: string;
  /** Bar width in px. Default 980. */
  width?: number;
  /** Font size in px. Default 72. */
  size?: number;
}
export declare function HighlightTitle(props: HighlightTitleProps): JSX.Element;
export default HighlightTitle;
