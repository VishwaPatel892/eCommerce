import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import ProductCard from "@/components/ProductCard";
import ScreenRevealIntro from "@/components/ScreenRevealIntro";
import { getAllProducts } from "@/lib/products";

const collections = [
  { name: "Rings", image: "/images/jewellery/ring-pave-solitaire.jpg" },
  { name: "Necklaces", image: "/images/jewellery/necklace-marquise-pear.jpg" },
  { name: "Earrings", image: "/images/jewellery/earrings-marquise-pear.jpg" },
  { name: "Bracelets", image: "/images/jewellery/bracelet-classic-tennis.jpg" },
];

const instagramPhotos = [
  "/images/jewellery/hero-bridal.jpg",
  "/images/jewellery/earrings-pearl-drop.jpg",
  "/images/jewellery/ring-silk-solitaire.jpg",
  "/images/jewellery/necklace-solitaire-pendant.jpg",
  "/images/jewellery/gifting.png",
];

// Async Server Component that loads featured jewels from MongoDB (or fallback)
async function FeaturedProducts() {
  await connection();
  const products = await getAllProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      {featuredProducts.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <ScreenRevealIntro />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Hero Banner: Full-bleed Bridal Photo with Left Overlaid Text */}
        <section className="relative min-h-[420px] overflow-hidden rounded-2xl border border-[#E7DDD2] bg-[#E9D8C5] sm:min-h-[500px]">
          <Image
            src="/images/jewellery/hero-bridal.jpg"
            alt="AURELLE Bridal Jewellery"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F3ED]/92 via-[#F8F3ED]/60 to-transparent md:via-[#F8F3ED]/40" />

          <div className="relative z-10 flex min-h-[420px] max-w-lg flex-col justify-center px-8 py-12 sm:min-h-[500px] sm:px-14">
            <span className="font-serif-luxury text-sm font-semibold tracking-[0.25em] text-[#B89565] uppercase">
              AURELLE
            </span>
            <h1 className="font-serif-luxury mt-3 text-4xl leading-tight font-semibold text-[#30251F] sm:text-5xl">
              An Edit of Extraordinary Jewels
            </h1>
            <p className="mt-3 text-base text-[#5C493E]">
              Timeless. Elegant. Yours.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#30251F] px-6 py-3 text-xs font-semibold tracking-wider text-[#F8F3ED] uppercase transition-colors hover:bg-[#B89565]"
              >
                Explore Collection &rarr;
              </Link>
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 rounded-lg border border-[#30251F] bg-[#F8F3ED]/80 px-5 py-3 text-xs font-semibold tracking-wider text-[#30251F] uppercase transition-colors hover:bg-[#FFFCF8]"
              >
                View Edits
              </Link>
            </div>
          </div>
        </section>

        {/* Explore Our Collections */}
        <section className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="font-serif-luxury text-3xl font-semibold text-[#30251F]">
              Explore Our Collections
            </h2>
            <Link
              href="/collections"
              className="text-xs font-semibold tracking-wider text-[#30251F] uppercase hover:text-[#B89565]"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {collections.map((item) => (
              <Link
                key={item.name}
                href={`/products?category=${item.name}`}
                className="group relative aspect-square overflow-hidden rounded-xl border border-[#E7DDD2] bg-[#FFFCF8] shadow-xs"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#30251F]/80 via-[#30251F]/25 to-transparent p-4">
                  <span className="font-serif-luxury text-xl font-semibold text-[#F8F3ED]">
                    {item.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Editorial Story Section */}
        <section className="mt-14 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E7DDD2] bg-[#FFFCF8] md:grid-cols-2">
          <div className="relative min-h-[280px]">
            <Image
              src="/images/jewellery/solitaire-ring.jpg"
              alt="Crafted with Love"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
              Our Philosophy
            </span>
            <h2 className="font-serif-luxury mt-2 text-3xl font-semibold text-[#30251F]">
              Crafted with Love, Designed for Forever
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C493E]">
              At AURELLE, we blend timeless craftsmanship with modern elegance.
              Every solitaire, pearl, and gold setting is thoughtfully finished
              to celebrate your most cherished moments.
            </p>
            <div className="mt-6">
              <Link
                href="/about"
                className="text-xs font-semibold tracking-wider text-[#30251F] uppercase hover:text-[#B89565]"
              >
                Discover Our Story &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Jewels */}
        <section className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="font-serif-luxury text-3xl font-semibold text-[#30251F]">
              Featured Jewels
            </h2>
            <Link
              href="/products"
              className="text-xs font-semibold tracking-wider text-[#30251F] uppercase hover:text-[#B89565]"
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
            <h2 className="font-serif-luxury text-2xl font-semibold text-[#30251F]">
              Follow Us on Instagram
            </h2>
            <span className="text-sm font-medium text-[#7A6A5E]">@aurelle</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {instagramPhotos.map((src, index) => (
              <div
                key={src}
                className="relative aspect-square overflow-hidden rounded-xl border border-[#E7DDD2]"
              >
                <Image
                  src={src}
                  alt={`AURELLE gallery ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
