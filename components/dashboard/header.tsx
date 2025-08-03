"use client"

import { useAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { getProfileImageUrl } from "@/lib/utils/image"
import { LogOut, Zap } from "lucide-react"

export function Header() {
  const { user, logout } = useAuth()

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }

  return (
    <header className="bg-white/10 backdrop-blur-lg border-b border-white/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:py-6">
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Zap className="h-4 w-4 md:h-6 md:w-6 text-white" />
              </div>
              <span className="text-lg md:text-2xl font-bold text-white">DigitalSalt</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            </div>
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="flex items-center space-x-2 md:space-x-3">
              <Avatar className="ring-2 ring-cyan-400/50 w-8 h-8 md:w-10 md:h-10">
                <AvatarImage
                  src={getProfileImageUrl(user?.profileImage) || "/placeholder.svg"}
                  alt={`${user?.firstName} ${user?.lastName}`}
                />
                <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs md:text-sm">
                  {user ? getInitials(user.firstName, user.lastName) : "U"}
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-white">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-sm text-gray-300">{user?.email}</p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="flex items-center space-x-1 md:space-x-2 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white px-2 md:px-4"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
