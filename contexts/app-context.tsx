"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect, useCallback } from "react"
import type { Student, Company, Job, Application } from "@/lib/data"

interface AppState {
  currentUser: {
    id: string
    name: string
    email: string
    type: "university" | "student" | "company"
  } | null
  students: Student[]
  companies: Company[]
  jobs: Job[]
  applications: Application[]
  notifications: Notification[]
  isLoading: boolean
}

interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  timestamp: Date
  read: boolean
}

type AppAction =
  | { type: "SET_USER"; payload: AppState["currentUser"] }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "UPDATE_STUDENT"; payload: Student }
  | { type: "ADD_JOB"; payload: Job }
  | { type: "UPDATE_JOB"; payload: Job }
  | { type: "DELETE_JOB"; payload: string }
  | { type: "ADD_APPLICATION"; payload: Application }
  | { type: "UPDATE_APPLICATION"; payload: Application }
  | { type: "ADD_NOTIFICATION"; payload: Omit<Notification, "id" | "timestamp"> }
  | { type: "MARK_NOTIFICATION_READ"; payload: string }

const initialState: AppState = {
  currentUser: null,
  students: [],
  companies: [],
  jobs: [],
  applications: [],
  notifications: [],
  isLoading: false,
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_USER":
      return { ...state, currentUser: action.payload }
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }
    case "UPDATE_STUDENT":
      return {
        ...state,
        students: state.students.map((s) => (s.id === action.payload.id ? action.payload : s)),
      }
    case "ADD_JOB":
      return { ...state, jobs: [...state.jobs, action.payload] }
    case "UPDATE_JOB":
      return {
        ...state,
        jobs: state.jobs.map((j) => (j.id === action.payload.id ? action.payload : j)),
      }
    case "DELETE_JOB":
      return { ...state, jobs: state.jobs.filter((j) => j.id !== action.payload) }
    case "ADD_APPLICATION":
      return { ...state, applications: [...state.applications, action.payload] }
    case "UPDATE_APPLICATION":
      return {
        ...state,
        applications: state.applications.map((a) => (a.id === action.payload.id ? action.payload : a)),
      }
    case "ADD_NOTIFICATION":
      const newNotification: Notification = {
        id: Date.now().toString(),
        timestamp: new Date(),
        read: false,
        ...action.payload,
      }
      return { ...state, notifications: [newNotification, ...state.notifications] }
    case "MARK_NOTIFICATION_READ":
      return {
        ...state,
        notifications: state.notifications.map((n) => (n.id === action.payload ? { ...n, read: true } : n)),
      }
    default:
      return state
  }
}

const AppContext = createContext<{
  state: AppState
  dispatch: React.Dispatch<AppAction>
} | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Initialize with mock user data
  useEffect(() => {
    // This would typically come from authentication
    dispatch({
      type: "SET_USER",
      payload: {
        id: "1",
        name: "Admin User",
        email: "admin@university.edu",
        type: "university",
      },
    })
  }, [])

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider")
  }
  return context
}

// Custom hooks for specific actions
export function useNotifications() {
  const { state, dispatch } = useAppContext()

  const addNotification = useCallback(
    (notification: Omit<Notification, "id" | "timestamp">) => {
      dispatch({ type: "ADD_NOTIFICATION", payload: notification })
    },
    [dispatch],
  )

  const markAsRead = useCallback(
    (id: string) => {
      dispatch({ type: "MARK_NOTIFICATION_READ", payload: id })
    },
    [dispatch],
  )

  return {
    notifications: state.notifications,
    unreadCount: state.notifications.filter((n) => !n.read).length,
    addNotification,
    markAsRead,
  }
}
