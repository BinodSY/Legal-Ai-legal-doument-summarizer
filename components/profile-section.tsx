"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, FileText, Languages, Mic, Bell, Moon, Globe, Settings, Edit, LogOut, History } from "lucide-react"

export default function ProfileSection() {
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [selectedLanguage, setSelectedLanguage] = useState("english")

  const stats = [
    {
      label: "Documents Analyzed",
      value: "15",
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      label: "Voice Sessions",
      value: "8",
      icon: Mic,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      label: "Languages Used",
      value: "3",
      icon: Languages,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ]

  const recentActivity = [
    {
      action: "Analyzed employment contract",
      time: "2 hours ago",
      status: "completed",
    },
    {
      action: "Voice session about IP clauses",
      time: "1 day ago",
      status: "completed",
    },
    {
      action: "Analyzed NDA document",
      time: "2 days ago",
      status: "completed",
    },
    {
      action: "Voice consultation on lease terms",
      time: "3 days ago",
      status: "completed",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center">
          <User className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Profile & Settings</h2>
          <p className="text-gray-600">Manage your account and preferences</p>
        </div>
      </div>

      <Card className="border-t-4 border-t-purple-500 shadow-lg rounded-xl">
        <CardContent className="p-6">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl font-bold">DU</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">Demo User</h3>
              <p className="text-gray-600">demo@legalai.com</p>
              <Badge className="bg-purple-100 text-purple-800 mt-1">Pro Plan</Badge>
            </div>
            <Button variant="outline" size="sm" className="bg-transparent hover:bg-purple-50">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={index}
                  className="text-center p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl shadow-sm border border-purple-100"
                >
                  <div
                    className={`w-12 h-12 ${stat.bgColor} rounded-xl mx-auto mb-3 flex items-center justify-center shadow-sm`}
                  >
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg rounded-xl">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Settings className="w-5 h-5 mr-2 text-purple-600" />
            Settings & Preferences
          </h3>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Globe className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="font-medium text-gray-900">Language Preferences</div>
                  <div className="text-sm text-gray-600">Default language for processing</div>
                </div>
              </div>
              <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">English</SelectItem>
                  <SelectItem value="hindi">Hindi</SelectItem>
                  <SelectItem value="spanish">Spanish</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bell className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="font-medium text-gray-900">Notification Settings</div>
                  <div className="text-sm text-gray-600">Receive alerts and updates</div>
                </div>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Moon className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="font-medium text-gray-900">Dark Mode Toggle</div>
                  <div className="text-sm text-gray-600">Switch to dark theme (demo only)</div>
                </div>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg rounded-xl">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <History className="w-5 h-5 mr-2 text-purple-600" />
            History & Activity Links
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <Button
              variant="outline"
              className="justify-start h-16 bg-transparent hover:bg-purple-50 border-purple-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <History className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium flex items-center space-x-2">
                    <span>Document History</span>
                    <Badge className="bg-purple-100 text-purple-800 text-xs">15</Badge>
                  </div>
                  <div className="text-xs text-gray-500">Past analyses & results</div>
                </div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="justify-start h-16 bg-transparent hover:bg-purple-50 border-purple-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Mic className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium flex items-center space-x-2">
                    <span>Call Agent Used</span>
                    <Badge className="bg-purple-100 text-purple-800 text-xs">8</Badge>
                  </div>
                  <div className="text-xs text-gray-500">Voice session history</div>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>

          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg"
              >
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{activity.action}</div>
                  <div className="text-sm text-gray-600">{activity.time}</div>
                </div>
                <Badge className="bg-purple-100 text-purple-800">{activity.status}</Badge>
              </div>
            ))}
          </div>

          <Button variant="outline" className="w-full mt-4 bg-transparent hover:bg-purple-50">
            View All Activity
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-lg rounded-xl">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Actions</h3>

          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start bg-transparent hover:bg-purple-50">
              <Settings className="w-4 h-4 mr-2" />
              Advanced Settings
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent hover:bg-purple-50">
              <FileText className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            <Button
              className="w-full justify-start bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg"
              onClick={() => {
                if (confirm("Are you sure you want to logout?")) {
                  // Handle logout logic here
                  console.log("User logged out")
                }
              }}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
