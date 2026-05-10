"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

const values = [
  {
    num: "01",
    title: "Quality",
    description:
      "We source only from certified mills and artisan ateliers. Every seam is pressed twice. Every button is hand-sewn. There are no shortcuts here.",
  },
  {
    num: "02",
    title: "Sustainability",
    description:
      "Deadstock fabrics, natural dyes, zero-waste pattern-cutting. We believe luxury and responsibility are not opposites — they're the same intention.",
  },
  {
    num: "03",
    title: "Identity",
    description:
      "We don't design for trends. We design for people who already know who they are, and want their wardrobe to say it more clearly.",
  },
];

const team = [
  {
    name: "Élise Moreau",
    title: "Creative Director",
    quote: "Clothes should feel like armor. Beautiful, weightless armor.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
  },
  {
    name: "Julian Park",
    title: "Head of Design",
    quote: "Every silhouette begins with a question: what does confidence feel like?",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
  },
  {
    name: "Naomi Kessler",
    title: "Head of Materials",
    quote: "The fabric is the first sentence. Get it wrong and nothing else matters.",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 max-w-[1600px] mx-auto px-6 md:px-10">
        <ScrollReveal>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-6">
            Our Story
          </p>
        </ScrollReveal>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-fraunces font-light leading-[0.92] text-ink"
            style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
          >
            We don&apos;t follow
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-fraunces italic font-light leading-[0.92] text-ink"
            style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
          >
            fashion.
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="font-fraunces font-light leading-[0.92] text-ink-2"
            style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
          >
            We set the language.
          </motion.h1>
        </div>
      </section>

      {/* Story image */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 mb-24">
        <ScrollReveal>
          <div className="relative h-[60vw] max-h-[700px] w-full overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80"
              alt="MAISON atelier"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-bg/40 to-transparent" />
          </div>
        </ScrollReveal>
      </section>

      {/* Story text */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ScrollReveal>
            <p
              className="font-fraunces text-[1.7rem] leading-relaxed font-light text-ink-2"
              style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}
            >
              MAISON. was founded in 2018 in a small studio on the 11th arrondissement of Paris.
              The founding question was simple:{" "}
              <span className="text-accent">why does luxury so often feel like a performance?</span>
            </p>
          </ScrollReveal>
          <div className="space-y-6">
            <ScrollReveal delay={0.1}>
              <p className="font-tight text-[0.95rem] text-ink-3 leading-loose">
                We set out to build something different. A brand where the craftsmanship is invisible —
                felt but not seen. Where the price reflects material and labor, not a logo.
                Where every piece is designed to last fifteen years, not fifteen minutes.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="font-tight text-[0.95rem] text-ink-3 leading-loose">
                Today we work with 12 family-run mills across Italy, Japan, and Portugal.
                We produce two collections per year. We never discount. We never rush.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="font-tight text-[0.95rem] text-ink-3 leading-loose">
                MAISON. exists for people who have stopped chasing trends and started building
                a wardrobe that reflects who they actually are. This is fashion as identity.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#0d0d0d] py-24 mb-0">
        <div className="max-w-[1600px] mx-auto px-6 md:px-10">
          <ScrollReveal>
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-4">
              What We Believe
            </p>
            <h2 className="font-fraunces text-[clamp(2.5rem,6vw,5rem)] font-light mb-14">
              Our values.
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((v, i) => (
              <ScrollReveal key={v.num} delay={i * 0.12}>
                <div className="border-t border-[var(--line)] pt-8">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-accent mb-4">{v.num}</p>
                  <h3 className="font-fraunces text-[2rem] font-light mb-4">{v.title}</h3>
                  <p className="font-tight text-[0.9rem] text-ink-3 leading-loose">{v.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 py-24">
        <ScrollReveal>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-4">
            The People
          </p>
          <h2 className="font-fraunces text-[clamp(2.5rem,6vw,5rem)] font-light mb-14">
            Our team.
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {team.map((member, i) => (
            <ScrollReveal key={member.name} delay={i * 0.1}>
              <div className="group">
                <div className="relative aspect-[3/4] overflow-hidden mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    sizes="33vw"
                  />
                </div>
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-accent mb-1">
                  {member.title}
                </p>
                <h3 className="font-fraunces text-xl font-light mb-3">{member.name}</h3>
                <p className="font-fraunces italic text-[0.95rem] text-ink-3">
                  &ldquo;{member.quote}&rdquo;
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
}
