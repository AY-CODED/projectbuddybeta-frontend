import { create } from 'zustand'

export interface Project {
  id: string
  name: string
  status: 'In Progress' | 'Completed' | 'Ideation'
  progress: number
  summary: string
  tasks: Task[]
  milestones: string[]
  insights: string[]
}

export interface Task {
  id: string
  text: string
  completed: boolean
}

interface ProjectState {
  projects: Project[]
  activeProjectId: string | null
  setActiveProject: (id: string) => void
  addProject: (project: Project) => void
  setProjects: (projects: Project[]) => void
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  activeProjectId: null,
  setActiveProject: (id) => set({ activeProjectId: id }),
  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
  setProjects: (projects) => set({ projects }),
}))
