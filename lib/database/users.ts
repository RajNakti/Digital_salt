import { getDatabase } from "@/lib/mongodb"
import type { User } from "@/lib/models/User"
import bcrypt from "bcryptjs"
import { ObjectId } from "mongodb"

const COLLECTION_NAME = "users"

export async function createUser(userData: Omit<User, "_id" | "createdAt" | "updatedAt" | "isActive">): Promise<User> {
  const db = await getDatabase()
  const collection = db.collection<User>(COLLECTION_NAME)

  // Check if user already exists
  const existingUser = await collection.findOne({ email: userData.email })
  if (existingUser) {
    throw new Error("User already exists")
  }

  // Hash password
  const saltRounds = Number.parseInt(process.env.BCRYPT_SALT_ROUNDS || "12")
  const hashedPassword = await bcrypt.hash(userData.password, saltRounds)

  const newUser: User = {
    ...userData,
    password: hashedPassword,
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true,
    profileImage: userData.profileImage,
  }

  const result = await collection.insertOne(newUser)
  const createdUser = await collection.findOne({ _id: result.insertedId })

  if (!createdUser) {
    throw new Error("Failed to create user")
  }

  return createdUser
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const db = await getDatabase()
  const collection = db.collection<User>(COLLECTION_NAME)
  return await collection.findOne({ email, isActive: true })
}

export async function findUserById(id: string): Promise<User | null> {
  const db = await getDatabase()
  const collection = db.collection<User>(COLLECTION_NAME)
  return await collection.findOne({ _id: new ObjectId(id), isActive: true })
}

export async function updateUserLastLogin(id: string): Promise<void> {
  const db = await getDatabase()
  const collection = db.collection<User>(COLLECTION_NAME)
  await collection.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        lastLogin: new Date(),
        updatedAt: new Date(),
      },
    },
  )
}

export async function verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(plainPassword, hashedPassword)
}
