"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { StatCard } from "@/components/ui/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, } from "@/components/ui/chart"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  AreaChart,
  Area,
  Legend,
  PieChart,
  Pie,
  Cell,
  Line,
  LineChart,
} from "recharts"
import { getHiringPipeline } from "@/lib/data"
import { Users, Briefcase, Calendar, TrendingUp } from "lucide-react"

export default function CompanyDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const pipeline = getHiringPipeline()

  const pipelineVelocity = [
    { period: "Week 1", applications: 95, interviews: 28, offers: 6 },
    { period: "Week 2", applications: 112, interviews: 34, offers: 8 },
    { period: "Week 3", applications: 126, interviews: 39, offers: 10 },
    { period: "Week 4", applications: 138, interviews: 45, offers: 12 },
  ]

  const offerConversionTrend = pipelineVelocity.map((item) => ({
    ...item,
    conversion: Number(((item.offers / item.applications) * 100).toFixed(1)),
  }))

  const stageDistribution = pipeline.funnel

  return (
    <div className="flex min-h-screen bg-[#F0F5FA]">
      <Sidebar userType="company" />
      <div className="flex-1 ml-64">
        <Header title="Hiring Pipeline" userName="HR Manager" onSearch={setSearchQuery} />
        <main className="p-6 space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Open Positions"
              value={pipeline.openPositions}
              subtitle="Active job postings"
              icon={<Briefcase className="h-6 w-6" />}
              trend={{ value: 8.2, isPositive: true }}
            />
            <StatCard
              title="Shortlisted"
              value={pipeline.shortlisted}
              subtitle="Candidates reviewed"
              icon={<Users className="h-6 w-6" />}
              trend={{ value: 12.5, isPositive: true }}
            />
            <StatCard
              title="Interviews"
              value={pipeline.interviews}
              subtitle="Scheduled interviews"
              icon={<Calendar className="h-6 w-6" />}
              trend={{ value: 5.3, isPositive: true }}
            />
            <StatCard
              title="Offers Extended"
              value={pipeline.offersExtended}
              subtitle="Job offers sent"
              icon={<TrendingUp className="h-6 w-6" />}
              trend={{ value: 15.7, isPositive: true }}
            />
          </div>

          <Card className="bg-white border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-gray-900">Hiring Funnel</CardTitle>
              <CardDescription className="text-gray-600">Track your recruitment process stages</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  count: {
                    label: "Candidates",
                    color: "#2F6FFB",
                  },
                }}
                className="h-[240px]"
              >
                <ResponsiveContainer width="100%" height="100%">
  <LineChart data={pipeline.funnel}>
    <CartesianGrid strokeDasharray="3 3" stroke="#e0f2fe" />
    <XAxis dataKey="stage" stroke="#2F6FFB" />
    <YAxis stroke="#2F6FFB" />
    <ChartTooltip content={<ChartTooltipContent />} />
    <Line
      type="monotone"
      dataKey="count"
      stroke="#2F6FFB"
      strokeWidth={2}
      dot={{ r: 4 }}
      activeDot={{ r: 6 }}
    />
  </LineChart>
</ResponsiveContainer>

              </ChartContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-900">New application received</p>
                      <p className="text-sm text-gray-600">Software Engineer - Arjun Sharma</p>
                    </div>
                    <span className="text-xs text-gray-500">2h ago</span>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-900">Interview scheduled</p>
                      <p className="text-sm text-gray-600">Data Analyst - Priya Singh</p>
                    </div>
                    <span className="text-xs text-gray-500">4h ago</span>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <div>
                      <p className="font-medium text-gray-900">Offer accepted</p>
                      <p className="text-sm text-gray-600">Frontend Developer - Rahul Kumar</p>
                    </div>
                    <span className="text-xs text-gray-500">1d ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900">Recruitment Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">Average Time to Hire</span>
                    <span className="font-medium text-gray-900">24 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">Offer Acceptance Rate</span>
                    <span className="font-medium text-blue-600">85%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">Cost per Hire</span>
                    <span className="font-medium text-gray-900">₹3,21,000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">Quality of Hire Score</span>
                    <span className="font-medium text-gray-900">4.2/5</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900">Pipeline Velocity</CardTitle>
                <CardDescription className="text-gray-600">
                  Weekly movement of candidates across the funnel
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    applications: { label: "Applications", color: "#2563eb" },
                    interviews: { label: "Interviews", color: "#0891b2" },
                    offers: { label: "Offers", color: "#8b5cf6" },
                  }}
                  className="h-[240px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={pipelineVelocity}>
                      <defs>
                        <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0.05} />
                        </linearGradient>
                        <linearGradient id="colorInterviews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0891b2" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#0891b2" stopOpacity={0.05} />
                        </linearGradient>
                        <linearGradient id="colorOffers" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.05} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="period" stroke="#1e293b" />
                      <YAxis stroke="#1e293b" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Area type="monotone" dataKey="applications" stroke="#2563eb" fill="url(#colorApplications)" />
                      <Area type="monotone" dataKey="interviews" stroke="#0891b2" fill="url(#colorInterviews)" />
                      <Area type="monotone" dataKey="offers" stroke="#8b5cf6" fill="url(#colorOffers)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900">Stage Conversion Insights</CardTitle>
                <CardDescription className="text-gray-600">
                  Offer conversion rate compared to funnel volume
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center justify-center">

                  
                  <ChartContainer
  config={{ count: { label: "Candidates", color: "#6366f1" } }}
  className="h-[200px] flex items-center justify-center"
>
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={stageDistribution} layout="vertical">
      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
      <XAxis type="number" />
      <YAxis dataKey="stage" type="category" width={100} />
      <ChartTooltip content={<ChartTooltipContent />} />
      <Bar dataKey="count" radius={[4, 4, 0, 0]}>
        {stageDistribution.map((s) => (
          <Cell key={s.stage} fill={s.color} />
        ))}
      </Bar>
    </BarChart>
  </ResponsiveContainer>
</ChartContainer>


                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
