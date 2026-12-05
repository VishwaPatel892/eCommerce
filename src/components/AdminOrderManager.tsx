"use client";

import { useEffect, useState } from "react";

interface AdminOrderItem {
  _id: string;
  shippingAddress: {
    fullName: string;
    city: string;
  };
  totalAmount: number;
  paymentMethod: string;
  status: "Pending" | "Processing" | "Shipped" | "Delivered";
  createdAt: string;
}

const statusOptions = ["Pending", "Processing", "Shipped", "Delivered"] as const;

export default function AdminOrderManager() {
  const [orders, setOrders] = useState<AdminOrderItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadOrders() {
      try {
        const response = await fetch("/api/admin/orders");
        if (response.ok) {
          const data = await response.json();
          setOrders(data.orders || []);
        }
      } catch {
        setErrorMessage("Failed to load orders.");
      } finally {
        setIsLoading(false);
      }
    }

    loadOrders();
  }, []);

  async function handleStatusChange(orderId: string, newStatus: string) {
    setMessage("");
    setErrorMessage("");

    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(result.error || "Failed to update status");
        return;
      }

      setOrders(
        orders.map((order) =>
          order._id === orderId ? { ...order, status: result.order.status } : order
        )
      );
      setMessage("Order status updated!");
    } catch {
      setErrorMessage("Network error while updating status.");
    }
  }

  return (
    <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
      <h2 className="text-lg font-bold text-gray-900">
        Manage Customer Orders ({orders.length})
      </h2>

      {message && (
        <div className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {message}
        </div>
      )}

      {errorMessage && (
        <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      {isLoading ? (
        <p className="mt-4 text-sm text-gray-500">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="mt-4 text-sm text-gray-600">No orders placed yet.</p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-gray-600">
                <th className="py-2 pr-4 font-semibold">Order ID</th>
                <th className="py-2 pr-4 font-semibold">Customer</th>
                <th className="py-2 pr-4 font-semibold">Total</th>
                <th className="py-2 pr-4 font-semibold">Date</th>
                <th className="py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-b border-gray-100">
                  <td className="py-3 pr-4 font-mono text-xs text-gray-600">
                    {order._id.slice(-8)}
                  </td>
                  <td className="py-3 pr-4 text-gray-900">
                    {order.shippingAddress.fullName} ({order.shippingAddress.city})
                  </td>
                  <td className="py-3 pr-4 font-semibold text-gray-900">
                    ${order.totalAmount.toFixed(2)}
                  </td>
                  <td className="py-3 pr-4 text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      className="rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-sm"
                    >
                      {statusOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
