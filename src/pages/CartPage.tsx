import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/format';
import './CartCheckout.css';

export function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    subtotal,
    originalSubtotal,
    shippingCost,
    total,
    itemCount,
  } = useCart();
  const { requireAuth } = useAuth();
  const navigate = useNavigate();

  const savings = Math.max(0, originalSubtotal - subtotal);

  return (
    <div className="page-enter">
      <section className="catalog-hero">
        <div className="container">
          <p className="eyebrow">VELORA · Your Bag</p>
          <h1 className="cart-page__title">Shopping Cart ({itemCount})</h1>
        </div>
      </section>

      <div className="container section--tight">
        {items.length === 0 ? (
          <div className="catalog-empty">
            <ShoppingBag size={40} strokeWidth={1.2} />
            <h2 className="heading-editorial" style={{ fontSize: '1.85rem' }}>
              Your Shopping Bag is Empty
            </h2>
            <p style={{ color: 'var(--color-grey)', maxWidth: '42ch' }}>
              Explore our curated Men’s and Women’s silhouettes to begin assembling
              your monochrome wardrobe.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link to="/men" className="btn btn--primary">
                Shop Men
              </Link>
              <Link to="/women" className="btn btn--outline">
                Shop Women
              </Link>
            </div>
          </div>
        ) : (
          <div className="bag-layout">
            <div className="bag-items">
              {items.map((item) => (
                <article key={item.key} className="bag-item">
                  <Link to={`/product/${item.productId}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="bag-item__img"
                    />
                  </Link>

                  <div className="bag-item__content">
                    <div className="bag-item__top">
                      <div>
                        <Link
                          to={`/product/${item.productId}`}
                          className="bag-item__name"
                        >
                          {item.name}
                        </Link>
                        <div className="bag-item__meta">
                          Size: {item.size} · Colour: {item.color}
                        </div>
                        <div className="bag-item__meta">
                          Unit Price: {formatPrice(item.discountPrice)}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        style={{ color: 'var(--color-grey)', padding: '0.25rem' }}
                      >
                        <Trash2 size={18} strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="bag-item__bottom">
                      <div className="qty-control">
                        <button
                          type="button"
                          className="qty-control__btn"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="qty-control__val">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-control__btn"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div style={{ fontWeight: 600, fontSize: '1rem' }}>
                        {formatPrice(item.discountPrice * item.quantity)}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="summary-box" aria-label="Order Summary">
              <h2 className="summary-box__title">Order Summary</h2>
              <div className="summary-box__row">
                <span>Subtotal ({itemCount} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {savings > 0 && (
                <div className="summary-box__row">
                  <span>Seasonal Savings</span>
                  <span>-{formatPrice(savings)}</span>
                </div>
              )}
              <div className="summary-box__row">
                <span>Express Shipping</span>
                <span>
                  {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="summary-box__row summary-box__row--total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              <button
                type="button"
                className="btn btn--primary btn--full"
                onClick={() => {
                  if (!requireAuth(() => navigate('/checkout'))) return;
                  navigate('/checkout');
                }}
              >
                Proceed to Checkout
              </button>
              <Link to="/collections" className="btn btn--outline btn--full">
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
