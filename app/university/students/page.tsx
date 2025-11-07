"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AdvancedSearch } from "@/components/ui/advanced-search"
import { StudentDetailModal } from "@/components/ui/detail-modal"
import { getStudents, searchStudents } from "@/lib/data"
import { Eye, Plus, Edit, Trash2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts"

const searchFilters = [
  {
    key: "course",
    label: "Course",
    type: "select" as const,
    options: [
      { value: "computer-science", label: "Computer Science" },
      { value: "electronics", label: "Electronics" },
      { value: "mechanical", label: "Mechanical" },
      { value: "civil", label: "Civil" },
    ],
  },
  {
    key: "cgpa",
    label: "Minimum CGPA",
    type: "number" as const,
    placeholder: "e.g. 7.0",
  },
]

export default function StudentsPage() {
  const [students, setStudents] = useState(getStudents())
  const [selectedStudent, setSelectedStudent] = useState<any>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editForm, setEditForm] = useState<any>(null)

  const handleSearch = (query: string, filters: Record<string, any>) => {
    const results = searchStudents(query, filters)
    setStudents(results)
  }

  const handleViewProfile = (student: any) => {
    setSelectedStudent(student)
    setIsDetailModalOpen(true)
  }

  const handleAddStudent = () => {
    const newStudent = {
      id: (students.length + 1).toString(),
      name: "New Student",
      email: "new@student.edu",
      course: "Computer Science",
      cgpa: 0,
      readinessScore: 0,
      applications: [],
      skills: [],
      profile: {
        fullName: "New Student",
        email: "new@student.edu",
        phone: "",
        course: "Computer Science",
        year: "First Year",
        cgpa: 0,
        skills: [],
      },
    }
    setStudents([newStudent, ...students])
  }

  const handleEditStudent = (student: any) => {
    setEditForm({ ...student })
    setIsEditModalOpen(true)
  }

  const saveEditStudent = () => {
    setStudents(students.map((s) => (s.id === editForm.id ? { ...editForm } : s)))
    setIsEditModalOpen(false)
  }

  const handleDeleteStudent = (id: string) => {
    setStudents(students.filter((s) => s.id !== id))
  }

  const getReadinessColor = (score: number) => {
    if (score >= 80) return "bg-green-500"
    if (score >= 60) return "bg-yellow-500"
    return "bg-red-500"
  }

  const readinessComparison = students.map((student) => ({
    name: student.name.split(" ")[0],
    readiness: student.readinessScore,
    cgpa: Number(student.cgpa.toFixed(1)),
  }))

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar userType="university" />
      <div className="flex-1 ml-64">
        <Header title="Student Management" userName="Admin" />
        <main className="p-6 space-y-6">
          {/* Advanced Search */}
          <AdvancedSearch
            onSearch={handleSearch}
            filters={searchFilters}
            placeholder="Search by name, course, email, or skills..."
          />

          

          {/* Students Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-black">Students ({students.length} found)</CardTitle>
                <Button onClick={handleAddStudent}>
                  <Plus className="h-4 w-4 mr-2" /> Add Student
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-black">Name</TableHead>
                    <TableHead className="text-black">Course</TableHead>
                    <TableHead className="text-black">CGPA</TableHead>
                    <TableHead className="text-black">Readiness Score</TableHead>
                    <TableHead className="text-black">Applications</TableHead>
                    <TableHead className="text-black">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium text-black">{student.name}</TableCell>
                      <TableCell className="text-black">{student.course}</TableCell>
                      <TableCell className="text-black">{student.cgpa}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${getReadinessColor(student.readinessScore)}`} />
                          <span className="text-black">{student.readinessScore}/100</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{student.applications.length} active</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleViewProfile(student)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleEditStudent(student)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => handleDeleteStudent(student.id)}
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

      <StudentDetailModal
        student={selectedStudent}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
      />

      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-black">Edit Student</DialogTitle>
          </DialogHeader>
          {editForm && (
            <div className="space-y-3">
              <div className="space-y-1">
                <Label className="text-black">Full Name</Label>
                <Input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label className="text-black">Email</Label>
                <Input value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label className="text-black">Course</Label>
                <Input value={editForm.course} onChange={(e) => setEditForm({ ...editForm, course: e.target.value })} />
              </div>
              <div className="space-y-1">
                <Label className="text-black">CGPA</Label>
                <Input type="number" value={editForm.cgpa} onChange={(e) => setEditForm({ ...editForm, cgpa: Number(e.target.value) })} />
              </div>
              <div className="flex justify-end gap-2 mt-2">
                <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
                <Button onClick={saveEditStudent}>Save</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
