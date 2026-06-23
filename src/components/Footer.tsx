import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer style={{ background: 'var(--color-espresso)', color: 'rgba(255,255,255,0.7)', padding: '60px 0 20px 0', borderTop: '1px solid rgba(196,122,90,0.15)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
          {/* Brand Info */}
          <div>
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', lineHeight: 1.1, marginBottom: '16px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.8rem', color: '#fff', letterSpacing: '-0.02em' }}>
                Ukay<span style={{ color: 'var(--color-terracotta-light)' }}>Ko</span>
              </span>
              <span style={{ fontSize: '0.65rem', fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-terracotta-light)' }}>
                Premium Thrift PH
              </span>
            </Link>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
              Curated second-hand fashion, bringing sustainable & vintage styles straight from our racks to your closet. Hand-picked, thoroughly washed, and ready to wear.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="#" aria-label="Facebook" style={{ color: '#fff', background: 'var(--color-espresso-light)', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" aria-label="Instagram" style={{ color: '#fff', background: 'var(--color-espresso-light)', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>


          {/* Quick Links */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1.15rem', fontWeight: 600, marginBottom: '20px' }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
              <li>
                <Link to="/shop" style={{ color: 'inherit', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = 'inherit'}>
                  Shop Collections
                </Link>
              </li>
              <li>
                <Link to="/about" style={{ color: 'inherit', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = 'inherit'}>
                  Our Thrift Story
                </Link>
              </li>
              <li>
                <Link to="/shop?condition=Brandnew" style={{ color: 'inherit', textDecoration: 'none' }} onMouseEnter={e => e.currentTarget.style.color = '#fff'} onMouseLeave={e => e.currentTarget.style.color = 'inherit'}>
                  Brand New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1.15rem', fontWeight: 600, marginBottom: '20px' }}>Customer Service</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
              <li>Shipping & Delivery (PH Wide)</li>
              <li>Returns & Exchanges</li>
              <li>Thrift Care & Sizing Guide</li>
              <li>FAQ</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1.15rem', fontWeight: 600, marginBottom: '20px' }}>Get in Touch</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.9rem' }}>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <MapPin size={18} style={{ color: 'var(--color-terracotta-light)', flexShrink: 0 }} />
                <span>Manila, Philippines</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Phone size={18} style={{ color: 'var(--color-terracotta-light)', flexShrink: 0 }} />
                <span>+63 917 123 4567</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Mail size={18} style={{ color: 'var(--color-terracotta-light)', flexShrink: 0 }} />
                <span>hello@ukayko.ph</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)', margin: '30px 0' }} />

        {/* Bottom */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', fontSize: '0.85rem' }}>
          <p>© {new Date().getFullYear()} UkayKo PH. All Rights Reserved.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Made with <Heart size={14} style={{ color: 'var(--color-terracotta)', fill: 'var(--color-terracotta)' }} /> in the Philippines
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
