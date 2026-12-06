"use client";

// Navbar is a Client Component because it uses useState for the mobile menu,
// usePathname() for active link highlighting, useSession() for auth, and Zustand for badges.
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/products" },
  { name: "Collections", href: "/collections" },
  { name: "Gifting", href: "/gifting" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  const cartItems = useCartStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleLogout() {
    closeMenu();
    signOut({ callbackUrl: "/" });
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8DDD0] bg-[#FAF5EF]/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="font-serif-luxury text-2xl font-semibold tracking-[0.22em] text-[#2C221E]"
        >
          AURELLE
        </Link>

        {/* Center Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={
                  isActive
                    ? "text-sm font-semibold text-[#6E4E37]"
                    : "text-sm font-medium text-[#5A4B42] transition-colors hover:text-[#6E4E37]"
                }
              >
                {link.name}
              </Link>
            );
          })}

          {session?.user && (
            <Link
              href="/orders"
              className={
                pathname === "/orders"
                  ? "text-sm font-semibold text-[#6E4E37]"
                  : "text-sm font-medium text-[#5A4B42] transition-colors hover:text-[#6E4E37]"
              }
            >
              Orders
            </Link>
          )}

          {session?.user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className={
                pathname === "/admin"
                  ? "text-sm font-semibold text-[#6E4E37]"
                  : "text-sm font-medium text-[#8B5E3C] transition-colors hover:underline"
              }
            >
              Admin
            </Link>
          )}
        </div>

        {/* Right Icon Bar */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/products"
            aria-label="Search jewels"
            className="rounded-full p-2 text-[#4A3B32] transition-colors hover:bg-[#EFE6DA]"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative rounded-full p-2 text-[#4A3B32] transition-colors hover:bg-[#EFE6DA]"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 20.5s-7-4.5-9-8.5C1.5 9 3.5 5.5 7 5.5c2 0 3.5 1 5 2.8 1.5-1.8 3-2.8 5-2.8 3.5 0 5.5 3.5 4 6.5-2 4-9 8.5-9 8.5z"
              />
            </svg>
            {wishlistCount > 0 && (
              <span
                suppressHydrationWarning
                className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6E4E37] px-1 text-[10px] font-semibold text-white"
              >
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping bag"
            className="relative rounded-full p-2 text-[#4A3B32] transition-colors hover:bg-[#EFE6DA]"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 7h12l1 13H5L6 7z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 7a3 3 0 016 0"
              />
            </svg>
            {cartCount > 0 && (
              <span
                suppressHydrationWarning
                className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6E4E37] px-1 text-[10px] font-semibold text-white"
              >
                {cartCount}
              </span>
            )}
          </Link>

          {session?.user ? (
            <div className="flex items-center gap-2 border-l border-[#E8DDD0] pl-3">
              <Link
                href="/profile"
                className="text-sm font-medium text-[#2C221E] hover:text-[#6E4E37]"
              >
                {session.user.name}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-[#D8CBB8] px-3 py-1 text-xs font-medium text-[#4A3B32] hover:bg-[#EFE6DA]"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              aria-label="Login"
              className="flex items-center gap-1.5 rounded-full border border-[#D8CBB8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2C221E] transition-colors hover:bg-[#EFE6DA]"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 20a7 7 0 0114 0" strokeLinecap="round" />
              </svg>
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-[#D8CBB8] bg-white px-3 py-1.5 text-sm font-medium text-[#2C221E] md:hidden"
        >
          {isMenuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="border-t border-[#E8DDD0] bg-[#FAF5EF] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="text-sm font-medium text-[#4A3B32]"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/wishlist"
              onClick={closeMenu}
              className="text-sm font-medium text-[#4A3B32]"
            >
              Wishlist ({wishlistCount})
            </Link>
            <Link
              href="/cart"
              onClick={closeMenu}
              className="text-sm font-medium text-[#4A3B32]"
            >
              Cart ({cartCount})
            </Link>

            {session?.user ? (
              <>
                <Link
                  href="/orders"
                  onClick={closeMenu}
                  className="text-sm font-medium text-[#4A3B32]"
                >
                  My Orders
                </Link>
                <Link
                  href="/profile"
                  onClick={closeMenu}
                  className="text-sm font-medium text-[#4A3B32]"
                >
                  Profile ({session.user.name})
                </Link>
                {session.user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    onClick={closeMenu}
                    className="text-sm font-semibold text-[#6E4E37]"
                  >
                    Admin Dashboard
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-1 rounded-full border border-[#D8CBB8] bg-white px-4 py-2 text-sm font-medium text-[#2C221E]"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="flex-1 rounded-full border border-[#D8CBB8] bg-white px-4 py-2 text-center text-sm font-medium text-[#2C221E]"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={closeMenu}
                  className="flex-1 rounded-full bg-[#6E4E37] px-4 py-2 text-center text-sm font-medium text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
