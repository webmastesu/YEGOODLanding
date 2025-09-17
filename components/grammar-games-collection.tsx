"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Play, Trophy, Clock, Star, ArrowLeft, CheckCircle, XCircle } from "lucide-react"

interface Game {
  id: string
  title: string
  description: string
  difficulty: "Easy" | "Medium" | "Hard"
  duration: string
  questions: number
  icon: string
}

interface Question {
  id: number
  question: string
  options: string[]
  correct: number
  explanation?: string
}

const GrammarGamesCollection = () => {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameCompleted, setGameCompleted] = useState(false)

  const games: Game[] = [
    {
      id: "1",
      title: "Verb Tenses Master",
      description: "Test your knowledge of past, present, and future tenses",
      difficulty: "Easy",
      duration: "5 min",
      questions: 10,
      icon: "⏰",
    },
    {
      id: "2",
      title: "Article Adventure",
      description: "Master the use of 'a', 'an', and 'the' in sentences",
      difficulty: "Medium",
      duration: "7 min",
      questions: 12,
      icon: "📝",
    },
    {
      id: "3",
      title: "Preposition Pro",
      description: "Navigate through tricky prepositions and their usage",
      difficulty: "Hard",
      duration: "10 min",
      questions: 15,
      icon: "🎯",
    },
    {
      id: "4",
      title: "Sentence Structure",
      description: "Build perfect sentences with proper grammar rules",
      difficulty: "Medium",
      duration: "8 min",
      questions: 10,
      icon: "🏗️",
    },
    {
      id: "5",
      title: "Punctuation Puzzle",
      description: "Master commas, periods, and other punctuation marks",
      difficulty: "Easy",
      duration: "6 min",
      questions: 8,
      icon: "❓",
    },
  ]

  const gameQuestions: { [key: string]: Question[] } = {
    "1": [
      // Verb Tenses Master
      { id: 1, question: "I _____ to the store yesterday.", options: ["go", "went", "going", "will go"], correct: 1 },
      {
        id: 2,
        question: "She _____ her homework right now.",
        options: ["does", "did", "is doing", "will do"],
        correct: 2,
      },
      {
        id: 3,
        question: "They _____ to Paris next month.",
        options: ["travel", "traveled", "are traveling", "will travel"],
        correct: 3,
      },
      {
        id: 4,
        question: "He _____ English for five years.",
        options: ["studies", "studied", "has studied", "will study"],
        correct: 2,
      },
      {
        id: 5,
        question: "We _____ dinner when you called.",
        options: ["eat", "ate", "were eating", "will eat"],
        correct: 2,
      },
    ],
    "2": [
      // Article Adventure
      { id: 1, question: "I saw _____ elephant at the zoo.", options: ["a", "an", "the", "no article"], correct: 1 },
      { id: 2, question: "_____ sun rises in the east.", options: ["A", "An", "The", "No article"], correct: 2 },
      { id: 3, question: "She is _____ honest person.", options: ["a", "an", "the", "no article"], correct: 1 },
      {
        id: 4,
        question: "I need _____ advice about my career.",
        options: ["a", "an", "the", "no article"],
        correct: 3,
      },
      {
        id: 5,
        question: "_____ book you lent me was interesting.",
        options: ["A", "An", "The", "No article"],
        correct: 2,
      },
    ],
    "3": [
      // Preposition Pro
      {
        id: 1,
        question: "The cat is hiding _____ the table.",
        options: ["under", "above", "between", "through"],
        correct: 0,
      },
      { id: 2, question: "We arrived _____ the airport at 6 PM.", options: ["in", "at", "on", "by"], correct: 1 },
      { id: 3, question: "She walked _____ the park.", options: ["across", "through", "over", "under"], correct: 1 },
      { id: 4, question: "The meeting is _____ Monday.", options: ["in", "at", "on", "by"], correct: 2 },
      { id: 5, question: "He jumped _____ the fence.", options: ["above", "over", "through", "under"], correct: 1 },
    ],
    "4": [
      // Sentence Structure
      {
        id: 1,
        question: "Which sentence is correctly structured?",
        options: [
          "Beautiful the flowers are.",
          "The flowers are beautiful.",
          "Are beautiful the flowers.",
          "Flowers the beautiful are.",
        ],
        correct: 1,
      },
      {
        id: 2,
        question: "Choose the correct sentence:",
        options: [
          "Yesterday I went to store.",
          "I went yesterday to the store.",
          "I went to the store yesterday.",
          "To the store I went yesterday.",
        ],
        correct: 2,
      },
      {
        id: 3,
        question: "Which is the correct question form?",
        options: ["You are going where?", "Where you are going?", "Where are you going?", "Going where are you?"],
        correct: 2,
      },
      {
        id: 4,
        question: "Select the proper sentence:",
        options: ["Quickly he ran home.", "He ran quickly home.", "He quickly ran home.", "Home he ran quickly."],
        correct: 2,
      },
      {
        id: 5,
        question: "Which sentence follows correct word order?",
        options: ["Always she is late.", "She always is late.", "She is always late.", "Late she is always."],
        correct: 2,
      },
    ],
    "5": [
      // Punctuation Puzzle
      {
        id: 1,
        question: "Which sentence is punctuated correctly?",
        options: ["Hello, how are you", "Hello how are you?", "Hello, how are you?", "Hello; how are you?"],
        correct: 2,
      },
      {
        id: 2,
        question: "Choose the correct punctuation:",
        options: ["Its a beautiful day.", "It's a beautiful day.", "Its' a beautiful day.", "It's a beautiful day,"],
        correct: 1,
      },
      {
        id: 3,
        question: "Which is punctuated properly?",
        options: [
          "I like apples oranges and bananas.",
          "I like apples, oranges, and bananas.",
          "I like apples oranges, and bananas.",
          "I like, apples oranges and bananas.",
        ],
        correct: 1,
      },
      {
        id: 4,
        question: "Select the correct sentence:",
        options: [
          "She said I'm coming.",
          "She said, I'm coming.",
          'She said, "I\'m coming."',
          'She said "I\'m coming".',
        ],
        correct: 2,
      },
      {
        id: 5,
        question: "Which uses correct punctuation?",
        options: ["Don't go there.", "Dont go there.", "Don't go there", "Dont' go there."],
        correct: 0,
      },
    ],
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "Hard":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const handlePlayGame = (game: Game) => {
    setSelectedGame(game)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setGameCompleted(false)
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return

    const questions = gameQuestions[selectedGame!.id] || []
    const currentQ = questions[currentQuestion]

    if (selectedAnswer === currentQ.correct) {
      setScore(score + 1)
    }

    setShowResult(true)

    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      } else {
        setGameCompleted(true)
      }
    }, 1500)
  }

  const handleRestartGame = () => {
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setGameCompleted(false)
  }

  const handleBackToGames = () => {
    setSelectedGame(null)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setGameCompleted(false)
  }

  if (selectedGame) {
    const questions = gameQuestions[selectedGame.id] || []
    const currentQ = questions[currentQuestion]

    if (gameCompleted) {
      return (
        <div className="p-4 space-y-6">
          <div className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <Trophy className="w-10 h-10 text-yellow-500" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Game Complete!</h1>
            <div className="space-y-2">
              <p className="text-lg text-foreground">
                Your Score: {score}/{questions.length}
              </p>
              <p className="text-muted-foreground">
                {score === questions.length
                  ? "Perfect! Excellent work!"
                  : score >= questions.length * 0.8
                    ? "Great job! Well done!"
                    : score >= questions.length * 0.6
                      ? "Good effort! Keep practicing!"
                      : "Keep studying and try again!"}
              </p>
            </div>
            <div className="flex gap-3">
              <Button onClick={handleRestartGame} variant="outline">
                Play Again
              </Button>
              <Button onClick={handleBackToGames}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Games
              </Button>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="p-4 space-y-6">
        <div className="flex items-center justify-between">
          <Button onClick={handleBackToGames} variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="text-sm text-muted-foreground">
            {currentQuestion + 1}/{questions.length}
          </div>
        </div>

        <div className="text-center space-y-2">
          <h1 className="text-xl font-bold text-foreground">{selectedGame.title}</h1>
          <p className="text-sm text-muted-foreground">
            Score: {score}/{questions.length}
          </p>
        </div>

        {currentQ && (
          <Card className="bg-card border-border">
            <CardContent className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">{currentQ.question}</h2>

              <div className="space-y-3">
                {currentQ.options.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    variant={selectedAnswer === index ? "default" : "outline"}
                    className={`w-full text-left justify-start h-auto p-4 ${
                      showResult
                        ? index === currentQ.correct
                          ? "bg-green-500/20 border-green-500 text-green-400"
                          : selectedAnswer === index && index !== currentQ.correct
                            ? "bg-red-500/20 border-red-500 text-red-400"
                            : ""
                        : ""
                    }`}
                    disabled={showResult}
                  >
                    <span className="mr-3 font-semibold">{String.fromCharCode(65 + index)}.</span>
                    {option}
                    {showResult && index === currentQ.correct && <CheckCircle className="w-4 h-4 ml-auto" />}
                    {showResult && selectedAnswer === index && index !== currentQ.correct && (
                      <XCircle className="w-4 h-4 ml-auto" />
                    )}
                  </Button>
                ))}
              </div>

              {!showResult && (
                <Button onClick={handleSubmitAnswer} className="w-full" disabled={selectedAnswer === null}>
                  Submit Answer
                </Button>
              )}

              {showResult && (
                <div className="text-center text-sm text-muted-foreground">
                  {selectedAnswer === currentQ.correct ? "Correct! ✅" : "Incorrect! ❌"}
                  {currentQuestion + 1 < questions.length ? " Moving to next question..." : " Game complete!"}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <BookOpen className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">Grammar Games</h1>
        <p className="text-muted-foreground">Improve your English grammar skills with fun interactive games</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-card/50 border-border">
          <CardContent className="p-3 text-center">
            <Trophy className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
            <p className="text-sm font-semibold text-foreground">5</p>
            <p className="text-xs text-muted-foreground">Games</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-3 text-center">
            <Clock className="w-5 h-5 text-blue-500 mx-auto mb-1" />
            <p className="text-sm font-semibold text-foreground">36</p>
            <p className="text-xs text-muted-foreground">Minutes</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-3 text-center">
            <Star className="w-5 h-5 text-purple-500 mx-auto mb-1" />
            <p className="text-sm font-semibold text-foreground">55</p>
            <p className="text-xs text-muted-foreground">Questions</p>
          </CardContent>
        </Card>
      </div>

      {/* Games Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Available Games</h2>
        <div className="grid gap-4">
          {games.map((game) => (
            <Card key={game.id} className="bg-card border-border hover:bg-card/80 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">{game.icon}</div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-foreground">{game.title}</h3>
                      <Badge className={getDifficultyColor(game.difficulty)}>{game.difficulty}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{game.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{game.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <BookOpen className="w-3 h-3" />
                        <span>{game.questions} questions</span>
                      </span>
                    </div>
                  </div>
                </div>
                <Button onClick={() => handlePlayGame(game)} className="w-full mt-3" size="sm">
                  <Play className="w-4 h-4 mr-2" />
                  Play Game
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GrammarGamesCollection
