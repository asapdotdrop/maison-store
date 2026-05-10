"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, AtSign } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

function FloatingInput({
  label,
  type = "text",
  required,
  className = "",
}: {
  label: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  return (
    <div className={`relative ${className}`}>
      <label
        className={`absolute left-4 transition-all duration-200 pointer-events-none font-mono text-[10px] tracking-widest uppercase ${
          focused || value
            ? "top-2 text-[8px] text-accent"
            : "top-1/2 -translate-y-1/2 text-ink-3 text-[10px]"
        }`}
      >
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full bg-transparent border border-[var(--line)] px-4 pt-6 pb-3 font-tight text-[13px] text-ink outline-none focus:border-ink-3 transition-colors"
      />
    </div>
  );
}

function FloatingTextarea({ label }: { label: string }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  return (
    <div className="relative">
      <label
        className={`absolute left-4 transition-all duration-200 pointer-events-none font-mono text-[10px] tracking-widest uppercase ${
          focused || value ? "top-2 text-[8px] text-accent" : "top-4 text-ink-3 text-[10px]"
        }`}
      >
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={6}
        className="w-full bg-transparent border border-[var(--line)] px-4 pt-8 pb-3 font-tight text-[13px] text-ink outline-none focus:border-ink-3 transition-colors resize-none"
      />
    </div>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="pt-28 pb-24 min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div className="lg:sticky lg:top-28">
            <ScrollReveal>
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-6">
                Get in Touch
              </p>
              <h1
                className="font-fraunces font-light leading-[0.9] mb-8 text-ink"
                style={{ fontSize: "clamp(4rem, 10vw, 9rem)" }}
              >
                Let&apos;s talk.
              </h1>
              <p className="font-fraunces italic text-ink-2 text-xl leading-relaxed mb-12 max-w-md">
                Have an idea? A collaboration? Just want to say hello?
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[var(--line)] flex items-center justify-center">
                    <Mail size={14} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] tracking-widest uppercase text-ink-3 mb-0.5">Email</p>
                    <a href="mailto:hello@maisonstore.com" className="font-tight text-[13px] text-ink-2 hover:text-ink transition-colors">
                      hello@maisonstore.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[var(--line)] flex items-center justify-center">
                    <AtSign size={14} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] tracking-widest uppercase text-ink-3 mb-0.5">Instagram</p>
                    <a href="#" className="font-tight text-[13px] text-ink-2 hover:text-ink transition-colors">
                      @maisonstore
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[var(--line)] flex items-center justify-center">
                    <MapPin size={14} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] tracking-widest uppercase text-ink-3 mb-0.5">Locations</p>
                    <p className="font-tight text-[13px] text-ink-2">Paris · New York · Tokyo</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — Form */}
          <ScrollReveal delay={0.15}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-16 text-center"
              >
                <p className="font-fraunces italic text-4xl text-ink-2 mb-4">Message sent. ✦</p>
                <p className="font-tight text-ink-3">We&apos;ll be in touch within 24 hours.</p>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <FloatingInput label="First Name" required />
                  <FloatingInput label="Last Name" required />
                </div>
                <FloatingInput label="Email Address" type="email" required />
                <div className="relative">
                  <label className="absolute left-4 top-2 font-mono text-[8px] tracking-widest uppercase text-accent pointer-events-none">
                    Subject
                  </label>
                  <select className="w-full bg-bg border border-[var(--line)] px-4 pt-6 pb-3 font-tight text-[13px] text-ink-2 outline-none focus:border-ink-3 transition-colors appearance-none">
                    <option>General Inquiry</option>
                    <option>Press &amp; Media</option>
                    <option>Wholesale</option>
                    <option>Collaboration</option>
                    <option>Customer Support</option>
                  </select>
                </div>
                <FloatingTextarea label="Your Message" />
                <motion.button
                  type="submit"
                  whileHover={{ backgroundColor: "#cc3800" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-accent text-ink font-mono text-[11px] tracking-[0.2em] uppercase py-4 transition-colors"
                >
                  Send Message
                </motion.button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </main>
  );
}
