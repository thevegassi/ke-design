import * as React from 'react';

/** Translucent content row — the system's only list style, always on navy. */
export interface GlassRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `dark` (default): glass on navy. `light`: solid oxford blue on a white ground. */
  ground?: 'dark' | 'light' | 'lime';
  /** `fill` (default) or `outline`: no fill, 2px white 60% outline (on navy). */
  variant?: 'fill' | 'outline';
  /** Optional second line at 60% opacity. */
  caption?: React.ReactNode;
  /** Type size in px at scale 1. Default 32. */
  size?: number;
  /** Ink colour. Default `var(--ke-white)`. */
  ink?: string;
  /** Multiplier for size, padding and radius (web use: 0.5–0.7). Default 1. */
  scale?: number;
}
export declare function GlassRow(props: GlassRowProps): JSX.Element;
export default GlassRow;
