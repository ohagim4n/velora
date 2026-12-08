import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/format';
import './SearchOverlay.css';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onEsc);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return PRODUCTS.filter((p) => p.isTrending).slice(0, 8);
    }
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.gender.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="search-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Search VELORA"
    >
      <div className="search-overlay__panel">
        <div className="container">
          <div className="search-overlay__bar">
            <Search size={20} strokeWidth={1.6} />
            <input
              ref={inputRef}
              type="search"
              className="search-overlay__input"
              placeholder="Search shirts, sarees, hoodies, tailored trousers..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close search"
            >
              <X size={20} strokeWidth={1.6} />
            </button>
          </div>

          <div className="search-overlay__meta">
            <span>
              {query.trim()
                ? `${results.length} matching item${results.length === 1 ? '' : 's'}`
                : 'Trending Searches'}
            </span>
            <Link to="/collections" onClick={onClose}>
              View All Collections →
            </Link>
          </div>

          {results.length === 0 ? (
            <p style={{ color: 'var(--color-grey)', paddingBlock: '2rem' }}>
              No garments found for &ldquo;{query}&rdquo;. Try &ldquo;Blazer&rdquo;,
              &ldquo;Kurti&rdquo;, &ldquo;Jeans&rdquo;, or &ldquo;Saree&rdquo;.
            </p>
          ) : (
            <div className="search-overlay__results">
              {results.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="search-result-item"
                  onClick={onClose}
                >
                  <div className="search-result-item__img-wrap">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="search-result-item__img"
                    />
                  </div>
                  <div className="search-result-item__name">{product.name}</div>
                  <div className="search-result-item__price">
                    {formatPrice(product.discountPrice)}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
