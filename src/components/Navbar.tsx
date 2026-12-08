import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User, X, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

interface NavbarProps {
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Men', to: '/men' },
  { label: 'Women', to: '/women' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, openDrawer } = useCart();
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <div className="site-header__left">
            <button
              type="button"
              className="site-header__hamburger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={22} strokeWidth={1.6} />
            </button>
            <Link to="/" className="site-logo" aria-label="VELORA Home">
              VELORA
            </Link>
          </div>

          <nav className="site-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `site-nav__link ${isActive ? 'is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onOpenSearch}
              aria-label="Search products"
            >
              <Search size={20} strokeWidth={1.6} />
            </button>

            <Link
              to="/account"
              className="icon-btn"
              aria-label={user ? `Account (${user.name})` : 'User account'}
            >
              <User size={20} strokeWidth={1.6} />
              {user && <span className="account-dot" aria-hidden="true" />}
            </Link>

            <button
              type="button"
              className="icon-btn"
              onClick={openDrawer}
              aria-label={`Shopping bag with ${itemCount} items`}
            >
              <ShoppingBag size={20} strokeWidth={1.6} />
              {itemCount > 0 && (
                <span className="cart-badge" aria-hidden="true">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div
            className="mobile-menu-backdrop"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="mobile-menu-drawer__header">
              <span className="site-logo">VELORA</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={22} strokeWidth={1.6} />
              </button>
            </div>

            <nav className="mobile-menu-drawer__links">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className="mobile-menu-drawer__link"
                >
                  <span>{item.label}</span>
                  <ChevronRight size={16} strokeWidth={1.5} />
                </NavLink>
              ))}
              <Link to="/cart" className="mobile-menu-drawer__link">
                <span>Shopping Cart ({itemCount})</span>
                <ChevronRight size={16} strokeWidth={1.5} />
              </Link>
              <Link to="/account" className="mobile-menu-drawer__link">
                <span>{user ? `Account · ${user.name}` : 'Account & Sign In'}</span>
                <ChevronRight size={16} strokeWidth={1.5} />
              </Link>
            </nav>

            <div className="mobile-menu-drawer__footer">
              <button
                type="button"
                className="btn btn--outline btn--full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
              >
                <Search size={15} />
                Search Catalog
              </button>
              <Link
                to="/men"
                className="btn btn--primary btn--full"
              >
                Shop Men
              </Link>
              <Link
                to="/women"
                className="btn btn--outline btn--full"
              >
                Shop Women
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
