import { useState, useOptimistic, useTransition, useRef, useEffect } from "react"
import { Send, Sparkles, CheckCircle2, Circle, ArrowLeft, MoreVertical, LayoutGrid, Calendar, ChevronRight, Plus, Mic, PanelRightClose, PanelRight, Smile, Paperclip } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet"
import { useProjectStore } from "@/store/useProjectStore"
import { useMockChat } from "@/hooks/useMockChat"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  sending?: boolean
}

export default function ProjectDetail() {
  const { activeProjectId, projects, setActiveProject } = useProjectStore()
  const project = projects.find(p => p.id === activeProjectId)
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: `Hello! I'm your ProjectBuddy AI. How can I help you with ${project?.name} today?` }
  ])
  const [input, setInput] = useState('')
  const { simulateChatResponse, isTyping } = useMockChat()
  const [isPending, startTransition] = useTransition()
  const scrollRef = useRef<HTMLDivElement>(null)

  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, newMessage: Message) => [...state, newMessage]
  )

  useEffect(() => {
    if (scrollRef.current) {
      const scrollArea = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (scrollArea) {
        scrollArea.scrollTop = scrollArea.scrollHeight
      }
    }
  }, [optimisticMessages, isTyping])

  if (!project) return null

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!input.trim() || isPending) return

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input }
    const assistantPlaceholder: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: '', sending: true }

    setInput('')

    startTransition(async () => {
      addOptimisticMessage(userMessage)
      setMessages(prev => [...prev, userMessage])

      await simulateChatResponse(input, (chunk) => {
         setMessages(prev => {
           const last = prev[prev.length - 1]
           if (last && last.role === 'assistant' && last.id === assistantPlaceholder.id) {
             return [...prev.slice(0, -1), { ...last, content: chunk, sending: false }]
           } else {
             return [...prev, { ...assistantPlaceholder, content: chunk, sending: false }]
           }
         })
      })
    })
  }

  return (
    <div className="flex flex-col h-full -m-4 md:-m-6 lg:-m-8 bg-[#f8fafd]">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setActiveProject('')} className="rounded-full hover:bg-zinc-100">
            <ArrowLeft className="size-5" />
          </Button>
          <h2 className="text-base font-medium tracking-tight truncate max-w-[200px] md:max-w-xs">
            {project.name}
          </h2>
        </div>
        <div className="flex items-center gap-1">
           <Sheet>
             <SheetTrigger asChild>
               <Button variant="ghost" size="icon" className="rounded-full hover:bg-zinc-100">
                 <PanelRight className="size-5" />
               </Button>
             </SheetTrigger>
             <SheetContent className="w-[350px] sm:w-[450px]">
               <SheetHeader>
                 <SheetTitle className="text-xl font-bold">Project Details</SheetTitle>
                 <SheetDescription>Overview, tasks, and AI-generated insights for your project.</SheetDescription>
               </SheetHeader>
               <div className="mt-8 space-y-8">
                 <div className="space-y-3">
                   <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/80 flex items-center gap-2">
                     <LayoutGrid className="size-3.5" />
                     Project Overview
                   </h3>
                   <p className="text-sm leading-relaxed text-zinc-600">{project.summary}</p>
                   <div className="pt-2">
                      <div className="flex justify-between text-xs mb-1.5 font-medium">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-1.5 bg-zinc-100" />
                   </div>
                 </div>

                 <Separator />

                 <div className="space-y-4">
                   <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/80 flex items-center gap-2">
                      <CheckCircle2 className="size-3.5" />
                      Key Tasks
                   </h3>
                   <div className="space-y-3">
                     {project.tasks.map((task) => (
                       <div key={task.id} className="flex items-start gap-3 group">
                         <button className="mt-0.5 text-muted-foreground hover:text-primary transition-colors">
                           {task.completed ? <CheckCircle2 className="size-4 text-green-500" /> : <Circle className="size-4" />}
                         </button>
                         <span className={cn(
                           "text-sm",
                           task.completed && "line-through text-muted-foreground"
                         )}>
                           {task.text}
                         </span>
                       </div>
                     ))}
                     <Button variant="ghost" className="w-full justify-start text-xs p-0 h-8 hover:bg-transparent text-muted-foreground hover:text-primary">
                       <Plus className="size-3 mr-2" />
                       Add a task
                     </Button>
                   </div>
                 </div>

                 <Separator />

                 <div className="space-y-4">
                   <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/80 flex items-center gap-2">
                      <Sparkles className="size-3.5 text-yellow-500" />
                      Buddy Insights
                   </h3>
                   <div className="space-y-4">
                      {project.insights.map((insight, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-primary/5 border border-primary/10 text-xs leading-relaxed text-primary/80 relative overflow-hidden group">
                          <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                          {insight}
                        </div>
                      ))}
                   </div>
                 </div>
               </div>
             </SheetContent>
           </Sheet>
           <Button variant="ghost" size="icon" className="rounded-full hover:bg-zinc-100">
             <MoreVertical className="size-5" />
           </Button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 relative flex flex-col h-[calc(100vh-140px)] overflow-hidden">
        <ScrollArea className="flex-1 p-4 md:p-6" ref={scrollRef}>
          <div className="max-w-3xl mx-auto space-y-12 py-10">
            {optimisticMessages.map((msg) => (
              <div key={msg.id} className={cn(
                "flex items-start gap-4 md:gap-6",
                msg.role === 'user' ? "flex-row-reverse" : ""
              )}>
                <div className={cn(
                  "size-9 rounded-full flex items-center justify-center shrink-0 border shadow-sm",
                  msg.role === 'assistant'
                    ? "bg-white border-zinc-200"
                    : "bg-white border-zinc-200"
                )}>
                  {msg.role === 'assistant'
                    ? <Sparkles className="size-5 text-blue-500" />
                    : <User className="size-5 text-zinc-600" />
                  }
                </div>
                <div className={cn(
                  "flex flex-col gap-1 max-w-[85%] md:max-w-[70%]",
                  msg.role === 'user' ? "items-end" : "items-start"
                )}>
                  <div className={cn(
                    "px-5 py-3.5 rounded-[1.5rem] text-[15px] leading-[1.6] shadow-sm",
                    msg.role === 'assistant'
                      ? "bg-white text-zinc-800 border-zinc-100 border font-normal"
                      : "bg-[#eff3f8] text-zinc-900 font-normal"
                  )}>
                    {msg.content}
                    {msg.sending && (
                       <div className="inline-flex ml-2 items-center gap-1">
                          <span className="size-1.5 bg-blue-400 rounded-full animate-pulse" />
                          <span className="size-1.5 bg-purple-400 rounded-full animate-pulse [animation-delay:0.2s]" />
                          <span className="size-1.5 bg-red-400 rounded-full animate-pulse [animation-delay:0.4s]" />
                       </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && !optimisticMessages.some(m => m.sending) && (
              <div className="flex items-start gap-4 md:gap-6">
                <div className="size-9 rounded-full flex items-center justify-center shrink-0 border border-zinc-200 bg-white">
                  <Sparkles className="size-5 text-blue-500" />
                </div>
                <div className="flex gap-2 mt-4 items-center">
                  <div className="size-1.5 bg-blue-400/60 rounded-full animate-bounce" />
                  <div className="size-1.5 bg-purple-400/60 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="size-1.5 bg-red-400/60 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>
          <div className="h-32" />
        </ScrollArea>

        {/* Floating Pill Input */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 flex justify-center bg-gradient-to-t from-[#f8fafd] via-[#f8fafd]/80 to-transparent">
          <form
            onSubmit={handleSendMessage}
            className="w-full max-w-3xl relative group"
          >
            <div className="relative flex items-center bg-white rounded-full shadow-[0_4px_30px_rgba(0,0,0,0.08)] border border-zinc-200/60 pl-2 pr-2 py-2 backdrop-blur-xl">
              <Button variant="ghost" size="icon" type="button" className="rounded-full size-10 text-zinc-500 hover:bg-zinc-50">
                <Paperclip className="size-5" />
              </Button>
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="How can I help you today?"
                className="border-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 h-12 text-[15px] placeholder:text-zinc-400 shadow-none px-2"
              />
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" type="button" className="rounded-full size-10 text-zinc-500 hover:bg-zinc-50 hidden sm:flex">
                  <Mic className="size-5" />
                </Button>
                <Button
                  type="submit"
                  size="icon"
                  disabled={!input.trim() || isTyping}
                  className="rounded-full size-10 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-all border-none"
                >
                  <Send className={cn("size-5", input.trim() ? "text-blue-600" : "text-zinc-400")} />
                </Button>
              </div>
            </div>
            <div className="mt-3 flex justify-center">
              <p className="text-[11px] text-zinc-400 font-medium tracking-tight px-3 py-1 rounded-full bg-white/50 border border-zinc-100">
                ProjectBuddy AI may display inaccurate info, so double-check its responses.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

function User(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}
