"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { OrderList } from "@/components/orders/order-list"
import { OrderForm } from "@/components/orders/order-form"
import { useInventory } from "@/lib/context"

export default function OrdersPage() {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const { orders } = useInventory()

  const editingOrder = editingId ? orders.find((o) => o.id === editingId) : null

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-neutral-50">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Orders</h1>
          <button
            onClick={() => {
              setEditingId(null)
              setShowForm(!showForm)
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {showForm ? "Cancel" : "New Order"}
          </button>
        </div>

        {showForm && (
          <OrderForm
            order={editingOrder}
            onClose={() => {
              setShowForm(false)
              setEditingId(null)
            }}
          />
        )}

        <OrderList
          onEdit={(id) => {
            setEditingId(id)
            setShowForm(true)
          }}
        />
      </main>
    </div>
  )
}
