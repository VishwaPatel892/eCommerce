import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import OrderModel from "@/models/Order";

interface OrderDocument {
  _id: { toString: () => string };
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
  };
  paymentMethod: string;
  totalAmount: number;
  status: string;
  createdAt: Date;
}

// Helper Server Component that fetches the logged-in user's orders
async function OrdersContent() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  let orders: OrderDocument[] = [];
  if (process.env.MONGODB_URI) {
    try {
      await connectToDatabase();
      orders = (await OrderModel.find({ userId: session.user.id })
        .sort({ createdAt: -1 })
        .lean()) as unknown as OrderDocument[];
    } catch {
      orders = [];
    }
  }

  if (orders.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-xs">
        <p className="text-gray-600">You have not placed any orders yet.</p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      {orders.map((order) => (
        <div
          key={order._id.toString()}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4">
            <div>
              <p className="text-xs text-gray-500">
                Order ID: {order._id.toString()}
              </p>
              <p className="text-sm text-gray-600">
                Placed on {new Date(order.createdAt).toLocaleDateString()} &bull;{" "}
                {order.paymentMethod}
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {order.status}
            </span>
          </div>

          <div className="mt-4 space-y-2 text-sm">
            {order.items.map((item, idx) => (
              <div
                key={`${item.productId}-${idx}`}
                className="flex justify-between text-gray-700"
              >
                <span>
                  {item.name} &times; {item.quantity}
                </span>
                <span className="font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4 text-sm">
            <span className="text-gray-600">
              Ship to: {order.shippingAddress.fullName},{" "}
              {order.shippingAddress.city}
            </span>
            <span className="text-base font-bold text-gray-900">
              Total: ${order.totalAmount.toFixed(2)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
      <p className="mt-1 text-sm text-gray-600">
        View your order history and current delivery status.
      </p>

      <Suspense
        fallback={<p className="mt-6 text-gray-500">Loading orders...</p>}
      >
        <OrdersContent />
      </Suspense>
    </section>
  );
}
