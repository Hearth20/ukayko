import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, Plus, Minus, ArrowLeft, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCart();

  const shippingCost = totalPrice > 1500 ? 0 : 80; // Free shipping over 1500 pesos

  return (
    <div style={{ minHeight: '100vh', paddingTop: '90px', paddingBottom: '100px' }} className="animate-fade-in">
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <h1 className="font-display" style={{ fontSize: '2.4rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '32px' }}>
          Shopping Bag
        </h1>

        {items.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px 0',
            gap: '16px',
            background: '#fff',
            borderRadius: '20px',
            border: '1px solid rgba(196,122,90,0.12)',
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: 'var(--color-linen)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <ShoppingBag size={36} style={{ color: 'var(--color-terracotta)' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>Your bag is empty</h2>
            <p style={{ color: '#8B7355', fontSize: '0.95rem' }}>Looks like you haven't added any thrift finds yet.</p>
            <Link to="/shop" className="btn-primary" style={{ marginTop: '10px' }} id="empty-cart-shop-btn">
              Browse Thrift Rack
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '40px', alignItems: 'start' }} className="cart-grid">
            {/* Items Rack */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {items.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}`}
                  id={`full-cart-item-${idx}`}
                  style={{
                    display: 'flex',
                    gap: '20px',
                    background: '#fff',
                    borderRadius: '16px',
                    padding: '20px',
                    border: '1px solid rgba(196,122,90,0.12)',
                    alignItems: 'center',
                  }}
                  className="cart-item-row"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    style={{
                      width: '90px',
                      height: '110px',
                      objectFit: 'cover',
                      borderRadius: '10px',
                      flexShrink: 0,
                    }}
                  />

                  {/* Text details */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', marginBottom: '6px' }}>
                      <Link to={`/product/${item.product.id}`} style={{ textDecoration: 'none' }}>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-espresso)' }}>
                          {item.product.name}
                        </h3>
                      </Link>
                      <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-espresso)' }}>
                        ₱{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.85rem', color: '#8B7355', marginBottom: '16px' }}>
                      Brand: <span style={{ fontWeight: 600 }}>{item.product.brand}</span> · Size: <span style={{ fontWeight: 600 }}>{item.selectedSize}</span> · Condition: <span style={{ fontWeight: 600 }}>{item.product.condition}</span>
                    </p>

                    {/* Actions row */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      {/* Qty controls */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button
                          id={`full-cart-item-${idx}-dec`}
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                          style={{
                            width: '32px', height: '32px',
                            border: '1.5px solid #E0D5CB',
                            borderRadius: '8px',
                            background: '#fff',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ fontWeight: 600, fontSize: '0.95rem', minWidth: '24px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          id={`full-cart-item-${idx}-inc`}
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                          style={{
                            width: '32px', height: '32px',
                            border: '1.5px solid #E0D5CB',
                            borderRadius: '8px',
                            background: '#fff',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Remove item */}
                      <button
                        id={`full-cart-item-${idx}-remove`}
                        onClick={() => removeItem(item.product.id, item.selectedSize)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#C0392B',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '0.85rem',
                          fontWeight: 500,
                        }}
                      >
                        <Trash2 size={16} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--color-terracotta)', fontWeight: 600, textDecoration: 'none', marginTop: '10px' }}>
                <ArrowLeft size={16} /> Continue Thrifting
              </Link>
            </div>

            {/* Order Summary Sidebar */}
            <div className="glass-card" style={{ padding: '28px', borderRadius: '20px', position: 'sticky', top: '90px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '24px' }}>
                Order Summary
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px', borderBottom: '1px solid rgba(196,122,90,0.15)', paddingBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#8B7355' }}>Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
                  <span style={{ fontWeight: 600, color: 'var(--color-espresso)' }}>₱{totalPrice.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#8B7355' }}>Estimated Shipping</span>
                  <span>{shippingCost === 0 ? <span style={{ color: 'var(--color-sage)', fontWeight: 600 }}>FREE</span> : `₱${shippingCost}`}</span>
                </div>
                {shippingCost > 0 && (
                  <p style={{ fontSize: '0.78rem', color: 'var(--color-terracotta)', background: 'rgba(196,122,90,0.08)', padding: '8px 12px', borderRadius: '6px' }}>
                    💡 Add <b>₱{(1500 - totalPrice).toLocaleString()}</b> more to get <b>FREE SHIPPING</b>!
                  </p>
                )}
              </div>

              {/* Total */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '28px' }}>
                <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-espresso)' }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: '1.6rem', color: 'var(--color-terracotta)' }}>
                  ₱{(totalPrice + shippingCost).toLocaleString()}
                </span>
              </div>

              {/* Checkout CTA */}
              <Link
                to="/checkout"
                className="btn-primary"
                id="cart-page-checkout-btn"
                style={{ width: '100%', padding: '16px', fontSize: '1rem', justifyContent: 'center' }}
              >
                Proceed to Checkout <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .cart-grid {
          grid-template-columns: 1.8fr 1fr;
        }
        @media (max-width: 768px) {
          .cart-grid {
            grid-template-columns: 1fr !important;
          }
          .cart-item-row {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 16px !important;
          }
          .cart-item-row img {
            width: 100% !important;
            height: 180px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Cart;
