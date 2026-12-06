import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { formatINR } from "@/lib/formatPrice";
import { connectToDatabase } from "@/lib/mongodb";
import OrderModel from "@/models/Order";

interface OrderDocument {
  _id: { toString: () => string };
  items: {
    productId: string;
    name: string;
    price: number;
    image?: string;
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

function getStatusBadgeClass(status: string) {
  if (status === "Delivered") {
    return "rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800";
  }
  if (status === "Shipped") {
    return "rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800";
  }
  return "rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800";
}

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

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
      {/* Left Account Sidebar */}
      <aside className="h-fit rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-6 shadow-xs">
        <div className="flex flex-col items-center border-b border-[#E8DDD0] pb-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFE5D8] font-serif-luxury text-xl font-bold text-[#6E4E37]">
            {(session.user.name || "A")[0].toUpperCase()}
          </div>
          <p className="mt-3 font-semibold text-[#2C221E]">
            {session.user.name}
          </p>
          <p className="text-xs text-[#7A6A5E]">{session.user.email}</p>
        </div>

        <nav className="mt-4 flex flex-col gap-2 text-sm">
          <Link
            href="/orders"
            className="rounded-lg bg-[#EFE5D8] px-3 py-2 font-semibold text-[#6E4E37]"
          >
            My Orders
          </Link>
          <Link
            href="/wishlist"
            className="rounded-lg px-3 py-2 text-[#5A4B42] hover:bg-[#EFE5D8]"
          >
            Wishlist
          </Link>
          <Link
            href="/profile"
            className="rounded-lg px-3 py-2 text-[#5A4B42] hover:bg-[#EFE5D8]"
          >
            Account Profile
          </Link>
        </nav>
      </aside>

      {/* Right Orders List */}
      <div className="md:col-span-3">
        <h1 className="font-serif-luxury text-3xl font-semibold text-[#2C221E]">
          My Orders
        </h1>
        <p className="mt-1 text-sm text-[#6B5B50]">
          Track your jewellery orders and delivery status.
        </p>

        {orders.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-10 text-center shadow-xs">
            <p className="text-[#6B5B50]">You have not placed any orders yet.</p>
            <Link
              href="/products"
              className="mt-4 inline-block rounded-full bg-[#6E4E37] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#593D2A]"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {orders.map((order) => {
              const firstImage =
                order.items[0]?.image || "/images/jewellery/solitaire-ring.jpg";

              return (
                <div
                  key={order._id.toString()}
                  className="rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8DDD0] pb-4">
                    <div className="flex items-center gap-4">
                      <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-[#E8DDD0] bg-[#F2E9DD]">
                        <Image
                          src={firstImage}
                          alt="Ordered item"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#2C221E]">
                          Order #{order._id.toString().slice(-6).toUpperCase()}
                        </p>
                        <p className="text-xs text-[#7A6A5E]">
                          Placed on{" "}
                          {new Date(order.createdAt).toLocaleDateString()} &bull;{" "}
                          {order.paymentMethod}
                        </p>
                      </div>
                    </div>

                    <span className={getStatusBadgeClass(order.status)}>
                      {order.status}
                    </span>
                  </div>

                  <div className="mt-3 space-y-1.5 text-sm">
                    {order.items.map((item, idx) => (
                      <div
                        key={`${item.productId}-${idx}`}
                        className="flex justify-between text-[#4A3B32]"
                      >
                        <span>
                          {item.name} &times; {item.quantity}
                        </span>
                        <span className="font-medium text-[#2C221E]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8DDD0] pt-3 text-sm">
                    <span className="text-xs text-[#7A6A5E]">
                      Ship to: {order.shippingAddress.fullName},{" "}
                      {order.shippingAddress.city}
                    </span>
                    <span className="font-bold text-[#2C221E]">
                      Total: {formatINR(order.totalAmount)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={<p className="text-sm text-[#7A6A5E]">Loading orders...</p>}
      >
        <OrdersContent />
      </Suspense>
    </section>
  );
}
