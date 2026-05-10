"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Heart, MapPin, Settings, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const mockOrders = [
  { id: "#M-2026-00891", date: "Apr 28, 2026", status: "Delivered", total: 890, item: "Obsidian Wool Coat" },
  { id: "#M-2026-00742", date: "Mar 14, 2026", status: "Delivered", total: 420, item: "Silk Fluid Trousers" },
  { id: "#M-2026-00619", date: "Feb 02, 2026", status: "Delivered", total: 290, item: "Acetate Sunglasses" },
];

function InputField({ label, type = "text", placeholder }: { label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="block font-mono text-[9px] tracking-[0.2em] uppercase text-ink-3 mb-2">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-transparent border border-[var(--line)] px-4 py-3 font-tight text-[13px] text-ink placeholder-ink-3 outline-none focus:border-ink-3 transition-colors"
      />
    </div>
  );
}

export default function AccountPage() {
  const [tab, setTab] = useState<"signin" | "create" | "dashboard">("signin");

  const dashCards = [
    { icon: Package, label: "Orders", count: 3 },
    { icon: Heart, label: "Wishlist", count: 7 },
    { icon: MapPin, label: "Addresses", count: 2 },
    { icon: Settings, label: "Settings", count: null },
  ];

  return (
    <main className="pt-28 pb-24 min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <AnimatePresence mode="wait">
          {tab === "dashboard" ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <ScrollReveal>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-4">
                  Welcome back
                </p>
                <h1 className="font-fraunces text-[clamp(3rem,7vw,6rem)] font-light mb-12">
                  Good morning, Élise.
                </h1>
              </ScrollReveal>

              {/* Dashboard cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
                {dashCards.map((card, i) => (
                  <ScrollReveal key={card.label} delay={i * 0.08}>
                    <button className="group border border-[var(--line)] p-8 w-full text-left hover:border-ink-3 transition-colors">
                      <card.icon size={20} className="text-accent mb-4" />
                      <p className="font-fraunces text-xl font-light mb-1">{card.label}</p>
                      {card.count !== null && (
                        <p className="font-mono text-[11px] text-ink-3">{card.count} items</p>
                      )}
                      <ArrowRight
                        size={14}
                        className="text-ink-3 mt-4 group-hover:translate-x-1 group-hover:text-accent transition-all"
                      />
                    </button>
                  </ScrollReveal>
                ))}
              </div>

              {/* Recent orders */}
              <ScrollReveal>
                <h2 className="font-fraunces text-2xl font-light mb-6">Recent Orders</h2>
                <div className="border border-[var(--line)] overflow-hidden">
                  <div className="grid grid-cols-4 px-6 py-3 bg-[#0d0d0d] font-mono text-[9px] tracking-widest uppercase text-ink-3">
                    <span>Order</span>
                    <span>Item</span>
                    <span>Date</span>
                    <span className="text-right">Total</span>
                  </div>
                  {mockOrders.map((order) => (
                    <div
                      key={order.id}
                      className="grid grid-cols-4 px-6 py-4 border-t border-[var(--line)] hover:bg-[#0d0d0d] transition-colors"
                    >
                      <span className="font-mono text-[11px] text-accent">{order.id}</span>
                      <span className="font-tight text-[12px] text-ink-2">{order.item}</span>
                      <div>
                        <p className="font-mono text-[10px] text-ink-3">{order.date}</p>
                        <p className="font-mono text-[9px] text-accent">{order.status}</p>
                      </div>
                      <span className="font-mono text-[12px] text-ink text-right">${order.total}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </motion.div>
          ) : (
            <motion.div
              key="auth"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto"
            >
              <ScrollReveal>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-4">
                  Account
                </p>
                <h1 className="font-fraunces text-[clamp(3rem,7vw,5rem)] font-light mb-8">
                  {tab === "signin" ? "Welcome back." : "Join MAISON."}
                </h1>

                {/* Tab toggle */}
                <div className="flex border border-[var(--line)] mb-8">
                  <button
                    onClick={() => setTab("signin")}
                    className={`flex-1 py-3 font-mono text-[10px] tracking-widest uppercase transition-colors ${
                      tab === "signin" ? "bg-ink text-bg" : "text-ink-3 hover:text-ink"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setTab("create")}
                    className={`flex-1 py-3 font-mono text-[10px] tracking-widest uppercase transition-colors ${
                      tab === "create" ? "bg-ink text-bg" : "text-ink-3 hover:text-ink"
                    }`}
                  >
                    Create Account
                  </button>
                </div>
              </ScrollReveal>

              <AnimatePresence mode="wait">
                {tab === "signin" ? (
                  <motion.form
                    key="signin-form"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                    onSubmit={(e) => { e.preventDefault(); setTab("dashboard"); }}
                  >
                    <InputField label="Email Address" type="email" placeholder="your@email.com" />
                    <InputField label="Password" type="password" placeholder="••••••••" />
                    <div className="text-right">
                      <button type="button" className="font-mono text-[9px] tracking-widest uppercase text-ink-3 hover:text-accent transition-colors">
                        Forgot Password?
                      </button>
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ backgroundColor: "#cc3800" }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-accent text-ink font-mono text-[11px] tracking-[0.2em] uppercase py-4 transition-colors"
                    >
                      Sign In
                    </motion.button>
                    <button
                      type="button"
                      className="w-full border border-[var(--line)] text-ink-2 font-mono text-[10px] tracking-widest uppercase py-3.5 hover:border-ink-3 transition-colors flex items-center justify-center gap-3"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                      </svg>
                      Continue with Google
                    </button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="create-form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                    onSubmit={(e) => { e.preventDefault(); setTab("dashboard"); }}
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <InputField label="First Name" placeholder="Élise" />
                      <InputField label="Last Name" placeholder="Moreau" />
                    </div>
                    <InputField label="Email Address" type="email" placeholder="your@email.com" />
                    <InputField label="Password" type="password" placeholder="••••••••" />
                    <InputField label="Confirm Password" type="password" placeholder="••••••••" />
                    <motion.button
                      type="submit"
                      whileHover={{ backgroundColor: "#cc3800" }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-accent text-ink font-mono text-[11px] tracking-[0.2em] uppercase py-4 transition-colors"
                    >
                      Create Account
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
