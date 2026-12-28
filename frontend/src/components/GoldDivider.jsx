import React from 'react';

/**
 * 1px gold line with a small diamond or paisley in the center, 120px wide.
 */
export function GoldOrnamentDivider({ variant = 'diamond' }) {
  return (
    <div className="ahilya-gold-divider-120" aria-hidden="true">
      <span className="ahilya-gold-divider-line" />
      <span className="ahilya-gold-divider-center">
        {variant === 'paisley' ? (
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 2C11.2 2 13 4.6 13 7.5C13 11 10.2 14 7.5 14C5.4 14 4 12.6 4 10.8C4 9.2 5.2 8 6.8 8C7.8 8 8.5 8.7 8.5 9.6"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <circle cx="8" cy="5.2" r="1.1" fill="currentColor" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M6 1L11 6L6 11L1 6L6 1Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="6" cy="6" r="1.5" fill="currentColor" />
          </svg>
        )}
      </span>
      <span className="ahilya-gold-divider-line" />
    </div>
  );
}

/**
 * Section divider using the 120px gold line + center diamond/paisley.
 */
export function GoldSectionRule({ variant = 'paisley' }) {
  return (
    <div className="ahilya-container ahilya-section-divider-wrap">
      <GoldOrnamentDivider variant={variant} />
    </div>
  );
}

/**
 * Repeating temple-border & paisley motif pattern used ONLY on:
 * - Announcement bar
 * - Footer top edge
 * - Section dividers
 */
export function TempleBorderPattern({ className = '', idSuffix = 'strip' }) {
  const patternId = `ahilya-temple-${idSuffix}`;
  return (
    <svg
      className={`ahilya-temple-strip ${className}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="24"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 10L6 2L12 10L18 2L24 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <circle cx="6" cy="6.5" r="1" fill="currentColor" />
          <circle cx="18" cy="6.5" r="1" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="10" fill={`url(#${patternId})`} />
    </svg>
  );
}
