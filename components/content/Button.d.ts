import * as React from 'react';

/** Pill button for web and interactive work. */
export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  /** `primary` lime · `outline` 2px border in the current text colour · `dark` oxford blue. Default `primary`. */
  variant?: 'primary' | 'outline' | 'dark';
  /** Label size in px; height is 2.67× this. Default 18 (48px tall). */
  size?: number;
  /** Renders an anchor when set. */
  href?: string;
}
export declare function Button(props: ButtonProps): JSX.Element;
export default Button;
