"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { ProductList } from "@/components/products/product-list"
import { ProductForm } from "@/components/products/product-form"
import { useInventory } from "@/lib/context"

export default function ProductsPage() {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const { products } = useInventory()

  const editingProduct = editingId ? products.find((p) => p.id === editingId) : null

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-neutral-50">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Products</h1>
          <button
            onClick={() => {
              setEditingId(null)
              setShowForm(!showForm)
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {showForm ? "Cancel" : "Add Product"}
          </button>
        </div>

        {showForm && (
          <ProductForm
            product={editingProduct}
            onClose={() => {
              setShowForm(false)
              setEditingId(null)
            }}
          />
        )}

        <ProductList
          onEdit={(id) => {
            setEditingId(id)
            setShowForm(true)
          }}
        />
      </main>
    </div>
  )
}
