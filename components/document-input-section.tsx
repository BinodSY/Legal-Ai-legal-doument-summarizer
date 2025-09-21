"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, FileText, Type, CheckCircle2 } from "lucide-react"
import { toast } from "sonner"

interface DocumentInputSectionProps {
  onAnalyze?: (file: File | string) => void
  onToolsSelected?: (selectedTools: string[]) => void
}

export default function DocumentInputSection({ onAnalyze, onToolsSelected }: DocumentInputSectionProps) {
  const [activeTab, setActiveTab] = useState<"upload" | "paste">("upload")
  const [dragActive, setDragActive] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [pastedText, setPastedText] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisStep, setAnalysisStep] = useState("")
  const [progress, setProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/plain",
  ]
  const maxSize = 25 * 1024 * 1024 // 25MB

  const validateFile = (file: File): boolean => {
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PDF, DOCX, TXT allowed.")
      return false
    }
    if (file.size > maxSize) {
      toast.error("File size must be under 25MB.")
      return false
    }
    return true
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

    if (e.dataTransfer.files && e.dataTransfer.files.length > 1) {
      toast.info("Currently analyzing first file. Multi-file support coming soon 🚀.")
    }

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (validateFile(file)) {
        setSelectedFile(file)
      }
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      if (validateFile(file)) {
        setSelectedFile(file)
      }
    }
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  const canAnalyze = (activeTab === "upload" && selectedFile) || (activeTab === "paste" && pastedText.trim())

  useEffect(() => {
    if (canAnalyze) {
      const documentData = activeTab === "upload" ? selectedFile : pastedText
      onAnalyze?.(documentData as File | string)
    }
  }, [canAnalyze, selectedFile, pastedText, activeTab, onAnalyze])

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab("upload")}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            activeTab === "upload"
              ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Upload className="w-4 h-4 inline mr-2" />
          Upload Document
        </button>
        <button
          onClick={() => setActiveTab("paste")}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            activeTab === "paste"
              ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Type className="w-4 h-4 inline mr-2" />
          Paste Text
        </button>
      </div>

      {/* Content Area */}
      <Card className="border-purple-200 shadow-lg">
        <CardContent className="p-8">
          {activeTab === "upload" ? (
            <div
              className={`border-2 border-dashed rounded-xl p-12 transition-all duration-300 ${
                dragActive
                  ? "border-purple-500 bg-gradient-to-br from-purple-50 to-indigo-50 scale-[1.02]"
                  : "border-purple-300 bg-gradient-to-br from-gray-50 to-purple-50 hover:border-purple-400"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="text-center space-y-6">
                <div className="relative">
                  <div
                    className={`w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl mx-auto flex items-center justify-center transition-transform duration-300 ${dragActive ? "scale-110" : "hover:scale-105"}`}
                  >
                    <Upload className="w-10 h-10 text-white" />
                  </div>
                  {dragActive && (
                    <div className="absolute inset-0 w-20 h-20 mx-auto rounded-2xl bg-purple-400 animate-pulse opacity-50" />
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {dragActive ? "Drop your document here" : "Drag & drop your document"}
                  </h3>
                  <p className="text-gray-600">or click to browse from your computer</p>
                  <p className="text-sm text-purple-600 font-medium">PDF, DOCX, TXT up to 25 MB</p>
                  {selectedFile && (
                    <div className="flex items-center justify-center space-x-2 mt-4 p-3 bg-green-50 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-green-700 font-medium">{selectedFile.name}</span>
                    </div>
                  )}
                </div>

                <Button
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                  onClick={openFileDialog}
                >
                  Choose File
                </Button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                <div className="flex justify-center space-x-8 mt-8">
                  <div className="flex items-center space-x-2 group">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                      <FileText className="w-5 h-5 text-red-600" />
                    </div>
                    <span className="text-sm text-gray-600 font-medium">PDF</span>
                  </div>
                  <div className="flex items-center space-x-2 group">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-sm text-gray-600 font-medium">DOCX</span>
                  </div>
                  <div className="flex items-center space-x-2 group">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                      <Type className="w-5 h-5 text-gray-600" />
                    </div>
                    <span className="text-sm text-gray-600 font-medium">TXT</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl mx-auto flex items-center justify-center">
                  <Type className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">Paste Your Document Text</h3>
                <p className="text-gray-600">Copy and paste your legal document content below</p>
              </div>

              <textarea
                placeholder="Paste your legal document text here... (contracts, agreements, policies, etc.)"
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                className="w-full h-64 p-6 border-2 border-purple-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 bg-gradient-to-br from-white to-purple-50"
              />

              {pastedText.trim() && (
                <div className="flex items-center space-x-2 text-sm text-green-600">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{pastedText.length} characters ready for analysis</span>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
