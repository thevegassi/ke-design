import * as React from 'react';

/** Release mock-up: cover, tracklist sleeve and vinyl with lime label. */
export interface VinylMockupProps extends React.HTMLAttributes<HTMLElement> {
  /** Cover edge in px. Default 440. */
  size?: number;
  /** Tracklist lines. */
  tracks?: string[];
  /** Vinyl label colour. Default lime. */
  label?: string;
}
export declare function VinylMockup(props: VinylMockupProps): JSX.Element;
export default VinylMockup;
