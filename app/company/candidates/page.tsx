"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AdvancedSearch } from "@/components/ui/advanced-search"
import { Eye, Download, Trash2 } from "lucide-react"

const searchFilters = [
  {
    key: "skills",
    label: "Skills",
    type: "select" as const,
    options: [
      { value: "javascript", label: "JavaScript" },
      { value: "python", label: "Python" },
      { value: "react", label: "React" },
      { value: "nodejs", label: "Node.js" },
      { value: "java", label: "Java" },
    ],
  },
  {
    key: "cgpa",
    label: "Minimum CGPA",
    type: "number" as const,
    placeholder: "e.g. 7.0",
  },
]

const mockCandidates = [
  {
    id: "1",
    name: "Arjun Sharma",
    email: "arjun@example.com",
    course: "Computer Science",
    cgpa: 8.5,
    skills: ["JavaScript", "React", "Node.js"],
    experience: "Fresher",
    status: "shortlisted",
  },
  {
    id: "2",
    name: "Priya Singh",
    email: "priya@example.com",
    course: "Electronics",
    cgpa: 8.2,
    skills: ["Python", "Data Analysis", "SQL"],
    experience: "6 months",
    status: "interview",
  },
  {
    id: "3",
    name: "Rahul Kumar",
    email: "rahul@example.com",
    course: "Computer Science",
    cgpa: 9.1,
    skills: ["React", "TypeScript", "AWS"],
    experience: "1 year",
    status: "selected",
  },
]

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState(mockCandidates)

  const handleSearch = (query: string, filters: Record<string, any>) => {
    let results = mockCandidates

    // Apply text search
    if (query.trim()) {
      results = results.filter(
        (candidate) =>
          candidate.name.toLowerCase().includes(query.toLowerCase()) ||
          candidate.email.toLowerCase().includes(query.toLowerCase()) ||
          candidate.course.toLowerCase().includes(query.toLowerCase()) ||
          candidate.skills.some((skill) => skill.toLowerCase().includes(query.toLowerCase())),
      )
    }

    // Apply filters
    if (filters.skills && filters.skills !== "all") {
      results = results.filter((candidate) =>
        candidate.skills.some((skill) => skill.toLowerCase().includes(filters.skills.toLowerCase())),
      )
    }

    if (filters.cgpa) {
      results = results.filter((candidate) => candidate.cgpa >= Number.parseFloat(filters.cgpa))
    }

    setCandidates(results)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "selected":
        return "bg-blue-500"
      case "interview":
        return "bg-blue-500"
      case "shortlisted":
        return "bg-yellow-500"
      case "rejected":
        return "bg-red-500"
      default:
        return "bg-cyan-500"
    }
  }

  return (
    <div className="flex min-h-screen bg-[#F0F5FA]">
      <Sidebar userType="company" />
      <div className="flex-1 ml-64">
        <Header title="Candidate Search" userName="HR Manager" />
        <main className="p-6 space-y-6">
          {/* Advanced Search */}
          <AdvancedSearch
            onSearch={handleSearch}
            filters={searchFilters}
            placeholder="Search by name, skills, or university..."
          />

          {/* Candidates Table */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Candidate Database ({candidates.length} found)</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" className="bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Export Results
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>CGPA</TableHead>
                    <TableHead>Skills</TableHead>
                    <TableHead>Experience</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {candidates.map((candidate) => (
                    <TableRow key={candidate.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{candidate.name}</p>
                          <p className="text-sm text-muted-foreground">{candidate.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{candidate.course}</TableCell>
                      <TableCell>{candidate.cgpa}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {candidate.skills.slice(0, 2).map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {candidate.skills.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{candidate.skills.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{candidate.experience}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(candidate.status)} variant="secondary">
                          {candidate.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            View Profile
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => setCandidates(candidates.filter((c) => c.id !== candidate.id))}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

        </main>
      </div>
    </div>
  )
}
