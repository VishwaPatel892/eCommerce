import Link from "next/link";

// Footer is a Server Component because it only displays static links and text.
// It does not need useState or browser event handlers.
export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-gray-600 sm:flex-row sm:px-6">
        <p className="font-medium text-gray-800">
          ShopEase &copy; 2026. Built with Next.js.
        </p>

        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <Link href="/products" className="hover:text-blue-600">
            Products
          </Link>
          <Link href="/cart" className="hover:text-blue-600">
            Cart
          </Link>
          <Link href="/login" className="hover:text-blue-600">
            Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
