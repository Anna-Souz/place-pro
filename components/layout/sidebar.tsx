"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  Users,
  Building2,
  Calendar,
  User,
  FileText,
  BookOpen,
  Settings,
  LogOut,
  Home,
  Briefcase,
  Search,
  PlusCircle,
  TrendingUp,
  GraduationCap,
  Grid3X3,
  CheckSquare,
  Users2,
} from "lucide-react"

interface SidebarProps {
  userType: "university" | "student" | "company"
}

const navigationItems = {
  university: [
    { name: "Analytics", href: "/university", icon: BarChart3 },
    { name: "Students", href: "/university/students", icon: Users },
    { name: "Companies", href: "/university/companies", icon: Building2 },
    { name: "Events", href: "/university/events", icon: Calendar },
  ],
  student: [
    { name: "Dashboard", href: "/student", icon: Home },
    { name: "Applications", href: "/student/applications", icon: FileText },
    { name: "Assessments", href: "/student/assessments", icon: BookOpen },
    { name: "Profile", href: "/student/profile", icon: User },
  ],
  company: [
    { name: "Pipeline", href: "/company", icon: TrendingUp },
    { name: "Candidates", href: "/company/candidates", icon: Search },
    { name: "Job Postings", href: "/company/jobs", icon: Briefcase },
    { name: "Post Job", href: "/company/post-job", icon: PlusCircle },
  ],
}

export function Sidebar({ userType }: SidebarProps) {
  const pathname = usePathname()
  const items = navigationItems[userType]

  return (
    <div className="sidebar-gradient w-64 min-h-screen p-6 fixed left-0 top-0 z-50">
      {/* Logo Section */}
      <div className="mb-8 flex items-center space-x-3">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
          <GraduationCap className="h-5 w-5 text-[#2F6FFB]" />
        </div>
        <h2 className="text-xl font-bold text-white">PlacementPro</h2>
      </div>

      {/* Main Menu Section */}
      <div className="mb-8">
        <h3 className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-4">MAIN MENU</h3>
        <nav className="space-y-2">
          {items.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start text-white/90 hover:text-white hover:bg-white/10 transition-all duration-200",
                    isActive && "bg-white text-[#2F6FFB] hover:bg-white hover:text-[#2F6FFB] shadow-sm"
                  )}
                >
                  <Icon className="mr-3 h-4 w-4" />
                  {item.name}
                </Button>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* User Profile Section */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="flex items-center space-x-3 mb-4 p-3 bg-white/10 rounded-lg">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">Alex Chen</p>
            <p className="text-xs text-white/70">Software Engineer</p>
          </div>
        </div>
        
        <div className="space-y-1">
          <h3 className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">SETTINGS</h3>
          <Button
            variant="ghost"
            className="w-full justify-start text-white/90 hover:text-white hover:bg-white/10"
          >
            <LogOut className="mr-3 h-4 w-4" />
            Log Out
          </Button>
        </div>
      </div>
    </div>
  )
}
