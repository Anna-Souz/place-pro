"use client"

import { useMemo, useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { getStudents, Application } from "@/lib/data"
import { Eye, Filter } from "lucide-react"

export default function ApplicationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selected, setSelected] = useState<Application | null>(null)
  const student = getStudents()[0]

  const applications = student.applications

  const counts = useMemo(() => {
    return {
      total: applications.length,
      review: applications.filter((a) => a.status === "applied" || a.status === "shortlisted").length,
      interview: applications.filter((a) => a.status === "interview").length,
      selected: applications.filter((a) => a.status === "selected").length,
    }
  }, [applications])

  const filtered = useMemo(() => {
    let list = applications
    if (statusFilter !== "all") {
      list = list.filter((a) => a.status === statusFilter)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter((a) => a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q))
    }
    return list
  }, [applications, statusFilter, searchQuery])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "selected":
        return "bg-blue-500"
      case "interview":
        return "bg-blue-500"
      case "applied":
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
      <Sidebar userType="student" />
      <div className="flex-1 ml-64">
        <Header title="My Applications" userName={student.name} onSearch={setSearchQuery} />
        <main className="p-6 space-y-6">
          {/* Application Status Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-[#2F6FFB]">{counts.total}</div>
                <div className="text-sm text-gray-500">Total Applications</div>
              </CardContent>
            </Card>
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">{counts.review}</div>
                <div className="text-sm text-gray-500">Under Review</div>
              </CardContent>
            </Card>
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-[#2F6FFB]">{counts.interview}</div>
                <div className="text-sm text-gray-500">Interview</div>
              </CardContent>
            </Card>
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{counts.selected}</div>
                <div className="text-sm text-gray-500">Selected</div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="bg-white border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <Filter className="h-5 w-5" />
                Filter Applications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="applied">Applied</SelectItem>
                    <SelectItem value="shortlisted">Shortlisted</SelectItem>
                    <SelectItem value="interview">Interview</SelectItem>
                    <SelectItem value="selected">Selected</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Applications Table */}
          <Card className="bg-white border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-gray-900">Application History</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Applied Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground">
                        No applications found
                      </TableCell>
                    </TableRow>
                  )}
                  {filtered.map((application) => (
                    <TableRow key={application.id}>
                      <TableCell className="font-medium">{application.company}</TableCell>
                      <TableCell>{application.role}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(application.status)} variant="secondary">
                          {application.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{application.appliedDate}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={() => setSelected(application)}>
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Details Modal */}
          <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
            <DialogContent className="max-w-lg">
              {selected && (
                <>
                  <DialogHeader>
                    <DialogTitle>{selected.role} at {selected.company}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Status</span>
                      <Badge className={getStatusColor(selected.status)} variant="secondary">{selected.status}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Applied Date</span>
                      <span className="text-sm">{selected.appliedDate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Application ID</span>
                      <span className="text-sm">{selected.id}</span>
                    </div>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  )
}
