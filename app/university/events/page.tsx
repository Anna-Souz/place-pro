"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EventDetailModal } from "@/components/ui/detail-modal"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, Users, Plus } from "lucide-react"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Legend } from "recharts"

const mockEvents = [
  {
    id: "1",
    title: "TechCorp Placement Drive",
    company: "TechCorp",
    date: "2024-03-15",
    time: "10:00 AM",
    location: "Main Auditorium",
    type: "Placement Drive",
    registrations: 45,
    status: "completed",
  },
  {
    id: "2",
    title: "Career Fair 2024",
    company: "Multiple Companies",
    date: "2024-03-20",
    time: "9:00 AM",
    location: "Campus Ground",
    type: "Career Fair",
    registrations: 120,
    status: "ongoing",
  },
  {
    id: "3",
    title: "Mock Interview Session",
    company: "DataVision",
    date: "2024-03-25",
    time: "2:00 PM",
    location: "Conference Room A",
    type: "Mock Interview",
    registrations: 25,
    status: "upcoming",
  },
  {
    id: "4",
    title: "Mock Interview Session",
    company: "DataVision",
    date: "2024-03-25",
    time: "2:00 PM",
    location: "Conference Room A",
    type: "Mock Interview",
    registrations: 12,
    status: "upcoming",
  },
]

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedEvent, setSelectedEvent] = useState<any>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isCreateEventOpen, setIsCreateEventOpen] = useState(false)
  const [events, setEvents] = useState(mockEvents)

  const [newEvent, setNewEvent] = useState({
    title: "",
    company: "",
    date: "",
    time: "",
    location: "",
    type: "",
    description: "",
  })

  const handleViewDetails = (event: any) => {
    setSelectedEvent(event)
    setIsDetailModalOpen(true)
  }

  const handleManageEvent = (event: any) => {
    alert(`Managing event: ${event.title}. This will open the event management interface.`)
  }

  const handleCreateEvent = () => {
    const eventToAdd = {
      id: (events.length + 1).toString(),
      ...newEvent,
      registrations: 0,
      status: "upcoming",
    }
    setEvents([...events, eventToAdd])
    setNewEvent({
      title: "",
      company: "",
      date: "",
      time: "",
      location: "",
      type: "",
      description: "",
    })
    setIsCreateEventOpen(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-500"
      case "ongoing":
        return "bg-green-500"
      case "completed":
        return "bg-cyan-500"
      default:
        return "bg-cyan-500"
    }
  }

  const registrationTrend = events
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((event) => ({
      date: event.date,
      title: event.title,
      registrations: event.registrations,
    }))

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar userType="university" />
      <div className="flex-1 ml-64">
        <Header title="Placement Events" userName="Admin" onSearch={setSearchQuery} />
        <main className="p-6 space-y-6">
          {/* Header Actions */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-black">Upcoming Events</h2>
              <p className="text-gray-600">Manage placement drives and career events</p>
            </div>
            <Button onClick={() => setIsCreateEventOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Event
            </Button>
          </div>

          {registrationTrend.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-black">Registration Momentum</CardTitle>
                <CardDescription className="text-gray-600">Track sign-ups across upcoming events</CardDescription>
              </CardHeader>
              <CardContent className="h-[220px]">
                <ChartContainer config={{ registrations: { label: "Registrations", color: "#2563eb" } }} className="h-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={registrationTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="date" stroke="#1e293b" />
                      <YAxis stroke="#1e293b" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line type="monotone" dataKey="registrations" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          )}

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg text-black">{event.title}</CardTitle>
                      <p className="text-sm text-gray-600">{event.company}</p>
                    </div>
                    <Badge className={getStatusColor(event.status)} variant="secondary">
                      {event.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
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
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent"
                      onClick={() => handleViewDetails(event)}
                    >
                      View Details
                    </Button>
                    <Button size="sm" className="flex-1" onClick={() => handleManageEvent(event)}>
                      Manage Event
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>

      <EventDetailModal event={selectedEvent} isOpen={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)} />

      <Dialog open={isCreateEventOpen} onOpenChange={setIsCreateEventOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-black">Create New Event</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-black">
                Event Title
              </Label>
              <Input
                id="title"
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                placeholder="e.g. TechCorp Placement Drive"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company" className="text-black">
                Company
              </Label>
              <Input
                id="company"
                value={newEvent.company}
                onChange={(e) => setNewEvent({ ...newEvent, company: e.target.value })}
                placeholder="e.g. TechCorp"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date" className="text-black">
                Date
              </Label>
              <Input
                id="date"
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="text-black">
                Time
              </Label>
              <Input
                id="time"
                type="time"
                value={newEvent.time}
                onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location" className="text-black">
                Location
              </Label>
              <Input
                id="location"
                value={newEvent.location}
                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                placeholder="e.g. Main Auditorium"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type" className="text-black">
                Event Type
              </Label>
              <Select value={newEvent.type} onValueChange={(value) => setNewEvent({ ...newEvent, type: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Placement Drive">Placement Drive</SelectItem>
                  <SelectItem value="Career Fair">Career Fair</SelectItem>
                  <SelectItem value="Mock Interview">Mock Interview</SelectItem>
                  <SelectItem value="Tech Talk">Tech Talk</SelectItem>
                  <SelectItem value="Workshop">Workshop</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-black">
              Description
            </Label>
            <Textarea
              id="description"
              value={newEvent.description}
              onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
              placeholder="Event description..."
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateEventOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateEvent}>Create Event</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
