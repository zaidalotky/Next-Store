'use client'
import { useEffect, useState, useRef } from "react"
import ProductList from "./components/ProductList"
import FiltersSidebar from "./components/FiltersSidebar"
import { useRouter, useSearchParams } from "next/navigation";
import { Product } from "./types";

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(true);
  const scrollPosition = useRef(0);

  useEffect(() => {
  const categories = ["Electronics", "Clothing", "Books", "Home"];
  const data = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    price: Math.floor(Math.random() * 950) + 50,
    category: categories[i % categories.length],
  }));
  setProducts(data);
  
    const urlCategories = searchParams.getAll("category");
    const minPrice = Number(searchParams.get("minPrice")) || 0;
    const maxPrice = Number(searchParams.get("maxPrice")) || 1000;

    let initialFiltered = data;
    if (urlCategories.length > 0) {
      initialFiltered = initialFiltered.filter(p => urlCategories.includes(p.category));
    }

    initialFiltered = initialFiltered.filter(p => p.price >= minPrice && p.price <= maxPrice);
    setFilteredProducts(initialFiltered);
  }, []);

  const handleFilterChange = (
    newFilteredProducts: Product[],
    selectedCategories: string[],
    minPrice: number,
    maxPrice: number
  ) => {

    scrollPosition.current = window.scrollY;

    setFilteredProducts(newFilteredProducts);

    const params = new URLSearchParams();
    selectedCategories.forEach(c => params.append("category", c));
    params.set("minPrice", minPrice.toString());
    params.set("maxPrice", maxPrice.toString());

    router.replace(`/products?${params.toString()}`);

    // restore scroll position after short delay
    setTimeout(() => window.scrollTo(0, scrollPosition.current), 0);
  };

  return (
    <div className="flex min-h-screen">
      <FiltersSidebar
        allProducts={products}
        onFilterChange={handleFilterChange}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
      <section className={`flex-1 p-6 transition-all duration-500 ${isOpen ? "md:ml-80" : "ml-0"}`}>
        <h1 className="text-3xl font-bold mb-6">🛍 Products Page</h1>
        <ProductList products={filteredProducts} />
      </section>
    </div>
  );
}
