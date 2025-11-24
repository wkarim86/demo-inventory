"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useInventory } from "@/lib/context"
import type { Order, OrderItem } from "@/lib/types"
import { X } from "lucide-react"

interface OrderFormProps {
  order?: Order | null
  onClose: () => void
}

export function OrderForm({ order, onClose }: OrderFormProps) {
  const { products, addOrder, updateOrder, updateProduct } = useInventory()
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    items: [] as OrderItem[],
  })
  const [selectedProduct, setSelectedProduct] = useState<string>("")
  const [quantity, setQuantity] = useState("")

  useEffect(() => {
    if (order) {
      setFormData({
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        items: order.items,
      })
    }
  }, [order])

  const addItem = () => {
    if (!selectedProduct || !quantity) {
      alert("Please select a product and quantity")
      return
    }

    const product = products.find((p) => p.id === selectedProduct)
    if (!product) return

    const existingItem = formData.items.find((i) => i.productId === selectedProduct)
    if (existingItem) {
      existingItem.quantity += Number.parseInt(quantity)
    } else {
      formData.items.push({
        productId: selectedProduct,
        quantity: Number.parseInt(quantity),
        price: product.price,
      })
    }

    setFormData({ ...formData, items: [...formData.items] })
    setSelectedProduct("")
    setQuantity("")
  }

  const removeItem = (productId: string) => {
    setFormData({
      ...formData,
      items: formData.items.filter((i) => i.productId !== productId),
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.customerName || formData.items.length === 0) {
      alert("Please fill in customer name and add items")
      return
    }

    const totalAmount = formData.items.reduce((sum, item) => sum + item.quantity * item.price, 0)
    const orderNumber = `ORD-${Date.now()}`

    const orderData = {
      orderNumber,
      customerName: formData.customerName,
      customerEmail: formData.customerEmail,
      items: formData.items,
      totalAmount,
      status: "pending" as const,
    }

    if (order) {
      updateOrder(order.id, orderData)
    } else {
      addOrder(orderData)

      // Reduce inventory
      formData.items.forEach((item) => {
        const product = products.find((p) => p.id === item.productId)
        if (product) {
          updateProduct(product.id, {
            quantity: product.quantity - item.quantity,
          })
        }
      })
    }

    setFormData({ customerName: "", customerEmail: "", items: [] })
    onClose()
  }

  const totalAmount = formData.items.reduce((sum, item) => sum + item.quantity * item.price, 0)

  return (
    <div className="mb-8 bg-white rounded-lg border border-neutral-200 p-6">
      <h2 className="text-lg font-bold text-neutral-900 mb-4">{order ? "Edit Order" : "Create New Order"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Customer Name *</label>
            <input
              type="text"
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter customer name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Customer Email</label>
            <input
              type="email"
              value={formData.customerEmail}
              onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter email"
            />
          </div>
        </div>

        <div className="mb-6 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
          <h3 className="font-semibold text-neutral-900 mb-4">Add Items</h3>
          <div className="flex gap-3 mb-4">
            <div className="flex-1">
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a product</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.quantity} in stock)
                  </option>
                ))}
              </select>
            </div>
            <div className="w-24">
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Qty"
              />
            </div>
            <button
              type="button"
              onClick={addItem}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Add
            </button>
          </div>

          {formData.items.length > 0 && (
            <div className="space-y-2">
              {formData.items.map((item) => {
                const product = products.find((p) => p.id === item.productId)
                return (
                  <div
                    key={item.productId}
                    className="flex justify-between items-center bg-white p-3 rounded border border-neutral-200"
                  >
                    <div>
                      <p className="font-medium text-neutral-900">{product?.name}</p>
                      <p className="text-sm text-neutral-600">
                        {item.quantity} x ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-medium text-neutral-900">${(item.quantity * item.price).toFixed(2)}</p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-neutral-900">Total:</span>
            <span className="text-2xl font-bold text-blue-600">${totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            {order ? "Update Order" : "Create Order"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50 font-medium"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
