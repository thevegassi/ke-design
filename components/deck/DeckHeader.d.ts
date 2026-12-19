import * as React from 'react';

/** Running header for every slide except covers: logo left; section, folio and handle pill right. */
export interface DeckHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Running section label, set uppercase. Optional. */
  section?: string;
  /** Zero-padded slide number, e.g. "04". Optional. */
  folio?: string;
  /** Text in the outlined pill — the URL or an account handle. Default "www.keyent.kz"; `null` omits it. */
  handle?: string | null;
  /** Slide ground: `dark` (navy gradient / oxford blue) · `light` (white, lime) · `indigo` (tropical indigo) · `photo` (header over a photo). Default `dark`. */
  ground?: 'dark' | 'light' | 'indigo' | 'photo';
}
export declare function DeckHeader(props: DeckHeaderProps): JSX.Element;
export default DeckHeader;
