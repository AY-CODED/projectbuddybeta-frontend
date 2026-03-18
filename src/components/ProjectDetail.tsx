import { useState, useOptimistic, useTransition, useRef, useEffect } from "react"
import { Send, Sparkles, CheckCircle2, Circle, ArrowLeft, MoreVertical, LayoutGrid, Calendar, ChevronRight, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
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
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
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
         // This would normally be handled by a real stream
         // For the mock, we just update the last assistant message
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
    <div className="flex flex-col h-full -m-4 md:-m-6 lg:-m-8">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setActiveProject('')} className="rounded-full">
            <ArrowLeft className="size-4" />
          </Button>
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              {project.name}
              <Badge variant="outline" className="text-[10px] font-normal px-2 py-0 h-5">ID: {project.id}</Badge>
            </h2>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{project.status}</span>
              <Separator orientation="vertical" className="h-3" />
              <span>{project.progress}% Complete</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2">
             <Calendar className="size-3" />
             Timeline
           </Button>
           <Button variant="ghost" size="icon">
             <MoreVertical className="size-4" />
           </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden h-[calc(100vh-140px)]">
        {/* Chat Side */}
        <div className="flex-1 flex flex-col min-w-0 border-r relative h-full">
          <ScrollArea className="flex-1 p-6 h-full" ref={scrollRef}>
            <div className="max-w-2xl mx-auto space-y-8">
              {optimisticMessages.map((msg) => (
                <div key={msg.id} className={cn(
                  "flex items-start gap-4",
                  msg.role === 'user' ? "flex-row-reverse" : ""
                )}>
                  <div className={cn(
                    "size-8 rounded-full flex items-center justify-center shrink-0 border",
                    msg.role === 'assistant' ? "bg-primary text-primary-foreground" : "bg-muted"
                  )}>
                    {msg.role === 'assistant' ? <Sparkles className="size-4" /> : <User className="size-4" />}
                  </div>
                  <div className={cn(
                    "flex flex-col gap-1 max-w-[85%]",
                    msg.role === 'user' ? "items-end" : "items-start"
                  )}>
                    <div className={cn(
                      "px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                      msg.role === 'assistant'
                        ? "bg-card border-border border"
                        : "bg-primary text-primary-foreground"
                    )}>
                      {msg.content}
                      {msg.sending && <span className="animate-pulse ml-1 inline-block w-1.5 h-4 bg-muted-foreground/40 translate-y-1" />}
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && !optimisticMessages.some(m => m.sending) && (
                <div className="flex items-start gap-4">
                  <div className="size-8 rounded-full flex items-center justify-center shrink-0 border bg-primary text-primary-foreground">
                    <Sparkles className="size-4" />
                  </div>
                  <div className="flex gap-1.5 mt-3">
                    <div className="size-1.5 bg-muted-foreground/30 rounded-full animate-bounce" />
                    <div className="size-1.5 bg-muted-foreground/30 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="size-1.5 bg-muted-foreground/30 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>
            <div className="h-20" /> {/* Spacer for input area */}
          </ScrollArea>

          {/* Chat Input */}
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-background via-background/90 to-transparent">
            <form
              onSubmit={handleSendMessage}
              className="max-w-2xl mx-auto relative group"
            >
              <div className="absolute -inset-0.5 bg-primary/5 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
              <div className="relative flex items-center">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask ProjectBuddy AI anything..."
                  className="pr-24 h-14 rounded-2xl border-border bg-card shadow-lg focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0"
                />
                <div className="absolute right-2 flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground hidden md:block">
                    <kbd className="px-1.5 py-0.5 rounded border bg-muted">↵</kbd>
                  </span>
                  <Button
                    type="submit"
                    size="icon"
                    className="size-10 rounded-xl bg-primary hover:bg-primary/90 transition-all shadow-md active:scale-95"
                    disabled={!input.trim() || isTyping}
                  >
                    <Send className="size-4" />
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Summary Side */}
        <div className="hidden lg:flex w-80 xl:w-96 flex-col bg-muted/30 h-full overflow-hidden">
           <ScrollArea className="flex-1 p-6 h-full">
             <div className="space-y-8">
               <div className="space-y-3">
                 <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/80 flex items-center gap-2">
                   <LayoutGrid className="size-3.5" />
                   Project Overview
                 </h3>
                 <p className="text-sm leading-relaxed">{project.summary}</p>
                 <Progress value={project.progress} className="h-1" />
               </div>

               <Separator className="bg-border/40" />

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

               <Separator className="bg-border/40" />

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
                        <Button variant="ghost" size="icon" className="absolute top-1 right-1 size-5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <ChevronRight className="size-3" />
                        </Button>
                      </div>
                    ))}
                 </div>
               </div>
             </div>
           </ScrollArea>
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
