import * as React from 'react';

/** "Listen on every platform" card for video end screens, posts and the website. */
export interface StreamingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Icon names from `components/icons`, left to right. */
  icons?: string[];
  /** Small grey line. Default "Слушайте". */
  kicker?: React.ReactNode;
  /** Bold line. Default "На всех площадках". */
  title?: React.ReactNode;
  /** Multiplier on the 1920×1080 frame size. Default 1. */
  scale?: number;
}
export declare function StreamingCard(props: StreamingCardProps): JSX.Element;
export default StreamingCard;
