import { Suspense, useEffect, useState, use } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSidebar"
import { CommandPalette } from "@/components/CommandPalette"
import { Toaster } from "@/components/ui/sonner"
import { useProjectStore } from "@/store/useProjectStore"
import { MOCK_PROJECTS, fetchProjects } from "@/services/api"
import Dashboard from "@/components/Dashboard"
import ProjectDetail from "@/components/ProjectDetail"
import Profile from "@/components/Profile"

const projectPromise = Promise.resolve(MOCK_PROJECTS)

function AppContent() {
  const { activeProjectId, setProjects } = useProjectStore()
  const projects = use(projectPromise)

  useEffect(() => {
    setProjects(projects)
  }, [projects, setProjects])

  const renderContent = () => {
    if (activeProjectId) {
      return <ProjectDetail />
    }
    // Simple routing mock for demo
    if (window.location.pathname === '/profile') {
      return <Profile />
    }
    return <Dashboard />
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-background overflow-hidden flex flex-col h-screen">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 justify-between">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <h1 className="text-sm font-semibold">ProjectBuddy AI Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground hidden sm:inline-flex items-center gap-1.5">
               <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                <span className="text-xs">⌘</span>K
              </kbd>
              <span>for commands</span>
            </span>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          <Suspense fallback={<div>Loading...</div>}>
            {renderContent()}
          </Suspense>
        </main>
      </SidebarInset>
      <CommandPalette />
      <Toaster position="top-right" richColors />
    </SidebarProvider>
  )
}

function App() {
  return (
    <Suspense fallback={<div>Loading app...</div>}>
      <AppContent />
    </Suspense>
  )
}

export default App
