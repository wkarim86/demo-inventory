export interface Product {
  id: string
  name: string
  sku: string
  category: string
  price: number
  quantity: number
  reorderLevel: number
  createdAt: Date
}

export interface OrderItem {
  productId: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  orderNumber: string
  customerName: string
  customerEmail: string
  items: OrderItem[]
  totalAmount: number
  status: "pending" | "completed" | "cancelled"
  createdAt: Date
}

export interface Invoice {
  id: string
  invoiceNumber: string
  orderId: string
  customerName: string
  items: OrderItem[]
  totalAmount: number
  issueDate: Date
  dueDate: Date
  status: "draft" | "sent" | "paid"
}
