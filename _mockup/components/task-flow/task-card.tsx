"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import type { Task } from "@/app/page"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Pencil } from "lucide-react"

interface TaskCardProps {
  task: Task
  index: number
  totalTasks: number
  onComplete: () => void
  onEdit: (newText: string) => void
}

function formatDueDate(date: Date): string {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const taskDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  
  const diffTime = taskDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return "오늘"
  if (diffDays === 1) return "내일"
  if (diffDays < 0) return `D+${Math.abs(diffDays)}`
  if (diffDays <= 7) return `D-${diffDays}`
  
  return `${date.getMonth() + 1}월 ${date.getDate()}일`
}

function getUrgencyLevel(date: Date): "urgent" | "high" | "medium" | "low" {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const taskDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  
  const diffTime = taskDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays <= 0) return "urgent"
  if (diffDays <= 2) return "high"
  if (diffDays <= 5) return "medium"
  return "low"
}

const urgencyStyles = {
  urgent: "bg-pink-urgent/15 border-pink-urgent/30 shadow-pink-urgent/10",
  high: "bg-pink-high/15 border-pink-high/30 shadow-pink-high/10",
  medium: "bg-pink-medium/20 border-pink-medium/30 shadow-pink-medium/10",
  low: "bg-pink-low/30 border-pink-low/50 shadow-pink-low/10",
}

const urgencyBadgeStyles = {
  urgent: "bg-pink-urgent text-white",
  high: "bg-pink-high text-white",
  medium: "bg-pink-medium text-foreground",
  low: "bg-pink-low text-foreground/80",
}

export function TaskCard({ task, index, totalTasks, onComplete, onEdit }: TaskCardProps) {
  const [isFadingOut, setIsFadingOut] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)
  const inputRef = useRef<HTMLInputElement>(null)
  
  const urgency = getUrgencyLevel(task.dueDate)
  const dueLabel = formatDueDate(task.dueDate)
  
  // Calculate opacity based on position (first card is most prominent)
  const baseOpacity = Math.max(0.7, 1 - (index / totalTasks) * 0.3)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleComplete = () => {
    setIsFadingOut(true)
    setTimeout(() => {
      onComplete()
    }, 300)
  }

  const handleStartEdit = () => {
    if (isFadingOut) return
    setEditText(task.text)
    setIsEditing(true)
  }

  const handleSaveEdit = () => {
    const trimmedText = editText.trim()
    if (trimmedText && trimmedText !== task.text) {
      onEdit(trimmedText)
    } else {
      setEditText(task.text)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleSaveEdit()
    } else if (e.key === "Escape") {
      setEditText(task.text)
      setIsEditing(false)
    }
  }

  return (
    <article
      className={cn(
        "flex items-center gap-3 rounded-xl border p-4 shadow-sm transition-all duration-300",
        urgencyStyles[urgency],
        isFadingOut && "opacity-0 scale-95 translate-x-4"
      )}
      style={{ opacity: isFadingOut ? undefined : baseOpacity }}
    >
      <Checkbox
        checked={isFadingOut}
        onCheckedChange={handleComplete}
        disabled={isFadingOut}
        className={cn(
          "size-5 rounded-md border-2 transition-colors",
          "border-primary/50 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
        )}
        aria-label={`${task.text} 완료하기`}
      />
      
      {isEditing ? (
        <Input
          ref={inputRef}
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSaveEdit}
          onKeyDown={handleKeyDown}
          className="flex-1 h-8 text-base bg-background/80 border-primary/40 focus-visible:ring-primary/30"
          maxLength={200}
          aria-label="할 일 수정"
        />
      ) : (
        <button
          type="button"
          onClick={handleStartEdit}
          className={cn(
            "group flex flex-1 items-center gap-2 text-left text-base leading-relaxed transition-all text-foreground rounded-md px-1 -mx-1 hover:bg-background/50",
            isFadingOut && "line-through text-muted-foreground pointer-events-none"
          )}
          disabled={isFadingOut}
          aria-label={`${task.text} 수정하기`}
        >
          <span className="flex-1">{task.text}</span>
          <Pencil className="size-3.5 text-muted-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
        </button>
      )}
      
      <span
        className={cn(
          "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium",
          urgencyBadgeStyles[urgency]
        )}
      >
        {dueLabel}
      </span>
    </article>
  )
}
