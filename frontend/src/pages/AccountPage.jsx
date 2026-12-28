import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatINR, SAREES } from '../data/sareesData';
import { useStore } from '../context/StoreContext';
import accountBgImg from '../assets/images/account-bg.jpg';

const SESSION_AUTH_KEY = 'ahilya_demo_logged_in';

function getGreeting() {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good Morning!';
  if (hr < 17) return 'Good Afternoon!';
  return 'Good Evening!';
}

function getInitials(name) {
  const parts = String(name || 'Ahilya Patron')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'AP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function AccountPage() {
  const navigate = useNavigate();
  const {
    orders,
    addresses,
    addAddress,
    removeAddress,
    wishlist,
    removeFromWishlist,
    toggleWishlist,
    addToCart,
    profile,
    setProfile,
    showToast,
  } = useStore();

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Dummy Login states
  const [loginMode, setLoginMode] = useState('phone'); // 'phone' | 'otp' | 'email'
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneInput, setPhoneInput] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [emailName, setEmailName] = useState('');

  // Dashboard states
  const [activeTab, setActiveTab] = useState('profile');
  const [clockText, setClockText] = useState(() =>
    new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    })
  );
  const [trackedId, setTrackedId] = useState(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: '',
    fullName: profile.fullName,
    address: '',
    phone: profile.phone,
  });
  const [giftCode, setGiftCode] = useState('');
  const [giftBalance, setGiftBalance] = useState(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockText(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const completeDemoLogin = (updates = {}, message = 'Signed in to your Ahilya account') => {
    if (Object.keys(updates).length > 0) {
      setProfile((prev) => ({ ...prev, ...updates }));
    }
    try {
      window.sessionStorage.setItem(SESSION_AUTH_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    setIsLoggedIn(true);
    setActiveTab('profile');
    showToast(message);
  };

  const handleRequestOtp = (e) => {
    e.preventDefault();
    const digits = phoneInput.replace(/\D/g, '');
    if (digits.length !== 10) {
      showToast('Please enter a valid 10-digit mobile number.');
      return;
    }
    setOtpInput('');
    setLoginMode('otp');
    showToast(`Demo OTP 1234 sent to ${countryCode} ${digits}`);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const cleanOtp = otpInput.replace(/\D/g, '');
    if (cleanOtp.length !== 4) {
      showToast('Please enter the 4-digit demo OTP (e.g., 1234).');
      return;
    }
    const digits = phoneInput.replace(/\D/g, '');
    completeDemoLogin(
      { phone: `${countryCode} ${digits}` },
      'OTP verified! Welcome to Ahilya.'
    );
  };

  const handleEmailLogin = (e) => {
    e.preventDefault();
    if (!emailInput.trim()) {
      showToast('Please enter your email address.');
      return;
    }
    const fallbackName = emailName.trim() || emailInput.split('@')[0].replace(/[._-]/g, ' ');
    const formattedName = fallbackName.replace(/\b\w/g, (c) => c.toUpperCase());
    completeDemoLogin(
      { fullName: formattedName, email: emailInput.trim() },
      `Signed in as ${formattedName} (Demo)`
    );
  };

  const handleSocialLogin = (provider) => {
    completeDemoLogin(
      {},
      `Signed in with ${provider} (Demo Account)`
    );
  };

  const handleLogout = () => {
    try {
      window.sessionStorage.removeItem(SESSION_AUTH_KEY);
    } catch {
      // ignore
    }
    setIsLoggedIn(false);
    setLoginMode('phone');
    setOtpInput('');
    showToast('Logged out of your account');
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    showToast('Profile details updated');
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.label.trim() || !newAddress.address.trim()) {
      showToast('Please enter an address label and full address.');
      return;
    }
    addAddress(newAddress);
    setNewAddress({
      label: '',
      fullName: profile.fullName,
      address: '',
      phone: profile.phone,
    });
    setShowNewAddressForm(false);
    showToast('New delivery address saved');
  };

  const handleGiftCheck = (e) => {
    e.preventDefault();
    if (!giftCode.trim()) {
      showToast('Enter a gift card code (try AHILYA5000).');
      return;
    }
    setGiftBalance(5000);
    showToast('Demo Gift Card balance verified: ₹5,000');
  };

  const savedWishlistSarees = SAREES.filter((s) => wishlist.includes(s.id));
  const recentlyViewedSarees = SAREES.slice(0, 3);
  const firstName = (profile.fullName || 'Patron').trim().split(/\s+/)[0];

  /* ========================================================================
     LOGGED-OUT VIEW: Login With OTP / Email / Social (Dummy Demo Flow)
     ======================================================================== */
  if (!isLoggedIn) {
    return (
      <section className="ahilya-acc-login-page">
        <img src={accountBgImg} alt="" aria-hidden="true" className="ahilya-acc-bg-img" />
        <div className="ahilya-acc-bg-scrim" aria-hidden="true" />
        <div className="ahilya-container position-relative" style={{ zIndex: 2 }}>
          <div className="ahilya-acc-login-card mx-auto">
            <p className="ahilya-acc-kicker mb-1">AHILYA PATRON ACCESS · DEMO</p>

            {loginMode === 'phone' && (
              <>
                <h1 className="ahilya-acc-login-title mb-2">Login With OTP</h1>
                <p className="ahilya-acc-login-sub mb-4">
                  Please enter your 10 digit mobile number
                </p>

                <form onSubmit={handleRequestOtp} className="d-flex flex-column gap-3">
                  <div className="ahilya-acc-phone-group">
                    <select
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="ahilya-acc-country-select"
                    >
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+971">🇦🇪 +971</option>
                    </select>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="Phone Number"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="ahilya-acc-phone-input"
                    />
                  </div>

                  <button type="submit" className="ahilya-acc-otp-btn mx-auto">
                    Request OTP
                  </button>
                </form>

                <p className="ahilya-acc-otp-note mt-3 mb-0">
                  A 4 digit OTP will be sent to your phone number (Demo: enter any 10 digits)
                </p>
              </>
            )}

            {loginMode === 'otp' && (
              <>
                <h1 className="ahilya-acc-login-title mb-2">Verify OTP</h1>
                <p className="ahilya-acc-login-sub mb-3">
                  Enter the 4-digit OTP sent to <strong>{countryCode} {phoneInput}</strong>
                </p>

                <div className="ahilya-acc-demo-pill mb-3">
                  Demo OTP: <strong>1234</strong>
                </div>

                <form onSubmit={handleVerifyOtp} className="d-flex flex-column gap-3">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    placeholder="Enter 4-digit OTP (1234)"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    className="ahilya-input text-center fw-bold mx-auto"
                    style={{ maxWidth: '220px', letterSpacing: '0.45em', fontSize: '18px' }}
                  />

                  <div className="d-flex flex-wrap justify-content-center gap-2">
                    <button type="submit" className="ahilya-acc-otp-btn">
                      Verify &amp; Login
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoginMode('phone')}
                      className="btn-ahilya-outline-gold btn-ahilya-sm"
                    >
                      Change Number
                    </button>
                  </div>
                </form>
              </>
            )}

            {loginMode === 'email' && (
              <>
                <h1 className="ahilya-acc-login-title mb-2">Sign in with Email</h1>
                <p className="ahilya-acc-login-sub mb-4">
                  Enter your details for instant demo access
                </p>

                <form onSubmit={handleEmailLogin} className="d-flex flex-column gap-3 text-start">
                  <div>
                    <label htmlFor="demo-email-name" className="ahilya-contact-field-label">
                      Your Name
                    </label>
                    <input
                      id="demo-email-name"
                      type="text"
                      placeholder="e.g., Dnyaneshwar Tidke"
                      value={emailName}
                      onChange={(e) => setEmailName(e.target.value)}
                      className="ahilya-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-email-addr" className="ahilya-contact-field-label">
                      Email Address
                    </label>
                    <input
                      id="demo-email-addr"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="ahilya-input"
                    />
                  </div>

                  <div className="d-flex flex-wrap justify-content-center gap-2 pt-1">
                    <button type="submit" className="ahilya-acc-otp-btn">
                      Continue with Email
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoginMode('phone')}
                      className="btn-ahilya-outline-gold btn-ahilya-sm"
                    >
                      Back to OTP
                    </button>
                  </div>
                </form>
              </>
            )}

            {/* Divider: Or Sign-in with Email */}
            <div className="ahilya-acc-divider my-4">
              <span>Or Sign-in with</span>
            </div>

            <button
              type="button"
              onClick={() => setLoginMode(loginMode === 'email' ? 'phone' : 'email')}
              className="ahilya-acc-email-btn mx-auto"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {loginMode === 'email' ? 'smartphone' : 'mail'}
              </span>
              <span>{loginMode === 'email' ? 'Phone OTP' : 'Email'}</span>
            </button>

            {/* Divider: Or continue with Social */}
            <div className="ahilya-acc-divider my-4">
              <span>Or continue with</span>
            </div>

            <div className="d-flex flex-wrap justify-content-center gap-3">
              <button
                type="button"
                onClick={() => handleSocialLogin('Facebook')}
                className="ahilya-acc-social-btn is-fb"
              >
                <span className="ahilya-acc-social-icon">f</span>
                <span>Facebook</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                className="ahilya-acc-social-btn is-google"
              >
                <span className="ahilya-acc-social-g">G</span>
                <span>Google</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ========================================================================
     LOGGED-IN VIEW: Royal Patron Dashboard (Matching Reference Layout)
     ======================================================================== */
  return (
    <section className="ahilya-acc-dash-page">
      <img src={accountBgImg} alt="" aria-hidden="true" className="ahilya-acc-bg-img" />
      <div className="ahilya-acc-bg-scrim" aria-hidden="true" />
      <div className="ahilya-container position-relative" style={{ zIndex: 2 }}>
        <div className="row g-4 align-items-start">
          {/* Left Navigation Card */}
          <aside aria-label="Account navigation" className="col-12 col-lg-3">
            <div className="ahilya-acc-sidebar">
              <div className="ahilya-acc-user-head">
                <div className="ahilya-acc-avatar" aria-hidden="true">
                  {getInitials(profile.fullName)}
                </div>
                <div className="min-w-0">
                  <div className="ahilya-acc-user-name">{profile.fullName}</div>
                  <div className="ahilya-acc-user-time">
                    <span className="material-symbols-outlined" aria-hidden="true">schedule</span>
                    <span>{clockText}</span>
                  </div>
                </div>
              </div>

              <nav className="ahilya-acc-menu">
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className={`ahilya-acc-menu-item ${activeTab === 'profile' ? 'is-active' : ''}`}
                >
                  <span className="ahilya-acc-menu-left">
                    <span className="material-symbols-outlined" aria-hidden="true">person</span>
                    <span>My Profile</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('addresses')}
                  className={`ahilya-acc-menu-item ${activeTab === 'addresses' ? 'is-active' : ''}`}
                >
                  <span className="ahilya-acc-menu-left">
                    <span className="material-symbols-outlined" aria-hidden="true">location_on</span>
                    <span>Delivery Address</span>
                  </span>
                  <span className="ahilya-acc-badge tabular-nums">{addresses.length}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className={`ahilya-acc-menu-item ${activeTab === 'orders' ? 'is-active' : ''}`}
                >
                  <span className="ahilya-acc-menu-left">
                    <span className="material-symbols-outlined" aria-hidden="true">shopping_bag</span>
                    <span>My Orders</span>
                  </span>
                  <span className="ahilya-acc-badge tabular-nums">{orders.length}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('wishlist')}
                  className={`ahilya-acc-menu-item ${activeTab === 'wishlist' ? 'is-active' : ''}`}
                >
                  <span className="ahilya-acc-menu-left">
                    <span className="material-symbols-outlined" aria-hidden="true">favorite</span>
                    <span>My Wishlist</span>
                  </span>
                  <span className="ahilya-acc-badge tabular-nums">{wishlist.length}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('recent')}
                  className={`ahilya-acc-menu-item ${activeTab === 'recent' ? 'is-active' : ''}`}
                >
                  <span className="ahilya-acc-menu-left">
                    <span className="material-symbols-outlined" aria-hidden="true">manage_search</span>
                    <span>Recently Viewed</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('giftcard')}
                  className={`ahilya-acc-menu-item ${activeTab === 'giftcard' ? 'is-active' : ''}`}
                >
                  <span className="ahilya-acc-menu-left">
                    <span className="material-symbols-outlined" aria-hidden="true">card_giftcard</span>
                    <span>Ahilya Gift Card</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="ahilya-acc-menu-item"
                >
                  <span className="ahilya-acc-menu-left">
                    <span className="material-symbols-outlined" aria-hidden="true">contact_support</span>
                    <span>Contact Us</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="ahilya-acc-menu-item is-logout"
                >
                  <span className="ahilya-acc-menu-left">
                    <span className="material-symbols-outlined" aria-hidden="true">power_settings_new</span>
                    <span>Log Out</span>
                  </span>
                </button>
              </nav>
            </div>
          </aside>

          {/* Right Main Content */}
          <div className="col-12 col-lg-9 d-flex flex-column gap-4">
            <h1 className="ahilya-acc-greeting text-center mb-0">
              {getGreeting()} <span>{firstName}</span>
            </h1>

            {/* TAB: MY PROFILE */}
            {activeTab === 'profile' && (
              <div className="ahilya-acc-panel">
                <h2 className="ahilya-acc-panel-title mb-3">My Profile</h2>
                <form onSubmit={handleProfileSave} className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="acc-name" className="ahilya-contact-field-label">Full Name</label>
                    <input
                      id="acc-name"
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => setProfile((prev) => ({ ...prev, fullName: e.target.value }))}
                      className="ahilya-input"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="acc-email" className="ahilya-contact-field-label">Email Address</label>
                    <input
                      id="acc-email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile((prev) => ({ ...prev, email: e.target.value }))}
                      className="ahilya-input"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="acc-phone" className="ahilya-contact-field-label">Phone Number</label>
                    <input
                      id="acc-phone"
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))}
                      className="ahilya-input"
                    />
                  </div>
                  <div className="col-12 pt-1">
                    <button type="submit" className="btn-ahilya-primary">
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB: DELIVERY ADDRESS */}
            {activeTab === 'addresses' && (
              <div className="ahilya-acc-panel d-flex flex-column gap-3">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                  <h2 className="ahilya-acc-panel-title mb-0">Delivery Addresses</h2>
                  <button
                    type="button"
                    onClick={() => setShowNewAddressForm((p) => !p)}
                    className="btn-ahilya-outline-gold btn-ahilya-sm"
                  >
                    {showNewAddressForm ? 'Cancel' : '+ Add New Address'}
                  </button>
                </div>

                {showNewAddressForm && (
                  <form onSubmit={handleAddAddress} className="ahilya-acc-subbox row g-3">
                    <div className="col-md-4">
                      <input
                        type="text"
                        placeholder="Label (Home, Office)"
                        value={newAddress.label}
                        onChange={(e) => setNewAddress((p) => ({ ...p, label: e.target.value }))}
                        className="ahilya-input"
                      />
                    </div>
                    <div className="col-md-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={newAddress.fullName}
                        onChange={(e) => setNewAddress((p) => ({ ...p, fullName: e.target.value }))}
                        className="ahilya-input"
                      />
                    </div>
                    <div className="col-md-4">
                      <input
                        type="tel"
                        placeholder="Phone"
                        value={newAddress.phone}
                        onChange={(e) => setNewAddress((p) => ({ ...p, phone: e.target.value }))}
                        className="ahilya-input"
                      />
                    </div>
                    <div className="col-12">
                      <input
                        type="text"
                        placeholder="Complete Street, City, PIN Code"
                        value={newAddress.address}
                        onChange={(e) => setNewAddress((p) => ({ ...p, address: e.target.value }))}
                        className="ahilya-input"
                      />
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-ahilya-primary btn-ahilya-sm">
                        Save Address
                      </button>
                    </div>
                  </form>
                )}

                <div className="row g-3">
                  {addresses.map((addr) => (
                    <div className="col-md-6" key={addr.id}>
                      <div className="ahilya-acc-subbox h-100 d-flex flex-column justify-content-between gap-2">
                        <div>
                          <span className="ahilya-cart-weave-tag d-inline-block mb-2">{addr.label}</span>
                          <div className="fw-semibold">{addr.fullName}</div>
                          <p className="typo-caption text-muted-heritage mb-1">{addr.address}</p>
                          <p className="typo-caption mb-0">{addr.phone}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeAddress(addr.id)}
                          className="ahilya-cart-text-action is-danger align-self-start"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: MY ORDERS */}
            {activeTab === 'orders' && (
              <div className="ahilya-acc-panel d-flex flex-column gap-3">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pb-2 border-bottom" style={{ borderColor: 'rgba(200,135,30,0.28)' }}>
                  <div className="d-flex align-items-center gap-2">
                    <h2 className="ahilya-acc-panel-title mb-0">My Orders</h2>
                    <span className="ahilya-acc-badge tabular-nums">{orders.length}</span>
                  </div>
                  <Link to="/shop-all" className="ahilya-wish-view-all">
                    Shop More Sarees →
                  </Link>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-4">
                    <p className="text-muted-heritage mb-3">You haven&apos;t placed any orders yet.</p>
                    <Link to="/shop-all" className="btn-ahilya-primary">View Products</Link>
                  </div>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {orders.map((order) => {
                      const orderAmount = order.total ?? order.price ?? 0;
                      const isTracked = trackedId === order.id;
                      const statusLower = String(order.status || '').toLowerCase();
                      const statusClass =
                        statusLower === 'delivered'
                          ? 'is-delivered'
                          : statusLower === 'shipped'
                            ? 'is-shipped'
                            : 'is-processing';
                      const stepLevel =
                        statusLower === 'delivered' ? 4 : statusLower === 'shipped' ? 3 : 2;

                      return (
                        <article key={order.id} className="ahilya-order-card">
                          {/* Top Meta Bar */}
                          <div className="ahilya-order-head">
                            <div className="ahilya-order-meta-group">
                              <div>
                                <span className="ahilya-order-meta-label">ORDER ID</span>
                                <strong className="ahilya-order-meta-val tabular-nums">{order.id}</strong>
                              </div>
                              <div>
                                <span className="ahilya-order-meta-label">PLACED ON</span>
                                <strong className="ahilya-order-meta-val">{order.date}</strong>
                              </div>
                              <div>
                                <span className="ahilya-order-meta-label">TOTAL</span>
                                <strong className="ahilya-order-meta-val tabular-nums">
                                  {formatINR(orderAmount)}
                                </strong>
                              </div>
                            </div>

                            <span className={`ahilya-order-status ${statusClass}`}>
                              <span className="ahilya-order-status-dot" aria-hidden="true" />
                              <span>{order.status}</span>
                            </span>
                          </div>

                          {/* Product Row */}
                          <div className="ahilya-order-body">
                            <div className="ahilya-order-product">
                              <Link
                                to={order.sareeId ? `/product/${order.sareeId}` : '/shop-all'}
                                className="ahilya-order-thumb-wrap"
                              >
                                <img
                                  src={order.image}
                                  alt={order.name}
                                  className="ahilya-order-thumb"
                                />
                              </Link>
                              <div className="min-w-0">
                                <Link
                                  to={order.sareeId ? `/product/${order.sareeId}` : '/shop-all'}
                                  className="ahilya-order-name-link"
                                >
                                  <h3 className="ahilya-order-name mb-1">{order.name}</h3>
                                </Link>
                                <p className="ahilya-order-sub mb-1">
                                  {order.trackingText || 'Silk Mark Certified · Insured Delivery'}
                                </p>
                                <span className="ahilya-order-tag">Handloom Authentic</span>
                              </div>
                            </div>

                            <div className="ahilya-order-actions">
                              <button
                                type="button"
                                onClick={() => setTrackedId(isTracked ? null : order.id)}
                                className="btn-ahilya-outline-gold btn-ahilya-sm"
                              >
                                {isTracked ? 'Hide Tracking' : 'Track Order'}
                              </button>
                              {order.sareeId && (
                                <Link
                                  to={`/product/${order.sareeId}`}
                                  className="btn-ahilya-primary btn-ahilya-sm"
                                >
                                  View Saree
                                </Link>
                              )}
                            </div>
                          </div>

                          {/* Expandable 4-Step Tracking */}
                          {isTracked && (
                            <div className="ahilya-order-track-box">
                              <div className="ahilya-order-steps">
                                {['Order Placed', 'Quality Check', 'In Transit', 'Delivered'].map(
                                  (label, idx) => {
                                    const done = idx + 1 <= stepLevel;
                                    return (
                                      <div
                                        key={label}
                                        className={`ahilya-order-step ${done ? 'is-done' : ''}`}
                                      >
                                        <span className="ahilya-order-step-dot" aria-hidden="true">
                                          {done ? '✓' : idx + 1}
                                        </span>
                                        <span className="ahilya-order-step-label">{label}</span>
                                      </div>
                                    );
                                  }
                                )}
                              </div>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB: MY WISHLIST */}
            {activeTab === 'wishlist' && (
              <div className="ahilya-acc-panel d-flex flex-column gap-3">
                <div
                  className="d-flex flex-wrap align-items-center justify-content-between gap-2 pb-2 border-bottom"
                  style={{ borderColor: 'rgba(200,135,30,0.28)' }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <h2 className="ahilya-acc-panel-title mb-0">My Wishlist</h2>
                    <span className="ahilya-acc-badge tabular-nums">{savedWishlistSarees.length}</span>
                  </div>
                  <Link to="/wishlist" className="ahilya-wish-view-all">
                    Open Full Wishlist →
                  </Link>
                </div>

                {savedWishlistSarees.length === 0 ? (
                  <div className="text-center py-4">
                    <p className="text-muted-heritage mb-3">Your wishlist is empty.</p>
                    <Link to="/shop-all" className="btn-ahilya-primary">
                      Explore Sarees
                    </Link>
                  </div>
                ) : (
                  <div className="row g-3">
                    {savedWishlistSarees.map((s) => {
                      const discountPct =
                        s.originalPrice && s.originalPrice > s.price
                          ? Math.round(((s.originalPrice - s.price) / s.originalPrice) * 100)
                          : 0;

                      return (
                        <div className="col-6 col-md-4" key={s.id}>
                          <article className="ahilya-wish-card h-100 d-flex flex-column">
                            <div className="ahilya-wish-img-wrap">
                              <Link to={`/product/${s.id}`} className="d-block w-100 h-100">
                                <img
                                  src={s.image}
                                  alt={s.name}
                                  className="ahilya-wish-img"
                                  loading="lazy"
                                />
                              </Link>
                              <span className="ahilya-wish-weave-badge">{s.weave}</span>
                              <button
                                type="button"
                                aria-label={`Remove ${s.name} from wishlist`}
                                title="Remove from wishlist"
                                className="ahilya-wish-remove-btn"
                                onClick={() => removeFromWishlist(s.id)}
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
                                      s.stockStatus === 'Only 2 left' ? 'is-low' : ''
                                    }`}
                                  >
                                    {s.stockStatus}
                                  </span>
                                  <span className="ahilya-wish-fabric">{s.fabric}</span>
                                </div>

                                <Link to={`/product/${s.id}`} className="ahilya-wish-name-link">
                                  <h3 className="ahilya-wish-card-name mb-2">{s.name}</h3>
                                </Link>
                              </div>

                              <div>
                                <div className="d-flex flex-wrap align-items-baseline gap-2 tabular-nums mb-3">
                                  <span className="ahilya-wish-price">{formatINR(s.price)}</span>
                                  {s.originalPrice && (
                                    <span className="ahilya-wish-mrp">
                                      {formatINR(s.originalPrice)}
                                    </span>
                                  )}
                                  {discountPct > 0 && (
                                    <span className="ahilya-wish-off">{discountPct}% off</span>
                                  )}
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                  <button
                                    type="button"
                                    className="btn-ahilya-outline-gold btn-ahilya-sm flex-grow-1"
                                    onClick={() => removeFromWishlist(s.id)}
                                  >
                                    <span
                                      className="material-symbols-outlined"
                                      style={{ fontSize: '16px' }}
                                      aria-hidden="true"
                                    >
                                      delete
                                    </span>
                                    <span>Remove</span>
                                  </button>
                                  <Link
                                    to={`/product/${s.id}`}
                                    aria-label={`View ${s.name}`}
                                    className="ahilya-wish-view-btn"
                                    title="View Details"
                                  >
                                    <span
                                      className="material-symbols-outlined"
                                      style={{ fontSize: '18px' }}
                                      aria-hidden="true"
                                    >
                                      visibility
                                    </span>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </article>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB: RECENTLY VIEWED */}
            {activeTab === 'recent' && (
              <div className="ahilya-acc-panel d-flex flex-column gap-3">
                <div
                  className="d-flex flex-wrap align-items-center justify-content-between gap-2 pb-2 border-bottom"
                  style={{ borderColor: 'rgba(200,135,30,0.28)' }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <h2 className="ahilya-acc-panel-title mb-0">Recently Viewed</h2>
                    <span className="ahilya-acc-badge tabular-nums">
                      {recentlyViewedSarees.length}
                    </span>
                  </div>
                  <Link to="/shop-all" className="ahilya-wish-view-all">
                    Explore All Sarees →
                  </Link>
                </div>

                <div className="row g-3">
                  {recentlyViewedSarees.map((s) => {
                    const isSaved = wishlist.includes(s.id);
                    const discountPct =
                      s.originalPrice && s.originalPrice > s.price
                        ? Math.round(((s.originalPrice - s.price) / s.originalPrice) * 100)
                        : 0;

                    return (
                      <div className="col-6 col-md-4" key={s.id}>
                        <article className="ahilya-wish-card h-100 d-flex flex-column">
                          <div className="ahilya-wish-img-wrap">
                            <Link to={`/product/${s.id}`} className="d-block w-100 h-100">
                              <img
                                src={s.image}
                                alt={s.name}
                                className="ahilya-wish-img"
                                loading="lazy"
                              />
                            </Link>
                            <span className="ahilya-wish-weave-badge">{s.weave}</span>
                            <button
                              type="button"
                              aria-label={isSaved ? `Remove ${s.name} from wishlist` : `Save ${s.name} to wishlist`}
                              title={isSaved ? 'Saved in Wishlist' : 'Save to Wishlist'}
                              className="ahilya-wish-save-btn"
                              onClick={() => toggleWishlist(s.id)}
                            >
                              <span
                                className={`material-symbols-outlined ${isSaved ? 'material-symbols-filled' : ''}`}
                                style={isSaved ? { color: 'var(--accent-red)' } : undefined}
                                aria-hidden="true"
                              >
                                favorite
                              </span>
                            </button>
                          </div>

                          <div className="ahilya-wish-card-body d-flex flex-column justify-content-between flex-grow-1">
                            <div>
                              <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
                                <span
                                  className={`ahilya-wish-stock text-nowrap ${
                                    s.stockStatus === 'Only 2 left' ? 'is-low' : ''
                                  }`}
                                >
                                  {s.stockStatus}
                                </span>
                                <span className="ahilya-wish-fabric text-truncate">{s.fabric}</span>
                              </div>

                              <Link to={`/product/${s.id}`} className="ahilya-wish-name-link">
                                <h3 className="ahilya-wish-card-name mb-2">{s.name}</h3>
                              </Link>
                            </div>

                            <div>
                              <div className="d-flex flex-wrap align-items-baseline gap-2 tabular-nums mb-3">
                                <span className="ahilya-wish-price">{formatINR(s.price)}</span>
                                {s.originalPrice && (
                                  <span className="ahilya-wish-mrp">
                                    {formatINR(s.originalPrice)}
                                  </span>
                                )}
                                {discountPct > 0 && (
                                  <span className="ahilya-wish-off">{discountPct}% off</span>
                                )}
                              </div>

                              <div className="d-flex align-items-center gap-2">
                                <button
                                  type="button"
                                  className="btn-ahilya-primary btn-ahilya-sm flex-grow-1 text-nowrap px-2"
                                  onClick={() => addToCart(s.id)}
                                >
                                  <span
                                    className="material-symbols-outlined"
                                    style={{ fontSize: '16px' }}
                                    aria-hidden="true"
                                  >
                                    shopping_bag
                                  </span>
                                  <span>Add to Bag</span>
                                </button>
                                <Link
                                  to={`/product/${s.id}`}
                                  aria-label={`View ${s.name}`}
                                  className="ahilya-wish-view-btn"
                                  title="View Details"
                                >
                                  <span
                                    className="material-symbols-outlined"
                                    style={{ fontSize: '18px' }}
                                    aria-hidden="true"
                                  >
                                    visibility
                                  </span>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </article>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB: AHILYA GIFT CARD */}
            {activeTab === 'giftcard' && (
              <div className="ahilya-acc-panel d-flex flex-column gap-3">
                <h2 className="ahilya-acc-panel-title mb-1">Ahilya Gift Card</h2>
                <p className="typo-body text-muted-heritage mb-0">
                  Check your Ahilya E-Gift Card balance (Demo: try <strong>AHILYA5000</strong>).
                </p>
                <form onSubmit={handleGiftCheck} className="d-flex flex-wrap gap-2" style={{ maxWidth: '420px' }}>
                  <input
                    type="text"
                    placeholder="Enter Gift Card Code"
                    value={giftCode}
                    onChange={(e) => setGiftCode(e.target.value)}
                    className="ahilya-input flex-grow-1"
                  />
                  <button type="submit" className="btn-ahilya-primary btn-ahilya-sm">
                    Check Balance
                  </button>
                </form>
                {giftBalance !== null && (
                  <div className="ahilya-acc-subbox" style={{ maxWidth: '420px' }}>
                    Available Demo Balance: <strong>{formatINR(giftBalance)}</strong>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
