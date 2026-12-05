// Server Component for the Home page (/)
// Full Home page design will be built in Phase 3.

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
      <div className="mx-auto max-w-xl rounded-xl border border-gray-200 bg-white p-8 shadow-xs">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome to ShopEase
        </h1>
        <p className="mt-3 text-gray-600">
          Phase 2 complete: Responsive Navbar, Footer, and Root Layout are now
          working across all pages.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          Next up: Home, Products, and Product Details in Phase 3.
        </p>
      </div>
    </section>
  );
}
