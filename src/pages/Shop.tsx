import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, RefreshCw, X } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import type { ProductCategory, ProductCondition, ProductSize, FilterState } from '../types';

const SIZES: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];
const CONDITIONS: ProductCondition[] = ['Brandnew', 'Ukay Good', 'Ukay Fair'];

const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Initial State from URL
  const initialCategory = (searchParams.get('category') as ProductCategory) || 'All';
  const initialCondition = (searchParams.get('condition') as ProductCondition) || 'All';
  const initialSearch = searchParams.get('q') || '';

  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory,
    condition: initialCondition,
    size: 'All',
    minPrice: 0,
    maxPrice: 2000,
    searchQuery: initialSearch,
    sortBy: 'newest',
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync with URL params if they change
  useEffect(() => {
    const category = (searchParams.get('category') as ProductCategory) || 'All';
    const condition = (searchParams.get('condition') as ProductCondition) || 'All';
    const query = searchParams.get('q') || '';

    setFilters(prev => ({
      ...prev,
      category,
      condition,
      searchQuery: query,
    }));
  }, [searchParams]);

  // Handle Filter Changes
  const setFilterVal = <K extends keyof FilterState>(key: K, val: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [key]: val }));

    // Keep URL in sync for categories / conditions / search queries
    if (key === 'category') {
      const copy = new URLSearchParams(searchParams);
      if (val === 'All') copy.delete('category');
      else copy.set('category', val as string);
      setSearchParams(copy);
    }
    if (key === 'condition') {
      const copy = new URLSearchParams(searchParams);
      if (val === 'All') copy.delete('condition');
      else copy.set('condition', val as string);
      setSearchParams(copy);
    }
  };

  const handleReset = () => {
    setFilters({
      category: 'All',
      condition: 'All',
      size: 'All',
      minPrice: 0,
      maxPrice: 2000,
      searchQuery: '',
      sortBy: 'newest',
    });
    setSearchParams(new URLSearchParams());
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        // Category
        if (filters.category !== 'All' && p.category !== filters.category) return false;
        // Condition
        if (filters.condition !== 'All' && p.condition !== filters.condition) return false;
        // Size
        if (filters.size !== 'All' && !p.sizes.includes(filters.size)) return false;
        // Price
        if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
        // Search Query
        if (filters.searchQuery) {
          const query = filters.searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(query);
          const matchBrand = p.brand.toLowerCase().includes(query);
          const matchTags = p.tags.some(t => t.toLowerCase().includes(query));
          if (!matchName && !matchBrand && !matchTags) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'price-asc') return a.price - b.price;
        if (filters.sortBy === 'price-desc') return b.price - a.price;
        if (filters.sortBy === 'popular') return b.soldCount - a.soldCount;
        // Default: newest
        return a.isNew ? -1 : 1;
      });
  }, [filters]);

  return (
    <div style={{ minHeight: '100vh', paddingTop: '90px', paddingBottom: '80px' }} className="animate-fade-in">
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        {/* Banner/Header */}
        <div style={{
          background: 'var(--color-linen)',
          borderRadius: '20px',
          padding: '40px',
          marginBottom: '32px',
          border: '1px solid rgba(196,122,90,0.15)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(135deg, rgba(196,122,90,0.1) 0%, transparent 100%)', pointerEvents: 'none' }} />
          <h1 className="font-display" style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '8px' }}>
            {filters.category === 'All' ? 'The Thrift Rack' : filters.category}
          </h1>
          <p style={{ color: '#8B7355', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto' }}>
            Carefully curated, laundered, and handpicked premium pre-loved items from global brands.
          </p>
        </div>

        {/* Filters Top Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '24px',
          flexWrap: 'wrap',
        }}>
          {/* Left search */}
          <div style={{ position: 'relative', flex: '1', minWidth: '240px', maxWidth: '400px' }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#B0A090' }} />
            <input
              id="shop-search-input"
              type="text"
              placeholder="Search vintage items..."
              value={filters.searchQuery}
              onChange={e => setFilterVal('searchQuery', e.target.value)}
              className="input-base"
              style={{ paddingLeft: '42px' }}
            />
            {filters.searchQuery && (
              <button
                onClick={() => setFilterVal('searchQuery', '')}
                style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'none', cursor: 'pointer', color: '#B0A090' }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Right actions */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', width: 'auto' }}>
            {/* Filter Toggle Mobile */}
            <button
              id="mobile-filter-toggle"
              onClick={() => setSidebarOpen(true)}
              className="btn-secondary"
              style={{ display: 'none', padding: '10px 16px', gap: '6px' }}
            >
              <Filter size={16} /> Filters
            </button>

            {/* Sort Dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: '#8B7355', fontWeight: 500 }} className="hidden-mobile">Sort by:</span>
              <select
                id="shop-sort-select"
                value={filters.sortBy}
                onChange={e => setFilterVal('sortBy', e.target.value as FilterState['sortBy'])}
                className="input-base"
                style={{ padding: '8px 12px', width: '160px', fontSize: '0.85rem' }}
              >
                <option value="newest">Newest Arrivals</option>
                <option value="popular">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '32px' }} className="shop-layout">
          {/* Sidebar Filters Desktop */}
          <aside className="sidebar-desktop">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-espresso)' }}>Filter Rack</h3>
              <button
                id="filters-reset-btn"
                onClick={handleReset}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-terracotta)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.82rem', fontWeight: 600 }}
              >
                <RefreshCw size={12} /> Reset
              </button>
            </div>

            {/* Category */}
            <div style={{ marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid rgba(196,122,90,0.12)' }}>
              <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '12px', color: 'var(--color-espresso)' }}>Category</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {categories.map(cat => (
                  <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                    <input
                      type="radio"
                      name="category"
                      checked={filters.category === cat}
                      onChange={() => setFilterVal('category', cat)}
                      style={{ accentColor: 'var(--color-terracotta)' }}
                    />
                    <span style={{ color: filters.category === cat ? 'var(--color-terracotta)' : 'var(--color-espresso-light)', fontWeight: filters.category === cat ? 600 : 400 }}>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Condition */}
            <div style={{ marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid rgba(196,122,90,0.12)' }}>
              <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '12px', color: 'var(--color-espresso)' }}>Condition</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                  <input
                    type="radio"
                    name="condition"
                    checked={filters.condition === 'All'}
                    onChange={() => setFilterVal('condition', 'All')}
                    style={{ accentColor: 'var(--color-terracotta)' }}
                  />
                  <span>All Conditions</span>
                </label>
                {CONDITIONS.map(cond => (
                  <label key={cond} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                    <input
                      type="radio"
                      name="condition"
                      checked={filters.condition === cond}
                      onChange={() => setFilterVal('condition', cond)}
                      style={{ accentColor: 'var(--color-terracotta)' }}
                    />
                    <span style={{ color: filters.condition === cond ? 'var(--color-terracotta)' : 'var(--color-espresso-light)', fontWeight: filters.condition === cond ? 600 : 400 }}>
                      {cond === 'Brandnew' ? 'Brand New' : cond === 'Ukay Good' ? 'Good' : 'Fair'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Size */}
            <div style={{ marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid rgba(196,122,90,0.12)' }}>
              <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '12px', color: 'var(--color-espresso)' }}>Size</h4>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <button
                  id="size-filter-all"
                  onClick={() => setFilterVal('size', 'All')}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: '1.5px solid',
                    borderColor: filters.size === 'All' ? 'var(--color-terracotta)' : '#E0D5CB',
                    background: filters.size === 'All' ? 'var(--color-terracotta)' : 'transparent',
                    color: filters.size === 'All' ? '#fff' : 'var(--color-espresso-light)',
                    transition: 'all 0.2s',
                  }}
                >
                  All
                </button>
                {SIZES.map(sz => (
                  <button
                    key={sz}
                    id={`size-filter-${sz.toLowerCase().replace(' ', '-')}`}
                    onClick={() => setFilterVal('size', sz)}
                    style={{
                      width: '38px',
                      height: '34px',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: '1.5px solid',
                      borderColor: filters.size === sz ? 'var(--color-terracotta)' : '#E0D5CB',
                      background: filters.size === sz ? 'var(--color-terracotta)' : 'transparent',
                      color: filters.size === sz ? '#fff' : 'var(--color-espresso-light)',
                      transition: 'all 0.2s',
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '12px', color: 'var(--color-espresso)' }}>
                Price Range (₱)
              </h4>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
                <input
                  id="price-filter-min"
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice === 0 ? '' : filters.minPrice}
                  onChange={e => setFilterVal('minPrice', Number(e.target.value))}
                  className="input-base"
                  style={{ padding: '6px 10px', fontSize: '0.85rem' }}
                />
                <span style={{ color: '#B0A090' }}>-</span>
                <input
                  id="price-filter-max"
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice === 2000 ? '' : filters.maxPrice}
                  onChange={e => setFilterVal('maxPrice', Number(e.target.value) || 2000)}
                  className="input-base"
                  style={{ padding: '6px 10px', fontSize: '0.85rem' }}
                />
              </div>
              <input
                id="price-filter-range"
                type="range"
                min="0"
                max="2000"
                step="50"
                value={filters.maxPrice}
                onChange={e => setFilterVal('maxPrice', Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--color-terracotta)' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#8B7355', marginTop: '4px' }}>
                <span>₱0</span>
                <span>₱{filters.maxPrice}</span>
              </div>
            </div>
          </aside>

          {/* Product Grid Area */}
          <main>
            {filteredProducts.length === 0 ? (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '80px 0',
                gap: '16px',
              }}>
                <span style={{ fontSize: '3rem' }}>🔍</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-espresso)' }}>No items match your filter</h3>
                <p style={{ color: '#8B7355', fontSize: '0.9rem', maxWidth: '340px', textAlign: 'center' }}>
                  Try resetting the filter settings or search query to find more clothing pieces.
                </p>
                <button id="no-results-reset-btn" onClick={handleReset} className="btn-primary" style={{ marginTop: '10px' }}>
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div>
                <p style={{ fontSize: '0.85rem', color: '#8B7355', marginBottom: '20px', fontWeight: 500 }}>
                  Showing {filteredProducts.length} unique thrift find{filteredProducts.length !== 1 ? 's' : ''}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Sidebar Mobile Modal Drawer */}
      {sidebarOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100 }} className="show-mobile">
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(44, 26, 14, 0.5)', backdropFilter: 'blur(2px)' }} onClick={() => setSidebarOpen(false)} />
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            width: '280px',
            background: 'var(--color-cream)',
            padding: '24px',
            overflowY: 'auto',
            boxShadow: '10px 0 30px rgba(0,0,0,0.15)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--color-espresso)' }}>Filter Rack</h3>
              <button
                onClick={() => setSidebarOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-espresso)' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Mobile Sidebar Content (Same filters) */}
            <div style={{ flex: 1 }}>
              {/* Category */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '12px' }}>Category</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {categories.map(cat => (
                    <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                      <input
                        type="radio"
                        name="category-m"
                        checked={filters.category === cat}
                        onChange={() => { setFilterVal('category', cat); setSidebarOpen(false); }}
                        style={{ accentColor: 'var(--color-terracotta)' }}
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Condition */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '12px' }}>Condition</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                    <input
                      type="radio"
                      name="condition-m"
                      checked={filters.condition === 'All'}
                      onChange={() => { setFilterVal('condition', 'All'); setSidebarOpen(false); }}
                      style={{ accentColor: 'var(--color-terracotta)' }}
                    />
                    <span>All Conditions</span>
                  </label>
                  {CONDITIONS.map(cond => (
                    <label key={cond} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                      <input
                        type="radio"
                        name="condition-m"
                        checked={filters.condition === cond}
                        onChange={() => { setFilterVal('condition', cond); setSidebarOpen(false); }}
                        style={{ accentColor: 'var(--color-terracotta)' }}
                      />
                      <span>{cond === 'Brandnew' ? 'Brand New' : cond === 'Ukay Good' ? 'Good' : 'Fair'}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '12px' }}>Size</h4>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => { setFilterVal('size', 'All'); setSidebarOpen(false); }}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      border: '1.5px solid',
                      borderColor: filters.size === 'All' ? 'var(--color-terracotta)' : '#E0D5CB',
                      background: filters.size === 'All' ? 'var(--color-terracotta)' : 'transparent',
                      color: filters.size === 'All' ? '#fff' : 'var(--color-espresso-light)',
                    }}
                  >
                    All
                  </button>
                  {SIZES.map(sz => (
                    <button
                      key={sz}
                      onClick={() => { setFilterVal('size', sz); setSidebarOpen(false); }}
                      style={{
                        width: '38px',
                        height: '34px',
                        borderRadius: '6px',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        border: '1.5px solid',
                        borderColor: filters.size === sz ? 'var(--color-terracotta)' : '#E0D5CB',
                        background: filters.size === sz ? 'var(--color-terracotta)' : 'transparent',
                        color: filters.size === sz ? '#fff' : 'var(--color-espresso-light)',
                      }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Reset CTA */}
            <button
              onClick={() => { handleReset(); setSidebarOpen(false); }}
              className="btn-secondary"
              style={{ width: '100%', marginTop: 'auto' }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}

      <style>{`
        .shop-layout {
          grid-template-columns: 260px 1fr;
        }
        @media (max-width: 900px) {
          .shop-layout {
            grid-template-columns: 1fr !important;
          }
          .sidebar-desktop {
            display: none !important;
          }
          #mobile-filter-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Shop;
