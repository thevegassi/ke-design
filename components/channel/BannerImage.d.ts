import * as React from 'react';

/** 2560×1440 channel art (oxford blue + Pattern 2, lime mark + Kazakh tagline) with the platform's safe-area guides. */
export interface BannerImageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Show the safe-area guide overlay. Default true — set false to export the artwork. */
  guides?: boolean;
  /** Render the 2560-wide canvas at a fraction of full size. Default 1. */
  scale?: number;
}
export declare function BannerImage(props: BannerImageProps): JSX.Element;
export default BannerImage;
