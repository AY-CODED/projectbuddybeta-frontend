import { Home, Settings, User, Plus, LayoutDashboard, BrainCircuit, MessageSquare, PlusCircle } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar"
import { useProjectStore } from "@/store/useProjectStore"
import { cn } from "@/lib/utils"

const navItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Profile",
    url: "/profile",
    icon: User,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
]

export function AppSidebar() {
  const { projects, activeProjectId, setActiveProject } = useProjectStore()

  return (
    <Sidebar collapsible="icon" className="border-r border-zinc-200/50 bg-[#f8fafd]">
      <SidebarHeader className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="hover:bg-zinc-100 rounded-full w-full justify-start gap-3">
              <div className="flex aspect-square size-10 items-center justify-center rounded-full gemini-gradient-bg text-white">
                <BrainCircuit className="size-5" />
              </div>
              <div className="flex flex-col gap-0.5 leading-none group-data-[collapsible=icon]:hidden">
                <span className="font-semibold text-[15px] tracking-tight">ProjectBuddy AI</span>
                <span className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider">Experimental</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem className="mt-6">
            <SidebarMenuButton className="w-full justify-start gap-3 bg-white hover:bg-zinc-50 border border-zinc-200 shadow-sm rounded-full py-6 group-data-[collapsible=icon]:rounded-full group-data-[collapsible=icon]:px-2">
              <PlusCircle className="size-5 text-blue-600" />
              <span className="font-medium text-[14px] group-data-[collapsible=icon]:hidden">New Project</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="px-3">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] uppercase tracking-widest font-bold text-zinc-400 mb-2 px-4 group-data-[collapsible=icon]:hidden">Recent Projects</SidebarGroupLabel>
          <SidebarMenu>
            {projects.map((project) => (
              <SidebarMenuItem key={project.id}>
                <SidebarMenuButton
                  onClick={() => setActiveProject(project.id)}
                  isActive={activeProjectId === project.id}
                  className={cn(
                    "w-full justify-start gap-3 rounded-full py-5 px-4 mb-1 transition-colors",
                    activeProjectId === project.id
                      ? "bg-[#e8f0fe] text-blue-700 font-medium border border-[#d2e3fc]"
                      : "hover:bg-zinc-100/80 text-zinc-600"
                  )}
                  tooltip={project.name}
                >
                  <MessageSquare className={cn("size-4", activeProjectId === project.id ? "text-blue-600" : "text-zinc-400")} />
                  <span className="truncate text-[13px] group-data-[collapsible=icon]:hidden">{project.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-auto border-t border-zinc-200/40 pt-6">
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild tooltip={item.title} className="rounded-full py-5 px-4 text-zinc-600 hover:bg-zinc-100">
                  <a href={item.url} className="flex items-center gap-3">
                    <item.icon className="size-4" />
                    <span className="text-[13px] font-medium group-data-[collapsible=icon]:hidden">{item.title}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 group-data-[collapsible=icon]:hidden">
        <div className="bg-white/50 border border-zinc-200/50 rounded-2xl p-4 shadow-sm">
           <div className="flex items-center gap-2 mb-2">
             <div className="size-2 bg-green-500 rounded-full animate-pulse" />
             <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">AI Active</span>
           </div>
           <p className="text-[11px] leading-relaxed text-zinc-400">
             Your ProjectBuddy is ready to help you plan and execute.
           </p>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
