import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  ALL_SIZES,
  MEN_CATEGORIES,
  PRODUCTS,
  WOMEN_CATEGORIES,
} from '../data/products';
import type { Gender, ProductCategory, Size, SortOption } from '../types';
import { ProductCard } from '../components/ProductCard';
import './CatalogPage.css';

interface CatalogPageProps {
  mode: 'men' | 'women' | 'collections' | 'new-arrivals';
}

type PriceRangeKey = 'all' | 'under-3000' | '3000-6000' | 'above-6000';

const PRICE_RANGES: { key: PriceRangeKey; label: string }[] = [
  { key: 'all', label: 'All Prices' },
  { key: 'under-3000', label: 'Under ₹3,000' },
  { key: '3000-6000', label: '₹3,000 – ₹6,000' },
  { key: 'above-6000', label: 'Above ₹6,000' },
];

export function CatalogPage({ mode }: CatalogPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') ?? 'all';
  const initialCategory = searchParams.get('category') ?? 'All';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedSize, setSelectedSize] = useState<Size | 'ALL'>('ALL');
  const [priceRange, setPriceRange] = useState<PriceRangeKey>('all');
  const [maxPriceSlider, setMaxPriceSlider] = useState<number>(15000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [collectionTab, setCollectionTab] = useState<string>(
    mode === 'new-arrivals' ? 'new-arrivals' : initialFilter
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') ?? 'All');
    setSelectedSize('ALL');
    setPriceRange('all');
    setMaxPriceSlider(15000);
    setSearchQuery('');
    setCollectionTab(
      mode === 'new-arrivals'
        ? 'new-arrivals'
        : searchParams.get('filter') ?? 'all'
    );
  }, [mode, searchParams]);

  const categories = useMemo(() => {
    if (mode === 'men') return ['All', ...MEN_CATEGORIES];
    if (mode === 'women') return ['All', ...WOMEN_CATEGORIES];
    return [
      'All',
      ...Array.from(new Set<ProductCategory>([...MEN_CATEGORIES, ...WOMEN_CATEGORIES])),
    ];
  }, [mode]);

  const pageMeta = useMemo(() => {
    if (mode === 'men') {
      return {
        eyebrow: 'VELORA Menswear',
        title: "Men's Collection",
        subtitle:
          'Architectural tailoring, heavyweight organic jerseys, selvedge denim, and precision outerwear across casual and formal wardrobes.',
      };
    }
    if (mode === 'women') {
      return {
        eyebrow: 'VELORA Womenswear',
        title: "Women's Collection",
        subtitle:
          'Minimalist silhouettes uniting contemporary Western tailoring with artisanal Kurtis, Sarees, and refined Ethnic ensembles.',
      };
    }
    if (mode === 'new-arrivals') {
      return {
        eyebrow: 'Season Drop · 2026',
        title: 'New Arrivals',
        subtitle:
          'Latest monochrome arrivals crafted in organic cotton, European flax, virgin wool, and handloom silk-organza.',
      };
    }
    return {
      eyebrow: 'The Complete Archive',
      title: 'Collections',
      subtitle:
        'Explore every VELORA silhouette across Men’s and Women’s capsules, New Arrivals, and Client Best Sellers.',
    };
  }, [mode]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = PRODUCTS.filter((product) => {
      if (mode === 'men' && product.gender !== 'men') return false;
      if (mode === 'women' && product.gender !== 'women') return false;
      if (mode === 'new-arrivals' && !product.isNewArrival) return false;

      if (mode === 'collections') {
        if (collectionTab === 'men' && product.gender !== ('men' as Gender)) return false;
        if (collectionTab === 'women' && product.gender !== ('women' as Gender)) return false;
        if (collectionTab === 'new-arrivals' && !product.isNewArrival) return false;
        if (collectionTab === 'best-sellers' && !product.isBestSeller) return false;
      }

      if (selectedCategory !== 'All') {
        const matchesPrimary = product.category === selectedCategory;
        const matchesTag = product.tags.includes(selectedCategory as ProductCategory);
        if (!matchesPrimary && !matchesTag) return false;
      }

      if (selectedSize !== 'ALL' && !product.sizes.includes(selectedSize)) {
        return false;
      }

      if (priceRange === 'under-3000' && product.discountPrice >= 3000) return false;
      if (
        priceRange === '3000-6000' &&
        (product.discountPrice < 3000 || product.discountPrice > 6000)
      ) {
        return false;
      }
      if (priceRange === 'above-6000' && product.discountPrice <= 6000) return false;

      if (product.discountPrice > maxPriceSlider) return false;

      if (q) {
        const searchable =
          `${product.name} ${product.category} ${product.tags.join(' ')} ${product.description}`.toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      return true;
    });

    switch (sortBy) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.discountPrice - b.discountPrice);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.discountPrice - a.discountPrice);
        break;
      case 'newest':
        list = [...list].sort((a, b) => b.createdAt - a.createdAt);
        break;
      case 'discount':
        list = [...list].sort(
          (a, b) =>
            (b.price - b.discountPrice) / b.price -
            (a.price - a.discountPrice) / a.price
        );
        break;
      default:
        break;
    }

    return list;
  }, [
    mode,
    collectionTab,
    selectedCategory,
    selectedSize,
    priceRange,
    maxPriceSlider,
    sortBy,
    searchQuery,
  ]);

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSelectedSize('ALL');
    setPriceRange('all');
    setMaxPriceSlider(15000);
    setSortBy('featured');
    setSearchQuery('');
    if (mode === 'collections') {
      setCollectionTab('all');
      setSearchParams({});
    }
  };

  return (
    <div className="page-enter">
      {/* Header Banner */}
      <section className="catalog-hero">
        <div className="container">
          <p className="eyebrow">{pageMeta.eyebrow}</p>
          <h1 className="catalog-hero__title">{pageMeta.title}</h1>
          <p className="catalog-hero__subtitle">{pageMeta.subtitle}</p>
        </div>
      </section>

      <div className="container">
        {/* Collections Tabs when in /collections */}
        {mode === 'collections' && (
          <div className="category-strip" role="tablist" aria-label="Collection chapters">
            {[
              { id: 'all', label: 'All Pieces' },
              { id: 'men', label: "Men's Collection" },
              { id: 'women', label: "Women's Collection" },
              { id: 'new-arrivals', label: 'New Arrivals' },
              { id: 'best-sellers', label: 'Best Sellers' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={collectionTab === tab.id}
                className={`category-chip ${collectionTab === tab.id ? 'is-active' : ''}`}
                onClick={() => {
                  setCollectionTab(tab.id);
                  setSearchParams(tab.id === 'all' ? {} : { filter: tab.id });
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Quick Category Chips */}
        <div className="category-strip" role="group" aria-label="Category filter">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-chip ${selectedCategory === cat ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search + Sort + Mobile Filter Toggle Toolbar */}
        <div className="catalog-toolbar">
          <div className="catalog-toolbar__search">
            <Search size={16} className="catalog-toolbar__search-icon" />
            <input
              type="search"
              className="catalog-toolbar__search-input"
              placeholder={`Search in ${pageMeta.title.toLowerCase()}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products in catalog"
            />
          </div>

          <div className="catalog-toolbar__controls">
            <span className="catalog-toolbar__count">
              {filteredProducts.length} Item{filteredProducts.length === 1 ? '' : 's'}
            </span>

            <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn--outline btn--sm catalog-filter-toggle"
                onClick={() => setMobileFiltersOpen(true)}
              >
                <SlidersHorizontal size={14} />
                Filters
              </button>

              <select
                className="catalog-toolbar__sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Sidebar + Product Grid */}
        <div className="catalog-layout">
          <aside
            className={`catalog-sidebar ${
              mobileFiltersOpen ? 'catalog-sidebar--mobile-open' : ''
            }`}
            aria-label="Product filters"
          >
            <div className="mobile-filter-header">
              <span className="filter-group__title">Filter Selection</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>

            {/* Category Filter */}
            <div className="filter-group">
              <h2 className="filter-group__title">Category</h2>
              <div className="filter-options">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-option-btn ${
                      selectedCategory === cat ? 'is-active' : ''
                    }`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && <span>•</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div className="filter-group">
              <h2 className="filter-group__title">Size</h2>
              <div className="size-filter-grid">
                <button
                  type="button"
                  className={`size-filter-btn ${selectedSize === 'ALL' ? 'is-active' : ''}`}
                  onClick={() => setSelectedSize('ALL')}
                >
                  All
                </button>
                {ALL_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`size-filter-btn ${selectedSize === sz ? 'is-active' : ''}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="filter-group">
              <h2 className="filter-group__title">Price Range</h2>
              <div className="filter-options">
                {PRICE_RANGES.map((range) => (
                  <button
                    key={range.key}
                    type="button"
                    className={`filter-option-btn ${
                      priceRange === range.key ? 'is-active' : ''
                    }`}
                    onClick={() => setPriceRange(range.key)}
                  >
                    <span>{range.label}</span>
                    {priceRange === range.key && <span>•</span>}
                  </button>
                ))}
              </div>

              <div style={{ marginTop: '0.6rem' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.75rem',
                    color: 'var(--color-grey)',
                    marginBottom: '0.35rem',
                  }}
                >
                  <span>Max Price</span>
                  <span>₹{maxPriceSlider.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={15000}
                  step={500}
                  value={maxPriceSlider}
                  onChange={(e) => setMaxPriceSlider(Number(e.target.value))}
                  aria-label="Maximum price filter"
                  style={{ width: '100%', accentColor: '#0a0a0a' }}
                />
              </div>
            </div>

            <button
              type="button"
              className="btn btn--outline btn--sm btn--full"
              onClick={resetAllFilters}
            >
              Reset All Filters
            </button>

            <button
              type="button"
              className="btn btn--primary btn--full mobile-filter-apply"
              onClick={() => setMobileFiltersOpen(false)}
            >
              Show {filteredProducts.length} Items
            </button>
          </aside>

          {/* Product Grid */}
          <div>
            {filteredProducts.length === 0 ? (
              <div className="catalog-empty">
                <h2 className="heading-editorial" style={{ fontSize: '1.75rem' }}>
                  No Matching Garments
                </h2>
                <p style={{ color: 'var(--color-grey)', maxWidth: '40ch' }}>
                  No pieces matched your current filter combination. Clear filters to
                  browse the full VELORA collection.
                </p>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={resetAllFilters}
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((product) => (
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
