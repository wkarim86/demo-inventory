"use client"

import { useInventory } from "@/lib/context"
import { Eye, Download, Trash2 } from "lucide-react"
import { useState } from "react"
import { InvoicePreview } from "./invoice-preview"

interface InvoiceListProps {
  onEdit: (id: string) => void
}

export function InvoiceList({ onEdit }: InvoiceListProps) {
  const { invoices, updateInvoice } = useInventory()
  const [previewId, setPreviewId] = useState<string | null>(null)

  const handleDownloadPDF = (invoiceId: string) => {
    const invoice = invoices.find((i) => i.id === invoiceId)
    if (!invoice) return

    const element = document.getElementById(`invoice-${invoiceId}`)
    if (!element) return

    const printWindow = window.open("", "_blank")
    if (!printWindow) return

    printWindow.document.write(element.innerHTML)
    printWindow.document.close()
    printWindow.print()
  }

  const handleStatusChange = (invoiceId: string, newStatus: "draft" | "sent" | "paid") => {
    updateInvoice(invoiceId, { status: newStatus })
  }

  if (invoices.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-neutral-200 p-12 text-center">
        <p className="text-neutral-500">No invoices yet. Generate your first invoice to get started.</p>
      </div>
    )
  }

  return (
    <>
      <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Invoice #</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Customer</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Total</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Due Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-b border-neutral-100 hover:bg-neutral-50">
                <td className="px-6 py-4 font-medium text-neutral-900">{invoice.invoiceNumber}</td>
                <td className="px-6 py-4 text-neutral-600">{invoice.customerName}</td>
                <td className="px-6 py-4 font-medium text-neutral-900">${invoice.totalAmount.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <select
                    value={invoice.status}
                    onChange={(e) => handleStatusChange(invoice.id, e.target.value as any)}
                    className={`px-3 py-1 rounded text-sm font-medium border-0 ${
                      invoice.status === "paid"
                        ? "bg-green-100 text-green-700"
                        : invoice.status === "sent"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <option value="draft">Draft</option>
                    <option value="sent">Sent</option>
                    <option value="paid">Paid</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-neutral-600">{new Date(invoice.dueDate).toLocaleDateString()}</td>
                <td className="px-6 py-4 flex gap-2">
                  <button
                    onClick={() => setPreviewId(invoice.id)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                    title="Preview"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => handleDownloadPDF(invoice.id)}
                    className="p-2 text-green-600 hover:bg-green-50 rounded"
                    title="Download PDF"
                  >
                    <Download size={18} />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm("Are you sure you want to delete this invoice?")) {
                        // Delete invoice (you would need to add this to context)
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

      {previewId && <InvoicePreview invoiceId={previewId} onClose={() => setPreviewId(null)} />}
    </>
  )
}
