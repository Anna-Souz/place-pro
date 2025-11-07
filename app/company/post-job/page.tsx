"use client"

import type React from "react"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { addJobPosting } from "@/lib/data"
import { useRouter } from "next/navigation"
import { Plus, X } from "lucide-react"

export default function PostJobPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const [jobData, setJobData] = useState({
    title: "",
    location: "",
    salary: "",
    type: "",
    description: "",
    requirements: [] as string[],
    deadline: "",
  })
  const [newRequirement, setNewRequirement] = useState("")

  const addRequirement = () => {
    if (newRequirement.trim() && !jobData.requirements.includes(newRequirement.trim())) {
      setJobData({
        ...jobData,
        requirements: [...jobData.requirements, newRequirement.trim()],
      })
      setNewRequirement("")
    }
  }

  const removeRequirement = (reqToRemove: string) => {
    setJobData({
      ...jobData,
      requirements: jobData.requirements.filter((req) => req !== reqToRemove),
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const created = addJobPosting({
      title: jobData.title,
      company: "Your Company",
      location: jobData.location,
      salary: jobData.salary,
      type: jobData.type || "Full-time",
      description: jobData.description,
      requirements: jobData.requirements,
      deadline: jobData.deadline,
      status: "active",
    })
    if (created) {
      router.push("/company/jobs")
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar userType="company" />
      <div className="flex-1 ml-64">
        <Header title="Post a New Job" userName="HR Manager" onSearch={setSearchQuery} />
        <main className="p-6 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Job Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g. Software Engineer"
                      value={jobData.title}
                      onChange={(e) => setJobData({ ...jobData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="e.g. Bangalore, India"
                      value={jobData.location}
                      onChange={(e) => setJobData({ ...jobData, location: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="salary">Salary Range</Label>
                    <Input
                      id="salary"
                      placeholder="e.g. 8-12 LPA"
                      value={jobData.salary}
                      onChange={(e) => setJobData({ ...jobData, salary: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Job Type</Label>
                    <Select value={jobData.type} onValueChange={(value) => setJobData({ ...jobData, type: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select job type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full-time</SelectItem>
                        <SelectItem value="part-time">Part-time</SelectItem>
                        <SelectItem value="contract">Contract</SelectItem>
                        <SelectItem value="internship">Internship</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Application Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Application Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Application Deadline</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={jobData.deadline}
                      onChange={(e) => setJobData({ ...jobData, deadline: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Requirements</Label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {jobData.requirements.map((req) => (
                        <Badge key={req} variant="secondary" className="flex items-center gap-1">
                          {req}
                          <button
                            type="button"
                            onClick={() => removeRequirement(req)}
                            className="ml-1 hover:text-red-500"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add a requirement..."
                        value={newRequirement}
                        onChange={(e) => setNewRequirement(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addRequirement())}
                      />
                      <Button type="button" onClick={addRequirement} size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the role, responsibilities, and what you're looking for in a candidate..."
                    rows={8}
                    value={jobData.description}
                    onChange={(e) => setJobData({ ...jobData, description: e.target.value })}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Submit Buttons */}
            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline" className="bg-transparent">
                Save as Draft
              </Button>
              <Button type="submit">Post Job</Button>
            </div>
          </form>
        </main>
      </div>
    </div>
  )
}
