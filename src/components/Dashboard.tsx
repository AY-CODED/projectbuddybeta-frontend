import { Plus, LayoutGrid, Calendar, FolderCheck, TrendingUp, Sparkles, MessageSquarePlus } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useProjectStore } from "@/store/useProjectStore"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export default function Dashboard() {
  const { projects, setActiveProject } = useProjectStore()

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-16 py-12 px-4 animate-in fade-in duration-700 bg-[#f8fafd]">
      <div className="flex flex-col items-center text-center gap-6">
        <div className="p-3 bg-white rounded-2xl shadow-sm border border-zinc-100">
          <Sparkles className="size-10 text-blue-500" />
        </div>
        <div className="space-y-3">
          <h1 className="text-5xl font-bold tracking-tight text-zinc-900">
            Hello, <span className="gemini-gradient-text">ProjectBuddy AI</span>
          </h1>
          <p className="text-xl text-zinc-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Ready to build something amazing today? Choose a project to continue or start a new journey.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Card
            key={project.id}
            className="group hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 border-zinc-200/60 hover:border-blue-200 cursor-pointer rounded-3xl overflow-hidden bg-white/70 backdrop-blur-sm"
            onClick={() => setActiveProject(project.id)}
          >
            <CardHeader className="flex flex-row items-start justify-between pb-3 p-6">
              <div className="space-y-1">
                <CardTitle className="text-xl group-hover:text-blue-600 transition-colors line-clamp-1">{project.name}</CardTitle>
                <CardDescription className="line-clamp-2 text-[13px] leading-relaxed">{project.summary}</CardDescription>
              </div>
              <Badge className={cn(
                "text-[10px] px-2 py-0.5 rounded-full border-none",
                project.status === 'In Progress' ? "bg-blue-50 text-blue-600" :
                project.status === 'Completed' ? "bg-green-50 text-green-600" : "bg-zinc-100 text-zinc-600"
              )}>
                {project.status}
              </Badge>
            </CardHeader>
            <CardContent className="px-6 pb-6 pt-0">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-zinc-400 uppercase tracking-widest">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-1.5 bg-zinc-100" />
                </div>
                <div className="flex items-center gap-4 text-[12px] text-zinc-500">
                   <div className="flex items-center gap-1.5">
                    <Calendar className="size-3.5" />
                    <span>Mar 2024</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FolderCheck className="size-3.5" />
                    <span>{project.tasks.length} Tasks</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Dialog>
          <DialogTrigger asChild>
            <Card className="flex flex-col items-center justify-center p-10 border-dashed border-zinc-300 bg-white/40 hover:bg-white hover:border-blue-400 transition-all cursor-pointer rounded-3xl group">
              <div className="flex aspect-square size-16 items-center justify-center rounded-full bg-zinc-50 group-hover:bg-blue-50 mb-5 transition-colors">
                <MessageSquarePlus className="size-8 text-zinc-400 group-hover:text-blue-600 transition-colors" />
              </div>
              <h3 className="font-bold text-lg text-zinc-800">New Project</h3>
              <p className="text-[13px] text-zinc-500 text-center mt-2 font-medium px-4">Initialize a new project conversation with AI</p>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-[2rem]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">New Project</DialogTitle>
              <DialogDescription className="text-zinc-500 font-medium">
                Describe your project, and ProjectBuddy AI will help you plan it.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-6">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-sm font-bold text-zinc-700 ml-1">Project Name</label>
                <Input id="name" placeholder="E.g., Website Redesign" className="h-12 rounded-xl border-zinc-200 focus-visible:ring-blue-500" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="desc" className="text-sm font-bold text-zinc-700 ml-1">Description</label>
                <Input id="desc" placeholder="What are you building?" className="h-12 rounded-xl border-zinc-200 focus-visible:ring-blue-500" />
              </div>
            </div>
            <Button type="submit" className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold shadow-lg shadow-blue-600/20 transition-all">Initialize Project</Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
        <Card className="rounded-[2rem] border-zinc-100 shadow-sm bg-white p-2">
          <CardHeader className="p-6">
            <CardTitle className="text-base font-bold flex items-center gap-3 text-zinc-800">
              <TrendingUp className="size-5 text-blue-500" />
              Productivity Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 pt-0 text-sm font-medium text-zinc-500 leading-relaxed">
             Your productivity has increased by <span className="text-blue-600 font-bold">12%</span> this week. Your average response time is lower than last week!
          </CardContent>
        </Card>
        <Card className="rounded-[2rem] border-zinc-100 shadow-sm bg-white p-2">
          <CardHeader className="p-6">
            <CardTitle className="text-base font-bold flex items-center gap-3 text-zinc-800">
              <LayoutGrid className="size-5 text-purple-500" />
              Next Milestone
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 pt-0 text-sm font-medium text-zinc-500 leading-relaxed">
             ProjectBuddy AI suggests completing the <span className="text-purple-600 font-bold">hero section</span> of AuraLabs project by tomorrow to stay on schedule.
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
