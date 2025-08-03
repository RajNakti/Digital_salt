import type { ObjectId } from "mongodb"

export interface User {
  _id?: ObjectId
  firstName: string
  lastName: string
  email: string
  password: string
  mobileNumber: string
  dateOfBirth: string
  profileImage?: {
    fileId: ObjectId
    filename: string
    contentType: string
  }
  createdAt: Date
  updatedAt: Date
  isActive: boolean
  lastLogin?: Date
}

export interface UserResponse {
  id: string
  firstName: string
  lastName: string
  email: string
  mobileNumber: string
  dateOfBirth: string
  profileImage?: {
    fileId: string
    filename: string
    contentType: string
  }
  createdAt: Date
  lastLogin?: Date
}

export function sanitizeUser(user: User): UserResponse {
  return {
    id: user._id?.toString() || "",
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    mobileNumber: user.mobileNumber,
    dateOfBirth: user.dateOfBirth,
    profileImage: user.profileImage
      ? {
          fileId: user.profileImage.fileId.toString(),
          filename: user.profileImage.filename,
          contentType: user.profileImage.contentType
        }
      : undefined,
    createdAt: user.createdAt,
    lastLogin: user.lastLogin,
  }
}
