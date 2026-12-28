import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { formatINR, SAREES } from '../data/sareesData';
import { useStore } from '../context/StoreContext';
import './ShopAllPage.css';

const FABRICS = [
  { value: 'Pure Silk', label: 'Pure Silk' },
  { value: 'Kanjivaram', label: 'Kanjivaram' },
  { value: 'Banarasi Brocade', label: 'Banarasi Brocade' },
  { value: 'Organza & Tissue', label: 'Organza & Tissue' },
];

const PRICES = [
  { value: 'under-10000', label: '₹2,000 – ₹10,000' },
  { value: '10000-20000', label: '₹10,000 – ₹20,000' },
  { value: '20000-plus', label: '₹20,000 – ₹25,000+' },
];

const COLORS = [
  { value: 'maroon', label: 'Crimson & Maroon', bg: '#7B2014' },
  { value: 'gold', label: 'Antique Gold', bg: '#C89428' },
  { value: 'cream', label: 'Ivory Cream', bg: '#EFE8DA' },
  { value: 'green', label: 'Emerald Green', bg: '#1D563B' },
];

const OCCASIONS = [
  { value: 'Bridal', label: 'Bridal & Wedding' },
  { value: 'Festive', label: 'Festive Celebrations' },
  { value: 'Puja', label: 'Puja & Ceremonial' },
  { value: 'Everyday', label: 'Everyday Elegance' },
];

const WEAVES = ['Paithani', 'Kanjivaram', 'Banarasi', 'Maheshwari', 'Patola', 'Kaushalya'];

