import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ahilyaLogo from '../assets/images/Ahilya_logo.png';

const HERO_ROUTES = ['/', '/collections', '/contact', '/wishlist', '/cart', '/account'];
const LIGHT_HERO_ROUTES = [];

export default function Header() {
  const { cartCount, wishlist } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collectionsDropdown, setCollectionsDropdown] = useState(false);
  const [collectionsPinned, setCollectionsPinned] = useState(false);
  const collectionsRef = useRef(null);
  const isCollectionsOpen = collectionsDropdown || collectionsPinned;
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isHeroPage = HERO_ROUTES.includes(pathname);
  const isLightHero = LIGHT_HERO_ROUTES.includes(pathname);
  const isShopAllPage = pathname === '/shop-all';
  const transparentMode = isHeroPage && !isScrolled;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isCollectionsOpen) return undefined;
    const handleOutsideClick = (e) => {
      if (collectionsRef.current && !collectionsRef.current.contains(e.target)) {
        setCollectionsDropdown(false);
        setCollectionsPinned(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setCollectionsDropdown(false);
        setCollectionsPinned(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isCollectionsOpen]);

  const closeCollections = () => {
    setCollectionsDropdown(false);
    setCollectionsPinned(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/shop-all?q=${encodeURIComponent(q)}` : '/shop-all');
  };

  return (
    <header
      className={`ahilya-floating-header ${
        isShopAllPage
          ? 'is-shop-dark'
          : transparentMode
            ? `is-transparent-hero ${isLightHero ? 'is-light-hero' : ''}`
            : 'is-frosted'
      }`}
    >
      <div className="ahilya-container">
        <div className="ahilya-pill-shell">
          {/* Left: Desktop Nav Links + Mobile Hamburger */}
          <div className="ahilya-nav-left d-flex align-items-center">
            <button
              type="button"
              className="ahilya-icon-btn d-xl-none"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>

            <nav
              aria-label="Primary navigation"
              className="d-none d-xl-flex align-items-center gap-4"
            >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `ahilya-pill-link ${isActive ? 'active' : ''}`
              }
            >
              Home
            </NavLink>

            <div
              ref={collectionsRef}
              className="position-relative"
              onMouseEnter={() => setCollectionsDropdown(true)}
              onMouseLeave={() => setCollectionsDropdown(false)}
            >
              <button
                type="button"
                aria-expanded={isCollectionsOpen}
                aria-haspopup="true"
                className={`ahilya-pill-link d-inline-flex align-items-center gap-1 border-0 bg-transparent p-0 ${
                  pathname === '/collections' || isCollectionsOpen ? 'active' : ''
                }`}
                onClick={() => {
                  setCollectionsPinned((prev) => !prev);
                  setCollectionsDropdown(false);
                }}
              >
                <span>Collections</span>
                <span
                  className="material-symbols-outlined"
                  style={{
                    fontSize: '18px',
                    transform: isCollectionsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 180ms ease',
                  }}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>

              {isCollectionsOpen && (
                <div className="ahilya-nav-dropdown">
                  <Link
                    to="/collections"
                    className="ahilya-dropdown-item"
                    onClick={closeCollections}
                  >
                    All Collections
                  </Link>
                  <Link
                    to="/shop-all?weave=Paithani"
                    className="ahilya-dropdown-item"
                    onClick={closeCollections}
                  >
                    Kalyani — Paithani
                  </Link>
                  <Link
                    to="/shop-all?weave=Kanjivaram"
                    className="ahilya-dropdown-item"
                    onClick={closeCollections}
                  >
                    Salika — Kanjivaram
                  </Link>
                  <Link
                    to="/shop-all?weave=Banarasi"
                    className="ahilya-dropdown-item"
                    onClick={closeCollections}
                  >
                    Kashika — Banarasi
                  </Link>
                  <Link
                    to="/shop-all?weave=Maheshwari"
                    className="ahilya-dropdown-item"
                    onClick={closeCollections}
                  >
                    Narmada — Maheshwari
                  </Link>
                  <Link
                    to="/shop-all?weave=Patola"
                    className="ahilya-dropdown-item"
                    onClick={closeCollections}
                  >
                    Padmini — Patola
                  </Link>
                  <Link
                    to="/shop-all?weave=Kaushalya"
                    className="ahilya-dropdown-item"
                    onClick={closeCollections}
                  >
                    Kaushalya — 4-State Silks
                  </Link>
                </div>
              )}
            </div>

            <NavLink
              to="/shop-all"
              className={({ isActive }) =>
                `ahilya-pill-link ${isActive ? 'active' : ''}`
              }
            >
              Shop All
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `ahilya-pill-link ${isActive ? 'active' : ''}`
              }
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `ahilya-pill-link ${isActive ? 'active' : ''}`
              }
            >
              Contact
            </NavLink>
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <Link
            to="/"
            aria-label="Ahilya Sarees Home"
            className="ahilya-nav-center d-inline-flex align-items-center justify-content-center text-decoration-none flex-shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="ahilya-brand-emblem">
              <img
                src={ahilyaLogo}
                alt="Ahilya Sarees"
                className="ahilya-brand-logo-img"
              />
            </span>
          </Link>

          {/* Right: Utility Icons + CTA Button */}
          <div className="ahilya-nav-right d-flex align-items-center justify-content-end gap-1 gap-sm-2 flex-shrink-0">
            <button
              type="button"
              aria-label="Search sarees"
              className={`ahilya-icon-btn ${searchOpen ? 'active' : ''}`}
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                search
              </span>
            </button>

            <NavLink
              to="/wishlist"
              aria-label="Wishlist"
              className={({ isActive }) =>
                `ahilya-icon-btn d-none d-md-inline-flex ${isActive ? 'active' : ''}`
              }
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                favorite
              </span>
              {wishlist.length > 0 && (
                <span className="ahilya-badge-numeric">{wishlist.length}</span>
              )}
            </NavLink>

            <NavLink
              to="/account"
              aria-label="Account"
              className={({ isActive }) =>
                `ahilya-icon-btn d-none d-md-inline-flex ${isActive ? 'active' : ''}`
              }
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                person
              </span>
            </NavLink>

            <NavLink
              to="/cart"
              aria-label={`Shopping cart with ${cartCount} items`}
              className={({ isActive }) =>
                `ahilya-icon-btn ${isActive ? 'active' : ''}`
              }
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                shopping_bag
              </span>
              <span className="ahilya-badge-numeric">{cartCount}</span>
            </NavLink>

            <Link
              to="/shop-all"
              className="ahilya-pill-cta d-none d-sm-inline-flex"
            >
              <span>Shop Now</span>
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '18px' }}
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>
        </div>

        {/* Collapsible Search Drawer */}
        {searchOpen && (
          <div className="ahilya-pill-drawer mt-2">
            <form
              onSubmit={handleSearchSubmit}
              className="d-flex align-items-center gap-2 mx-auto"
              style={{ maxWidth: '560px' }}
            >
              <input
                type="search"
                className="ahilya-input"
                placeholder="Search Paithani, Banarasi, Kanjivaram, Chanderi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="submit" className="btn-ahilya-primary flex-shrink-0">
                Search
              </button>
            </form>
          </div>
        )}

        {/* Collapsible Mobile / Tablet Menu */}
        {mobileMenuOpen && (
          <nav aria-label="Mobile navigation" className="ahilya-pill-drawer d-xl-none mt-2">
            <div className="d-flex flex-column gap-1">
              <NavLink
                to="/"
                end
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `ahilya-mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/collections"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `ahilya-mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                Collections
              </NavLink>
              <NavLink
                to="/shop-all"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `ahilya-mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                Shop All
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `ahilya-mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                About
              </NavLink>
              <NavLink
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `ahilya-mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                Wishlist ({wishlist.length})
              </NavLink>
              <NavLink
                to="/account"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `ahilya-mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                My Account
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `ahilya-mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                Contact
              </NavLink>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
