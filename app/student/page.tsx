"use client"

import { useState, useEffect, useRef } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { StatCard } from "@/components/ui/stat-card"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { getStudents } from "@/lib/data"
import { useNotifications } from "@/contexts/app-context"
import { User, FileText, BookOpen, TrendingUp, Mail, Phone, Zap, Target, Star, Clock, Plus } from "lucide-react"

const skillsData = [
  { skill: "Programming", score: 85, fullMark: 100 },
  { skill: "Communication", score: 72, fullMark: 100 },
  { skill: "Problem Solving", score: 90, fullMark: 100 },
  { skill: "Teamwork", score: 78, fullMark: 100 },
  { skill: "Leadership", score: 65, fullMark: 100 },
  { skill: "Technical Writing", score: 80, fullMark: 100 },
]

const weeklyPreparation = [
  { week: "Week 1", coding: 6, mock: 2, networking: 1 },
  { week: "Week 2", coding: 7, mock: 2.5, networking: 1.5 },
  { week: "Week 3", coding: 8, mock: 3, networking: 2 },
  { week: "Week 4", coding: 9, mock: 3.5, networking: 2.5 },
]

export default function StudentDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const student = getStudents()[0] // Mock current student
  const { addNotification } = useNotifications()
  const notificationAdded = useRef(false)

  const applicationStatusBreakdown = student.applications.reduce(
    (acc, app) => {
      const label = app.status.charAt(0).toUpperCase() + app.status.slice(1)
      acc[label] = (acc[label] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const applicationStatusData = Object.entries(applicationStatusBreakdown).map(([status, value], index) => {
    const palette = ["#22c55e", "#f97316", "#0ea5e9", "#8b5cf6", "#ef4444"]
    return { status, value, color: palette[index % palette.length] }
  })

  useEffect(() => {
    if (!notificationAdded.current) {
      addNotification({
        title: "Welcome back!",
        message: "You have 3 new tasks to complete today.",
        type: "info",
        read: false,
      })
      notificationAdded.current = true
    }
  }, [addNotification])

  return (
    <div className="flex min-h-screen bg-[#F0F5FA]">
      <Sidebar userType="student" />
      <div className="flex-1 ml-64">
        <Header
          title={`Welcome back, ${student.name.split(" ")[0]}!`}
          userName={student.name}
          onSearch={setSearchQuery}
        />
        <main className="p-6 space-y-6">
          <Card className="card-gradient text-white border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl text-black/90 font-bold mb-2">Hello {student.name.split(" ")[0]}!</h2>
                  <p className="text-black/90">You have 3 new tasks. It is a lot of work for today! So let's start!</p>
                  <Button variant="secondary" className="mt-4 bg-white text-black hover:bg-gray-50">
                    Review Tasks
                  </Button>
                </div>
                <div className="hidden md:block">
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
                    <User className="h-16 w-16 text-white" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Profile Completion"
              value="85%"
              subtitle="Almost complete"
              icon={<User className="h-6 w-6" />}
            />
            <StatCard
              title="Career Readiness Score"
              value={`${student.readinessScore}/100`}
              subtitle="Good progress"
              icon={<TrendingUp className="h-6 w-6" />}
            />
            <StatCard
              title="Applications Status"
              value={student.applications.length}
              subtitle="Active applications"
              icon={<FileText className="h-6 w-6" />}
            />
            <StatCard
              title="Skill Assessments"
              value="6"
              subtitle="Completed"
              icon={<BookOpen className="h-6 w-6" />}
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm border-blue-400">
              <CardHeader>
                <CardTitle className="text-black">Profile Completion</CardTitle>
                <CardDescription>Complete your profile to increase visibility</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Basic Information</span>
                    <span className="text-blue-600">✓ Complete</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Skills & Experience</span>
                    <span className="text-yellow-600">80% Complete</span>
                  </div>
                  <Progress value={80} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Resume Upload</span>
                    <span className="text-red-600">Pending</span>
                  </div>
                  <Progress value={0} className="h-2" />
                </div>
                <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">Complete Profile</Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-400">
              <CardHeader>
                <CardTitle className="text-black">Skills Assessment Radar</CardTitle>
                <CardDescription>Your skill assessment results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full h-[220px] flex items-center justify-center">
                  <ChartContainer
                    config={{
                      score: {
                        label: "Score",
                        color: "hsl(var(--chart-1))",
                      },
                    }}
                    className="w-full h-full"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={skillsData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12, fill: "#000" }} />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                        <Radar
                          name="Skills"
                          dataKey="score"
                          stroke="#0891b2"
                          fill="#0891b2"
                          fillOpacity={0.3}
                          strokeWidth={2}
                        />
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm border-blue-400">
              <CardHeader>
                <CardTitle className="text-black">Weekly Preparation Time</CardTitle>
                <CardDescription>Track how you are investing preparation hours</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[220px]">
                  <ChartContainer
                    config={{
                      coding: { label: "Coding Practice", color: "#0ea5e9" },
                      mock: { label: "Mock Interviews", color: "#22c55e" },
                      networking: { label: "Networking", color: "#f97316" },
                    }}
                    className="h-full"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={weeklyPreparation}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#bae6fd" />
                        <XAxis dataKey="week" stroke="#0f172a" />
                        <YAxis stroke="#0f172a" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend />
                        <Area type="monotone" dataKey="coding" stroke="#0ea5e9" fill="#bae6fd" fillOpacity={0.6} />
                        <Area type="monotone" dataKey="mock" stroke="#22c55e" fill="#bbf7d0" fillOpacity={0.6} />
                        <Area type="monotone" dataKey="networking" stroke="#f97316" fill="#fed7aa" fillOpacity={0.6} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              </CardContent>
            </Card>

            {applicationStatusData.length > 0 && (
              <Card className="bg-white/80 backdrop-blur-sm border-blue-400">
                <CardHeader>
                  <CardTitle className="text-black">Application Status Mix</CardTitle>
                  <CardDescription>Where your job search currently stands</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[220px]">
                    <ChartContainer config={{ value: { label: "Applications", color: "#22c55e" } }} className="h-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Legend layout="horizontal" verticalAlign="bottom" iconType="circle" />
                          <Pie data={applicationStatusData} dataKey="value" nameKey="status" innerRadius={60} outerRadius={100}>
                            {applicationStatusData.map((item) => (
                              <Cell key={item.status} fill={item.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Recent Applications & Linked Teachers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm border-blue-400">
              <CardHeader>
                <CardTitle className="text-black">Recent Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {student.applications.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between p-3 border border-blue-200 rounded-lg bg-white/50"
                    >
                      <div>
                        <p className="font-medium text-black">{app.role}</p>
                        <p className="text-sm text-gray-600">{app.company}</p>
                      </div>
                      <Badge
                        variant={
                          app.status === "selected" ? "default" : app.status === "interview" ? "secondary" : "outline"
                        }
                        className={
                          app.status === "selected"
                            ? "bg-blue-100 text-blue-800"
                            : app.status === "interview"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-blue-300 text-blue-800"
                        }
                        
                      >
                        {app.status}
                      </Badge>
                    </div>
                  ))}
                  <Link href="/student/applications" className="block">
                    <Button variant="outline" className="w-full bg-white/50 border-blue-300 text-black hover:bg-blue-500">
                      View All Applications
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-blue-400">
              <CardHeader>
                <CardTitle className="text-black">Linked Teachers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 border border-blue-200 rounded-lg bg-white/50">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-black">Mary Johnson (mentor)</p>
                      <p className="text-sm text-gray-600">Science</p>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-300">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-300">
                        <Phone className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 border border-blue-200 rounded-lg bg-white/50">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-black">James Brown</p>
                      <p className="text-sm text-gray-600">Foreign Language (Chinese)</p>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-300">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-300">
                        <Phone className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
