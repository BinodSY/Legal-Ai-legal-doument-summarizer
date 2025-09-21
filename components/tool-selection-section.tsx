"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { BarChart3, Globe, MessageCircle, Phone, Info } from "lucide-react"
import { toast } from "sonner"

interface ToolSelectionSectionProps {
  onProcessTools?: (selectedTools: string[]) => void
  disabled?: boolean
}

interface Tool {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  tooltip: string
  defaultSelected: boolean
}

export default function ToolSelectionSection({ onProcessTools, disabled = false }: ToolSelectionSectionProps) {
  const tools: Tool[] = [
    {
      id: "analysis",
      name: "Analysis",
      description: "Comprehensive document analysis",
      icon: <BarChart3 className="w-5 h-5" />,
      tooltip: "Analyzes your document for key clauses, risks, and legal insights",
      defaultSelected: true,
    },
    {
      id: "translate",
      name: "Translate",
      description: "Multi-language translation",
      icon: <Globe className="w-5 h-5" />,
      tooltip: "Translates your document to selected language",
      defaultSelected: false,
    },
    {
      id: "chat",
      name: "Chat Query",
      description: "AI-powered Q&A assistant",
      icon: <MessageCircle className="w-5 h-5" />,
      tooltip: "Ask questions about your document and get instant AI responses",
      defaultSelected: false,
    },
    {
      id: "call",
      name: "Call Agent",
      description: "Voice consultation with AI agent",
      icon: <Phone className="w-5 h-5" />,
      tooltip: "Schedule a voice call with our AI legal assistant for personalized guidance",
      defaultSelected: false,
    },
  ]

  const [selectedTools, setSelectedTools] = useState<string[]>(
    tools.filter((tool) => tool.defaultSelected).map((tool) => tool.id),
  )
  const [hoveredTool, setHoveredTool] = useState<string | null>(null)

  const handleToolToggle = (toolId: string) => {
    if (toolId === "analysis") return // Analysis is always required

    setSelectedTools((prev) => (prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId]))
  }

  const handleProcessTools = () => {
    if (selectedTools.length === 0) {
      toast.error("Please select at least one tool to process")
      return
    }
    onProcessTools?.(selectedTools)
  }

  return (
    <Card className="border-purple-200 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-white" />
          </div>
          <span>Select Tools to Process</span>
        </CardTitle>
        <p className="text-gray-600 text-sm">Choose only the tools you need to save processing time</p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Tool Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((tool) => {
            const isSelected = selectedTools.includes(tool.id)
            const isRequired = tool.id === "analysis"

            return (
              <div
                key={tool.id}
                className={`relative group cursor-pointer transition-all duration-200 ${
                  isRequired ? "cursor-not-allowed" : ""
                }`}
                onMouseEnter={() => setHoveredTool(tool.id)}
                onMouseLeave={() => setHoveredTool(null)}
                onClick={() => !isRequired && handleToolToggle(tool.id)}
              >
                <div
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    isSelected
                      ? "border-purple-500 bg-gradient-to-br from-purple-50 to-indigo-50 shadow-md scale-[1.02]"
                      : "border-gray-200 bg-white hover:border-purple-300 hover:shadow-sm hover:scale-[1.01]"
                  } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <Checkbox
                        checked={isSelected}
                        disabled={isRequired || disabled}
                        className="mt-1"
                        onCheckedChange={() => !isRequired && handleToolToggle(tool.id)}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <div
                          className={`p-2 rounded-lg transition-colors ${
                            isSelected
                              ? "bg-gradient-to-br from-purple-500 to-indigo-500 text-white"
                              : "bg-gray-100 text-gray-600 group-hover:bg-purple-100 group-hover:text-purple-600"
                          }`}
                        >
                          {tool.icon}
                        </div>
                        <h3 className="font-medium text-gray-900 truncate">{tool.name}</h3>
                        {isRequired && (
                          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">Required</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{tool.description}</p>
                    </div>
                  </div>
                </div>

                {/* Tooltip */}
                {hoveredTool === tool.id && (
                  <div className="absolute z-10 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <Info className="w-3 h-3" />
                      <span>{tool.tooltip}</span>
                    </div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Process Button */}
        <div className="text-center pt-4">
          <Button
            onClick={handleProcessTools}
            disabled={selectedTools.length === 0 || disabled}
            className={`px-8 py-4 text-lg rounded-xl shadow-lg transition-all duration-200 ${
              selectedTools.length > 0 && !disabled
                ? "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white hover:shadow-xl hover:scale-105"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            <BarChart3 className="w-5 h-5 mr-2" />
            Process Selected Tools ({selectedTools.length})
          </Button>
        </div>

        {/* Selected Tools Summary */}
        {selectedTools.length > 0 && (
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border border-purple-200">
            <h4 className="font-medium text-gray-900 mb-2">Selected Tools:</h4>
            <div className="flex flex-wrap gap-2">
              {selectedTools.map((toolId) => {
                const tool = tools.find((t) => t.id === toolId)
                return tool ? (
                  <span
                    key={toolId}
                    className="inline-flex items-center space-x-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-3 py-1 rounded-full text-sm"
                  >
                    {tool.icon}
                    <span>{tool.name}</span>
                  </span>
                ) : null
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
