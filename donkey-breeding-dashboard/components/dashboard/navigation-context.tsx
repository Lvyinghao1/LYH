"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type PageId = 
  | "dashboard" 
  | "herd-registry" 
  | "production" 
  | "disease" 
  | "archives"
  | "user-admin"
  | "operation-logs"

interface NavigationContextType {
  activePage: PageId
  setActivePage: (page: PageId) => void
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [activePage, setActivePage] = useState<PageId>("dashboard")

  return (
    <NavigationContext.Provider value={{ activePage, setActivePage }}>
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider")
  }
  return context
}
