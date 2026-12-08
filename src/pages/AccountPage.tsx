import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Package, User as UserIcon, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { formatPrice } from '../utils/format';
import './AccountContact.css';

export function AccountPage() {
  const { user, orders, login, register, logout } = useAuth();
  const { wishlistIds } = useWishlist();
  const { showToast } = useToast();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist'>('orders');

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const handleAuth = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (mode === 'register') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!email.includes('@')) {
        setError('Please enter a valid email address.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      const res = register(name, email, password);
      if (!res.ok) {
        setError(res.error ?? 'Could not register.');
        return;
      }
      showToast('Welcome to VELORA');
    } else {
      const res = login(email, password);
      if (!res.ok) {
        setError(res.error ?? 'Could not sign in.');
        return;
      }
      showToast('Signed in to your VELORA account');
    }
  };

  const handleDemoSignIn = () => {
    const res = login('client@velora.com', 'Password123');
    if (res.ok) {
      showToast('Signed in as Aarav Mehta');
    }
  };

  if (!user) {
    return (
      <div className="page-enter">
        <section className="catalog-hero">
          <div className="container">
            <p className="eyebrow">VELORA · Private Client Access</p>
            <h1 className="catalog-hero__title">User Account</h1>
          </div>
        </section>

        <div className="container section">
          <div className="auth-wrapper">
            <div className="auth-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                className={`auth-tab ${mode === 'login' ? 'is-active' : ''}`}
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                className={`auth-tab ${mode === 'register' ? 'is-active' : ''}`}
                onClick={() => {
                  setMode('register');
                  setError(null);
                }}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {mode === 'register' && (
                <div className="form-field">
                  <label htmlFor="auth-name" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              )}

              <div className="form-field">
                <label htmlFor="auth-email" className="form-label">
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@velora.com"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="auth-password" className="form-label">
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  required
                />
              </div>

              {error && <p className="form-error">{error}</p>}

              <button type="submit" className="btn btn--primary btn--full">
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </button>

              {mode === 'login' && (
                <button
                  type="button"
                  className="btn btn--outline btn--full"
                  onClick={handleDemoSignIn}
                >
                  Quick Demo Login (client@velora.com)
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <section className="catalog-hero">
        <div className="container">
          <p className="eyebrow">VELORA · Member Profile</p>
          <h1 className="catalog-hero__title">Welcome, {user.name}</h1>
        </div>
      </section>

      <div className="container section--tight">
        <div className="account-grid">
          {/* Profile Sidebar */}
          <aside className="profile-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  backgroundColor: 'var(--color-black)',
                  color: 'var(--color-white)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <UserIcon size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>{user.name}</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-grey)' }}>
                  {user.email}
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem', fontSize: '0.875rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div>
                <span style={{ color: 'var(--color-grey)' }}>Member Since:</span>{' '}
                {user.joinedAt}
              </div>
              {user.savedAddress && (
                <div>
                  <span style={{ color: 'var(--color-grey)' }}>Saved Address:</span>{' '}
                  {user.savedAddress.address}, {user.savedAddress.city},{' '}
                  {user.savedAddress.state} {user.savedAddress.pinCode}
                </div>
              )}
            </div>

            <button
              type="button"
              className="btn btn--outline btn--full"
              onClick={() => {
                logout();
                showToast('Signed out');
              }}
            >
              <LogOut size={15} />
              Sign Out
            </button>
          </aside>

          {/* Orders & Wishlist */}
          <div>
            <div className="category-strip" style={{ borderTop: 'none', paddingTop: 0 }}>
              <button
                type="button"
                className={`category-chip ${activeTab === 'orders' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                <Package size={14} style={{ display: 'inline', marginRight: 6 }} />
                Order History ({orders.length})
              </button>
              <button
                type="button"
                className={`category-chip ${activeTab === 'wishlist' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('wishlist')}
              >
                <Heart size={14} style={{ display: 'inline', marginRight: 6 }} />
                Saved Wishlist ({wishlistProducts.length})
              </button>
            </div>

            {activeTab === 'orders' ? (
              orders.length === 0 ? (
                <div className="catalog-empty" style={{ marginTop: '1.25rem' }}>
                  <Package size={36} strokeWidth={1.2} />
                  <h2 className="heading-editorial" style={{ fontSize: '1.6rem' }}>
                    No Orders Placed Yet
                  </h2>
                  <p style={{ color: 'var(--color-grey)' }}>
                    Orders you complete at checkout will appear here with full
                    dispatch details.
                  </p>
                  <Link to="/collections" className="btn btn--primary">
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1.25rem' }}>
                  {orders.map((order) => (
                    <article key={order.id} className="order-card">
                      <div className="order-card__header">
                        <div>
                          <div style={{ fontWeight: 600 }}>Order #{order.id}</div>
                          <div style={{ fontSize: '0.8125rem', color: 'var(--color-grey)' }}>
                            Placed on {order.date} · {order.paymentMethod}
                          </div>
                        </div>
                        <span className="order-card__status">{order.status}</span>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        {order.items.map((item) => (
                          <div
                            key={item.key}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              fontSize: '0.875rem',
                            }}
                          >
                            <span>
                              {item.name} ({item.size}) × {item.quantity}
                            </span>
                            <span>{formatPrice(item.discountPrice * item.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      <div
                        style={{
                          borderTop: '1px solid var(--color-surface)',
                          paddingTop: '0.75rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.5rem',
                          fontSize: '0.875rem',
                        }}
                      >
                        <span style={{ color: 'var(--color-grey)' }}>
                          Deliver to: {order.shippingAddress.city},{' '}
                          {order.shippingAddress.state}
                        </span>
                        <strong>Total: {formatPrice(order.total)}</strong>
                      </div>
                    </article>
                  ))}
                </div>
              )
            ) : wishlistProducts.length === 0 ? (
              <div className="catalog-empty" style={{ marginTop: '1.25rem' }}>
                <Heart size={36} strokeWidth={1.2} />
                <h2 className="heading-editorial" style={{ fontSize: '1.6rem' }}>
                  Your Wishlist is Empty
                </h2>
                <p style={{ color: 'var(--color-grey)' }}>
                  Tap the heart icon on any garment to curate your personal edit.
                </p>
                <Link to="/collections" className="btn btn--primary">
                  Browse Garments
                </Link>
              </div>
            ) : (
              <div className="product-grid" style={{ marginTop: '1.5rem' }}>
                {wishlistProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
