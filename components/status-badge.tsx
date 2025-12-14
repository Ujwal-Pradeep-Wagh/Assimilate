import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: "pass" | "fail" | "pending" | "running" | "completed" | "expired" | "approved"
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variants = {
    pass: "bg-green-500/10 text-green-500 border-green-500/20",
    fail: "bg-red-500/10 text-red-500 border-red-500/20",
    pending: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    running: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    completed: "bg-green-500/10 text-green-500 border-green-500/20",
    expired: "bg-gray-500/10 text-gray-500 border-gray-500/20",
    approved: "bg-green-500/10 text-green-500 border-green-500/20",
  }

  return (
    <Badge variant="outline" className={cn("capitalize", variants[status], className)}>
      {status}
    </Badge>
  )
}
