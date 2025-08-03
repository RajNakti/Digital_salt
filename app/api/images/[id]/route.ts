import { NextRequest, NextResponse } from "next/server"
import { ObjectId } from "mongodb"
import { getImageFromGridFS } from "@/lib/gridfs"
import { findUserById } from "@/lib/database/users"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Check if id is a valid ObjectId (GridFS file ID) or user ID
    let imageResult = null

    if (ObjectId.isValid(id)) {
      try {
        // Try to get image by GridFS file ID first
        imageResult = await getImageFromGridFS(new ObjectId(id))
      } catch (error) {
        // Not a GridFS file ID, trying as user ID
      }
    }

    // If not found by file ID, try to get by user ID
    if (!imageResult) {
      try {
        // Find user and get their profile image
        const user = await findUserById(id)
        if (user && user.profileImage) {
          imageResult = await getImageFromGridFS(user.profileImage.fileId)
        }
      } catch (error) {
        // Error finding user profile image
      }
    }

    if (!imageResult) {
      return NextResponse.json({ error: "Image not found" }, { status: 404 })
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
        
        // Get content type from file metadata or default
        const contentType = file.metadata?.contentType || "image/jpeg"
        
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
        console.error("Error streaming image:", error)
        reject(NextResponse.json({ error: "Error streaming image" }, { status: 500 }))
      })
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
