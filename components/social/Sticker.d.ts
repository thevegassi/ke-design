import * as React from 'react';

/** Sticker: lime burst seal, circle badge with circular text, or angled pill. */
export interface StickerProps extends React.HTMLAttributes<HTMLElement> {
  /** Shape. Default 'burst'. */
  shape?: 'burst' | 'circle' | 'pill';
  /** Circular text (burst/circle) or plate text (pill). */
  text?: string;
  /** Centre label for burst/circle. */
  label?: string;
  /** Edge in px. Default 320. */
  size?: number;
  /** Rotation in degrees. */
  rotate?: number;
  /** Fill override. */
  background?: string;
  /** Type colour override. */
  ink?: string;
}
export declare function Sticker(props: StickerProps): JSX.Element;
export default Sticker;
