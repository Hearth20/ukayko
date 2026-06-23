import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CreditCard, ChevronRight, CheckCircle2, QrCode } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { CheckoutForm } from '../types';

const Checkout: React.FC = () => {
  const { items, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState<CheckoutForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    barangay: '',
    city: '',
    province: '',
    zipCode: '',
    paymentMethod: 'gcash',
    notes: '',
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState('');

  const shippingCost = totalPrice > 1500 ? 0 : 80;
  const grandTotal = totalPrice + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof CheckoutForm]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Partial<Record<keyof CheckoutForm, string>> = {};
    if (!form.firstName.trim()) errors.firstName = 'First name is required';
    if (!form.lastName.trim()) errors.lastName = 'Last name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Valid email is required';
    if (!form.phone.trim() || form.phone.length < 10) errors.phone = 'Valid phone is required (e.g. 09171234567)';
    if (!form.address.trim()) errors.address = 'Street address is required';
    if (!form.barangay.trim()) errors.barangay = 'Barangay is required';
    if (!form.city.trim()) errors.city = 'City/Municipality is required';
    if (!form.province.trim()) errors.province = 'Province is required';
    if (!form.zipCode.trim()) errors.zipCode = 'Zip code is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Simulate order placement
    const mockOrderId = `UKAY-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(mockOrderId);
    setSubmitted(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <div style={{ minHeight: '100vh', paddingTop: '100px', paddingBottom: '100px', display: 'flex', alignItems: 'center' }} className="animate-fade-in">
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', background: 'var(--color-linen)', color: 'var(--color-sage)', width: '72px', height: '72px', borderRadius: '50%', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
            <CheckCircle2 size={40} style={{ color: 'var(--color-sage)' }} />
          </div>
          <h1 className="font-display" style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '16px' }}>
            Salamat!
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-espresso-light)', marginBottom: '32px' }}>
            Your order has been successfully placed. We've sent a summary to <b>{form.email}</b>.
          </p>

          {/* Success summary card */}
          <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', textAlign: 'left', marginBottom: '32px' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '16px', color: 'var(--color-espresso)', borderBottom: '1px solid rgba(196,122,90,0.15)', paddingBottom: '10px' }}>
              Order Details
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.92rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#8B7355' }}>Order ID:</span>
                <span style={{ fontWeight: 700, color: 'var(--color-espresso)' }}>{orderId}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#8B7355' }}>Delivery to:</span>
                <span style={{ fontWeight: 600 }}>{form.firstName} {form.lastName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#8B7355' }}>Address:</span>
                <span style={{ fontWeight: 500, textAlign: 'right', maxWidth: '280px' }}>
                  {form.address}, Brgy. {form.barangay}, {form.city}, {form.province}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#8B7355' }}>Amount Paid:</span>
                <span style={{ fontWeight: 700, color: 'var(--color-terracotta)' }}>₱{grandTotal.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#8B7355' }}>Payment Mode:</span>
                <span style={{ fontWeight: 600, textTransform: 'uppercase' }}>{form.paymentMethod}</span>
              </div>
            </div>
          </div>

          {/* Payment instructions (GCash specific) */}
          {form.paymentMethod === 'gcash' && (
            <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', background: 'rgba(196,122,90,0.05)', marginBottom: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <QrCode size={48} style={{ color: 'var(--color-terracotta)', marginBottom: '12px' }} />
              <h4 style={{ fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '8px' }}>GCash Payment Instructions</h4>
              <p style={{ fontSize: '0.85rem', color: '#8B7355', lineHeight: 1.5, textAlign: 'center', maxWidth: '400px' }}>
                Please scan the GCash merchant QR code or send <b>₱{grandTotal.toLocaleString()}</b> to <b>0917-123-4567</b>. Put your Order ID <b>{orderId}</b> as the transaction reference. Send proof of payment to our Instagram or email hello@ukayko.ph.
              </p>
            </div>
          )}

          {/* Return button */}
          <Link to="/shop" className="btn-primary" style={{ padding: '12px 32px' }} id="success-return-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', paddingTop: '90px', paddingBottom: '100px' }} className="animate-fade-in">
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        {/* Navigation Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#8B7355', marginBottom: '32px' }}>
          <Link to="/cart" style={{ color: 'inherit', textDecoration: 'none' }}>Bag</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--color-terracotta)', fontWeight: 600 }}>Checkout</span>
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <p style={{ color: '#8B7355', marginBottom: '16px' }}>Your cart is empty. Please add items to checkout.</p>
            <Link to="/shop" className="btn-primary">Browse Shop</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '40px', alignItems: 'start' }} className="checkout-grid">
            {/* Left - Information details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              {/* Billing Info */}
              <div style={{ background: '#fff', padding: '32px', borderRadius: '20px', border: '1px solid rgba(196,122,90,0.12)' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '24px' }}>
                  Delivery Details
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }} className="form-row-2">
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#8B7355', marginBottom: '6px' }}>First Name</label>
                    <input
                      id="checkout-firstName"
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleInputChange}
                      className="input-base"
                    />
                    {formErrors.firstName && <span style={{ color: '#C0392B', fontSize: '0.78rem' }}>{formErrors.firstName}</span>}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#8B7355', marginBottom: '6px' }}>Last Name</label>
                    <input
                      id="checkout-lastName"
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleInputChange}
                      className="input-base"
                    />
                    {formErrors.lastName && <span style={{ color: '#C0392B', fontSize: '0.78rem' }}>{formErrors.lastName}</span>}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }} className="form-row-2">
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#8B7355', marginBottom: '6px' }}>Email Address</label>
                    <input
                      id="checkout-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      className="input-base"
                    />
                    {formErrors.email && <span style={{ color: '#C0392B', fontSize: '0.78rem' }}>{formErrors.email}</span>}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#8B7355', marginBottom: '6px' }}>Phone Number</label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      name="phone"
                      placeholder="e.g. 09171234567"
                      value={form.phone}
                      onChange={handleInputChange}
                      className="input-base"
                    />
                    {formErrors.phone && <span style={{ color: '#C0392B', fontSize: '0.78rem' }}>{formErrors.phone}</span>}
                  </div>
                </div>

                {/* Shipping Addresses */}
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#8B7355', marginBottom: '6px' }}>Street Address / House No.</label>
                  <input
                    id="checkout-address"
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleInputChange}
                    className="input-base"
                  />
                  {formErrors.address && <span style={{ color: '#C0392B', fontSize: '0.78rem' }}>{formErrors.address}</span>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }} className="form-row-2">
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#8B7355', marginBottom: '6px' }}>Barangay</label>
                    <input
                      id="checkout-barangay"
                      type="text"
                      name="barangay"
                      value={form.barangay}
                      onChange={handleInputChange}
                      className="input-base"
                    />
                    {formErrors.barangay && <span style={{ color: '#C0392B', fontSize: '0.78rem' }}>{formErrors.barangay}</span>}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#8B7355', marginBottom: '6px' }}>City / Municipality</label>
                    <input
                      id="checkout-city"
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleInputChange}
                      className="input-base"
                    />
                    {formErrors.city && <span style={{ color: '#C0392B', fontSize: '0.78rem' }}>{formErrors.city}</span>}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }} className="form-row-2">
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#8B7355', marginBottom: '6px' }}>Province</label>
                    <input
                      id="checkout-province"
                      type="text"
                      name="province"
                      value={form.province}
                      onChange={handleInputChange}
                      className="input-base"
                    />
                    {formErrors.province && <span style={{ color: '#C0392B', fontSize: '0.78rem' }}>{formErrors.province}</span>}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#8B7355', marginBottom: '6px' }}>Zip Code</label>
                    <input
                      id="checkout-zipCode"
                      type="text"
                      name="zipCode"
                      value={form.zipCode}
                      onChange={handleInputChange}
                      className="input-base"
                    />
                    {formErrors.zipCode && <span style={{ color: '#C0392B', fontSize: '0.78rem' }}>{formErrors.zipCode}</span>}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#8B7355', marginBottom: '6px' }}>Order Notes (Optional)</label>
                  <textarea
                    id="checkout-notes"
                    name="notes"
                    value={form.notes}
                    onChange={handleInputChange}
                    className="input-base"
                    rows={3}
                    style={{ resize: 'vertical' }}
                  />
                </div>
              </div>

              {/* Payment Methods Options */}
              <div style={{ background: '#fff', padding: '32px', borderRadius: '20px', border: '1px solid rgba(196,122,90,0.12)' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '24px' }}>
                  Payment Method
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 20px',
                    borderRadius: '12px',
                    border: '2px solid',
                    borderColor: form.paymentMethod === 'gcash' ? 'var(--color-terracotta)' : '#E0D5CB',
                    background: form.paymentMethod === 'gcash' ? 'rgba(196, 122, 90, 0.04)' : '#fff',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="gcash"
                        checked={form.paymentMethod === 'gcash'}
                        onChange={handleInputChange}
                        style={{ accentColor: 'var(--color-terracotta)' }}
                      />
                      <div>
                        <p style={{ fontWeight: 600, color: 'var(--color-espresso)' }}>GCash / E-Wallet</p>
                        <p style={{ fontSize: '0.78rem', color: '#8B7355' }}>Instant transfer via GCash QR code</p>
                      </div>
                    </div>
                    <span style={{ fontSize: '1.2rem' }}>🔵</span>
                  </label>

                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 20px',
                    borderRadius: '12px',
                    border: '2px solid',
                    borderColor: form.paymentMethod === 'cod' ? 'var(--color-terracotta)' : '#E0D5CB',
                    background: form.paymentMethod === 'cod' ? 'rgba(196, 122, 90, 0.04)' : '#fff',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={form.paymentMethod === 'cod'}
                        onChange={handleInputChange}
                        style={{ accentColor: 'var(--color-terracotta)' }}
                      />
                      <div>
                        <p style={{ fontWeight: 600, color: 'var(--color-espresso)' }}>Cash On Delivery (COD)</p>
                        <p style={{ fontSize: '0.78rem', color: '#8B7355' }}>Pay when the courier delivers to your door</p>
                      </div>
                    </div>
                    <span style={{ fontSize: '1.2rem' }}>💵</span>
                  </label>

                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px 20px',
                    borderRadius: '12px',
                    border: '2px solid',
                    borderColor: form.paymentMethod === 'maya' ? 'var(--color-terracotta)' : '#E0D5CB',
                    background: form.paymentMethod === 'maya' ? 'rgba(196, 122, 90, 0.04)' : '#fff',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="maya"
                        checked={form.paymentMethod === 'maya'}
                        onChange={handleInputChange}
                        style={{ accentColor: 'var(--color-terracotta)' }}
                      />
                      <div>
                        <p style={{ fontWeight: 600, color: 'var(--color-espresso)' }}>Maya</p>
                        <p style={{ fontSize: '0.78rem', color: '#8B7355' }}>Pay via Maya wallet transfer</p>
                      </div>
                    </div>
                    <span style={{ fontSize: '1.2rem' }}>🟢</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Right - Order items summary list */}
            <div className="glass-card" style={{ padding: '28px', borderRadius: '20px', position: 'sticky', top: '90px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-espresso)', marginBottom: '20px' }}>
                Summary
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px', borderBottom: '1px solid rgba(196,122,90,0.15)', paddingBottom: '20px', maxHeight: '200px', overflowY: 'auto' }}>
                {items.map(item => (
                  <div key={`${item.product.id}-${item.selectedSize}`} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <img src={item.product.images[0]} alt="" style={{ width: '48px', height: '60px', objectFit: 'cover', borderRadius: '6px' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--color-espresso)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.product.name}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: '#8B7355' }}>Qty: {item.quantity} · Size: {item.selectedSize}</p>
                    </div>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>₱{(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              {/* pricing */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px', borderBottom: '1px solid rgba(196,122,90,0.15)', paddingBottom: '20px', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#8B7355' }}>Subtotal</span>
                  <span style={{ fontWeight: 600 }}>₱{totalPrice.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#8B7355' }}>Shipping Fee</span>
                  <span>{shippingCost === 0 ? <span style={{ color: 'var(--color-sage)', fontWeight: 600 }}>FREE</span> : `₱${shippingCost}`}</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '24px' }}>
                <span style={{ fontWeight: 700, color: 'var(--color-espresso)' }}>Order Total</span>
                <span style={{ fontWeight: 800, fontSize: '1.45rem', color: 'var(--color-terracotta)' }}>
                  ₱{grandTotal.toLocaleString()}
                </span>
              </div>

              <button
                id="checkout-submit-btn"
                type="submit"
                className="btn-primary"
                style={{ width: '100%', padding: '14px', fontSize: '0.98rem', gap: '10px' }}
              >
                <ShieldCheck size={18} /> Place Order Securely
              </button>

              <p style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#8B7355', marginTop: '14px', justifyContent: 'center' }}>
                <CreditCard size={12} /> Secure Checkout processed in Manila.
              </p>
            </div>
          </form>
        )}
      </div>

      <style>{`
        .checkout-grid {
          grid-template-columns: 1.5fr 1fr;
        }
        @media (max-width: 768px) {
          .checkout-grid {
            grid-template-columns: 1fr !important;
          }
          .form-row-2 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Checkout;
