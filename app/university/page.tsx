"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { StatCard } from "@/components/ui/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  Legend,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
} from "recharts"
import { getPlacementAnalytics } from "@/lib/data"
import { TrendingUp, Users, Building2, Award, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function UniversityDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const analytics = getPlacementAnalytics()

  // Mock pending tasks count
  const pendingTasksCount = 8

  const departmentDistribution = [
    { department: "Computer Science", placed: 120, color: "#2563eb" },
    { department: "Electronics", placed: 85, color: "#22d3ee" },
    { department: "Mechanical", placed: 68, color: "#f97316" },
    
    
  ]

  const conversionTrend = analytics.trends.map((entry) => ({
    month: entry.month,
    applications: entry.applications,
    placements: entry.placements,
    conversion: Number(((entry.placements / entry.applications) * 100).toFixed(1)),
  }))

  const offerBreakdown = [
    { name: "Accepted", value: 62, fill: "#16a34a" },
    { name: "Pending", value: 21, fill: "#f59e0b" },
    { name: "Declined", value: 6, fill: "#ef4444" },
  ]

  return (
    <div className="flex min-h-screen bg-[#F0F5FA]">
      <Sidebar userType="university" />
      <div className="flex-1 ml-64">
        <Header title="Placement Analytics" userName="Admin" onSearch={setSearchQuery} />
        <main className="p-6 space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Placement Rate"
              value={`${analytics.placementRate}%`}
              subtitle="Students placed"
              icon={<TrendingUp className="h-6 w-6" />}
              trend={{ value: 5.2, isPositive: true }}
            />
            <StatCard
              title="Average Package"
              value={`${analytics.averagePackage} LPA`}
              subtitle="Average salary"
              icon={<Award className="h-6 w-6" />}
              trend={{ value: 8.1, isPositive: true }}
            />
            <StatCard
              title="Total Companies"
              value={analytics.totalCompanies}
              subtitle="Registered companies"
              icon={<Building2 className="h-6 w-6" />}
              trend={{ value: 12.3, isPositive: true }}
            />
            <StatCard
              title="Total Offers"
              value={analytics.totalOffers}
              subtitle="Job offers received"
              icon={<Users className="h-6 w-6" />}
              trend={{ value: 15.7, isPositive: true }}
            />
          </div>

          <Card className="bg-white border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-gray-900">Analytics</CardTitle>
              <CardDescription className="text-gray-600">Interactive charts and visualizations</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="line">
                <TabsList>
                  <TabsTrigger value="line">Trends</TabsTrigger>
                  <TabsTrigger value="bar">Monthly Comparison</TabsTrigger>
                </TabsList>
                <TabsContent value="line">
                  <ChartContainer
                    config={{
                      placements: {
                        label: "Placements",
                        color: "#2F6FFF",
                      },
                      applications: {
                        label: "Applications",
                        color: "#3b82f6",
                      },
                    }}
                    className="h-[220px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={analytics.trends}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0f2fe" />
                        <XAxis dataKey="month" stroke="#2F6FFB" />
                        <YAxis stroke="#2F6FFB" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="placements" stroke="#2F6FFB" strokeWidth={2} name="Placements" />
                        <Line type="monotone" dataKey="applications" stroke="#3b82f6" strokeWidth={2} name="Applications" />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </TabsContent>
                <TabsContent value="bar">
                  <ChartContainer
                    config={{ count: { label: "Count", color: "#2F6FFB" } }}
                    className="h-[220px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={analytics.trends} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0f2fe" />
                        <XAxis type="number" stroke="#2F6FFB" />
                        <YAxis type="category" dataKey="month" width={60} stroke="#2F6FFB" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="placements" fill="#2F6FFB" radius={[0,4,4,0]} />
                        <Bar dataKey="applications" fill="#3b82f6" radius={[0,4,4,0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Department Placement Share</CardTitle>
              </CardHeader>
              <CardContent className="h-[220px]">
                <ChartContainer
                  config={{ placed: { label: "Placed", color: "#2563eb" } }}
                  className="h-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Pie
                        data={departmentDistribution}
                        dataKey="placed"
                        nameKey="department"
                        innerRadius={55}
                        outerRadius={100}
                        paddingAngle={3}
                      >
                        {departmentDistribution.map((dept) => (
                          <Cell key={dept.department} fill={dept.color} />
                        ))}
                      </Pie>
                      <Legend
  layout="horizontal"
  verticalAlign="bottom"
  iconType="circle"
  wrapperStyle={{ marginBottom: - 20 }}
/>

                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Recent Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-900">New company registered</span>
                    <span className="text-gray-500">2h ago</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-900">Student profile updated</span>
                    <span className="text-gray-500">4h ago</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-900">Job posting approved</span>
                    <span className="text-gray-500">6h ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Offer Pipeline Health</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px]">
                  <ChartContainer config={{ value: { label: "Offers" } }} className="h-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart innerRadius="20%" outerRadius="90%" data={offerBreakdown} startAngle={90} endAngle={-270}>
                        <RadialBar minAngle={15} background clockWise dataKey="value" cornerRadius={8} />
                        <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </RadialBarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-gray-900">Review Tasks</CardTitle>
                  {pendingTasksCount > 0 && (
                    <div className="flex items-center gap-1 bg-red-100 px-2 py-1 rounded-full">
                      <Clock className="h-3 w-3 text-red-600" />
                      <span className="text-xs font-medium text-red-600">{pendingTasksCount}</span>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-900">Application reviews</span>
                    <span className="font-medium text-gray-900">3 pending</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-900">Company approvals</span>
                    <span className="font-medium text-gray-900">2 pending</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-900">Job posting reviews</span>
                    <span className="font-medium text-gray-900">3 pending</span>
                  </div>
                </div>
                <div className="mt-4">
                  <Link href="/university/tasks">
                    <Button size="sm" className="w-full bg-[#2F6FFB] hover:bg-[#1d4ed8]">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Review Tasks
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          
        </main>
      </div>
    </div>
  )
}
