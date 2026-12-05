import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { getAllProducts } from "@/lib/products";
import OrderModel from "@/models/Order";
import UserModel from "@/models/User";
import AdminProductManager from "@/components/AdminProductManager";
import AdminOrderManager from "@/components/AdminOrderManager";

// Helper Server Component that checks ADMIN role and loads dashboard data
async function AdminDashboardContent() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  // Only users with role === "ADMIN" can view the Admin Dashboard
  if (session.user.role !== "ADMIN") {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-xs">
        <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
        <p className="mt-2 text-sm text-gray-600">
          You must have an ADMIN role to view this dashboard.
        </p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const products = await getAllProducts();
  let orderCount = 0;
  let userCount = 0;

  if (process.env.MONGODB_URI) {
    try {
      await connectToDatabase();
      orderCount = await OrderModel.countDocuments();
      userCount = await UserModel.countDocuments();
    } catch {
      orderCount = 0;
      userCount = 0;
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
      <p className="mt-1 text-sm text-gray-600">
        Manage store products, inventory, and overview statistics.
      </p>

      {/* Summary Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
          <p className="text-sm font-medium text-gray-600">Total Products</p>
          <p className="mt-1 text-3xl font-bold text-blue-600">
            {products.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
          <p className="text-sm font-medium text-gray-600">Total Orders</p>
          <p className="mt-1 text-3xl font-bold text-green-600">{orderCount}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
          <p className="text-sm font-medium text-gray-600">Total Users</p>
          <p className="mt-1 text-3xl font-bold text-purple-600">
            {userCount}
          </p>
        </div>
      </div>

      {/* Product CRUD Manager */}
      <AdminProductManager initialProducts={products} />

      {/* Customer Order Management */}
      <AdminOrderManager />
    </div>
  );
}

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={<p className="text-gray-500">Loading admin dashboard...</p>}
      >
        <AdminDashboardContent />
      </Suspense>
    </section>
  );
}
