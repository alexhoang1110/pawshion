"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import ShopNavbar from "../../components/ShopNavbar";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    petName: "",
    topic: "sizing",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#1e1e1e] font-[family-name:var(--font-baloo2)] flex flex-col">
      <ShopNavbar />
      <main className="flex-1 max-w-5xl mx-auto px-6 md:px-12 py-12 md:py-16 w-full">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#1e1e1e]/50">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <span>Contact Us</span>
        </nav>

        <header className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00A77F] bg-[#00c896]/15 px-3 py-1 rounded-full border border-[#00c896]/30">
            We&apos;d Love to Hear From You
          </span>
          <h1 className="font-[family-name:var(--font-pangolin)] text-4xl md:text-5xl font-bold mt-3 mb-4">
            Contact Pawshion
          </h1>
          <p className="text-base text-[#1e1e1e]/70 max-w-2xl">
            Have a question about a fit, need size advice for your cat or dog, or want to collaborate? Say hello below!
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border-2 border-[#1e1e1e] rounded-2xl p-6 shadow-[4px_4px_0_#1e1e1e]">
              <h2 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold mb-4">
                Get in Touch
              </h2>
              <div className="space-y-4 text-sm text-[#1e1e1e]/80">
                <div className="flex items-start gap-3">
                  <span className="text-xl">💌</span>
                  <div>
                    <strong>Email Support</strong>
                    <p className="text-[#00A77F] font-semibold">
                      <a href="mailto:hello@pawshion.com">hello@pawshion.com</a>
                    </p>
                    <small className="text-[#1e1e1e]/50">Reply within 2–4 hours</small>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-xl">📸</span>
                  <div>
                    <strong>Instagram Direct</strong>
                    <p className="text-[#00A77F] font-semibold">
                      <a href="https://instagram.com/pawshion" target="_blank" rel="noopener noreferrer">@pawshion</a>
                    </p>
                    <small className="text-[#1e1e1e]/50">Daily fitting stories &amp; DMs</small>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-xl">📞</span>
                  <div>
                    <strong>Customer Hotline &amp; Zalo</strong>
                    <p className="text-[#00A77F] font-semibold">+84 90 123 4567</p>
                    <small className="text-[#1e1e1e]/50">Mon–Sun · 9:00 AM – 9:00 PM</small>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-xl">📍</span>
                  <div>
                    <strong>Pawshion Fitting Studio</strong>
                    <p>District 1, Ho Chi Minh City &amp; Tay Ho, Hanoi</p>
                    <small className="text-[#1e1e1e]/50">Pet fitting by appointment</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#00c896]/15 border-2 border-[#00c896] rounded-2xl p-6 shadow-[4px_4px_0_#00c896]">
              <h3 className="font-[family-name:var(--font-pangolin)] text-lg font-bold mb-1">
                Need Fast Size Advice?
              </h3>
              <p className="text-xs text-[#1e1e1e]/80 mb-3">
                Send your pet&apos;s weight and chest circumference, and our stylist will match the right size in minutes.
              </p>
              <Link
                href="/size-finder"
                className="inline-block text-xs font-bold text-[#00A77F] underline underline-offset-4"
              >
                Or use our Interactive Size Finder ↗
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border-2 border-[#1e1e1e] rounded-2xl p-8 shadow-[5px_5px_0_#1e1e1e]">
              <h2 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold mb-6">
                Send Us a Message
              </h2>

              {submitted ? (
                <div className="bg-[#e6fcf5] border-2 border-[#00c896] rounded-xl p-8 text-center" role="status">
                  <span className="text-4xl">🐾</span>
                  <h3 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold text-[#087f5b] mt-3 mb-2">
                    Message Received!
                  </h3>
                  <p className="text-sm text-[#1e1e1e]/70 mb-4">
                    Thanks for reaching out, <strong>{formData.name}</strong>. Our pet stylist will get back to your email ({formData.email}) shortly!
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", petName: "", topic: "sizing", message: "" });
                    }}
                    className="text-xs font-bold text-[#00A77F] underline underline-offset-2"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1e1e1e]/70 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-[#1e1e1e] bg-[#FFFBEB] text-sm focus:outline-none focus:border-[#00c896]"
                        placeholder="e.g. Alex Hoang"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1e1e1e]/70 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-[#1e1e1e] bg-[#FFFBEB] text-sm focus:outline-none focus:border-[#00c896]"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1e1e1e]/70 mb-1">
                        Pet Name &amp; Breed
                      </label>
                      <input
                        type="text"
                        value={formData.petName}
                        onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-[#1e1e1e] bg-[#FFFBEB] text-sm focus:outline-none focus:border-[#00c896]"
                        placeholder="e.g. Bailey · Corgi (8kg)"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1e1e1e]/70 mb-1">
                        Topic
                      </label>
                      <select
                        value={formData.topic}
                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-[#1e1e1e] bg-[#FFFBEB] text-sm focus:outline-none focus:border-[#00c896]"
                      >
                        <option value="sizing">Size Recommendation &amp; Fit</option>
                        <option value="order">Order Tracking &amp; Delivery</option>
                        <option value="exchange">Return or Exchange Request</option>
                        <option value="custom">Custom Order / Secret Box</option>
                        <option value="other">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#1e1e1e]/70 mb-1">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border-2 border-[#1e1e1e] bg-[#FFFBEB] text-sm focus:outline-none focus:border-[#00c896]"
                      placeholder="Tell us what you need help with..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#00c896] text-white font-bold py-3.5 rounded-full border-2 border-[#1e1e1e] shadow-[4px_4px_0_#1e1e1e] hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-base mt-2"
                  >
                    Send Message to Pawshion 🐾
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

