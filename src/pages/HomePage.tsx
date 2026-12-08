import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import './HomePage.css';

const FEATURED_COLLECTIONS = [
  {
    kicker: 'Tailored & Contemporary',
    title: "Men's Collection",
    image: '/images/col-men.jpg',
    to: '/men',
  },
  {
    kicker: 'Western & Ethnic',
    title: "Women's Collection",
    image: '/images/women-dress.jpg',
    to: '/women',
  },
  {
    kicker: 'Autumn / Winter Edit',
    title: 'New Arrivals',
    image: '/images/col-new.jpg',
    to: '/new-arrivals',
  },
  {
    kicker: 'Client Icons',
    title: 'Best Sellers',
    image: '/images/col-best.jpg',
    to: '/collections?filter=best-sellers',
  },
];

export function HomePage() {
  const trendingMen = PRODUCTS.filter((p) => p.gender === 'men' && p.isTrending).slice(0, 4);
  const trendingWomen = PRODUCTS.filter((p) => p.gender === 'women' && p.isTrending).slice(0, 4);
  const trendingProducts = [...trendingWomen.slice(0, 2), ...trendingMen.slice(0, 2), ...trendingWomen.slice(2, 4), ...trendingMen.slice(2, 4)];

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="hero" aria-label="Hero campaign">
        <div className="hero__media">
          <img
            src="/images/hero-banner.jpg"
            alt="VELORA models in monochrome tailored outerwear"
            className="hero__img"
          />
          <div className="hero__scrim" aria-hidden="true" />
        </div>

        <div className="container">
          <div className="hero__content">
            <p className="hero__eyebrow">VELORA · Monochrome Edition</p>
            <h1 className="hero__title">STYLE IS YOUR IDENTITY</h1>
            <p className="hero__subtitle">
              Discover the latest trends in modern fashion.
            </p>
            <div className="hero__cta">
              <Link to="/men" className="btn btn--white">
                SHOP MEN
              </Link>
              <Link to="/women" className="btn btn--outline-white">
                SHOP WOMEN
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--row">
            <div>
              <p className="eyebrow">Curated Chapters</p>
              <h2 className="heading-editorial" style={{ fontSize: 'var(--text-3xl)' }}>
                Featured Collections
              </h2>
            </div>
            <Link to="/collections" className="btn btn--outline btn--sm">
              View All Collections
            </Link>
          </div>

          <div className="collections-grid">
            {FEATURED_COLLECTIONS.map((col) => (
              <Link key={col.title} to={col.to} className="collection-card">
                <img
                  src={col.image}
                  alt={col.title}
                  className="collection-card__img"
                  loading="lazy"
                />
                <div className="collection-card__scrim" aria-hidden="true" />
                <div className="collection-card__content">
                  <span className="collection-card__kicker">{col.kicker}</span>
                  <h3 className="collection-card__title">{col.title}</h3>
                  <span className="collection-card__action">
                    Discover <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="section" style={{ backgroundColor: 'var(--color-surface-alt)' }}>
        <div className="container">
          <div className="section-header section-header--row">
            <div>
              <p className="eyebrow">Most Desired</p>
              <h2 className="heading-editorial" style={{ fontSize: 'var(--text-3xl)' }}>
                Trending Products
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <Link to="/men" className="btn btn--outline btn--sm">
                Shop Men
              </Link>
              <Link to="/women" className="btn btn--outline btn--sm">
                Shop Women
              </Link>
            </div>
          </div>

          <div className="product-grid">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="promo-banner" aria-label="Seasonal campaign">
        <img
          src="/images/promo-banner.jpg"
          alt="New season monochrome tailoring campaign"
          className="promo-banner__img"
          loading="lazy"
        />
        <div className="promo-banner__scrim" aria-hidden="true" />
        <div className="container">
          <div className="promo-banner__content">
            <p className="hero__eyebrow">The Runway Capsule</p>
            <h2 className="promo-banner__title">NEW SEASON. NEW STYLE.</h2>
            <p className="promo-banner__copy">
              Elevated silhouettes crafted in breathable organic cotton, virgin wool,
              and hand-loomed silk-organza for day-to-night refinement.
            </p>
            <Link to="/collections" className="btn btn--white">
              EXPLORE COLLECTION
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-media">
              <img
                src="/images/about-atelier.jpg"
                alt="VELORA minimalist garment studio"
                className="about-media__img"
                loading="lazy"
              />
            </div>

            <div className="about-copy">
              <p className="eyebrow">The Brand Philosophy</p>
              <h2 className="about-copy__title">
                Minimalist Form. Architectural Tailoring. Unmistakable Presence.
              </h2>
              <p className="about-copy__text">
                Founded on the belief that true luxury speaks through proportion,
                fabric weight, and restraint, <strong>VELORA</strong> strips away
                excess to focus on what endures. Our monochrome black, white, and
                slate wardrobe is engineered to transition effortlessly across continents
                and occasions.
              </p>
              <p className="about-copy__text">
                From crisp double-ply poplin shirts and structured wool-blend blazers
                to contemporary hand-embroidered kurtis and fluid georgette sarees,
                every VELORA piece balances modern architectural lines with tactile
                comfort.
              </p>

              <div className="about-pillars">
                <div>
                  <div className="about-pillar__value">100%</div>
                  <div className="about-pillar__label">Curated Monochrome</div>
                </div>
                <div>
                  <div className="about-pillar__value">32+</div>
                  <div className="about-pillar__label">Signature Pieces</div>
                </div>
                <div>
                  <div className="about-pillar__value">14-Day</div>
                  <div className="about-pillar__label">Complimentary Returns</div>
                </div>
              </div>

              <div style={{ paddingTop: '0.5rem' }}>
                <Link to="/collections" className="btn btn--primary">
                  Explore The House
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
