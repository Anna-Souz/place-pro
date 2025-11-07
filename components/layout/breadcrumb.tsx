"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, Home } from "lucide-react"

interface BreadcrumbItem {
  label: string
  href?: string
}

export function Breadcrumb() {
  const pathname = usePathname()
  const segments = pathname.split("/").filter(Boolean)

  const breadcrumbItems: BreadcrumbItem[] = [{ label: "Home", href: "/" }]

  // Build breadcrumb based on current path
  let currentPath = ""
  for (const segment of segments) {
    currentPath += `/${segment}`
    const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace("-", " ")
    breadcrumbItems.push({
      label,
      href: currentPath,
    })
  }

  // Don't show breadcrumb on home page
  if (pathname === "/") return null

  return (
    <nav className="flex items-center space-x-1 text-sm text-blue-600 mb-4 mt-2">
      {breadcrumbItems.map((item, index) => (
        <div key={item.href || item.label} className="flex items-center">
          {index > 0 && <ChevronRight className="h-4 w-4 mx-2 text-blue-400" />}
          {index === 0 && <Home className="h-4 w-4 mr-2 text-blue-500" />}
          {item.href && index < breadcrumbItems.length - 1 ? (
            <Link href={item.href} className="hover:text-blue-600 transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-blue-600 font-medium">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  )
}
