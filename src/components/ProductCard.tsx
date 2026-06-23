import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star } from 'lucide-react';
import type { Product, ProductSize } from '../types';
import { useCart } from '../context/CartContext';


interface ProductCardProps {
  product: Product;
}

const conditionBadge = (cond: string) => {
  if (cond === 'Brandnew') return { label: 'Brand New', cls: 'badge-brandnew' };
  if (cond === 'Ukay Good') return { label: 'Good', cls: 'badge-good' };
  return { label: 'Fair', cls: 'badge-fair' };
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem, openCart } = useCart();
  const [hovered, setHovered] = useState(false);
  const [quickAdded, setQuickAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const badge = conditionBadge(product.condition);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const defaultSize: ProductSize = product.sizes[0];
    addItem(product, defaultSize);
    setQuickAdded(true);
    openCart();
    setTimeout(() => setQuickAdded(false), 1500);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="product-card-hover"
      style={{
        background: '#fff',
        borderRadius: 'var(--radius-card)',
        overflow: 'hidden',
        border: '1px solid rgba(196,122,90,0.1)',
        position: 'relative',
        cursor: 'pointer',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', display: 'block', position: 'relative' }}>
        <div style={{ position: 'relative', paddingTop: '125%', overflow: 'hidden', background: 'var(--color-linen)' }}>
          <img
            src={imgError ? `https://picsum.photos/seed/${product.id}/400/500` : product.images[0]}
            alt={product.name}
            onError={() => setImgError(true)}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.45s ease',
              transform: hovered ? 'scale(1.07)' : 'scale(1)',
            }}
          />
          {/* Badges */}
          <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {product.isNew && <span className="badge badge-new">New</span>}
            <span className={`badge ${badge.cls}`}>{badge.label}</span>
          </div>
          {/* Discount */}
          {discount && discount > 0 && (
            <div style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: '#C0392B',
              color: '#fff',
              borderRadius: '6px',
              padding: '3px 8px',
              fontSize: '0.72rem',
              fontWeight: 700,
            }}>
              -{discount}%
            </div>
          )}
          {/* Hover overlay actions */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '12px',
            display: 'flex',
            gap: '8px',
            transform: hovered ? 'translateY(0)' : 'translateY(100%)',
            transition: 'transform 0.3s ease',
          }}>
            <button
              id={`quick-add-${product.id}`}
              onClick={handleQuickAdd}
              style={{
                flex: 1,
                padding: '10px',
                background: quickAdded ? 'var(--color-sage)' : 'var(--color-espresso)',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                transition: 'background 0.2s',
              }}
            >
              <ShoppingBag size={14} />
              {quickAdded ? 'Added!' : 'Quick Add'}
            </button>
            <button
              id={`wishlist-${product.id}`}
              style={{
                padding: '10px',
                background: 'rgba(255,255,255,0.9)',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                color: 'var(--color-espresso)',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Heart size={16} />
            </button>
          </div>
        </div>
      </Link>

      {/* Info */}
      <div style={{ padding: '14px 16px' }}>
        <p style={{ fontSize: '0.72rem', color: 'var(--color-terracotta)', fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {product.brand}
        </p>
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{
            fontSize: '0.92rem',
            fontWeight: 600,
            color: 'var(--color-espresso)',
            marginBottom: '8px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {product.name}
          </h3>
        </Link>

        {/* Sizes */}
        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '10px' }}>
          {product.sizes.slice(0, 4).map(size => (
            <span key={size} style={{
              fontSize: '0.68rem',
              padding: '2px 7px',
              border: '1px solid #E0D5CB',
              borderRadius: '4px',
              color: '#8B7355',
            }}>
              {size}
            </span>
          ))}
          {product.sizes.length > 4 && (
            <span style={{ fontSize: '0.68rem', color: '#8B7355' }}>+{product.sizes.length - 4}</span>
          )}
        </div>

        {/* Price row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-terracotta)' }}>
              ₱{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: '0.78rem', color: '#B0A090', textDecoration: 'line-through' }}>
                ₱{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          {/* Sold count */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#B0A090', fontSize: '0.72rem' }}>
            <Star size={11} fill="#D4A843" stroke="none" />
            <span>{product.soldCount} sold</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
