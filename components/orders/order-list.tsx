"use client"

import { useInventory } from "@/lib/context"
import { Edit2, Trash2 } from "lucide-react"

interface OrderListProps {
  onEdit: (id: string) => void
}

export function OrderList({ onEdit }: OrderListProps) {
  const { orders, products, updateOrder, deleteProduct: _, updateProduct } = useInventory()

  const handleStatusChange = (orderId: string, newStatus: "pending" | "completed" | "cancelled") => {
    updateOrder(orderId, { status: newStatus })
  }

  const handleDelete = (orderId: string) => {
    if (confirm("Are you sure? This will not restore inventory.")) {
      const order = orders.find((o) => o.id === orderId)
      if (order) {
        // Optionally: restore inventory on delete
        order.items.forEach((item) => {
          const product = products.find((p) => p.id === item.productId)
          if (product) {
            updateProduct(product.id, {
              quantity: product.quantity + item.quantity,
            })
          }
        })
      }
    }
  }

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-neutral-200 p-12 text-center">
        <p className="text-neutral-500">No orders yet. Create your first order to get started.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
      <table className="w-full">
        <thead className="bg-neutral-50 border-b border-neutral-200">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Order #</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Customer</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Items</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Total</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Date</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-neutral-100 hover:bg-neutral-50">
              <td className="px-6 py-4 font-medium text-neutral-900">{order.orderNumber}</td>
              <td className="px-6 py-4">
                <div>
                  <p className="font-medium text-neutral-900">{order.customerName}</p>
                  <p className="text-sm text-neutral-600">{order.customerEmail}</p>
                </div>
              </td>
              <td className="px-6 py-4 text-neutral-600">{order.items.length} items</td>
              <td className="px-6 py-4 font-medium text-neutral-900">${order.totalAmount.toFixed(2)}</td>
              <td className="px-6 py-4">
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order.id, e.target.value as any)}
                  className={`px-3 py-1 rounded text-sm font-medium border-0 ${
                    order.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : order.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
              <td className="px-6 py-4 text-neutral-600">{new Date(order.createdAt).toLocaleDateString()}</td>
              <td className="px-6 py-4 flex gap-2">
                <button
                  onClick={() => onEdit(order.id)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                  title="Edit"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => handleDelete(order.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
