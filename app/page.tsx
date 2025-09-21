"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState, useRef } from "react"
import Sidebar from "@/components/sidebar"
import TranslateSection from "@/components/translate-section"
import VoiceAssistantSection from "@/components/voice-assistant-section"
import VoiceCallModal from "@/components/voice-call-modal"
import ProfileSection from "@/components/profile-section"
import LoginForm from "@/components/login-form"
import ProfileDropdown from "@/components/profile-dropdown"
import LandingPage from "@/components/landing-page"
import DocumentInputSection from "@/components/document-input-section"
import ToolSelectionSection from "@/components/tool-selection-section"
import ProcessingModal from "@/components/processing-modal"
import OutputSection from "@/components/output-section"
import HistorySection from "@/components/history-section"

export default function LegalAIPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [documentText, setDocumentText] = useState("")
  const [question, setQuestion] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [showVoiceCallModal, setShowVoiceCallModal] = useState(false)
  const [showLogin, setShowLogin] = useState(false)

  const [hasDocument, setHasDocument] = useState(false)
  const [selectedTools, setSelectedTools] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [processedTools, setProcessedTools] = useState<string[]>([])
  const [currentDocument, setCurrentDocument] = useState<File | string | null>(null)

  const handleLogin = () => {
    setIsLoggedIn(true)
    setShowLogin(false)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setActiveTab("dashboard")
    setShowLogin(false)
  }

  const handleGetStarted = () => {
    if (isLoggedIn) {
      // Already logged in, go to dashboard
      setActiveTab("dashboard")
    } else {
      // Not logged in, show login form
      setShowLogin(true)
    }
  }

  const handleSignIn = () => {
    setShowLogin(true)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  const handleDocumentAnalyze = (fileOrText: File | string) => {
    console.log("[v0] Document ready for analysis:", fileOrText)
    setCurrentDocument(fileOrText)
    setHasDocument(true)
  }

  const handleProcessTools = (tools: string[]) => {
    setSelectedTools(tools)
    setIsProcessing(true)
  }

  const handleProcessingComplete = () => {
    setIsProcessing(false)
    setProcessedTools(selectedTools)
  }

  const handleProfileClick = () => {
    setActiveTab("profile")
  }

  const handleSettingsClick = () => {
    // Could open a settings modal or navigate to settings page
    console.log("Settings clicked")
  }

  const handleHelpClick = () => {
    // Could open help modal or navigate to help page
    console.log("Help clicked")
  }

  const renderContent = () => {
    switch (activeTab) {
      case "translate":
        return <TranslateSection />
      case "voice":
        return <VoiceAssistantSection onVoiceCallDemo={() => setShowVoiceCallModal(true)} />
      case "profile":
        return <ProfileSection />
      case "history":
        return <HistorySection />
      case "analysis":
        return <OutputSection selectedTools={processedTools} document={currentDocument} />
      default:
        return (
          <div className="space-y-16">
            {/* Hero Section - Dashboard Style with Purple Gradient */}
            <section className="bg-gradient-to-br from-purple-50 via-indigo-50 to-purple-100 rounded-2xl p-8">
              <div className="max-w-4xl">
                <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-700 px-3 py-1 rounded-full text-sm mb-6">
                  <span className="w-4 h-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">⚖</span>
                  </span>
                  <span>AI-Powered Legal Analysis</span>
                </div>

                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  Understand Your{" "}
                  <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    Legal Documents
                  </span>{" "}
                  in Minutes
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  Upload contracts, rental agreements, insurance policies, and get plain-language summaries with
                  comprehensive risk analysis. No legal degree required.
                </p>
              </div>
            </section>

            {/* Document Input Section */}
            <DocumentInputSection onAnalyze={handleDocumentAnalyze} />

            {hasDocument && <ToolSelectionSection onProcessTools={handleProcessTools} disabled={isProcessing} />}

            {processedTools.length > 0 && <OutputSection selectedTools={processedTools} document={currentDocument} />}

            {/* Analysis Results Section - Condensed for Dashboard - only show if no processed tools */}
            {processedTools.length === 0 && (
              <section>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-8">
                  Recent Analysis
                </h2>

                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <Card className="border-purple-200">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Employment Contract Analysis</h3>
                        <p className="text-gray-700 mb-4">
                          This is a standard employment contract with competitive benefits. However, there are some
                          areas that require attention, particularly the intellectual property and termination clauses.
                        </p>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
                          >
                            View Full Analysis
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-purple-300 text-purple-600 hover:bg-purple-50 bg-transparent"
                          >
                            Ask Questions
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div>
                    <Card className="border-purple-200">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Overview</h3>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm text-gray-700">Safe</span>
                            </div>
                            <span className="text-sm text-gray-500">12 clauses</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                              <span className="text-sm text-gray-700">Caution</span>
                            </div>
                            <span className="text-sm text-gray-500">4 clauses</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                              <span className="text-sm text-gray-700">Risky</span>
                            </div>
                            <span className="text-sm text-gray-500">2 clauses</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </section>
            )}
          </div>
        )
    }
  }

  // Routing logic to show landing page, login form, or dashboard
  if (!isLoggedIn && !showLogin) {
    return <LandingPage onGetStarted={handleGetStarted} onSignIn={handleSignIn} />
  }

  if (!isLoggedIn && showLogin) {
    return <LoginForm onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 flex">
      {isLoggedIn && <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />}

      {/* Main Content */}
      <div className={`flex-1 ${isLoggedIn ? "md:ml-16" : ""}`}>
        {isLoggedIn && (
          <header className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  {activeTab === "dashboard"
                    ? "Dashboard"
                    : activeTab === "translate"
                      ? "Translate"
                      : activeTab === "voice"
                        ? "Voice Assistant"
                        : activeTab === "history"
                          ? "History"
                          : activeTab === "profile"
                            ? "Profile"
                            : "Analysis"}
                </h1>
                <p className="text-gray-600">Welcome back, Demo User</p>
              </div>
              <ProfileDropdown
                onLogout={handleLogout}
                onProfileClick={handleProfileClick}
                onSettingsClick={handleSettingsClick}
                onHelpClick={handleHelpClick}
              />
            </div>
          </header>
        )}

        <div className="p-6 md:p-8">{renderContent()}</div>
      </div>

      <VoiceCallModal isOpen={showVoiceCallModal} onClose={() => setShowVoiceCallModal(false)} />

      <ProcessingModal isOpen={isProcessing} selectedTools={selectedTools} onComplete={handleProcessingComplete} />
    </div>
  )
}
