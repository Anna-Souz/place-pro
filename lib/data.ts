// Centralized data management for easy backend replacement
export interface Student {
  id: string
  name: string
  email: string
  course: string
  cgpa: number
  readinessScore: number
  applications: Application[]
  skills: SkillAssessment[]
  profile: StudentProfile
}

export interface Company {
  id: string
  name: string
  industry: string
  jobs: Job[]
  applications: Application[]
}

export interface Job {
  id: string
  title: string
  company: string
  location: string
  salary: string
  type: string
  description: string
  requirements: string[]
  deadline: string
  status: "active" | "closed"
}

export interface Application {
  id: string
  studentId: string
  jobId: string
  company: string
  role: string
  status: "applied" | "shortlisted" | "interview" | "selected" | "rejected"
  appliedDate: string
  studentName?: string
}

export interface SkillAssessment {
  skill: string
  score: number
  maxScore: number
}

export interface StudentProfile {
  fullName: string
  email: string
  phone: string
  course: string
  year: string
  cgpa: number
  skills: string[]
  resume?: string
}

export interface PlacementAnalytics {
  placementRate: number
  averagePackage: number
  totalCompanies: number
  totalOffers: number
  trends: { month: string; placements: number; applications: number }[]
}

export interface HiringPipeline {
  openPositions: number
  shortlisted: number
  interviews: number
  offersExtended: number
  funnel: { stage: string; count: number; color: string }[]
}

// Mock data - easily replaceable with API calls
export const mockStudents: Student[] = [
  {
    id: "1",
    name: "Arjun Sharma",
    email: "arjun@example.com",
    course: "Computer Science",
    cgpa: 8.5,
    readinessScore: 78,
    applications: [
      {
        id: "1",
        studentId: "1",
        jobId: "1",
        company: "TechCorp",
        role: "Software Engineer",
        status: "interview",
        appliedDate: "2024-01-15",
      },
    ],
    skills: [
      { skill: "Programming", score: 85, maxScore: 100 },
      { skill: "Communication", score: 72, maxScore: 100 },
    ],
    profile: {
      fullName: "Arjun Sharma",
      email: "arjun@example.com",
      phone: "+91 9876543210",
      course: "Computer Science",
      year: "Final Year",
      cgpa: 8.5,
      skills: ["JavaScript", "React", "Node.js", "Python"],
    },
  },
]

export const mockCompanies: Company[] = [
  {
    id: "1",
    name: "TechCorp",
    industry: "Technology",
    jobs: [
      {
        id: "1",
        title: "Software Engineer",
        company: "TechCorp",
        location: "Bangalore",
        salary: "8-12 LPA",
        type: "Full-time",
        description: "Join our engineering team to build scalable applications.",
        requirements: ["JavaScript", "React", "Node.js"],
        deadline: "2024-02-15",
        status: "active",
      },
    ],
    applications: [],
  },
  {
    id: "1",
    name: "TechCorp",
    industry: "Services",
    jobs: [
      {
        id: "1",
        title: "Software Engineer",
        company: "TechCorp",
        location: "Bangalore",
        salary: "8-12 LPA",
        type: "Full-time",
        description: "Join our engineering team to build scalable applications.",
        requirements: ["JavaScript", "React", "Node.js"],
        deadline: "2024-02-15",
        status: "active",
      },
    ],
    applications: [],
  },
   {
    id: "1",
    name: "TechCorp",
    industry: "Testing",
    jobs: [
      {
        id: "1",
        title: "Software Engineer",
        company: "TechCorp",
        location: "Bangalore",
        salary: "8-12 LPA",
        type: "Full-time",
        description: "Join our engineering team to build scalable applications.",
        requirements: ["JavaScript", "React", "Node.js"],
        deadline: "2024-02-15",
        status: "active",
      },
    ],
    applications: [],
  },
  {
    id: "1",
    name: "TechCorp",
    industry: "Testing",
    jobs: [
      {
        id: "1",
        title: "Software Engineer",
        company: "TechCorp",
        location: "Bangalore",
        salary: "8-12 LPA",
        type: "Full-time",
        description: "Join our engineering team to build scalable applications.",
        requirements: ["JavaScript", "React", "Node.js"],
        deadline: "2024-02-15",
        status: "active",
      },
    ],
    applications: [],
  },
  {
    id: "1",
    name: "TechCorp",
    industry: "Testing",
    jobs: [
      {
        id: "1",
        title: "Software Engineer",
        company: "TechCorp",
        location: "Bangalore",
        salary: "8-12 LPA",
        type: "Full-time",
        description: "Join our engineering team to build scalable applications.",
        requirements: ["JavaScript", "React", "Node.js"],
        deadline: "2024-02-15",
        status: "active",
      },
    ],
    applications: [],
  },
  {
    id: "1",
    name: "TechCorp",
    industry: "IT",
    jobs: [
      {
        id: "1",
        title: "Software Engineer",
        company: "TechCorp",
        location: "Bangalore",
        salary: "8-12 LPA",
        type: "Full-time",
        description: "Join our engineering team to build scalable applications.",
        requirements: ["JavaScript", "React", "Node.js"],
        deadline: "2024-02-15",
        status: "active",
      },
    ],
    applications: [],
  },
  {
    id: "1",
    name: "TechCorp",
    industry: "University",
    jobs: [
      {
        id: "1",
        title: "Software Engineer",
        company: "TechCorp",
        location: "Bangalore",
        salary: "8-12 LPA",
        type: "Full-time",
        description: "Join our engineering team to build scalable applications.",
        requirements: ["JavaScript", "React", "Node.js"],
        deadline: "2024-02-15",
        status: "active",
      },
    ],
    applications: [],
  },
  {
    id: "1",
    name: "TechCorp",
    industry: "IT",
    jobs: [
      {
        id: "1",
        title: "Software Engineer",
        company: "TechCorp",
        location: "Bangalore",
        salary: "8-12 LPA",
        type: "Full-time",
        description: "Join our engineering team to build scalable applications.",
        requirements: ["JavaScript", "React", "Node.js"],
        deadline: "2024-02-15",
        status: "active",
      },
    ],
    applications: [],
  },
]

