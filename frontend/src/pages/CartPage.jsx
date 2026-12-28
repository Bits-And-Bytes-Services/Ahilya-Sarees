import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatINR, SAREES } from '../data/sareesData';
import { useStore } from '../context/StoreContext';
import cartHeroImg from '../assets/images/cart-hero.jpg';

export default function CartPage() {
  const {
    cartItems,
    subtotal,
    discountApplied,
    discountCode,
    discountAmount,
    updateCartQty,
    removeFromCart,
    applyDiscount,
    addToCart,
    wishlist,
    toggleWishlist,
    showToast,
  } = useStore();

  const [codeInput, setCodeInput] = useState(discountCode || '');

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const freeShipThreshold = 2999;
  const remainingForFreeShip = Math.max(0, freeShipThreshold - subtotal);
  const shippingFee = subtotal >= freeShipThreshold || subtotal === 0 ? 0 : 150;
  const total = Math.max(0, subtotal - discountAmount) + shippingFee;

  const cartIds = new Set(cartItems.map((i) => i.id));
  const recommendedSarees = SAREES.filter((s) => !cartIds.has(s.id)).slice(0, 4);

  const handleDiscountSubmit = (e) => {
    e.preventDefault();
    applyDiscount(codeInput || 'FESTIVE10');
  };

  const handleSaveForLater = (item) => {
    if (!wishlist.includes(item.id)) {
      toggleWishlist(item.id);
    }
    removeFromCart(item.id);
    showToast(`${item.name} moved to your wishlist`);
  };

  return (
    <div className="ahilya-cart-page">
      {/* 30vh Royal Packaging Hero & 2-Step Progress */}
      <section className="ahilya-cart-header ahilya-cart-hero">
        <img
          src={cartHeroImg}
          alt=""
          aria-hidden="true"
          className="ahilya-cart-hero-bg"
        />
        <div className="ahilya-cart-hero-scrim" aria-hidden="true" />
        <div className="ahilya-container ahilya-cart-hero-content">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <nav aria-label="Breadcrumb" className="ahilya-cart-breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Shopping Bag</span>
            </nav>

            <nav aria-label="Checkout progress" className="ahilya-cart-steps">
              <span className="ahilya-cart-step is-current">
                <span className="ahilya-cart-step-num">1</span>
                <span>Shopping Bag</span>
              </span>
              <span className="ahilya-cart-step-sep" aria-hidden="true" />
              <Link to="/checkout" className="ahilya-cart-step">
                <span className="ahilya-cart-step-num">2</span>
                <span>Checkout</span>
              </Link>
            </nav>
          </div>

          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3">
            <div>
              <p className="ahilya-cart-eyebrow mb-1">YOUR HEIRLOOM SELECTION</p>
              <div className="d-flex flex-wrap align-items-center gap-3">
                <h1 className="ahilya-cart-title mb-0">
                  Shopping <em>Bag</em>
                </h1>
                <span className="ahilya-cart-count-pill tabular-nums">
                  {totalCount} {totalCount === 1 ? 'Saree' : 'Sarees'}
                </span>
              </div>
            </div>

            <Link to="/shop-all" className="ahilya-contact-outline-ivory-btn">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </section>

      {/* Main Bag Content */}
      <section className="ahilya-container ahilya-cart-main">
        {cartItems.length === 0 ? (
          <div className="ahilya-cart-empty-card mx-auto text-center">
            <div className="ahilya-cart-empty-icon mx-auto mb-3" aria-hidden="true">
              <span className="material-symbols-outlined">shopping_bag</span>
            </div>
            <p className="ahilya-cart-eyebrow mb-1">BAG IS EMPTY</p>
            <h2 className="ahilya-cart-empty-title mb-2">Your Shopping Bag is Empty</h2>
            <p className="ahilya-cart-empty-copy mx-auto mb-4">
              Explore our handwoven Paithani, Banarasi, Kanjivaram, and Patola sarees to begin your heirloom collection.
            </p>
            <Link to="/shop-all" className="btn-ahilya-primary">
              <span>Explore Handloom Sarees</span>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            {/* Left: Cart Items */}
            <div className="col-12 col-lg-8 d-flex flex-column gap-3">
              {/* Free Shipping Status Strip */}
              <div className="ahilya-cart-ship-banner">
                <span className="material-symbols-outlined" aria-hidden="true">
                  local_shipping
                </span>
                <span>
                  {remainingForFreeShip === 0 ? (
                    <>
                      <strong>Complimentary insured shipping</strong> unlocked on this order.
                    </>
                  ) : (
                    <>
                      Add <strong>{formatINR(remainingForFreeShip)}</strong> more for complimentary insured shipping.
                    </>
                  )}
                </span>
              </div>

              {cartItems.map((item) => (
                <article key={item.id} className="ahilya-cart-item-card">
                  <div className="ahilya-cart-item-left">
                    <Link to={`/product/${item.id}`} className="ahilya-cart-thumb-link">
                      <img src={item.image} alt={item.name} className="ahilya-cart-item-thumb" />
                    </Link>

                    <div className="d-flex flex-column justify-content-between gap-1">
                      <div>
                        <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                          <span className="ahilya-cart-weave-tag">{item.weave}</span>
                          <span className="ahilya-cart-meta-text">{item.fabric}</span>
                        </div>
                        <Link to={`/product/${item.id}`} className="ahilya-cart-item-name-link">
                          <h2 className="ahilya-cart-item-name mb-1">{item.name}</h2>
                        </Link>
                        <p className="ahilya-cart-meta-text mb-1">
                          Colour: <strong>{item.selectedColor}</strong>
                        </p>
                      </div>

                      <div className="d-flex flex-wrap align-items-center gap-3 pt-1">
                        <span className="ahilya-cart-stock">
                          {item.stockStatus} · Free delivery
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSaveForLater(item)}
                          className="ahilya-cart-text-action"
                        >
                          Save for Later
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="ahilya-cart-text-action is-danger"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="ahilya-cart-item-right">
                    <div className="ahilya-qty-stepper">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        className="ahilya-qty-btn"
                        onClick={() => updateCartQty(item.id, -1)}
                      >
                        −
                      </button>
                      <span className="ahilya-cart-qty-val tabular-nums">{item.qty}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        className="ahilya-qty-btn"
                        onClick={() => updateCartQty(item.id, 1)}
                      >
                        +
                      </button>
                    </div>

                    <div className="text-end tabular-nums">
                      <div className="ahilya-cart-line-total">{formatINR(item.price * item.qty)}</div>
                      {item.qty > 1 && (
                        <div className="ahilya-cart-unit-price">{formatINR(item.price)} each</div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right: Sticky Order Summary */}
            <aside aria-label="Order summary" className="col-12 col-lg-4">
              <div className="ahilya-cart-summary-card">
                <div className="ahilya-cart-summary-head">
                  <p className="ahilya-cart-eyebrow mb-0">ORDER SUMMARY</p>
                  <span className="ahilya-cart-summary-items tabular-nums">
                    {totalCount} {totalCount === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {/* Promo Code Form */}
                <form onSubmit={handleDiscountSubmit} className="d-flex flex-column gap-2">
                  <label htmlFor="discount-code" className="ahilya-cart-promo-label">
                    Promo Code
                  </label>
                  <div className="d-flex align-items-center gap-2">
                    <input
                      id="discount-code"
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="Enter FESTIVE10"
                      className="ahilya-input flex-grow-1"
                    />
                    <button type="submit" className="btn-ahilya-outline-gold btn-ahilya-sm flex-shrink-0">
                      Apply
                    </button>
                  </div>
                  {discountApplied ? (
                    <p className="ahilya-cart-promo-ok mb-0">
                      <span className="material-symbols-outlined" aria-hidden="true">check_circle</span>
                      <span>{discountCode || 'FESTIVE10'} applied — 10% festive savings</span>
                    </p>
                  ) : (
                    <p className="ahilya-cart-promo-hint mb-0">
                      Try <strong>FESTIVE10</strong> for 10% off your order.
                    </p>
                  )}
                </form>

                {/* Breakdown */}
                <div className="ahilya-cart-breakdown tabular-nums">
                  <div className="ahilya-cart-breakdown-row">
                    <span>Subtotal</span>
                    <strong>{formatINR(subtotal)}</strong>
                  </div>
                  <div className="ahilya-cart-breakdown-row">
                    <span>Insured Shipping</span>
                    <strong className={shippingFee === 0 ? 'is-free' : ''}>
                      {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                    </strong>
                  </div>
                  {discountApplied && (
                    <div className="ahilya-cart-breakdown-row is-discount">
                      <span>Festive Discount (10%)</span>
                      <strong>-{formatINR(discountAmount)}</strong>
                    </div>
                  )}
                </div>

                <div className="ahilya-cart-total-row tabular-nums">
                  <span>Estimated Total</span>
                  <strong>{formatINR(total)}</strong>
                </div>

                <Link to="/checkout" className="btn-ahilya-primary w-100">
                  <span>Proceed to Checkout</span>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>

                <div className="ahilya-cart-trust-list">
                  <div>
                    <span className="material-symbols-outlined" aria-hidden="true">verified</span>
                    <span>Silk Mark Certified Handloom</span>
                  </div>
                  <div>
                    <span className="material-symbols-outlined" aria-hidden="true">lock</span>
                    <span>100% Insured Pan-India &amp; Global Delivery</span>
                  </div>
                  <div>
                    <span className="material-symbols-outlined" aria-hidden="true">autorenew</span>
                    <span>7-Day Hassle-Free Exchange</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>

      {/* Curated Recommendations */}
      {recommendedSarees.length > 0 && (
        <section className="ahilya-container ahilya-wish-rec-section">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-3">
            <div>
              <p className="ahilya-cart-eyebrow mb-1">COMPLETE YOUR TROUSSEAU</p>
              <h2 className="ahilya-wish-rec-heading mb-0">Pair With Another Weave</h2>
            </div>
            <Link to="/shop-all" className="ahilya-wish-view-all">
              View All Sarees →
            </Link>
          </div>

          <div className="row g-4">
            {recommendedSarees.map((saree) => (
              <div className="col-6 col-lg-3" key={saree.id}>
                <article className="ahilya-wish-card ahilya-wish-card--compact h-100 d-flex flex-column">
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
                      aria-label={`Add ${saree.name} to bag`}
                      title="Add to Bag"
                      className="ahilya-wish-save-btn"
                      onClick={() => addToCart(saree.id)}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        add_shopping_cart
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
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
