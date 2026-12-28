import React from 'react';
import { Link } from 'react-router-dom';
import { formatINR, HERO_IMAGES, SAREES } from '../data/sareesData';
import { useStore } from '../context/StoreContext';
import wishlistHeroImg from '../assets/images/wishlist-hero.jpg';

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, moveWishlistToCart, toggleWishlist, showToast } = useStore();

  const savedSarees = SAREES.filter((s) => wishlist.includes(s.id));
  const recommendedSarees = SAREES.filter((s) => !wishlist.includes(s.id)).slice(0, 5);

  const handleMoveAllToBag = () => {
    savedSarees.forEach((s) => moveWishlistToCart(s.id));
    showToast(`${savedSarees.length} ${savedSarees.length === 1 ? 'saree' : 'sarees'} moved to your shopping bag`);
  };

  return (
    <div className="ahilya-wish-page">
      {/* 30vh Royal Trousseau Hero Banner */}
      <section className="ahilya-wish-header ahilya-wish-hero">
        <img
          src={wishlistHeroImg}
          alt=""
          aria-hidden="true"
          className="ahilya-wish-hero-bg"
        />
        <div className="ahilya-wish-hero-scrim" aria-hidden="true" />
        <div className="ahilya-container ahilya-wish-hero-content">
          <nav aria-label="Breadcrumb" className="ahilya-wish-breadcrumb ahilya-wish-breadcrumb--hero mb-2">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>My Wishlist</span>
          </nav>

          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3">
            <div>
              <p className="ahilya-wish-eyebrow ahilya-wish-eyebrow--hero mb-1">CURATED HEIRLOOMS</p>
              <div className="d-flex flex-wrap align-items-center gap-3">
                <h1 className="ahilya-wish-title ahilya-wish-title--hero mb-0">
                  My <em>Wishlist</em>
                </h1>
                <span className="ahilya-wish-count-pill tabular-nums">
                  {savedSarees.length} {savedSarees.length === 1 ? 'Saree' : 'Sarees'}
                </span>
              </div>
            </div>

            {savedSarees.length > 0 && (
              <div className="d-flex flex-wrap align-items-center gap-2">
                <Link to="/shop-all" className="ahilya-contact-outline-ivory-btn">
                  Explore More
                </Link>
                <button
                  type="button"
                  onClick={handleMoveAllToBag}
                  className="ahilya-contact-gold-btn"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '17px' }} aria-hidden="true">
                    shopping_bag
                  </span>
                  <span>Move All to Bag</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="ahilya-container ahilya-wish-main">
        {savedSarees.length === 0 ? (
          <div className="ahilya-wish-empty-card mx-auto text-center">
            <img
              src={HERO_IMAGES.wishlistEmpty}
              alt="Folded silk saree heirloom illustration"
              className="ahilya-wish-empty-img mx-auto mb-3"
            />
            <p className="ahilya-wish-eyebrow mb-1">YOUR TREASURY AWAITS</p>
            <h2 className="ahilya-wish-empty-title mb-2">Your Wishlist is Empty</h2>
            <p className="ahilya-wish-empty-copy mx-auto mb-4">
              Save your favourite Paithani, Banarasi, and Kanjivaram weaves here to revisit them anytime or share with family.
            </p>
            <Link to="/shop-all" className="btn-ahilya-primary">
              <span>Explore Handloom Sarees</span>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        ) : (
          <div aria-label="Saved sarees" className="ahilya-wish-grid">
            {savedSarees.map((saree) => {
              const discountPct =
                saree.originalPrice && saree.originalPrice > saree.price
                  ? Math.round(((saree.originalPrice - saree.price) / saree.originalPrice) * 100)
                  : 0;

              return (
                <article className="ahilya-wish-card h-100 d-flex flex-column" key={saree.id}>
                    <div className="ahilya-wish-img-wrap">
                      <Link to={`/product/${saree.id}`} className="d-block w-100 h-100">
                        <img
                          src={saree.image}
                          alt={saree.name}
                          className="ahilya-wish-img"
                          loading="lazy"
                        />
                      </Link>
                      <span className="ahilya-wish-weave-badge">{saree.weave}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${saree.name} from wishlist`}
                        title="Remove from wishlist"
                        className="ahilya-wish-remove-btn"
                        onClick={() => removeFromWishlist(saree.id)}
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">
                          close
                        </span>
                      </button>
                    </div>

                    <div className="ahilya-wish-card-body d-flex flex-column justify-content-between flex-grow-1">
                      <div>
                        <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
                          <span
                            className={`ahilya-wish-stock ${
                              saree.stockStatus === 'Only 2 left' ? 'is-low' : ''
                            }`}
                          >
                            {saree.stockStatus}
                          </span>
                          <span className="ahilya-wish-fabric">{saree.fabric}</span>
                        </div>

                        <Link to={`/product/${saree.id}`} className="ahilya-wish-name-link">
                          <h2 className="ahilya-wish-card-name mb-2">{saree.name}</h2>
                        </Link>
                      </div>

                      <div>
                        <div className="d-flex flex-wrap align-items-baseline gap-2 tabular-nums mb-3">
                          <span className="ahilya-wish-price">{formatINR(saree.price)}</span>
                          {saree.originalPrice && (
                            <span className="ahilya-wish-mrp">{formatINR(saree.originalPrice)}</span>
                          )}
                          {discountPct > 0 && (
                            <span className="ahilya-wish-off">{discountPct}% off</span>
                          )}
                        </div>

                        <div className="d-flex align-items-center gap-2">
                          <button
                            type="button"
                            className="btn-ahilya-outline-gold btn-ahilya-sm flex-grow-1"
                            onClick={() => removeFromWishlist(saree.id)}
                          >
                            <span className="material-symbols-outlined" style={{ fontSize: '16px' }} aria-hidden="true">
                              delete
                            </span>
                            <span>Remove</span>
                          </button>
                          <Link
                            to={`/product/${saree.id}`}
                            aria-label={`View ${saree.name}`}
                            className="ahilya-wish-view-btn"
                            title="View Details"
                          >
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                              visibility
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Curated Recommendations Strip */}
      {recommendedSarees.length > 0 && (
        <section className="ahilya-container ahilya-wish-rec-section">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-3">
            <div>
              <p className="ahilya-wish-eyebrow mb-1">YOU MAY ALSO ADMIRE</p>
              <h2 className="ahilya-wish-rec-heading mb-0">Curated From Our Looms</h2>
            </div>
            <Link to="/shop-all" className="ahilya-wish-view-all">
              View All Sarees →
            </Link>
          </div>

          <div className="ahilya-wish-grid">
            {recommendedSarees.map((saree) => (
              <article className="ahilya-wish-card ahilya-wish-card--compact h-100 d-flex flex-column" key={saree.id}>
                  <div className="ahilya-wish-img-wrap">
                    <Link to={`/product/${saree.id}`} className="d-block w-100 h-100">
                      <img
                        src={saree.image}
                        alt={saree.name}
                        className="ahilya-wish-img"
                        loading="lazy"
                      />
                    </Link>
                    <button
                      type="button"
                      aria-label={`Save ${saree.name} to wishlist`}
                      className="ahilya-wish-save-btn"
                      onClick={() => toggleWishlist(saree.id)}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        favorite
                      </span>
                    </button>
                  </div>
                  <div className="ahilya-wish-card-body">
                    <span className="ahilya-wish-fabric d-block mb-1">{saree.weave}</span>
                    <Link to={`/product/${saree.id}`} className="ahilya-wish-name-link">
                      <h3 className="ahilya-wish-card-name mb-1">{saree.name}</h3>
                    </Link>
                    <span className="ahilya-wish-price tabular-nums">{formatINR(saree.price)}</span>
                  </div>
                </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
