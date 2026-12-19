import React from 'react';
import { Icon } from '../icons/Icon.jsx';

/* Service card from the brandbook company-description page: 12px radius,
   24px padding, 24px gap, icon+label row (32px icon, 12px gap, 28px Bold label),
   then 28px body copy. */
export function ServiceCard({ icon, label, children, background = 'var(--surface-card)', ink = 'var(--ke-ink)', labelInk, iconColor, scale = 1, style, ...rest }) {
  const u = (n) => n * scale;
  return (
    <div style={{ borderRadius: u(12), background, padding: u(24), display: 'flex', flexDirection: 'column', gap: u(24), alignItems: 'flex-start', boxSizing: 'border-box', flex: 1, ...style }} {...rest}>
      <div style={{ display: 'flex', flexDirection: 'row', gap: u(12), alignItems: 'center' }}>
        {icon ? <Icon name={icon} size={u(32)} style={{ color: iconColor ?? labelInk ?? ink, flexShrink: 0 }} /> : null}
        <span style={{ textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: u(28), lineHeight: 1, whiteSpace: 'nowrap', color: labelInk ?? ink }}>{label}</span>
      </div>
      <p style={{ margin: 0, alignSelf: 'stretch', textBox: 'trim-both cap alphabetic', fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: u(28), lineHeight: 1.15, color: ink, textWrap: 'pretty' }}>{children}</p>
    </div>
  );
}
export default ServiceCard;
