"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Settings, User, Bell, Shield, Database, Save, Upload } from "lucide-react"

export default function SettingsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("general")

  // Settings state
  const [generalSettings, setGeneralSettings] = useState({
    universityName: "Tech University",
    address: "123 University Street, Tech City, TC 12345",
    phone: "+91 98765 43210",
    email: "admin@techuniversity.edu",
    website: "www.techuniversity.edu",
    description: "Leading technical university focused on innovation and excellence in engineering education.",
  })

  const [placementSettings, setPlacementSettings] = useState({
    minCGPA: "6.0",
    maxApplications: "5",
    applicationDeadline: "30",
    autoApproval: false,
    emailNotifications: true,
    smsNotifications: false,
    allowMultipleOffers: true,
  })

  const [notificationSettings, setNotificationSettings] = useState({
    newApplications: true,
    jobPostings: true,
    eventReminders: true,
    systemUpdates: false,
    weeklyReports: true,
    monthlyAnalytics: true,
  })

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: "60",
    passwordExpiry: "90",
    loginAttempts: "5",
    ipWhitelist: false,
  })

  const handleSaveSettings = (section: string) => {
    // Here you would typically save to a backend
    alert(`${section} settings saved successfully!`)
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar userType="university" />
      <div className="flex-1">
        <Header title="Settings" userName="Admin" onSearch={setSearchQuery} />
        <main className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <Settings className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-black">Settings</h1>
              <p className="text-gray-600">Manage your university placement portal settings</p>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="placement">Placement</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <User className="h-5 w-5" />
                    University Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="universityName" className="text-black">
                        University Name
                      </Label>
                      <Input
                        id="universityName"
                        value={generalSettings.universityName}
                        onChange={(e) => setGeneralSettings({ ...generalSettings, universityName: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-black">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={generalSettings.email}
                        onChange={(e) => setGeneralSettings({ ...generalSettings, email: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-black">
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        value={generalSettings.phone}
                        onChange={(e) => setGeneralSettings({ ...generalSettings, phone: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website" className="text-black">
                        Website
                      </Label>
                      <Input
                        id="website"
                        value={generalSettings.website}
                        onChange={(e) => setGeneralSettings({ ...generalSettings, website: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-black">
                      Address
                    </Label>
                    <Textarea
                      id="address"
                      value={generalSettings.address}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, address: e.target.value })}
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-black">
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      value={generalSettings.description}
                      onChange={(e) => setGeneralSettings({ ...generalSettings, description: e.target.value })}
                      rows={3}
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button onClick={() => handleSaveSettings("General")}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Upload className="h-5 w-5" />
                    Branding
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-black">University Logo</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">Click to upload logo</p>
                        <p className="text-xs text-gray-500">PNG, JPG up to 2MB</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-black">Banner Image</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">Click to upload banner</p>
                        <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="placement" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Database className="h-5 w-5" />
                    Placement Rules
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="minCGPA" className="text-black">
                        Minimum CGPA Required
                      </Label>
                      <Input
                        id="minCGPA"
                        type="number"
                        step="0.1"
                        value={placementSettings.minCGPA}
                        onChange={(e) => setPlacementSettings({ ...placementSettings, minCGPA: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maxApplications" className="text-black">
                        Max Applications per Student
                      </Label>
                      <Input
                        id="maxApplications"
                        type="number"
                        value={placementSettings.maxApplications}
                        onChange={(e) =>
                          setPlacementSettings({ ...placementSettings, maxApplications: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="applicationDeadline" className="text-black">
                        Application Deadline (days)
                      </Label>
                      <Input
                        id="applicationDeadline"
                        type="number"
                        value={placementSettings.applicationDeadline}
                        onChange={(e) =>
                          setPlacementSettings({ ...placementSettings, applicationDeadline: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-black">Application Settings</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">Auto-approve eligible applications</Label>
                          <p className="text-sm text-gray-600">Automatically approve applications that meet criteria</p>
                        </div>
                        <Switch
                          checked={placementSettings.autoApproval}
                          onCheckedChange={(checked) =>
                            setPlacementSettings({ ...placementSettings, autoApproval: checked })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">Allow multiple offers</Label>
                          <p className="text-sm text-gray-600">Students can accept multiple job offers</p>
                        </div>
                        <Switch
                          checked={placementSettings.allowMultipleOffers}
                          onCheckedChange={(checked) =>
                            setPlacementSettings({ ...placementSettings, allowMultipleOffers: checked })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">Email notifications</Label>
                          <p className="text-sm text-gray-600">Send email updates to students</p>
                        </div>
                        <Switch
                          checked={placementSettings.emailNotifications}
                          onCheckedChange={(checked) =>
                            setPlacementSettings({ ...placementSettings, emailNotifications: checked })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">SMS notifications</Label>
                          <p className="text-sm text-gray-600">Send SMS updates to students</p>
                        </div>
                        <Switch
                          checked={placementSettings.smsNotifications}
                          onCheckedChange={(checked) =>
                            setPlacementSettings({ ...placementSettings, smsNotifications: checked })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={() => handleSaveSettings("Placement")}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Bell className="h-5 w-5" />
                    Notification Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-black">Email Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">New Applications</Label>
                          <p className="text-sm text-gray-600">Get notified when students submit applications</p>
                        </div>
                        <Switch
                          checked={notificationSettings.newApplications}
                          onCheckedChange={(checked) =>
                            setNotificationSettings({ ...notificationSettings, newApplications: checked })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">Job Postings</Label>
                          <p className="text-sm text-gray-600">Get notified when companies post new jobs</p>
                        </div>
                        <Switch
                          checked={notificationSettings.jobPostings}
                          onCheckedChange={(checked) =>
                            setNotificationSettings({ ...notificationSettings, jobPostings: checked })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">Event Reminders</Label>
                          <p className="text-sm text-gray-600">Get reminders about upcoming events</p>
                        </div>
                        <Switch
                          checked={notificationSettings.eventReminders}
                          onCheckedChange={(checked) =>
                            setNotificationSettings({ ...notificationSettings, eventReminders: checked })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">System Updates</Label>
                          <p className="text-sm text-gray-600">Get notified about system maintenance and updates</p>
                        </div>
                        <Switch
                          checked={notificationSettings.systemUpdates}
                          onCheckedChange={(checked) =>
                            setNotificationSettings({ ...notificationSettings, systemUpdates: checked })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-black">Reports</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">Weekly Reports</Label>
                          <p className="text-sm text-gray-600">Receive weekly placement activity summary</p>
                        </div>
                        <Switch
                          checked={notificationSettings.weeklyReports}
                          onCheckedChange={(checked) =>
                            setNotificationSettings({ ...notificationSettings, weeklyReports: checked })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">Monthly Analytics</Label>
                          <p className="text-sm text-gray-600">Receive detailed monthly analytics report</p>
                        </div>
                        <Switch
                          checked={notificationSettings.monthlyAnalytics}
                          onCheckedChange={(checked) =>
                            setNotificationSettings({ ...notificationSettings, monthlyAnalytics: checked })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={() => handleSaveSettings("Notifications")}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Shield className="h-5 w-5" />
                    Security Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-black">Authentication</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">Two-Factor Authentication</Label>
                          <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                        </div>
                        <Switch
                          checked={securitySettings.twoFactorAuth}
                          onCheckedChange={(checked) =>
                            setSecuritySettings({ ...securitySettings, twoFactorAuth: checked })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-black">IP Whitelist</Label>
                          <p className="text-sm text-gray-600">Restrict access to specific IP addresses</p>
                        </div>
                        <Switch
                          checked={securitySettings.ipWhitelist}
                          onCheckedChange={(checked) =>
                            setSecuritySettings({ ...securitySettings, ipWhitelist: checked })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-black">Session Management</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="sessionTimeout" className="text-black">
                          Session Timeout (minutes)
                        </Label>
                        <Input
                          id="sessionTimeout"
                          type="number"
                          value={securitySettings.sessionTimeout}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeout: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="passwordExpiry" className="text-black">
                          Password Expiry (days)
                        </Label>
                        <Input
                          id="passwordExpiry"
                          type="number"
                          value={securitySettings.passwordExpiry}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, passwordExpiry: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="loginAttempts" className="text-black">
                          Max Login Attempts
                        </Label>
                        <Input
                          id="loginAttempts"
                          type="number"
                          value={securitySettings.loginAttempts}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, loginAttempts: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={() => handleSaveSettings("Security")}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-black">Recent Security Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm border-b pb-2">
                      <span className="text-black">Successful login from 192.168.1.100</span>
                      <span className="text-gray-500">2 hours ago</span>
                    </div>
                    <div className="flex items-center justify-between text-sm border-b pb-2">
                      <span className="text-black">Password changed</span>
                      <span className="text-gray-500">1 day ago</span>
                    </div>
                    <div className="flex items-center justify-between text-sm border-b pb-2">
                      <span className="text-black">Two-factor authentication enabled</span>
                      <span className="text-gray-500">3 days ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
