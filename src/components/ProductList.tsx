"use client";

import { useState } from "react";
import { Product } from "@/types";
import ProductCard from "@/components/ProductCard";

interface ProductListProps {
  products: Product[];
  initialCategory?: string;
  initialCollection?: string;
}

const categoryOptions = [
  "All Jewellery",
  "Rings",
  "Earrings",
  "Necklaces",
  "Bracelets",
  "Pendants",
  "Bangles",
  "Gifting Sets",
];

const materialOptions = ["All", "Gold", "Silver", "Diamond", "Pearl"];

const collectionLabels: Record<string, string> = {
  bridal: "The Bridal Edit",
  everyday: "Everyday Elegance",
  statement: "The Statement Collection",
  classics: "Timeless Classics",
  festive: "The Festive Edit",
  gifting: "The Gifting Collection",
};

export default function ProductList({
  products,
  initialCategory = "All Jewellery",
  initialCollection = "",
}: ProductListProps) {
  const normalizedInitialCategory = categoryOptions.includes(initialCategory)
    ? initialCategory
    : "All Jewellery";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    normalizedInitialCategory
  );
  const [selectedCollection, setSelectedCollection] =
    useState(initialCollection);
  const [selectedMaterial, setSelectedMaterial] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("bestselling");

  function clearAllFilters() {
    setSearchQuery("");
    setSelectedCategory("All Jewellery");
    setSelectedCollection("");
    setSelectedMaterial("All");
    setMinPrice("");
    setMaxPrice("");
    setInStockOnly(false);
    setSortBy("bestselling");
  }

  // Apply all filters together
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All Jewellery" ||
      product.category === selectedCategory;

    const matchesCollection =
      !selectedCollection || product.collection === selectedCollection;

    const matchesMaterial =
      selectedMaterial === "All" ||
      product.metal === selectedMaterial ||
      product.stone === selectedMaterial;

    const minVal = minPrice ? Number(minPrice) : 0;
    const maxVal = maxPrice ? Number(maxPrice) : Infinity;
    const matchesPrice = product.price >= minVal && product.price <= maxVal;

    const matchesAvailability = !inStockOnly || product.stock > 0;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase().trim());

    return (
      matchesCategory &&
      matchesCollection &&
      matchesMaterial &&
      matchesPrice &&
      matchesAvailability &&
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
    if (sortBy === "newest") {
      return Number(b._id) - Number(a._id);
    }
    // bestselling
    return (b.numReviews ?? 0) - (a.numReviews ?? 0);
  });

  return (
    <div>
      {/* Category Navigation Pills */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-[#E7DDD2] pb-5">
        {categoryOptions.map((category) => {
          const isActive = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={
                isActive
                  ? "rounded-full bg-[#30251F] px-4 py-2 text-xs font-semibold tracking-wide text-[#F8F3ED] transition-colors"
                  : "rounded-full border border-[#E7DDD2] bg-[#FFFCF8] px-4 py-2 text-xs font-medium text-[#30251F] transition-colors hover:border-[#B89565] hover:bg-[#E9D8C5]/40"
              }
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Search, Count & Sort Bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search jewellery by name..."
            className="w-full rounded-lg border border-[#E7DDD2] bg-[#FFFCF8] px-4 py-2.5 text-sm text-[#30251F] placeholder-[#8D7C6E] focus:border-[#B89565] focus:outline-none sm:max-w-xs"
          />

          <span className="hidden text-xs font-medium text-[#7A6A5E] sm:inline">
            Showing {sortedProducts.length} of {products.length} pieces
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <label htmlFor="sort-select" className="text-xs text-[#7A6A5E]">
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-[#E7DDD2] bg-[#FFFCF8] px-3 py-2 text-xs font-semibold text-[#30251F] focus:border-[#B89565] focus:outline-none"
          >
            <option value="bestselling">Bestselling</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Active Collection Banner Pill (if navigated from /collections) */}
      {selectedCollection && (
        <div className="mb-6 flex items-center justify-between rounded-xl border border-[#E7DDD2] bg-[#E9D8C5]/45 px-4 py-2.5 text-sm">
          <span>
            Curated Edit:{" "}
            <strong className="font-serif-luxury text-base text-[#30251F]">
              {collectionLabels[selectedCollection] || selectedCollection}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => setSelectedCollection("")}
            className="text-xs font-semibold text-[#B89565] hover:underline"
          >
            Show All Collections
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Left Sidebar Filters */}
        <aside className="h-fit rounded-xl border border-[#E7DDD2] bg-[#FFFCF8] p-5 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E7DDD2] pb-3">
            <h2 className="font-serif-luxury text-xl font-semibold text-[#30251F]">
              Filters
            </h2>
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-semibold text-[#B89565] hover:underline"
            >
              Clear All
            </button>
          </div>

          {/* Price Range Inputs */}
          <div className="mt-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#7A6A5E] uppercase">
              Price Range (INR)
            </h3>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <input
                type="number"
                min={0}
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min ₹"
                className="w-full rounded-lg border border-[#E7DDD2] bg-white px-2.5 py-1.5 text-xs text-[#30251F] focus:border-[#B89565] focus:outline-none"
              />
              <input
                type="number"
                min={0}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max ₹"
                className="w-full rounded-lg border border-[#E7DDD2] bg-white px-2.5 py-1.5 text-xs text-[#30251F] focus:border-[#B89565] focus:outline-none"
              />
            </div>
          </div>

          {/* Material Filter */}
          <div className="mt-5 border-t border-[#E7DDD2] pt-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#7A6A5E] uppercase">
              Material
            </h3>
            <div className="mt-2.5 space-y-2">
              {materialOptions.map((material) => (
                <label
                  key={material}
                  className="flex cursor-pointer items-center gap-2 text-sm text-[#30251F]"
                >
                  <input
                    type="radio"
                    name="material"
                    checked={selectedMaterial === material}
                    onChange={() => setSelectedMaterial(material)}
                    className="accent-[#B89565]"
                  />
                  <span>{material}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Availability Filter */}
          <div className="mt-5 border-t border-[#E7DDD2] pt-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#7A6A5E] uppercase">
              Availability
            </h3>
            <label className="mt-2.5 flex cursor-pointer items-center gap-2 text-sm text-[#30251F]">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#B89565]"
              />
              <span>In Stock Only</span>
            </label>
          </div>
        </aside>

        {/* Responsive Product Grid (Mobile 2 cols, Tablet/Desktop 3 cols) */}
        <div className="lg:col-span-3">
          {sortedProducts.length === 0 ? (
            <div className="rounded-xl border border-[#E7DDD2] bg-[#FFFCF8] p-12 text-center">
              <p className="text-sm text-[#7A6A5E]">
                No jewellery pieces matched your selected filters.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-4 rounded-lg bg-[#30251F] px-5 py-2 text-xs font-semibold text-[#F8F3ED] hover:bg-[#B89565]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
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
