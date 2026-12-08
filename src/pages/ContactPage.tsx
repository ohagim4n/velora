import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import './AccountContact.css';

export function ContactPage() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Sizing & Tailoring Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      showToast('Please complete all fields');
      return;
    }
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    showToast('Your message has been received by VELORA Concierge');
  };

  return (
    <div className="page-enter">
      <section className="catalog-hero">
        <div className="container">
          <p className="eyebrow">VELORA · Client Concierge</p>
          <h1 className="catalog-hero__title">Contact Us</h1>
          <p className="catalog-hero__subtitle">
            Connect with our flagship stylists, bespoke tailoring desk, or client
            support team.
          </p>
        </div>
      </section>

      <div className="container section--tight">
        <div className="contact-grid">
          <div className="contact-info-card">
            <h2 className="heading-editorial" style={{ fontSize: '1.75rem' }}>
              Flagship &amp; Studio
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', fontSize: '0.9375rem', color: 'var(--color-dark-grey)' }}>
              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <MapPin size={18} style={{ flexShrink: 0, marginTop: 3 }} />
                <div>
                  <strong style={{ color: 'var(--color-black)', display: 'block' }}>
                    Mumbai Flagship Atelier
                  </strong>
                  <span>14 Kala Ghoda Precinct, Fort, Mumbai 400001</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <Phone size={18} style={{ flexShrink: 0, marginTop: 3 }} />
                <div>
                  <strong style={{ color: 'var(--color-black)', display: 'block' }}>
                    Client Concierge
                  </strong>
                  <span>+91 22 4890 2100</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <Mail size={18} style={{ flexShrink: 0, marginTop: 3 }} />
                <div>
                  <strong style={{ color: 'var(--color-black)', display: 'block' }}>
                    Direct Email
                  </strong>
                  <span>concierge@velora.com</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <Clock size={18} style={{ flexShrink: 0, marginTop: 3 }} />
                <div>
                  <strong style={{ color: 'var(--color-black)', display: 'block' }}>
                    Atelier Hours
                  </strong>
                  <span>Monday – Sunday, 10:30 AM – 8:30 PM IST</span>
                </div>
              </div>
            </div>
          </div>

          <div className="checkout-card">
            <h2 className="checkout-card__title">Send a Dispatch</h2>
            {submitted ? (
              <div style={{ paddingBlock: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h3 className="heading-editorial" style={{ fontSize: '1.65rem' }}>
                  Inquiry Received
                </h3>
                <p style={{ color: 'var(--color-dark-grey)' }}>
                  Thank you for reaching out to VELORA. A client specialist will
                  respond to your email within 24 hours.
                </p>
                <button
                  type="button"
                  className="btn btn--outline"
                  style={{ alignSelf: 'flex-start' }}
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="c-name" className="form-label">
                      Your Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      className="form-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="c-email" className="form-label">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      className="form-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="c-subject" className="form-label">
                    Topic
                  </label>
                  <select
                    id="c-subject"
                    className="form-select"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    <option value="Sizing & Tailoring Inquiry">
                      Sizing &amp; Tailoring Inquiry
                    </option>
                    <option value="Order & Delivery Support">
                      Order &amp; Delivery Support
                    </option>
                    <option value="Private Styling Appointment">
                      Private Styling Appointment
                    </option>
                    <option value="Press & Partnerships">
                      Press &amp; Partnerships
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="c-msg" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={5}
                    className="form-textarea"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How may our atelier assist you?"
                    required
                  />
                </div>

                <button type="submit" className="btn btn--primary">
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
