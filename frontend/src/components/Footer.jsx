import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import footerPeacockBg from '../assets/images/footer-peacock-bg.jpg';
import ahilyaLogo from '../assets/images/Ahilya_logo.png';
import { GoldOrnamentDivider, TempleBorderPattern } from './GoldDivider';

export default function Footer() {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 180);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
    <footer id="footer" className="ahilya-footer">
      {/* Temple-border pattern on footer top edge */}
      <div className="ahilya-footer-top-border position-relative" style={{ zIndex: 2 }}>
        <TempleBorderPattern idSuffix="footer" />
      </div>

      {/* Animated Gold Shimmer Accent Line */}
      <div className="ahilya-footer-shimmer-line position-relative" style={{ zIndex: 2 }} aria-hidden="true" />

      {/* Horizontal Royal Peacock & Mandala Stage (Left & Right Anchored Uncropped Wings) */}
      <div className="ahilya-footer-stage">
        <div className="ahilya-footer-wing ahilya-footer-wing--left" aria-hidden="true">
          <img
            src={footerPeacockBg}
            alt=""
            className="ahilya-footer-wing-img ahilya-footer-wing-img--left"
          />
        </div>

        <div className="ahilya-footer-wing ahilya-footer-wing--right" aria-hidden="true">
          <img
            src={footerPeacockBg}
            alt=""
            className="ahilya-footer-wing-img ahilya-footer-wing-img--right"
          />
        </div>

        {/* Centered Watermark Logo Behind Footer Text */}
        <img
          src={ahilyaLogo}
          alt=""
          aria-hidden="true"
          className="ahilya-footer-center-logo"
        />

        <div className="ahilya-container ahilya-footer-content py-4">
        <div className="ahilya-footer-inner">
          {/* 4-Column Navigation & Atelier Details */}
        <div className="row ahilya-gutter pb-3">
          <div className="col-6 col-lg-3">
            <h4 className="ahilya-footer-heading">Collections</h4>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>
                <Link to="/shop-all?weave=Paithani" className="ahilya-footer-link">
                  <span>Paithani Silk</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/shop-all?weave=Banarasi" className="ahilya-footer-link">
                  <span>Banarasi Katan</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/shop-all?weave=Kanjivaram" className="ahilya-footer-link">
                  <span>Kanjivaram Pattu</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/shop-all?fabric=Chanderi" className="ahilya-footer-link">
                  <span>Chanderi &amp; Cotton</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/shop-all?weave=Patola" className="ahilya-footer-link">
                  <span>Patola Double Ikat</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h4 className="ahilya-footer-heading">Client Concierge</h4>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>
                <Link to="/account" className="ahilya-footer-link">
                  <span>Track Your Order</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="ahilya-footer-link">
                  <span>Saved Wishlist</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/cart" className="ahilya-footer-link">
                  <span>Shopping Bag</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="ahilya-footer-link">
                  <span>Shipping &amp; Returns</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/product" className="ahilya-footer-link">
                  <span>Silk Care Guide</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h4 className="ahilya-footer-heading">The Atelier</h4>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li>
                <Link to="/about" className="ahilya-footer-link">
                  <span>Our Heritage Story</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/collections" className="ahilya-footer-link">
                  <span>Weaving Clusters</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/shop-all?occasion=Bridal" className="ahilya-footer-link">
                  <span>Bridal Trousseau</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link to="/shop-all" className="ahilya-footer-link">
                  <span>Shop All Sarees</span>
                  <span className="ahilya-footer-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h4 className="ahilya-footer-heading">Flagship Boutique</h4>
            <ul className="list-unstyled ahilya-footer-contact-list mb-3">
              <li className="ahilya-footer-contact-item">
                <span className="material-symbols-outlined ahilya-footer-contact-icon" aria-hidden="true">
                  location_on
                </span>
                <span>18, Rampart Row, Kala Ghoda, Mumbai 400001</span>
              </li>
              <li className="ahilya-footer-contact-item">
                <span className="material-symbols-outlined ahilya-footer-contact-icon" aria-hidden="true">
                  call
                </span>
                <a href="tel:+912248901234" className="ahilya-footer-contact-link">
                  +91 22 4890 1234
                </a>
              </li>
              <li className="ahilya-footer-contact-item">
                <span className="material-symbols-outlined ahilya-footer-contact-icon" aria-hidden="true">
                  mail
                </span>
                <a href="mailto:care@ahilyasarees.in" className="ahilya-footer-contact-link">
                  care@ahilyasarees.in
                </a>
              </li>
              <li className="ahilya-footer-contact-item">
                <span className="material-symbols-outlined ahilya-footer-contact-icon" aria-hidden="true">
                  schedule
                </span>
                <span>Mon – Sat · 10:30 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Center 120px Gold Divider */}
        <div className="d-flex justify-content-center my-3">
          <GoldOrnamentDivider variant="paisley" />
        </div>

        {/* Bottom Copyright & Payment Strip */}
        <div className="ahilya-footer-bottom pt-3 d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <p className="typo-caption text-muted-heritage mb-0">
            © {new Date().getFullYear()} Ahilya Sarees • Handcrafted in India
          </p>

          <div className="d-flex flex-wrap align-items-center justify-content-center gap-2">
            <span className="ahilya-payment-pill">UPI</span>
            <span className="ahilya-payment-pill">Visa</span>
            <span className="ahilya-payment-pill">Mastercard</span>
            <span className="ahilya-payment-pill">RuPay</span>
            <span className="ahilya-payment-pill">COD</span>
          </div>
        </div>
        </div>
      </div>
      </div>
    </footer>

    {/* Floating Right-Side Back to Top Button */}
    <button
      type="button"
      onClick={scrollToTop}
      className={`ahilya-floating-back-top ${showBackTop ? 'is-visible' : ''}`}
      aria-label="Back to Top"
      title="Back to Top"
    >
      <span
        className="material-symbols-outlined ahilya-back-top-arrow"
        style={{ fontSize: '20px' }}
        aria-hidden="true"
      >
        arrow_upward
      </span>
    </button>
    </>
  );
}
