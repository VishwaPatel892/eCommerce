"use client";

// Navbar is a Client Component because it uses React state (useState)
// for the mobile menu toggle and usePathname() to highlight the active link.
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Wishlist", href: "/wishlist" },
  { name: "Cart", href: "/cart" },
];

export default function Navbar() {
  // Track whether the mobile dropdown menu is open or closed
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Get the current URL path (for example: "/", "/products", "/cart")
  const pathname = usePathname();

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-xs">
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
              </Link>
            );
          })}

          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button (visible only on small screens) */}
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

            <Link
              href="/login"
              onClick={closeMenu}
              className="mt-1 inline-block rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-blue-700"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
