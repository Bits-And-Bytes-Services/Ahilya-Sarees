import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_IMAGES, SAREES, TESTIMONIALS, WEAVERS } from '../data/sareesData';
import SectionHeader from '../components/SectionHeader';
import { GoldOrnamentDivider } from '../components/GoldDivider';
import aboutBgStory from '../assets/images/about-bg-story.jpg';
import aboutBgProcess from '../assets/images/about-bg-process.jpg';
import aboutBgWeavers from '../assets/images/about-bg-weavers.jpg';
import weaverFirstVideo from '../assets/video/firstvideo.mp4';
import cocoonYarnImg from '../assets/images/cocoon-yarn-selection.jpg';
import cocoonDyeingImg from '../assets/images/cocoon-heritage-dyeing.jpg';
import cocoonWeavingImg from '../assets/images/cocoon-handloom-weaving.jpg';
import cocoonFinishingImg from '../assets/images/cocoon-finishing-check.jpg';
import aboutValuesSareeImg from '../assets/images/about-values-saree.jpg';
import connoisseursBgImg from '../assets/images/connoisseurs-bg.jpg';

const STORY_COLLAGE_IMAGES = {
  tl: SAREES[2]?.image || HERO_IMAGES.collectionsBanner,
  tr: SAREES[1]?.image || HERO_IMAGES.collectionsBanner,
  bl: SAREES[3]?.image || HERO_IMAGES.collectionsBanner,
  br: SAREES[4]?.image || HERO_IMAGES.collectionsBanner,
  center: SAREES[0]?.image || HERO_IMAGES.collectionsBanner,
};

const TIMELINE_STEPS = [
  {
    icon: 'gesture',
    title: '1. Yarn Selection',
    desc: 'Finest grade mulberry silk and tested antique gold zari threads are sourced and spun for uniform strength and lustre.',
    image: cocoonYarnImg,
  },
  {
    icon: 'palette',
    title: '2. Heritage Dyeing',
    desc: 'Silk skeins are hand-dyed in small copper vats using rich, colourfast shades of saffron, crimson, and ivory.',
    image: cocoonDyeingImg,
  },
  {
    icon: 'grid_on',
    title: '3. Handloom Weaving',
    desc: 'Master artisans interlace warp and weft on pit and throw-shuttle looms over 10 to 30 days per saree.',
    image: cocoonWeavingImg,
  },
  {
    icon: 'verified',
    title: '4. Finishing & Check',
    desc: 'Tassels are hand-knotted, every motif is inspected for flawlessness, and each piece receives its Silk Mark tag.',
    image: cocoonFinishingImg,
  },
];

