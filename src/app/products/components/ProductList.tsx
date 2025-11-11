'use client'
import { Product } from "../types";

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  if (!products.length) {
    return (
      <p className="text-gray-300 text-center mt-10 text-lg backdrop-blur-md bg-white/5 py-4 px-6 rounded-2xl inline-block">
        No products found.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.map((p) => (
        <li
          key={p.id}
          className="relative overflow-hidden p-5 rounded-2xl 
            bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl 
            border border-white/20 shadow-[0_8px_32px_rgba(31,38,135,0.3)]
            hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] 
            transition-all duration-300 hover:-translate-y-1"
        >
          {/* Light Glow Accent */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-20 pointer-events-none" />

          {/* Content */}
          <div className="relative z-10">
            <h2 className="font-bold text-xl text-white mb-2 tracking-wide">
              {p.name}
            </h2>
            <p className="text-sm text-gray-300 mb-3">{p.category}</p>

            <div className="flex items-center justify-between mt-4">
              <span className="text-lg font-semibold text-cyan-300">
                ${p.price}
              </span>
              <button
                className="px-3 py-1.5 rounded-lg bg-gradient-to-r 
                from-cyan-500/30 to-blue-500/30 text-white text-sm font-medium
                border border-white/20 hover:from-cyan-400/40 hover:to-blue-400/40 
                backdrop-blur-md transition-all hover:scale-105"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
