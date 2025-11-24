"use client"

import { useInventory } from "@/lib/context"
import { Edit2, Trash2 } from "lucide-react"

interface ProductListProps {
  onEdit: (id: string) => void
}

export function ProductList({ onEdit }: ProductListProps) {
  const { products, deleteProduct } = useInventory()

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-neutral-200 p-12 text-center">
        <p className="text-neutral-500">No products yet. Add your first product to get started.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
      <table className="w-full">
        <thead className="bg-neutral-50 border-b border-neutral-200">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">SKU</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Category</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Price</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Quantity</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b border-neutral-100 hover:bg-neutral-50">
              <td className="px-6 py-4 font-medium text-neutral-900">{product.name}</td>
              <td className="px-6 py-4 text-neutral-600">{product.sku}</td>
              <td className="px-6 py-4 text-neutral-600">{product.category}</td>
              <td className="px-6 py-4 font-medium">${product.price.toFixed(2)}</td>
              <td className="px-6 py-4 text-neutral-600">{product.quantity}</td>
              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 rounded text-sm font-medium ${
                    product.quantity <= product.reorderLevel ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                  }`}
                >
                  {product.quantity <= product.reorderLevel ? "Low Stock" : "In Stock"}
                </span>
              </td>
              <td className="px-6 py-4 flex gap-2">
                <button
                  onClick={() => onEdit(product.id)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                  title="Edit"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => {
                    if (confirm("Are you sure you want to delete this product?")) {
                      deleteProduct(product.id)
                    }
                  }}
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
