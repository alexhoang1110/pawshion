"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { AccountData } from "../data/account";

type Cancellation = { orderId: string; emailStatus: "sent" | "unconfigured" | "failed"; refundStatus: string; paymentState: "paid" | "unverified" | "unpaid" };
type Result = { account?: AccountData | null; orderId?: string; message?: string; cancellation?: Cancellation };
type AccountContextValue = { account: AccountData | null; loading: boolean; unavailable: boolean; action: (body: Record<string, unknown>) => Promise<Result> };
const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<AccountData | null>(null);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const revision = useRef(0);
  const refresh = useCallback(async () => {
    const current = ++revision.current;
    try {
      const response = await fetch("/api/account", { cache: "no-store" });
      if (!response.ok) throw new Error("Account unavailable");
      const result = await response.json() as Result;
      if (current === revision.current) { setAccount(result.account ?? null); setUnavailable(false); }
    } catch { if (current === revision.current) { setAccount(null); setUnavailable(true); } }
    finally { if (current === revision.current) setLoading(false); }
  }, []);
  useEffect(() => {
    queueMicrotask(() => { void refresh(); });
    const onFocus = () => { void refresh(); };
    const onStorage = (event: StorageEvent) => { if (event.key === "pawshion-auth-change") void refresh(); };
    window.addEventListener("focus", onFocus);
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener("focus", onFocus); window.removeEventListener("storage", onStorage); };
  }, [refresh]);
  async function action(body: Record<string, unknown>) {
    ++revision.current;
    const response = await fetch("/api/account", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const result = await response.json();
    ++revision.current;
    setLoading(false);
    if (!response.ok) {
      if (response.status === 401 && body.action !== "login") setAccount(null);
      throw new Error(result.error || "Please try again.");
    }
    if ("account" in result) setAccount(result.account);
    setUnavailable(false);
    if (["login", "register", "logout", "resetPassword"].includes(String(body.action))) {
      try { localStorage.setItem("pawshion-auth-change", crypto.randomUUID()); } catch { /* Storage is optional. */ }
    }
    return result as Result;
  }
  return <AccountContext.Provider value={{ account, loading, unavailable, action }}>{children}</AccountContext.Provider>;
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (!context) throw new Error("AccountProvider is required.");
  return context;
}
