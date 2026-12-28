import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { formatINR, SAREES } from '../data/sareesData';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { GoldOrnamentDivider, GoldSectionRule } from '../components/GoldDivider';

const SWATCHES = [
  { name: 'Saffron Rust', color: '#B5471B' },
  { name: 'Wine Maroon', color: '#6D1A2B' },
  { name: 'Festive Gold', color: '#C8993A' },
  { name: 'Deep Brown', color: '#33211A' },
];

const DRAPE_OPTIONS = [
  { id: 'standard', label: 'Standard' },
  { id: 'fall-pico', label: 'Fall & Pico' },
  { id: 'blouse', label: 'Stitched Blouse' },
];

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const saree = SAREES.find((s) => s.id === id) || SAREES[1];

  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.includes(saree.id);

  const gallery =
    saree.gallery && saree.gallery.length > 0
      ? saree.gallery
      : [{ label: saree.name, src: saree.image }];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = (gallery[activeIndex] && gallery[activeIndex].src) || gallery[0].src;
  const [hoverZoom, setHoverZoom] = useState({ active: false, x: 50, y: 50 });
  const [selectedColor, setSelectedColor] = useState(saree.colorLabel || 'Saffron Rust');
  const [selectedDrape, setSelectedDrape] = useState('standard');
  const [activeTab, setActiveTab] = useState('specs');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setHoverZoom({ active: false, x: 50, y: 50 });
    setSelectedColor(saree.colorLabel || 'Saffron Rust');
    setSelectedDrape('standard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [saree.id]);

  const discountPct = saree.originalPrice
    ? Math.round(((saree.originalPrice - saree.price) / saree.originalPrice) * 100)
    : 0;

  const relatedSarees = SAREES.filter((item) => item.id !== saree.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(saree.id, selectedColor);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  const handleBuyNow = () => {
    addToCart(saree.id, selectedColor);
    navigate('/checkout');
  };

  const handleImageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setHoverZoom({ active: true, x, y });
  };

  const handleNextThumb = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
  };

  return (
    <div className="ahilya-container ahilya-pdp-page d-flex flex-column gap-5">
      {/* Above-the-Fold Device-Height Product Stage (Reference Layout + Amazon Hover Zoom) */}
      <section className="ahilya-pdp-stage" aria-label={saree.fullName}>
        {/* Left: Vertical Thumbnail Strip + Tall Main Image with Amazon Hover Zoom */}
        <div className="ahilya-pdp-gallery-col">
          <div className="ahilya-pdp-vthumbs" role="listbox" aria-label="Product views">
            {gallery.slice(0, 4).map((thumb, idx) => (
              <button
                key={thumb.label}
                type="button"
                role="option"
                aria-selected={activeIndex === idx}
                aria-label={thumb.label}
                onClick={() => setActiveIndex(idx)}
                className={`ahilya-pdp-vthumb ${activeIndex === idx ? 'is-active' : ''}`}
              >
                <img src={thumb.src} alt={thumb.label} />
              </button>
            ))}
            {gallery.length > 1 && (
              <button
                type="button"
                className="ahilya-pdp-vthumb-next"
                onClick={handleNextThumb}
                aria-label="Next product image"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_downward
                </span>
              </button>
            )}
          </div>

          <div
            className="ahilya-pdp-main-stage"
            onMouseEnter={handleImageMouseMove}
            onMouseMove={handleImageMouseMove}
            onMouseLeave={() => setHoverZoom((z) => ({ ...z, active: false }))}
          >
            <img
              src={activeImage}
              alt={saree.fullName}
              className="ahilya-pdp-stage-img"
            />

            {/* Translucent Lens Reticle Tracking Cursor */}
            {hoverZoom.active && (
              <div
                className="ahilya-pdp-lens d-none d-lg-block"
                style={{
                  left: `${Math.max(14, Math.min(86, hoverZoom.x))}%`,
                  top: `${Math.max(14, Math.min(86, hoverZoom.y))}%`,
                }}
                aria-hidden="true"
              />
            )}

            <span className="ahilya-pdp-zoom-hint d-none d-lg-inline-flex" aria-hidden="true">
              <span className="material-symbols-outlined">zoom_in</span>
            </span>
          </div>
        </div>

        {/* Right: Clean Reference-Style Summary Panel (Replaced by Amazon Zoom Preview on Hover) */}
        <div className="ahilya-pdp-details-col">
          {/* Amazon-Style Side Zoom Detail Window */}
          {hoverZoom.active && (
            <div
              className="ahilya-pdp-amazon-zoom d-none d-lg-block"
              style={{
                backgroundImage: `url(${activeImage})`,
                backgroundPosition: `${hoverZoom.x}% ${hoverZoom.y}%`,
              }}
              aria-hidden="true"
            />
          )}

          <div className="ahilya-pdp-clean-info">
            <div className="d-flex align-items-center gap-2">
              <span className="ahilya-pdp-badge-pill">
                {saree.isNew ? 'New Arrival' : saree.weave}
              </span>
            </div>

            <h1 className="ahilya-pdp-ref-title">{saree.fullName}</h1>

            <div className="d-flex align-items-center gap-2">
              <div className="d-flex align-items-center ahilya-pdp-stars" aria-label={`Rated ${saree.rating} out of 5`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className="material-symbols-outlined material-symbols-filled"
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <a
                href="#product-tabs"
                onClick={() => setActiveTab('reviews')}
                className="ahilya-pdp-review-link tabular-nums"
              >
                {saree.rating} ({saree.reviewsCount} reviews)
              </a>
            </div>

            <div className="d-flex flex-wrap align-items-center gap-2 tabular-nums">
              <span className="ahilya-pdp-ref-price">{formatINR(saree.price)}</span>
              {saree.originalPrice && (
                <span className="ahilya-pdp-ref-mrp text-decoration-line-through">
                  {formatINR(saree.originalPrice)}
                </span>
              )}
              {discountPct > 0 && (
                <span className="ahilya-pdp-ref-off">{discountPct}% OFF</span>
              )}
            </div>

            <p className="ahilya-pdp-ref-desc mb-0">{saree.description}</p>

            <hr className="ahilya-pdp-rule my-1" />

            {/* Color Swatches */}
            <div>
              <span className="ahilya-pdp-ref-label">
                Color: <strong>{selectedColor}</strong>
              </span>
              <div className="d-flex align-items-center gap-2 mt-2">
                {SWATCHES.map((swatch) => (
                  <button
                    key={swatch.name}
                    type="button"
                    aria-label={swatch.name}
                    title={swatch.name}
                    onClick={() => setSelectedColor(swatch.name)}
                    className={`ahilya-pdp-swatch ${selectedColor === swatch.name ? 'is-active' : ''}`}
                    style={{ backgroundColor: swatch.color }}
                  />
                ))}
              </div>
            </div>

            {/* Drape Finish Selector (matches reference size-selector row) */}
            <div>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="ahilya-pdp-ref-label">
                  Drape: <strong>{DRAPE_OPTIONS.find((d) => d.id === selectedDrape)?.label}</strong>
                </span>
                <span className="ahilya-pdp-size-note">5.5m + 0.85m blouse</span>
              </div>
              <div className="d-flex flex-wrap gap-2">
                {DRAPE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={selectedDrape === opt.id}
                    onClick={() => setSelectedDrape(opt.id)}
                    className={`ahilya-pdp-opt-btn ${selectedDrape === opt.id ? 'is-active' : ''}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart + Buy Now + Wishlist Square Button */}
            <div className="d-flex flex-wrap flex-sm-nowrap align-items-center gap-2 mt-1">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`ahilya-pdp-cart-btn flex-grow-1 ${addedFeedback ? 'is-added' : ''}`}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  shopping_bag
                </span>
                <span>{addedFeedback ? 'Added to Cart' : 'Add to Cart'}</span>
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="ahilya-pdp-buy-btn flex-grow-1"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  bolt
                </span>
                <span>Buy Now</span>
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(saree.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={isWishlisted}
                className={`ahilya-pdp-wish-btn ${isWishlisted ? 'is-active' : ''}`}
              >
                <span
                  className={`material-symbols-outlined ${isWishlisted ? 'material-symbols-filled' : ''}`}
                  aria-hidden="true"
                >
                  favorite
                </span>
              </button>
            </div>

            {/* Compact 3-Column Trust Row (matches reference footer row) */}
            <div className="ahilya-pdp-ref-trust">
              <div>
                <span className="material-symbols-outlined" aria-hidden="true">local_shipping</span>
                <div>
                  <strong>Free Shipping</strong>
                  <small>On orders over ₹2,999</small>
                </div>
              </div>
              <div>
                <span className="material-symbols-outlined" aria-hidden="true">assignment_return</span>
                <div>
                  <strong>Easy Returns</strong>
                  <small>14-day return policy</small>
                </div>
              </div>
              <div>
                <span className="material-symbols-outlined" aria-hidden="true">verified</span>
                <div>
                  <strong>Silk Mark</strong>
                  <small>100% pure handloom</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GoldSectionRule variant="diamond" />

      {/* Concise 3-Tab Details Strip */}
      <section id="product-tabs" className="ahilya-pdp-tabs-card">
        <div role="tablist" aria-label="Product information" className="ahilya-pdp-tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'specs'}
            className={`ahilya-pdp-tab ${activeTab === 'specs' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('specs')}
          >
            Details &amp; Specs
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'care'}
            className={`ahilya-pdp-tab ${activeTab === 'care' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('care')}
          >
            Care &amp; Shipping
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'reviews'}
            className={`ahilya-pdp-tab ${activeTab === 'reviews' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews ({saree.reviewsCount})
          </button>
        </div>

        <div className="ahilya-pdp-tab-body">
          {activeTab === 'specs' && (
            <div role="tabpanel" className="row g-3">
              <div className="col-6 col-md-3">
                <span className="ahilya-pdp-spec-key d-block">Origin</span>
                <span className="ahilya-pdp-spec-val">{saree.origin}</span>
              </div>
              <div className="col-6 col-md-3">
                <span className="ahilya-pdp-spec-key d-block">Saree Length</span>
                <span className="ahilya-pdp-spec-val">5.5 meters</span>
              </div>
              <div className="col-6 col-md-3">
                <span className="ahilya-pdp-spec-key d-block">Blouse Piece</span>
                <span className="ahilya-pdp-spec-val">0.85m unstitched</span>
              </div>
              <div className="col-6 col-md-3">
                <span className="ahilya-pdp-spec-key d-block">Authenticity</span>
                <span className="ahilya-pdp-spec-val">Silk Mark Certified</span>
              </div>
            </div>
          )}

          {activeTab === 'care' && (
            <div role="tabpanel" className="row g-3">
              <div className="col-12 col-md-6">
                <h4 className="ahilya-pdp-subhead">Garment Care</h4>
                <ul className="ahilya-pdp-clean-list mb-0">
                  <li>Dry clean only to protect silk lustre and zari.</li>
                  <li>Store in the complimentary breathable muslin bag.</li>
                  <li>Refold periodically along alternate creases.</li>
                </ul>
              </div>
              <div className="col-12 col-md-6">
                <h4 className="ahilya-pdp-subhead">Shipping &amp; Returns</h4>
                <ul className="ahilya-pdp-clean-list mb-0">
                  <li>Free insured shipping across India above ₹2,999.</li>
                  <li>Dispatched within 24–48 hours after quality check.</li>
                  <li>Easy 14-day return for unworn sarees with tags.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div role="tabpanel" className="row g-3">
              <div className="col-12 col-md-6">
                <article className="ahilya-pdp-review-card h-100">
                  <div className="d-flex align-items-center justify-content-between mb-1">
                    <strong>Ananya Deshmukh</strong>
                    <span className="typo-caption text-muted">Verified</span>
                  </div>
                  <p className="mb-0 text-muted-heritage">
                    &ldquo;The shade looks even richer in person, and the zari work feels weightless yet grand.&rdquo;
                  </p>
                </article>
              </div>
              <div className="col-12 col-md-6">
                <article className="ahilya-pdp-review-card h-100">
                  <div className="d-flex align-items-center justify-content-between mb-1">
                    <strong>Meera Iyer</strong>
                    <span className="typo-caption text-muted">Verified</span>
                  </div>
                  <p className="mb-0 text-muted-heritage">
                    &ldquo;Neatly packed in a muslin bag with the Silk Mark tag. Authentic handloom silk.&rdquo;
                  </p>
                </article>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* You May Also Like */}
      <section className="d-flex flex-column gap-4">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3">
          <div className="d-flex flex-column gap-1">
            <span className="typo-caption text-uppercase text-gold-accent">
              Complementary Drapes
            </span>
            <h2 className="typo-h2 mb-0" style={{ fontFamily: 'var(--font-traditional)' }}>
              You May Also Like
            </h2>
            <GoldOrnamentDivider variant="diamond" />
          </div>
          <Link to="/shop-all" className="btn-ahilya-outline-gold btn-ahilya-sm">
            View All →
          </Link>
        </div>

        <div className="row ahilya-gutter">
          {relatedSarees.map((item) => (
            <div className="col-6 col-lg-3" key={item.id}>
              <ProductCard saree={item} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
