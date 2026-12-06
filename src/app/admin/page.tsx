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

async function AdminDashboardContent() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "ADMIN") {
    return (
      <div className="rounded-3xl border border-red-200 bg-[#FDFBF7] p-8 text-center shadow-xs">
        <h1 className="font-serif-luxury text-2xl font-semibold text-red-700">
          Access Denied
        </h1>
        <p className="mt-2 text-sm text-[#6B5B50]">
          You must have an ADMIN role to view this dashboard.
        </p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-full bg-[#6E4E37] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#593D2A]"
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
      <h1 className="font-serif-luxury text-3xl font-semibold text-[#2C221E]">
        AURELLE Admin Dashboard
      </h1>
      <p className="mt-1 text-sm text-[#6B5B50]">
        Manage jewellery inventory, customer orders, and store overview.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-5 shadow-xs">
          <p className="text-xs font-semibold tracking-wider text-[#7A6A5E] uppercase">
            Total Jewels
          </p>
          <p className="mt-1 text-3xl font-bold text-[#6E4E37]">
            {products.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-5 shadow-xs">
          <p className="text-xs font-semibold tracking-wider text-[#7A6A5E] uppercase">
            Total Orders
          </p>
          <p className="mt-1 text-3xl font-bold text-[#2C221E]">{orderCount}</p>
        </div>

        <div className="rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-5 shadow-xs">
          <p className="text-xs font-semibold tracking-wider text-[#7A6A5E] uppercase">
            Registered Users
          </p>
          <p className="mt-1 text-3xl font-bold text-[#2C221E]">{userCount}</p>
        </div>
      </div>

      <AdminProductManager initialProducts={products} />
      <AdminOrderManager />
    </div>
  );
}

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <p className="text-sm text-[#7A6A5E]">Loading admin dashboard...</p>
        }
      >
        <AdminDashboardContent />
      </Suspense>
    </section>
  );
}
