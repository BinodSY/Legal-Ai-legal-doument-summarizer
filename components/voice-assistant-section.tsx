"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mic, MicOff, Volume2, Phone, X, Minimize2 } from "lucide-react"

interface VoiceAssistantSectionProps {
  onVoiceCallDemo: () => void
}

export default function VoiceAssistantSection({ onVoiceCallDemo }: VoiceAssistantSectionProps) {
  const [isListening, setIsListening] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [messages, setMessages] = useState<
    Array<{ id: number; speaker: "user" | "ai"; message: string; timestamp: Date }>
  >([])
  const [selectedLanguage, setSelectedLanguage] = useState("hindi")
  const [statusText, setStatusText] = useState("Click to speak")
  const [isTyping, setIsTyping] = useState(false)

  const handleMicToggle = () => {
    if (!isListening && !isProcessing) {
      setIsListening(true)
      setStatusText("Listening...")

      setTimeout(() => {
        setIsListening(false)
        setIsProcessing(true)
        setStatusText("Processing...")

        const userMessage = {
          id: Date.now(),
          speaker: "user" as const,
          message: "What are the main risks in my employment contract?",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, userMessage])

        setTimeout(() => {
          setIsProcessing(false)
          setStatusText("Ready to talk")
          setIsTyping(true)

          setTimeout(() => {
            const aiMessage = {
              id: Date.now() + 1,
              speaker: "ai" as const,
              message:
                "I understand you want help with your document. I've identified 3 main risks: the broad intellectual property clause, short termination notice period, and restrictive non-compete agreement. How can I assist you today?",
              timestamp: new Date(),
            }
            setMessages((prev) => [...prev, aiMessage])
            setIsTyping(false)
          }, 2000)
        }, 3000)
      }, 3000)
    }
  }

  const handlePlayResponse = () => {
    console.log("[v0] Playing demo AI response audio")
  }

  const handleEndCall = () => {
    setMessages([])
    setStatusText("Click to speak")
    setIsListening(false)
    setIsProcessing(false)
    setIsTyping(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Voice Assistant</h2>
            <p className="text-sm text-green-600 font-medium">Ready to talk</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Minimize2 className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700">Select Language</label>
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger className="w-full max-w-xs bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
                <SelectValue placeholder="Choose language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hindi" className="font-medium">
                  Hindi ✅
                </SelectItem>
                <SelectItem value="odia" disabled className="opacity-50">
                  <div className="flex items-center justify-between w-full">
                    <span>Odia</span>
                    <Badge variant="secondary" className="ml-2 text-xs bg-gray-100">
                      Coming Soon
                    </Badge>
                  </div>
                </SelectItem>
                <SelectItem value="telugu" disabled className="opacity-50">
                  <div className="flex items-center justify-between w-full">
                    <span>Telugu</span>
                    <Badge variant="secondary" className="ml-2 text-xs bg-gray-100">
                      Coming Soon
                    </Badge>
                  </div>
                </SelectItem>
                <SelectItem value="tamil" disabled className="opacity-50">
                  <div className="flex items-center justify-between w-full">
                    <span>Tamil</span>
                    <Badge variant="secondary" className="ml-2 text-xs bg-gray-100">
                      Coming Soon
                    </Badge>
                  </div>
                </SelectItem>
                <SelectItem value="marathi" disabled className="opacity-50">
                  <div className="flex items-center justify-between w-full">
                    <span>Marathi</span>
                    <Badge variant="secondary" className="ml-2 text-xs bg-gray-100">
                      Coming Soon
                    </Badge>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-8 text-center">
          <div className="space-y-6">
            <div className="relative flex justify-center">
              <div className="relative">
                {isListening && (
                  <>
                    <div className="absolute inset-0 w-20 h-20 bg-purple-400 rounded-full animate-ping opacity-30"></div>
                    <div
                      className="absolute inset-0 w-20 h-20 bg-purple-400 rounded-full animate-ping opacity-20"
                      style={{ animationDelay: "0.5s" }}
                    ></div>
                  </>
                )}

                {isProcessing && (
                  <div className="absolute -inset-4 flex items-center justify-center">
                    <div className="w-28 h-28 border-4 border-purple-300 rounded-full animate-spin opacity-50"></div>
                  </div>
                )}

                <Button
                  onClick={handleMicToggle}
                  disabled={isProcessing}
                  className={`w-20 h-20 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl ${
                    isListening
                      ? "bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 animate-pulse"
                      : isProcessing
                        ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                        : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                  } text-white`}
                >
                  {isListening ? (
                    <MicOff className="w-8 h-8" />
                  ) : isProcessing ? (
                    <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Mic className="w-8 h-8" />
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <p
                className={`font-medium transition-colors duration-300 ${
                  isListening ? "text-red-600" : isProcessing ? "text-yellow-600" : "text-gray-600"
                }`}
              >
                {statusText}
              </p>
              {isProcessing && (
                <p className="text-sm text-gray-500 animate-pulse">Hang tight, processing your request...</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {messages.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Conversation</h3>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.speaker === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-sm ${
                      message.speaker === "user"
                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <p className="text-sm">{message.message}</p>
                    <p className={`text-xs mt-1 ${message.speaker === "user" ? "text-purple-100" : "text-gray-500"}`}>
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl shadow-sm">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {messages.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-3 justify-center">
              <Button
                onClick={handlePlayResponse}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
              >
                <Volume2 className="w-4 h-4 mr-2" />
                Play Response
              </Button>
              <Button
                onClick={onVoiceCallDemo}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
              >
                <Phone className="w-4 h-4 mr-2" />
                Start Voice Call
              </Button>
              <Button
                onClick={handleEndCall}
                variant="outline"
                className="border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
              >
                End / Cancel Call
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
