"use client";

// Navbar is a Client Component because it uses React state (useState)
// for the mobile menu toggle, usePathname() for active links, and useSession() for auth state.
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Wishlist", href: "/wishlist" },
  { name: "Cart", href: "/cart" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  const cartItems = useCartStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);

  // Calculate total quantity in cart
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
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-xs backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight text-blue-600"
        >
          ShopEase
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const badgeCount =
              link.href === "/cart"
                ? cartCount
                : link.href === "/wishlist"
                  ? wishlistCount
                  : 0;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive
                    ? "text-sm font-semibold text-blue-600"
                    : "text-sm font-medium text-gray-700 hover:text-blue-600"
                }
              >
                {link.name}
                {badgeCount > 0 && (
                  <span
                    suppressHydrationWarning
                    className="ml-1.5 rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700"
                  >
                    {badgeCount}
                  </span>
                )}
              </Link>
            );
          })}

          {session?.user ? (
            <div className="flex items-center gap-4">
              {session.user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="text-sm font-medium text-purple-600 hover:underline"
                >
                  Admin
                </Link>
              )}

              <Link
                href="/orders"
                className="text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                Orders
              </Link>

              <Link
                href="/profile"
                className="text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                Hi, {session.user.name}
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 md:hidden"
        >
          {isMenuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={
                    isActive
                      ? "text-sm font-semibold text-blue-600"
                      : "text-sm font-medium text-gray-700 hover:text-blue-600"
                  }
                >
                  {link.name}
                </Link>
              );
            })}

            {session?.user ? (
              <>
                {session.user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    onClick={closeMenu}
                    className="text-sm font-medium text-purple-600"
                  >
                    Admin Dashboard
                  </Link>
                )}

                <Link
                  href="/orders"
                  onClick={closeMenu}
                  className="text-sm font-medium text-gray-700"
                >
                  My Orders
                </Link>

                <Link
                  href="/profile"
                  onClick={closeMenu}
                  className="text-sm font-medium text-gray-700"
                >
                  Profile ({session.user.name})
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-1 rounded-lg border border-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-1 flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={closeMenu}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-blue-700"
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
