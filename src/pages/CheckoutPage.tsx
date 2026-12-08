import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, ShieldCheck, Smartphone, Wallet } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import type { Order, PaymentMethod, ShippingAddress } from '../types';
import { formatPrice } from '../utils/format';
import './CartCheckout.css';

const PAYMENT_METHODS: { id: PaymentMethod; subtitle: string }[] = [
  { id: 'Credit / Debit Card', subtitle: 'Visa, Mastercard, RuPay, Amex' },
  { id: 'UPI', subtitle: 'Instant payment via any UPI app' },
  { id: 'Cash on Delivery', subtitle: 'Pay upon doorstep arrival' },
];

export function CheckoutPage() {
  const { items, subtotal, shippingCost, total, clearCart } = useCart();
  const { user, addOrder, openAuthModal } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState<ShippingAddress>({
    fullName: user?.savedAddress?.fullName ?? user?.name ?? '',
    email: user?.savedAddress?.email ?? user?.email ?? '',
    phone: user?.savedAddress?.phone ?? '',
    address: user?.savedAddress?.address ?? '',
    state: user?.savedAddress?.state ?? '',
    city: user?.savedAddress?.city ?? '',
    pinCode: user?.savedAddress?.pinCode ?? '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Credit / Debit Card');
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingAddress, string>>>({});
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      fullName: prev.fullName || user.savedAddress?.fullName || user.name || '',
      email: prev.email || user.savedAddress?.email || user.email || '',
      phone: prev.phone || user.savedAddress?.phone || '',
      address: prev.address || user.savedAddress?.address || '',
      state: prev.state || user.savedAddress?.state || '',
      city: prev.city || user.savedAddress?.city || '',
      pinCode: prev.pinCode || user.savedAddress?.pinCode || '',
    }));
  }, [user]);

  const handleChange = (field: keyof ShippingAddress, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof ShippingAddress, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Customer name is required.';
    if (!form.email.trim() || !form.email.includes('@')) {
      next.email = 'Valid email address is required.';
    }
    if (!/^[+\d\s-]{8,15}$/.test(form.phone.trim())) {
      next.phone = 'Enter a valid phone number.';
    }
    if (!form.address.trim()) next.address = 'Delivery address is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!/^\d{4,10}$/.test(form.pinCode.trim())) {
      next.pinCode = 'Enter a valid PIN code.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      openAuthModal();
      return;
    }
    if (!validate()) {
      showToast('Please complete all required delivery details');
      return;
    }

    const order: Order = {
      id: `VLR-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      status: 'Confirmed',
      items: [...items],
      subtotal,
      shipping: shippingCost,
      total,
      shippingAddress: { ...form },
      paymentMethod,
    };

    addOrder(order);
    clearCart();
    setPlacedOrder(order);
    showToast(`Order ${order.id} confirmed`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (placedOrder) {
    return (
      <div className="container section page-enter">
        <div className="order-confirm-box">
          <CheckCircle2 size={44} strokeWidth={1.4} />
          <p className="eyebrow">Order Confirmed</p>
          <h1 className="heading-editorial" style={{ fontSize: 'var(--text-3xl)' }}>
            Thank You, {placedOrder.shippingAddress.fullName}
          </h1>
          <p style={{ color: 'var(--color-dark-grey)' }}>
            Your order <strong>{placedOrder.id}</strong> has been registered for{' '}
            <strong>{formatPrice(placedOrder.total)}</strong> via{' '}
            {placedOrder.paymentMethod}. A confirmation dispatch has been sent to{' '}
            <strong>{placedOrder.shippingAddress.email}</strong>.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '0.75rem' }}>
            <Link to="/account" className="btn btn--primary">
              View Order History
            </Link>
            <Link to="/collections" className="btn btn--outline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container section page-enter">
        <div className="catalog-empty">
          <h1 className="heading-editorial" style={{ fontSize: '2rem' }}>
            Sign In Required
          </h1>
          <p style={{ color: 'var(--color-grey)', maxWidth: '42ch' }}>
            Please log in to your VELORA account to complete your purchase and place
            an order.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn--primary"
              onClick={openAuthModal}
            >
              Sign In / Create Account
            </button>
            <Link to="/account" className="btn btn--outline">
              Go to Account Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container section page-enter">
        <div className="catalog-empty">
          <h1 className="heading-editorial" style={{ fontSize: '2rem' }}>
            Your Bag is Empty
          </h1>
          <p style={{ color: 'var(--color-grey)' }}>
            Add garments to your shopping bag before proceeding to checkout.
          </p>
          <Link to="/collections" className="btn btn--primary">
            Explore Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <section className="catalog-hero">
        <div className="container">
          <p className="eyebrow">VELORA · Client Dispatch</p>
          <h1 className="catalog-hero__title">Checkout</h1>
        </div>
      </section>

      <div className="container section--tight">
        <form className="bag-layout" onSubmit={handleSubmit} noValidate>
          <div className="checkout-form">
            {/* Customer & Delivery Details */}
            <div className="checkout-card">
              <h2 className="checkout-card__title">Delivery Information</h2>

              <div className="form-field">
                <label htmlFor="fullName" className="form-label">
                  Customer Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  className="form-input"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Full name"
                />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="form-input"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="phone" className="form-label">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="form-input"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+91 98000 00000"
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="address" className="form-label">
                  Delivery Address
                </label>
                <input
                  id="address"
                  type="text"
                  className="form-input"
                  value={form.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="Apartment, street, landmark"
                />
                {errors.address && <span className="form-error">{errors.address}</span>}
              </div>

              <div className="form-grid-3">
                <div className="form-field">
                  <label htmlFor="state" className="form-label">
                    State
                  </label>
                  <input
                    id="state"
                    type="text"
                    className="form-input"
                    value={form.state}
                    onChange={(e) => handleChange('state', e.target.value)}
                    placeholder="State"
                  />
                  {errors.state && <span className="form-error">{errors.state}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="city" className="form-label">
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    className="form-input"
                    value={form.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    placeholder="City"
                  />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="pinCode" className="form-label">
                    PIN Code
                  </label>
                  <input
                    id="pinCode"
                    type="text"
                    className="form-input"
                    value={form.pinCode}
                    onChange={(e) => handleChange('pinCode', e.target.value)}
                    placeholder="400050"
                  />
                  {errors.pinCode && <span className="form-error">{errors.pinCode}</span>}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="checkout-card">
              <h2 className="checkout-card__title">Payment Method</h2>
              <div className="payment-options" role="radiogroup" aria-label="Payment method">
                {PAYMENT_METHODS.map((pm) => {
                  const selected = paymentMethod === pm.id;
                  return (
                    <label
                      key={pm.id}
                      className={`payment-option ${selected ? 'is-selected' : ''}`}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={pm.id}
                          checked={selected}
                          onChange={() => setPaymentMethod(pm.id)}
                          style={{ accentColor: '#0a0a0a' }}
                        />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>
                            {pm.id}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--color-grey)' }}>
                            {pm.subtitle}
                          </div>
                        </div>
                      </div>
                      {pm.id === 'Credit / Debit Card' && <CreditCard size={18} />}
                      {pm.id === 'UPI' && <Smartphone size={18} />}
                      {pm.id === 'Cash on Delivery' && <Wallet size={18} />}
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="summary-box" aria-label="Order Summary">
            <h2 className="summary-box__title">Order Summary</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {items.map((item) => (
                <div
                  key={item.key}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                    fontSize: '0.875rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 44, height: 56, objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ fontWeight: 500 }}>{item.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-grey)' }}>
                        {item.size} × {item.quantity}
                      </div>
                    </div>
                  </div>
                  <span style={{ fontWeight: 500 }}>
                    {formatPrice(item.discountPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="summary-box__row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="summary-box__row">
                <span>Delivery</span>
                <span>{shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}</span>
              </div>
              <div className="summary-box__row summary-box__row--total">
                <span>Total Amount</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button type="submit" className="btn btn--primary btn--full">
              Place Order
            </button>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', fontSize: '0.75rem', color: 'var(--color-grey)' }}>
              <ShieldCheck size={15} />
              <span>Encrypted VELORA Checkout</span>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
