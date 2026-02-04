"use client"

import React from "react"

import { useState } from "react"
import { CalendarIcon, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface TaskInputProps {
  onAddTask: (text: string, dueDate: Date) => void
}

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [text, setText] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [showDateError, setShowDateError] = useState(false)
  
  const maxLength = 200

  const handleSubmit = () => {
    if (!text.trim()) return
    
    if (!dueDate) {
      setShowDateError(true)
      return
    }
    
    setShowDateError(false)
    onAddTask(text.trim(), new Date(dueDate))
    setText("")
    setDueDate("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <section className="mb-6 rounded-2xl border border-border/50 bg-card p-4 shadow-sm">
      <div className="space-y-3">
        <div className="relative">
          <Input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, maxLength))}
            onKeyDown={handleKeyDown}
            placeholder="할 일을 우다다 적어봐…"
            className="h-12 rounded-xl border-border/50 bg-secondary/30 pr-16 text-base placeholder:text-muted-foreground/60 focus-visible:border-primary/50 focus-visible:ring-primary/20"
            aria-label="새로운 할 일 입력"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
            {text.length}/{maxLength}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <CalendarIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => {
                setDueDate(e.target.value)
                if (e.target.value) setShowDateError(false)
              }}
              className="h-10 w-full rounded-xl border border-border/50 bg-secondary/30 pl-10 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
              aria-label="마감일 선택"
              aria-invalid={showDateError}
            />
          </div>
          
          <Button
            onClick={handleSubmit}
            className="h-10 gap-1.5 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md active:scale-[0.98]"
          >
            <Plus className="size-4" />
            추가
          </Button>
        </div>

        {showDateError && (
          <p className="text-sm text-destructive" role="alert">
            마감일은 필수예요
          </p>
        )}
      </div>
    </section>
  )
}
