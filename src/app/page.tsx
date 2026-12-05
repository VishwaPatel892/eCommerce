// By default, components inside src/app/ are Server Components in Next.js.
// They run on the server and send clean HTML to the browser.

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <div className="max-w-xl rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">
          ShopEase E-Commerce
        </h1>
        <p className="mt-3 text-gray-600">
          Phase 1 complete: Next.js, TypeScript, Tailwind CSS, and the project
          folder structure are ready.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          Next up: Navbar, Footer, and Layouts in Phase 2.
        </p>
      </div>
    </main>
  );
}
