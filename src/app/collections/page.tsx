import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/products";

const categoryCards = [
  {
    name: "Rings",
    image: "/images/jewellery/ring-pave-solitaire.jpg",
    tagline: "Solitaires & pavé bands",
  },
  {
    name: "Earrings",
    image: "/images/jewellery/earrings-marquise-pear.jpg",
    tagline: "Drops, pearls & studs",
  },
  {
    name: "Necklaces",
    image: "/images/jewellery/necklace-marquise-pear.jpg",
    tagline: "Layered chains & pendants",
  },
  {
    name: "Bracelets",
    image: "/images/jewellery/bracelet-classic-tennis.jpg",
    tagline: "Tennis & botanical links",
  },
];

const editorialCollections = [
  {
    slug: "bridal",
    eyebrow: "Wedding & Engagement",
    title: "THE BRIDAL EDIT",
    description:
      "Jewellery for unforgettable moments. Hand-set diamond solitaires and luminous bridal necklaces crafted for your forever.",
    image: "/images/jewellery/ring-silk-solitaire.jpg",
  },
  {
    slug: "everyday",
    eyebrow: "Daily Luxury",
    title: "EVERYDAY ELEGANCE",
    description:
      "Minimal and timeless jewellery designed to layer effortlessly—delicate rings, diamond studs, and signature pendants.",
    image: "/images/jewellery/earrings-diamond-studs.jpg",
  },
  {
    slug: "statement",
    eyebrow: "Sculptural Brilliance",
    title: "THE STATEMENT COLLECTION",
    description:
      "Bold and eye-catching jewellery featuring high-carat silhouettes and radiant pavé craftsmanship.",
    image: "/images/jewellery/necklace-tennis-halo.jpg",
  },
  {
    slug: "classics",
    eyebrow: "Signature Icons",
    title: "TIMELESS CLASSICS",
    description:
      "Elegant designs that never go out of style—from Akoya pearl drops to iconic 18K gold tennis bracelets.",
    image: "/images/jewellery/earrings-pearl-drop.jpg",
  },
  {
    slug: "festive",
    eyebrow: "Celebration & Heritage",
    title: "THE FESTIVE EDIT",
    description:
      "Special occasion and traditional jewellery infused with warm golden radiance for weddings and celebrations.",
    image: "/images/jewellery/bracelets/floral-gold-bangle.png",
  },
  {
    slug: "gifting",
    eyebrow: "Thoughtful Keepsakes",
    title: "THE GIFTING COLLECTION",
    description:
      "Jewellery for birthdays, anniversaries, and milestones—presented in our signature champagne keepsake box.",
    image: "/images/jewellery/gifting.png",
  },
];