export const mockJobs: Job[] = [
  {
    id: "1",
    title: "Software Engineer",
    company: "TechCorp",
    location: "Bangalore",
    salary: "8-12 LPA",
    type: "Full-time",
    description: "Join our engineering team to build scalable applications.",
    requirements: ["JavaScript", "React", "Node.js"],
    deadline: "2024-02-15",
    status: "active",
  },
  {
    id: "2",
    title: "Data Analyst",
    company: "DataVision",
    location: "Mumbai",
    salary: "6-10 LPA",
    type: "Full-time",
    description: "Analyze data to drive business insights.",
    requirements: ["Python", "SQL", "Tableau"],
    deadline: "2024-02-20",
    status: "active",
  },
]

export const mockPlacementAnalytics: PlacementAnalytics = {
  placementRate: 85,
  averagePackage: 8.5,
  totalCompanies: 145,
  totalOffers: 89,
  trends: [
    { month: "Jan", placements: 45, applications: 120 },
    { month: "Feb", placements: 52, applications: 135 },
    { month: "Mar", placements: 48, applications: 128 },
    { month: "Apr", placements: 61, applications: 142 },
    { month: "May", placements: 58, applications: 138 },
    { month: "Jun", placements: 65, applications: 155 },
  ],
}

export const mockHiringPipeline: HiringPipeline = {
  openPositions: 25,
  shortlisted: 78,
  interviews: 32,
  offersExtended: 12,
  funnel: [
    { stage: "Applications", count: 120, color: "#0891b2" },
    { stage: "Screening", count: 85, color: "#f59e0b" },
    { stage: "Interview", count: 45, color: "#dc2626" },
    { stage: "Final Round", count: 25, color: "#65a30d" },
    { stage: "Offers", count: 12, color: "#7c3aed" },
    { stage: "Rejected", count: 35, color: "#ef4444" },
  ],
}

// Data management functions - replace these with actual API calls
export const getStudents = (): Student[] => mockStudents
export const getCompanies = (): Company[] => mockCompanies
export const getJobs = (): Job[] => mockJobs
export const getPlacementAnalytics = (): PlacementAnalytics => mockPlacementAnalytics
export const getHiringPipeline = (): HiringPipeline => mockHiringPipeline

