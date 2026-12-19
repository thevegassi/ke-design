import * as React from 'react';

/**
 * The Key Entertainment logo, as locked in the brand file.
 */
export interface LogoProps extends React.SVGProps<SVGSVGElement> {
  /** `full` = horizontal lockup. `stacked` = mark centred over KEY / ENTERTAINMENT. `mark` = compact mark only. Default `full`. */
  variant?: 'full' | 'stacked' | 'mark';
  /** Rendered height in px. Defaults to 60 (full) / 120 (stacked) / 80 (mark). */
  height?: number;
  /** Wordmark colour (and mark colour when `markColor` is unset). Defaults to `currentColor`. */
  color?: string;
  /** Mark colour for the approved two-tone pairs, e.g. lime mark + white wordmark on oxford blue. */
  markColor?: string;
  /** Accessible label. Default "Key Entertainment". */
  title?: string;
}
export declare function Logo(props: LogoProps): JSX.Element;
export default Logo;
