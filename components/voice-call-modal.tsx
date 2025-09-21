"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PhoneOff, Mic, MicOff, Volume2, X } from "lucide-react"

interface VoiceCallModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function VoiceCallModal({ isOpen, onClose }: VoiceCallModalProps) {
  const [callStatus, setCallStatus] = useState<"connecting" | "connected" | "ended">("connecting")
  const [isMuted, setIsMuted] = useState(false)
  const [callDuration, setCallDuration] = useState(0)

  useEffect(() => {
    if (isOpen) {
      setCallStatus("connecting")
      setCallDuration(0)

      // Simulate connection after 2 seconds
      const connectTimer = setTimeout(() => {
        setCallStatus("connected")
      }, 2000)

      return () => clearTimeout(connectTimer)
    }
  }, [isOpen])

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (callStatus === "connected") {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1)
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [callStatus])

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleEndCall = () => {
    setCallStatus("ended")
    setTimeout(() => {
      onClose()
    }, 1500)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-0">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">LegalAI Voice Assistant</h3>
                <p className="text-sm opacity-90">
                  {callStatus === "connecting" && "Connecting..."}
                  {callStatus === "connected" && `Connected • ${formatDuration(callDuration)}`}
                  {callStatus === "ended" && "Call Ended"}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-white hover:bg-white hover:bg-opacity-20 p-2"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Call Interface */}
          <div className="p-8 text-center space-y-6">
            {/* Avatar */}
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto flex items-center justify-center">
              <div className="text-white text-2xl font-bold">AI</div>
            </div>

            {/* Status */}
            <div className="space-y-2">
              {callStatus === "connecting" && (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="text-gray-600">Establishing secure connection...</span>
                </div>
              )}

              {callStatus === "connected" && (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center justify-center space-x-2 text-green-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="font-medium">Voice Call Active</span>
                    </div>
                    <p className="text-sm text-green-600 mt-1">Ask me anything about your legal documents</p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-700">
                      <strong>Demo Feature:</strong> This is a prototype demonstration. Full voice calling will be
                      available in the next release.
                    </p>
                  </div>
                </div>
              )}

              {callStatus === "ended" && (
                <div className="text-gray-600">
                  <p>Thank you for trying our voice demo!</p>
                  <p className="text-sm mt-1">Call duration: {formatDuration(callDuration)}</p>
                </div>
              )}
            </div>

            {/* Call Controls */}
            <div className="flex justify-center space-x-4">
              {callStatus === "connected" && (
                <>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setIsMuted(!isMuted)}
                    className={`rounded-full w-14 h-14 ${isMuted ? "bg-red-50 border-red-200" : "bg-transparent"}`}
                  >
                    {isMuted ? <MicOff className="w-6 h-6 text-red-600" /> : <Mic className="w-6 h-6 text-gray-600" />}
                  </Button>

                  <Button variant="outline" size="lg" className="rounded-full w-14 h-14 bg-transparent">
                    <Volume2 className="w-6 h-6 text-gray-600" />
                  </Button>
                </>
              )}

              <Button
                onClick={handleEndCall}
                className={`rounded-full w-14 h-14 ${
                  callStatus === "ended" ? "bg-gray-500 hover:bg-gray-600" : "bg-red-500 hover:bg-red-600"
                } text-white`}
                disabled={callStatus === "ended"}
              >
                <PhoneOff className="w-6 h-6" />
              </Button>
            </div>

            {/* Demo Message */}
            {callStatus === "connecting" && (
              <div className="text-xs text-gray-500 bg-gray-50 rounded-lg p-3">
                <p>
                  <strong>Coming Soon:</strong> Full voice integration with real-time legal document analysis
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
