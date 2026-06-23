import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Heart, Shield, RefreshCw, Truck, Star } from 'lucide-react';
import { getProductById, products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import type { Product, ProductSize } from '../types';

const conditionLabel = (cond: string) => {
  if (cond === 'Brandnew') return { label: 'Brand New (Unused)', desc: 'Item is unused, in pristine condition, potentially with tag.' };
  if (cond === 'Ukay Good') return { label: 'Ukay Premium (Good)', desc: 'Pre-loved with minor signs of wash/wear. No holes, tears, or stains.' };
  return { label: 'Ukay Thrift (Fair)', desc: 'Vintage vintage item with natural wear, fading, or minor flaws described below.' };
};

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, openCart } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [activeImage, setActiveImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<ProductSize | ''>('');
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);

  // Load product detail & scroll to top on mount/id change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (id) {
      const prod = getProductById(id);
      setProduct(prod);
      if (prod) {
        setActiveImage(prod.images[0]);
        // Auto-select size if there's only one size (e.g. Free Size)
        if (prod.sizes.length === 1) {
          setSelectedSize(prod.sizes[0]);
        } else {
          setSelectedSize('');
        }
        setSizeError(false);
      }
    }
  }, [id]);

  if (!product) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
        <span style={{ fontSize: '3rem' }}>🛍️</span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700 }}>Find Not Found</h2>
        <p style={{ color: '#8B7355' }}>The ukay item you are looking for might have been sold out.</p>
        <Link to="/shop" className="btn-primary">Browse All Shop</Link>
      </div>
    );
  }

  // Related products (same category, excluding current product, limit to 4)
  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem(product, selectedSize);
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 2000);
  };

  const cond = conditionLabel(product.condition);

  return (
    <div style={{ minHeight: '100vh', paddingTop: '90px', paddingBottom: '100px' }} className="animate-fade-in">
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        {/* Back navigation */}
        <button
          id="detail-back-btn"
          onClick={() => navigate(-1)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--color-terracotta)',
            fontWeight: 600,
            fontSize: '0.92rem',
            marginBottom: '24px',
            padding: '4px 0',
          }}
        >
          <ArrowLeft size={16} /> Back to Rack
        </button>

        {/* Product Details Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '48px', alignItems: 'start', marginBottom: '80px' }} className="detail-grid">
          {/* Left Column - Gallery */}
          <div>
            {/* Active Display */}
            <div style={{
              width: '100%',
              paddingTop: '125%',
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              background: 'var(--color-linen)',
              border: '1px solid rgba(196,122,90,0.15)',
              marginBottom: '16px',
            }}>
              <img
                src={activeImage}
                alt={product.name}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            {/* Thumbnail Racks */}
            {product.images.length > 1 && (
              <div style={{ display: 'flex', gap: '12px' }}>
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    id={`thumb-${idx}`}
                    onClick={() => setActiveImage(img)}
                    style={{
                      width: '76px',
                      height: '96px',
                      padding: 0,
                      border: '2px solid',
                      borderColor: activeImage === img ? 'var(--color-terracotta)' : 'transparent',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      background: 'var(--color-linen)',
                      transition: 'border-color 0.2s',
                    }}
                  >
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Info */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-terracotta)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
              {product.brand}
            </span>
            <h1 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '12px', lineHeight: 1.2 }}>
              {product.name}
            </h1>

            {/* Rating/Sold info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#D4A843' }}>
                <Star size={16} fill="currentColor" stroke="none" />
                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-espresso)' }}>4.9</span>
                <span style={{ color: '#B0A090', fontSize: '0.85rem' }}>({product.soldCount + 8} reviews)</span>
              </div>
              <div style={{ width: '1px', height: '14px', background: '#E0D5CB' }} />
              <span style={{ fontSize: '0.85rem', color: '#8B7355', fontWeight: 500 }}>
                {product.soldCount} items sold
              </span>
            </div>

            {/* Price section */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '28px' }}>
              <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--color-terracotta)' }}>
                ₱{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <>
                  <span style={{ fontSize: '1.1rem', color: '#B0A090', textDecoration: 'line-through' }}>
                    ₱{product.originalPrice.toLocaleString()}
                  </span>
                  <span style={{
                    background: '#C0392B',
                    color: '#fff',
                    borderRadius: '6px',
                    padding: '4px 8px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                  }}>
                    SAVE {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            {/* Condition description card */}
            <div className="glass-card" style={{ padding: '16px', borderRadius: '12px', marginBottom: '28px' }}>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-espresso)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: product.condition === 'Brandnew' ? 'var(--color-sage)' : product.condition === 'Ukay Good' ? 'var(--color-gold)' : '#B0B0B0',
                }} />
                Condition: {cond.label}
              </p>
              <p style={{ fontSize: '0.82rem', color: '#8B7355', lineHeight: 1.5 }}>
                {cond.desc}
              </p>
            </div>

            {/* Description */}
            <div style={{ marginBottom: '28px' }}>
              <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--color-espresso)', marginBottom: '8px' }}>Description</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--color-espresso-light)', lineHeight: 1.6 }}>
                {product.description}
              </p>
            </div>

            {/* Size Picker */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--color-espresso)' }}>
                  Select Size
                </h3>
                <span style={{ fontSize: '0.82rem', color: 'var(--color-terracotta)', fontWeight: 500 }}>Sizing Guide</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {product.sizes.map(size => (
                  <button
                    key={size}
                    id={`detail-size-${size.toLowerCase().replace(' ', '-')}`}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    style={{
                      minWidth: '50px',
                      height: '42px',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: '2.5px solid',
                      borderColor: selectedSize === size ? 'var(--color-terracotta)' : '#E0D5CB',
                      background: selectedSize === size ? 'var(--color-terracotta)' : '#fff',
                      color: selectedSize === size ? '#fff' : 'var(--color-espresso)',
                      transition: 'all 0.2s',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p id="size-error-msg" style={{ color: '#C0392B', fontSize: '0.82rem', marginTop: '8px', fontWeight: 500 }}>
                  ⚠️ Please select a size before adding to bag.
                </p>
              )}
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '40px' }}>
              <button
                id="detail-add-cart-btn"
                onClick={handleAddToCart}
                className="btn-primary"
                style={{ flex: 1, padding: '16px', fontSize: '1rem', gap: '10px' }}
              >
                <ShoppingBag size={20} />
                {added ? 'Added to Bag!' : 'Add to Bag'}
              </button>
              <button
                id="detail-fav-btn"
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: 'var(--radius-btn)',
                  border: '2px solid var(--color-terracotta)',
                  background: 'transparent',
                  color: 'var(--color-terracotta)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
              >
                <Heart size={22} />
              </button>
            </div>

            {/* Mini Trust Badges */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              paddingTop: '24px',
              borderTop: '1px solid rgba(196,122,90,0.15)',
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '6px' }}>
                <RefreshCw size={18} style={{ color: 'var(--color-terracotta)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-espresso)' }}>Sanitized</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '6px' }}>
                <Shield size={18} style={{ color: 'var(--color-terracotta)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-espresso)' }}>Quality Checked</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '6px' }}>
                <Truck size={18} style={{ color: 'var(--color-terracotta)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-espresso)' }}>Fast Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Rack */}
        {related.length > 0 && (
          <section style={{ borderTop: '1px solid rgba(196,122,90,0.15)', paddingTop: '60px' }}>
            <h2 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '32px' }}>
              You Might Also Like
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '30px' }}>
              {related.map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </section>
        )}
      </div>

      <style>{`
        .detail-grid {
          grid-template-columns: 1.1fr 1fr;
        }
        @media (max-width: 768px) {
          .detail-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;
