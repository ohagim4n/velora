import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Order, ShippingAddress, User } from '../types';

interface AuthContextValue {
  user: User | null;
  orders: Order[];
  authModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  requireAuth: (onAuthenticated?: () => void) => boolean;
  runPendingAuthAction: () => void;
  register: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  addOrder: (order: Order) => void;
}

const USERS_KEY = 'velora_users_v1';
const CURRENT_USER_KEY = 'velora_current_user_v1';
const ORDERS_KEY = 'velora_orders_v1';

const DEMO_USER: User = {
  id: 'usr_demo_01',
  name: 'Aarav Mehta',
  email: 'client@velora.com',
  password: 'Password123',
  joinedAt: '2026-01-15',
  savedAddress: {
    fullName: 'Aarav Mehta',
    email: 'client@velora.com',
    phone: '+91 98201 44510',
    address: '402, Monolith Residences, Linking Road, Bandra West',
    state: 'Maharashtra',
    city: 'Mumbai',
    pinCode: '400050',
  },
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify([DEMO_USER]));
      return [DEMO_USER];
    }
    const parsed = JSON.parse(raw) as User[];
    return parsed.length ? parsed : [DEMO_USER];
  } catch {
    return [DEMO_USER];
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem(CURRENT_USER_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      return raw ? (JSON.parse(raw) as Order[]) : [];
    } catch {
      return [];
    }
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const pendingActionRef = useRef<(() => void) | null>(null);

  const openAuthModal = useCallback(() => {
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
    pendingActionRef.current = null;
  }, []);

  const requireAuth = useCallback(
    (onAuthenticated?: () => void): boolean => {
      if (user) return true;
      pendingActionRef.current = onAuthenticated ?? null;
      setAuthModalOpen(true);
      return false;
    },
    [user]
  );

  const runPendingAuthAction = useCallback(() => {
    const action = pendingActionRef.current;
    pendingActionRef.current = null;
    if (action) action();
  }, []);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(CURRENT_USER_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  const register = useCallback((name: string, email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      password,
      joinedAt: new Date().toISOString().split('T')[0],
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    const { password: _pw, ...safeUser } = newUser;
    setUser(safeUser);
    return { ok: true };
  }, []);

  const login = useCallback((email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = readUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === password
    );
    if (!found) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    const { password: _pw, ...safeUser } = found;
    setUser(safeUser);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateProfile = useCallback((updates: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      const users = readUsers();
      const nextUsers = users.map((u) =>
        u.id === prev.id ? { ...u, ...updates } : u
      );
      localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
      return updated;
    });
  }, []);

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setUser((prev) => {
      if (!prev) return prev;
      const savedAddress: ShippingAddress = order.shippingAddress;
      return { ...prev, savedAddress };
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        orders,
        authModalOpen,
        openAuthModal,
        closeAuthModal,
        requireAuth,
        runPendingAuthAction,
        register,
        login,
        logout,
        updateProfile,
        addOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
