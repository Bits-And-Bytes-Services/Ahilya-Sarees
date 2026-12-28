import React, { useEffect, useState } from 'react';
import { SAREES } from '../data/sareesData';
import bandhaniImg from '../assets/images/try-the-look/Bandhani.png';
import blackImg from '../assets/images/try-the-look/Black.png';
import blueImg from '../assets/images/try-the-look/Blue.png';
import greenImg from '../assets/images/try-the-look/Green.png';
import ivoryImg from '../assets/images/try-the-look/Ivory.png';
import lavenderImg from '../assets/images/try-the-look/Lavender.png';
import peachImg from '../assets/images/try-the-look/Peach.png';
import rubyImg from '../assets/images/try-the-look/Ruby.png';
import turquoiseImg from '../assets/images/try-the-look/Turquoise.png';
import yellowImg from '../assets/images/try-the-look/Yellow.png';
import './TryTheLookSection.css';

const STYLED_LOOKS = [
  {
    id: 'bandhani-saree',
    name: 'Bandhani Heritage Edit',
    alt: 'Model in Bandhani Silk Saree',
    image: bandhaniImg,
    sareeId: SAREES[6]?.id || SAREES[0]?.id,
  },
  {
    id: 'ruby-saree',
    name: 'Ruby Zari Edit',
    alt: 'Model in Ruby Red Silk Saree',
    image: rubyImg,
    sareeId: SAREES[0]?.id,
  },
  {
    id: 'blue-saree',
    name: 'Royal Blue Edit',
    alt: 'Model in Royal Blue Silk Saree',
    image: blueImg,
    sareeId: SAREES[4]?.id || SAREES[0]?.id,
  },
  {
    id: 'green-saree',
    name: 'Emerald Green Edit',
    alt: 'Model in Emerald Green Silk Saree',
    image: greenImg,
    sareeId: SAREES[8]?.id || SAREES[0]?.id,
  },
  {
    id: 'ivory-saree',
    name: 'Ivory Gold Edit',
    alt: 'Model in Ivory Gold Silk Saree',
    image: ivoryImg,
    sareeId: SAREES[3]?.id || SAREES[0]?.id,
  },
  {
    id: 'lavender-saree',
    name: 'Lavender Silk Edit',
    alt: 'Model in Lavender Silk Saree',
    image: lavenderImg,
    sareeId: SAREES[1]?.id || SAREES[0]?.id,
  },
  {
    id: 'peach-saree',
    name: 'Peach Zari Edit',
    alt: 'Model in Peach Zari Silk Saree',
    image: peachImg,
    sareeId: SAREES[2]?.id || SAREES[0]?.id,
  },
  {
    id: 'turquoise-saree',
    name: 'Turquoise Peacock Edit',
    alt: 'Model in Turquoise Silk Saree',
    image: turquoiseImg,
    sareeId: SAREES[5]?.id || SAREES[0]?.id,
  },
  {
    id: 'yellow-saree',
    name: 'Mustard Yellow Edit',
    alt: 'Model in Mustard Yellow Silk Saree',
    image: yellowImg,
    sareeId: SAREES[7]?.id || SAREES[0]?.id,
  },
  {
    id: 'black-saree',
    name: 'Midnight Black Edit',
    alt: 'Model in Midnight Black Gold Silk Saree',
    image: blackImg,
    sareeId: SAREES[7]?.id || SAREES[0]?.id,
  },
];

const TICKER_ITEMS = [
  { text: 'Handwoven in Varanasi', gold: false },
  { text: 'Pure Katan & Zari Silk', gold: true },
  { text: 'Bespoke Blouse Tailoring', gold: false },
  { text: 'Silk Mark Certified', gold: true },
  { text: 'Complimentary Draping at Our Flagship', gold: false },
];

export default function TryTheLookSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isPaused, setIsPaused] = useState(false);

  const totalLooks = STYLED_LOOKS.length;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalLooks);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [isPaused, totalLooks]);

  const getCircularOffset = (idx) => {
    let diff = idx - activeIndex;
    const half = Math.floor(totalLooks / 2);
    if (diff > half) diff -= totalLooks;
    if (diff < -half) diff += totalLooks;
    return diff;
  };

  return (
    <section id="try-the-look" className="ahilya-try-section" aria-label="Try the Look">
      <div className="ahilya-container ahilya-try-inner">
        <header className="ahilya-try-header mb-3 mb-lg-4">
          <div className="ahilya-lines-heading mb-2">
            <span className="ahilya-lines-rule" aria-hidden="true" />
            <div className="ahilya-bestsellers-title-wrap">
              <h2 className="ahilya-bestsellers-swash-title">Try the Look.</h2>
            </div>
            <span className="ahilya-lines-rule" aria-hidden="true" />
          </div>
          <p className="ahilya-try-subtitle">
            Ten looks, styled head to toe. Tap a drape to focus its weave.
          </p>
        </header>

        <div
          className="ahilya-try-stage"
          role="tablist"
          aria-label="Select a Banarasi silk saree look"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {STYLED_LOOKS.map((look, idx) => {
            const offset = getCircularOffset(idx);
            const isVisible = Math.abs(offset) <= 3;
            const isCenter = offset === 0;

            return (
              <button
                key={look.id}
                type="button"
                role="tab"
                aria-selected={isCenter}
                aria-hidden={!isVisible}
                tabIndex={isVisible ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                className={`ahilya-try-slide-card offset-${offset} ${
                  isCenter ? 'is-center' : ''
                } ${!isVisible ? 'is-hidden' : ''}`}
              >
                <div className="ahilya-try-slide-frame">
                  <img
                    src={look.image}
                    alt={look.alt}
                    className="ahilya-try-slide-img"
                    loading="lazy"
                  />
                </div>
                <span className="ahilya-try-indicator" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="ahilya-try-ticker" aria-hidden="true">
        <div className="ahilya-try-ticker-track">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="ahilya-try-ticker-group">
              {TICKER_ITEMS.map((item) => (
                <React.Fragment key={`${dupIdx}-${item.text}`}>
                  <span
                    className={`ahilya-try-ticker-text ${
                      item.gold ? 'ahilya-try-ticker-text--gold' : ''
                    }`}
                  >
                    {item.text}
                  </span>
                  <span className="ahilya-try-ticker-star">✦</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
