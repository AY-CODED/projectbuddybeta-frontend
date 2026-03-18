import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const fetchProjects = async () => {
  const { data } = await api.get('/projects')
  return data
}

export const createProject = async (projectData: any) => {
  const { data } = await api.post('/projects', projectData)
  return data
}

export const sendChatMessage = async (projectId: string, message: string) => {
  const { data } = await api.post(`/projects/${projectId}/chat`, { message })
  return data
}

// Mock Data for initial state
export const MOCK_PROJECTS = [
  {
    id: '1',
    name: 'AuraLabs Landing Page Rebrand',
    status: 'In Progress' as const,
    progress: 65,
    summary: 'Revitalize the landing page with modern aesthetics and improved conversion funnel.',
    tasks: [
      { id: '1', text: 'Define color palette and typography', completed: true },
      { id: '2', text: 'Create wireframes for homepage', completed: true },
      { id: '3', text: 'Design hero section in Figma', completed: false },
    ],
    milestones: ['Branding Guide Finalized', 'Wireframes Approved'],
    insights: ['Based on your C# experience, would you like me to draft the Entity Framework schema for Project 1?']
  },
  {
    id: '2',
    name: 'ProjectBuddy AI MVP',
    status: 'Ideation' as const,
    progress: 10,
    summary: 'Building an AI assistant to streamline project management and boost productivity.',
    tasks: [
      { id: '1', text: 'Define core features', completed: true },
      { id: '2', text: 'Setup project architecture', completed: false },
    ],
    milestones: ['Feature Set Defined'],
    insights: ['You should focus on the core chat experience first before adding gamification.']
  }
]
