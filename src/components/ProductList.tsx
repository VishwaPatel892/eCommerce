"use client";

import { useState } from "react";
import { Product } from "@/types";
import { formatINR } from "@/lib/formatPrice";
import ProductCard from "@/components/ProductCard";

interface ProductListProps {
  products: Product[];
  initialCategory?: string;
}

const categories = ["All", "Rings", "Necklaces", "Earrings", "Bracelets", "Sets"];
const metals = ["All", "Gold", "Platinum", "Rose Gold", "Silver"];
const stones = ["All", "Diamond", "Moissanite", "Pearl"];

export default function ProductList({
  products,
  initialCategory = "All",
}: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedMetal, setSelectedMetal] = useState("All");
  const [selectedStone, setSelectedStone] = useState("All");
  const [maxPrice, setMaxPrice] = useState(250000);
  const [sortBy, setSortBy] = useState("popularity");

  function clearAllFilters() {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedMetal("All");
    setSelectedStone("All");
    setMaxPrice(250000);
    setSortBy("popularity");
  }

  // Filter products by category, metal, stone, price, and search text
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesMetal =
      selectedMetal === "All" || (product.metal || "Gold") === selectedMetal;
    const matchesStone =
      selectedStone === "All" || (product.stone || "Diamond") === selectedStone;
    const matchesPrice = product.price <= maxPrice;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase().trim());

    return (
      matchesCategory &&
      matchesMetal &&
      matchesStone &&
      matchesPrice &&
      matchesSearch
    );
  });

  // Sort filtered products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") {
      return a.price - b.price;
    }
    if (sortBy === "price-desc") {
      return b.price - a.price;
    }
    return (b.numReviews ?? 0) - (a.numReviews ?? 0);
  });

  return (
    <div>
      {/* Top Bar: Search + Sort */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search rings, earrings, necklaces..."
          className="w-full rounded-full border border-[#D8CBB8] bg-white px-4 py-2 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none sm:max-w-xs"
        />

        <div className="flex items-center gap-2 text-sm text-[#6B5B50]">
          <span>Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-[#D8CBB8] bg-white px-3 py-1.5 text-sm font-medium text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
          >
            <option value="popularity">Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Left Sidebar Filters */}
        <aside className="h-fit rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-5 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E8DDD0] pb-3">
            <h2 className="font-serif-luxury text-xl font-semibold text-[#2C221E]">
              Filters
            </h2>
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-medium text-[#6E4E37] hover:underline"
            >
              Clear All
            </button>
          </div>

          {/* Category Filter */}
          <div className="mt-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#6B5B50] uppercase">
              Category
            </h3>
            <div className="mt-2 space-y-1.5">
              {categories.map((category) => (
                <label
                  key={category}
                  className="flex cursor-pointer items-center gap-2 text-sm text-[#4A3B32]"
                >
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === category}
                    onChange={() => setSelectedCategory(category)}
                    className="accent-[#6E4E37]"
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="mt-5 border-t border-[#E8DDD0] pt-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#6B5B50] uppercase">
              Price Range
            </h3>
            <input
              type="range"
              min={50000}
              max={250000}
              step={10000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-3 w-full accent-[#6E4E37]"
            />
            <div className="mt-1 flex justify-between text-xs text-[#7A6A5E]">
              <span>₹0</span>
              <span>Up to {formatINR(maxPrice)}</span>
            </div>
          </div>

          {/* Metal Filter */}
          <div className="mt-5 border-t border-[#E8DDD0] pt-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#6B5B50] uppercase">
              Metal
            </h3>
            <div className="mt-2 space-y-1.5">
              {metals.map((metal) => (
                <label
                  key={metal}
                  className="flex cursor-pointer items-center gap-2 text-sm text-[#4A3B32]"
                >
                  <input
                    type="radio"
                    name="metal"
                    checked={selectedMetal === metal}
                    onChange={() => setSelectedMetal(metal)}
                    className="accent-[#6E4E37]"
                  />
                  <span>{metal}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Stone Filter */}
          <div className="mt-5 border-t border-[#E8DDD0] pt-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#6B5B50] uppercase">
              Stone
            </h3>
            <div className="mt-2 space-y-1.5">
              {stones.map((stone) => (
                <label
                  key={stone}
                  className="flex cursor-pointer items-center gap-2 text-sm text-[#4A3B32]"
                >
                  <input
                    type="radio"
                    name="stone"
                    checked={selectedStone === stone}
                    onChange={() => setSelectedStone(stone)}
                    className="accent-[#6E4E37]"
                  />
                  <span>{stone}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {sortedProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-10 text-center">
              <p className="text-[#6B5B50]">
                No jewels matched your selected filters.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-4 rounded-full bg-[#6E4E37] px-5 py-2 text-sm font-medium text-white hover:bg-[#593D2A]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {sortedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
