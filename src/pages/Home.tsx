import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, RefreshCw, Shirt, Truck, ShieldCheck } from 'lucide-react';
import { getFeaturedProducts } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const featured = getFeaturedProducts();

  const categoriesList = [
    { name: 'Tops', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=300&q=80', count: '5 items' },
    { name: 'Bottoms', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=300&q=80', count: '4 items' },
    { name: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=300&q=80', count: '3 items' },
    { name: 'Outerwear', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=300&q=80', count: '2 items' },
    { name: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=300&q=80', count: '3 items' },
    { name: 'Bags', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&q=80', count: '2 items' },
  ];

  return (
    <div style={{ minHeight: '100vh', paddingTop: '70px' }} className="animate-fade-in">
      {/* Hero Section */}
      <section className="hero-gradient" style={{ color: '#fff', padding: '100px 0 120px 0', position: 'relative', overflow: 'hidden' }}>
        {/* Background blobs */}
        <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '400px', height: '400px', background: 'rgba(232, 168, 135, 0.15)', borderRadius: '50%', filter: 'blur(80px)' }} />
        <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '500px', height: '500px', background: 'rgba(196, 122, 90, 0.1)', borderRadius: '50%', filter: 'blur(100px)' }} />

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }} className="hero-grid">
          <div style={{ zIndex: 1 }} className="animate-fade-in-up">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(232, 168, 135, 0.15)', padding: '6px 14px', borderRadius: '30px', marginBottom: '24px', border: '1px solid rgba(232, 168, 135, 0.25)' }}>
              <Sparkles size={16} style={{ color: 'var(--color-terracotta-light)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--color-terracotta-light)' }}>
                PRE-LOVED & VINTAGE MEETS SUSTAINABLE
              </span>
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: '24px' }}>
              Wear Unique. <br />
              <span style={{ color: 'var(--color-terracotta-light)' }}>Thrift Sustainable.</span>
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.85)', marginBottom: '36px', maxWidth: '520px', lineHeight: 1.7 }}>
              Discover curated, high-quality ukay-ukay clothing from the best thrift brands. Every single item is handpicked, washed, steamed, and packaged with love.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/shop" className="btn-primary" style={{ fontSize: '1rem', padding: '14px 32px' }} id="hero-shop-now">
                Shop Collections <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn-secondary" style={{ color: '#fff', borderColor: '#fff', fontSize: '1rem', padding: '14px 32px' }} id="hero-our-story">
                Our Story
              </Link>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }} className="hero-img-container hidden-mobile animate-fade-in-up">
            <div style={{ position: 'relative', width: '380px', height: '480px', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.3)', border: '6px solid rgba(255,255,255,0.1)' }}>
              <img
                src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=500&q=80"
                alt="Vintage Clothes Rack"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            {/* Small floating badge */}
            <div className="glass-card" style={{ position: 'absolute', bottom: '40px', left: '-20px', padding: '16px 20px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}>
              <div style={{ background: 'var(--color-terracotta)', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center' }}>
                <RefreshCw size={20} className="animate-spin" style={{ animationDuration: '8s' }} />
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-espresso)' }}>100% Curated</p>
                <p style={{ fontSize: '0.75rem', color: '#8B7355' }}>Handpicked & steamed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values / Value Props */}
      <section style={{ background: '#fff', padding: '50px 0', borderBottom: '1px solid rgba(196,122,90,0.1)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--color-linen)', color: 'var(--color-terracotta)', padding: '12px', borderRadius: '12px' }}>
                <Shirt size={22} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '4px' }}>Washed & Steamed</h4>
                <p style={{ fontSize: '0.85rem', color: '#8B7355' }}>Fully sanitized, completely ready to wear on arrival.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--color-linen)', color: 'var(--color-terracotta)', padding: '12px', borderRadius: '12px' }}>
                <Truck size={22} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '4px' }}>PH-Wide Shipping</h4>
                <p style={{ fontSize: '0.85rem', color: '#8B7355' }}>Fast shipping across Luzon, Visayas, and Mindanao.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ background: 'var(--color-linen)', color: 'var(--color-terracotta)', padding: '12px', borderRadius: '12px' }}>
                <ShieldCheck size={22} />
              </div>
              <div>
                <h4 style={{ fontWeight: 600, color: 'var(--color-espresso)', marginBottom: '4px' }}>GCash & COD</h4>
                <p style={{ fontSize: '0.85rem', color: '#8B7355' }}>Safe & secure localized payment options.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="section-pad section-gradient">
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 className="font-display" style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '12px' }}>
              Explore Our Thrift Racks
            </h2>
            <p style={{ color: '#8B7355', fontSize: '1rem', maxWidth: '500px', margin: '0 auto' }}>
              Find your favorite fit from our sorted racks of handpicked vintage items.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px' }}>
            {categoriesList.map(cat => (
              <Link
                key={cat.name}
                to={`/shop?category=${cat.name}`}
                id={`cat-card-${cat.name.toLowerCase()}`}
                style={{ textDecoration: 'none', position: 'relative', height: '220px', borderRadius: '16px', overflow: 'hidden', display: 'block', boxShadow: '0 10px 20px rgba(44,26,14,0.06)' }}
                className="product-card-hover"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(44,26,14,0.85) 0%, rgba(44,26,14,0.2) 60%, transparent 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '20px' }}>
                  <h3 style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 700, marginBottom: '2px', fontFamily: 'var(--font-display)' }}>
                    {cat.name}
                  </h3>
                  <span style={{ color: 'var(--color-terracotta-light)', fontSize: '0.8rem', fontWeight: 500 }}>
                    {cat.count}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured/Trending Products */}
      <section className="section-pad" style={{ background: '#fff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
            <div>
              <h2 className="font-display" style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '8px' }}>
                Featured Finds
              </h2>
              <p style={{ color: '#8B7355', fontSize: '0.95rem' }}>
                One-of-a-kind treasures you don't want to miss. Once sold, it's gone!
              </p>
            </div>
            <Link to="/shop" className="btn-secondary" style={{ padding: '10px 20px', fontSize: '0.9rem' }} id="featured-view-all">
              View All Shop
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '30px' }}>
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Thrift Promo Section */}
      <section style={{ padding: '80px 0', background: 'var(--color-linen)', borderTop: '1px solid rgba(196,122,90,0.1)', borderBottom: '1px solid rgba(196,122,90,0.1)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <span style={{ fontSize: '2.5rem', marginBottom: '16px', display: 'block' }}>♻️</span>
          <h2 className="font-display" style={{ fontSize: '2.4rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '16px' }}>
            Thrifting is Sustainable Fashion
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-espresso-light)', lineHeight: 1.8, maxWidth: '750px', margin: '0 auto 32px auto' }}>
            Every thrifted outfit saves thousands of liters of water and stops clothing waste from ending up in our Philippine landfills. Dress unique, spend less, and care for our planet.
          </p>
          <Link to="/shop" className="btn-primary" style={{ padding: '14px 36px' }} id="promo-start-thrifting">
            Start Thrifting Now
          </Link>
        </div>
      </section>

      <style>{`
        .hero-grid {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-img-container {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
