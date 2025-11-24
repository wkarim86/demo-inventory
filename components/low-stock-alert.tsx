"use client"

import { useInventory } from "@/lib/context"
import { AlertTriangle } from "lucide-react"

export function LowStockAlert() {
  const { products } = useInventory()
  const lowStockProducts = products.filter((p) => p.quantity <= p.reorderLevel)

  return (
    <div className="bg-white rounded-lg border border-neutral-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle size={20} className="text-orange-600" />
        <h2 className="text-lg font-bold text-neutral-900">Low Stock Alert</h2>
      </div>
      {lowStockProducts.length === 0 ? (
        <p className="text-neutral-500">All products have healthy stock levels</p>
      ) : (
        <div className="space-y-3">
          {lowStockProducts.map((product) => (
            <div key={product.id} className="p-3 bg-orange-50 rounded border border-orange-200">
              <p className="font-medium text-neutral-900">{product.name}</p>
              <p className="text-sm text-neutral-600">
                Stock: {product.quantity} / Reorder: {product.reorderLevel}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
