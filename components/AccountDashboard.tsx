"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAccount } from "./AccountProvider";
import PetProfileFields, { EMPTY_PET, petDraft, petPayload, type PetDraft } from "./PetProfileFields";
import PersonalizedProducts from "./PersonalizedProducts";
import { GOLD_PLAN, GOLD_PRICE, nextBoxDates, annualEndDate } from "../data/account";
import { formatPrice } from "../data/products";
import styles from "../app/account/account.module.css";

export function MembershipPlans({ onGold, goldDisabled = false, goldActive = false }: { onGold?: () => void; goldDisabled?: boolean; goldActive?: boolean }) {
  return <section id="membership" className={styles.plans} aria-label="Membership plans">
    <div className={styles.plan}><span className={styles.badge}>The everyday favourite</span><h2>Member</h2><p className={styles.price}>Free</p><ul><li>Save your pet&apos;s profile and measurements</li><li>Your first order remembers your pet automatically</li><li>Personalized product matches whenever you sign in</li><li>Keep your order history in one place</li></ul><Link href="/account#account-access" className={styles.secondary}>Your everyday Pawshion</Link></div>
    <div className={`${styles.plan} ${styles.gold}`}><span className={styles.badge}>A little extra magic</span><h2>Member Gold</h2><p className={styles.price}>{formatPrice(GOLD_PRICE)}<small> / year</small></p><p>{GOLD_PLAN}</p><ul><li>Everything in Member</li><li>One birthday Secret Paw Box</li><li>One Christmas Secret Paw Box</li><li>One New Year Secret Paw Box</li><li>Fashion surprises selected for your pet</li></ul><p className={styles.muted}>Proposed annual plan, paid once. Standard Vietnam delivery included. No automatic renewal. One nominated pet; no charge before confirmation.</p>{onGold ? <button type="button" className={styles.primary} onClick={onGold} disabled={goldDisabled}>{goldActive ? "Gold is active" : goldDisabled ? "Gold request received" : "Request Gold Membership"}</button> : <Link className={styles.primary} href="/account#membership">Join Member Gold →</Link>}</div>
  </section>;
}

