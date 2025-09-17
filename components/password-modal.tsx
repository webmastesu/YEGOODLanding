"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lock, Eye, EyeOff, User } from "lucide-react"

interface PasswordModalProps {
  onSuccess: (accessLevel: "admin" | "student_games" | "student_private") => void
  onCancel: () => void
}

function PasswordModal({ onSuccess, onCancel }: PasswordModalProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Admin access
    if (username === "admin" && password === "123456") {
      onSuccess("admin")
    }
    // Student access - Grammar Games
    else if (username === "teststudent" && password === "123456") {
      onSuccess("student_games")
    }
    // Private access - App Store Data (hidden)
    else if (username === "teststudent" && password === "1234567") {
      onSuccess("student_private")
    } else {
      setError("Incorrect username or password. Please try again.")
      setPassword("")
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-sm bg-card border-border">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
            <Lock className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-xl text-foreground">Student Access</CardTitle>
          <p className="text-sm text-muted-foreground">Enter credentials to access My Student section</p>
          <div className="text-xs text-muted-foreground mt-2 p-2 bg-muted/50 rounded">
            <p>
              <strong>Test Account:</strong>
            </p>
            <p>Username: teststudent</p>
            <p>Password: 123456</p>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value)
                  setError("")
                }}
                className="pl-10"
                autoFocus
              />
            </div>

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError("")
                }}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <div className="flex space-x-2">
              <Button type="button" variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Access
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default PasswordModal
