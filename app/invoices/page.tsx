"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { InvoiceList } from "@/components/invoices/invoice-list"
import { InvoiceForm } from "@/components/invoices/invoice-form"
import { useInventory } from "@/lib/context"

export default function InvoicesPage() {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const { invoices } = useInventory()

  const editingInvoice = editingId ? invoices.find((i) => i.id === editingId) : null

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-neutral-50">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Invoices</h1>
          <button
            onClick={() => {
              setEditingId(null)
              setShowForm(!showForm)
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {showForm ? "Cancel" : "Generate Invoice"}
          </button>
        </div>

        {showForm && (
          <InvoiceForm
            invoice={editingInvoice}
            onClose={() => {
              setShowForm(false)
              setEditingId(null)
            }}
          />
        )}

        <InvoiceList
          onEdit={(id) => {
            setEditingId(id)
            setShowForm(true)
          }}
        />
      </main>
    </div>
  )
}
