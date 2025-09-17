"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, Star, Users, Trophy } from "lucide-react"
import Link from "next/link"
import HumanVerification from "@/components/human-verification"
import Image from "next/image"

export default function LandingPage() {
  const [showVerification, setShowVerification] = useState(false)

  const handleDownloadClick = () => {
    setShowVerification(true)
  }

  const handleVerificationSuccess = () => {
    setShowVerification(false)
    // Redirect to Play Store
    window.open("https://play.google.com/store/apps/details?id=com.yourenglish.isgood", "_blank")
  }

  const handleVerificationCancel = () => {
    setShowVerification(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden">
              <Image
                src="/app-icon.webp"
                alt="Your English Is Good"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold text-xl text-primary">Your English Is Good</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-foreground hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/privacy-policy" className="text-foreground hover:text-primary transition-colors">
              Privacy
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="mb-8">
            <div className="w-24 h-24 rounded-2xl overflow-hidden mx-auto mb-6 bg-black">
              <Image
                src="/app-icon.webp"
                alt="Your English Is Good"
                width={96}
                height={96}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Master English with
              <span className="text-primary"> Fun Games</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
              Learn English grammar, vocabulary, and pronunciation through interactive games designed for Myanmar
              learners. Start your journey to fluent English today!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90"
              onClick={handleDownloadClick}
            >
              <Download className="w-5 h-5 mr-2" />
              Download From Play Store
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50K+</div>
              <div className="text-sm text-muted-foreground">Downloads</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">4.8</div>
              <div className="text-sm text-muted-foreground">Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">100+</div>
              <div className="text-sm text-muted-foreground">Lessons</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Your English Is Good?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our app combines proven learning methods with engaging gameplay to make English learning enjoyable and
              effective.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Grammar Games</h3>
                <p className="text-muted-foreground">
                  Master English grammar through interactive games covering verb tenses, articles, prepositions, and
                  more.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Myanmar Focused</h3>
                <p className="text-muted-foreground">
                  Specially designed for Myanmar learners with cultural context and familiar examples.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Progress Tracking</h3>
                <p className="text-muted-foreground">
                  Track your learning progress with detailed statistics and achievement badges.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Start Your English Journey Today</h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Join thousands of Myanmar learners who have improved their English skills with our interactive approach.
            From basic grammar to advanced conversation, we've got you covered.
          </p>
          <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90" onClick={handleDownloadClick}>
            <Download className="w-5 h-5 mr-2" />
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
                <div className="w-6 h-6 rounded overflow-hidden">
                  <Image
                    src="/app-icon.webp"
                    alt="Your English Is Good"
                    width={24}
                    height={24}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-bold text-primary">Your English Is Good</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Making English learning fun and accessible for everyone in Myanmar.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Links</h4>
              <div className="space-y-2 text-sm">
                <Link
                  href="/privacy-policy"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link href="/apps" className="block text-muted-foreground hover:text-primary transition-colors">
                  Web Version
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Yangon, Myanmar</p>
                <p>webmaster.tsuyoshi@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Your English Is Good. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Human Verification Modal */}
      {showVerification && (
        <HumanVerification onVerificationSuccess={handleVerificationSuccess} onCancel={handleVerificationCancel} />
      )}
    </div>
  )
}
