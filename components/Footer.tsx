"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const columns = [
  {
    title: "Shop",
    links: ["New Arrivals", "Women", "Men", "Accessories", "Sale"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Sustainability", "Investors"],
  },
  {
    title: "Help",
    links: ["Contact", "Size Guide", "Shipping", "Returns", "FAQ"],
  },
  {
    title: "Social",
    links: ["Instagram", "Twitter", "Pinterest", "TikTok", "YouTube"],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bg border-t border-[var(--line)] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Big wordmark */}
        <ScrollReveal>
          <div className="text-[clamp(4rem,14vw,12rem)] font-fraunces font-light text-ink leading-none tracking-tight mb-16 opacity-5 select-none">
            MAISON.
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {columns.map((col, i) => (
            <ScrollReveal key={col.title} delay={i * 0.06}>
              <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-3 mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="font-tight text-[13px] text-ink-2 hover:text-ink transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </div>

        {/* Newsletter */}
        <ScrollReveal>
          <div className="border-t border-[var(--line)] pt-10 mb-10">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-3 mb-4">
              Newsletter
            </p>
            {subscribed ? (
              <p className="font-fraunces italic text-ink-2 text-lg">
                You&apos;re in the circle. ✦
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
                className="flex gap-0 max-w-md"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent border border-[var(--line)] border-r-0 px-4 py-3 font-mono text-[12px] text-ink placeholder-ink-3 outline-none focus:border-ink-3 transition-colors"
                />
                <motion.button
                  type="submit"
                  whileHover={{ backgroundColor: "#ff4500" }}
                  className="bg-ink text-bg font-mono text-[11px] tracking-[0.15em] uppercase px-6 py-3 transition-colors"
                >
                  Subscribe
                </motion.button>
              </form>
            )}
          </div>
        </ScrollReveal>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-[var(--line)] pt-8">
          <p className="font-mono text-[10px] text-ink-3 tracking-widest">
            © {year} MAISON. ALL RIGHTS RESERVED.
          </p>
          <p className="font-fraunces italic text-[11px] text-ink-3">
            Made with obsession.
          </p>
          <p className="font-mono text-[10px] text-ink-3 tracking-wider">
            PRIVACY · TERMS · COOKIES
          </p>
        </div>
      </div>
    </footer>
  );
}