export default function AccountDashboard() {
  const { account, loading, unavailable, action } = useAccount();
  const router = useRouter();
  const searchParams = useSearchParams();
  const continueToCheckout = searchParams.get("next") === "/checkout";
  useEffect(() => {
    if (!loading && account && continueToCheckout) router.replace("/checkout");
  }, [account, loading, continueToCheckout, router]);
  const [mode, setMode] = useState<"login" | "register" | "forgot">("register");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState<PetDraft>(EMPTY_PET);

  async function perform(body: Record<string, unknown>, success: string) {
    setBusy(true); setError(""); setMessage("");
    try { await action(body); setMessage(success); return true; }
    catch (error) { setError(error instanceof Error ? error.message : "Vui lòng thử lại."); return false; }
    finally { setBusy(false); }
  }
  async function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); 
    const fields = new FormData(event.currentTarget);
    const password = fields.get("password") as string;
    const confirmPassword = fields.get("confirmPassword") as string | null;

    if (mode === "forgot" && confirmPassword && password !== confirmPassword) {
      setError("Mật khẩu xác nhận không trùng khớp. Vui lòng nhập lại.");
      return;
    }

    const successMsg = 
      mode === "register" ? "Chào mừng bạn đến với Pawshion! Tài khoản Member miễn phí của bạn đã sẵn sàng." :
      mode === "login" ? "Chào mừng bạn quay lại! Hồ sơ thú cưng của bạn đã sẵn sàng." :
      "Đổi mật khẩu thành công! Bạn đã được tự động đăng nhập vào tài khoản.";

    await perform({ 
      action: mode === "forgot" ? "resetPassword" : mode, 
      name: fields.get("name"), 
      email: fields.get("email"), 
      password 
    }, successMsg);
  }
  const activePet = account?.pets.find(p => p.id === account.activePetId) ?? account?.pets[0];
  const today = activePet ? new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date()) : "";
  const preview = activePet?.birthday ? nextBoxDates(activePet.birthday, today, annualEndDate(today)) : [];

  return <>
    <header className={styles.hero}><p className={styles.eyebrow}>A home for your little style icon</p><h1>{account ? `Hello, ${account.name}.` : "Your pet. Their Pawshion."}</h1><p>{account ? "Their profile, favourite fits and little surprises, all in one place." : "Tell us about them once. Come back to a wardrobe that remembers."}</p></header>
    {unavailable && <p role="alert" className={styles.notice}>Account services are unavailable. Please try again shortly.</p>}
    {error && <p role="alert" className={styles.error}>{error}</p>}
    {message && <p role="status" className={styles.notice}>{message}</p>}
    {loading ? <p role="status">Loading your account…</p> : !account ? <section className={styles.authCard} id="account-access">
      {continueToCheckout && <p className={styles.notice}>Create an account or sign in to continue to checkout. Your selected items are saved.</p>}
      <div className={styles.tabs}>
        <button type="button" aria-pressed={mode === "register"} onClick={() => { setMode("register"); setError(""); setMessage(""); }}>Tạo tài khoản</button>
        <button type="button" aria-pressed={mode === "login"} onClick={() => { setMode("login"); setError(""); setMessage(""); }}>Đăng nhập</button>
        {mode === "forgot" && <button type="button" aria-pressed={true}>Quên mật khẩu</button>}
      </div>
      <form className={styles.form} onSubmit={authenticate} key={mode}>
        <h2>{mode === "register" ? "Gia nhập gia đình Pawshion" : mode === "login" ? "Rất vui được gặp lại bạn" : "Tạo mật khẩu mới"}</h2>
        {mode === "forgot" && <p style={{ fontSize: "14px", color: "#666", margin: "0 0 8px" }}>Nhập email tài khoản và đặt mật khẩu mới để tiếp tục mua sắm cho bé cưng.</p>}
        {mode === "register" && <label>Tên của bạn<input name="name" autoComplete="name" required maxLength={80} placeholder="Ví dụ: Alex Hoang" /></label>}
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
        <label>{mode === "forgot" ? "Mật khẩu mới" : "Mật khẩu"}<input name="password" type="password" autoComplete={mode === "register" ? "new-password" : mode === "forgot" ? "new-password" : "current-password"} required minLength={8} maxLength={128} placeholder="Tối thiểu 8 ký tự" /><small>Tối thiểu 8 ký tự.</small></label>
        {mode === "forgot" && <label>Xác nhận mật khẩu mới<input name="confirmPassword" type="password" autoComplete="new-password" required minLength={8} maxLength={128} placeholder="Nhập lại mật khẩu mới" /></label>}
        {mode === "login" && (
          <div style={{ textAlign: "right", marginTop: "-6px" }}>
            <button type="button" className={styles.textButton} style={{ fontSize: "13px", fontWeight: "600", color: "#00a77f" }} onClick={() => { setMode("forgot"); setError(""); setMessage(""); }}>
              Quên mật khẩu?
            </button>
          </div>
        )}
        <button className={styles.primary} disabled={busy} type="submit">{busy ? "Đang xử lý…" : mode === "register" ? "Tạo Tài Khoản Member Miễn Phí" : mode === "login" ? "Đăng Nhập" : "Cập Nhật Mật Khẩu & Đăng Nhập"}</button>
        {mode === "forgot" && (
          <div style={{ textAlign: "center", marginTop: "8px" }}>
            <button type="button" className={styles.textButton} style={{ fontSize: "14px" }} onClick={() => { setMode("login"); setError(""); setMessage(""); }}>
              ← Quay lại Đăng nhập
            </button>
          </div>
        )}
      </form><p className={styles.muted}>Hồ sơ bé cưng có thể thêm ngay bây giờ hoặc tự động lưu lại trong đơn hàng đầu tiên.</p>
    </section> : <>
      <section id="account-access" className={styles.accountStrip}><div><strong>{account.email}</strong><span className={styles.badge}>{account.membership.tier === "gold" ? "Member Gold" : "Member"}</span></div><button className={styles.textButton} type="button" disabled={busy} onClick={() => { void perform({ action: "logout" }, "You have signed out."); setDraft(EMPTY_PET); }}>Sign out</button></section>
      <section id="pets" className={styles.card}><div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Their very own profile</p><h2>Your pets</h2></div><button type="button" className={styles.secondary} onClick={() => setDraft(EMPTY_PET)}>Add another pet</button></div>
        {!account.pets.length && <p className={styles.notice}>No pet profile yet. Add one below, or enter their details with your first order and we&apos;ll remember them automatically.</p>}
        <div className={styles.petList}>{account.pets.map(pet => <article className={styles.petCard} key={pet.id}><span className={styles.petInitial}>{pet.name.slice(0, 1)}</span><div><h3>{pet.name}</h3><p>{pet.animal} · {pet.breed}</p><p>{pet.birthday ? `Birthday: ${pet.birthday}` : "Birthday not added"}</p></div><div className={styles.petActions}><button className={styles.textButton} type="button" disabled={busy || activePet?.id === pet.id} onClick={() => void perform({ action: "activePet", petId: pet.id }, `Now shopping for ${pet.name}.`)}>{activePet?.id === pet.id ? "Shopping for this pet" : "Shop for this pet"}</button><button className={styles.textButton} type="button" onClick={() => setDraft(petDraft(pet))}>Edit profile</button></div></article>)}</div>
        <form className={styles.form} onSubmit={async event => { event.preventDefault(); if (await perform({ action: "savePet", pet: petPayload(draft) }, "Pet profile saved. Your recommendations are ready.")) setDraft(EMPTY_PET); }}><h3>{draft.id ? `Edit ${draft.name}'s profile` : "Add a pet"}</h3><PetProfileFields value={draft} onChange={setDraft} /><button className={styles.primary} type="submit" disabled={busy}>{busy ? "Saving…" : "Save Pet Profile"}</button></form>
      </section>
      <PersonalizedProducts compact />
      <section className={styles.card}><div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Little surprises, big tail wags</p><h2>Your Secret Paw Box calendar</h2></div><span className={styles.badge}>{account.membership.status === "active" ? "Gold active" : account.membership.status === "pending" ? "Awaiting fee confirmation" : "Gold preview"}</span></div>
        <p>{account.membership.status === "active" ? `Your Gold membership runs until ${account.membership.expiresAt}.` : account.membership.status === "pending" ? "Your request is saved. Pawshion must confirm the annual fee before Gold is activated. You have not been charged." : "Add a birthday to preview the three occasions included in Gold."}</p>
        <div className={styles.calendar}>{(account.boxes.length ? account.boxes : preview.map((event, index) => ({ ...event, id: String(index), petName: activePet!.name, status: "Preview · requires active Gold" }))).map(event => <article key={event.id}><span className={styles.gift} aria-hidden="true">✦</span><h3>{event.occasion}</h3><p>{event.petName}</p><strong>{event.date}</strong><small>{event.status}</small></article>)}</div>
        <p className={styles.muted}>Birthday, December 25 and January 1. Each occasion keeps its own box, even when dates coincide. Preview dates are estimates until activation; scheduled boxes still need preparation and dispatch.</p>
      </section>
      <section className={styles.card}><h2>Your orders</h2>{account.orders.length ? <ul className={styles.orderList}>{account.orders.map(order => <li key={order.id}><div><strong>For {order.petName}</strong><p>{new Date(order.createdAt).toLocaleDateString("en-GB")} · #{order.id.slice(0, 8)}</p><p>{order.lines.map(line => `${line.quantity} × ${line.name}`).join(", ")}</p></div><div><strong>{formatPrice(order.total)}</strong><p>{order.status}</p></div></li>)}</ul> : <p>Your first outfit is waiting. <Link href="/shop">Explore the shop →</Link></p>}</section>
    </>}
    <MembershipPlans onGold={() => {
      if (!account) { document.getElementById("account-access")?.scrollIntoView({ behavior: "smooth" }); return; }
      if (!activePet) { setError("Save a pet profile before requesting Gold."); return; }
      void perform({ action: "requestGold", petId: activePet.id }, `Gold request saved for ${activePet.name}. Awaiting fee confirmation; no payment has been taken.`);
    }} goldDisabled={busy || account?.membership.status === "pending" || account?.membership.status === "active"} goldActive={account?.membership.status === "active"} />
  </>;
}
