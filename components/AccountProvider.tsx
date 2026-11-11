"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { AccountData } from "../data/account";

type Result = { account: AccountData | null; orderId?: string };
type AccountContextValue = { account: AccountData | null; loading: boolean; unavailable: boolean; action: (body: Record<string, unknown>) => Promise<Result> };
const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<AccountData | null>(null);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const refresh = useCallback(async () => {
    try {
      const response = await fetch("/api/account", { cache: "no-store" });
      if (!response.ok) throw new Error("Account unavailable");
      const result = await response.json() as Result;
      setAccount(result.account); setUnavailable(false);
    } catch { setUnavailable(true); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => {
    queueMicrotask(() => { void refresh(); });
    const onFocus = () => { void refresh(); };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [refresh]);
  async function action(body: Record<string, unknown>) {
    const response = await fetch("/api/account", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const result = await response.json();
    if (!response.ok) {
      if (response.status === 401 && body.action !== "login") setAccount(null);
      throw new Error(result.error || "Please try again.");
    }
    setAccount(result.account); setUnavailable(false);
    return result as Result;
  }
  return <AccountContext.Provider value={{ account, loading, unavailable, action }}>{children}</AccountContext.Provider>;
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (!context) throw new Error("AccountProvider is required.");
  return context;
}
