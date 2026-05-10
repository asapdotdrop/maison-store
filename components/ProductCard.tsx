"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const addToCart = useStore((s) => s.addToCart);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      ...product,
      selectedSize: product.sizes[0],
      selectedColor: product.colors[0],
      quantity: 1,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div
      className="group"
      onMouseEnter={() => { setHovered(true); setImgIdx(1); }}
      onMouseLeave={() => { setHovered(false); setImgIdx(0); }}
    >
      <Link href={`/product/${product.id}`} data-cursor="View">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[3/4] bg-[#111] mb-4">
          {/* Primary image */}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-[1.05]"
            style={{ opacity: imgIdx === 0 ? 1 : 0, transition: "opacity 0.4s ease, transform 0.7s ease" }}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {/* Hover image */}
          <Image
            src={product.images[1] || product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-[1.05]"
            style={{ opacity: imgIdx === 1 ? 1 : 0, transition: "opacity 0.4s ease, transform 0.7s ease" }}
            sizes="(max-width: 768px) 100vw, 33vw"
          />

          {/* Quick Add */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-0 left-0 right-0 font-mono text-[10px] tracking-[0.2em] uppercase py-3 transition-all duration-300"
            style={{
              transform: hovered ? "translateY(0)" : "translateY(100%)",
              opacity: hovered ? 1 : 0,
              backgroundColor: justAdded ? "#ff4500" : "#ffffff",
              color: "#080808",
            }}
          >
            {justAdded ? "Added ✓" : "Quick Add"}
          </button>
        </div>

        {/* Info */}
        <div className="space-y-1">
          <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-ink-3">
            {product.category}
          </p>
          <h3 className="font-fraunces text-[1rem] font-light text-ink group-hover:text-ink-2 transition-colors">
            {product.name}
          </h3>
          <p className="font-mono text-[13px] text-ink-2">${product.price.toLocaleString()}</p>
        </div>
      </Link>
    </div>
  );
}
