import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Lock, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function LoginRequiredModal() {
  const { authModalOpen, closeAuthModal, login, register, runPendingAuthAction } =
    useAuth();
  const { showToast } = useToast();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authModalOpen) return;
    setError(null);
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [authModalOpen, closeAuthModal]);

  if (!authModalOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'register') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!email.includes('@')) {
        setError('Please enter a valid email address.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      const res = register(name, email, password);
      if (!res.ok) {
        setError(res.error ?? 'Could not create account.');
        return;
      }
      showToast('Account created & signed in');
      closeAuthModal();
      runPendingAuthAction();
    } else {
      const res = login(email, password);
      if (!res.ok) {
        setError(res.error ?? 'Invalid email or password.');
        return;
      }
      showToast('Signed in to VELORA');
      closeAuthModal();
      runPendingAuthAction();
    }
  };

  const handleDemoLogin = () => {
    const res = login('client@velora.com', 'Password123');
    if (res.ok) {
      showToast('Signed in as Aarav Mehta');
      closeAuthModal();
      runPendingAuthAction();
    }
  };

  return (
    <div
      className="legal-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Login required"
    >
      <div className="legal-modal" style={{ maxWidth: 480 }}>
        <div className="legal-modal__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Lock size={18} strokeWidth={1.6} />
            <h2 className="heading-editorial" style={{ fontSize: '1.65rem' }}>
              Sign In Required
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={closeAuthModal}
            aria-label="Close login prompt"
          >
            <X size={20} />
          </button>
        </div>

        <p
          style={{
            fontSize: '0.9rem',
            color: 'var(--color-dark-grey)',
            marginBottom: '1.25rem',
            lineHeight: 1.6,
          }}
        >
          Please log in to your VELORA account to buy products and complete your
          order.
        </p>

        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            className={`auth-tab ${mode === 'login' ? 'is-active' : ''}`}
            onClick={() => {
              setMode('login');
              setError(null);
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            className={`auth-tab ${mode === 'register' ? 'is-active' : ''}`}
            onClick={() => {
              setMode('register');
              setError(null);
            }}
          >
            Create Account
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
        >
          {mode === 'register' && (
            <div className="form-field">
              <label htmlFor="modal-auth-name" className="form-label">
                Full Name
              </label>
              <input
                id="modal-auth-name"
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
          )}

          <div className="form-field">
            <label htmlFor="modal-auth-email" className="form-label">
              Email Address
            </label>
            <input
              id="modal-auth-email"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@velora.com"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="modal-auth-password" className="form-label">
              Password
            </label>
            <input
              id="modal-auth-password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn--primary btn--full">
            {mode === 'login' ? 'Sign In & Continue' : 'Create Account & Continue'}
          </button>

          {mode === 'login' && (
            <button
              type="button"
              className="btn btn--outline btn--full"
              onClick={handleDemoLogin}
            >
              Quick Demo Login (client@velora.com)
            </button>
          )}
        </form>

        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <Link
            to="/account"
            onClick={closeAuthModal}
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'underline',
              color: 'var(--color-grey)',
            }}
          >
            Go to Account Page
          </Link>
        </div>
      </div>
    </div>
  );
}
