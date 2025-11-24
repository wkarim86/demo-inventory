"use client"

import { useInventory } from "@/lib/context"
import { X } from "lucide-react"

interface InvoicePreviewProps {
  invoiceId: string
  onClose: () => void
}

export function InvoicePreview({ invoiceId, onClose }: InvoicePreviewProps) {
  const { invoices, products: allProducts } = useInventory()
  const invoice = invoices.find((i) => i.id === invoiceId)

  if (!invoice) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-96 overflow-y-auto">
        <div className="sticky top-0 bg-neutral-50 border-b border-neutral-200 p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">Invoice Preview</h2>
          <button onClick={onClose} className="p-1 text-neutral-600 hover:bg-neutral-100 rounded">
            <X size={24} />
          </button>
        </div>

        <div id={`invoice-${invoiceId}`} className="p-8 bg-white">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-neutral-900">INVOICE</h1>
            <p className="text-neutral-600">{invoice.invoiceNumber}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-sm font-semibold text-neutral-900 mb-2">FROM</h3>
              <p className="font-medium text-neutral-900">Your Company</p>
              <p className="text-sm text-neutral-600">Company Address</p>
              <p className="text-sm text-neutral-600">Email: company@example.com</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-900 mb-2">BILL TO</h3>
              <p className="font-medium text-neutral-900">{invoice.customerName}</p>
              <p className="text-sm text-neutral-600">Email: {invoice.customerName}</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 mb-8 text-sm">
            <div>
              <p className="text-neutral-600 font-semibold">Invoice Date</p>
              <p className="text-neutral-900">{new Date(invoice.issueDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-neutral-600 font-semibold">Due Date</p>
              <p className="text-neutral-900">{new Date(invoice.dueDate).toLocaleDateString()}</p>
            </div>
          </div>

          <table className="w-full mb-8">
            <thead>
              <tr className="bg-neutral-100 border-t border-b border-neutral-200">
                <th className="px-4 py-2 text-left text-sm font-semibold text-neutral-900">Description</th>
                <th className="px-4 py-2 text-right text-sm font-semibold text-neutral-900">Qty</th>
                <th className="px-4 py-2 text-right text-sm font-semibold text-neutral-900">Unit Price</th>
                <th className="px-4 py-2 text-right text-sm font-semibold text-neutral-900">Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, idx) => {
                const product = allProducts.find((p) => p.id === item.productId)
                return (
                  <tr key={idx} className="border-b border-neutral-100">
                    <td className="px-4 py-3 text-neutral-900">{product?.name || "Product"}</td>
                    <td className="px-4 py-3 text-right text-neutral-900">{item.quantity}</td>
                    <td className="px-4 py-3 text-right text-neutral-900">${item.price.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-neutral-900">
                      ${(item.quantity * item.price).toFixed(2)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          <div className="flex justify-end mb-8">
            <div className="w-64">
              <div className="flex justify-between py-2 border-t-2 border-neutral-900">
                <span className="font-bold text-neutral-900">TOTAL:</span>
                <span className="font-bold text-lg text-neutral-900">${invoice.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="text-center text-sm text-neutral-600 pt-8 border-t border-neutral-200">
            <p>Thank you for your business!</p>
          </div>
        </div>

        <div className="bg-neutral-50 border-t border-neutral-200 p-4 flex gap-3">
          <button
            onClick={() => window.print()}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Print
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-neutral-200 rounded-lg hover:bg-neutral-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
