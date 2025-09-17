"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, CheckCircle } from "lucide-react"

interface HumanVerificationProps {
  onVerificationSuccess: () => void
  onCancel: () => void
}

export default function HumanVerification({ onVerificationSuccess, onCancel }: HumanVerificationProps) {
  const [isVerifying, setIsVerifying] = useState(false)

  const handleVerify = async () => {
    setIsVerifying(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    onVerificationSuccess()
    setIsVerifying(false)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-xl">Human Verification</CardTitle>
          <CardDescription>Click verify to continue to download</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center p-4 bg-card rounded-lg">
            <p className="font-medium text-card-foreground mb-2">ဒေါင်းလုပ်ရန် အတည်ပြုပါ</p>
            <p className="text-sm text-muted-foreground">Click verify to download the app</p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={onCancel} disabled={isVerifying} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleVerify} disabled={isVerifying} className="flex-1">
              {isVerifying ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Verifying...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Verify
                </div>
              )}
            </Button>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            This verification helps us ensure you're a real person
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
