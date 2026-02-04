"use client"

import { LogOut } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface TopBarProps {
  onLogout?: () => void
}

export function TopBar({ onLogout }: TopBarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-card/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-4">
        <h1 className="text-xl font-bold text-foreground">
          <span className="text-primary">Task</span>Flow
        </h1>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="rounded-full ring-2 ring-primary/20 ring-offset-2 ring-offset-background transition-all hover:ring-primary/40 focus:outline-none focus:ring-primary/50"
            >
              <Avatar className="size-9">
                <AvatarImage src="https://api.dicebear.com/7.x/lorelei/svg?seed=taskflow" alt="프로필" />
                <AvatarFallback className="bg-primary/20 text-primary text-sm font-medium">
                  TF
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-36">
            <DropdownMenuItem 
              className="cursor-pointer gap-2 text-muted-foreground hover:text-foreground"
              onClick={onLogout}
            >
              <LogOut className="size-4" />
              <span>로그아웃</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
