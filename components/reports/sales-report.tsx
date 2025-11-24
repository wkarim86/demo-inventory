"use client"

import type { Order } from "@/lib/types"

interface SalesReportProps {
  orders: Order[]
}

export function SalesReport({ orders }: SalesReportProps) {
  const monthlyData = orders.reduce((acc: any, order) => {
    const month = new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    const existing = acc.find((m: any) => m.month === month)

    if (existing) {
      existing.sales += order.totalAmount
      existing.orders += 1
    } else {
      acc.push({ month, sales: order.totalAmount, orders: 1 })
    }
    return acc
  }, [])

  const topProducts = orders
    .reduce((acc: any, order) => {
      order.items.forEach((item) => {
        const existing = acc.find((p: any) => p.productId === item.productId)
        if (existing) {
          existing.quantity += item.quantity
          existing.revenue += item.quantity * item.price
        } else {
          acc.push({ productId: item.productId, quantity: item.quantity, revenue: item.quantity * item.price })
        }
      })
      return acc
    }, [])
    .sort((a: any, b: any) => b.revenue - a.revenue)
    .slice(0, 5)

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6">
      <h2 className="text-lg font-bold text-neutral-900 mb-6">Sales Report</h2>

      <div className="mb-6">
        <h3 className="font-semibold text-neutral-900 mb-4">Monthly Sales</h3>
        <div className="space-y-3">
          {monthlyData.slice(-6).map((month: any, idx: number) => (
            <div key={idx} className="flex justify-between items-center">
              <div>
                <p className="font-medium text-neutral-900">{month.month}</p>
                <p className="text-sm text-neutral-600">{month.orders} orders</p>
              </div>
              <p className="font-bold text-blue-600">${month.sales.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-neutral-900 mb-4">Top Products by Revenue</h3>
        <div className="space-y-2 text-sm">
          {topProducts.map((product: any, idx: number) => (
            <div key={idx} className="flex justify-between">
              <span className="text-neutral-600">#{idx + 1}</span>
              <span className="text-neutral-900">${product.revenue.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