export default function AboutPage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [pausedWeavers, setPausedWeavers] = useState({});
  const firstWeaverVideoRef = useRef(null);

  const toggleWeaverReel = (idx) => {
    setPausedWeavers((prev) => {
      const nextPaused = !prev[idx];
      if (idx === 0 && firstWeaverVideoRef.current) {
        if (nextPaused) firstWeaverVideoRef.current.pause();
        else firstWeaverVideoRef.current.play().catch(() => {});
      }
      return { ...prev, [idx]: nextPaused };
    });
  };

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setSlideIdx((i) => (i + 1) % TESTIMONIALS.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () =>
    setSlideIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextSlide = () =>
    setSlideIdx((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <>
      {/* 1. Our Heritage Story (1:1 circular collage — layout untouched, unique parchment damask bg) */}
      <section className="ahilya-about-bg-band ahilya-about-bg-story pt-3 pt-lg-4 pb-5">
        <img src={aboutBgStory} alt="" aria-hidden="true" className="ahilya-about-band-img" />
        <div className="ahilya-about-band-scrim ahilya-about-scrim-light" aria-hidden="true" />
        <div className="ahilya-container position-relative" style={{ zIndex: 2 }}>
          <div className="row ahilya-gutter align-items-center">
          <div className="col-12 col-lg-6 d-flex flex-column align-items-start gap-3">
            <span className="typo-caption text-uppercase text-gold-accent">
              Our Founder&apos;s Story
            </span>
            <h2 className="typo-h2 mb-0">Our Heritage Story</h2>
            <GoldOrnamentDivider variant="diamond" />
            <p className="typo-body text-muted-heritage mb-0">
              Ahilya was started out of a deep love for sarees and Indian heritage. Born from a personal passion for wearing sarees, our journey began with a simple wish: to explore the diverse weaving traditions of India and bring them together in one curated home.
            </p>
            <p className="typo-body text-muted-heritage mb-0">
              From the timeless looms of Maharashtra to the treasured weaves of the North East, every Ahilya launch celebrates a different corner of India—bringing authentic, handcrafted pieces from across the country straight to your wardrobe.
            </p>
          </div>

          <div className="col-12 col-lg-6 d-flex justify-content-center">
            <div className="ahilya-story-circle-collage">
              <svg
                viewBox="0 0 520 520"
                className="ahilya-story-collage-svg"
                role="img"
                aria-label="Collage of Ahilya Sarees heritage silk drapes"
              >
                <defs>
                  <linearGradient id="storyCollageGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#B88424" />
                    <stop offset="30%" stopColor="#F5DC93" />
                    <stop offset="55%" stopColor="#CFA03B" />
                    <stop offset="80%" stopColor="#FAE4A2" />
                    <stop offset="100%" stopColor="#A9741D" />
                  </linearGradient>

                  {/* 4 Quadrant Wedge Clip Paths (R=244, center=260,260, crossbar gap=12) */}
                  <clipPath id="storyClipTL">
                    <path d="M 254,254 L 254,16 A 244,244 0 0,0 16,254 Z" />
                  </clipPath>
                  <clipPath id="storyClipTR">
                    <path d="M 266,254 L 504,254 A 244,244 0 0,0 266,16 Z" />
                  </clipPath>
                  <clipPath id="storyClipBL">
                    <path d="M 254,266 L 16,266 A 244,244 0 0,0 254,504 Z" />
                  </clipPath>
                  <clipPath id="storyClipBR">
                    <path d="M 266,266 L 266,504 A 244,244 0 0,0 504,266 Z" />
                  </clipPath>
                  <clipPath id="storyClipCenter">
                    <circle cx="260" cy="260" r="112" />
                  </clipPath>
                </defs>

                {/* Rotating Outer 4-Quadrant Ring */}
                <g className="ahilya-collage-orbit">
                  {/* Faint Outer Concentric Gold Halo Ring */}
                  <circle
                    cx="260"
                    cy="260"
                    r="256"
                    fill="none"
                    stroke="#E5C882"
                    strokeWidth="1.2"
                    opacity="0.7"
                  />

                  {/* Top-Left Quadrant */}
                  <g clipPath="url(#storyClipTL)" className="ahilya-collage-panel">
                    <image
                      href={STORY_COLLAGE_IMAGES.tl}
                      x="14"
                      y="14"
                      width="244"
                      height="244"
                      preserveAspectRatio="xMidYMin slice"
                    />
                  </g>
                  <path
                    d="M 254,254 L 254,16 A 244,244 0 0,0 16,254 Z"
                    fill="none"
                    stroke="url(#storyCollageGold)"
                    strokeWidth="2.2"
                  />

                  {/* Top-Right Quadrant */}
                  <g clipPath="url(#storyClipTR)" className="ahilya-collage-panel">
                    <image
                      href={STORY_COLLAGE_IMAGES.tr}
                      x="262"
                      y="14"
                      width="244"
                      height="244"
                      preserveAspectRatio="xMidYMin slice"
                    />
                  </g>
                  <path
                    d="M 266,254 L 504,254 A 244,244 0 0,0 266,16 Z"
                    fill="none"
                    stroke="url(#storyCollageGold)"
                    strokeWidth="2.2"
                  />

                  {/* Bottom-Left Quadrant */}
                  <g clipPath="url(#storyClipBL)" className="ahilya-collage-panel">
                    <image
                      href={STORY_COLLAGE_IMAGES.bl}
                      x="14"
                      y="262"
                      width="244"
                      height="244"
                      preserveAspectRatio="xMidYMin slice"
                    />
                  </g>
                  <path
                    d="M 254,266 L 16,266 A 244,244 0 0,0 254,504 Z"
                    fill="none"
                    stroke="url(#storyCollageGold)"
                    strokeWidth="2.2"
                  />

                  {/* Bottom-Right Quadrant */}
                  <g clipPath="url(#storyClipBR)" className="ahilya-collage-panel">
                    <image
                      href={STORY_COLLAGE_IMAGES.br}
                      x="262"
                      y="262"
                      width="244"
                      height="244"
                      preserveAspectRatio="xMidYMin slice"
                    />
                  </g>
                  <path
                    d="M 266,266 L 266,504 A 244,244 0 0,0 504,266 Z"
                    fill="none"
                    stroke="url(#storyCollageGold)"
                    strokeWidth="2.2"
                  />
                </g>

                {/* Center White Frame Disc */}
                <circle
                  cx="260"
                  cy="260"
                  r="120"
                  fill="#FFFDF8"
                  stroke="url(#storyCollageGold)"
                  strokeWidth="1.4"
                />

                {/* Center Portrait Circle */}
                <g clipPath="url(#storyClipCenter)" className="ahilya-collage-panel">
                  <image
                    href={STORY_COLLAGE_IMAGES.center}
                    x="146"
                    y="146"
                    width="228"
                    height="228"
                    preserveAspectRatio="xMidYMin slice"
                  />
                </g>
                <circle
                  cx="260"
                  cy="260"
                  r="112"
                  fill="none"
                  stroke="url(#storyCollageGold)"
                  strokeWidth="2.4"
                />
              </svg>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* 2. Meet the Weavers — Unique Sunlit Sandstone Heritage Courtyard BG */}
      <section className="ahilya-about-bg-band ahilya-about-sec">
        <img src={aboutBgWeavers} alt="" aria-hidden="true" className="ahilya-about-band-img" />
        <div className="ahilya-about-band-scrim ahilya-about-scrim-sandstone" aria-hidden="true" />
        <div className="ahilya-container position-relative" style={{ zIndex: 2 }}>
          <SectionHeader
            title="Meet the Weavers"
            subtitle="The hands and families whose generational mastery brings every Ahilya saree to life."
            dividerVariant="paisley"
          />

          <div className="row g-4">
            {WEAVERS.map((weaver, idx) => {
              const reelPaused = Boolean(pausedWeavers[idx]);
              return (
                <div className="col-12 col-md-4" key={weaver.name}>
                  <article
                    className={`ahilya-weaver-arch-card ${reelPaused ? 'is-reel-paused' : ''}`}
                    style={{ '--reel-delay': `${idx * -3.3}s` }}
                  >
                    <div className="ahilya-weaver-arch-frame">
                      {idx === 0 && (
                        <video
                          ref={firstWeaverVideoRef}
                          src={weaverFirstVideo}
                          poster={weaver.image}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="ahilya-weaver-arch-video"
                        />
                      )}

                      <svg viewBox="0 0 260 290" className="ahilya-weaver-arch-svg" aria-hidden="true">
                        <defs>
                          <clipPath id={`weaver-clip-${idx}`}>
                            <path d="M8,290 L8,104 C8,80 20,66 36,58 C44,36 66,24 88,19 C100,9 117,4 130,2 C143,4 160,9 172,19 C194,24 216,36 224,58 C240,66 252,80 252,104 L252,290 Z" />
                          </clipPath>
                          {idx === 0 && (
                            <clipPath id="weaver-video-clip-0" clipPathUnits="objectBoundingBox">
                              <path d="M0.0308,1 L0.0308,0.3586 C0.0308,0.2759 0.0769,0.2276 0.1385,0.2000 C0.1692,0.1241 0.2538,0.0828 0.3385,0.0655 C0.3846,0.0310 0.4500,0.0138 0.5000,0.0069 C0.5500,0.0138 0.6154,0.0310 0.6615,0.0655 C0.7462,0.0828 0.8308,0.1241 0.8615,0.2000 C0.9231,0.2276 0.9692,0.2759 0.9692,0.3586 L0.9692,1 Z" />
                            </clipPath>
                          )}
                        </defs>
                        {idx !== 0 && (
                          <g clipPath={`url(#weaver-clip-${idx})`}>
                            <image
                              href={weaver.image}
                              x="6"
                              y="2"
                              width="248"
                              height="288"
                              preserveAspectRatio="xMidYMin slice"
                              className="ahilya-weaver-arch-img"
                            />
                          </g>
                        )}
                        <path
                          d="M4,290 L4,102 C4,77 17,63 34,54 C42,32 65,20 88,15 C100,5 117,1 130,0 C143,1 160,5 172,15 C195,20 218,32 226,54 C243,63 256,77 256,102 L256,290"
                          fill="none"
                          stroke="#D4A02A"
                          strokeWidth="2"
                        />
                      </svg>

                      <button
                        type="button"
                        onClick={() => toggleWeaverReel(idx)}
                        aria-label={`${reelPaused ? 'Play' : 'Pause'} 10-second reel for ${weaver.name}`}
                        aria-pressed={reelPaused}
                        className="ahilya-weaver-reel-btn"
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">
                          {reelPaused ? 'play_arrow' : 'pause'}
                        </span>
                        <span>0:10</span>
                      </button>

                      <div className="ahilya-weaver-reel-track" aria-hidden="true">
                        <span className="ahilya-weaver-reel-fill" />
                      </div>
                    </div>

                    <div className="ahilya-weaver-arch-body">
                      <span className="ahilya-weaver-loc">{weaver.location}</span>
                      <h3 className="ahilya-weaver-name">{weaver.name}</h3>
                      <p className="ahilya-weaver-bio mb-0">{weaver.bio}</p>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Craftsmanship Process Timeline — Step Cards with Bespoke Step Imagery */}
      <section className="ahilya-about-bg-band ahilya-about-sec ahilya-cocoon-section">
        <img src={aboutBgProcess} alt="" aria-hidden="true" className="ahilya-about-band-img" />
        <div className="ahilya-about-band-scrim ahilya-about-scrim-warm" aria-hidden="true" />

        <div className="ahilya-container position-relative" style={{ zIndex: 2 }}>
          <SectionHeader
            title="From Cocoon to Heirloom"
            subtitle="Every Ahilya saree passes through four unhurried stages of handcraftsmanship."
            dividerVariant="diamond"
          />

          <div className="ahilya-cocoon-grid">
            {TIMELINE_STEPS.map((step, idx) => (
              <article className="ahilya-electric-card-container" key={step.title}>
                <div className="ahilya-electric-inner">
                  <div className="ahilya-electric-border-outer">
                    <div className="ahilya-electric-main-card" />
                  </div>
                  <div className="ahilya-electric-glow-1" aria-hidden="true" />
                  <div className="ahilya-electric-glow-2" aria-hidden="true" />
                </div>

                <div className="ahilya-electric-overlay-1" aria-hidden="true" />
                <div className="ahilya-electric-overlay-2" aria-hidden="true" />
                <div className="ahilya-electric-bg-glow" aria-hidden="true" />

                <div className="ahilya-electric-media" aria-hidden="true">
                  <img src={step.image} alt="" className="ahilya-electric-media-img" loading="lazy" />
                  <div className="ahilya-electric-media-scrim" />
                </div>

                <div className="ahilya-electric-content">
                  <div className="ahilya-electric-top">
                    <div className="ahilya-electric-glass">
                      <span>Step 0{idx + 1}</span>
                    </div>
                    <h3 className="ahilya-electric-title mb-0">
                      {step.title.replace(/^\d+\.\s*/, '')}
                    </h3>
                  </div>

                  <hr className="ahilya-electric-divider" />

                  <div className="ahilya-electric-bottom">
                    <p className="ahilya-electric-desc mb-0">{step.desc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Values — Full-Bleed Split Editorial Showcase (Left Value Cards + Full-Width BG) */}
      <section className="ahilya-values-split-band" aria-label="Our Values">
        <img
          src={aboutValuesSareeImg}
          alt=""
          aria-hidden="true"
          className="ahilya-values-split-bg"
          loading="lazy"
        />
        <div className="ahilya-values-split-scrim" aria-hidden="true" />

        <div className="ahilya-container position-relative" style={{ zIndex: 2 }}>
          <div className="ahilya-values-split-copy">
            <span className="ahilya-values-eyebrow">OUR ETHOS • HANDLOOM VALUES</span>
            <h2 className="ahilya-values-title">
              Heirloom Craft &amp;
              <br />
              <em>Our Values</em>
            </h2>

            <span className="ahilya-values-rule" aria-hidden="true" />

            <div className="ahilya-values-cards-grid">
              <article className="ahilya-values-mini-card">
                <span className="ahilya-values-mini-icon" aria-hidden="true">
                  <span className="material-symbols-outlined">workspace_premium</span>
                </span>
                <h3 className="ahilya-values-mini-title">Authenticity</h3>
                <p className="ahilya-values-mini-desc mb-0">
                  100% genuine handloom, Silk Mark certified &amp; cluster-traceable.
                </p>
              </article>

              <article className="ahilya-values-mini-card">
                <span className="ahilya-values-mini-icon" aria-hidden="true">
                  <span className="material-symbols-outlined">verified</span>
                </span>
                <h3 className="ahilya-values-mini-title">Quality</h3>
                <p className="ahilya-values-mini-desc mb-0">
                  Pure mulberry silk &amp; tested zari with 12-point inspection.
                </p>
              </article>

              <article className="ahilya-values-mini-card">
                <span className="ahilya-values-mini-icon" aria-hidden="true">
                  <span className="material-symbols-outlined">handshake</span>
                </span>
                <h3 className="ahilya-values-mini-title">Fair Trade</h3>
                <p className="ahilya-values-mini-desc mb-0">
                  Direct weaver partnerships, fair wages &amp; loom support.
                </p>
              </article>
            </div>

            <div className="ahilya-values-actions mt-4">
              <Link to="/collections" className="ahilya-values-outline-btn">
                VIEW THE COLLECTION
              </Link>
              <span className="ahilya-values-meta">SINCE 1984</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Words from Our Patrons — Same Full-Width Floral Band as HomePage */}
      <section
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
              eyebrow="Patron Stories"
              title="Words from Our Patrons"
              dividerVariant="paisley"
            />

            <div className="ahilya-testimonial-carousel-wrap">
              <button
                type="button"
                className="ahilya-testimonial-nav ahilya-testimonial-nav--prev"
                onClick={prevSlide}
                aria-label="Previous testimonial"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_left
                </span>
              </button>

              <div className="ahilya-testimonial-viewport">
                <div
                  className="ahilya-testimonial-track"
                  style={{ transform: `translateX(-${slideIdx * 100}%)` }}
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
                onClick={nextSlide}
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
                  aria-selected={idx === slideIdx}
                  aria-label={`Show testimonial ${idx + 1} from ${item.author}`}
                  className={`ahilya-testimonial-dot ${idx === slideIdx ? 'is-active' : ''}`}
                  onClick={() => setSlideIdx(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
