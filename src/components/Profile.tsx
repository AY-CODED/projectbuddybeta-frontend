import { useState } from "react"
import { Trophy, Flame, Zap, Shield, Key, ExternalLink, RefreshCw } from "lucide-react"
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
    <div className="max-w-4xl mx-auto flex flex-col gap-10 py-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <div className="size-32 rounded-full bg-gradient-to-tr from-primary to-primary/60 flex items-center justify-center p-1 shadow-2xl">
            <div className="size-full rounded-full bg-background flex items-center justify-center text-4xl font-bold">
              JD
            </div>
          </div>
          <motion.div
            className="absolute -bottom-2 -right-2 bg-yellow-400 text-yellow-950 font-bold size-10 rounded-full flex items-center justify-center border-4 border-background shadow-lg text-sm"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 10, stiffness: 100, delay: 0.2 }}
          >
            Lvl {level}
          </motion.div>
        </div>

        <div className="text-center md:text-left space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">John Doe</h1>
          <p className="text-muted-foreground flex items-center justify-center md:justify-start gap-2">
            Senior Frontend Developer
            <Badge variant="secondary" className="font-normal">Pro Plan</Badge>
          </p>
          <div className="flex items-center justify-center md:justify-start gap-4 mt-2">
            <div className="flex items-center gap-1.5 text-orange-500 font-semibold">
              <Flame className="size-4 fill-orange-500" />
              <span>{streak} Day Streak</span>
            </div>
            <div className="flex items-center gap-1.5 text-blue-500 font-semibold">
              <Zap className="size-4 fill-blue-500" />
              <span>{points} XP</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="relative overflow-hidden border-primary/20 bg-primary/[0.02]">
           <CardHeader>
             <CardTitle className="text-xl flex items-center gap-2">
               <Trophy className="size-5 text-yellow-500" />
               Experience & Progression
             </CardTitle>
             <CardDescription>Track your growth and level up with every interaction.</CardDescription>
           </CardHeader>
           <CardContent className="space-y-6">
              <div className="space-y-2">
                 <div className="flex justify-between text-sm font-medium">
                    <span>Current Progress</span>
                    <span>{points} / {nextLevelThreshold} XP</span>
                 </div>
                 <div className="h-4 w-full bg-muted rounded-full overflow-hidden p-1 border border-border/50">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-2xl bg-background border flex flex-col gap-1 items-center justify-center">
                    <span className="text-2xl font-bold">{streak}</span>
                    <span className="text-[10px] uppercase font-semibold text-muted-foreground">Streak Days</span>
                 </div>
                 <div className="p-4 rounded-2xl bg-background border flex flex-col gap-1 items-center justify-center">
                    <span className="text-2xl font-bold">{level}</span>
                    <span className="text-[10px] uppercase font-semibold text-muted-foreground">Current Level</span>
                 </div>
              </div>
           </CardContent>
        </Card>

        <Card>
           <CardHeader>
             <CardTitle className="text-xl flex items-center gap-2">
               <Shield className="size-5 text-blue-500" />
               API & Security
             </CardTitle>
             <CardDescription>Manage your AI backend connection settings.</CardDescription>
           </CardHeader>
           <CardContent className="space-y-4">
              <div className="space-y-2">
                 <label className="text-sm font-medium flex items-center gap-2">
                   <Key className="size-3.5" />
                   ProjectBuddy API Key
                 </label>
                 <div className="flex gap-2">
                   <Input value="••••••••••••••••••••••••••••••" readOnly className="bg-muted font-mono" />
                   <Button variant="outline" size="icon"><RefreshCw className="size-4" /></Button>
                 </div>
                 <p className="text-[10px] text-muted-foreground">Keep this key secret. Do not share it in public repositories.</p>
              </div>
              <Separator />
              <div className="space-y-3">
                 <div className="flex items-center justify-between">
                    <div className="text-sm">
                       <p className="font-medium">Backend Health</p>
                       <p className="text-xs text-muted-foreground">Connected to http://localhost:5000</p>
                    </div>
                    <Badge variant="outline" className="text-green-500 border-green-200 bg-green-50">Online</Badge>
                 </div>
              </div>
           </CardContent>
           <CardFooter>
              <Button variant="ghost" className="w-full text-xs gap-2">
                <ExternalLink className="size-3" />
                View API Documentation
              </Button>
           </CardFooter>
        </Card>
      </div>
    </div>
  )
}
