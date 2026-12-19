import * as React from 'react';

/** A photo ground carrying one of the brand's photo treatments. */
export interface PhotoProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Image URL. */
  src: string;
  /** `none` · `scrim` 50% black · `scrim-soft` 37% black · `duotone` navy colour-blend · `blur-scrim` 8px blur + 50% black. Default `none`. */
  treatment?: 'none' | 'scrim' | 'scrim-soft' | 'duotone' | 'mono' | 'lime' | 'bw' | 'blur-scrim';
  /** Extra blur in px (the duotone hero uses 7). Default 0. */
  blur?: number;
  /** Navy-to-transparent fade from the top edge, behind a headline. Default false. */
  fade?: boolean | 'navy' | 'black';
  /** CSS background-position for the crop. Default `center`. */
  position?: string;
}
export declare function Photo(props: PhotoProps): JSX.Element;
export default Photo;
