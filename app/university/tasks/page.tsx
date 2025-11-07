"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, XCircle, Clock, AlertTriangle, Eye, MessageSquare, User, Building2, Calendar } from "lucide-react"

const mockTasks = [
  {
    id: "1",
    type: "application_review",
    title: "Review Application: Arjun Sharma",
    description: "Application for Software Engineer position at TechCorp",
    priority: "high",
    status: "pending",
    createdAt: "2024-03-10",
    dueDate: "2024-03-15",
    student: {
      name: "Arjun Sharma",
      course: "Computer Science",
      cgpa: "8.5",
      email: "arjun.sharma@university.edu",
    },
    company: "TechCorp",
    position: "Software Engineer",
    details: {
      applicationDate: "2024-03-08",
      requiredCGPA: "7.0",
      meetsCriteria: true,
      documents: ["Resume", "Cover Letter", "Transcripts"],
    },
  },
  {
    id: "2",
    type: "company_approval",
    title: "Approve New Company: DataVision",
    description: "New company registration requires approval",
    priority: "medium",
    status: "pending",
    createdAt: "2024-03-09",
    dueDate: "2024-03-14",
    company: "DataVision",
    details: {
      industry: "Data Analytics",
      employees: "200-500",
      website: "www.datavision.com",
      contactPerson: "Jane Smith",
      email: "hr@datavision.com",
    },
  },
  {
    id: "3",
    type: "job_posting",
    title: "Review Job Posting: ML Engineer",
    description: "Job posting from InnovateLabs needs review",
    priority: "medium",
    status: "pending",
    createdAt: "2024-03-08",
    dueDate: "2024-03-13",
    company: "InnovateLabs",
    position: "ML Engineer",
    details: {
      salary: "12-15 LPA",
      experience: "2-4 years",
      location: "Bangalore",
      skills: ["Python", "TensorFlow", "Machine Learning"],
    },
  },
  {
    id: "4",
    type: "event_approval",
    title: "Approve Event: Career Fair 2024",
    description: "Event proposal needs final approval",
    priority: "high",
    status: "approved",
    createdAt: "2024-03-05",
    dueDate: "2024-03-10",
    eventTitle: "Career Fair 2024",
    details: {
      date: "2024-03-20",
      location: "Main Campus",
      expectedAttendees: "500+",
      companies: "25 companies",
    },
  },
  {
    id: "5",
    type: "student_query",
    title: "Student Query: Placement Eligibility",
    description: "Student inquiry about placement eligibility criteria",
    priority: "low",
    status: "pending",
    createdAt: "2024-03-07",
    dueDate: "2024-03-12",
    student: {
      name: "Priya Patel",
      course: "Electronics",
      cgpa: "7.2",
      email: "priya.patel@university.edu",
    },
    query: "I have a CGPA of 7.2. Am I eligible for all placement opportunities?",
  },
]

