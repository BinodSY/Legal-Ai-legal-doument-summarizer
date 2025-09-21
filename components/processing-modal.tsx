"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { BarChart3, Globe, MessageCircle, Phone, CheckCircle2 } from "lucide-react"

interface ProcessingModalProps {
  isOpen: boolean
  selectedTools: string[]
  onComplete: () => void
}

interface ProcessingStep {
  id: string
  name: string
  icon: React.ReactNode
  message: string
  duration: number
  completed: boolean
}

export default function ProcessingModal({ isOpen, selectedTools, onComplete }: ProcessingModalProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [steps, setSteps] = useState<ProcessingStep[]>([])

  const toolConfigs = {
    analysis: {
      name: "Analysis",
      icon: <BarChart3 className="w-6 h-6" />,
      message: "📊 Running document analysis...",
      duration: 3000,
    },
    translate: {
      name: "Translate",
      icon: <Globe className="w-6 h-6" />,
      message: "🌍 Translating your document...",
      duration: 2500,
    },
    chat: {
      name: "Chat Query",
      icon: <MessageCircle className="w-6 h-6" />,
      message: "🤖 Hang tight… your assistant is connecting.",
      duration: 5000,
    },
    call: {
      name: "Call Agent",
      icon: <Phone className="w-6 h-6" />,
      message: "📞 Preparing your voice agent...",
      duration: 5000,
    },
  }

  useEffect(() => {
    if (isOpen && selectedTools.length > 0) {
      const newSteps = selectedTools.map((toolId) => ({
        id: toolId,
        ...toolConfigs[toolId as keyof typeof toolConfigs],
        completed: false,
      }))
      setSteps(newSteps)
      setCurrentStep(0)

      // Start processing
      processSteps(newSteps)
    }
  }, [isOpen, selectedTools])

  const processSteps = async (stepsToProcess: ProcessingStep[]) => {
    for (let i = 0; i < stepsToProcess.length; i++) {
      setCurrentStep(i)

      // Wait for step duration
      await new Promise((resolve) => setTimeout(resolve, stepsToProcess[i].duration))

      // Mark step as completed
      setSteps((prev) => prev.map((step, index) => (index === i ? { ...step, completed: true } : step)))

      // Small delay before next step
      await new Promise((resolve) => setTimeout(resolve, 500))
    }

    // All steps completed
    setTimeout(() => {
      onComplete()
    }, 1000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white shadow-2xl">
        <CardContent className="p-8">
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Processing Your Document</h2>
              <p className="text-gray-600">Please wait while we process your selected tools</p>
            </div>

            {/* Progress Steps */}
            <div className="space-y-4">
              {steps.map((step, index) => {
                const isActive = index === currentStep
                const isCompleted = step.completed
                const isPending = index > currentStep

                return (
                  <div
                    key={step.id}
                    className={`flex items-center space-x-4 p-4 rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-200"
                        : isCompleted
                          ? "bg-green-50 border-2 border-green-200"
                          : "bg-gray-50 border-2 border-gray-200"
                    }`}
                  >
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
                          : isCompleted
                            ? "bg-green-500 text-white"
                            : "bg-gray-300 text-gray-500"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : isActive ? (
                        <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                      ) : (
                        step.icon
                      )}
                    </div>

                    <div className="flex-1 text-left">
                      <h3 className={`font-medium ${isActive || isCompleted ? "text-gray-900" : "text-gray-500"}`}>
                        {step.name}
                      </h3>
                      <p
                        className={`text-sm ${
                          isActive ? "text-purple-600" : isCompleted ? "text-green-600" : "text-gray-400"
                        }`}
                      >
                        {isCompleted ? "✅ Completed successfully" : isActive ? step.message : "⏳ Waiting..."}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Overall Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Overall Progress</span>
                <span>{Math.round((steps.filter((s) => s.completed).length / steps.length) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 h-2 rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${(steps.filter((s) => s.completed).length / steps.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
