"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Users, Building2, GraduationCap, ArrowRight } from "lucide-react"

export default function HomePage() {
  const router = useRouter()

  const portals = [
    {
      title: "University Portal",
      description: "Manage placement analytics, students, and company relations",
      icon: BarChart3,
      href: "/university",
      color: "bg-[#2F6FFB]",
    },
    {
      title: "Student Portal",
      description: "Track applications, assessments, and manage your profile",
      icon: Users,
      href: "/student",
      color: "bg-[#2F6FFB]",
    },
    {
      title: "Company Portal",
      description: "Manage hiring pipeline, candidates, and job postings",
      icon: Building2,
      href: "/company",
      color: "bg-[#2F6FFB]",
    },
  ]

  return (
    <div className="min-h-screen bg-[#F0F5FA] flex items-center justify-center p-6">
      <div className="max-w-6xl w-full">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-[#2F6FFB] rounded-xl flex items-center justify-center mr-4">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900">PlacementPro</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive Placement Management System
          </p>
          <p className="text-gray-500 mt-2">
            Empowering students, universities, and companies in the placement ecosystem
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {portals.map((portal) => {
            const Icon = portal.icon
            return (
              <Card
                key={portal.title}
                className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onClick={() => router.push(portal.href)}
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`${portal.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-3">{portal.title}</CardTitle>
                  <CardDescription className="text-gray-600 text-base leading-relaxed">
                    {portal.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button
                    className="w-full bg-[#2F6FFB] hover:bg-[#1d4ed8] text-white shadow-md group-hover:shadow-lg transition-all duration-300"
                    onClick={() => router.push(portal.href)}
                  >
                    Enter Portal
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

      </div>
    </div>
  )
}
