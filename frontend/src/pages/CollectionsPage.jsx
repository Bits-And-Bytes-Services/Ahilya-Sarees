import React from 'react';
import { Link } from 'react-router-dom';
import { COLLECTIONS } from '../data/sareesData';
import trendPaithani from '../assets/images/trend-paithani.png';
import trendBanarasi from '../assets/images/trend-banarasi.png';
import trendKanchiPattu from '../assets/images/trend-kanchi-pattu.png';
import trendFancy from '../assets/images/trend-fancy.png';
import './EthnicCollections.css';

const COLLECTION_ARCH_MODELS = [
  { id: 'paithani', name: 'Paithani', image: trendPaithani, alt: 'Paithani silk saree model' },
  { id: 'banarasi', name: 'Banarasi', image: trendBanarasi, alt: 'Banarasi silk saree model' },
  { id: 'kanchi', name: 'Kanjivaram', image: trendKanchiPattu, alt: 'Kanjivaram silk saree model' },
  { id: 'fancy', name: 'Festive', image: trendFancy, alt: 'Festive silk saree model' },
];

// Scalloped 3-lobe Mughal ogee dome arch paths (outer + parallel inner double border)
const COLLECTIONS_ARCH_OUTER =
  'M3,360 L3,110 C3,84 17,70 35,62 C43,38 64,26 86,21 C98,11 117,6 130,2 C143,6 162,11 174,21 C196,26 217,38 225,62 C243,70 257,84 257,110 L257,360 Z';
const COLLECTIONS_ARCH_INNER =
  'M9,360 L9,112 C9,89 22,76 39,68 C47,46 67,34 88,29 C100,19 118,14 130,10 C142,14 160,19 172,29 C193,34 213,46 221,68 C238,76 251,89 251,112 L251,360 Z';

export default function CollectionsPage() {
  return (
    <>
      {/* 4-Arch Deep Royal Wine-Maroon Hero with Double Gold Borders & Subtle Brocade Backdrop */}
      <section className="ahilya-col-arch-hero" aria-label="Ahilya Sarees Collections">
        {/* Subtle Gold Brocade/Damask Background Layer + Ambient Spotlight */}
        <div className="ahilya-col-brocade-bg" aria-hidden="true" />
        <div className="ahilya-col-ambient-glow" aria-hidden="true" />

        <div className="ahilya-col-arch-grid">
          {COLLECTION_ARCH_MODELS.map((item, idx) => {
            const goldId = `col-arch-gold-${item.id}`;
            const glowId = `col-arch-glow-${item.id}`;
            return (
              <div
                key={item.id}
                className="ahilya-col-arch-col"
                style={{ animationDelay: `${idx * 90}ms` }}
              >
                <svg
                  viewBox="0 0 260 360"
                  className="ahilya-col-arch-bg-svg"
                  preserveAspectRatio="xMidYMax slice"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#B88220" />
                      <stop offset="26%" stopColor="#F6DF98" />
                      <stop offset="52%" stopColor="#CFA03B" />
                      <stop offset="78%" stopColor="#FBE7A8" />
                      <stop offset="100%" stopColor="#A6701A" />
                    </linearGradient>
                    <radialGradient id={glowId} cx="50%" cy="46%" r="58%">
                      <stop offset="0%" stopColor="#6A1E22" />
                      <stop offset="58%" stopColor="#3B0A0E" />
                      <stop offset="100%" stopColor="#240406" />
                    </radialGradient>
                  </defs>

                  {/* Deep Velvet Arch Interior with Warm Spotlight Glow */}
                  <path d={COLLECTIONS_ARCH_OUTER} fill={`url(#${glowId})`} />

                  {/* Delicate Gold Halo Ring behind Model */}
                  <circle
                    cx="130"
                    cy="158"
                    r="64"
                    fill="none"
                    stroke="#F4D37B"
                    strokeWidth="0.9"
                    strokeDasharray="3 4"
                    opacity="0.32"
                  />
                  <circle
                    cx="130"
                    cy="158"
                    r="76"
                    fill="none"
                    stroke="#E5BC5B"
                    strokeWidth="0.6"
                    opacity="0.2"
                  />

                  {/* Outer & Inner Gleaming Double Gold Borders */}
                  <path
                    d={COLLECTIONS_ARCH_OUTER}
                    fill="none"
                    stroke={`url(#${goldId})`}
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d={COLLECTIONS_ARCH_INNER}
                    fill="none"
                    stroke={`url(#${goldId})`}
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                    opacity="0.88"
                  />

                  {/* Tiny Gold Diamond Finial at the Arch Peak */}
                  <polygon
                    points="130,2 134,7 130,12 126,7"
                    fill="#FBE7A8"
                    stroke="#A6701A"
                    strokeWidth="0.6"
                  />
                </svg>
                <img
                  src={item.image}
                  alt={item.alt}
                  className="ahilya-col-arch-model"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial collection bands (demo design: image + close-up with glass card) */}
      <div className="ec-wrapper">
        {COLLECTIONS.map((col, idx) => {
          const reverse = idx % 2 === 1;
          const filterParam = col.id === 'everyday' ? 'Everyday' : col.name;

          return (
            <section className="ec-block" key={col.id}>
              <div className="row g-0 ec-band">
                <div
                  className={`col-12 col-md-4 ec-half ec-photo-col ${reverse ? 'order-md-2' : ''}`}
                >
                  <img
                    src={col.image}
                    alt={col.alt}
                    className="ec-photo"
                    loading="lazy"
                  />
                </div>

                <div
                  className={`col-12 col-md-8 ec-half ec-bg-col ${reverse ? 'order-md-1' : ''}`}
                  style={{ backgroundImage: `url(${col.detail})`, backgroundColor: col.accent }}
                >
                  <div className="ec-glass">
                    <h2 className="ec-title">
                      {col.name.toUpperCase()}
                      <span className="ec-script">{col.subtitle}</span>
                    </h2>

                    {col.points ? (
                      <ul className="ec-points">
                        {col.points.map((pt) => (
                          <li className="ec-point" key={pt.label}>
                            <span className="ec-point-label">{pt.label}</span>
                            <p className="ec-point-text">{pt.text}</p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="ec-text">{col.description}</p>
                    )}

                    {col.tagline && <p className="ec-tagline">{col.tagline}</p>}

                    <Link
                      to={`/shop-all?weave=${encodeURIComponent(filterParam)}`}
                      className={`ec-btn ${idx % 2 === 0 ? 'ec-btn-green' : 'ec-btn-gold'}`}
                    >
                      <span className="ec-btn-label">VIEW COLLECTION</span>
                      <span className="ec-btn-arrow" aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
