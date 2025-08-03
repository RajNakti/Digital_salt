import { GridFSBucket, ObjectId } from "mongodb"
import { getDatabase } from "@/lib/mongodb"
import { Readable } from "stream"

let profileImagesBucket: GridFSBucket | null = null

export async function getProfileImagesBucket(): Promise<GridFSBucket> {
  if (!profileImagesBucket) {
    const db = await getDatabase()
    profileImagesBucket = new GridFSBucket(db, {
      bucketName: "profileImages",
    })
  }
  return profileImagesBucket
}

export interface GridFSFile {
  _id: ObjectId
  filename: string
  contentType: string
  length: number
  uploadDate: Date
}

export async function uploadImageToGridFS(
  buffer: Buffer,
  filename: string,
  contentType: string
): Promise<ObjectId> {
  const bucket = await getProfileImagesBucket()
  
  // Generate unique filename
  const uniqueFilename = `${Date.now()}-${Math.random().toString(36).substring(2)}-${filename}`
  
  return new Promise((resolve, reject) => {
    const uploadStream = bucket.openUploadStream(uniqueFilename, {
      metadata: {
        contentType,
        originalName: filename,
      },
    })

    uploadStream.on("error", reject)
    uploadStream.on("finish", () => {
      resolve(uploadStream.id as ObjectId)
    })

    // Create readable stream from buffer
    const readableStream = new Readable()
    readableStream.push(buffer)
    readableStream.push(null)
    
    readableStream.pipe(uploadStream)
  })
}

export async function getImageFromGridFS(fileId: ObjectId): Promise<{
  stream: NodeJS.ReadableStream
  file: GridFSFile
} | null> {
  try {
    const bucket = await getProfileImagesBucket()
    
    // Get file info
    const files = await bucket.find({ _id: fileId }).toArray()
    if (files.length === 0) {
      return null
    }
    
    const file = files[0] as GridFSFile
    const downloadStream = bucket.openDownloadStream(fileId)
    
    return {
      stream: downloadStream,
      file,
    }
  } catch (error) {
    console.error("Error retrieving image from GridFS:", error)
    return null
  }
}

export async function getImageByFilename(filename: string): Promise<{
  stream: NodeJS.ReadableStream
  file: GridFSFile
} | null> {
  try {
    const bucket = await getProfileImagesBucket()
    
    // Get file info
    const files = await bucket.find({ filename }).toArray()
    if (files.length === 0) {
      return null
    }
    
    const file = files[0] as GridFSFile
    const downloadStream = bucket.openDownloadStreamByName(filename)
    
    return {
      stream: downloadStream,
      file,
    }
  } catch (error) {
    console.error("Error retrieving image by filename from GridFS:", error)
    return null
  }
}

export async function deleteImageFromGridFS(fileId: ObjectId): Promise<boolean> {
  try {
    const bucket = await getProfileImagesBucket()
    await bucket.delete(fileId)
    return true
  } catch (error) {
    console.error("Error deleting image from GridFS:", error)
    return false
  }
}

export async function getUserProfileImage(userId: string): Promise<{
  stream: NodeJS.ReadableStream
  file: GridFSFile
} | null> {
  try {
    const bucket = await getProfileImagesBucket()
    
    // Find image by user ID in metadata
    const files = await bucket.find({ 
      "metadata.userId": userId 
    }).toArray()
    
    if (files.length === 0) {
      return null
    }
    
    const file = files[0] as GridFSFile
    const downloadStream = bucket.openDownloadStream(file._id)
    
    return {
      stream: downloadStream,
      file,
    }
  } catch (error) {
    console.error("Error retrieving user profile image from GridFS:", error)
    return null
  }
}
