import React, { createContext, useContext, useState } from 'react';
import { SAREES, INITIAL_ORDERS, INITIAL_ADDRESSES } from '../data/sareesData';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([
    { sareeId: 'kasturi-maroon-paithani', qty: 1, color: 'Royal Maroon' },
    { sareeId: 'noorani-wine-banarasi', qty: 1, color: 'Wine Maroon' },
  ]);

  const [wishlist, setWishlist] = useState([
    'kasturi-maroon-paithani',
    'noorani-wine-banarasi',
    'swarna-ivory-kanjivaram',
  ]);

  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [profile, setProfile] = useState({
    fullName: 'Ananya Deshmukh',
    email: 'ananya@deshmukh.in',
    phone: '+91 98201 44512',
    preferredWeave: 'Paithani & Banarasi',
  });
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__ahilyaToastTimer);
    window.__ahilyaToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  };

  const cartItems = cart
    .map((entry) => {
      const saree = SAREES.find((s) => s.id === entry.sareeId);
      return saree ? { ...saree, qty: entry.qty, selectedColor: entry.color || saree.colorLabel } : null;
    })
    .filter(Boolean);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = discountApplied ? Math.round(subtotal * 0.1) : 0;

  const addToCart = (sareeId, color) => {
    const saree = SAREES.find((s) => s.id === sareeId);
    if (!saree) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.sareeId === sareeId);
      if (existing) {
        return prev.map((item) =>
          item.sareeId === sareeId ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { sareeId, qty: 1, color: color || saree.colorLabel }];
    });
    showToast(`${saree.name} added to your cart`);
  };

  const updateCartQty = (sareeId, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.sareeId === sareeId
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  };

  const removeFromCart = (sareeId) => {
    setCart((prev) => prev.filter((item) => item.sareeId !== sareeId));
  };

  const toggleWishlist = (sareeId) => {
    const saree = SAREES.find((s) => s.id === sareeId);
    setWishlist((prev) => {
      const exists = prev.includes(sareeId);
      if (exists) {
        showToast(`${saree ? saree.name : 'Item'} removed from wishlist`);
        return prev.filter((id) => id !== sareeId);
      }
      showToast(`${saree ? saree.name : 'Item'} saved to wishlist`);
      return [...prev, sareeId];
    });
  };

  const removeFromWishlist = (sareeId) => {
    setWishlist((prev) => prev.filter((id) => id !== sareeId));
  };

  const moveWishlistToCart = (sareeId) => {
    addToCart(sareeId);
    removeFromWishlist(sareeId);
  };

  const applyDiscount = (code) => {
    const cleaned = (code || '').trim().toUpperCase();
    if (!cleaned) return false;
    setDiscountCode(cleaned || 'FESTIVE10');
    setDiscountApplied(true);
    return true;
  };

  const placeOrder = (deliveryFee = 0) => {
    const orderNum = `#AHY-${Math.floor(8500 + Math.random() * 1400)}`;
    if (cartItems.length > 0) {
      const first = cartItems[0];
      const totalPaid = Math.max(0, subtotal - discountAmount) + deliveryFee;
      setOrders((prev) => [
        {
          id: orderNum,
          sareeId: first.id,
          name:
            cartItems.length > 1
              ? `${first.name} + ${cartItems.length - 1} more`
              : first.name,
          date: '10 Dec 2026',
          price: totalPaid,
          status: 'Processing',
          trackingText: 'Order Confirmed • Preparing for Dispatch',
          image: first.image,
        },
        ...prev,
      ]);
    }
    return orderNum;
  };

  const addAddress = (newAddr) => {
    setAddresses((prev) => [
      ...prev,
      {
        id: `addr-${Date.now()}`,
        isDefault: prev.length === 0,
        ...newAddr,
      },
    ]);
  };

  const removeAddress = (id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        discountApplied,
        discountCode,
        discountAmount,
        wishlist,
        orders,
        addresses,
        profile,
        setProfile,
        addToCart,
        updateCartQty,
        removeFromCart,
        toggleWishlist,
        removeFromWishlist,
        moveWishlistToCart,
        applyDiscount,
        placeOrder,
        addAddress,
        removeAddress,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
