"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Mic, Menu, X, Home, BarChart3, History } from "lucide-react"

interface SidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuItems = [
    {
      id: "dashboard",
      label: "Home",
      icon: Home,
      description: "Document analysis",
    },
    {
      id: "analysis",
      label: "Analysis",
      icon: BarChart3,
      description: "Document analysis results",
    },
    {
      id: "voice",
      label: "Voice Assistant",
      icon: Mic,
      description: "Voice interactions",
      badge: "Beta",
    },
    {
      id: "history",
      label: "History",
      icon: History,
      description: "Previous analyses",
    },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="sm"
        className="md:hidden fixed top-4 left-4 z-50 bg-white shadow-md"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? <Menu className="w-4 h-4" /> : <X className="w-4 h-4" />}
      </Button>

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-40 bg-white border-r border-gray-200 
        transform transition-all duration-300 ease-in-out
        ${isCollapsed ? "-translate-x-full md:translate-x-0" : "translate-x-0"}
        w-64 md:w-16 h-screen overflow-y-auto
      `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 md:p-3 border-b border-gray-200">
            <div className="flex items-center justify-center md:justify-center">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-white" />
              </div>
              <div className="md:hidden ml-2">
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  LegalAI
                </h1>
                <p className="text-xs text-gray-500">Dashboard</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-2 md:p-2 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id)
                    setIsCollapsed(true) // Close mobile menu
                  }}
                  className={`
                    w-full flex items-center rounded-lg text-left
                    transition-colors duration-200
                    md:justify-center md:p-3 px-3 py-3
                    ${
                      isActive
                        ? "bg-gradient-to-r from-purple-50 to-indigo-50 text-purple-700 border border-purple-200"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }
                  `}
                  title={item.label}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-purple-600" : "text-gray-400"}`} />
                  <div className="md:hidden flex-1 min-w-0 ml-3">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium truncate">{item.label}</span>
                      {item.badge && (
                        <Badge
                          className={`text-xs px-2 py-0.5 ${
                            item.badge === "New" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 truncate">{item.description}</p>
                  </div>
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Overlay */}
      {!isCollapsed && (
        <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30" onClick={() => setIsCollapsed(true)} />
      )}
    </>
  )
}
