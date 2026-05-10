"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ChevronDown, Heart } from "lucide-react";
import { products } from "@/lib/products";
import { useStore } from "@/lib/store";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-[var(--line)]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 font-mono text-[11px] tracking-[0.15em] uppercase text-ink-2 hover:text-ink transition-colors"
      >
        {title}
        <ChevronDown size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        style={{
          maxHeight: open ? "400px" : "0",
          overflow: "hidden",
          opacity: open ? 1 : 0,
          transition: "max-height 0.35s cubic-bezier(0.22,1,0.36,1), opacity 0.3s ease",
        }}
      >
        <div className="pb-5 font-tight text-[13px] text-ink-3 leading-loose">{children}</div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const addToCart = useStore((s) => s.addToCart);

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <main className="pt-32 pb-24 text-center">
        <h1 className="font-fraunces text-4xl mb-6">Product not found.</h1>
        <Link href="/shop" className="font-mono text-[11px] tracking-widest uppercase text-accent hover:text-ink transition-colors">
          Back to Shop
        </Link>
      </main>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart({
      ...product,
      selectedSize: selectedSize || product.sizes[0],
      selectedColor: selectedColor || product.colors[0],
      quantity: qty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="pt-24 pb-24">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-10 font-mono text-[10px] tracking-widest uppercase text-ink-3">
          <Link href="/shop" className="hover:text-ink transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-ink-2">{product.category}</span>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        {/* Product layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 mb-24">
          {/* Image gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#0f0f0f]">
              {product.images.map((img, i) => (
                <Image
                  key={i}
                  src={img}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority={i === 0}
                  sizes="60vw"
                  style={{
                    opacity: activeImg === i ? 1 : 0,
                    transition: "opacity 0.5s ease",
                  }}
                />
              ))}
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative aspect-square overflow-hidden border transition-colors ${
                    activeImg === i ? "border-ink" : "border-[var(--line)] hover:border-ink-3"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="15vw" />
                </button>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div className="lg:pt-4">
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-3">
              {product.category}
            </p>
            <h1 className="font-fraunces text-[3rem] font-light leading-tight mb-4">
              {product.name}
            </h1>
            <p className="font-mono text-[1.4rem] text-ink-2 mb-6">${product.price.toLocaleString()}</p>

            <div className="h-[1px] bg-[var(--line)] mb-6" />

            <p className="font-fraunces italic text-[1.05rem] text-ink-2 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-widest uppercase text-ink-3">Size</span>
                <button className="font-mono text-[10px] tracking-widest uppercase text-ink-3 hover:text-accent transition-colors flex items-center gap-1">
                  Size Guide <ArrowRight size={10} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 font-mono text-[11px] border transition-colors ${
                      selectedSize === s
                        ? "bg-ink text-bg border-ink"
                        : "bg-transparent text-ink-2 border-[var(--line)] hover:border-ink-3"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div className="mb-8">
              <span className="font-mono text-[10px] tracking-widest uppercase text-ink-3 block mb-3">
                Color {selectedColor && `— ${selectedColor}`}
              </span>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    title={c}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColor === c ? "border-ink scale-110" : "border-transparent hover:border-ink-3"
                    }`}
                    style={{
                      backgroundColor:
                        c === "Black" || c === "Noir" ? "#1a1a1a"
                        : c === "White" || c === "Ivory" ? "#f5f1ea"
                        : c === "Cream" ? "#d4cebd"
                        : c === "Orange" ? "#ff4500"
                        : c === "Grey" || c === "Charcoal" ? "#8a8478"
                        : c === "Camel" || c === "Cognac" || c === "Sand" ? "#c9a84c"
                        : c === "Navy" ? "#1e3a5f"
                        : c === "Olive" ? "#556b2f"
                        : c === "Tortoise" ? "#6b4423"
                        : c === "Clear" ? "rgba(200,200,200,0.3)"
                        : "#888",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Qty */}
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-[10px] tracking-widest uppercase text-ink-3">Qty</span>
              <div className="flex items-center border border-[var(--line)]">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-3 text-ink-2 hover:text-ink transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="px-6 font-mono text-[13px]">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="px-4 py-3 text-ink-2 hover:text-ink transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 font-mono text-[12px] tracking-[0.2em] uppercase transition-all duration-300 mb-4 ${
                added ? "bg-accent text-ink" : "bg-ink text-bg hover:bg-accent hover:text-ink"
              }`}
            >
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </button>

            <button className="w-full flex items-center justify-center gap-2 py-3 font-mono text-[10px] tracking-[0.15em] uppercase text-ink-3 hover:text-ink transition-colors border border-[var(--line)] hover:border-ink-3">
              <Heart size={12} /> Add to Wishlist
            </button>

            {/* Accordion */}
            <div className="mt-10 space-y-0">
              <Accordion title="Materials & Care">
                Made from the finest materials sourced from certified Italian and Japanese mills.
                Dry clean recommended. Store hanging in a cool, dry place.
              </Accordion>
              <Accordion title="Shipping & Returns">
                Free shipping on orders over $200. Standard delivery 3-5 business days.
                Express available. 30-day returns on unworn items with tags attached.
              </Accordion>
              <Accordion title="Size & Fit">
                This piece runs true to size with a relaxed, contemporary fit.
                Our model is 5&apos;10&quot; and wears size S. For a closer fit, size down.
              </Accordion>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section>
            <ScrollReveal>
              <h2 className="font-fraunces text-[clamp(2rem,5vw,4rem)] font-light mb-10">
                You might also like.
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ScrollReveal key={p.id} delay={i * 0.08}>
                  <ProductCard product={p} />
                </ScrollReveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
