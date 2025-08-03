import { type NextRequest, NextResponse } from "next/server"
import { findUserByEmail, verifyPassword, updateUserLastLogin } from "@/lib/database/users"
import { sanitizeUser } from "@/lib/models/User"
import jwt from "jsonwebtoken"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // Find user in database
    const user = await findUserByEmail(email)
    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password)
    if (!isValidPassword) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Update last login
    await updateUserLastLogin(user._id!.toString())

    // Generate JWT token
    const token = jwt.sign({ userId: user._id!.toString(), email: user.email }, process.env.JWT_SECRET!, {
      expiresIn: "7d",
    })

    // Return sanitized user data
    const sanitizedUser = sanitizeUser(user)

    return NextResponse.json({
      message: "Login successful",
      token,
      user: sanitizedUser,
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