export default function TasksPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [tasks, setTasks] = useState(mockTasks)
  const [selectedTask, setSelectedTask] = useState<any>(null)
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)
  const [reviewAction, setReviewAction] = useState("")
  const [reviewComments, setReviewComments] = useState("")
  const [activeTab, setActiveTab] = useState("pending")

  const handleReviewTask = (task: any) => {
    setSelectedTask(task)
    setIsReviewModalOpen(true)
    setReviewComments("")
    setReviewAction("")
  }

  const handleSubmitReview = () => {
    if (!reviewAction) return

    const updatedTasks = tasks.map((task) =>
      task.id === selectedTask.id
        ? { ...task, status: reviewAction, reviewComments, reviewedAt: new Date().toISOString() }
        : task,
    )
    setTasks(updatedTasks)
    setIsReviewModalOpen(false)
    setSelectedTask(null)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-500" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "application_review":
        return <User className="h-4 w-4" />
      case "company_approval":
        return <Building2 className="h-4 w-4" />
      case "job_posting":
        return <Building2 className="h-4 w-4" />
      case "event_approval":
        return <Calendar className="h-4 w-4" />
      case "student_query":
        return <MessageSquare className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  const filteredTasks = tasks.filter((task) => {
    if (activeTab === "all") return true
    return task.status === activeTab
  })

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar userType="university" />
      <div className="flex-1">
        <Header title="Review Tasks" userName="Admin" onSearch={setSearchQuery} />
        <main className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-black">Review Tasks</h1>
              <p className="text-gray-600">Manage pending approvals and reviews</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="secondary" className="bg-yellow-100 text-black">
                {tasks.filter((t) => t.status === "pending").length} Pending
              </Badge>
              <Badge variant="secondary" className="bg-green-100 text-black">
                {tasks.filter((t) => t.status === "approved").length} Approved
              </Badge>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="pending">Pending ({tasks.filter((t) => t.status === "pending").length})</TabsTrigger>
              <TabsTrigger value="approved">
                Approved ({tasks.filter((t) => t.status === "approved").length})
              </TabsTrigger>
              <TabsTrigger value="rejected">
                Rejected ({tasks.filter((t) => t.status === "rejected").length})
              </TabsTrigger>
              <TabsTrigger value="all">All Tasks ({tasks.length})</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4">
              {filteredTasks.map((task) => (
                <Card key={task.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="p-2 bg-gray-100 rounded-lg">{getTypeIcon(task.type)}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-black">{task.title}</h3>
                            <Badge className={getPriorityColor(task.priority)} variant="secondary">
                              {task.priority}
                            </Badge>
                            <div className="flex items-center gap-1">
                              {getStatusIcon(task.status)}
                              <span className="text-sm text-black capitalize">{task.status}</span>
                            </div>
                          </div>
                          <p className="text-gray-600 mb-3">{task.description}</p>

                          {/* Task-specific details */}
                          {task.type === "application_review" && task.student && (
                            <div className="bg-gray-50 p-3 rounded-lg mb-3">
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <span className="text-black">
                                  <strong>Student:</strong> {task.student.name}
                                </span>
                                <span className="text-black">
                                  <strong>Course:</strong> {task.student.course}
                                </span>
                                <span className="text-black">
                                  <strong>CGPA:</strong> {task.student.cgpa}
                                </span>
                                <span className="text-black">
                                  <strong>Position:</strong> {task.position}
                                </span>
                              </div>
                            </div>
                          )}

                          {task.type === "company_approval" && (
                            <div className="bg-gray-50 p-3 rounded-lg mb-3">
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <span className="text-black">
                                  <strong>Industry:</strong> {task.details?.industry}
                                </span>
                                <span className="text-black">
                                  <strong>Size:</strong> {task.details?.employees}
                                </span>
                                <span className="text-black">
                                  <strong>Contact:</strong> {task.details?.contactPerson}
                                </span>
                                <span className="text-black">
                                  <strong>Email:</strong> {task.details?.email}
                                </span>
                              </div>
                            </div>
                          )}

                          {task.type === "job_posting" && (
                            <div className="bg-gray-50 p-3 rounded-lg mb-3">
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <span className="text-black">
                                  <strong>Salary:</strong> {task.details?.salary}
                                </span>
                                <span className="text-black">
                                  <strong>Experience:</strong> {task.details?.experience}
                                </span>
                                <span className="text-black">
                                  <strong>Location:</strong> {task.details?.location}
                                </span>
                                <span className="text-black">
                                  <strong>Skills:</strong> {task.details?.skills?.join(", ")}
                                </span>
                              </div>
                            </div>
                          )}

                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>Created: {task.createdAt}</span>
                            <span>Due: {task.dueDate}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setSelectedTask(task)}>
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                        {task.status === "pending" && (
                          <Button size="sm" onClick={() => handleReviewTask(task)}>
                            Review
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredTasks.length === 0 && (
                <Card>
                  <CardContent className="p-12 text-center">
                    <AlertTriangle className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-black mb-2">No tasks found</h3>
                    <p className="text-gray-600">There are no {activeTab} tasks at the moment.</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Review Modal */}
      <Dialog open={isReviewModalOpen} onOpenChange={setIsReviewModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-black">Review Task</DialogTitle>
          </DialogHeader>

          {selectedTask && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-black mb-2">{selectedTask.title}</h3>
                <p className="text-gray-600">{selectedTask.description}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reviewAction" className="text-black">
                  Decision
                </Label>
                <Select value={reviewAction} onValueChange={setReviewAction}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your decision" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="approved">Approve</SelectItem>
                    <SelectItem value="rejected">Reject</SelectItem>
                    <SelectItem value="pending">Keep Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reviewComments" className="text-black">
                  Comments
                </Label>
                <Textarea
                  id="reviewComments"
                  value={reviewComments}
                  onChange={(e) => setReviewComments(e.target.value)}
                  placeholder="Add your review comments..."
                  rows={4}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsReviewModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmitReview} disabled={!reviewAction}>
              Submit Review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Details Modal */}
      <Dialog open={!!selectedTask && !isReviewModalOpen} onOpenChange={(open) => !open && setSelectedTask(null)}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-black">Task Details</DialogTitle>
          </DialogHeader>
          {selectedTask && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-black mb-1">{selectedTask.title}</h3>
                <p className="text-gray-600">{selectedTask.description}</p>
              </div>
              {selectedTask.type === "application_review" && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-gray-600">Student</span><span className="text-black">{selectedTask.student?.name}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Company</span><span className="text-black">{selectedTask.company}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Position</span><span className="text-black">{selectedTask.position}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Application Date</span><span className="text-black">{selectedTask.details?.applicationDate}</span></div>
                </div>
              )}
              {selectedTask.type === "company_approval" && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-gray-600">Company</span><span className="text-black">{selectedTask.company}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Industry</span><span className="text-black">{selectedTask.details?.industry}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Website</span><span className="text-black">{selectedTask.details?.website}</span></div>
                </div>
              )}
              {selectedTask.type === "job_posting" && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-gray-600">Position</span><span className="text-black">{selectedTask.position}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Salary</span><span className="text-black">{selectedTask.details?.salary}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Location</span><span className="text-black">{selectedTask.details?.location}</span></div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
