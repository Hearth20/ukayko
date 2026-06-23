import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '90px' }} className="animate-fade-in">
      {/* Intro Banner */}
      <section style={{ background: 'var(--color-linen)', borderBottom: '1px solid rgba(196,122,90,0.15)', padding: '60px 0' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <h1 className="font-display" style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '16px' }}>
            Our Thrift Story
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#8B7355', lineHeight: 1.7, maxWidth: '650px', margin: '0 auto' }}>
            Bringing curated, washed, and sanitised vintage thrift garments straight from the racks of Manila to fashion enthusiasts across the Philippines.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }} className="about-grid">
          <div>
            <h2 className="font-display" style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '20px' }}>
              Why Ukay-Ukay?
            </h2>
            <p style={{ fontSize: '0.98rem', color: 'var(--color-espresso-light)', lineHeight: 1.8, marginBottom: '16px' }}>
              In the Philippines, <i>ukay-ukay</i> is more than just buying cheap clothes; it is a treasure hunt. It is the thrill of digging through mounts of hangers to find that one golden vintage piece that perfectly expresses who you are.
            </p>
            <p style={{ fontSize: '0.98rem', color: 'var(--color-espresso-light)', lineHeight: 1.8, marginBottom: '24px' }}>
              But standard ukay hunts can take hours, dusty warehouses, and trial sizing. We created <b>UkayKo</b> to give you the premium experience: handpicked curated clothes, washed thoroughly, professionally steamed, sized accurately, and delivered straight to your door.
            </p>
            <Link to="/shop" className="btn-primary" id="about-shop-btn">
              Explore Our Curated Racks
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=300&q=80"
              alt="Vintage clothes rack"
              style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '16px' }}
            />
            <img
              src="https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=300&q=80"
              alt="Vintage folded shirts"
              style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '16px', marginTop: '24px' }}
              className="hidden-mobile"
            />
          </div>
        </div>
      </section>

      {/* Washing & Steaming Sanitisation Process */}
      <section style={{ padding: '80px 0', background: 'var(--color-linen)', borderTop: '1px solid rgba(196,122,90,0.1)', borderBottom: '1px solid rgba(196,122,90,0.1)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px' }}>
          <h2 className="font-display" style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '40px', textAlign: 'center' }}>
            The Sanitisation Protocol
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
            {/* Step 1 */}
            <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span style={{ fontSize: '1.8rem' }}>🧼</span>
              <h3 style={{ fontWeight: 700, color: 'var(--color-espresso)' }}>1. Deep Sanitizing Wash</h3>
              <p style={{ fontSize: '0.88rem', color: '#8B7355', lineHeight: 1.6 }}>
                Every single item undergoes a rigorous deep cleaning process using anti-bacterial agents, removing storage dust, and restoring the fabric.
              </p>
            </div>

            {/* Step 2 */}
            <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span style={{ fontSize: '1.8rem' }}>💨</span>
              <h3 style={{ fontWeight: 700, color: 'var(--color-espresso)' }}>2. Professional Steaming</h3>
              <p style={{ fontSize: '0.88rem', color: '#8B7355', lineHeight: 1.6 }}>
                We steam every garment at temperatures over 100°C to ensure they are completely sanitized, crisp, wrinkle-free, and smelling fresh.
              </p>
            </div>

            {/* Step 3 */}
            <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span style={{ fontSize: '1.8rem' }}>🏷️</span>
              <h3 style={{ fontWeight: 700, color: 'var(--color-espresso)' }}>3. Size & Quality Check</h3>
              <p style={{ fontSize: '0.88rem', color: '#8B7355', lineHeight: 1.6 }}>
                Our team measures garments flat and inspects buttons, hems, and stitching. Any minor flaw is noted transparently on our shop details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable Section */}
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', background: 'var(--color-linen)', color: 'var(--color-terracotta)', width: '60px', height: '60px', borderRadius: '50%', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
            <Heart size={28} />
          </div>
          <h2 className="font-display" style={{ fontSize: '2.2rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '16px' }}>
            Thrift For The Planet
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-espresso-light)', lineHeight: 1.8, marginBottom: '32px' }}>
            By choosing pre-loved pieces, you are cutting down water usage, avoiding textile chemical runoff, and helping stop fast fashion items from getting dumped in local landfill sites. Sustainable fashion doesn't have to cost a fortune.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' }}>
            <div>
              <p style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-terracotta)', marginBottom: '4px' }}>₱0</p>
              <p style={{ fontSize: '0.82rem', color: '#8B7355', fontWeight: 500 }}>Tax on Environment</p>
            </div>
            <div>
              <p style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-terracotta)', marginBottom: '4px' }}>2,700L</p>
              <p style={{ fontSize: '0.82rem', color: '#8B7355', fontWeight: 500 }}>Water Saved per Tee</p>
            </div>
            <div>
              <p style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-terracotta)', marginBottom: '4px' }}>100%</p>
              <p style={{ fontSize: '0.82rem', color: '#8B7355', fontWeight: 500 }}>Philippine Owned</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .about-grid {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