export const searchStudents = (query: string, filters?: { course?: string; cgpa?: number }): Student[] => {
  let results = mockStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(query.toLowerCase()) ||
      student.course.toLowerCase().includes(query.toLowerCase()) ||
      student.email.toLowerCase().includes(query.toLowerCase()) ||
      student.profile.skills.some((skill) => skill.toLowerCase().includes(query.toLowerCase())),
  )

  if (filters?.course && filters.course !== "all") {
    results = results.filter((student) => student.course.toLowerCase().includes(filters.course!.toLowerCase()))
  }

  if (filters?.cgpa) {
    results = results.filter((student) => student.cgpa >= filters.cgpa!)
  }

  return results
}

export const searchJobs = (query: string, filters?: { location?: string; salary?: string; type?: string }): Job[] => {
  let results = mockJobs.filter(
    (job) =>
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      job.company.toLowerCase().includes(query.toLowerCase()) ||
      job.location.toLowerCase().includes(query.toLowerCase()) ||
      job.description.toLowerCase().includes(query.toLowerCase()) ||
      job.requirements.some((req) => req.toLowerCase().includes(query.toLowerCase())),
  )

  if (filters?.location && filters.location !== "all") {
    results = results.filter((job) => job.location.toLowerCase().includes(filters.location!.toLowerCase()))
  }

  if (filters?.type && filters.type !== "all") {
    results = results.filter((job) => job.type === filters.type)
  }

  return results
}

export const searchCompanies = (query: string, filters?: { industry?: string }): Company[] => {
  let results = mockCompanies.filter(
    (company) =>
      company.name.toLowerCase().includes(query.toLowerCase()) ||
      company.industry.toLowerCase().includes(query.toLowerCase()),
  )

  if (filters?.industry && filters.industry !== "all") {
    results = results.filter((company) => company.industry.toLowerCase().includes(filters.industry!.toLowerCase()))
  }

  return results
}

export const searchCandidates = (
  query: string,
  filters?: { skills?: string; experience?: string; cgpa?: number },
): Student[] => {
  let results = mockStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(query.toLowerCase()) ||
      student.email.toLowerCase().includes(query.toLowerCase()) ||
      student.course.toLowerCase().includes(query.toLowerCase()) ||
      student.profile.skills.some((skill) => skill.toLowerCase().includes(query.toLowerCase())),
  )

  if (filters?.skills && filters.skills !== "all") {
    results = results.filter((student) =>
      student.profile.skills.some((skill) => skill.toLowerCase().includes(filters.skills!.toLowerCase())),
    )
  }

  if (filters?.cgpa) {
    results = results.filter((student) => student.cgpa >= filters.cgpa!)
  }

  return results
}

export const updateStudentProfile = (studentId: string, profileData: Partial<StudentProfile>): boolean => {
  const studentIndex = mockStudents.findIndex((s) => s.id === studentId)
  if (studentIndex !== -1) {
    mockStudents[studentIndex].profile = { ...mockStudents[studentIndex].profile, ...profileData }
    return true
  }
  return false
}

export const addJobPosting = (jobData: Omit<Job, "id">): Job => {
  const newJob: Job = {
    id: (mockJobs.length + 1).toString(),
    ...jobData,
  }
  mockJobs.push(newJob)
  return newJob
}

export const updateJobPosting = (jobId: string, jobData: Partial<Job>): boolean => {
  const jobIndex = mockJobs.findIndex((j) => j.id === jobId)
  if (jobIndex !== -1) {
    mockJobs[jobIndex] = { ...mockJobs[jobIndex], ...jobData }
    return true
  }
  return false
}

export const deleteJobPosting = (jobId: string): boolean => {
  const jobIndex = mockJobs.findIndex((j) => j.id === jobId)
  if (jobIndex !== -1) {
    mockJobs.splice(jobIndex, 1)
    return true
  }
  return false
}

export const addApplication = (applicationData: Omit<Application, "id">): Application => {
  const newApplication: Application = {
    id: Date.now().toString(),
    ...applicationData,
  }

  // Add to student's applications
  const studentIndex = mockStudents.findIndex((s) => s.id === applicationData.studentId)
  if (studentIndex !== -1) {
    mockStudents[studentIndex].applications.push(newApplication)
  }

  return newApplication
}

export const updateApplicationStatus = (applicationId: string, status: Application["status"]): boolean => {
  // Update in all students' applications
  for (const student of mockStudents) {
    const appIndex = student.applications.findIndex((app) => app.id === applicationId)
    if (appIndex !== -1) {
      student.applications[appIndex].status = status
      return true
    }
  }
  return false
}
