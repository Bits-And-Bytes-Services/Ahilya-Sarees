import React from 'react';
import { GoldOrnamentDivider } from './GoldDivider';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  dividerVariant = 'diamond',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`d-flex flex-column gap-2 mb-4 mb-lg-5 ${
        isCentered ? 'align-items-center text-center' : 'align-items-start text-start'
      }`}
    >
      {eyebrow && (
        <span
          className="typo-caption text-uppercase"
          style={{ color: light ? 'var(--gold-light)' : 'var(--gold-text)' }}
        >
          {eyebrow}
        </span>
      )}
      <h2 className={`typo-h2 mb-0 ${light ? 'text-cream' : ''}`}>{title}</h2>
      <GoldOrnamentDivider variant={dividerVariant} />
      {subtitle && (
        <p
          className={`typo-body mb-0 ${
            light ? 'text-cream-muted' : 'text-muted-heritage'
          }`}
          style={{ maxWidth: '580px' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
