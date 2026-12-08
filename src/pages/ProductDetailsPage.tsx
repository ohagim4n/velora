import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, Minus, Plus, RotateCcw, ShoppingBag, Truck } from 'lucide-react';
import { ALL_SIZES, PRODUCTS, getProductById } from '../data/products';
import type { Size } from '../types';
import { formatPrice, getDiscountPercent } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { ProductCard } from '../components/ProductCard';
import './ProductDetailsPage.css';

export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = id ? getProductById(id) : undefined;

  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const { requireAuth } = useAuth();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setActiveImageIdx(0);
    setSelectedSize(null);
    setSelectedColor(product.colors[0]?.name ?? 'Obsidian Black');
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameGender = PRODUCTS.filter(
      (p) => p.id !== product.id && p.gender === product.gender
    );
    const sameCategoryFirst = [
      ...sameGender.filter((p) => p.category === product.category),
      ...sameGender.filter((p) => p.category !== product.category),
    ];
    return sameCategoryFirst.slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h1 className="heading-editorial" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
          Garment Not Found
        </h1>
        <p style={{ color: 'var(--color-grey)', marginBottom: '1.5rem' }}>
          The requested piece could not be located in our archive.
        </p>
        <Link to="/collections" className="btn btn--primary">
          Return to Collections
        </Link>
      </div>
    );
  }

  const discountPct = getDiscountPercent(product.price, product.discountPrice);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      showToast('Please select a size first');
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity, true);
    showToast(`Added ${quantity} × ${product.name} (${selectedSize}) to bag`);
  };

  const handleBuyNow = () => {
    if (
      !requireAuth(() => {
        if (selectedSize) {
          addToCart(product, selectedSize, selectedColor, quantity, false);
          navigate('/checkout');
        } else {
          showToast('Signed in. Please select a size to buy');
        }
      })
    ) {
      return;
    }
    if (!selectedSize) {
      showToast('Please select a size first');
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity, false);
    navigate('/checkout');
  };

  return (
    <div className="page-enter">
      <div className="container">
        <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to={product.gender === 'men' ? '/men' : '/women'}>
            {product.gender === 'men' ? 'Men' : 'Women'}
          </Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span style={{ color: 'var(--color-black)' }}>{product.name}</span>
        </nav>

        <div className="pdp-grid">
          {/* Gallery */}
          <div className="pdp-gallery">
            <div className="pdp-gallery__main">
              <img
                src={product.images[activeImageIdx] ?? product.images[0]}
                alt={product.name}
                className="pdp-gallery__main-img"
              />
            </div>
            <div className="pdp-gallery__thumbs">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  className={`pdp-gallery__thumb ${
                    activeImageIdx === idx ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="pdp-info">
            <div>
              <p className="eyebrow">
                VELORA {product.gender === 'men' ? 'Men' : 'Women'} · {product.category}
              </p>
              <h1 className="pdp-info__title">{product.name}</h1>
            </div>

            <div className="pdp-info__pricing">
              <span className="pdp-info__sale">
                {formatPrice(product.discountPrice)}
              </span>
              {product.discountPrice < product.price && (
                <span className="pdp-info__original">
                  {formatPrice(product.price)}
                </span>
              )}
              {discountPct > 0 && (
                <span className="pdp-info__discount">Save {discountPct}%</span>
              )}
            </div>

            <p style={{ color: 'var(--color-dark-grey)', fontSize: '0.9375rem' }}>
              {product.description}
            </p>

            {/* Colour Selector */}
            <div>
              <div className="pdp-selector-label">
                <span>Colour</span>
                <span style={{ color: 'var(--color-grey)', fontWeight: 400 }}>
                  {selectedColor}
                </span>
              </div>
              <div className="pdp-colors" role="group" aria-label="Available colours">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`pdp-color-btn ${
                      selectedColor === c.name ? 'is-active' : ''
                    }`}
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={c.name}
                    title={c.name}
                    aria-pressed={selectedColor === c.name}
                  >
                    <span
                      className="pdp-color-btn__swatch"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="pdp-selector-label">
                <span>Select Size</span>
                <span style={{ color: 'var(--color-grey)', fontWeight: 400 }}>
                  {selectedSize ? `Selected: ${selectedSize}` : 'Choose a size'}
                </span>
              </div>
              <div className="pdp-sizes" role="group" aria-label="Available sizes">
                {ALL_SIZES.map((sz) => {
                  const available = product.sizes.includes(sz);
                  return (
                    <button
                      key={sz}
                      type="button"
                      disabled={!available}
                      className={`pdp-size-btn ${
                        selectedSize === sz ? 'is-active' : ''
                      }`}
                      onClick={() => setSelectedSize(sz)}
                      aria-pressed={selectedSize === sz}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Cart + Wishlist */}
            <div className="pdp-actions-row">
              <div className="pdp-qty" aria-label="Quantity selector">
                <button
                  type="button"
                  className="pdp-qty__btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="pdp-qty__val">{quantity}</span>
                <button
                  type="button"
                  className="pdp-qty__btn"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn--primary"
                style={{ flex: 1 }}
                onClick={handleAddToCart}
              >
                <ShoppingBag size={16} />
                Add to Cart
              </button>

              <button
                type="button"
                className="btn btn--outline"
                style={{ paddingInline: '0.9rem' }}
                onClick={() => {
                  const added = toggleWishlist(product.id);
                  showToast(added ? 'Saved to wishlist' : 'Removed from wishlist');
                }}
                aria-label="Toggle wishlist"
                aria-pressed={wishlisted}
              >
                <Heart
                  size={18}
                  fill={wishlisted ? '#0a0a0a' : 'none'}
                />
              </button>
            </div>

            <button
              type="button"
              className="btn btn--outline btn--full"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>

            <div className="pdp-trust">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Truck size={16} />
                <span>Free express shipping over ₹2,500</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <RotateCcw size={16} />
                <span>14-day complimentary returns</span>
              </div>
            </div>

            <div className="pdp-details-box">
              <h2 className="filter-group__title">Composition &amp; Care</h2>
              <ul className="pdp-details-list">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="section" style={{ backgroundColor: 'var(--color-surface-alt)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Complete The Silhouette</p>
            <h2 className="heading-editorial" style={{ fontSize: 'var(--text-3xl)' }}>
              Related Products
            </h2>
          </div>
          <div className="product-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
