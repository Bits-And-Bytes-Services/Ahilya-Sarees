import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatINR } from '../data/sareesData';
import { useStore } from '../context/StoreContext';
import { GoldOrnamentDivider } from '../components/GoldDivider';

export default function CheckoutPage() {
  const { cartItems, subtotal, discountApplied, discountAmount, placeOrder } = useStore();

  const [shipping, setShipping] = useState({
    fullName: 'Ananya Deshmukh',
    phone: '+91 98201 44512',
    street: '402, Heritage Residency, Linking Road, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400050',
  });

  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [confirmedOrderId, setConfirmedOrderId] = useState('');

  const deliveryFee = deliveryMethod === 'express' ? 250 : 0;
  const total = Math.max(0, subtotal - discountAmount) + deliveryFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const orderId = placeOrder(deliveryFee);
    setConfirmedOrderId(orderId);
  };

  return (
    <section className="ahilya-container section-pad d-flex flex-column gap-4">
      {/* Two-Step Progress Indicator */}
      <nav aria-label="Checkout progress" className="d-flex align-items-center justify-content-center gap-3 py-2">
        <Link to="/cart" className="d-flex align-items-center gap-2 text-success-heritage">
          <span className="ahilya-step-circle completed">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
              check
            </span>
          </span>
          <span className="typo-label">Shopping Cart</span>
        </Link>
        <span className="ahilya-step-line" aria-hidden="true" />
        <div className="d-flex align-items-center gap-2">
          <span className="ahilya-step-circle current">2</span>
          <span className="typo-label text-brand-primary">Checkout &amp; Payment</span>
        </div>
      </nav>

      {/* Page Title */}
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 pb-3 border-bottom" style={{ borderColor: 'rgba(200, 153, 58, 0.3)' }}>
        <div className="d-flex flex-column gap-2">
          <h2 className="typo-h2 mb-0">Checkout &amp; Payment</h2>
          <GoldOrnamentDivider variant="diamond" />
        </div>
        <Link to="/cart" className="btn-ahilya-outline-gold btn-ahilya-sm">
          ← Back to Cart
        </Link>
      </div>

      {/* Checkout Grid */}
      <form onSubmit={handlePlaceOrder} className="row ahilya-gutter align-items-start">
        <div className="col-12 col-lg-7 d-flex flex-column gap-4">
          {/* 1. Shipping Address */}
          <section className="ahilya-panel p-4 p-lg-5 d-flex flex-column gap-3">
            <h3 className="typo-h3 pb-2 mb-0 border-bottom" style={{ borderColor: 'rgba(200, 153, 58, 0.3)' }}>
              Shipping Address
            </h3>

            <div className="row ahilya-gutter">
              <div className="col-12 col-sm-6">
                <label className="d-flex flex-column gap-1">
                  <span className="typo-caption text-uppercase">Full Name</span>
                  <input
                    type="text"
                    required
                    value={shipping.fullName}
                    onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                    className="ahilya-input"
                  />
                </label>
              </div>
              <div className="col-12 col-sm-6">
                <label className="d-flex flex-column gap-1">
                  <span className="typo-caption text-uppercase">Phone Number</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    value={shipping.phone}
                    onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                    className="ahilya-input tabular-nums"
                  />
                </label>
              </div>
            </div>

            <label className="d-flex flex-column gap-1">
              <span className="typo-caption text-uppercase">Street Address &amp; Apartment</span>
              <input
                type="text"
                required
                value={shipping.street}
                onChange={(e) => setShipping({ ...shipping, street: e.target.value })}
                className="ahilya-input"
              />
            </label>

            <div className="row ahilya-gutter">
              <div className="col-12 col-sm-4">
                <label className="d-flex flex-column gap-1">
                  <span className="typo-caption text-uppercase">City</span>
                  <input
                    type="text"
                    required
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    className="ahilya-input"
                  />
                </label>
              </div>
              <div className="col-12 col-sm-4">
                <label className="d-flex flex-column gap-1">
                  <span className="typo-caption text-uppercase">State</span>
                  <input
                    type="text"
                    required
                    value={shipping.state}
                    onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                    className="ahilya-input"
                  />
                </label>
              </div>
              <div className="col-12 col-sm-4">
                <label className="d-flex flex-column gap-1">
                  <span className="typo-caption text-uppercase">Pincode</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={shipping.pincode}
                    onChange={(e) => setShipping({ ...shipping, pincode: e.target.value })}
                    className="ahilya-input tabular-nums"
                  />
                </label>
              </div>
            </div>
          </section>

          {/* 2. Delivery Options */}
          <section className="ahilya-panel p-4 p-lg-5 d-flex flex-column gap-3">
            <h3 className="typo-h3 pb-2 mb-0 border-bottom" style={{ borderColor: 'rgba(200, 153, 58, 0.3)' }}>
              Delivery Options
            </h3>

            <div className="row ahilya-gutter">
              <div className="col-12 col-sm-6">
                <label className={`ahilya-choice-card d-flex align-items-start gap-2 h-100 ${deliveryMethod === 'standard' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="delivery"
                    value="standard"
                    checked={deliveryMethod === 'standard'}
                    onChange={() => setDeliveryMethod('standard')}
                    className="ahilya-radio mt-1"
                  />
                  <div className="d-flex flex-column gap-1">
                    <span className="typo-h4">Standard Insured</span>
                    <span className="typo-caption text-muted-heritage">3–5 business days • Free</span>
                  </div>
                </label>
              </div>

              <div className="col-12 col-sm-6">
                <label className={`ahilya-choice-card d-flex align-items-start gap-2 h-100 ${deliveryMethod === 'express' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="delivery"
                    value="express"
                    checked={deliveryMethod === 'express'}
                    onChange={() => setDeliveryMethod('express')}
                    className="ahilya-radio mt-1"
                  />
                  <div className="d-flex flex-column gap-1">
                    <span className="typo-h4">Express Heritage</span>
                    <span className="typo-caption text-muted-heritage tabular-nums">1–2 business days • ₹250</span>
                  </div>
                </label>
              </div>
            </div>
          </section>

          {/* 3. Payment Method */}
          <section className="ahilya-panel p-4 p-lg-5 d-flex flex-column gap-3">
            <h3 className="typo-h3 pb-2 mb-0 border-bottom" style={{ borderColor: 'rgba(200, 153, 58, 0.3)' }}>
              Payment Method
            </h3>

            <div className="d-flex flex-column gap-2">
              {[
                { id: 'upi', label: 'UPI (GPay, PhonePe, Paytm)', right: 'Instant', accent: true },
                { id: 'card', label: 'Credit / Debit Card', right: 'Visa, Mastercard, RuPay' },
                { id: 'netbanking', label: 'Net Banking', right: 'All major Indian banks' },
                { id: 'cod', label: 'Cash on Delivery (COD)', right: 'Pay at doorstep' },
              ].map((pm) => (
                <label
                  key={pm.id}
                  className={`ahilya-choice-card d-flex align-items-center justify-content-between gap-2 ${
                    paymentMethod === pm.id ? 'selected' : ''
                  }`}
                >
                  <div className="d-flex align-items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      value={pm.id}
                      checked={paymentMethod === pm.id}
                      onChange={() => setPaymentMethod(pm.id)}
                      className="ahilya-radio"
                    />
                    <span className="typo-body fw-semibold">{pm.label}</span>
                  </div>
                  <span className={pm.accent ? 'typo-caption text-gold-accent text-uppercase' : 'typo-caption text-muted-heritage'}>
                    {pm.right}
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside aria-label="Order summary" className="col-12 col-lg-5">
          <div className="ahilya-panel p-4 p-lg-5 d-flex flex-column gap-3">
            <h3 className="typo-h3 pb-2 mb-0 border-bottom" style={{ borderColor: 'rgba(200, 153, 58, 0.3)' }}>
              Order Summary
            </h3>

            <div className="d-flex flex-column gap-3">
              {cartItems.map((item) => (
                <div key={item.id} className="d-flex align-items-center justify-content-between gap-2">
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '48px',
                        aspectRatio: '3 / 4',
                        objectFit: 'cover',
                        borderRadius: '8px',
                        border: 'var(--border-gold-30)',
                      }}
                    />
                    <div>
                      <p className="typo-h4 mb-0">{item.name}</p>
                      <p className="typo-caption text-muted-heritage mb-0">Qty: {item.qty}</p>
                    </div>
                  </div>
                  <span className="typo-body fw-semibold tabular-nums">
                    {formatINR(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="d-flex flex-column gap-1 pt-3 border-top tabular-nums" style={{ borderColor: 'rgba(200, 153, 58, 0.3)' }}>
              <div className="d-flex align-items-center justify-content-between typo-body text-muted-heritage">
                <span>Subtotal</span>
                <span style={{ color: 'var(--deep-brown)' }}>{formatINR(subtotal)}</span>
              </div>
              {discountApplied && (
                <div className="d-flex align-items-center justify-content-between typo-body text-success-heritage">
                  <span>Discount (10%)</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="d-flex align-items-center justify-content-between typo-body text-muted-heritage">
                <span>Shipping</span>
                <span className={deliveryFee === 0 ? 'text-success-heritage fw-semibold' : ''}>
                  {deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}
                </span>
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-between pt-2 border-top tabular-nums" style={{ borderColor: 'rgba(200, 153, 58, 0.35)' }}>
              <span className="typo-h3">Total</span>
              <span className="typo-h3">{formatINR(total)}</span>
            </div>

            <button
              type="submit"
              disabled={cartItems.length === 0}
              className="btn-ahilya-primary w-100 tabular-nums"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                lock
              </span>
              <span>Place Order • {formatINR(total)}</span>
            </button>

            {confirmedOrderId && (
              <div className="ahilya-panel-cream p-3 text-center">
                <p className="typo-caption text-success-heritage fw-semibold mb-1">
                  Thank you! Your order {confirmedOrderId} has been placed.
                </p>
                <Link to="/account" className="typo-label text-gold-accent">
                  View in My Account →
                </Link>
              </div>
            )}

            <div className="ahilya-panel-cream p-3 d-flex align-items-center gap-2">
              <span className="material-symbols-outlined ahilya-gold-icon flex-shrink-0" aria-hidden="true">
                verified_user
              </span>
              <div className="d-flex flex-column">
                <span className="typo-label">100% Secure Payments</span>
                <span className="typo-caption text-muted-heritage">
                  256-bit SSL encrypted • Silk Mark certified
                </span>
              </div>
            </div>
          </div>
        </aside>
      </form>
    </section>
  );
}
