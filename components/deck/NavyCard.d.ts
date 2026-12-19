import * as React from 'react';

/** Navy gradient card with watermark for white slides and sections. */
export interface NavyCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Lime ExtraBold uppercase heading, 48px at scale 1. */
  title?: React.ReactNode;
  /** Huge-icons glyph name, drawn lime. */
  icon?: string;
  /** Icon size at scale 1. Default 240. */
  iconSize?: number;
  /** `right` (vertically centred, default) or `bottom-right`. */
  iconPlace?: 'right' | 'bottom-right';
  /** Multiplier for every size (web use: 0.5–0.7). Default 1. */
  scale?: number;
}
export declare function NavyCard(props: NavyCardProps): JSX.Element;
export default NavyCard;
