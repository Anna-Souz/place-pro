"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getJobs, deleteJobPosting, updateJobPosting } from "@/lib/data"
import { Eye, Edit, Trash2, Plus } from "lucide-react"
import Link from "next/link"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts"

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [jobs, setJobs] = useState(getJobs())
  const [editing, setEditing] = useState<any | null>(null)
  const [editForm, setEditForm] = useState<any | null>(null)

  const statusTotals = jobs.reduce(
    (acc, job) => {
      acc[job.status] = (acc[job.status] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const statusDistribution = [
    { status: "Active", value: statusTotals.active ?? 0, color: "#22c55e" },
    { status: "Closed", value: statusTotals.closed ?? 0, color: "#ef4444" },
    { status: "Draft", value: statusTotals.draft ?? 0, color: "#f59e0b" },
  ].filter((item) => item.value > 0)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "closed":
        return "bg-red-500"
      case "draft":
        return "bg-yellow-500"
      default:
        return "bg-cyan-500"
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar userType="company" />
      <div className="flex-1 ml-64">
        <Header title="Job Postings" userName="HR Manager" onSearch={setSearchQuery} />
        <main className="p-6 space-y-6">
          {/* Header Actions */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Manage Job Postings</h2>
              <p className="text-muted-foreground">Create and manage your job openings</p>
            </div>
            <Link href="/company/post-job">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Post New Job
              </Button>
            </Link>
          </div>

          {/* Job Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">5</div>
                <div className="text-sm text-muted-foreground">Active Jobs</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">12</div>
                <div className="text-sm text-muted-foreground">Total Applications</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">3</div>
                <div className="text-sm text-muted-foreground">Draft Jobs</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">8</div>
                <div className="text-sm text-muted-foreground">Closed Jobs</div>
              </CardContent>
            </Card>
          </div>

          

          {/* Jobs Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Job Postings</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job Title</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Salary</TableHead>
                    <TableHead>Deadline</TableHead>
                    <TableHead>Applications</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobs.map((job) => (
                    <TableRow key={job.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{job.title}</p>
                          <p className="text-sm text-muted-foreground">{job.type}</p>
                        </div>
                      </TableCell>
                      <TableCell>{job.location}</TableCell>
                      <TableCell>{job.salary}</TableCell>
                      <TableCell>{job.deadline}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">5 applications</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(job.status)} variant="secondary">
                          {job.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => { setEditing(job); setEditForm({ ...job }) }}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => {
                              if (deleteJobPosting(job.id)) setJobs(jobs.filter((j) => j.id !== job.id))
                            }}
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
      {/* Edit Job Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold">Edit Job</h3>
            <div className="grid grid-cols-1 gap-3">
              <div>
                <label className="text-sm">Title</label>
                <input className="w-full border rounded px-2 py-1" value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} />
              </div>
              <div>
                <label className="text-sm">Location</label>
                <input className="w-full border rounded px-2 py-1" value={editForm.location} onChange={(e) => setEditForm({ ...editForm, location: e.target.value })} />
              </div>
              <div>
                <label className="text-sm">Salary</label>
                <input className="w-full border rounded px-2 py-1" value={editForm.salary} onChange={(e) => setEditForm({ ...editForm, salary: e.target.value })} />
              </div>
              <div>
                <label className="text-sm">Status</label>
                <select className="w-full border rounded px-2 py-1" value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}>
                  <option value="active">active</option>
                  <option value="closed">closed</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button className="px-3 py-1 border rounded" onClick={() => { setEditing(null); setEditForm(null) }}>Cancel</button>
              <button className="px-3 py-1 bg-cyan-600 text-white rounded" onClick={() => {
                if (updateJobPosting(editForm.id, editForm)) {
                  setJobs(jobs.map((j) => (j.id === editForm.id ? { ...j, ...editForm } : j)))
                }
                setEditing(null)
                setEditForm(null)
              }}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
