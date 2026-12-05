"use client";

// ProductList is a Client Component because it uses useState
// to filter products by search text and category in the browser.
import { useState } from "react";
import { Product } from "@/types";
import ProductCard from "@/components/ProductCard";

interface ProductListProps {
  products: Product[];
  initialCategory?: string;
}

const categories = ["All", "Electronics", "Clothing", "Accessories", "Home"];

export default function ProductList({
  products,
  initialCategory = "All",
}: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  // Filter products using simple, readable if conditions
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase().trim());

    if (matchesCategory && matchesSearch) {
      return true;
    }

    return false;
  });

  return (
    <div>
      {/* Search and Category Filter Controls */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products by name..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none sm:max-w-xs"
        />

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={
                  isSelected
                    ? "rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
                    : "rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
                }
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid or Empty Message */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
          <p className="text-gray-600">
            No products matched your search. Try another keyword or category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
