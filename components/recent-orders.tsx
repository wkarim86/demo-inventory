"use client"

import { useInventory } from "@/lib/context"

export function RecentOrders() {
  const { orders } = useInventory()
  const recent = orders.slice(-5).reverse()

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6">
      <h2 className="text-lg font-bold text-neutral-900 mb-4">Recent Orders</h2>
      {recent.length === 0 ? (
        <p className="text-neutral-500">No orders yet</p>
      ) : (
        <div className="space-y-3">
          {recent.map((order) => (
            <div
              key={order.id}
              className="flex justify-between items-center pb-3 border-b border-neutral-100 last:border-b-0"
            >
              <div>
                <p className="font-medium text-neutral-900">{order.orderNumber}</p>
                <p className="text-sm text-neutral-500">{order.customerName}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-neutral-900">${order.totalAmount.toFixed(2)}</p>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    order.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : order.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
