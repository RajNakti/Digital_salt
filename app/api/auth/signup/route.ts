import { type NextRequest, NextResponse } from "next/server"
import { createUser } from "@/lib/database/users"
import { generateMockPortfolioData } from "@/lib/database/portfolio"
import { sanitizeUser } from "@/lib/models/User"
import { uploadImageToGridFS } from "@/lib/gridfs"
import { handleFileUpload } from "@/lib/middleware/upload"
import jwt from "jsonwebtoken"

export async function POST(request: NextRequest) {
  try {
    // Handle file upload and form data
    const { fields, file } = await handleFileUpload(request)

    const userData = {
      firstName: fields.firstName,
      lastName: fields.lastName,
      email: fields.email,
      password: fields.password,
      mobileNumber: fields.mobileNumber,
      dateOfBirth: fields.dateOfBirth,
    }

    // Validate required fields
    if (!userData.firstName || !userData.lastName || !userData.email || !userData.password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Upload profile image to GridFS if provided
    let profileImageObj = undefined
    if (file) {
      try {
        const fileId = await uploadImageToGridFS(
          file.buffer,
          file.originalname,
          file.mimetype
        )
        profileImageObj = {
          fileId,
          filename: file.originalname,
          contentType: file.mimetype,
        }
      } catch (uploadError) {
        return NextResponse.json({ error: "Failed to upload profile image" }, { status: 500 })
      }
    }

    // Create user in database
    const newUser = await createUser({
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      password: userData.password,
      mobileNumber: userData.mobileNumber,
      dateOfBirth: userData.dateOfBirth,
      profileImage: profileImageObj,
    })

    // Generate mock portfolio data for the new user
    await generateMockPortfolioData(newUser._id!.toString())

    // Generate JWT token
    const token = jwt.sign({ userId: newUser._id!.toString(), email: newUser.email }, process.env.JWT_SECRET!, {
      expiresIn: "7d",
    })

    // Return sanitized user data
    const sanitizedUser = sanitizeUser(newUser)

    return NextResponse.json({
      message: "User created successfully",
      token,
      user: sanitizedUser,
    })
  } catch (error: any) {
    if (error.message === "User already exists") {
      return NextResponse.json({ error: "User already exists" }, { status: 400 })
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
