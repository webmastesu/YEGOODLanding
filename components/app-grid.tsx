"use client"

import { Card } from "@/components/ui/card"
import Image from "next/image"

interface App {
  id: string
  title: string
  image: string
  link: string
}

interface AppGridProps {
  apps: App[]
  onAppClick: (app: App) => void
}

export function AppGrid({ apps, onAppClick }: AppGridProps) {
  return (
    <div className="grid grid-cols-3 gap-4 pb-20">
      {apps.map((app) => (
        <Card
          key={app.id}
          className="bg-card border-border p-4 cursor-pointer hover:bg-secondary/50 transition-colors duration-200 flex flex-col items-center space-y-2"
          onClick={() => onAppClick(app)}
        >
          <div className="w-12 h-12 rounded-xl overflow-hidden bg-muted flex items-center justify-center">
            <Image
              src={app.image || "/placeholder.svg"}
              alt={app.title}
              width={48}
              height={48}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <span className="text-xs text-center text-foreground font-medium leading-tight">{app.title}</span>
        </Card>
      ))}
    </div>
  )
}
