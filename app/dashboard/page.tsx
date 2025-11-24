"use client"
import { Sidebar } from "@/components/sidebar"
import { DashboardMetrics } from "@/components/dashboard-metrics"
import { RecentOrders } from "@/components/recent-orders"
import { LowStockAlert } from "@/components/low-stock-alert"

export default function DashboardPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-neutral-50">
        <h1 className="text-3xl font-bold text-neutral-900 mb-8">Dashboard</h1>
        <DashboardMetrics />
        <div className="grid grid-cols-2 gap-8 mt-8">
          <RecentOrders />
          <LowStockAlert />
        </div>
      </main>
    </div>
  )
}
