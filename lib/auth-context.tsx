"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Order, User } from "@/lib/types";

const USER_KEY = "bapp.user";
const ACCOUNTS_KEY = "bapp.accounts";
const ORDERS_KEY = "bapp.orders";

/** Локальная "учётная запись" с паролем — хранится только в localStorage (демо). */
interface Account extends User {
  password: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: User | null;
  /** Завершилась ли первичная загрузка из localStorage */
  ready: boolean;
  orders: Order[];
  login: (email: string, password: string) => AuthResult;
  register: (data: User & { password: string }) => AuthResult;
  logout: () => void;
  addOrder: (order: Order) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readAccounts(): Account[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as Account[]) : [];
  } catch {
    return [];
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      // Гидратация клиентского состояния из localStorage после монтирования —
      // намеренно, иначе при SSR возникнет hydration mismatch.
      const rawUser = localStorage.getItem(USER_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (rawUser) setUser(JSON.parse(rawUser) as User);
      const rawOrders = localStorage.getItem(ORDERS_KEY);
      if (rawOrders) setOrders(JSON.parse(rawOrders) as Order[]);
    } catch {
      // игнорируем повреждённые данные
    }
    setReady(true);
  }, []);

  const persistUser = useCallback((next: User | null) => {
    setUser(next);
    if (next) localStorage.setItem(USER_KEY, JSON.stringify(next));
    else localStorage.removeItem(USER_KEY);
  }, []);

  const register = useCallback(
    (data: User & { password: string }): AuthResult => {
      const accounts = readAccounts();
      if (accounts.some((a) => a.email === data.email)) {
        return { ok: false, error: "Пользователь с такой почтой уже существует" };
      }
      accounts.push(data);
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      const { password: _password, ...profile } = data;
      void _password;
      persistUser(profile);
      return { ok: true };
    },
    [persistUser],
  );

  const login = useCallback(
    (email: string, password: string): AuthResult => {
      const accounts = readAccounts();
      const account = accounts.find((a) => a.email === email);
      if (!account || account.password !== password) {
        return { ok: false, error: "Неверная почта или пароль" };
      }
      const { password: _password, ...profile } = account;
      void _password;
      persistUser(profile);
      return { ok: true };
    },
    [persistUser],
  );

  const logout = useCallback(() => persistUser(null), [persistUser]);

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value: AuthContextValue = {
    user,
    ready,
    orders,
    login,
    register,
    logout,
    addOrder,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth должен использоваться внутри AuthProvider");
  return ctx;
}
