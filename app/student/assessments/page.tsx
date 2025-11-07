"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { getStudents } from "@/lib/data"
import { BookOpen, Clock, CheckCircle } from "lucide-react"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Legend } from "recharts"

const assessments = [
  {
    id: "1",
    title: "Programming Skills",
    description: "Test your coding abilities and best practices",
    score: 25,
    maxScore: 100,
    status: "completed",
    duration: "45 min",
  },
  {
    id: "2",
    title: "Communication Skills",
    description: "Evaluate your written and verbal communication",
    score: 72,
    maxScore: 100,
    status: "completed",
    duration: "30 min",
  },
  {
    id: "3",
    title: "Problem Solving",
    description: "Assess your analytical and logical thinking",
    score: 0,
    maxScore: 100,
    status: "available",
    duration: "60 min",
  },
  {
    id: "4",
    title: "Technical Interview Prep",
    description: "Practice common technical interview questions",
    score: 0,
    maxScore: 100,
    status: "locked",
    duration: "90 min",
  },
  {
    id: "2",
    title: "Communication Skills",
    description: "Evaluate your written and verbal communication",
    score: 72,
    maxScore: 100,
    status: "completed",
    duration: "30 min",
  },
  {
    id: "4",
    title: "Java Skills",
    description: "Evaluate your written and verbal communication",
    score: 68,
    maxScore: 100,
    status: "completed",
    duration: "30 min",
  },
  {
    id: "5",
    title: "Reading Skills",
    description: "Evaluate your written and verbal communication",
    score: 38,
    maxScore: 100,
    status: "completed",
    duration: "30 min",
  },
  {
    id: "6",
    title: "Reading Skills",
    description: "Evaluate your written and verbal communication",
    score:10,
    maxScore: 100,
    status: "completed",
    duration: "30 min",
  },
  {
    id: "7",
    title: "Reading Skills",
    description: "Evaluate your written and verbal communication",
    score: 43,
    maxScore: 100,
    status: "completed",
    duration: "30 min",
  },
  
]

export default function AssessmentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const student = getStudents()[0]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "available":
        return <BookOpen className="h-5 w-5 text-blue-500" />
      case "locked":
        return <Clock className="h-5 w-5 text-cyan-400" />
      default:
        return <BookOpen className="h-5 w-5" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600"
      case "available":
        return "text-blue-600"
      case "locked":
        return "text-cyan-400"
      default:
        return "text-cyan-600"
    }
  }

  const completedAssessments = assessments
    .filter((assessment) => assessment.status === "completed")
    .map((assessment) => ({
      title: assessment.title,
      score: assessment.score,
      max: assessment.maxScore,
    }))

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar userType="student" />
      <div className="flex-1 ml-64">
        <Header title="Skill Assessments" userName={student.name} onSearch={setSearchQuery} />
        <main className="p-6 space-y-6">
          {completedAssessments.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Score Distribution</CardTitle>
                <CardDescription>Compare your performance across completed tracks</CardDescription>
              </CardHeader>
              <CardContent className="h-[220px]">
                <ChartContainer config={{ score: { label: "Score", color: "#0ea5e9" } }} className="h-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={completedAssessments}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="title" stroke="#0f172a" />
                      <YAxis stroke="#0f172a" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="score" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          )}

          {/* Assessment Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">2</div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">1</div>
                <div className="text-sm text-muted-foreground">Available</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-cyan-600 mb-2">78.5</div>
                <div className="text-sm text-muted-foreground">Average Score</div>
              </CardContent>
            </Card>
          </div>

          
         
            
          

          {/* Available Assessments */}
          <Card>
            <CardHeader>
              <CardTitle>Available Assessments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {assessments.map((assessment) => (
                  <Card key={assessment.id} className="border-2">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(assessment.status)}
                          <h3 className="font-semibold">{assessment.title}</h3>
                        </div>
                        <span className={`text-xs font-medium ${getStatusColor(assessment.status)}`}>
                          {assessment.status}
                        </span>
                      </div>

                      <p className="text-sm text-muted-foreground mb-3">{assessment.description}</p>

                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                        <span>Duration: {assessment.duration}</span>
                        {assessment.status === "completed" && <span>Score: {assessment.score}/100</span>}
                      </div>

                      {assessment.status === "completed" && (
                        <Progress value={(assessment.score / assessment.maxScore) * 100} className="h-2 mb-3" />
                      )}

                      <Button
                        className="w-full"
                        variant={assessment.status === "completed" ? "outline" : "default"}
                        disabled={assessment.status === "locked"}
                      >
                        {assessment.status === "completed"
                          ? "View Results"
                          : assessment.status === "available"
                            ? "Start Assessment"
                            : "Locked"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
