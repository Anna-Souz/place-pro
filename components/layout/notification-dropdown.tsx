"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Bell } from "lucide-react"
import { useNotifications } from "@/contexts/app-context"

export function NotificationDropdown({ triggerIcon }: { triggerIcon?: React.ReactNode }) {
  const { notifications, unreadCount, markAsRead } = useNotifications()
  const [isOpen, setIsOpen] = useState(false)

  const recentNotifications = notifications.slice(0, 5)

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return "✅"
      case "warning":
        return "⚠️"
      case "error":
        return "❌"
      default:
        return "ℹ️"
    }
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative text-cyan-600 hover:text-cyan-800 hover:bg-cyan-100">
          {triggerIcon || <Bell className="h-4 w-4" />}
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-cyan-600">
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 bg-white/95 backdrop-blur-sm border-cyan-200">
        <div className="p-3 border-b border-cyan-200">
          <h3 className="font-semibold text-cyan-800">Notifications</h3>
          {unreadCount > 0 && <p className="text-sm text-cyan-600">{unreadCount} unread</p>}
        </div>
        <div className="max-h-64 overflow-y-auto">
          {recentNotifications.length > 0 ? (
            recentNotifications.map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                className={`p-3 cursor-pointer text-cyan-700 hover:bg-cyan-50 ${!notification.read ? "bg-cyan-50/50" : ""}`}
                onClick={() => !notification.read && markAsRead(notification.id)}
              >
                <div className="flex items-start gap-3 w-full">
                  <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-cyan-800">{notification.title}</p>
                    <p className="text-xs text-cyan-600 truncate">{notification.message}</p>
                    <p className="text-xs text-cyan-500 mt-1">{notification.timestamp.toLocaleDateString()}</p>
                  </div>
                  {!notification.read && <div className="w-2 h-2 bg-cyan-500 rounded-full flex-shrink-0 mt-1" />}
                </div>
              </DropdownMenuItem>
            ))
          ) : (
            <div className="p-6 text-center text-cyan-600">
              <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No notifications yet</p>
            </div>
          )}
        </div>
        {notifications.length > 5 && (
          <div className="p-3 border-t border-cyan-200">
            <Button variant="ghost" size="sm" className="w-full text-cyan-700 hover:text-cyan-800 hover:bg-cyan-50">
              View all notifications
            </Button>
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
