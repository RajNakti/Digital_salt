import multer from "multer"
import { NextRequest } from "next/server"

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Only allow image files
    if (file.mimetype.startsWith("image/")) {
      cb(null, true)
    } else {
      cb(new Error("Only image files are allowed"))
    }
  },
})

// Middleware for single file upload
export const uploadSingle = upload.single("profileImage")

// Helper function to promisify multer for Next.js API routes
export function runMiddleware(req: any, res: any, fn: any): Promise<any> {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) {
        return reject(result)
      }
      return resolve(result)
    })
  })
}

// Custom middleware for Next.js API routes
export async function handleFileUpload(request: NextRequest): Promise<{
  fields: Record<string, string>
  file?: {
    buffer: Buffer
    originalname: string
    mimetype: string
    size: number
  }
}> {
  const formData = await request.formData()
  const fields: Record<string, string> = {}
  let file: {
    buffer: Buffer
    originalname: string
    mimetype: string
    size: number
  } | undefined

  for (const [key, value] of formData.entries()) {
    if (value instanceof File) {
      if (key === "profileImage" && value.size > 0) {
        // Validate file type
        if (!value.type.startsWith("image/")) {
          throw new Error("Only image files are allowed")
        }
        
        // Validate file size (5MB limit)
        if (value.size > 5 * 1024 * 1024) {
          throw new Error("File size must be less than 5MB")
        }

        const bytes = await value.arrayBuffer()
        file = {
          buffer: Buffer.from(bytes),
          originalname: value.name,
          mimetype: value.type,
          size: value.size,
        }
      }
    } else {
      fields[key] = value.toString()
    }
  }

  return { fields, file }
}
