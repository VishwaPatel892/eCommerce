"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatINR } from "@/lib/formatPrice";
import { useCartStore } from "@/store/useCartStore";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  const [addGiftBox, setAddGiftBox] = useState(false);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const giftBoxFee = addGiftBox ? 299 : 0;
  const total = subtotal + giftBoxFee;

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1
          suppressHydrationWarning
          className="font-serif-luxury text-3xl font-semibold text-[#2C221E]"
        >
          Your Cart ({totalItems})
        </h1>

        <div className="flex items-center gap-4">
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-medium text-red-700 hover:underline"
            >
              Clear Bag
            </button>
          )}
          <Link
            href="/products"
            className="text-sm font-medium text-[#6E4E37] hover:underline"
          >
            Continue Shopping &rarr;
          </Link>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#E8DDD0] bg-[#FDFBF7] p-12 text-center shadow-xs">
          <p className="text-[#6B5B50]">Your shopping bag is empty.</p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-full bg-[#6E4E37] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#593D2A]"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left: Cart Items + Gift Box */}
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex flex-col gap-4 rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E8DDD0] bg-[#F2E9DD]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <Link
                      href={`/products/${item.productId}`}
                      className="font-serif-luxury text-lg font-semibold text-[#2C221E] hover:text-[#6E4E37]"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#7A6A5E]">
                      {item.metal || "Gold"}
                      {item.size ? ` • Size ${item.size}` : ""}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#2C221E]">
                      {formatINR(item.price)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center gap-3 rounded-lg border border-[#D8CBB8] bg-white px-2.5 py-1">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1)
                      }
                      className="px-1 text-base font-bold text-[#4A3B32] hover:text-[#6E4E37]"
                    >
                      -
                    </button>
                    <span className="w-5 text-center text-sm font-semibold text-[#2C221E]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1)
                      }
                      className="px-1 text-base font-bold text-[#4A3B32] hover:text-[#6E4E37]"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    aria-label="Remove item"
                    className="text-xs font-medium text-red-700 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            {/* Signature Gift Box Add-on */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-4 shadow-xs">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E8DDD0]">
                  <Image
                    src="/images/jewellery/aurelle-gift-box.jpg"
                    alt="AURELLE Gift Box"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-serif-luxury text-lg font-semibold text-[#2C221E]">
                    Add a Gift Box for ₹299
                  </p>
                  <p className="text-xs text-[#7A6A5E]">
                    Make it special with AURELLE&apos;s signature ribbon box.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAddGiftBox(!addGiftBox)}
                className={
                  addGiftBox
                    ? "rounded-full bg-[#6E4E37] px-4 py-1.5 text-xs font-semibold text-white"
                    : "rounded-full border border-[#D8CBB8] bg-white px-4 py-1.5 text-xs font-semibold text-[#2C221E] hover:bg-[#EFE6DA]"
                }
              >
                {addGiftBox ? "Added ✓" : "Add"}
              </button>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="h-fit rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-6 shadow-xs">
            <h2 className="font-serif-luxury text-xl font-semibold text-[#2C221E]">
              Order Summary
            </h2>

            <div className="mt-4 space-y-2.5 text-sm text-[#6B5B50]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-[#2C221E]">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium text-green-700">FREE</span>
              </div>
              {addGiftBox && (
                <div className="flex justify-between">
                  <span>Gift Box</span>
                  <span className="font-medium text-[#2C221E]">₹299</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex justify-between border-t border-[#E8DDD0] pt-4 text-base font-bold text-[#2C221E]">
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>

            <Link
              href="/checkout"
              className="mt-6 block w-full rounded-xl bg-[#6E4E37] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#593D2A]"
            >
              Proceed to Checkout &rarr;
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
