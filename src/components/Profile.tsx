import { useState } from "react"
import { Trophy, Flame, Zap, Shield, Key, ExternalLink, RefreshCw, Sparkles, User, BadgeCheck } from "lucide-react"
import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { useGameStore } from "@/store/useGameStore"

export default function Profile() {
  const { points, streak, level } = useGameStore()
  const nextLevelThreshold = level * 100
  const progressPercent = (points / nextLevelThreshold) * 100

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-16 py-12 px-4 animate-in slide-in-from-bottom-6 duration-700 bg-[#f8fafd]">
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="relative">
          <div className="size-40 rounded-full gemini-gradient-bg flex items-center justify-center p-1.5 shadow-[0_10px_40px_rgba(66,133,244,0.3)]">
            <div className="size-full rounded-full bg-white flex items-center justify-center text-5xl font-bold text-zinc-800">
              JD
            </div>
          </div>
          <motion.div
            className="absolute -bottom-2 -right-2 bg-white text-blue-600 font-bold size-14 rounded-full flex flex-col items-center justify-center border-[6px] border-[#f8fafd] shadow-xl text-[10px] uppercase tracking-widest"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 10, stiffness: 100, delay: 0.2 }}
          >
            <span className="font-black text-lg leading-none">L{level}</span>
          </motion.div>
        </div>

        <div className="text-center md:text-left space-y-4">
          <div className="space-y-1">
            <h1 className="text-5xl font-bold tracking-tight text-zinc-900">John Doe</h1>
            <p className="text-lg font-bold text-zinc-500 flex items-center justify-center md:justify-start gap-2">
              Senior Frontend Developer
              <Badge className="bg-blue-50 text-blue-600 hover:bg-blue-100 border-none font-bold rounded-full px-3">
                <BadgeCheck className="size-3 mr-1" />
                Pro Plan
              </Badge>
            </p>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-6 mt-4 bg-white/50 backdrop-blur-sm p-4 rounded-3xl border border-zinc-200/50 inline-flex">
            <div className="flex items-center gap-2 text-orange-600 font-bold text-[15px]">
              <Flame className="size-5 fill-orange-500" />
              <span>{streak} Day Streak</span>
            </div>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2 text-blue-600 font-bold text-[15px]">
              <Zap className="size-5 fill-blue-500" />
              <span>{points} XP Gained</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <Card className="rounded-[2.5rem] border-zinc-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] bg-white p-2">
           <CardHeader className="p-8 pb-4">
             <CardTitle className="text-2xl font-bold flex items-center gap-3 text-zinc-800">
               <Trophy className="size-7 text-yellow-500" />
               Experience & Progression
             </CardTitle>
             <CardDescription className="text-[15px] font-medium text-zinc-500">Track your growth with ProjectBuddy AI.</CardDescription>
           </CardHeader>
           <CardContent className="p-8 pt-4 space-y-10">
              <div className="space-y-4">
                 <div className="flex justify-between text-xs font-black uppercase tracking-widest text-zinc-400">
                    <span>Current Level Progress</span>
                    <span>{points} / {nextLevelThreshold} XP</span>
                 </div>
                 <div className="h-6 w-full bg-zinc-50 rounded-full overflow-hidden p-1.5 border border-zinc-100/50">
                    <motion.div
                      className="h-full gemini-gradient-bg rounded-full shadow-[0_0_20px_rgba(66,133,244,0.4)]"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                 <div className="p-6 rounded-[2rem] bg-zinc-50 border border-zinc-100 flex flex-col gap-1 items-center justify-center">
                    <span className="text-4xl font-black text-zinc-800">{streak}</span>
                    <span className="text-[11px] uppercase font-black tracking-widest text-zinc-400">Streak Days</span>
                 </div>
                 <div className="p-6 rounded-[2rem] bg-zinc-50 border border-zinc-100 flex flex-col gap-1 items-center justify-center">
                    <span className="text-4xl font-black text-zinc-800">{level}</span>
                    <span className="text-[11px] uppercase font-black tracking-widest text-zinc-400">Current Level</span>
                 </div>
              </div>
           </CardContent>
        </Card>

        <Card className="rounded-[2.5rem] border-zinc-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] bg-white p-2">
           <CardHeader className="p-8 pb-4">
             <CardTitle className="text-2xl font-bold flex items-center gap-3 text-zinc-800">
               <Shield className="size-7 text-blue-600" />
               API & Security
             </CardTitle>
             <CardDescription className="text-[15px] font-medium text-zinc-500">Manage your AI backend connection settings.</CardDescription>
           </CardHeader>
           <CardContent className="p-8 pt-4 space-y-8">
              <div className="space-y-3">
                 <label className="text-sm font-bold text-zinc-700 flex items-center gap-2 ml-1">
                   <Key className="size-4" />
                   ProjectBuddy API Key
                 </label>
                 <div className="flex gap-3">
                   <Input value="••••••••••••••••••••••••••••••" readOnly className="bg-zinc-50 font-mono h-14 rounded-2xl border-zinc-200" />
                   <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-zinc-200 hover:bg-zinc-50"><RefreshCw className="size-5" /></Button>
                 </div>
                 <p className="text-[11px] text-zinc-400 font-medium ml-1">Keep this key secret. Regenerate if you suspect it's compromised.</p>
              </div>
              <Separator className="bg-zinc-100" />
              <div className="space-y-4">
                 <div className="flex items-center justify-between bg-zinc-50 p-6 rounded-3xl border border-zinc-100">
                    <div className="text-sm">
                       <p className="font-bold text-zinc-800">Backend Health</p>
                       <p className="text-[13px] text-zinc-500 font-medium">http://localhost:5000</p>
                    </div>
                    <Badge className="bg-green-50 text-green-600 border-none font-bold px-4 py-1.5 rounded-full">
                      <div className="size-1.5 bg-green-500 rounded-full mr-2 animate-pulse" />
                      Online
                    </Badge>
                 </div>
              </div>
           </CardContent>
           <CardFooter className="p-8 pt-0">
              <Button variant="ghost" className="w-full h-12 rounded-2xl text-[13px] font-bold gap-2 text-zinc-500 hover:text-blue-600 hover:bg-blue-50 transition-all">
                <ExternalLink className="size-4" />
                View API Documentation
              </Button>
           </CardFooter>
        </Card>
      </div>
    </div>
  )
}
