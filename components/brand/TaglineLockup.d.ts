import * as React from 'react';

/** The Kazakh tagline lockup, set in IBM Plex Sans with the closing "key" in lime SemiBold Italic. */
export interface TaglineLockupProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** `stacked` = four lines (posters, stickers). `wide` = two lines (banners). Default `stacked`. */
  layout?: 'stacked' | 'wide';
  /** Font size in px. 116.747 on the 1088×1793 poster; about 35px on a 1920×768 banner. */
  size?: number;
  /** Main text colour. Default white. */
  color?: string;
  /** Colour of "key". Default lime; white on the gradient sticker. */
  accent?: string;
}
export declare function TaglineLockup(props: TaglineLockupProps): JSX.Element;
export default TaglineLockup;
