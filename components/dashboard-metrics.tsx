"use client"

import { useInventory } from "@/lib/context"

export function DashboardMetrics() {
  const { products, orders, invoices } = useInventory()

  const totalInventoryValue = products.reduce((sum, p) => sum + p.quantity * p.price, 0)
  const totalOrders = orders.length
  const pendingOrders = orders.filter((o) => o.status === "pending").length
  const totalInvoices = invoices.length

  const metrics = [
    { label: "Total Products", value: products.length, color: "bg-blue-100" },
    { label: "Inventory Value", value: `$${totalInventoryValue.toFixed(2)}`, color: "bg-green-100" },
    { label: "Total Orders", value: totalOrders, color: "bg-purple-100" },
    { label: "Pending Orders", value: pendingOrders, color: "bg-orange-100" },
  ]

  return (
    <div className="grid grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <div key={metric.label} className={`${metric.color} p-6 rounded-lg`}>
          <p className="text-sm font-medium text-neutral-600 mb-2">{metric.label}</p>
          <p className="text-2xl font-bold text-neutral-900">{metric.value}</p>
        </div>
      ))}
    </div>
  )
}
