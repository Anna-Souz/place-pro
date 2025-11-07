"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CompanyDetailModal } from "@/components/ui/detail-modal"
import { PartnerManagementModal } from "@/components/ui/partner-management-modal"
import { getCompanies } from "@/lib/data"
import { Building2, Briefcase, Plus } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ResponsiveContainer, BarChart, Bar, Cell, Legend ,XAxis, YAxis, CartesianGrid } from "recharts"

export default function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCompany, setSelectedCompany] = useState<any>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false)
  const [companies, setCompanies] = useState(getCompanies())
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newCompany, setNewCompany] = useState({ name: "", industry: "" })

  const industryCounts = companies.reduce(
    (acc, company) => {
      const key = company.industry || "Other"
      acc[key] = (acc[key] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const industryPalette = ["#0ea5e9", "#22c55e", "#f97316", "#8b5cf6", "#6366f1", "#eab308"]

  const industryDistribution = Object.entries(industryCounts).map(([industry, value], index) => ({
    industry,
    value,
    color: industryPalette[index % industryPalette.length],
  }))

  const handleViewDetails = (company: any) => {
    setSelectedCompany(company)
    setIsDetailModalOpen(true)
  }

  const handleManagePartnership = (company: any) => {
    setSelectedCompany(company)
    setIsPartnerModalOpen(true)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar userType="university" />
      <div className="flex-1 ml-64">
        <Header title="Company Relations" userName="Admin" onSearch={setSearchQuery} />
        <main className="p-6 space-y-6">
  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
    <div>
      <h2 className="text-2xl font-bold text-black">Company Details</h2>
      <p className="text-gray-600">View and manage company profiles and engagement</p>
    </div>

    <div>
      <Button onClick={() => setIsAddModalOpen(true)}>
        <Plus className="h-4 w-4 mr-2" /> Add Company
      </Button>
    </div>
  </div>

         
            
          {industryDistribution.length > 0 && (
            <Card>
  <CardHeader>
    <CardTitle className="text-black">Industry Distribution</CardTitle>
    <CardDescription className="text-muted-foreground">
      Quickly understand which sectors are most engaged with your campus
    </CardDescription>
  </CardHeader>

  <CardContent className="h-[220px]">
    <ChartContainer
      config={{ value: { label: "Companies", color: "#0ea5e9" } }}
      className="h-full"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={industryDistribution}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
          <XAxis dataKey="industry" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Legend />
          
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {industryDistribution.map((item) => (
              <Cell key={item.industry} fill={item.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  </CardContent>
</Card>

          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => (
              <Card key={company.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg text-black">{company.name}</CardTitle>
                      <p className="text-sm text-gray-600">{company.industry}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Briefcase className="h-4 w-4" />
                    <span>{company.jobs.length} active jobs</span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-black">Recent Jobs:</h4>
                    {company.jobs.slice(0, 2).map((job) => (
                      <div key={job.id} className="flex items-center justify-between text-sm">
                        <span className="truncate text-black">{job.title}</span>
                        <Badge variant="outline" className="text-xs">
                          {job.salary}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent"
                      onClick={() => handleViewDetails(company)}
                    >
                      View Details
                    </Button>
                    <Button size="sm" className="flex-1" onClick={() => handleManagePartnership(company)}>
                      Manage Partnership
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>

      <CompanyDetailModal
        company={selectedCompany}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
      />

      <PartnerManagementModal
        company={selectedCompany}
        isOpen={isPartnerModalOpen}
        onClose={() => setIsPartnerModalOpen(false)}
      />

      {/* Add Company Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-black">Add New Company</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1">
              <Label className="text-black">Company Name</Label>
              <Input value={newCompany.name} onChange={(e) => setNewCompany({ ...newCompany, name: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-black">Industry</Label>
              <Input value={newCompany.industry} onChange={(e) => setNewCompany({ ...newCompany, industry: e.target.value })} />
            </div>
            <div className="flex justify-end gap-2 mt-2">
              <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
              <Button onClick={() => {
                if (!newCompany.name) return
                const company = { id: (companies.length + 1).toString(), name: newCompany.name, industry: newCompany.industry || "General", jobs: [], applications: [] }
                setCompanies([company, ...companies])
                setIsAddModalOpen(false)
                setNewCompany({ name: "", industry: "" })
              }}>Add</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
