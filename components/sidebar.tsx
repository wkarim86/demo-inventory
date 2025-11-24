"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Package, ShoppingCart, FileText, BarChart3 } from "lucide-react"

export function Sidebar() {
  const pathname = usePathname()

  const links = [
    { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
    { href: "/products", label: "Products", icon: Package },
    { href: "/orders", label: "Orders", icon: ShoppingCart },
    { href: "/invoices", label: "Invoices", icon: FileText },
    { href: "/reports", label: "Reports", icon: BarChart3 },
  ]

  return (
    <aside className="w-64 border-r border-neutral-200 bg-neutral-50 h-screen sticky top-0">
      <div className="p-6 border-b border-neutral-200">
        <h1 className="text-xl font-bold text-neutral-900">Inventory Pro</h1>
      </div>
      <nav className="p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                isActive ? "bg-primary text-white" : "text-neutral-700 hover:bg-neutral-100"
              }`}
              style={isActive ? { backgroundColor: "rgb(37, 99, 235)" } : {}}
            >
              <Icon size={20} />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
