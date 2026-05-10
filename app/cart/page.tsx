"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, Lock, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";

export default function CartPage() {
  const { cartItems, cartTotal, cartCount, removeFromCart, updateQuantity } = useStore();

  const suggested = products.slice(8, 12);
  const shipping = cartTotal >= 200 ? 0 : 15;
  const total = cartTotal + shipping;

  if (cartItems.length === 0) {
    return (
      <main className="pt-32 pb-24 min-h-screen">
        <div className="max-w-[1600px] mx-auto px-6 md:px-10">
          <div className="text-center py-16 mb-20">
            <ScrollReveal>
              <h1 className="font-fraunces italic text-[clamp(3rem,8vw,6rem)] font-light text-ink-2 mb-6">
                Your cart is empty.
              </h1>
              <p className="font-tight text-ink-3 mb-10">Looks like you haven&apos;t added anything yet.</p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-accent text-ink font-mono text-[11px] tracking-[0.2em] uppercase px-10 py-4 hover:bg-orange-600 transition-colors"
              >
                Start Shopping <ArrowRight size={14} />
              </Link>
            </ScrollReveal>
          </div>

          <ScrollReveal>
            <h2 className="font-fraunces text-[2rem] font-light mb-8">You might like these.</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {suggested.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.08}>
                <ProductCard product={p} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-24 min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <ScrollReveal>
          <h1 className="font-fraunces text-[clamp(2.5rem,6vw,5rem)] font-light mb-12">
            Your Cart ({cartCount})
          </h1>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
          {/* Cart items */}
          <div>
            <AnimatePresence>
              {cartItems.map((item, i) => (
                <motion.div
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex gap-6 py-8 border-b border-[var(--line)]"
                >
                  <Link href={`/product/${item.id}`} className="shrink-0">
                    <div className="relative w-[80px] h-[100px] bg-[#111] overflow-hidden">
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                        sizes="80px"
                      />
                    </div>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-ink-3 mb-1">
                          {item.category}
                        </p>
                        <h3 className="font-fraunces text-[1.1rem] font-light text-ink mb-1">
                          {item.name}
                        </h3>
                        <div className="flex gap-3 font-mono text-[10px] text-ink-3">
                          <span>Size: {item.selectedSize}</span>
                          <span>·</span>
                          <span>Color: {item.selectedColor}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                        className="text-ink-3 hover:text-ink transition-colors p-1 shrink-0"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-[var(--line)]">
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="px-3 py-2 text-ink-2 hover:text-ink transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-4 font-mono text-[12px] text-ink">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="px-3 py-2 text-ink-2 hover:text-ink transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <p className="font-mono text-[14px] text-ink">
                        ${(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="mt-6">
              <Link
                href="/shop"
                className="flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] uppercase text-ink-3 hover:text-accent transition-colors group"
              >
                <ArrowRight size={12} className="rotate-180 group-hover:-translate-x-1 transition-transform" />
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:sticky lg:top-28 h-fit">
            <ScrollReveal direction="right">
              <div className="border border-[var(--line)] p-8">
                <h2 className="font-fraunces text-2xl font-light mb-8">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between font-mono text-[12px] text-ink-2">
                    <span>Subtotal</span>
                    <span>${cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-mono text-[12px] text-ink-2">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? "text-accent" : ""}>
                      {shipping === 0 ? "Free" : `$${shipping}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="font-mono text-[9px] tracking-widest uppercase text-ink-3">
                      Add ${(200 - cartTotal).toLocaleString()} more for free shipping
                    </p>
                  )}
                  <div className="h-[1px] bg-[var(--line)]" />
                  <div className="flex justify-between font-mono text-[14px] text-ink font-medium">
                    <span>Total</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ backgroundColor: "#cc3800" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-accent text-ink font-mono text-[11px] tracking-[0.2em] uppercase py-4 mb-4 transition-colors"
                >
                  Proceed to Checkout
                </motion.button>

                <div className="flex items-center justify-center gap-2 font-mono text-[9px] tracking-widest uppercase text-ink-3 mb-6">
                  <Lock size={10} />
                  <span>Secure 256-bit SSL Encryption</span>
                </div>

                <div className="flex justify-center gap-3">
                  {["VISA", "MC", "AMEX", "PAYPAL"].map((card) => (
                    <div
                      key={card}
                      className="border border-[var(--line)] px-2 py-1 font-mono text-[8px] text-ink-3"
                    >
                      {card}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </main>
  );
}
