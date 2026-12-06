"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterFormValues) {
    setIsLoading(true);
    setServerError("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setServerError(result.error || "Registration failed");
        setIsLoading(false);
        return;
      }

      setSuccessMessage("Account created! Redirecting to login...");
      setIsLoading(false);

      setTimeout(() => {
        router.push("/login");
      }, 1200);
    } catch {
      setServerError("Network error. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-[#E8DDD0] bg-[#FDFBF7] p-6 shadow-xs sm:p-8">
        <h1 className="font-serif-luxury text-3xl font-semibold text-[#2C221E]">
          Create Account
        </h1>
        <p className="mt-1 text-sm text-[#6B5B50]">
          Join AURELLE for curated fine jewellery.
        </p>

        {serverError && (
          <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
            {serverError}
          </div>
        )}

        {successMessage && (
          <div className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-green-700">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold text-[#4A3B32]"
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              {...register("name")}
              placeholder="Vishwa Patel"
              className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-[#4A3B32]"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-[#4A3B32]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register("password")}
              placeholder="At least 6 characters"
              className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-[#6E4E37] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#593D2A] disabled:bg-[#C6B4A4]"
          >
            {isLoading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#6B5B50]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#6E4E37] hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </section>
  );
}
