'use client'
import { useState, useEffect } from "react";
import { Sliders, Tag, RefreshCw, X, Filter } from "lucide-react";
import { FiltersSidebarProps } from "../types";
import { useRouter } from "next/navigation"; // 

export default function FiltersSidebar({
  allProducts,
  onFilterChange,
  isOpen,
  setIsOpen
}: FiltersSidebarProps) {
  const categories = Array.from(new Set(allProducts.map(p => p.category)));
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [isFiltering, setIsFiltering] = useState(false);

  const router = useRouter();

  useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const urlCategories = params.getAll("category");
  const min = Number(params.get("minPrice")) || 0;
  const max = Number(params.get("maxPrice")) || 1000;

  setSelectedCategories(urlCategories);
  setMinPrice(min);
  setMaxPrice(max);
}, []);



  useEffect(() => {
    if (!isOpen) return;
    setIsFiltering(true);
    const timer = setTimeout(() => {
      let filtered = allProducts;
      if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.category));
      }
      filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);
      onFilterChange(filtered, selectedCategories, minPrice, maxPrice);
      setIsFiltering(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [selectedCategories, minPrice, maxPrice, allProducts, onFilterChange, isOpen]);

  const colorMap: Record<string, string> = {
    Electronics: "from-blue-500/30 to-blue-700/20 text-blue-100",
    Clothing: "from-pink-500/30 to-pink-700/20 text-pink-100",
    Books: "from-green-500/30 to-green-700/20 text-green-100",
    Home: "from-yellow-500/30 to-yellow-700/20 text-yellow-100",
  };

  const clearFiltering = () => {
    setSelectedCategories([]);
    setMinPrice(0);
    setMaxPrice(1000);
    onFilterChange(allProducts, [], 0, 1000);
    router.replace("/products");
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-6 left-6 z-50 p-3 rounded-full 
          bg-white/10 backdrop-blur-lg border border-white/20 
          shadow-lg hover:scale-105 transition-all"
        >
          <Filter className="w-6 h-6 text-white" />
        </button>
      )}

      <aside
        className={`fixed top-0 left-0 h-screen md:w-80 w-72 p-6 z-40
        bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl 
        border border-white/20 shadow-[0_8px_32px_rgba(31,38,135,0.37)]
        rounded-r-3xl flex flex-col gap-8 transition-transform duration-500 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-extrabold text-white drop-shadow-sm">Filters</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {isFiltering && (
          <div className="flex items-center gap-2 text-xs text-gray-300 animate-pulse">
            <div className="w-3 h-3 border-2 border-gray-400 border-t-blue-500 rounded-full animate-spin" />
            <span>Updating</span>
          </div>
        )}

        {/* Categories */}
        <div className="bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-md border border-white/10 p-5 rounded-2xl flex flex-col gap-3 shadow-lg">
          <div className="flex items-center gap-2 mb-2 text-gray-100">
            <Tag className="w-5 h-5 opacity-80" />
            <h3 className="font-semibold text-lg">Categories</h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map(category => {
              const gradient = colorMap[category] || "from-gray-500/30 to-gray-700/20 text-gray-100";
              const isSelected = selectedCategories.includes(category);

              const params = new URLSearchParams();
              params.append("category", category);

              return (
                <button
                  key={category}
                  onMouseEnter={() => router.prefetch(`/products?${params.toString()}`)} // 🚀 prefetch
                  onClick={() =>
                    setSelectedCategories(prev =>
                      isSelected ? prev.filter(c => c !== category) : [...prev, category]
                    )
                  }
                  className={`px-3 py-2 rounded-xl text-sm font-medium bg-gradient-to-br ${gradient}
                    hover:scale-105 transition-all duration-200 
                    ${isSelected ? "ring-2 ring-white/70 shadow-lg" : "opacity-80 hover:opacity-100"}`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Range */}
        <div className="bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-lg flex flex-col gap-4">
          <div className="flex items-center gap-2 text-gray-100">
            <Sliders className="w-5 h-5 opacity-80" />
            <h3 className="font-semibold text-lg">Price Range</h3>
          </div>

          <div className="flex justify-between text-sm text-gray-300">
            <span>${minPrice}</span>
            <span>${maxPrice}</span>
          </div>

          <div className="relative h-3 w-full">
            <div className="absolute h-3 w-full rounded bg-white/10"></div>
            <div
              className="absolute h-3 rounded bg-gradient-to-r from-blue-400/80 to-cyan-400/60"
              style={{
                left: `${(minPrice / 1000) * 100}%`,
                right: `${100 - (maxPrice / 1000) * 100}%`,
              }}
            ></div>

            <input
              type="range"
              min={0}
              max={1000}
              value={minPrice}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val <= maxPrice) setMinPrice(val);
              }}
              className="absolute w-full h-3 bg-transparent appearance-none cursor-pointer"
              style={{ zIndex: 10 }}
            />
            <input
              type="range"
              min={0}
              max={1000}
              value={maxPrice}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val >= minPrice) setMaxPrice(val);
              }}
              className="absolute w-full h-3 bg-transparent appearance-none cursor-pointer"
              style={{ zIndex: 20 }}
            />
          </div>
        </div>

        {/* Clear Filters */}
        <button
          onClick={clearFiltering}
          className="mt-auto flex items-center justify-center gap-2 px-4 py-3 w-full 
            bg-gradient-to-r from-pink-500/70 to-red-500/60 text-white font-semibold 
            rounded-xl hover:scale-105 transition-all hover:shadow-[0_0_20px_rgba(255,80,120,0.4)]"
        >
          <RefreshCw className="w-4 h-4" />
          Clear Filters
        </button>
      </aside>
    </>
  );
}
