"use client"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, Settings, LogOut, Bell, HelpCircle, History, Mic } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ProfileDropdownProps {
  onLogout: () => void
  onProfileClick?: () => void
  onSettingsClick?: () => void
  onHelpClick?: () => void
}

export default function ProfileDropdown({
  onLogout,
  onProfileClick,
  onSettingsClick,
  onHelpClick,
}: ProfileDropdownProps) {
  return (
    <div className="flex items-center space-x-4">
      {/* Notifications */}
      <Button variant="ghost" size="sm" className="relative">
        <Bell className="w-4 h-4" />
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-purple-500 rounded-full"></span>
      </Button>

      {/* Profile Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-500 text-white">DU</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64" align="end" forceMount>
          <div className="flex items-center justify-start gap-3 p-3 bg-gradient-to-r from-purple-50 to-indigo-50">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-500 text-white">DU</AvatarFallback>
            </Avatar>
            <div className="flex flex-col space-y-1 leading-none">
              <p className="font-semibold text-gray-900">Demo User</p>
              <p className="text-sm text-gray-600">demo@gmail.com</p>
            </div>
          </div>

          <DropdownMenuSeparator />

          <div className="px-3 py-2">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Usage Stats</p>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <History className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-gray-700">Documents</span>
              </div>
              <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                15
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Mic className="w-4 h-4 text-indigo-600" />
                <span className="text-sm text-gray-700">Voice Sessions</span>
              </div>
              <Badge variant="secondary" className="bg-indigo-100 text-indigo-700">
                8
              </Badge>
            </div>
          </div>

          <DropdownMenuSeparator />

          <DropdownMenuItem onClick={onProfileClick}>
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onSettingsClick}>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onHelpClick}>
            <HelpCircle className="mr-2 h-4 w-4" />
            <span>Help & Support</span>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem onClick={onLogout} className="text-red-600 focus:text-red-600">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
