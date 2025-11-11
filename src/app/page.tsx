"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6">
      <h1 className="text-5xl font-bold mb-6">Welcome to My Shop 🛍</h1>
      <p className="text-gray-700 mb-6 text-center max-w-lg">
        Explore our wide range of products. Click below to see all products.
      </p>
      <Link
        href="/products"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Browse Products
      </Link>
    </main>
  );
}
