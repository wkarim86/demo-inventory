"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { Product, Order, Invoice } from "./types"

interface InventoryContextType {
  products: Product[]
  orders: Order[]
  invoices: Invoice[]
  addProduct: (product: Omit<Product, "id" | "createdAt">) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
  addOrder: (order: Omit<Order, "id" | "createdAt">) => void
  updateOrder: (id: string, order: Partial<Order>) => void
  addInvoice: (invoice: Omit<Invoice, "id">) => void
  updateInvoice: (id: string, invoice: Partial<Invoice>) => void
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined)

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem("inventory_products")
    const savedOrders = localStorage.getItem("inventory_orders")
    const savedInvoices = localStorage.getItem("inventory_invoices")

    if (savedProducts) setProducts(JSON.parse(savedProducts))
    if (savedOrders) setOrders(JSON.parse(savedOrders))
    if (savedInvoices) setInvoices(JSON.parse(savedInvoices))
    setIsLoaded(true)
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("inventory_products", JSON.stringify(products))
    }
  }, [products, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("inventory_orders", JSON.stringify(orders))
    }
  }, [orders, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("inventory_invoices", JSON.stringify(invoices))
    }
  }, [invoices, isLoaded])

  const addProduct = (product: Omit<Product, "id" | "createdAt">) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    setProducts([...products, newProduct])
  }

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(products.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  }

  const deleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const addOrder = (order: Omit<Order, "id" | "createdAt">) => {
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    setOrders([...orders, newOrder])
  }

  const updateOrder = (id: string, updates: Partial<Order>) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, ...updates } : o)))
  }

  const addInvoice = (invoice: Omit<Invoice, "id">) => {
    const newInvoice: Invoice = {
      ...invoice,
      id: Date.now().toString(),
    }
    setInvoices([...invoices, newInvoice])
  }

  const updateInvoice = (id: string, updates: Partial<Invoice>) => {
    setInvoices(invoices.map((i) => (i.id === id ? { ...i, ...updates } : i)))
  }

  return (
    <InventoryContext.Provider
      value={{
        products,
        orders,
        invoices,
        addProduct,
        updateProduct,
        deleteProduct,
        addOrder,
        updateOrder,
        addInvoice,
        updateInvoice,
      }}
    >
      {children}
    </InventoryContext.Provider>
  )
}

export function useInventory() {
  const context = useContext(InventoryContext)
  if (!context) {
    throw new Error("useInventory must be used within InventoryProvider")
  }
  return context
}
