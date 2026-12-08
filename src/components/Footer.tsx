import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Share2 } from 'lucide-react';
import { LegalModal, type LegalTopic } from './LegalModal';
import { useToast } from '../context/ToastContext';
import './Footer.css';

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);
  const { showToast } = useToast();

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to the VELORA private list');
  };

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__grid">
            <div>
              <Link to="/" className="site-footer__logo">
                VELORA
              </Link>
              <p className="site-footer__about">
                Architectural silhouettes, monochrome purity, and tactile craftsmanship.
                Designed for modern men and women across contemporary Western and
                contemporary Ethnic wardrobes.
              </p>
              <div className="site-footer__socials" aria-label="Social Media">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social-btn"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social-btn"
                  aria-label="YouTube"
                >
                  <YoutubeIcon />
                </a>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social-btn"
                  aria-label="Lookbook Pin"
                >
                  <Share2 size={16} strokeWidth={1.6} />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social-btn"
                  aria-label="Global Journal"
                >
                  <Globe size={16} strokeWidth={1.6} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="site-footer__heading">About &amp; Contact</h3>
              <ul className="site-footer__list">
                <li>
                  <Link to="/#about" className="site-footer__link">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/collections" className="site-footer__link">
                    Seasonal Collections
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="site-footer__link">
                    Flagship &amp; Contact Info
                  </Link>
                </li>
                <li className="site-footer__link">concierge@velora.com</li>
                <li className="site-footer__link">+91 22 4890 2100</li>
              </ul>
            </div>

            <div>
              <h3 className="site-footer__heading">Customer Support</h3>
              <ul className="site-footer__list">
                <li>
                  <Link to="/account" className="site-footer__link">
                    Order Tracking &amp; History
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="site-footer__link">
                    Shopping Bag &amp; Delivery
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="site-footer__link">
                    Returns &amp; Size Concierge
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    className="site-footer__link"
                    onClick={() => setLegalTopic('privacy')}
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="site-footer__link"
                    onClick={() => setLegalTopic('terms')}
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="site-footer__heading">Newsletter</h3>
              <p className="site-footer__newsletter-text">
                Receive private invitations to new seasonal capsules, archival edits, and
                monochrome editorial releases.
              </p>
              <form className="site-footer__form" onSubmit={handleSubscribe}>
                <div className="site-footer__form-row">
                  <input
                    type="email"
                    className="site-footer__input"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Newsletter email address"
                    required
                  />
                  <button type="submit" className="site-footer__submit">
                    Subscribe
                  </button>
                </div>
                {subscribed && (
                  <p className="site-footer__note">
                    Thank you. You are subscribed to VELORA dispatches.
                  </p>
                )}
              </form>
            </div>
          </div>

          <div className="site-footer__bottom">
            <p>© {new Date().getFullYear()} VELORA. All rights reserved.</p>
            <div className="site-footer__legal">
              <button
                type="button"
                className="site-footer__link"
                onClick={() => setLegalTopic('privacy')}
              >
                Privacy Policy
              </button>
              <button
                type="button"
                className="site-footer__link"
                onClick={() => setLegalTopic('terms')}
              >
                Terms &amp; Conditions
              </button>
              <span>Mumbai · Paris · Milan</span>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </>
  );
}
