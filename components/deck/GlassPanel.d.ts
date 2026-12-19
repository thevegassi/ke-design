import * as React from 'react';

/** Glass tile on navy — figures, services and packages. */
export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `dark` (default): glass on navy. `light`: solid oxford blue on a white ground. */
  ground?: 'dark' | 'light';
  /** Icon name (lime, 64px at scale 1). */
  icon?: string;
  /** Lime figure, Bold 130px at scale 1. */
  value?: React.ReactNode;
  /** SemiBold 40px heading. */
  title?: React.ReactNode;
  /** Heading colour. Default white; use `var(--ke-lime)` for package names. */
  titleInk?: string;
  /** Bulleted lines with lime dots. */
  items?: React.ReactNode[];
  /** Multiplier for every size (web use: 0.5–0.7). Default 1. */
  scale?: number;
}
export declare function GlassPanel(props: GlassPanelProps): JSX.Element;
export default GlassPanel;
