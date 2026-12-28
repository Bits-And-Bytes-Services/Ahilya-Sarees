import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/sareesData';

export default function ProductCard({ saree }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = wishlist.includes(saree.id);

  const handleAdd = () => {
    addToCart(saree.id, saree.colorLabel);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="ahilya-bestseller-card">
      <div className="ahilya-bestseller-img-frame">
        <Link to={`/product/${saree.id}`} className="d-block w-100 h-100">
          <img
            src={saree.image}
            alt={saree.fullName || saree.name}
            className="ahilya-card-img"
            loading="lazy"
          />
        </Link>

        {/* Top-left outlined heart button */}
        <button
          type="button"
          aria-label={`Save ${saree.name} to wishlist`}
          className={`ahilya-bs-heart-btn ${isWishlisted ? 'is-active' : ''}`}
          onClick={() => toggleWishlist(saree.id)}
        >
          <span
            className={`material-symbols-outlined ${isWishlisted ? 'material-symbols-filled' : ''}`}
            aria-hidden="true"
          >
            favorite
          </span>
        </button>

        {saree.badge && <span className="ahilya-bs-badge">{saree.badge}</span>}
      </div>

      <div className="ahilya-bestseller-body">
        <Link to={`/product/${saree.id}`} className="text-decoration-none">
          <h3 className="ahilya-bs-title mb-1">{saree.name}</h3>
        </Link>

        <div className="d-flex align-items-baseline gap-2 tabular-nums mb-2">
          <span className="ahilya-bs-price">{formatINR(saree.price)}</span>
          {saree.originalPrice && (
            <span className="typo-caption text-muted-heritage text-decoration-line-through">
              {formatINR(saree.originalPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          className={`ahilya-bs-cart-btn ${justAdded ? 'is-added' : ''}`}
          onClick={handleAdd}
        >
          <span>{justAdded ? 'Added to Cart' : 'Add to Cart'}</span>
          <span className="material-symbols-outlined" aria-hidden="true">
            shopping_cart
          </span>
        </button>
      </div>
    </article>
  );
}
