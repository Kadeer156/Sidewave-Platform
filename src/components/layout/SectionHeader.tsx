"use client"

import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  description?: string
  action?: {
    label: string
    href: string
  }
  children: React.ReactNode
  className?: string
}

export function SectionHeader({ title, description, action, children, className }: SectionHeaderProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight">{title}</h2>
          {description && <p className="text-sm text-muted-foreground mt-0.5">{description}</p>}
        </div>
        {action && (
          <Link
            to={action.href}
            className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {action.label}
            <ChevronRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      {children}
    </div>
  )
}