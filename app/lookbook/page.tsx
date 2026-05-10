"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

const editorialImages = [
  {
    src: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=80",
    caption: "Paris, January 2026",
    season: "SS 2026",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    caption: "Tokyo, February 2026",
    season: "SS 2026",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    caption: "New York, March 2026",
    season: "SS 2026",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    caption: "Milan, January 2026",
    season: "Resort 2026",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
    caption: "London, February 2026",
    season: "SS 2026",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800&q=80",
    caption: "Copenhagen, March 2026",
    season: "SS 2026",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80",
    caption: "Paris, April 2026",
    season: "SS 2026",
    span: "col-span-2 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80",
    caption: "Stockholm, March 2026",
    season: "Resort 2026",
    span: "col-span-1 row-span-1",
  },
];

export default function LookbookPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-end pb-20 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80"
          alt="Lookbook hero"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-4">
              Spring / Summer
            </p>
            <h1
              className="font-fraunces font-light text-ink leading-none mb-4"
              style={{ fontSize: "clamp(4rem, 14vw, 13rem)" }}
            >
              SS 2026
            </h1>
            <p className="font-fraunces italic text-[1.8rem] text-ink-2">
              The New Language
            </p>
          </motion.div>
        </div>
      </section>

      {/* Editorial intro */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 py-20">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="font-fraunces italic text-[1.6rem] text-ink-2 leading-relaxed mb-6">
              &ldquo;A collection about the quietness of power. The tension between structure and freedom.&rdquo;
            </p>
            <p className="font-tight text-[0.9rem] text-ink-3 leading-loose">
              Shot across Paris, Tokyo, New York, and Milan. Photographed by Elise Moreau.
              Styled by the MAISON. creative team. Each image is a sentence in a story
              about what it means to dress with intention.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Bento grid */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[300px] gap-3">
          {editorialImages.map((img, i) => (
            <ScrollReveal
              key={i}
              delay={i * 0.07}
              className={`${img.span} relative overflow-hidden group`}
            >
              <Image
                src={img.src}
                alt={img.caption}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="absolute bottom-0 left-0 right-0 p-6 z-10"
              >
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-accent mb-1">
                  {img.season}
                </p>
                <p className="font-fraunces italic text-[1rem] text-ink-2">{img.caption}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[var(--line)] py-20 text-center">
        <ScrollReveal>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-ink-3 mb-4">
            The Collection
          </p>
          <h2 className="font-fraunces text-[clamp(2.5rem,6vw,5rem)] font-light mb-8">
            Wear the story.
          </h2>
          <a
            href="/shop"
            className="inline-flex items-center gap-2 bg-ink text-bg font-mono text-[11px] tracking-[0.2em] uppercase px-10 py-4 hover:bg-accent hover:text-ink transition-colors"
          >
            Shop SS 2026
          </a>
        </ScrollReveal>
      </section>
    </main>
  );
}
