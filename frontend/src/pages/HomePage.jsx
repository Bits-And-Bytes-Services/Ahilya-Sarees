import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  formatINR,
  HERO_IMAGES,
  SAREES,
  TESTIMONIALS,
  TRENDING_CATEGORIES,
} from '../data/sareesData';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import SectionHeader from '../components/SectionHeader';
import TryTheLookSection from '../components/TryTheLookSection';
import { TempleBorderPattern } from '../components/GoldDivider';
import ocNarmadaImg from '../assets/images/oc-narmada.jpg';
import ocKashikaImg from '../assets/images/oc-kashika.jpg';
import ocSalikaImg from '../assets/images/oc-salika.jpg';
import ocKalyaniImg from '../assets/images/oc-kalyani.jpg';
import ocPadminiImg from '../assets/images/oc-padmini.jpg';
import heroPalaceBridalImg from '../assets/images/hero-palace-bridal.jpg';
import heroPalaceKanjivaramImg from '../assets/images/hero-palace-kanjivaram.jpg';
import heroPalacePaithaniImg from '../assets/images/hero-palace-paithani.jpg';
import heroPalaceIvoryImg from '../assets/images/hero-palace-ivory.jpg';
import heroPalacePlumImg from '../assets/images/hero-palace-plum.jpg';
import templeNarmadaImg from '../assets/images/hero-section-temples/narmada.png';
import promoBanarasiImg from '../assets/images/promo-banarasi.jpg';
import promoSemiPattuImg from '../assets/images/promo-semi-pattu.jpg';
import promoGadwalImg from '../assets/images/promo-gadwal.jpg';
import connoisseursBgImg from '../assets/images/connoisseurs-bg.jpg';
import ahilyaLogo from '../assets/images/Ahilya_logo.png';

const NEW_ARRIVAL_IDS = [
  'kesar-tangerine-paithani',
  'noorani-crimson-banarasi',
  'mayuri-teal-kanjivaram',
  'suvarna-peacock-paithani',
  'rajwadi-emerald-patola',
  'shyam-black-banarasi',
  'meenakari-ivory-kanjivaram',
];

const COST_PROMO_CARDS = [
  {
    id: 'banarasi-promo',
    title: 'BANARASI',
    marketPrice: '₹2,500',
    costPrice: '₹1250',
    image: promoBanarasiImg,
    to: '/shop-all?weave=Banarasi',
  },
  {
    id: 'semi-pattu-promo',
    title: 'SEMI PATTU',
    marketPrice: '₹3,000',
    costPrice: '₹1800',
    image: promoSemiPattuImg,
    to: '/shop-all?weave=Kanjivaram',
  },
  {
    id: 'gadwal-promo',
    title: 'GADWAL',
    marketPrice: '₹2,600',
    costPrice: '₹1525',
    image: promoGadwalImg,
    to: '/shop-all?weave=Everyday',
  },
];

const HERO_PALACE_SLIDES = [
  {
    src: heroPalaceBridalImg,
    alt: 'Poised Indian bride in a royal crimson-maroon Banarasi silk saree inside the carved teakwood palace arch',
  },
  {
    src: heroPalaceKanjivaramImg,
    alt: 'Graceful woman in an emerald-teal and antique-gold Kanjivaram silk saree framed by the carved palace arch',
  },
  {
    src: heroPalacePaithaniImg,
    alt: 'Graceful woman in a burnt saffron-orange and antique-gold Yeola Paithani silk saree inside the palace arch',
  },
  {
    src: heroPalaceIvoryImg,
    alt: 'Poised woman in an ivory-champagne and crimson-bordered handloom silk saree framed by the carved palace arch',
  },
  {
    src: heroPalacePlumImg,
    alt: 'Graceful woman in a deep royal plum-violet and gold zari Banarasi silk saree inside the palace arch',
  },
];
import templeKashikaImg from '../assets/images/hero-section-temples/kashika.png';
import templeSalikaImg from '../assets/images/hero-section-temples/salilka.png';
import templeKalyaniImg from '../assets/images/hero-section-temples/kalyani.webp';
import templePadminiImg from '../assets/images/hero-section-temples/padmini.png';

