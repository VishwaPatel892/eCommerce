import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/products";

const giftOccasions = [
  {
    title: "Anniversary Keepsakes",
    description: "Signature diamond sets wrapped in champagne velvet.",
    image: "/images/jewellery/Aurelle Timeless Jewelry Gift Set.png",
  },
  {
    title: "Birthday Treasures",
    description: "Delicate pendants and studs ready for milestone moments.",
    image: "/images/jewellery/gifting.png",
  },
  {
    title: "Bridal & Wedding Gifts",
    description: "Heirloom boxes curated for brides and cherished guests.",
    image: "/images/jewellery/gifitng-2.png",
  },
  {
    title: "Everyday Tokens",
    description: "Minimal gold chains and pavé pendants in keepsake boxes.",
    image: "/images/jewellery/pendals.png",
  },
];

async function GiftingProducts() {
  await connection();
  const allProducts = await getAllProducts();
  const giftingProducts = allProducts.filter(
    (item) => item.category === "Gifting Sets" || item.collection === "gifting"
  );

  return (
    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
      {giftingProducts.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}

export default function GiftingPage() {
  return (
    <div className="bg-[#F8F3ED] text-[#30251F]">
      {/* Gifting Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E7DDD2] bg-[#E9D8C5] md:grid-cols-12">
          <div className="flex flex-col justify-center px-8 py-12 sm:px-14 md:col-span-6">
            <span className="text-xs font-semibold tracking-[0.25em] text-[#B89565] uppercase">
              AURELLE Gifting
            </span>
            <h1 className="font-serif-luxury mt-3 text-4xl leading-tight font-semibold text-[#30251F] sm:text-5xl">
              The Art of Thoughtful Gifting
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5C493E] sm:text-base">
              Every AURELLE gift set arrives dressed in our signature
              champagne ribbon box—crafted to make birthdays, anniversaries, and
              weddings unforgettable.
            </p>
            <div className="mt-7">
              <a
                href="#gift-sets"
                className="inline-block rounded-lg bg-[#30251F] px-7 py-3 text-xs font-semibold tracking-wider text-[#F8F3ED] uppercase transition-colors hover:bg-[#B89565]"
              >
                Shop Gift Sets
              </a>
            </div>
          </div>

          <div className="relative min-h-[300px] md:col-span-6 md:min-h-[420px]">
            <Image
              src="/images/jewellery/Aurelle Timeless Jewelry Gift Set.png"
              alt="AURELLE Signature Gift Set"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Gift Occasions */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="border-b border-[#E7DDD2] pb-4">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
            Curated Boxes
          </span>
          <h2 className="font-serif-luxury mt-1 text-3xl font-semibold text-[#30251F]">
            Gifts for Every Milestone
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {giftOccasions.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-xl border border-[#E7DDD2] bg-[#FFFCF8] shadow-xs"
            >
              <div className="relative aspect-square overflow-hidden bg-[#E9D8C5]/40">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif-luxury text-xl font-semibold text-[#30251F]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B5B50]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Gifting Products from MongoDB Atlas */}
      <section id="gift-sets" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="flex items-end justify-between border-b border-[#E7DDD2] pb-4">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#B89565] uppercase">
              Ready to Gift
            </span>
            <h2 className="font-serif-luxury mt-1 text-3xl font-semibold text-[#30251F]">
              Curated Gift Sets
            </h2>
          </div>
          <Link
            href="/products?category=Gifting%20Sets"
            className="text-xs font-semibold tracking-wider text-[#30251F] uppercase hover:text-[#B89565]"
          >
            View in Shop &rarr;
          </Link>
        </div>

        <Suspense
          fallback={
            <p className="mt-6 text-sm text-[#7A6A5E]">
              Loading gift sets...
            </p>
          }
        >
          <GiftingProducts />
        </Suspense>
      </section>
    </div>
  );
}
