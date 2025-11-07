"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, MapPin, Users, Building2, Mail, Phone, Globe } from "lucide-react"

interface CompanyDetailModalProps {
  company: any
  isOpen: boolean
  onClose: () => void
}

export function CompanyDetailModal({ company, isOpen, onClose }: CompanyDetailModalProps) {
  if (!company) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-black">{company.name}</h2>
              <p className="text-gray-600">{company.industry}</p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Company Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-black">Company Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Globe className="h-4 w-4 text-gray-500" />
                <span className="text-black">www.{company.name.toLowerCase().replace(" ", "")}.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-gray-500" />
                <span className="text-black">hr@{company.name.toLowerCase().replace(" ", "")}.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-gray-500" />
                <span className="text-black">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-black">500-1000 employees</span>
              </div>
            </CardContent>
          </Card>

          {/* Partnership Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-black">Partnership Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-black">Status:</span>
                <Badge className="bg-green-500">Active Partner</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Since:</span>
                <span className="text-black">January 2023</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Total Hires:</span>
                <span className="font-medium text-black">45 students</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Average Package:</span>
                <span className="font-medium text-black">8.5 LPA</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Jobs */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-black">Active Job Openings ({company.jobs.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {company.jobs.map((job: any) => (
                <div key={job.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-black">{job.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{job.description}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span>📍 {job.location}</span>
                        <span>💼 {job.type}</span>
                        <span>🎓 {job.experience}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="mb-2">
                        {job.salary}
                      </Badge>
                      <p className="text-xs text-gray-500">{job.applications} applications</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  )
}

interface EventDetailModalProps {
  event: any
  isOpen: boolean
  onClose: () => void
}

export function EventDetailModal({ event, isOpen, onClose }: EventDetailModalProps) {
  if (!event) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-black">{event.title}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Event Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-black">Event Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Building2 className="h-4 w-4 text-gray-500" />
                <span className="text-black">{event.company}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-black">
                  {event.date} at {event.time}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-black">{event.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-black">{event.registrations} registrations</span>
              </div>
            </CardContent>
          </Card>

          {/* Event Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-black">Status & Requirements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-black">Status:</span>
                <Badge className={event.status === "upcoming" ? "bg-blue-500" : "bg-green-500"}>{event.status}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Type:</span>
                <span className="text-black">{event.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Capacity:</span>
                <span className="text-black">150 students</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Available Spots:</span>
                <span className="font-medium text-black">{150 - event.registrations} remaining</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Event Description */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-black">Event Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-black">
              Join us for an exciting {event.type.toLowerCase()} with {event.company}. This event will provide students
              with valuable insights into the company culture, available positions, and career opportunities. Students
              will have the chance to interact directly with HR representatives and technical teams.
            </p>
            <div className="mt-4">
              <h4 className="font-medium text-black mb-2">What to expect:</h4>
              <ul className="list-disc list-inside space-y-1 text-black">
                <li>Company presentation and overview</li>
                <li>Technical and HR interview rounds</li>
                <li>Q&A session with current employees</li>
                <li>Networking opportunities</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Registered Students */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-black">Recent Registrations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { name: "Arjun Sharma", course: "Computer Science", cgpa: "8.5" },
                { name: "Priya Patel", course: "Electronics", cgpa: "8.2" },
                { name: "Rahul Kumar", course: "Mechanical", cgpa: "7.8" },
                { name: "Sneha Reddy", course: "Computer Science", cgpa: "9.1" },
                { name: "Vikram Singh", course: "Civil", cgpa: "7.5" },
              ].map((student, index) => (
                <div key={index} className="flex items-center justify-between text-sm border-b pb-2">
                  <div>
                    <span className="font-medium text-black">{student.name}</span>
                    <span className="text-gray-600 ml-2">({student.course})</span>
                  </div>
                  <span className="text-black">CGPA: {student.cgpa}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  )
}

interface StudentDetailModalProps {
  student: any
  isOpen: boolean
  onClose: () => void
}

export function StudentDetailModal({ student, isOpen, onClose }: StudentDetailModalProps) {
  if (!student) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-black">{student.name}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Personal Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-black">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-black">Email:</span>
                <span className="text-black">{student.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Phone:</span>
                <span className="text-black">+91 98765 43210</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Course:</span>
                <span className="text-black">{student.course}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Year:</span>
                <span className="text-black">Final Year</span>
              </div>
            </CardContent>
          </Card>

          {/* Academic Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-black">Academic Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-black">CGPA:</span>
                <span className="font-medium text-black">{student.cgpa}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Readiness Score:</span>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${student.readinessScore >= 80 ? "bg-green-500" : student.readinessScore >= 60 ? "bg-yellow-500" : "bg-red-500"}`}
                  />
                  <span className="text-black">{student.readinessScore}/100</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Projects:</span>
                <span className="text-black">5 completed</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black">Certifications:</span>
                <span className="text-black">3 active</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skills */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-black">Skills & Technologies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {student.skills.map((skill: string, index: number) => (
                <Badge key={index} variant="secondary" className="bg-cyan-100 text-black">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Applications */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-black">Active Applications ({student.applications.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {student.applications.map((app: any, index: number) => (
                <div key={index} className="border rounded-lg p-3 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-black">{app.company}</h4>
                      <p className="text-sm text-gray-600">{app.position}</p>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={
                          app.status === "pending" ? "secondary" : app.status === "accepted" ? "default" : "destructive"
                        }
                      >
                        {app.status}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">{app.appliedDate}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  )
}
