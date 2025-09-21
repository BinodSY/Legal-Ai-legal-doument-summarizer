"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Languages, Copy, Volume2, Loader2 } from "lucide-react"

export default function TranslateSection() {
  const [sourceText, setSourceText] = useState("")
  const [translatedText, setTranslatedText] = useState("")
  const [isTranslating, setIsTranslating] = useState(false)
  const [sourceLanguage, setSourceLanguage] = useState("English")
  const [targetLanguage, setTargetLanguage] = useState("Hindi")

  const handleTranslate = async () => {
    if (!sourceText.trim()) return

    setIsTranslating(true)

    // Simulate translation with delay for realism
    setTimeout(() => {
      // Demo Hindi translation
      const demoTranslation =
        "यह एक मानक रोजगार अनुबंध है जो आपको और TechCorp Inc. के बीच है। यह समझौता आपकी भूमिका को एक वरिष्ठ सॉफ्टवेयर डेवलपर के रूप में स्थापित करता है जिसकी शुरुआती वेतन $95,000 वार्षिक है, साथ ही स्वास्थ्य बीमा, 401k मैचिंग, और 15 दिन के भुगतान अवकाश सहित लाभ।"
      setTranslatedText(demoTranslation)
      setIsTranslating(false)
    }, 2000)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(translatedText)
  }

  const handleListen = () => {
    // Demo audio playback simulation
    console.log("[v0] Playing demo audio for translated text")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
          <Languages className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Document Translation</h2>
          <p className="text-gray-600">Translate your legal documents to Hindi</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Source Language Section */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Source Language</h3>
              <Badge className="bg-blue-100 text-blue-800">{sourceLanguage}</Badge>
            </div>

            <textarea
              placeholder="Enter or paste your legal document text here..."
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-gray-500">{sourceText.length} characters</span>
              <Button
                onClick={handleTranslate}
                disabled={!sourceText.trim() || isTranslating}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isTranslating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Translating...
                  </>
                ) : (
                  <>
                    <Languages className="w-4 h-4 mr-2" />
                    Translate
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Target Language Section */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Target Language</h3>
              <Badge className="bg-green-100 text-green-800">{targetLanguage}</Badge>
            </div>

            <div className="w-full h-64 p-4 border border-gray-200 rounded-lg bg-gray-50 overflow-y-auto">
              {translatedText ? (
                <p className="text-gray-900 leading-relaxed">{translatedText}</p>
              ) : (
                <p className="text-gray-400 italic">Translation will appear here...</p>
              )}
            </div>

            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-gray-500">{translatedText.length} characters</span>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopy}
                  disabled={!translatedText}
                  className="bg-transparent"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleListen}
                  disabled={!translatedText}
                  className="bg-transparent"
                >
                  <Volume2 className="w-4 h-4 mr-2" />
                  Listen
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Translation Stats */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Translation Statistics</h3>
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">47</div>
              <div className="text-sm text-gray-600">Documents Translated</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">2</div>
              <div className="text-sm text-gray-600">Languages Supported</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">98%</div>
              <div className="text-sm text-gray-600">Accuracy Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
