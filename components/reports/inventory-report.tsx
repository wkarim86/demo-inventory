"use client"

import type { Product } from "@/lib/types"

interface InventoryReportProps {
  products: Product[]
}

export function InventoryReport({ products }: InventoryReportProps) {
  const lowStock = products.filter((p) => p.quantity <= p.reorderLevel)
  const outOfStock = products.filter((p) => p.quantity === 0)
  const categoryBreakdown = products
    .reduce((acc: any, product) => {
      const existing = acc.find((c: any) => c.category === product.category)
      if (existing) {
        existing.count += 1
        existing.value += product.quantity * product.price
      } else {
        acc.push({ category: product.category, count: 1, value: product.quantity * product.price })
      }
      return acc
    }, [])
    .sort((a: any, b: any) => b.value - a.value)

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6">
      <h2 className="text-lg font-bold text-neutral-900 mb-6">Inventory Report</h2>

      <div className="mb-6">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-green-50 p-3 rounded border border-green-200">
            <p className="text-xs text-neutral-600">Total Products</p>
            <p className="text-xl font-bold text-neutral-900">{products.length}</p>
          </div>
          <div className="bg-orange-50 p-3 rounded border border-orange-200">
            <p className="text-xs text-neutral-600">Low Stock</p>
            <p className="text-xl font-bold text-orange-600">{lowStock.length}</p>
          </div>
          <div className="bg-red-50 p-3 rounded border border-red-200">
            <p className="text-xs text-neutral-600">Out of Stock</p>
            <p className="text-xl font-bold text-red-600">{outOfStock.length}</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-neutral-900 mb-3">By Category</h3>
        <div className="space-y-2 text-sm">
          {categoryBreakdown.map((cat: any, idx: number) => (
            <div key={idx} className="flex justify-between items-center">
              <div>
                <p className="text-neutral-900">{cat.category || "Uncategorized"}</p>
                <p className="text-xs text-neutral-600">{cat.count} products</p>
              </div>
              <p className="font-medium text-neutral-900">${cat.value.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
