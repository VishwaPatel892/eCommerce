import Link from "next/link";

// Footer is a Server Component displaying AURELLE brand details and quick links.
export default function Footer() {
  return (
    <footer className="border-t border-[#E8DDD0] bg-[#F3ECE2]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-[#6B5B50] sm:flex-row sm:px-6">
        <div>
          <span className="font-serif-luxury text-lg font-semibold tracking-[0.2em] text-[#2C221E]">
            AURELLE
          </span>
          <p className="mt-1 text-xs text-[#7A6A5E]">
            Timeless. Elegant. Yours. &copy; 2026 AURELLE Fine Jewellery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link href="/" className="hover:text-[#6E4E37]">
            Home
          </Link>
          <Link href="/products" className="hover:text-[#6E4E37]">
            Shop
          </Link>
          <Link href="/wishlist" className="hover:text-[#6E4E37]">
            Wishlist
          </Link>
          <Link href="/cart" className="hover:text-[#6E4E37]">
            Cart
          </Link>
          <Link href="/login" className="hover:text-[#6E4E37]">
            Account
          </Link>
        </div>
      </div>
    </footer>
  );
}
