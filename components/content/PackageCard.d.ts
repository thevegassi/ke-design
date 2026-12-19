import * as React from 'react';

/** A service package: tinted card, kicker + quoted name, dotted list. */
export interface PackageCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Package name, shown in “quotes”, e.g. "Полный цикл". */
  name: React.ReactNode;
  /** Word before the name. Default "пакет". */
  kicker?: React.ReactNode;
  /** Bullet lines. */
  items?: React.ReactNode[];
  /** `blue` · `violet` · `grey` · `lime` for the four tiers left to right, `custom` for the full-width royal-blue card. Default `blue`. */
  tone?: 'blue' | 'violet' | 'grey' | 'lime' | 'custom';
  /** Multiplier on the 1920-wide slide size. Default 1. */
  scale?: number;
}
export declare function PackageCard(props: PackageCardProps): JSX.Element;
export default PackageCard;
