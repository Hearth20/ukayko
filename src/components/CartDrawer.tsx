import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalItems, totalPrice } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="cart-overlay" onClick={closeCart} />

      {/* Drawer */}
      <div className="cart-drawer" id="cart-drawer">
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid rgba(196,122,90,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={22} style={{ color: 'var(--color-terracotta)' }} />
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.3rem',
              fontWeight: 700,
              color: 'var(--color-espresso)',
            }}>
              My Bag
              {totalItems > 0 && (
                <span style={{
                  marginLeft: '8px',
                  fontSize: '0.85rem',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  color: 'var(--color-terracotta)',
                }}>
                  ({totalItems} item{totalItems !== 1 ? 's' : ''})
                </span>
              )}
            </h2>
          </div>
          <button
            id="cart-close-btn"
            onClick={closeCart}
            style={{
              background: 'var(--color-linen)',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px',
              color: 'var(--color-espresso)',
              display: 'flex',
              alignItems: 'center',
              transition: 'background 0.2s',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
          {items.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              gap: '16px',
              paddingTop: '60px',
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
                <ShoppingBag size={32} style={{ color: 'var(--color-terracotta-light)' }} />
              </div>
              <p style={{ color: 'var(--color-espresso-light)', fontWeight: 500, fontSize: '1rem' }}>
                Your bag is empty
              </p>
              <p style={{ color: '#8B7355', fontSize: '0.85rem', textAlign: 'center' }}>
                Discover amazing ukay-ukay finds!
              </p>
              <Link to="/shop" className="btn-primary" onClick={closeCart} id="cart-shop-link">
                Browse Shop
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {items.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}`}
                  id={`cart-item-${idx}`}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    background: '#fff',
                    borderRadius: '12px',
                    padding: '12px',
                    border: '1px solid rgba(196,122,90,0.1)',
                    animation: 'fadeInUp 0.3s ease-out',
                  }}
                >
                  {/* Image */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    style={{
                      width: '72px',
                      height: '88px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      flexShrink: 0,
                    }}
                  />

                  {/* Details */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      color: 'var(--color-espresso)',
                      marginBottom: '2px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}>
                      {item.product.name}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: '#8B7355', marginBottom: '8px' }}>
                      Size: {item.selectedSize} · {item.product.brand}
                    </p>
                    <p style={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: 'var(--color-terracotta)',
                    }}>
                      ₱{(item.product.price * item.quantity).toLocaleString()}
                    </p>

                    {/* Qty Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                      <button
                        id={`cart-item-${idx}-dec`}
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                        style={{
                          width: '28px', height: '28px',
                          border: '1.5px solid rgba(196,122,90,0.3)',
                          borderRadius: '6px',
                          background: 'transparent',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--color-espresso)',
                        }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ fontWeight: 600, fontSize: '0.9rem', minWidth: '20px', textAlign: 'center' }}>
                        {item.quantity}
                      </span>
                      <button
                        id={`cart-item-${idx}-inc`}
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                        style={{
                          width: '28px', height: '28px',
                          border: '1.5px solid rgba(196,122,90,0.3)',
                          borderRadius: '6px',
                          background: 'transparent',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--color-espresso)',
                        }}
                      >
                        <Plus size={12} />
                      </button>

                      {/* Remove */}
                      <button
                        id={`cart-item-${idx}-remove`}
                        onClick={() => removeItem(item.product.id, item.selectedSize)}
                        style={{
                          marginLeft: 'auto',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#C0392B',
                          display: 'flex',
                          alignItems: 'center',
                          opacity: 0.7,
                          transition: 'opacity 0.2s',
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with total */}
        {items.length > 0 && (
          <div style={{
            padding: '20px 24px',
            borderTop: '1px solid rgba(196,122,90,0.15)',
            background: 'var(--color-linen)',
          }}>
            {/* Subtotal */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ color: '#8B7355', fontSize: '0.9rem' }}>Subtotal</span>
              <span style={{ fontWeight: 700, color: 'var(--color-espresso)' }}>
                ₱{totalPrice.toLocaleString()}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ color: '#8B7355', fontSize: '0.85rem' }}>Shipping</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-sage)' }}>Calculated at checkout</span>
            </div>

            <Link
              to="/checkout"
              className="btn-primary"
              id="cart-checkout-btn"
              onClick={closeCart}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Checkout <ArrowRight size={16} />
            </Link>
            <Link
              to="/cart"
              id="cart-view-btn"
              onClick={closeCart}
              style={{
                display: 'block',
                textAlign: 'center',
                marginTop: '10px',
                color: 'var(--color-terracotta)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 500,
              }}
            >
              View full cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
