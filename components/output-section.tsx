"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, Globe, MessageCircle, Phone, Play, Volume2, Send, X } from "lucide-react"
import { toast } from "sonner"

interface OutputSectionProps {
  selectedTools: string[]
  document: File | string | null
}

export default function OutputSection({ selectedTools, document }: OutputSectionProps) {
  const [selectedLanguage, setSelectedLanguage] = useState("hindi")
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", content: "Hi! I've analyzed your document. What would you like to know about it?" },
  ])
  const [chatInput, setChatInput] = useState("")
  const [showChatPanel, setShowChatPanel] = useState(false)
  const [showCallModal, setShowCallModal] = useState(false)

  const handlePlayAudio = () => {
    toast.success("Audio demo played!")
  }

  const handleSendMessage = () => {
    if (!chatInput.trim()) return

    setChatMessages((prev) => [
      ...prev,
      { role: "user", content: chatInput },
      { role: "assistant", content: "That's a great question! Based on your document analysis..." },
    ])
    setChatInput("")
  }

  const handleStartCall = () => {
    setShowCallModal(true)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
          <BarChart3 className="w-4 h-4 text-white" />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
          Processing Results
        </h2>
      </div>

      <div className="grid gap-8">
        {/* Analysis Result - Always shown */}
        {selectedTools.includes("analysis") && (
          <Card className="border-purple-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                <span>Document Analysis</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 1. Document Summary */}
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 border border-purple-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Document Summary</span>
                </h3>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      Document Type: <span className="font-medium text-gray-900">PDF</span>
                    </p>
                    <p className="text-sm text-gray-600">
                      Pages: <span className="font-medium text-gray-900">12</span>
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      Word Count: <span className="font-medium text-gray-900">3,247</span>
                    </p>
                    <p className="text-sm text-gray-600">
                      Upload Date: <span className="font-medium text-gray-900">{new Date().toLocaleDateString()}</span>
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  This document is a rental agreement containing standard clauses with some moderate-risk terms.
                </p>
              </div>

              {/* 2. Risk Assessment */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Risk Assessment</span>
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Clause / Section</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Risk Level</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium text-gray-900">Payment Terms</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-green-700 font-medium">Safe</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">Standard monthly payment structure</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium text-gray-900">Security Deposit</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-green-700 font-medium">Safe</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">Reasonable deposit amount within legal limits</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium text-gray-900">Termination Notice</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                            <span className="text-yellow-700 font-medium">Caution</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">30-day notice period is shorter than recommended</td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium text-gray-900">Liability Clause</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                            <span className="text-red-700 font-medium">High Risk</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">Unlimited liability exposure requires review</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 3. Key Clauses / Highlights */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Key Clauses / Highlights</span>
                </h3>
                <div className="space-y-4">
                  <Card className="border-red-200 bg-red-50">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-red-900">Unlimited Liability Clause</h4>
                        <Badge variant="destructive">High Risk</Badge>
                      </div>
                      <p className="text-sm text-red-700 mb-3">
                        "Tenant shall be liable for any and all damages..." - This clause could expose you to unlimited
                        financial risk.
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-700 border-red-300 hover:bg-red-100 bg-transparent"
                      >
                        View Full Text
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-yellow-200 bg-yellow-50">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-yellow-900">Maintenance Responsibilities</h4>
                        <Badge variant="secondary" className="bg-yellow-200 text-yellow-800">
                          Caution
                        </Badge>
                      </div>
                      <p className="text-sm text-yellow-700 mb-3">
                        Tenant responsible for all repairs - This is unusual and may include major structural issues.
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-yellow-700 border-yellow-300 hover:bg-yellow-100 bg-transparent"
                      >
                        View Full Text
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* 4. Suggested Actions / Recommendations */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Suggested Actions / Recommendations</span>
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">!</span>
                    </div>
                    <div>
                      <p className="font-medium text-blue-900">Review with a lawyer</p>
                      <p className="text-sm text-blue-700">
                        The liability clause requires professional legal review before signing.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 bg-amber-50 rounded-lg border border-amber-200">
                    <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">⚠</span>
                    </div>
                    <div>
                      <p className="font-medium text-amber-900">Check payment terms carefully</p>
                      <p className="text-sm text-amber-700">
                        Verify all payment dates and late fee structures match your expectations.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <div>
                      <p className="font-medium text-green-900">Verify deadlines for termination clauses</p>
                      <p className="text-sm text-green-700">
                        Ensure you understand the 30-day notice requirement and plan accordingly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 5. Download / Save Options */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="outline"
                    className="border-purple-300 text-purple-600 hover:bg-purple-50 bg-transparent"
                    onClick={() => toast.success("Analysis summary downloaded!")}
                  >
                    Download Summary (PDF)
                  </Button>
                  <Button
                    variant="outline"
                    className="border-purple-300 text-purple-600 hover:bg-purple-50 bg-transparent"
                    onClick={() => toast.success("Analysis saved to history!")}
                  >
                    Save to History
                  </Button>
                  <Button
                    variant="outline"
                    className="border-purple-300 text-purple-600 hover:bg-purple-50 bg-transparent"
                    onClick={() => toast.success("Text summary downloaded!")}
                  >
                    Download Summary (TXT)
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Translation Result */}
        {selectedTools.includes("translate") && (
          <Card className="border-purple-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-purple-600" />
                <span>Translation</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Translated Document</h3>
                  <p className="text-sm text-gray-600">Document translated to selected language</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hindi">Hindi ✅</SelectItem>
                      <SelectItem value="spanish" disabled>
                        Spanish (Coming soon)
                      </SelectItem>
                      <SelectItem value="french" disabled>
                        French (Coming soon)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handlePlayAudio}
                    className="border-purple-300 text-purple-600 hover:bg-purple-50 bg-transparent"
                  >
                    <Play className="w-4 h-4 mr-1" />
                    Play Audio
                  </Button>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 border border-purple-200">
                <p className="text-gray-700 leading-relaxed">
                  {selectedLanguage === "hindi"
                    ? "यह दस्तावेज़ एक मानक कानूनी समझौता प्रतीत होता है जिसमें कई महत्वपूर्ण प्रावधान हैं। विश्लेषण देयता, समाप्ति और बौद्धिक संपदा अधिकारों से संबंधित महत्वपूर्ण खंडों की पहचान करता है।"
                    : "Translation will be available in selected language soon."}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Chat Agent Button */}
        {selectedTools.includes("chat") && (
          <Card className="border-purple-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="w-5 h-5 text-purple-600" />
                <span>Chat Assistant</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">AI Chat Assistant Ready</h3>
                  <p className="text-sm text-gray-600">Ask questions about your document analysis</p>
                </div>
                <Button
                  onClick={() => setShowChatPanel(true)}
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Start Chat
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Call Agent */}
        {selectedTools.includes("call") && (
          <Card className="border-purple-200 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-purple-600" />
                <span>Voice Call Agent</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Voice Agent Ready</h3>
                  <p className="text-sm text-gray-600">Discuss your document with AI voice assistant</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hindi">Hindi ✅</SelectItem>
                      <SelectItem value="english" disabled>
                        English (Coming soon)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    onClick={handleStartCall}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Start Call
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Chat Panel Slide-out */}
      {showChatPanel && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl border-l border-gray-200 z-50 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-gray-900">AI Assistant</h3>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowChatPanel(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((message, index) => (
              <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.role === "user"
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about your document..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <Button
                onClick={handleSendMessage}
                size="sm"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Call Modal */}
      {showCallModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-white shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-purple-600" />
                <span>Voice Call Demo</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mx-auto flex items-center justify-center mb-4">
                  <Volume2 className="w-10 h-10 text-white animate-pulse" />
                </div>
                <h3 className="font-semibold text-gray-900">Connecting to AI Agent...</h3>
                <p className="text-sm text-gray-600">Language: {selectedLanguage === "hindi" ? "Hindi" : "English"}</p>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 text-center">
                <p className="text-sm text-purple-700">
                  Demo call will start in 5 seconds. This is a simulated experience.
                </p>
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowCallModal(false)}>
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
                  onClick={() => {
                    toast.success("Call demo completed!")
                    setShowCallModal(false)
                  }}
                >
                  End Demo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
