"use client"

import { RefreshCw } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip"

const quotes = [
  "완벽하지 않아도 괜찮아",
  "한 걸음씩 나아가면 돼",
  "오늘 하루도 수고했어",
  "작은 성취도 큰 의미가 있어",
  "너는 충분히 잘하고 있어",
]

export function BottomBar() {
  // Get a consistent quote based on the current day
  const todayIndex = new Date().getDate() % quotes.length
  const todayQuote = quotes[todayIndex]

  return (
    <TooltipProvider>
      <footer className="fixed inset-x-0 bottom-0 z-50 border-t border-border/50 bg-card/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-lg items-center justify-between px-4">
          <span className="text-xs font-medium text-muted-foreground">
            오늘의 한마디
          </span>
          
          <p className="flex-1 text-center text-sm font-medium text-foreground">
            {`"${todayQuote}"`}
          </p>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                disabled
                className="flex size-8 items-center justify-center rounded-full text-muted-foreground/40 transition-colors"
                aria-label="새로고침 (비활성화됨)"
              >
                <RefreshCw className="size-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p>내일 바뀌어요</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </footer>
    </TooltipProvider>
  )
}
