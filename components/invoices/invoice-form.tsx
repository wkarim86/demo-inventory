"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useInventory } from "@/lib/context"
import type { Invoice } from "@/lib/types"
import { addDays } from "date-fns"

interface InvoiceFormProps {
  invoice?: Invoice | null
  onClose: () => void
}

export function InvoiceForm({ invoice, onClose }: InvoiceFormProps) {
  const { orders, addInvoice, updateInvoice } = useInventory()
  const [formData, setFormData] = useState({
    orderId: "",
    dueDate: "",
  })

  useEffect(() => {
    if (invoice) {
      setFormData({
        orderId: invoice.orderId,
        dueDate: invoice.dueDate.toString().split("T")[0],
      })
    }
  }, [invoice])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.orderId) {
      alert("Please select an order")
      return
    }

    const order = orders.find((o) => o.id === formData.orderId)
    if (!order) return

    const invoiceNumber = `INV-${Date.now()}`
    const issueDate = new Date()
    const dueDate = formData.dueDate ? new Date(formData.dueDate) : addDays(issueDate, 30)

    const invoiceData = {
      invoiceNumber,
      orderId: order.id,
      customerName: order.customerName,
      items: order.items,
      totalAmount: order.totalAmount,
      issueDate,
      dueDate,
      status: "draft" as const,
    }

    if (invoice) {
      updateInvoice(invoice.id, invoiceData)
    } else {
      addInvoice(invoiceData)
    }

    setFormData({ orderId: "", dueDate: "" })
    onClose()
  }

  const selectedOrder = orders.find((o) => o.id === formData.orderId)

  return (
    <div className="mb-8 bg-white rounded-lg border border-neutral-200 p-6">
      <h2 className="text-lg font-bold text-neutral-900 mb-4">{invoice ? "Edit Invoice" : "Generate New Invoice"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Select Order *</label>
            <select
              value={formData.orderId}
              onChange={(e) => setFormData({ ...formData, orderId: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Choose an order</option>
              {orders.map((order) => (
                <option key={order.id} value={order.id}>
                  {order.orderNumber} - {order.customerName} (${order.totalAmount.toFixed(2)})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">Due Date</label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {selectedOrder && (
          <div className="mb-6 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
            <h3 className="font-semibold text-neutral-900 mb-3">Order Summary</h3>
            <div className="space-y-2">
              <p className="text-sm">
                <span className="text-neutral-600">Customer:</span>{" "}
                <span className="font-medium">{selectedOrder.customerName}</span>
              </p>
              <p className="text-sm">
                <span className="text-neutral-600">Email:</span>{" "}
                <span className="font-medium">{selectedOrder.customerEmail}</span>
              </p>
              <p className="text-sm">
                <span className="text-neutral-600">Items:</span>{" "}
                <span className="font-medium">{selectedOrder.items.length}</span>
              </p>
              <p className="text-sm">
                <span className="text-neutral-600">Total:</span>{" "}
                <span className="font-medium text-blue-600">${selectedOrder.totalAmount.toFixed(2)}</span>
              </p>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            {invoice ? "Update Invoice" : "Generate Invoice"}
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
