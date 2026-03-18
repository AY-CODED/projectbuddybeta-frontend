import { useState, useCallback } from 'react'
import { useGameStore } from '@/store/useGameStore'

export function useMockChat() {
  const [isTyping, setIsTyping] = useState(false)
  const addXP = useGameStore((state) => state.addXP)

  const simulateChatResponse = useCallback(async (message: string, onUpdate: (chunk: string) => void) => {
    setIsTyping(true)
    const responses = [
      `That's an interesting point about ${message.split(' ').slice(0, 3).join(' ')}. Let's explore how we can integrate that into our workflow.`,
      `I've analyzed your project status and I think we should prioritize the remaining tasks to stay on track.`,
      `Great question! Here's a quick summary of what we've accomplished so far and what's next.`,
    ]
    const response = responses[Math.floor(Math.random() * responses.length)]

    const words = response.split(' ')
    let currentText = ''

    for (let i = 0; i < words.length; i++) {
      currentText += words[i] + ' '
      onUpdate(currentText)
      await new Promise((resolve) => setTimeout(resolve, 80 + Math.random() * 50))
    }

    setIsTyping(false)
    addXP(10)
  }, [addXP])

  return { simulateChatResponse, isTyping }
}
