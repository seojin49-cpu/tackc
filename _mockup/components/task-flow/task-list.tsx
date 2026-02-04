"use client"

import type { Task } from "@/app/page"
import { TaskCard } from "./task-card"

interface TaskListProps {
  tasks: Task[]
  onCompleteTask: (id: string) => void
  onEditTask: (id: string, newText: string) => void
}

export function TaskList({ tasks, onCompleteTask, onEditTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 rounded-full bg-secondary/50 p-4">
          <span className="text-4xl">✨</span>
        </div>
        <p className="text-lg font-medium text-foreground">할 일이 없어요!</p>
        <p className="mt-1 text-sm text-muted-foreground">
          새로운 할 일을 추가해보세요
        </p>
      </div>
    )
  }

  return (
    <section aria-label="할 일 목록">
      <h2 className="sr-only">할 일 목록</h2>
      <ul className="space-y-3">
        {tasks.map((task, index) => (
          <li key={task.id}>
            <TaskCard
              task={task}
              index={index}
              totalTasks={tasks.length}
              onComplete={() => onCompleteTask(task.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
