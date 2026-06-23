import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  onSearchChange?: (q: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSearchChange }) => {
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchChange) onSearchChange(searchValue);
    if (location.pathname !== '/shop') {
      window.location.href = `/shop?q=${encodeURIComponent(searchValue)}`;
    }
  };

  return (
    <>
      <nav
        id="main-navbar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 80,
          transition: 'all 0.3s ease',
          background: scrolled
            ? 'rgba(250, 246, 241, 0.97)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          boxShadow: scrolled ? '0 2px 20px rgba(44,26,14,0.1)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(196,122,90,0.15)' : 'none',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
            {/* Logo */}
            <Link to="/" id="navbar-logo" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.5rem',
                color: scrolled ? 'var(--color-espresso)' : '#fff',
                letterSpacing: '-0.02em',
              }}>
                Ukay<span style={{ color: 'var(--color-terracotta-light)' }}>Ko</span>
              </span>
              <span style={{
                fontSize: '0.6rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: scrolled ? 'var(--color-terracotta)' : 'rgba(255,255,255,0.7)',
              }}>
                Premium Thrift PH
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="hidden-mobile">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  id={`nav-link-${link.label.toLowerCase()}`}
                  style={{
                    textDecoration: 'none',
                    fontWeight: 500,
                    fontSize: '0.95rem',
                    color: scrolled ? 'var(--color-espresso)' : 'rgba(255,255,255,0.9)',
                    transition: 'color 0.2s',
                    position: 'relative',
                    padding: '4px 0',
                  }}
                  className={`nav-link ${location.pathname === link.to ? 'nav-link-active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {/* Search toggle */}
              <button
                id="navbar-search-btn"
                onClick={() => setSearchOpen(!searchOpen)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  borderRadius: '8px',
                  color: scrolled ? 'var(--color-espresso)' : '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'background 0.2s',
                }}
              >
                {searchOpen ? <X size={20} /> : <Search size={20} />}
              </button>

              {/* Wishlist placeholder */}
              <button
                id="navbar-wishlist-btn"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  borderRadius: '8px',
                  color: scrolled ? 'var(--color-espresso)' : '#fff',
                  display: 'flex',
                  alignItems: 'center',
                }}
                className="hidden-mobile"
              >
                <Heart size={20} />
              </button>

              {/* Cart */}
              <button
                id="navbar-cart-btn"
                onClick={openCart}
                style={{
                  background: 'var(--color-terracotta)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  transition: 'background 0.2s, transform 0.15s',
                  position: 'relative',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-terracotta-dark)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'var(--color-terracotta)')}
              >
                <ShoppingBag size={18} />
                {totalItems > 0 && (
                  <span style={{
                    background: '#fff',
                    color: 'var(--color-terracotta)',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                  }}>
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger */}
              <button
                id="navbar-mobile-menu-btn"
                onClick={() => setMobileOpen(!mobileOpen)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  color: scrolled ? 'var(--color-espresso)' : '#fff',
                  display: 'none',
                }}
                className="show-mobile"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Search Bar Dropdown */}
          {searchOpen && (
            <div style={{ paddingBottom: '16px', animation: 'fadeInUp 0.2s ease-out' }}>
              <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px' }}>
                <input
                  id="navbar-search-input"
                  type="text"
                  placeholder="Search for tops, jeans, shoes..."
                  value={searchValue}
                  onChange={e => setSearchValue(e.target.value)}
                  className="input-base"
                  style={{ flex: 1 }}
                  autoFocus
                />
                <button type="submit" className="btn-primary" style={{ padding: '10px 20px' }}>
                  Search
                </button>
              </form>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--color-espresso)',
            zIndex: 70,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '32px',
            animation: 'fadeIn 0.2s ease-out',
          }}
        >
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              id={`mobile-nav-${link.label.toLowerCase()}`}
              style={{
                textDecoration: 'none',
                fontFamily: 'var(--font-display)',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: '#fff',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-terracotta-light)')}
              onMouseLeave={e => (e.currentTarget.style.color = '#fff')}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
        .nav-link:hover { color: var(--color-terracotta) !important; }
        .nav-link-active::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--color-terracotta);
          border-radius: 2px;
        }
      `}</style>
    </>
  );
};

export default Navbar;
