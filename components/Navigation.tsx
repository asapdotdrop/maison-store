"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, X, Menu } from "lucide-react";
import { useStore } from "@/lib/store";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function FlipLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group relative overflow-hidden inline-block h-5">
      <span className="flex flex-col transition-transform duration-300 group-hover:-translate-y-1/2">
        <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-ink-2 leading-5 group-hover:text-ink transition-colors">
          {label}
        </span>
        <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-accent leading-5">
          {label}
        </span>
      </span>
    </Link>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cartCount = useStore((s) => s.cartCount);
  const pathname = usePathname();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 mix-blend-difference"
        style={{
          backdropFilter: scrolled ? "blur(20px)" : "none",
          backgroundColor: scrolled ? "rgba(8,8,8,0.7)" : "transparent",
          transition: "background-color 0.4s, backdrop-filter 0.4s",
        }}
      >
        <nav className="flex items-center justify-between px-6 md:px-10 h-16">
          {/* Logo */}
          <Link href="/" className="font-fraunces text-[1.3rem] tracking-[0.12em] text-ink font-light">
            MAISON.
          </Link>

          {/* Center nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <FlipLink key={link.href} href={link.href} label={link.label} />
            ))}
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            <button
              data-cursor="Search"
              className="text-ink-2 hover:text-ink transition-colors p-1"
              aria-label="Search"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <Link
              href="/cart"
              data-cursor="Cart"
              className="relative text-ink-2 hover:text-ink transition-colors p-1"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {mounted && cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-accent text-ink text-[9px] font-mono w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>
            <button
              className="md:hidden text-ink-2 hover:text-ink transition-colors p-1"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-bg flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between px-6 h-16">
              <Link href="/" className="font-fraunces text-[1.3rem] tracking-[0.12em]">
                MAISON.
              </Link>
              <button onClick={() => setMobileOpen(false)} className="text-ink-2">
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-8 px-8 pt-12">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    className="font-fraunces text-4xl font-light text-ink hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