function EditorialSareeCard({ saree }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const isLiked = wishlist.includes(saree.id);

  const discountPct =
    saree.originalPrice && saree.originalPrice > saree.price
      ? Math.round(((saree.originalPrice - saree.price) / saree.originalPrice) * 100)
      : 0;

  const handleAdd = () => {
    addToCart(saree.id, saree.colorLabel);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="ahilya-ed-card">
      <div className="ahilya-ed-img-wrap">
        <Link to={`/product/${saree.id}`} className="d-block w-100 h-100">
          <img
            src={saree.image}
            alt={saree.name}
            className="ahilya-ed-img"
            loading="lazy"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(saree.id)}
          aria-label={isLiked ? `Remove ${saree.name} from wishlist` : `Save ${saree.name} to wishlist`}
          className={`ahilya-ed-heart-btn ${isLiked ? 'is-active' : ''}`}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            favorite
          </span>
        </button>
      </div>

      <span className="ahilya-ed-weave">{saree.weave}</span>
      <Link to={`/product/${saree.id}`} className="ahilya-ed-title-link">
        <h2 className="ahilya-ed-title">{saree.name}</h2>
      </Link>

      <div className="ahilya-ed-price-row tabular-nums">
        <div className="ahilya-ed-price-meta">
          <span className="ahilya-ed-price">{formatINR(saree.price)}</span>
          {saree.originalPrice && saree.originalPrice > saree.price && (
            <span className="ahilya-ed-mrp">{formatINR(saree.originalPrice)}</span>
          )}
          {discountPct > 0 && <span className="ahilya-ed-off">{discountPct}% off</span>}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${saree.name} to cart`}
          title={justAdded ? 'Added to cart' : 'Add to cart'}
          className={`ahilya-ed-cart-icon-btn ${justAdded ? 'is-added' : ''}`}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            {justAdded ? 'check' : 'add_shopping_cart'}
          </span>
        </button>
      </div>
    </article>
  );
}

export default function ShopAllPage() {
  const [searchParams] = useSearchParams();
  const initialWeave = searchParams.get('weave');
  const initialPrice = searchParams.get('price');
  const initialOccasion = searchParams.get('occasion');
  const initialFabric = searchParams.get('fabric');
  const queryTerm = searchParams.get('q') || '';

  const [selectedFabrics, setSelectedFabrics] = useState(initialFabric ? [initialFabric] : []);
  const [selectedPrices, setSelectedPrices] = useState(initialPrice ? [initialPrice] : []);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedOccasions, setSelectedOccasions] = useState(initialOccasion ? [initialOccasion] : []);
  const [selectedWeaves, setSelectedWeaves] = useState(initialWeave ? [initialWeave] : []);
  const [sortBy, setSortBy] = useState('popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState({
    fabric: false,
    occasion: false,
    price: false,
  });

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    setSelectedWeaves(initialWeave ? [initialWeave] : []);
    setSelectedPrices(initialPrice ? [initialPrice] : []);
    setSelectedOccasions(initialOccasion ? [initialOccasion] : []);
    setSelectedFabrics(initialFabric ? [initialFabric] : []);
    setCurrentPage(1);
  }, [initialWeave, initialPrice, initialOccasion, initialFabric]);

  const toggleItem = (setter, value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSelectedFabrics([]);
    setSelectedPrices([]);
    setSelectedColors([]);
    setSelectedOccasions([]);
    setSelectedWeaves([]);
    setCurrentPage(1);
  };

  const filteredSarees = useMemo(() => {
    const q = queryTerm.trim().toLowerCase();
    const list = SAREES.filter((saree) => {
      if (q) {
        const hay = `${saree.name} ${saree.fabric} ${saree.weave} ${saree.colorLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (selectedFabrics.length > 0 && !selectedFabrics.includes(saree.fabricFilter)) {
        return false;
      }
      if (selectedColors.length > 0 && !selectedColors.includes(saree.color)) {
        return false;
      }
      if (selectedOccasions.length > 0 && !selectedOccasions.includes(saree.occasion)) {
        return false;
      }
      if (selectedWeaves.length > 0) {
        const matchesWeave = selectedWeaves.some((w) => {
          if (w === 'Maheshwari') return saree.weave === 'Maheshwari' || saree.weave === 'Chanderi' || saree.weave === 'Everyday';
          if (w === 'Kaushalya') return ['Paithani', 'Banarasi', 'Kanjivaram', 'Patola'].includes(saree.weave);
          return saree.weave === w;
        });
        if (!matchesWeave) return false;
      }
      if (selectedPrices.length > 0) {
        const matchesRange = selectedPrices.some((range) => {
          if (range === 'under-10000') return saree.price < 10000;
          if (range === '10000-20000') return saree.price >= 10000 && saree.price <= 20000;
          if (range === '20000-plus') return saree.price > 20000;
          return true;
        });
        if (!matchesRange) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'newest') return [...list].reverse();
    return list;
  }, [queryTerm, selectedFabrics, selectedPrices, selectedColors, selectedOccasions, selectedWeaves, sortBy]);

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filteredSarees.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedSarees = filteredSarees.slice((safePage - 1) * pageSize, safePage * pageSize);

  const activeFilterCount =
    selectedFabrics.length +
    selectedPrices.length +
    selectedColors.length +
    selectedOccasions.length +
    selectedWeaves.length;

  const renderFilterSections = () => (
    <>
      <div className="ahilya-refine-head">
        <h2 className="ahilya-refine-title">Refine</h2>
        {activeFilterCount > 0 && (
          <button type="button" onClick={clearAllFilters} className="ahilya-refine-reset">
            Reset
          </button>
        )}
      </div>

      {/* Weave type */}
      <div className="ahilya-refine-group">
        <h3 className="ahilya-refine-group-title">Weave type</h3>
        <div className="ahilya-refine-check-list">
          {WEAVES.map((w) => {
            const active = selectedWeaves.includes(w);
            return (
              <button
                key={w}
                type="button"
                aria-pressed={active}
                onClick={() => toggleItem(setSelectedWeaves, w)}
                className={`ahilya-refine-check-item ${active ? 'is-active' : ''}`}
              >
                <span className="ahilya-refine-box" aria-hidden="true" />
                <span>{w}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Colour */}
      <div className="ahilya-refine-group">
        <h3 className="ahilya-refine-group-title">Colour</h3>
        <div className="ahilya-refine-swatch-row">
          {COLORS.map((c) => {
            const active = selectedColors.includes(c.value);
            return (
              <button
                key={c.value}
                type="button"
                aria-pressed={active}
                aria-label={c.label}
                title={c.label}
                onClick={() => toggleItem(setSelectedColors, c.value)}
                className={`ahilya-refine-swatch ${active ? 'is-active' : ''}`}
                style={{ backgroundColor: c.bg }}
              />
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className="ahilya-refine-group">
        <button
          type="button"
          className="ahilya-refine-acc-btn"
          aria-expanded={openGroups.price}
          onClick={() => toggleGroup('price')}
        >
          <h3 className="ahilya-refine-group-title">Price</h3>
        </button>
        <p className="ahilya-refine-price-range mt-2">₹2,000 to ₹25,000</p>
        {openGroups.price && (
          <div className="ahilya-refine-check-list mt-2">
            {PRICES.map((p) => {
              const active = selectedPrices.includes(p.value);
              return (
                <button
                  key={p.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleItem(setSelectedPrices, p.value)}
                  className={`ahilya-refine-check-item ${active ? 'is-active' : ''}`}
                >
                  <span className="ahilya-refine-box" aria-hidden="true" />
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Fabric + */}
      <div className="ahilya-refine-group">
        <button
          type="button"
          className="ahilya-refine-acc-btn"
          aria-expanded={openGroups.fabric}
          onClick={() => toggleGroup('fabric')}
        >
          <h3 className="ahilya-refine-group-title">Fabric</h3>
          <span className="ahilya-refine-plus" aria-hidden="true">
            {openGroups.fabric ? '−' : '+'}
          </span>
        </button>

        {openGroups.fabric && (
          <div className="ahilya-refine-check-list mt-3">
            {FABRICS.map((f) => {
              const active = selectedFabrics.includes(f.value);
              return (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleItem(setSelectedFabrics, f.value)}
                  className={`ahilya-refine-check-item ${active ? 'is-active' : ''}`}
                >
                  <span className="ahilya-refine-box" aria-hidden="true" />
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Occasion + */}
      <div className="ahilya-refine-group">
        <button
          type="button"
          className="ahilya-refine-acc-btn"
          aria-expanded={openGroups.occasion}
          onClick={() => toggleGroup('occasion')}
        >
          <h3 className="ahilya-refine-group-title">Occasion</h3>
          <span className="ahilya-refine-plus" aria-hidden="true">
            {openGroups.occasion ? '−' : '+'}
          </span>
        </button>

        {openGroups.occasion && (
          <div className="ahilya-refine-check-list mt-3">
            {OCCASIONS.map((o) => {
              const active = selectedOccasions.includes(o.value);
              return (
                <button
                  key={o.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleItem(setSelectedOccasions, o.value)}
                  className={`ahilya-refine-check-item ${active ? 'is-active' : ''}`}
                >
                  <span className="ahilya-refine-box" aria-hidden="true" />
                  <span>{o.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </>
  );

  return (
    <div className="ahilya-shop-page">
      <section id="catalog-grid" className="ahilya-shop-catalog-section">
        {/* Mobile Filter & Sort Toolbar */}
        <div className="d-flex d-lg-none align-items-center justify-content-between gap-2 mb-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((prev) => !prev)}
            aria-expanded={mobileFilterOpen}
            className="btn-ahilya-outline-gold btn-ahilya-sm"
          >
            <span className="material-symbols-outlined ahilya-gold-icon" aria-hidden="true">
              tune
            </span>
            <span>Refine</span>
          </button>

          <div className="ahilya-shop-sort-wrap">
            <span>Sort by</span>
            <select
              aria-label="Sort sarees"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="ahilya-shop-sort-select"
            >
              <option value="popularity">Popularity</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {mobileFilterOpen && (
          <aside aria-label="Mobile product filters" className="d-lg-none mb-4 pb-3 border-bottom">
            {renderFilterSections()}
          </aside>
        )}

        <div className="ahilya-shop-layout-row">
          <aside aria-label="Product filters" className="ahilya-shop-sidebar-col">
            {renderFilterSections()}
          </aside>

          <section aria-label="Saree catalog">
            <div className="ahilya-shop-topbar">
              <h1 className="ahilya-shop-heading">Handwoven sarees</h1>

              <div className="ahilya-shop-sort-wrap d-none d-lg-inline-flex">
                <label htmlFor="sort-select" className="mb-0">
                  Sort by
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="ahilya-shop-sort-select"
                >
                  <option value="popularity">Popularity</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {paginatedSarees.length === 0 ? (
              <div className="py-5 text-center d-flex flex-column align-items-center gap-3">
                <h2 className="typo-h3 mb-0">No Sarees Match These Filters</h2>
                <p className="typo-body text-muted-heritage mb-0">
                  Try clearing a few filters to explore our full handloom collection.
                </p>
                <button type="button" className="btn-ahilya-primary" onClick={clearAllFilters}>
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="ahilya-shop-products-grid">
                {paginatedSarees.map((saree) => (
                  <EditorialSareeCard key={`${saree.id}-${safePage}`} saree={saree} />
                ))}
              </div>
            )}

            {filteredSarees.length > 0 && totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="pt-4 mt-4 border-top d-flex flex-wrap align-items-center justify-content-center gap-2"
                style={{ borderColor: '#EAE4DC' }}
              >
                <button
                  type="button"
                  className="ahilya-page-btn"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  ← Prev
                </button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    aria-current={pageNum === safePage ? 'page' : undefined}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`ahilya-page-btn ${pageNum === safePage ? 'is-active' : ''}`}
                  >
                    {pageNum}
                  </button>
                ))}
                <button
                  type="button"
                  className="ahilya-page-btn"
                  disabled={safePage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next →
                </button>
              </nav>
            )}
          </section>
        </div>
      </section>
    </div>
  );
}
