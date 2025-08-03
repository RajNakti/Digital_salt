"use client"

import { useState } from "react"
import { useAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ProfileImageModal } from "@/components/ui/profile-image-modal"
import { getProfileImageUrl } from "@/lib/utils/image"
import { Mail, Phone, Calendar, Eye, MapPin, Briefcase } from "lucide-react"

interface UserCardProps {
  onViewPortfolio: () => void
}

export function UserCard({ onViewPortfolio }: UserCardProps) {
  const { user } = useAuth()
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)

  if (!user) return null

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Card className="max-w-4xl mx-auto bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
      <CardHeader className="bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-t-lg p-4 md:p-6">
        <CardTitle className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
          <Avatar
            className="h-16 w-16 md:h-20 md:w-20 ring-4 ring-white/20 cursor-pointer hover:ring-cyan-400/70 transition-all duration-300 hover:scale-105"
            onClick={() => setIsImageModalOpen(true)}
          >
            <AvatarImage src={getProfileImageUrl(user.profileImage) || "/placeholder.svg"} alt={`${user.firstName} ${user.lastName}`} />
            <AvatarFallback className="text-lg md:text-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
              {getInitials(user.firstName, user.lastName)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-cyan-300 text-base md:text-lg">Digital Member</p>
            <div className="flex items-center justify-center sm:justify-start mt-2 text-gray-300">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="text-sm">Ghatkopar, India</span>
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 md:p-8 space-y-6 md:space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Mail className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Email Address</p>
              <p className="text-white font-medium">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <Phone className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Mobile Number</p>
              <p className="text-white font-medium">{user.mobileNumber}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Date of Birth</p>
              <p className="text-white font-medium">{formatDate(user.dateOfBirth)}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400">Member Since</p>
              <p className="text-white font-medium">2025</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/10">
          <Button
            onClick={onViewPortfolio}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-0 py-3 text-lg font-semibold"
          >
            <Eye className="h-5 w-5 mr-2" />
            View Portfolio Analytics
          </Button>
        </div>
      </CardContent>

      <ProfileImageModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        profileImage={user.profileImage}
        userName={`${user.firstName} ${user.lastName}`}
        userInitials={getInitials(user.firstName, user.lastName)}
      />
    </Card>
  )
}