const HERITAGE_COLLECTIONS = [
  {
    id: 'kalyani',
    title: 'KALYANI',
    subtitle: 'PAITHANI SILK',
    to: '/shop-all?weave=Paithani',
    image: ocKalyaniImg,
    templeImage: templeKalyaniImg,
    alt: 'Kalyani olive green and gold Yeola Paithani silk weave',
    jewel: '#5E6828',
  },
  {
    id: 'salika',
    title: 'SALIKA',
    subtitle: 'KANJIVARAM SILK',
    to: '/shop-all?weave=Kanjivaram',
    image: ocSalikaImg,
    templeImage: templeSalikaImg,
    alt: 'Salika soft champagne gold Kanchipuram temple silk weave',
    jewel: '#D4A02A',
  },
  {
    id: 'kashika',
    title: 'KASHIKA',
    subtitle: 'BANARASI SILK',
    to: '/shop-all?weave=Banarasi',
    image: ocKashikaImg,
    templeImage: templeKashikaImg,
    alt: 'Kashika magenta wine and gold Banarasi brocade silk weave',
    jewel: '#881842',
  },
  {
    id: 'narmada',
    title: 'NARMADA',
    subtitle: 'MAHESHWARI SILK',
    to: '/shop-all?weave=Maheshwari',
    image: ocNarmadaImg,
    templeImage: templeNarmadaImg,
    alt: 'Narmada teal green and gold Maheshwari handloom silk weave',
    jewel: '#0F5C58',
  },
  {
    id: 'padmini',
    title: 'PADMINI',
    subtitle: 'PATOLA SILK',
    to: '/shop-all?weave=Patola',
    image: ocPadminiImg,
    templeImage: templePadminiImg,
    alt: 'Padmini deep maroon and gold Patan Patola heritage silk weave',
    jewel: '#7B101D',
  },
  {
    id: 'kaushalya',
    title: 'KAUSHALYA',
    subtitle: 'SILK SAREES OF 4 STATES',
    to: '/shop-all?weave=Kaushalya',
    image: ocSalikaImg,
    templeImage: templeKalyaniImg,
    alt: 'Kaushalya signature silk sarees crafted across four Indian states',
    jewel: '#8B4513',
  },
];

// Crisp tall 3-lobe scalloped Mughal ogee dome arch matching reference design
const OC_ARCH_PATH =
  'M1,185 L1,82 C1,66 14,56 29,51 C35,34 54,24 74,21 C86,11 99,6 110,1 C121,6 134,11 146,21 C166,24 185,34 191,51 C206,56 219,66 219,82 L219,185 Z';

