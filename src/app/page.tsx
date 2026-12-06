import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/products";

const collections = [
  { name: "Rings", image: "/images/jewellery/ring-pave-solitaire.jpg" },
  { name: "Necklaces", image: "/images/jewellery/necklace-marquise-pear.jpg" },
  { name: "Earrings", image: "/images/jewellery/earrings-marquise-pear.jpg" },
  { name: "Bracelets", image: "/images/jewellery/bracelet-classic-tennis.jpg" },
];

const instagramPhotos = [
  "/images/jewellery/hero-model.jpg",
  "/images/jewellery/earrings-pearl-drop.jpg",
  "/images/jewellery/ring-silk-solitaire.jpg",
  "/images/jewellery/necklace-solitaire-pendant.jpg",
  "/images/jewellery/earrings-diamond-studs.jpg",
];

// Async Server Component that loads featured jewels from MongoDB (or fallback)
async function FeaturedProducts() {
  await connection();
  const products = await getAllProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {featuredProducts.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Hero Banner */}
      <section className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E8DDD0] bg-[#EFE5D8] md:grid-cols-2">
        <div className="flex flex-col justify-center px-8 py-12 sm:px-12">
          <span className="font-serif-luxury text-sm font-semibold tracking-[0.25em] text-[#6E4E37] uppercase">
            AURELLE
          </span>
          <h1 className="font-serif-luxury mt-3 text-4xl leading-tight font-semibold text-[#2C221E] sm:text-5xl">
            An Edit of Extraordinary Jewels
          </h1>
          <p className="mt-3 text-base text-[#6B5B50]">
            Timeless. Elegant. Yours.
          </p>
          <div className="mt-7">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#6E4E37] px-6 py-3 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#593D2A]"
            >
              Explore Collection &rarr;
            </Link>
          </div>
        </div>

        <div className="relative min-h-[320px] md:min-h-[420px]">
          <Image
            src="/images/jewellery/hero-model.jpg"
            alt="AURELLE Fine Jewellery Model"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* Explore Our Collections */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="font-serif-luxury text-3xl font-semibold text-[#2C221E]">
            Explore Our Collections
          </h2>
          <Link
            href="/collections"
            className="text-sm font-medium text-[#6E4E37] hover:underline"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {collections.map((item) => (
            <Link
              key={item.name}
              href={`/products?category=${item.name}`}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-[#E8DDD0] bg-white shadow-xs"
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2C221E]/75 via-[#2C221E]/25 to-transparent p-4">
                <span className="font-serif-luxury text-xl font-semibold text-white">
                  {item.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial Story Section */}
      <section
        id="about"
        className="mt-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E8DDD0] bg-[#FDFBF7] md:grid-cols-2"
      >
        <div className="relative min-h-[260px]">
          <Image
            src="/images/jewellery/solitaire-ring.jpg"
            alt="Crafted with Love"
            fill
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center p-8 sm:p-12">
          <h2 className="font-serif-luxury text-3xl font-semibold text-[#2C221E]">
            Crafted with Love, Designed for Forever
          </h2>
          <p className="mt-3 leading-relaxed text-[#6B5B50]">
            At AURELLE, we blend timeless craftsmanship with modern elegance.
            Every solitaire, pearl, and gold setting is thoughtfully finished to
            celebrate your most cherished moments.
          </p>
          <div className="mt-6">
            <Link
              href="/products"
              className="text-sm font-semibold text-[#6E4E37] hover:underline"
            >
              Learn More &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Jewels */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="font-serif-luxury text-3xl font-semibold text-[#2C221E]">
            Featured Jewels
          </h2>
          <Link
            href="/products"
            className="text-sm font-medium text-[#6E4E37] hover:underline"
          >
            Shop All &rarr;
          </Link>
        </div>

        <Suspense
          fallback={
            <p className="mt-6 text-sm text-[#7A6A5E]">
              Loading featured jewels...
            </p>
          }
        >
          <FeaturedProducts />
        </Suspense>
      </section>

      {/* Instagram Strip */}
      <section className="mt-14">
        <div className="flex items-center justify-between">
          <h2 className="font-serif-luxury text-2xl font-semibold text-[#2C221E]">
            Follow Us on Instagram
          </h2>
          <span className="text-sm font-medium text-[#7A6A5E]">@aurelle</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {instagramPhotos.map((src, index) => (
            <div
              key={src}
              className="relative aspect-square overflow-hidden rounded-xl border border-[#E8DDD0]"
            >
              <Image
                src={src}
                alt={`AURELLE gallery ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
