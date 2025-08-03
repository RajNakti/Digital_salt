import { NextRequest, NextResponse } from "next/server"
import { findUserById } from "@/lib/database/users"
import { getImageFromGridFS } from "@/lib/gridfs"

export async function GET(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const { userId } = params

    // Find user by ID
    const user = await findUserById(userId)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Check if user has a profile image
    if (!user.profileImage) {
      return NextResponse.json({ error: "No profile image found" }, { status: 404 })
    }

    // Get image from GridFS
    const imageResult = await getImageFromGridFS(user.profileImage.fileId)
    if (!imageResult) {
      return NextResponse.json({ error: "Profile image not found in storage" }, { status: 404 })
    }

    const { stream, file } = imageResult

    // Convert stream to buffer
    const chunks: Buffer[] = []
    
    return new Promise((resolve, reject) => {
      stream.on("data", (chunk: Buffer) => {
        chunks.push(chunk)
      })

      stream.on("end", () => {
        const buffer = Buffer.concat(chunks)
        
        // Get content type from user profile image data
        const contentType = user.profileImage?.contentType || "image/jpeg"
        
        const response = new NextResponse(buffer, {
          status: 200,
          headers: {
            "Content-Type": contentType,
            "Content-Length": buffer.length.toString(),
            "Cache-Control": "public, max-age=31536000", // Cache for 1 year
            "ETag": file._id.toString(),
          },
        })
        
        resolve(response)
      })

      stream.on("error", (error) => {
        console.error("Error streaming profile image:", error)
        reject(NextResponse.json({ error: "Error streaming image" }, { status: 500 }))
      })
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
