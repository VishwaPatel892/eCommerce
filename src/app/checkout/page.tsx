"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { formatINR } from "@/lib/formatPrice";
import { useCartStore } from "@/store/useCartStore";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  address: z.string().min(5, "Street address must be at least 5 characters"),
  city: z.string().min(2, "City is required"),
  postalCode: z.string().min(3, "PIN code is required"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  paymentMethod: z.enum(["Cash on Delivery", "Card (Demo)"]),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: "Cash on Delivery",
    },
  });

  if (status === "loading") {
    return (
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <p className="text-sm text-[#7A6A5E]">Checking session...</p>
      </section>
    );
  }

  if (!session?.user) {
    return (
      <section className="mx-auto max-w-xl px-4 py-12 text-center sm:px-6">
        <div className="rounded-3xl border border-[#E8DDD0] bg-[#FDFBF7] p-8 shadow-xs">
          <h1 className="font-serif-luxury text-2xl font-semibold text-[#2C221E]">
            Login Required for Checkout
          </h1>
          <p className="mt-2 text-sm text-[#6B5B50]">
            Please sign in to place your order and track its delivery.
          </p>
          <Link
            href="/login"
            className="mt-5 inline-block rounded-full bg-[#6E4E37] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#593D2A]"
          >
            Go to Login
          </Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-4 py-12 text-center sm:px-6">
        <div className="rounded-3xl border border-[#E8DDD0] bg-[#FDFBF7] p-8 shadow-xs">
          <h1 className="font-serif-luxury text-2xl font-semibold text-[#2C221E]">
            Your Bag is Empty
          </h1>
          <p className="mt-2 text-sm text-[#6B5B50]">
            Add some jewels before checking out.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-full bg-[#6E4E37] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#593D2A]"
          >
            Explore Collections
          </Link>
        </div>
      </section>
    );
  }

  async function onSubmit(data: CheckoutFormValues) {
    setIsSubmitting(true);
    setServerError("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          shippingAddress: {
            fullName: data.fullName,
            address: data.address,
            city: data.city,
            postalCode: data.postalCode,
            phone: data.phone,
          },
          paymentMethod: data.paymentMethod,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setServerError(result.error || "Failed to place order");
        setIsSubmitting(false);
        return;
      }

      clearCart();
      router.push("/orders");
      router.refresh();
    } catch {
      setServerError("Network error. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="font-serif-luxury text-3xl font-semibold text-[#2C221E]">
          Checkout
        </h1>
        <span className="text-xs font-medium text-[#6B5B50]">
          Secure &amp; Encrypted
        </span>
      </div>

      {serverError && (
        <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left: Steps + Editorial Card */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-5 shadow-xs">
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 font-semibold text-[#2C221E]">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#6E4E37] text-xs text-white">
                  1
                </span>
                Shipping Address
              </div>
              <div className="flex items-center gap-3 text-[#7A6A5E]">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D8CBB8] text-xs">
                  2
                </span>
                Payment Method
              </div>
              <div className="flex items-center gap-3 text-[#7A6A5E]">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D8CBB8] text-xs">
                  3
                </span>
                Order Confirmation
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#E8DDD0] bg-[#EFE5D8]">
            <div className="p-5">
              <p className="font-serif-luxury text-xl font-semibold text-[#2C221E]">
                Luxury is in the details.
              </p>
              <p className="mt-1 text-xs text-[#6B5B50]">
                Order Total: <strong>{formatINR(subtotal)}</strong>
              </p>
            </div>
            <div className="relative h-40 w-full">
              <Image
                src="/images/jewellery/solitaire-ring.jpg"
                alt="AURELLE Ring"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right: Shipping Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-6 shadow-xs lg:col-span-2"
        >
          <div>
            <label className="block text-xs font-semibold text-[#4A3B32]">
              Full Name
            </label>
            <input
              type="text"
              {...register("fullName")}
              placeholder="Vishwa Patel"
              className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A3B32]">
              Address
            </label>
            <input
              type="text"
              {...register("address")}
              placeholder="123, ABC Street, Ahmedabad"
              className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
            />
            {errors.address && (
              <p className="mt-1 text-xs text-red-600">
                {errors.address.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                City
              </label>
              <input
                type="text"
                {...register("city")}
                placeholder="Ahmedabad"
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
              />
              {errors.city && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.city.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                PIN Code
              </label>
              <input
                type="text"
                {...register("postalCode")}
                placeholder="380001"
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
              />
              {errors.postalCode && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.postalCode.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                Phone Number
              </label>
              <input
                type="text"
                {...register("phone")}
                placeholder="+91 98765 43210"
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                Payment Method
              </label>
              <select
                {...register("paymentMethod")}
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
              >
                <option value="Cash on Delivery">Cash on Delivery</option>
                <option value="Card (Demo)">Card (Demo)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-4 w-full rounded-xl bg-[#6E4E37] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#593D2A] disabled:bg-[#C6B4A4]"
          >
            {isSubmitting ? "Placing Order..." : "Place Order →"}
          </button>
        </form>
      </div>
    </section>
  );
}
