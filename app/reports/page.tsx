"use client"

import { Sidebar } from "@/components/sidebar"
import { useInventory } from "@/lib/context"
import { SalesReport } from "@/components/reports/sales-report"
import { InventoryReport } from "@/components/reports/inventory-report"
import { CustomerReport } from "@/components/reports/customer-report"

export default function ReportsPage() {
  const { products, orders, invoices } = useInventory()

  // Calculate key metrics
  const totalSales = orders.reduce((sum, o) => sum + (o.status === "completed" ? o.totalAmount : 0), 0)
  const totalOrders = orders.length
  const completedOrders = orders.filter((o) => o.status === "completed").length
  const totalInventoryValue = products.reduce((sum, p) => sum + p.quantity * p.price, 0)
  const lowStockCount = products.filter((p) => p.quantity <= p.reorderLevel).length

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-neutral-50">
        <h1 className="text-3xl font-bold text-neutral-900 mb-8">Reports & Analytics</h1>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg border border-neutral-200 p-6">
            <p className="text-sm font-medium text-neutral-600 mb-2">Total Sales</p>
            <p className="text-2xl font-bold text-neutral-900">${totalSales.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-lg border border-neutral-200 p-6">
            <p className="text-sm font-medium text-neutral-600 mb-2">Orders Completed</p>
            <p className="text-2xl font-bold text-neutral-900">
              {completedOrders} / {totalOrders}
            </p>
          </div>
          <div className="bg-white rounded-lg border border-neutral-200 p-6">
            <p className="text-sm font-medium text-neutral-600 mb-2">Inventory Value</p>
            <p className="text-2xl font-bold text-neutral-900">${totalInventoryValue.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-lg border border-neutral-200 p-6">
            <p className="text-sm font-medium text-neutral-600 mb-2">Low Stock Items</p>
            <p className="text-2xl font-bold text-red-600">{lowStockCount}</p>
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-2 gap-8">
          <SalesReport orders={orders} />
          <InventoryReport products={products} />
          <CustomerReport orders={orders} />
        </div>
      </main>
    </div>
  )
}
