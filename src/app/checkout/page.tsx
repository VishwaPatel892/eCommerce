"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCartStore } from "@/store/useCartStore";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  address: z.string().min(5, "Street address must be at least 5 characters"),
  city: z.string().min(2, "City is required"),
  postalCode: z.string().min(3, "Postal code is required"),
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
        <p className="text-gray-500">Checking session...</p>
      </section>
    );
  }

  if (!session?.user) {
    return (
      <section className="mx-auto max-w-xl px-4 py-12 text-center sm:px-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xs">
          <h1 className="text-2xl font-bold text-gray-900">
            Login Required for Checkout
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Please sign in to place your order and track its status.
          </p>
          <Link
            href="/login"
            className="mt-5 inline-block rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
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
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xs">
          <h1 className="text-2xl font-bold text-gray-900">
            Your Cart is Empty
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Add some products before checking out.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Browse Products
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
      <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
      <p className="mt-1 text-sm text-gray-600">
        Enter your shipping details to complete your order.
      </p>

      {serverError && (
        <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Shipping Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs lg:col-span-2"
        >
          <h2 className="text-lg font-bold text-gray-900">Shipping Address</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              {...register("fullName")}
              placeholder="Vishwa Patel"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Street Address
            </label>
            <input
              type="text"
              {...register("address")}
              placeholder="123 College Road"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
            {errors.address && (
              <p className="mt-1 text-xs text-red-600">
                {errors.address.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                City
              </label>
              <input
                type="text"
                {...register("city")}
                placeholder="Ahmedabad"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
              {errors.city && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.city.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Postal Code
              </label>
              <input
                type="text"
                {...register("postalCode")}
                placeholder="380001"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
              {errors.postalCode && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.postalCode.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              type="text"
              {...register("phone")}
              placeholder="9876543210"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Payment Method
            </label>
            <select
              {...register("paymentMethod")}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="Cash on Delivery">Cash on Delivery</option>
              <option value="Card (Demo)">Card (Demo)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-4 w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-blue-300"
          >
            {isSubmitting ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        {/* Order Summary */}
        <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>

          <div className="mt-4 space-y-3 text-sm">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex justify-between text-gray-700"
              >
                <span>
                  {item.name} &times; {item.quantity}
                </span>
                <span className="font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-between border-t border-gray-200 pt-4 text-base font-bold text-gray-900">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
