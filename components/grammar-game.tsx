"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, RotateCcw } from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
  correct: number
}

function GrammarGame() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameFinished, setGameFinished] = useState(false)

  const questions: Question[] = [
    {
      id: 1,
      question: "Choose the correct form: 'I _____ to school every day.'",
      options: ["go", "goes", "going", "went"],
      correct: 0,
    },
    {
      id: 2,
      question: "Which is correct: 'She _____ a book yesterday.'",
      options: ["read", "reads", "reading", "will read"],
      correct: 0,
    },
    {
      id: 3,
      question: "Complete: 'They _____ playing football now.'",
      options: ["is", "am", "are", "was"],
      correct: 2,
    },
    {
      id: 4,
      question: "Choose: 'I have _____ finished my homework.'",
      options: ["yet", "already", "still", "never"],
      correct: 1,
    },
    {
      id: 5,
      question: "Which is correct: 'If I _____ rich, I would travel.'",
      options: ["am", "was", "were", "will be"],
      correct: 2,
    },
  ]

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
    setShowResult(true)

    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1)
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      } else {
        setGameFinished(true)
      }
    }, 1500)
  }

  const resetGame = () => {
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setGameFinished(false)
  }

  if (gameFinished) {
    return (
      <div className="p-4 space-y-6">
        <Card className="bg-card border-border">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-primary">Game Complete!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="text-4xl font-bold text-foreground">
              {score}/{questions.length}
            </div>
            <p className="text-muted-foreground">
              {score === questions.length
                ? "Perfect! You're a grammar master!"
                : score >= questions.length * 0.7
                  ? "Great job! Keep practicing!"
                  : "Good effort! Try again to improve!"}
            </p>
            <Button onClick={resetGame} className="w-full">
              <RotateCcw className="w-4 h-4 mr-2" />
              Play Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-foreground">Grammar Game</h2>
        <div className="text-sm text-muted-foreground">
          Question {currentQuestion + 1} of {questions.length}
        </div>
      </div>

      <div className="w-full bg-border rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
        />
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">{questions[currentQuestion].question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {questions[currentQuestion].options.map((option, index) => (
            <Button
              key={index}
              variant={
                showResult
                  ? index === questions[currentQuestion].correct
                    ? "default"
                    : selectedAnswer === index
                      ? "destructive"
                      : "outline"
                  : "outline"
              }
              className="w-full justify-start text-left h-auto p-4"
              onClick={() => !showResult && handleAnswerSelect(index)}
              disabled={showResult}
            >
              <div className="flex items-center space-x-3">
                {showResult && (
                  <>
                    {index === questions[currentQuestion].correct && <CheckCircle className="w-5 h-5 text-green-500" />}
                    {selectedAnswer === index && index !== questions[currentQuestion].correct && (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                  </>
                )}
                <span>{option}</span>
              </div>
            </Button>
          ))}
        </CardContent>
      </Card>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Score:{" "}
          <span className="font-semibold text-foreground">
            {score}/{questions.length}
          </span>
        </p>
      </div>
    </div>
  )
}

export default GrammarGame
