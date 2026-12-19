import * as React from 'react';

/**
 * YouTube thumbnail — B&W photo, logo, content label, title on a lime bar.
 */
export interface MediaFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Background photo URL; shown in black & white, darkened 35%. */
  image?: string;
  /** Bold title line. */
  title?: string;
  /** Light line above the title. */
  kicker?: string;
  /** Heavy-stroked content label top-right, e.g. "backstage". */
  tag?: string;
  /** Title bar colour. Default lime; white on navy grounds. */
  bar?: string;
  /** Frame width in px. Default 1280. */
  width?: number;
  /** Frame height in px. Default 720. */
  height?: number;
}
export declare function MediaFrame(props: MediaFrameProps): JSX.Element;
export default MediaFrame;
