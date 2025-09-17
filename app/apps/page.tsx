"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { AppGrid } from "@/components/app-grid"
import { BottomNavigation } from "@/components/bottom-navigation" // Fixed import to use named export
import GrammarGame from "@/components/grammar-game"
import GrammarGamesCollection from "@/components/grammar-games-collection"
import PasswordModal from "@/components/password-modal"

// Mock data - replace with actual API call
const mockApps = [
  {
    id: 1,
    title: "ChatAI",
    image: "/green-ai-chat-app-icon.jpg",
    link: "https://chatai.example.com",
  },
  {
    id: 2,
    title: "Messenger",
    image: "/blue-facebook-messenger-icon.jpg",
    link: "https://messenger.com",
  },
  {
    id: 3,
    title: "Azar",
    image: "/green-smiley-video-chat-icon.jpg",
    link: "https://azar.example.com",
  },
  {
    id: 4,
    title: "Hill Climb Racing",
    image: "/orange-car-racing-game-icon.jpg",
    link: "https://hillclimbracing.example.com",
  },
  {
    id: 5,
    title: "Alto's Adventure",
    image: "/blue-snowboard-game-icon.jpg",
    link: "https://altosadventure.example.com",
  },
  {
    id: 6,
    title: "Tomb of the Mask",
    image: "/purple-tomb-mask-game-icon.jpg",
    link: "https://tombofthemask.example.com",
  },
  {
    id: 7,
    title: "Shadow of Death",
    image: "/dark-warrior-game-icon.jpg",
    link: "https://shadowofdeath.example.com",
  },
  {
    id: 8,
    title: "Banana Kong",
    image: "/orange-monkey-game-icon.jpg",
    link: "https://bananakong.example.com",
  },
  {
    id: 9,
    title: "Tomorrow War",
    image: "/futuristic-war-game-icon.jpg",
    link: "https://tomorrowwar.example.com",
  },
]

export default function AppsPage() {
  const [activeTab, setActiveTab] = useState("home")
  const [searchQuery, setSearchQuery] = useState("")
  const [apps, setApps] = useState(mockApps)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [userType, setUserType] = useState<"admin" | "student_games" | "student_private" | null>(null)

  const filteredApps = apps.filter((app) => app.title.toLowerCase().includes(searchQuery.toLowerCase()))

  const handlePasswordSuccess = (type: "admin" | "student_games" | "student_private") => {
    setUserType(type)
    setShowPasswordModal(false)
  }

  const handleTabChange = (tab: string) => {
    if (tab === "student") {
      setShowPasswordModal(true)
    } else {
      setActiveTab(tab)
      setUserType(null)
    }
  }

  const renderContent = () => {
    if (activeTab === "home") {
      return <GrammarGame />
    }

    if (activeTab === "student") {
      if (userType === "student_games") {
        return <GrammarGamesCollection />
      } else if (userType === "student_private" || userType === "admin") {
        return (
          <div className="flex-1 overflow-hidden">
            <div className="p-4">
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search apps..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-card border-border text-card-foreground placeholder:text-muted-foreground"
                />
              </div>

              <h2 className="text-xl font-semibold text-foreground mb-4">Latest Apps</h2>

              <AppGrid apps={filteredApps} />
            </div>
          </div>
        )
      }
    }

    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">Select a tab to get started</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {renderContent()}

      <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />

      {showPasswordModal && (
        <PasswordModal onSuccess={handlePasswordSuccess} onCancel={() => setShowPasswordModal(false)} />
      )}
    </div>
  )
}
