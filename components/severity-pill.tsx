import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface SeverityPillProps {
  severity: "high" | "medium" | "low"
  className?: string
}

export function SeverityPill({ severity, className }: SeverityPillProps) {
  const variants = {
    high: "bg-red-500/10 text-red-500 border-red-500/20",
    medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    low: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  }

  return (
    <Badge variant="outline" className={cn("capitalize font-medium", variants[severity], className)}>
      {severity}
    </Badge>
  )
}
