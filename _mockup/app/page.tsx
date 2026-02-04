"use client"

import { useState } from "react"
import { TopBar } from "@/components/task-flow/top-bar"
import { TaskInput } from "@/components/task-flow/task-input"
import { TaskList } from "@/components/task-flow/task-list"
import { BottomBar } from "@/components/task-flow/bottom-bar"
import { AuthScreens } from "@/components/task-flow/auth-screens"
import { toast } from "@/hooks/use-toast"

export interface Task {
  id: string
  text: string
  dueDate: Date
  completed: boolean
}

export default function TaskFlowPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      text: "프로젝트 기획서 작성하기",
      dueDate: new Date(),
      completed: false,
    },
    {
      id: "2",
      text: "디자인 리뷰 미팅 준비",
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      completed: false,
    },
    {
      id: "3",
      text: "주간 보고서 제출",
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      completed: false,
    },
  ])

  const addTask = (text: string, dueDate: Date) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      dueDate,
      completed: false,
    }
    setTasks([newTask, ...tasks])
  }

  const completeTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
    toast({
      description: "할 일을 완료했어요",
    })
  }

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // Sort tasks by due date (earliest first) - completed tasks are removed
  const sortedTasks = [...tasks]
    .filter((task) => !task.completed)
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())

  if (!isAuthenticated) {
    return <AuthScreens onLoginSuccess={() => setIsAuthenticated(true)} />
  }

  return (
    <main className="min-h-screen bg-background pb-24">
      <TopBar onLogout={() => setIsAuthenticated(false)} />
      <div className="mx-auto max-w-lg px-4 pt-4">
        <TaskInput onAddTask={addTask} />
        <TaskList tasks={sortedTasks} onCompleteTask={completeTask} />
      </div>
      <BottomBar />
    </main>
  )
}
