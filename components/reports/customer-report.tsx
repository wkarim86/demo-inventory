"use client"

import type { Order } from "@/lib/types"

interface CustomerReportProps {
  orders: Order[]
}

export function CustomerReport({ orders }: CustomerReportProps) {
  const customers = orders
    .reduce((acc: any, order) => {
      const existing = acc.find((c: any) => c.name === order.customerName)
      if (existing) {
        existing.totalSpent += order.totalAmount
        existing.orderCount += 1
        existing.lastOrder = new Date(order.createdAt)
      } else {
        acc.push({
          name: order.customerName,
          email: order.customerEmail,
          totalSpent: order.totalAmount,
          orderCount: 1,
          lastOrder: new Date(order.createdAt),
        })
      }
      return acc
    }, [])
    .sort((a: any, b: any) => b.totalSpent - a.totalSpent)

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6 col-span-2">
      <h2 className="text-lg font-bold text-neutral-900 mb-4">Top Customers</h2>

      {customers.length === 0 ? (
        <p className="text-neutral-500">No customer data yet</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="px-4 py-2 text-left text-neutral-900 font-semibold">Customer</th>
                <th className="px-4 py-2 text-left text-neutral-900 font-semibold">Orders</th>
                <th className="px-4 py-2 text-left text-neutral-900 font-semibold">Total Spent</th>
                <th className="px-4 py-2 text-left text-neutral-900 font-semibold">Last Order</th>
              </tr>
            </thead>
            <tbody>
              {customers.slice(0, 10).map((customer: any, idx: number) => (
                <tr key={idx} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-neutral-900">{customer.name}</p>
                    <p className="text-xs text-neutral-600">{customer.email}</p>
                  </td>
                  <td className="px-4 py-3 text-neutral-900">{customer.orderCount}</td>
                  <td className="px-4 py-3 font-bold text-neutral-900">${customer.totalSpent.toFixed(2)}</td>
                  <td className="px-4 py-3 text-neutral-600">{customer.lastOrder.toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
