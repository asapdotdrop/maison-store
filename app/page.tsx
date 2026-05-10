"use client";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";

const MARQUEE_ITEMS = [
  "New Arrivals","✦","Free Shipping Over $200","✦",
  "SS 2026","✦","Luxury Redefined","✦",
  "New Arrivals","✦","Free Shipping Over $200","✦",
  "SS 2026","✦","Luxury Redefined","✦",
];

const collections = [
  { title: "Women",       image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80", href: "/shop" },
  { title: "Men",         image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80", href: "/shop" },
  { title: "Accessories", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",  href: "/shop" },
];

function HeroHeadline({ mounted }: { mounted: boolean }) {
  const lines = [
    { text: "Wear",        italic: false },
    { text: "the",         italic: true  },
    { text: "difference.", italic: false },
  ];
  return (
    <div>
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden">
          <div
            className={`block font-fraunces font-extralight leading-[0.92] text-ink ${line.italic ? "italic" : ""}`}
            style={{
              fontSize: "clamp(3rem, 7vw, 7.5rem)",
              transform: mounted ? "translateY(0)" : "translateY(110%)",
              transition: `transform 1.2s cubic-bezier(0.22,1,0.36,1) ${i * 0.15}s`,
            }}
          >
            {line.text}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const [mounted, setMounted] = useState(true);
  const editorialRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: editorialRef, offset: ["start end", "end start"] });
  const editorialY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  useEffect(() => { setMounted(true); }, []);

  const fadeIn = (delay = 0): React.CSSProperties => ({
    opacity:   mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(18px)",
    transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
  });

  return (
    <main>
      {/* ── HERO — full-bleed video ── */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">

        {/* Background video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.55)" }}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/60 via-transparent to-transparent pointer-events-none" />

        {/* Content — sits above video, pushed below nav */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-10 pt-20 pb-16">
          <p className="font-mono text-[10px] tracking-[0.35em] uppercase text-accent mb-6" style={fadeIn(0.2)}>
            SS 2026 Collection
          </p>

          <HeroHeadline mounted={mounted} />

          <p
            className="font-fraunces italic text-[1.15rem] md:text-[1.35rem] text-ink-2 mt-6 mb-10 max-w-[480px] leading-relaxed"
            style={fadeIn(0.6)}
          >
            Luxury redefined for the generation that refuses to conform.
          </p>

          <div className="flex items-center gap-6 flex-wrap" style={fadeIn(0.8)}>
            <Link
              href="/shop"
              data-cursor="Shop"
              className="group relative overflow-hidden rounded-full border border-ink/60 px-9 py-3.5 font-mono text-[11px] tracking-[0.2em] uppercase text-ink hover:border-accent transition-colors"
            >
              <span className="relative z-10">Shop Collection</span>
              <span className="absolute inset-0 rounded-full bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </Link>
            <Link
              href="/lookbook"
              data-cursor="Look"
              className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-ink-2 hover:text-accent transition-colors group"
            >
              View Lookbook
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          style={fadeIn(1.4)}
        >
          <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-ink-3">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] h-8 bg-ink-3"
          />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <section className="bg-bg border-y border-[var(--line)] py-5 overflow-hidden">
        <div className="flex whitespace-nowrap">
          <div className="flex animate-marquee">
            {MARQUEE_ITEMS.map((item, i) => (
              <span key={i} className={`font-fraunces italic text-[2.2rem] md:text-[3.2rem] leading-none mx-6 ${item === "✦" ? "text-accent" : "text-ink-2"}`}>
                {item}
              </span>
            ))}
          </div>
          <div className="flex animate-marquee-2" aria-hidden>
            {MARQUEE_ITEMS.map((item, i) => (
              <span key={i} className={`font-fraunces italic text-[2.2rem] md:text-[3.2rem] leading-none mx-6 ${item === "✦" ? "text-accent" : "text-ink-2"}`}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED COLLECTIONS ── */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 py-24">
        <ScrollReveal>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-3">Collections</p>
          <h2 className="font-fraunces text-[clamp(2.5rem,6vw,5rem)] font-light leading-tight mb-14">
            Shop by category.
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {collections.map((col, i) => (
            <ScrollReveal key={col.title} delay={i * 0.1}>
              <Link href={col.href} data-cursor="Explore" className="group block relative overflow-hidden aspect-[3/4]">
                <Image src={col.image} alt={col.title} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" sizes="33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <h3 className="font-fraunces text-3xl font-light text-ink mb-3">{col.title}</h3>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── TRENDING PRODUCTS ── */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 py-16">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-3">This Season</p>
              <h2 className="font-fraunces text-[clamp(2.5rem,6vw,5rem)] font-light leading-tight">Trending now.</h2>
            </div>
            <Link href="/shop" className="hidden md:flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] uppercase text-ink-2 hover:text-accent transition-colors group">
              View All <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.08}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── EDITORIAL STORY ── */}
      <section ref={editorialRef} className="max-w-[1600px] mx-auto px-6 md:px-10 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <div className="relative h-[70vw] lg:h-[600px] overflow-hidden">
              <motion.div style={{ y: editorialY }} className="absolute inset-[-10%]">
                <Image
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=80"
                  alt="MAISON editorial"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </motion.div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.15}>
            <div className="lg:pl-12">
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-8">The MAISON. Story</p>
              <blockquote className="font-fraunces italic text-[clamp(1.6rem,3.5vw,2.8rem)] font-light leading-tight text-ink mb-8">
                &ldquo;Fashion is not just clothing. It&apos;s the language of identity.&rdquo;
              </blockquote>
              <p className="font-tight text-[0.95rem] text-ink-3 leading-loose mb-8">
                MAISON. was born from a conviction that luxury should feel personal — not defined by heritage alone,
                but by intention. Each piece is designed with obsessive attention to how clothing moves, drapes,
                and makes you feel when you walk into a room.
              </p>
              <p className="font-tight text-[0.95rem] text-ink-3 leading-loose mb-10">
                We work with the finest mills in Italy, Japan, and Portugal. We produce two collections per year.
                We never rush. Because we believe the future of luxury isn&apos;t about more — it&apos;s about better.
              </p>
              <Link href="/about" className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-ink hover:text-accent transition-colors group">
                Read More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="border-t border-[var(--line)] py-28 text-center px-6">
        <ScrollReveal>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-6">Inner Circle</p>
          <h2 className="font-fraunces text-[clamp(3rem,8vw,7rem)] font-light leading-tight mb-4">
            Join the inner circle.
          </h2>
          <p className="font-fraunces italic text-ink-2 text-xl mb-10">
            Early access, exclusive drops, no noise.
          </p>
          <form className="flex justify-center max-w-md mx-auto mb-5" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-transparent border border-[var(--line)] border-r-0 px-5 py-4 font-mono text-[12px] text-ink placeholder-ink-3 outline-none focus:border-ink-3 transition-colors"
            />
            <button
              type="submit"
              className="bg-accent text-ink font-mono text-[11px] tracking-[0.2em] uppercase px-8 py-4 hover:bg-orange-600 transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="font-mono text-[9px] tracking-widest uppercase text-ink-3">
            No spam. Unsubscribe anytime.
          </p>
        </ScrollReveal>
      </section>
    </main>
  );
}
