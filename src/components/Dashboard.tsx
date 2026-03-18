import { Plus, LayoutGrid, Calendar, FolderCheck, TrendingUp } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useProjectStore } from "@/store/useProjectStore"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

export default function Dashboard() {
  const { projects, setActiveProject } = useProjectStore()

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Active Projects</h1>
        <p className="text-muted-foreground">Manage your current projects and track progress at a glance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="group hover:shadow-lg transition-all duration-300 border-border/60 hover:border-primary/20 cursor-pointer"
            onClick={() => setActiveProject(project.id)}
          >
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div className="space-y-1">
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.name}</CardTitle>
                <CardDescription className="line-clamp-2">{project.summary}</CardDescription>
              </div>
              <Badge variant={
                project.status === 'In Progress' ? 'default' :
                project.status === 'Completed' ? 'secondary' : 'outline'
              }>
                {project.status}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-1.5" />
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="size-3" />
                    <span>Mar 2024</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FolderCheck className="size-3" />
                    <span>{project.tasks.filter(t => t.completed).length}/{project.tasks.length} Tasks</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-2">
              <Button variant="outline" className="w-full text-xs">View Details</Button>
            </CardFooter>
          </Card>
        ))}

        <Dialog>
          <DialogTrigger asChild>
            <Card className="flex flex-col items-center justify-center p-8 border-dashed cursor-pointer hover:bg-accent/50 transition-colors">
              <div className="flex aspect-square size-12 items-center justify-center rounded-full bg-muted mb-4 group-hover:scale-110 transition-transform">
                <Plus className="size-6 text-muted-foreground" />
              </div>
              <h3 className="font-semibold">Create New Project</h3>
              <p className="text-sm text-muted-foreground text-center mt-1">Start a new journey with ProjectBuddy AI</p>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>New Project</DialogTitle>
              <DialogDescription>
                Describe your project, and ProjectBuddy AI will help you plan it.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-sm font-medium">Project Name</label>
                <Input id="name" placeholder="E.g., Website Redesign" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="desc" className="text-sm font-medium">Description</label>
                <Input id="desc" placeholder="What are you building?" />
              </div>
            </div>
            <Button type="submit" className="w-full">Initialize Project</Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="size-5 text-blue-500" />
              Productivity Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
             Your productivity has increased by <span className="text-green-500 font-bold">12%</span> this week. Keep it up!
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <LayoutGrid className="size-5 text-purple-500" />
              Next Milestone
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
             ProjectBuddy AI suggests completing the hero section of AuraLabs project by tomorrow.
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