async function TrendingJewels() {
  await connection();
  const products = await getAllProducts();
  const trending = products.slice(0, 4);

  return (
    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      {trending.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <div className="bg-[#F8F3ED] text-[#30251F]">
      {/* 1. Editorial Panoramic Hero Banner */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="relative min-h-[380px] overflow-hidden rounded-2xl border border-[#E7DDD2] bg-[#F8F3ED] sm:min-h-[440px]">
          <Image
            src="/images/jewellery/collections-hero.jpg"
            alt="Curated For You — AURELLE Fine Jewellery"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F3ED] via-[#F8F3ED]/80 to-transparent md:via-[#F8F3ED]/60" />

          <div className="relative z-10 flex min-h-[380px] max-w-lg flex-col justify-center px-8 py-12 sm:min-h-[440px] sm:px-14">
            <span className="text-xs font-semibold tracking-[0.25em] text-[#B89565] uppercase">
              AURELLE Editorial
            </span>
            <h1 className="font-serif-luxury mt-3 text-4xl leading-tight font-semibold text-[#30251F] sm:text-6xl">
              Curated For You
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5C493E] sm:text-base">
              Discover jewellery collections designed for every moment—from
              quiet everyday radiance to once-in-a-lifetime celebrations.
            </p>
            <div className="mt-8">
              <a
                href="#featured-collections"
                className="inline-block rounded-lg bg-[#30251F] px-7 py-3.5 text-xs font-semibold tracking-wider text-[#F8F3ED] uppercase transition-colors hover:bg-[#B89565]"
              >
                Explore Collections
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between border-b border-[#E7DDD2] pb-4">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
              Silhouettes
            </span>
            <h2 className="font-serif-luxury mt-1 text-3xl font-semibold text-[#30251F] sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-semibold tracking-wider text-[#30251F] uppercase hover:text-[#B89565]"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {categoryCards.map((cat) => (
            <Link
              key={cat.name}
              href={`/products?category=${cat.name}`}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-[#E7DDD2] bg-[#FFFCF8] shadow-xs"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E9D8C5]/40">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between p-4">
                <div>
                  <h3 className="font-serif-luxury text-xl font-semibold text-[#30251F]">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#7A6A5E]">{cat.tagline}</p>
                </div>
                <span className="rounded-full border border-[#E7DDD2] px-3 py-1 text-xs font-semibold text-[#30251F] transition-colors group-hover:border-[#30251F] group-hover:bg-[#30251F] group-hover:text-[#F8F3ED]">
                  Explore
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Editorial Collections (Asymmetrical Alternating Layouts) */}
      <section
        id="featured-collections"
        className="mx-auto max-w-6xl space-y-12 px-4 pb-16 sm:px-6"
      >
        <div className="border-b border-[#E7DDD2] pb-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
            The Edits
          </span>
          <h2 className="font-serif-luxury mt-1 text-3xl font-semibold text-[#30251F] sm:text-4xl">
            Featured Collections
          </h2>
        </div>

        {editorialCollections.map((col, index) => {
          const isReversed = index % 2 === 1;

          return (
            <article
              key={col.slug}
              className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E7DDD2] bg-[#FFFCF8] shadow-xs md:grid-cols-12"
            >
              <div
                className={`relative min-h-[280px] md:col-span-7 md:min-h-[380px] ${
                  isReversed ? "md:order-2" : ""
                }`}
              >
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              <div
                className={`flex flex-col justify-center p-8 sm:p-12 md:col-span-5 ${
                  isReversed ? "md:order-1" : ""
                }`}
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
                  {col.eyebrow}
                </span>
                <h3 className="font-serif-luxury mt-2 text-3xl font-semibold tracking-wide text-[#30251F]">
                  {col.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#6B5B50]">
                  {col.description}
                </p>
                <div className="mt-7">
                  <Link
                    href={`/products?collection=${col.slug}`}
                    className="inline-block rounded-lg border border-[#30251F] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#30251F] uppercase transition-colors hover:bg-[#30251F] hover:text-[#F8F3ED]"
                  >
                    Explore Collection &rarr;
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* 4. Trending Now (4 Products) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between border-b border-[#E7DDD2] pb-4">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
              Most Loved
            </span>
            <h2 className="font-serif-luxury mt-1 text-3xl font-semibold text-[#30251F]">
              Trending Now
            </h2>
          </div>
          <Link
            href="/products"
            className="rounded-lg border border-[#E7DDD2] bg-[#FFFCF8] px-4 py-2 text-xs font-semibold tracking-wider text-[#30251F] uppercase hover:border-[#B89565]"
          >
            View All &rarr;
          </Link>
        </div>

        <Suspense
          fallback={
            <p className="mt-6 text-sm text-[#7A6A5E]">
              Loading trending jewels...
            </p>
          }
        >
          <TrendingJewels />
        </Suspense>
      </section>

      {/* 5. Brand Story Banner */}
      <section className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6">
        <div className="rounded-2xl border border-[#E7DDD2] bg-[#E9D8C5] px-8 py-14 text-center sm:px-16">
          <span className="text-xs font-semibold tracking-[0.25em] text-[#B89565] uppercase">
            Our Craftsmanship
          </span>
          <h2 className="font-serif-luxury mx-auto mt-3 max-w-2xl text-3xl font-semibold text-[#30251F] sm:text-5xl">
            Made to Be Treasured. Designed to Last.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#5C493E] sm:text-base">
            Every AURELLE piece begins with ethically sourced gemstones and
            recycled 18K gold, shaped by master artisans with obsessive
            attention to proportion, setting, and finish—so your jewellery
            carries its brilliance across generations.
          </p>
          <div className="mt-8">
            <Link
              href="/products"
              className="inline-block rounded-lg bg-[#30251F] px-7 py-3 text-xs font-semibold tracking-wider text-[#F8F3ED] uppercase transition-colors hover:bg-[#B89565]"
            >
              Visit the Shop
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
