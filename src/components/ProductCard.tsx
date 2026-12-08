import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product, Size } from '../types';
import { formatPrice, getDiscountPercent } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const wishlisted = isWishlisted(product.id);
  const discountPct = getDiscountPercent(product.price, product.discountPrice);

  const handleWishlist = () => {
    const added = toggleWishlist(product.id);
    showToast(added ? 'Saved to wishlist' : 'Removed from wishlist');
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      showToast('Please select a size first');
      return;
    }
    const defaultColor = product.colors[0]?.name ?? 'Obsidian Black';
    addToCart(product, selectedSize, defaultColor, 1, true);
    showToast(`Added ${product.name} (${selectedSize}) to bag`);
  };

  return (
    <article className="product-card">
      <div className="product-card__media">
        <div className="product-card__badges">
          {product.isNewArrival && (
            <span className="product-card__badge product-card__badge--dark">New</span>
          )}
          {discountPct > 0 && (
            <span className="product-card__badge">-{discountPct}%</span>
          )}
        </div>

        <button
          type="button"
          className="product-card__wishlist"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wishlisted}
        >
          <Heart
            size={17}
            strokeWidth={1.6}
            fill={wishlisted ? '#0a0a0a' : 'none'}
          />
        </button>

        <Link to={`/product/${product.id}`} className="product-card__image-link">
          <img
            src={product.images[0]}
            alt={product.name}
            className="product-card__image"
            loading="lazy"
          />
        </Link>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__category">{product.category}</span>
        </div>

        <Link to={`/product/${product.id}`} className="product-card__title">
          {product.name}
        </Link>

        <div className="product-card__pricing">
          <span className="product-card__price-sale">
            {formatPrice(product.discountPrice)}
          </span>
          {product.discountPrice < product.price && (
            <span className="product-card__price-original">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        <div className="product-card__sizes" role="group" aria-label="Available sizes">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              className={`product-card__size-btn ${selectedSize === size ? 'is-active' : ''}`}
              onClick={() => setSelectedSize(size)}
              aria-pressed={selectedSize === size}
            >
              {size}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn btn--outline btn--sm btn--full product-card__add"
          onClick={handleAddToCart}
        >
          <ShoppingBag size={14} strokeWidth={1.7} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}
