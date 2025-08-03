"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { getProfileImageUrl } from "@/lib/utils/image"

interface ProfileImageModalProps {
  isOpen: boolean
  onClose: () => void
  profileImage?: {
    fileId: string
    filename: string
    contentType: string
  } | string
  userName: string
  userInitials: string
}

export function ProfileImageModal({ 
  isOpen, 
  onClose, 
  profileImage, 
  userName, 
  userInitials 
}: ProfileImageModalProps) {
  const imageUrl = getProfileImageUrl(profileImage)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-gradient-to-br from-slate-900 to-purple-900 border-white/20 p-0">
        <div className="relative">
          <div className="p-6">
            <h2 className="text-xl font-bold text-white mb-4 text-center">
              {userName}'s Profile Picture
            </h2>
            <div className="flex justify-center">
              <Avatar className="w-80 h-80 ring-4 ring-cyan-400/50">
                <AvatarImage 
                  src={imageUrl || "/placeholder.svg"} 
                  alt={userName}
                  className="object-cover"
                />
                <AvatarFallback className="text-6xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
