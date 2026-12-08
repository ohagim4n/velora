import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalTopic = 'privacy' | 'terms' | null;

interface LegalModalProps {
  topic: LegalTopic;
  onClose: () => void;
}

export function LegalModal({ topic, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!topic) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [topic, onClose]);

  if (!topic) return null;

  return (
    <div
      className="legal-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={topic === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
    >
      <div className="legal-modal">
        <div className="legal-modal__header">
          <h2 className="heading-editorial" style={{ fontSize: '1.75rem' }}>
            {topic === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {topic === 'privacy' ? (
          <div className="legal-modal__body">
            <p>
              VELORA respects your privacy and handles all personal information
              with rigorous care. We collect only the contact, shipping, and order
              details necessary to fulfill your purchases and personalize your account
              experience.
            </p>
            <p>
              Your shopping bag, wishlist, and account session are stored securely in
              your browser so your selections persist across visits. We never sell or
              lease client data to third-party advertisers.
            </p>
            <p>
              For data access, correction, or deletion inquiries, contact our client
              concierge at concierge@velora.com.
            </p>
          </div>
        ) : (
          <div className="legal-modal__body">
            <p>
              By accessing or placing an order through VELORA, you agree to our
              curated retail standards, pricing policies, and return guidelines.
            </p>
            <p>
              All garments are eligible for complimentary 14-day returns or size
              exchanges provided original tags and packaging remain intact. Express
              delivery is complimentary on orders above ₹2,500.
            </p>
            <p>
              Product specifications, fabric compositions, and limited seasonal pricing
              are subject to availability.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
