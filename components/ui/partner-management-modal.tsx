"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building2, Calendar, Mail, Phone, Plus, Edit, Trash2, Upload } from "lucide-react"

interface PartnerManagementModalProps {
  company: any
  isOpen: boolean
  onClose: () => void
}

export function PartnerManagementModal({ company, isOpen, onClose }: PartnerManagementModalProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [isEditingContact, setIsEditingContact] = useState(false)
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false)
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [newContact, setNewContact] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
  })
  const [newMeeting, setNewMeeting] = useState({
    date: "",
    type: "",
    attendees: "",
    notes: "",
  })
  const [newDocument, setNewDocument] = useState<{ name: string; type: string; file?: File | null }>({
    name: "",
    type: "",
    file: null,
  })

  // Mock partnership data
  const [partnershipData, setPartnershipData] = useState({
    status: "Active",
    since: "January 2023",
    totalHires: 45,
    averagePackage: "8.5 LPA",
    nextReview: "June 2024",
    contractType: "Annual",
    contacts: [
      { id: 1, name: "Sarah Johnson", role: "HR Manager", email: "sarah.j@techcorp.com", phone: "+91 98765 43210" },
      { id: 2, name: "Mike Chen", role: "Technical Lead", email: "mike.c@techcorp.com", phone: "+91 98765 43211" },
    ],
    meetings: [
      {
        id: 1,
        date: "2024-02-15",
        type: "Partnership Review",
        attendees: "HR Team, University Admin",
        notes: "Discussed hiring targets for 2024",
      },
      {
        id: 2,
        date: "2024-01-20",
        type: "Job Requirements",
        attendees: "Technical Team",
        notes: "Updated skill requirements for new positions",
      },
    ],
    documents: [
      { id: 1, name: "Partnership Agreement 2024", type: "Contract", date: "2024-01-01" },
      { id: 2, name: "Hiring Guidelines", type: "Document", date: "2024-01-15" },
      { id: 3, name: "Salary Structure", type: "Document", date: "2024-02-01" },
    ],
  })

  const handleAddContact = () => {
    if (newContact.name && newContact.email) {
      const contact = {
        id: partnershipData.contacts.length + 1,
        ...newContact,
      }
      setPartnershipData({
        ...partnershipData,
        contacts: [...partnershipData.contacts, contact],
      })
      setNewContact({ name: "", role: "", email: "", phone: "" })
      setIsEditingContact(false)
    }
  }

  const handleDeleteContact = (contactId: number) => {
    setPartnershipData({
      ...partnershipData,
      contacts: partnershipData.contacts.filter((c) => c.id !== contactId),
    })
  }

  const handleScheduleMeeting = () => {
    if (!newMeeting.date || !newMeeting.type) return
    const meeting = {
      id: partnershipData.meetings.length + 1,
      ...newMeeting,
    }
    setPartnershipData({
      ...partnershipData,
      meetings: [meeting, ...partnershipData.meetings],
    })
    setNewMeeting({ date: "", type: "", attendees: "", notes: "" })
    setIsScheduleModalOpen(false)
  }

  const handleUploadDocument = () => {
    if (!newDocument.name || !newDocument.type) return
    const doc = {
      id: partnershipData.documents.length + 1,
      name: newDocument.name,
      type: newDocument.type,
      date: new Date().toISOString().slice(0, 10),
    }
    setPartnershipData({
      ...partnershipData,
      documents: [doc, ...partnershipData.documents],
    })
    setNewDocument({ name: "", type: "", file: null })
    setIsUploadOpen(false)
  }

  if (!company) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-black">Partnership Management</h2>
              <p className="text-gray-600">{company.name}</p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
            <TabsTrigger value="meetings">Meetings</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Partnership Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-black">Partnership Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-black">Status:</span>
                    <Badge className="bg-green-500">{partnershipData.status}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-black">Partner Since:</span>
                    <span className="text-black">{partnershipData.since}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-black">Contract Type:</span>
                    <span className="text-black">{partnershipData.contractType}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-black">Next Review:</span>
                    <span className="text-black">{partnershipData.nextReview}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-black">Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-black">Total Hires:</span>
                    <span className="font-medium text-black">{partnershipData.totalHires} students</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-black">Average Package:</span>
                    <span className="font-medium text-black">{partnershipData.averagePackage}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-black">Active Jobs:</span>
                    <span className="font-medium text-black">{company.jobs.length} positions</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-black">Success Rate:</span>
                    <span className="font-medium text-black">78%</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-black">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm border-b pb-2">
                    <span className="text-black">New job posting: Senior Developer</span>
                    <span className="text-gray-500">2 days ago</span>
                  </div>
                  <div className="flex items-center justify-between text-sm border-b pb-2">
                    <span className="text-black">Interview scheduled for 5 candidates</span>
                    <span className="text-gray-500">1 week ago</span>
                  </div>
                  <div className="flex items-center justify-between text-sm border-b pb-2">
                    <span className="text-black">Partnership agreement renewed</span>
                    <span className="text-gray-500">2 weeks ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contacts" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-black">Company Contacts</h3>
              <Button onClick={() => setIsEditingContact(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Contact
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {partnershipData.contacts.map((contact) => (
                <Card key={contact.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-black">{contact.name}</h4>
                        <p className="text-sm text-gray-600">{contact.role}</p>
                        <div className="mt-2 space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-3 w-3 text-gray-500" />
                            <span className="text-black">{contact.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-3 w-3 text-gray-500" />
                            <span className="text-black">{contact.phone}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteContact(contact.id)}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Add Contact Form */}
            {isEditingContact && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-black">Add New Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contactName" className="text-black">
                        Name
                      </Label>
                      <Input
                        id="contactName"
                        value={newContact.name}
                        onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                        placeholder="Contact name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactRole" className="text-black">
                        Role
                      </Label>
                      <Input
                        id="contactRole"
                        value={newContact.role}
                        onChange={(e) => setNewContact({ ...newContact, role: e.target.value })}
                        placeholder="Job title"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactEmail" className="text-black">
                        Email
                      </Label>
                      <Input
                        id="contactEmail"
                        type="email"
                        value={newContact.email}
                        onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                        placeholder="email@company.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactPhone" className="text-black">
                        Phone
                      </Label>
                      <Input
                        id="contactPhone"
                        value={newContact.phone}
                        onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleAddContact}>Add Contact</Button>
                    <Button variant="outline" onClick={() => setIsEditingContact(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="meetings" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-black">Meeting History</h3>
              <Button onClick={() => setIsScheduleModalOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
            </div>

            <div className="space-y-4">
              {partnershipData.meetings.map((meeting) => (
                <Card key={meeting.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-black">{meeting.type}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                          <Calendar className="h-3 w-3" />
                          <span>{meeting.date}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">Attendees: {meeting.attendees}</p>
                        <p className="text-sm text-black mt-2">{meeting.notes}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-black">Partnership Documents</h3>
              <Button onClick={() => setIsUploadOpen(true)}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Document
              </Button>
            </div>

            <div className="space-y-4">
              {partnershipData.documents.map((doc) => (
                <Card key={doc.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-black">{doc.name}</h4>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <Badge variant="outline">{doc.type}</Badge>
                          <span>Uploaded: {doc.date}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button>Save Changes</Button>
        </DialogFooter>

      {/* Schedule Meeting Modal */}
      <Dialog open={isScheduleModalOpen} onOpenChange={setIsScheduleModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-black">Schedule Meeting</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-black">Date</Label>
              <Input type="date" value={newMeeting.date} onChange={(e) => setNewMeeting({ ...newMeeting, date: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label className="text-black">Type</Label>
              <Input placeholder="e.g. Partnership Review" value={newMeeting.type} onChange={(e) => setNewMeeting({ ...newMeeting, type: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label className="text-black">Attendees</Label>
              <Input placeholder="e.g. HR Team, University Admin" value={newMeeting.attendees} onChange={(e) => setNewMeeting({ ...newMeeting, attendees: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label className="text-black">Notes</Label>
              <Input placeholder="Notes" value={newMeeting.notes} onChange={(e) => setNewMeeting({ ...newMeeting, notes: e.target.value })} />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsScheduleModalOpen(false)}>Cancel</Button>
              <Button onClick={handleScheduleMeeting}>Schedule</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Upload Document Modal */}
      <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-black">Upload Document</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-black">Document Name</Label>
              <Input placeholder="e.g. Partnership Agreement" value={newDocument.name} onChange={(e) => setNewDocument({ ...newDocument, name: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label className="text-black">Type</Label>
              <Input placeholder="e.g. Contract, Document" value={newDocument.type} onChange={(e) => setNewDocument({ ...newDocument, type: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label className="text-black">File</Label>
              <Input type="file" onChange={(e) => setNewDocument({ ...newDocument, file: e.target.files?.[0] || null })} />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsUploadOpen(false)}>Cancel</Button>
              <Button onClick={handleUploadDocument}>Upload</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      </DialogContent>
    </Dialog>
  )
}
