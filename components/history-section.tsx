"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { FileText, Calendar, Clock, Search, Download, Eye, Trash2, CheckCircle, XCircle } from "lucide-react"

interface HistoryItem {
  id: string
  title: string
  type: "document" | "voice"
  date: string
  time: string
  status: "completed" | "failed" | "processing"
  riskLevel: "low" | "medium" | "high"
  summary: string
  tools: string[]
}

const demoHistory: HistoryItem[] = [
  {
    id: "1",
    title: "Employment Contract Analysis",
    type: "document",
    date: "2024-01-15",
    time: "2:30 PM",
    status: "completed",
    riskLevel: "medium",
    summary:
      "Analyzed employment contract with 3 medium-risk clauses identified. Non-compete clause requires attention.",
    tools: ["Analysis", "Translation", "Chat Query"],
  },
  {
    id: "2",
    title: "Lease Agreement Review",
    type: "document",
    date: "2024-01-14",
    time: "11:45 AM",
    status: "completed",
    riskLevel: "low",
    summary: "Standard residential lease agreement with minimal risks. All clauses appear standard and fair.",
    tools: ["Analysis", "Call Agent"],
  },
  {
    id: "3",
    title: "Partnership Agreement Consultation",
    type: "voice",
    date: "2024-01-13",
    time: "4:15 PM",
    status: "completed",
    riskLevel: "high",
    summary:
      "Voice consultation regarding partnership agreement. Multiple high-risk clauses discussed including liability and profit sharing.",
    tools: ["Call Agent", "Analysis"],
  },
]

export default function HistorySection() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<"all" | "document" | "voice">("all")

  const filteredHistory = demoHistory.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === "all" || item.type === filterType
    return matchesSearch && matchesFilter
  })

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "failed":
        return <XCircle className="w-4 h-4 text-red-600" />
      case "processing":
        return <Clock className="w-4 h-4 text-yellow-600" />
      default:
        return <Clock className="w-4 h-4 text-gray-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Analysis History</h1>
            <p className="text-purple-100">View and manage your previous document analyses and voice consultations</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{demoHistory.length}</div>
            <div className="text-sm text-purple-200">Total Analyses</div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search analyses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterType === "all" ? "default" : "outline"}
                onClick={() => setFilterType("all")}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={filterType === "document" ? "default" : "outline"}
                onClick={() => setFilterType("document")}
                size="sm"
              >
                Documents
              </Button>
              <Button
                variant={filterType === "voice" ? "default" : "outline"}
                onClick={() => setFilterType("voice")}
                size="sm"
              >
                Voice
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* History Items */}
      <div className="space-y-4">
        {filteredHistory.map((item) => (
          <Card key={item.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <FileText className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{item.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{item.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(item.status)}
                        <span className="capitalize">{item.status}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getRiskColor(item.riskLevel)}>{item.riskLevel.toUpperCase()} RISK</Badge>
                  <Badge variant="outline">{item.type.toUpperCase()}</Badge>
                </div>
              </div>

              <p className="text-gray-600 mb-4">{item.summary}</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">Tools used:</span>
                  {item.tools.map((tool, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tool}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredHistory.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No analyses found</h3>
            <p className="text-gray-500">
              {searchTerm || filterType !== "all"
                ? "Try adjusting your search or filter criteria"
                : "Start by analyzing your first document or having a voice consultation"}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
