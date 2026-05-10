"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";

const CATEGORIES = ["All", "Women", "Men", "Accessories"] as const;
type Category = (typeof CATEGORIES)[number];

const SIZES = ["XS", "S", "M", "L", "XL"];
const COLORS = [
  { name: "Black", hex: "#1a1a1a" },
  { name: "White", hex: "#f5f1ea" },
  { name: "Cream", hex: "#d4cebd" },
  { name: "Orange", hex: "#ff4500" },
  { name: "Grey", hex: "#8a8478" },
];
const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Newest", value: "newest" },
];

export default function ShopPage() {
  const [category, setCategory] = useState<Category>("All");
  const [priceMax, setPriceMax] = useState(1500);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sort, setSort] = useState("featured");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (p.price > priceMax) return false;
      if (selectedSizes.length && !selectedSizes.some((s) => p.sizes.includes(s))) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "newest") list = [...list].reverse();
    return list;
  }, [category, priceMax, selectedSizes, selectedColors, sort]);

  const toggleSize = (s: string) =>
    setSelectedSizes((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const toggleColor = (c: string) =>
    setSelectedColors((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const clearFilters = () => {
    setCategory("All");
    setPriceMax(1500);
    setSelectedSizes([]);
    setSelectedColors([]);
  };

  const SidebarContent = () => (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-3 mb-4">Category</h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`block w-full text-left font-tight text-[13px] py-1.5 transition-colors ${
                category === cat ? "text-ink" : "text-ink-3 hover:text-ink-2"
              }`}
            >
              {category === cat && <span className="text-accent mr-2">→</span>}
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-3 mb-4">
          Price — Up to ${priceMax}
        </h3>
        <input
          type="range"
          min={0}
          max={1500}
          step={50}
          value={priceMax}
          onChange={(e) => setPriceMax(Number(e.target.value))}
          className="w-full accent-accent"
        />
        <div className="flex justify-between font-mono text-[10px] text-ink-3 mt-1">
          <span>$0</span>
          <span>$1,500</span>
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-3 mb-4">Size</h3>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => toggleSize(s)}
              className={`w-10 h-10 font-mono text-[11px] border transition-colors ${
                selectedSizes.includes(s)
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
      <div>
        <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-3 mb-4">Color</h3>
        <div className="flex gap-3">
          {COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => toggleColor(c.name)}
              title={c.name}
              className={`w-7 h-7 rounded-full transition-all ${
                selectedColors.includes(c.name) ? "ring-2 ring-offset-2 ring-offset-bg ring-ink" : ""
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Clear */}
      <button
        onClick={clearFilters}
        className="font-mono text-[10px] tracking-[0.15em] uppercase text-ink-3 hover:text-accent transition-colors flex items-center gap-1"
      >
        <X size={10} /> Clear Filters
      </button>
    </div>
  );

  return (
    <main className="pt-24 pb-24 min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        {/* Page header */}
        <ScrollReveal>
          <div className="mb-12">
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-3">
              SS 2026
            </p>
            <h1 className="font-fraunces text-[clamp(3rem,8vw,7rem)] font-light leading-tight">
              Shop.
            </h1>
          </div>
        </ScrollReveal>

        <div className="flex gap-10">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-[240px] shrink-0">
            <SidebarContent />
          </aside>

          {/* Main */}
          <div className="flex-1">
            {/* Sort bar */}
            <div className="flex items-center justify-between mb-8 border-b border-[var(--line)] pb-5">
              <p className="font-mono text-[11px] text-ink-3">
                {filtered.length} product{filtered.length !== 1 ? "s" : ""}
              </p>
              <div className="flex items-center gap-4">
                <button
                  className="lg:hidden flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-ink-2 hover:text-ink"
                  onClick={() => setSidebarOpen(true)}
                >
                  <SlidersHorizontal size={14} /> Filter
                </button>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-transparent border border-[var(--line)] font-mono text-[11px] text-ink-2 px-3 py-2 outline-none hover:border-ink-3 transition-colors"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value} className="bg-bg">
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Product grid */}
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
              <div className="text-center py-24">
                <p className="font-fraunces italic text-2xl text-ink-3 mb-4">No products match your filters.</p>
                <button onClick={clearFilters} className="font-mono text-[11px] tracking-widest uppercase text-accent hover:text-ink transition-colors">
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              className="fixed left-0 top-0 bottom-0 w-72 bg-bg z-50 p-8 overflow-y-auto lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-fraunces text-xl">Filters</h2>
                <button onClick={() => setSidebarOpen(false)} className="text-ink-3">
                  <X size={20} />
                </button>
              </div>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
