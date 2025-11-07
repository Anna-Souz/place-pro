import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: React.ReactNode
  className?: string
  trend?: {
    value: number
    isPositive: boolean
  }
}

export function StatCard({ title, value, subtitle, icon, className, trend }: StatCardProps) {
  return (
    <Card
      className={cn(
        "bg-white/80 backdrop-blur-sm border-blue-400 shadow-sm hover:shadow-md transition-shadow",
        className,
      )}
    >
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-black">{title}</p>
            <p className="text-2xl font-bold text-black">{value}</p>
            {subtitle && <p className="text-xs text-gray-600">{subtitle}</p>}
          </div>
          {icon && <div className="text-blue-600">{icon}</div>}
        </div>
        {trend && (
          <div className="mt-4 flex items-center text-xs">
            <span className={cn("font-medium", trend.isPositive ? "text-blue-600" : "text-red-600")}>
              {trend.isPositive ? "+" : ""}
              {trend.value}%
            </span>
            <span className="text-gray-500 ml-1">from last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