export default function HomePage() {
  const { addToCart } = useStore();
  const bestsellers = SAREES.slice(0, 5);
  const newArrivals = NEW_ARRIVAL_IDS.map((id) => SAREES.find((s) => s.id === id)).filter(Boolean);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [activePromoSlide, setActivePromoSlide] = useState(0);
  const [activeNaSlide, setActiveNaSlide] = useState(0);
  const [naPaused, setNaPaused] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const heroTimer = window.setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % HERO_PALACE_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(heroTimer);
  }, []);

  useEffect(() => {
    const promoTimer = window.setInterval(() => {
      setActivePromoSlide((prev) => (prev + 1) % COST_PROMO_CARDS.length);
    }, 3000);
    return () => window.clearInterval(promoTimer);
  }, []);

  useEffect(() => {
    if (naPaused || newArrivals.length === 0) return undefined;
    const naTimer = window.setInterval(() => {
      setActiveNaSlide((prev) => (prev + 1) % newArrivals.length);
    }, 3000);
    return () => window.clearInterval(naTimer);
  }, [naPaused, newArrivals.length]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <div className="ahilya-home-page">
      {/* 1. 8K Carved Teakwood Palace & Seamless Full-Scene JPG Hero */}
      <section className="ahilya-arch-split-hero" aria-label="Ahilya Sarees Luxury Atelier">
        {HERO_PALACE_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            aria-hidden={idx !== activeHeroSlide}
            className={`ahilya-palace-wall-bg ahilya-palace-slide ${
              idx === activeHeroSlide ? 'is-active' : ''
            }`}
          />
        ))}

        <div className="ahilya-palace-wall-scrim" aria-hidden="true" />

        <div className="ahilya-container ahilya-split-hero-grid">
          {/* Left: Current Hero Text in Ivory & Antique Gold over Dark Carved Wood */}
          <div className="ahilya-split-hero-copy">
            <span className="ahilya-split-eyebrow">A CURATED HOUSE OF</span>
            <h1 className="ahilya-split-title">
              Indian <span className="fst-italic ahilya-split-title-gold">Sarees</span>
            </h1>

            <div className="ahilya-split-lotus-rule" aria-hidden="true">
              <span />
              <svg width="26" height="18" viewBox="0 0 36 24" fill="none">
                <path
                  d="M18 3C16 9 12 13 6 15C11 16.5 14.5 18.5 18 21C21.5 18.5 25 16.5 30 15C24 13 20 9 18 3Z"
                  stroke="#D4A02A"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path d="M18 3V21" stroke="#D4A02A" strokeWidth="1.2" />
              </svg>
              <span />
            </div>

            <p className="ahilya-split-sub">
              Timeless weaves, royal traditions and the artistry of India&apos;s master artisans.
            </p>

            <Link to="/collections" className="ahilya-split-cta">
              <span>EXPLORE COLLECTIONS</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OUR COLLECTIONS — 5-Column Scalloped Mughal Arch Cards Overlapping Hero Bottom */}
      <section className="ahilya-oc-band" aria-label="Our Collections">
        <div className="ahilya-container position-relative" style={{ zIndex: 4 }}>
          <div className="ahilya-oc-grid">
            {HERITAGE_COLLECTIONS.map((col, idx) => {
              const clipId = `oc-arch-clip-${col.id}`;
              const fogId = `oc-arch-fog-${col.id}`;
              return (
                <Link
                  key={col.id}
                  to={col.to}
                  className="ahilya-oc-card"
                  style={{ animationDelay: `${idx * 70}ms`, '--oc-jewel': col.jewel }}
                >
                  <div className="ahilya-oc-arch-wrap">
                    <svg
                      viewBox="0 0 220 185"
                      className="ahilya-oc-arch-svg"
                      aria-hidden="true"
                    >
                      <defs>
                        <clipPath id={clipId}>
                          <path d={OC_ARCH_PATH} />
                        </clipPath>
                        <linearGradient id={fogId} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#160F0A" stopOpacity="0" />
                          <stop offset="56%" stopColor="#160F0A" stopOpacity="0.24" />
                          <stop offset="86%" stopColor="#160F0A" stopOpacity="0.92" />
                          <stop offset="100%" stopColor="#160F0A" stopOpacity="1" />
                        </linearGradient>
                      </defs>

                      <g clipPath={`url(#${clipId})`}>
                        <image
                          href={col.image}
                          x="0"
                          y="0"
                          width="220"
                          height="185"
                          preserveAspectRatio="xMidYMid slice"
                          className="ahilya-oc-arch-img"
                        />
                        <rect x="0" y="0" width="220" height="185" fill={`url(#${fogId})`} />
                        <image
                          href={col.templeImage}
                          x="62"
                          y="138"
                          width="96"
                          height="42"
                          preserveAspectRatio="xMidYMax meet"
                        />
                      </g>

                      <path
                        d={OC_ARCH_PATH}
                        fill="none"
                        stroke="#D4A02A"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div className="ahilya-oc-card-body">
                    <hr className="ahilya-oc-divider" aria-hidden="true" />
                    <h3 className="ahilya-oc-title">{col.title}</h3>
                    <p className="ahilya-oc-sub mb-2">{col.subtitle}</p>
                    <span className="ahilya-oc-arrow" aria-hidden="true">→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Cost-to-Cost Value Promo Banners (3-Column Desktop Grid + 3s Mobile Carousel) */}
      <section className="ahilya-container pt-4 pt-lg-5 pb-4 pb-lg-5" aria-label="Direct Weaver Value Offers">
        {/* Desktop 3-Column Grid */}
        <div className="ahilya-promo-grid d-none d-lg-grid">
          {COST_PROMO_CARDS.map((card) => (
            <Link key={card.id} to={card.to} className="ahilya-promo-card">
              <img
                src={card.image}
                alt={`${card.title} Sarees — Cost to Cost ${card.costPrice}`}
                className="ahilya-promo-bg"
                loading="lazy"
              />
              <div className="ahilya-promo-scrim" aria-hidden="true" />
              <div className="ahilya-promo-content">
                <h3 className="ahilya-promo-heading">
                  <span>{card.title}</span>
                  <em>Sarees</em>
                </h3>

                <div className="ahilya-promo-box">
                  <div className="ahilya-promo-market">
                    <span>Market Price:</span>{' '}
                    <span className="ahilya-promo-strike">{card.marketPrice}</span>
                  </div>
                  <div className="ahilya-promo-sub">
                    Our <strong>COST to COST</strong> Price
                  </div>
                  <div className="ahilya-promo-price tabular-nums">{card.costPrice}</div>
                </div>

                <span className="ahilya-promo-cta">
                  Shop Now <span aria-hidden="true">&rsaquo;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile Auto-Sliding Carousel (every 3 seconds) */}
        <div className="ahilya-promo-mobile-carousel d-lg-none">
          <div className="ahilya-promo-viewport">
            <div
              className="ahilya-promo-track"
              style={{ transform: `translateX(-${activePromoSlide * 100}%)` }}
            >
              {COST_PROMO_CARDS.map((card) => (
                <div key={card.id} className="ahilya-promo-slide">
                  <Link to={card.to} className="ahilya-promo-card">
                    <img
                      src={card.image}
                      alt={`${card.title} Sarees — Cost to Cost ${card.costPrice}`}
                      className="ahilya-promo-bg"
                      loading="lazy"
                    />
                    <div className="ahilya-promo-scrim" aria-hidden="true" />
                    <div className="ahilya-promo-content">
                      <h3 className="ahilya-promo-heading">
                        <span>{card.title}</span>
                        <em>Sarees</em>
                      </h3>

                      <div className="ahilya-promo-box">
                        <div className="ahilya-promo-market">
                          <span>Market Price:</span>{' '}
                          <span className="ahilya-promo-strike">{card.marketPrice}</span>
                        </div>
                        <div className="ahilya-promo-sub">
                          Our <strong>COST to COST</strong> Price
                        </div>
                        <div className="ahilya-promo-price tabular-nums">{card.costPrice}</div>
                      </div>

                      <span className="ahilya-promo-cta">
                        Shop Now <span aria-hidden="true">&rsaquo;</span>
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="ahilya-promo-dots" role="tablist" aria-label="Promo slides">
            {COST_PROMO_CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={idx === activePromoSlide}
                aria-label={`Show ${card.title} Sarees offer`}
                className={`ahilya-promo-dot ${idx === activePromoSlide ? 'is-active' : ''}`}
                onClick={() => setActivePromoSlide(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3B. New Arrivals — 7-Photo 8K Full-Width Editorial Showcase Banner (Above Best Sellers) */}
      <section
        id="new-arrivals"
        className="ahilya-na-fullband"
        aria-label="New Arrivals"
      >
        <div className="ahilya-na-banner">
          <div className="ahilya-container position-relative">
          {/* Top-Left & Bottom-Left Botanical Corner Accents */}
          <svg className="ahilya-na-corner-tl" viewBox="0 0 120 90" fill="none" aria-hidden="true">
            <path d="M2,2 C28,10 52,28 74,56" stroke="#7A8450" strokeWidth="1.4" opacity="0.45" />
            <ellipse cx="26" cy="18" rx="12" ry="5" transform="rotate(-24 26 18)" fill="#8B9460" opacity="0.35" />
            <ellipse cx="48" cy="34" rx="13" ry="5" transform="rotate(-18 48 34)" fill="#7A8450" opacity="0.3" />
            <ellipse cx="16" cy="34" rx="10" ry="4" transform="rotate(28 16 34)" fill="#8B9460" opacity="0.28" />
          </svg>

          <div className="ahilya-na-banner-main">
            {/* Left Editorial Title Column */}
            <div className="ahilya-na-left">
              <img src={ahilyaLogo} alt="Ahilya — The Art of Indian Sarees" className="ahilya-na-brand-logo" />
              <div className="ahilya-na-mini-ornament" aria-hidden="true" />

              <h2 className="ahilya-na-banner-title">
                NEW
                <br />
                ARRIVALS
              </h2>
              <span className="ahilya-na-banner-script">SALE</span>

              <div className="ahilya-na-rule" aria-hidden="true">
                <span />
              </div>

              <p className="ahilya-na-banner-sub mb-0">
                Elegant Indian Handloom Sarees
              </p>
            </div>

            {/* Right 5-Panel Slanted + Center Pointed Mughal Arch Showcase */}
            <div
              className="ahilya-na-stage"
              onMouseEnter={() => setNaPaused(true)}
              onMouseLeave={() => setNaPaused(false)}
            >
              <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
                <defs>
                  <clipPath id="na-center-ogee-clip" clipPathUnits="objectBoundingBox">
                    <path d="M0.01,1 L0.01,0.22 C0.01,0.14 0.12,0.10 0.24,0.08 C0.34,0.04 0.44,0.02 0.50,0.005 C0.56,0.02 0.66,0.04 0.76,0.08 C0.88,0.10 0.99,0.14 0.99,0.22 L0.99,1 Z" />
                  </clipPath>
                </defs>
              </svg>

              {[-2, -1, 0, 1, 2].map((offset) => {
                const n = newArrivals.length;
                const activeIdx = (activeNaSlide + offset + n) % n;
                const prevIdx = (activeIdx - 1 + n) % n;
                const activeItem = newArrivals[activeIdx];
                if (!activeItem) return null;
                const isCenter = offset === 0;
                const slotClass =
                  offset === -2
                    ? 'is-far-left'
                    : offset === -1
                      ? 'is-mid-left'
                      : offset === 0
                        ? 'is-center'
                        : offset === 1
                          ? 'is-mid-right'
                          : 'is-far-right';

                const panelImages = newArrivals.map((saree, sareeIdx) => {
                  const stateClass =
                    sareeIdx === activeIdx
                      ? 'is-active'
                      : sareeIdx === prevIdx
                        ? 'is-exiting'
                        : '';
                  return (
                    <img
                      key={saree.id}
                      src={saree.image}
                      alt={sareeIdx === activeIdx ? saree.name : ''}
                      aria-hidden={sareeIdx !== activeIdx}
                      className={`ahilya-na-panel-img ahilya-na-panel-slide ${stateClass}`}
                    />
                  );
                });

                return isCenter ? (
                  <div
                    key={`slot-${offset}`}
                    className={`ahilya-na-panel ${slotClass}`}
                  >
                    <Link
                      to={`/product/${activeItem.id}`}
                      aria-label={`View ${activeItem.name}`}
                      className="ahilya-na-center-hitarea"
                    />
                    {panelImages}
                    <div className="ahilya-na-center-actions">
                      <button
                        type="button"
                        onClick={() => addToCart(activeItem.id)}
                        className="ahilya-na-outline-btn"
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">
                          shopping_bag
                        </span>
                        <span>Add to Cart</span>
                      </button>
                      <Link
                        to={`/product/${activeItem.id}`}
                        className="ahilya-na-outline-btn"
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">
                          visibility
                        </span>
                        <span>View</span>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <button
                    key={`slot-${offset}`}
                    type="button"
                    onClick={() => setActiveNaSlide(activeIdx)}
                    aria-label={`Spotlight ${activeItem.name}`}
                    className={`ahilya-na-panel ${slotClass}`}
                  >
                    {panelImages}
                  </button>
                );
              })}
            </div>
          </div>
          </div>

        {/* Full-Width Maroon Trust Bar with Gold Temple Borders */}
        <div className="ahilya-na-trust-bar">
          <div className="ahilya-container ahilya-na-trust-grid">
            <div className="ahilya-na-trust-item">
              <span className="ahilya-na-trust-icon" aria-hidden="true">
                <span className="material-symbols-outlined">workspace_premium</span>
              </span>
              <span>Premium<br />quality</span>
            </div>
            <div className="ahilya-na-trust-item">
              <span className="ahilya-na-trust-icon" aria-hidden="true">
                <span className="material-symbols-outlined">checkroom</span>
              </span>
              <span>Exclusive<br />designs</span>
            </div>
            <div className="ahilya-na-trust-item">
              <span className="ahilya-na-trust-icon" aria-hidden="true">
                <span className="material-symbols-outlined">eco</span>
              </span>
              <span>Luxurious<br />fabrics</span>
            </div>
            <div className="ahilya-na-trust-item">
              <span className="ahilya-na-trust-icon" aria-hidden="true">
                <span className="material-symbols-outlined">local_shipping</span>
              </span>
              <span>Fast and secure<br />shipping</span>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* 3C. Try the Look — Interactive 11-Drape Styling Showcase (Above Best Sellers) */}
      <TryTheLookSection />

      {/* 4. Best Sellers (5-Column Reference Card Grid) */}
      <section id="bestsellers" className="ahilya-container py-4 py-lg-5">
        <div className="ahilya-lines-heading mb-3 mb-lg-4">
          <span className="ahilya-lines-rule" aria-hidden="true" />
          <div className="ahilya-bestsellers-title-wrap">
            <h2 className="ahilya-bestsellers-swash-title">Best Sellers</h2>
          </div>
          <span className="ahilya-lines-rule" aria-hidden="true" />
        </div>

        <div className="ahilya-bestsellers-grid">
          {bestsellers.map((saree) => (
            <ProductCard key={saree.id} saree={saree} />
          ))}
        </div>

        <div className="text-center mt-4">
          <Link
            to="/shop-all"
            className="typo-label text-decoration-none d-inline-flex align-items-center gap-2"
            style={{ color: 'var(--brand-primary)', letterSpacing: '2.2px' }}
          >
            <span>VIEW ALL COLLECTIONS</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* Temple-Border Strip & Animated Gold Shimmer above Testimonials */}
      <div className="ahilya-footer-top-border">
        <TempleBorderPattern idSuffix="testimonials-top" />
      </div>
      <div className="ahilya-footer-shimmer-line" aria-hidden="true" />

      {/* 5. Single-Slide Auto-Scrolling Patron Testimonials (100% Full-Width Floral Band) */}
      <section
        id="testimonials"
        className="ahilya-testimonial-floral-band ahilya-testimonial-connoisseurs-band py-4 py-lg-5"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <img
          src={connoisseursBgImg}
          alt=""
          aria-hidden="true"
          className="ahilya-testimonial-floral-bg ahilya-testimonial-connoisseurs-bg"
        />

        <div className="ahilya-container position-relative" style={{ zIndex: 2 }}>
          <div className="ahilya-testimonial-stage">
            <SectionHeader
              eyebrow="Stories of Grace"
              title="Loved by Saree Connoisseurs"
              dividerVariant="paisley"
            />

            <div className="ahilya-testimonial-carousel-wrap">
              <button
                type="button"
                className="ahilya-testimonial-nav ahilya-testimonial-nav--prev"
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonial"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_left
                </span>
              </button>

              <div className="ahilya-testimonial-viewport">
                <div
                  className="ahilya-testimonial-track"
                  style={{ transform: `translateX(-${activeTestimonial * 100}%)` }}
                >
                  {TESTIMONIALS.map((item) => (
                    <article key={item.author} className="ahilya-testimonial-slide">
                      <div className="ahilya-testimonial-stars mb-2" aria-label="5 out of 5 stars">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <span
                            key={star}
                            className="material-symbols-outlined material-symbols-filled"
                            aria-hidden="true"
                          >
                            star
                          </span>
                        ))}
                      </div>

                      <p className="ahilya-testimonial-hero-quote mb-3">
                        &ldquo;{item.quote}&rdquo;
                      </p>

                      <div className="ahilya-testimonial-author">{item.author}</div>
                      {item.saree && (
                        <div className="ahilya-testimonial-saree">{item.saree}</div>
                      )}
                    </article>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="ahilya-testimonial-nav ahilya-testimonial-nav--next"
                onClick={handleNextTestimonial}
                aria-label="Next testimonial"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>

            <div className="ahilya-testimonial-dots mt-4" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.author}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeTestimonial}
                  aria-label={`Show testimonial ${idx + 1} from ${item.author}`}
                  className={`ahilya-testimonial-dot ${idx === activeTestimonial ? 'is-active' : ''}`}
                  onClick={() => setActiveTestimonial(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
