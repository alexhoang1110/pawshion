"use client";

import { useState, type FormEvent } from "react";
import styles from "./EmailCapture.module.css";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [discountCode, setDiscountCode] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || loading) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || "Không thể đăng ký lúc này. Vui lòng thử lại.");
        return;
      }

      setDiscountCode(data.discountCode || "PAWFIRST10");
    } catch {
      setError("Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại mạng.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!discountCode) return;
    navigator.clipboard.writeText(discountCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className={styles.wrapper} aria-label="Email newsletter">
      <div className={styles.card}>
        <h2 className={styles.heading}>Nhận ngay ưu đãi 10% 🐾</h2>
        <p className={styles.subtext}>
          Điền email để nhận mã giảm giá 10% cho đơn hàng đầu tiên của bé cưng, kèm thông tin bộ sưu tập độc quyền mới nhất.
        </p>

        {error && (
          <div className={styles.errorMessage} role="alert">
            {error}
          </div>
        )}

        {discountCode ? (
          <div className={styles.successMessage} role="status">
            <p style={{ margin: "0 0 6px" }}>🎉 <strong>Đăng ký thành công!</strong></p>
            <p style={{ margin: "0 0 10px", fontSize: "14px" }}>
              Mã giảm giá 10% cho đơn hàng đầu tiên của bạn:
            </p>
            <div>
              <span className={styles.voucherBadge}>{discountCode}</span>
            </div>
            <button
              type="button"
              onClick={copyToClipboard}
              style={{
                background: "transparent",
                border: "none",
                color: "#087f5b",
                fontWeight: "700",
                fontSize: "13px",
                textDecoration: "underline",
                cursor: "pointer",
                marginTop: "4px",
              }}
            >
              {copied ? "✓ Đã sao chép mã!" : "Sao chép mã voucher"}
            </button>
            <p style={{ margin: "10px 0 0", fontSize: "12px", opacity: 0.8 }}>
              Áp dụng trực tiếp tại bước thanh toán. Mỗi tài khoản / email chỉ áp dụng 1 lần.
            </p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              className={styles.input}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="Nhập email của bạn..."
              required
              disabled={loading}
              aria-label="Địa chỉ email"
            />
            <button className={styles.button} type="submit" disabled={loading}>
              {loading ? "Đang gửi…" : "Nhận Mã 10%"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
