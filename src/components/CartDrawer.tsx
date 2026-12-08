import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/format';
import './CartDrawer.css';

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    shippingCost,
    total,
    itemCount,
  } = useCart();
  const { requireAuth } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const freeShippingRemaining = Math.max(0, 2500 - subtotal);

  return (
    <>
      <div
        className="cart-drawer-backdrop"
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">Shopping Bag ({itemCount})</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        <div className="cart-drawer__shipping">
          {subtotal === 0
            ? 'Complimentary express shipping on orders over ₹2,500'
            : freeShippingRemaining === 0
            ? 'You have unlocked complimentary express shipping.'
            : `Add ${formatPrice(freeShippingRemaining)} more for complimentary shipping.`}
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <ShoppingBag size={36} strokeWidth={1.2} />
              <p>Your shopping bag is currently empty.</p>
              <Link
                to="/collections"
                className="btn btn--primary"
                onClick={closeDrawer}
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <div className="cart-drawer__list">
              {items.map((item) => (
                <div key={item.key} className="cart-drawer__item">
                  <Link to={`/product/${item.productId}`} onClick={closeDrawer}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-drawer__item-img"
                    />
                  </Link>
                  <div className="cart-drawer__item-info">
                    <div className="cart-drawer__item-top">
                      <div>
                        <Link
                          to={`/product/${item.productId}`}
                          className="cart-drawer__item-name"
                          onClick={closeDrawer}
                        >
                          {item.name}
                        </Link>
                        <div className="cart-drawer__item-variant">
                          Size: {item.size} · {item.color}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="cart-drawer__remove"
                      >
                        <Trash2 size={15} strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="cart-drawer__item-bottom">
                      <div className="qty-control">
                        <button
                          type="button"
                          className="qty-control__btn"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="qty-control__val">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-control__btn"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                        {formatPrice(item.discountPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="cart-drawer__summary-row">
              <span>Shipping</span>
              <span>{shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}</span>
            </div>
            <div className="cart-drawer__summary-row cart-drawer__summary-row--total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <div className="cart-drawer__actions">
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => {
                  closeDrawer();
                  navigate('/cart');
                }}
              >
                View Cart
              </button>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  if (
                    !requireAuth(() => {
                      closeDrawer();
                      navigate('/checkout');
                    })
                  ) {
                    return;
                  }
                  closeDrawer();
                  navigate('/checkout');
                }}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
