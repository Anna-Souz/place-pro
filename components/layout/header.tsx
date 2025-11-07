"use client"

import { Mail, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/ui/search-input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Breadcrumb } from "./breadcrumb"
import { NotificationDropdown } from "./notification-dropdown"

interface HeaderProps {
  title: string
  userName?: string
  onSearch?: (query: string) => void
}

export function Header({ title, userName = "User", onSearch }: HeaderProps) {
  return (
    <header className="bg-white/90 backdrop-blur-sm border-b border-blue-200 px-6 py-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-600 mt-1">Manage your profile information and learning preferences</p>
        </div>

        <div className="flex items-center space-x-4">
          {onSearch && <SearchInput placeholder="Search..." className="w-80" onChange={onSearch} />}

          <NotificationDropdown triggerIcon={<Mail className="h-4 w-4" />} />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100"
              >
                <Avatar className="h-8 w-8 bg-blue-100">
                  <AvatarFallback className="text-blue-700">{userName.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{userName}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white/95 backdrop-blur-sm border-blue-200">
              <DropdownMenuItem className="text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem className="text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <Breadcrumb />
    </header>
  )
}
