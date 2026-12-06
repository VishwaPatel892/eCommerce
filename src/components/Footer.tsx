"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="border-t border-[#E7DDD2] bg-[#E9D8C5]/60 text-[#30251F]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Column */}
          <div>
            <span className="font-serif-luxury text-2xl font-semibold tracking-[0.22em] text-[#30251F]">
              AURELLE
            </span>
            <p className="mt-2 text-xs leading-relaxed text-[#5C493E]">
              Timeless. Elegant. Yours. Fine jewellery designed to celebrate
              every meaningful moment.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-xs font-semibold text-[#6E4E37] hover:underline"
            >
              Instagram (@aurelle) &rarr;
            </a>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#30251F] uppercase">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#5C493E]">
              <li>
                <Link href="/products" className="hover:text-[#B89565]">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#B89565]">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/gifting" className="hover:text-[#B89565]">
                  Gifting
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B89565]">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#30251F] uppercase">
              Customer Care
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#5C493E]">
              <li>
                <Link href="/profile" className="hover:text-[#B89565]">
                  Contact &amp; Account
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#B89565]">
                  Shipping and Returns
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B89565]">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#30251F] uppercase">
              Newsletter
            </h3>
            <p className="mt-2 text-xs text-[#5C493E]">
              Receive private previews of new collections and gifting edits.
            </p>
            <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full rounded-lg border border-[#D8CBB8] bg-[#FFFCF8] px-3 py-2 text-xs text-[#30251F] focus:border-[#B89565] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#30251F] px-3.5 py-2 text-xs font-semibold text-[#F8F3ED] hover:bg-[#B89565]"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs font-medium text-green-700">
                Thank you for subscribing to AURELLE.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-[#D8CBB8] pt-6 text-center text-xs text-[#5C493E]">
          &copy; 2026 AURELLE Fine Jewellery. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
