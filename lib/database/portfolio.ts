import { getDatabase } from "@/lib/mongodb"
import type { PortfolioData, PortfolioStats } from "@/lib/models/Portfolio"
import { ObjectId } from "mongodb"

const PORTFOLIO_COLLECTION = "portfolio_data"
const STATS_COLLECTION = "portfolio_stats"

export async function getPortfolioData(userId: string, tenure: string): Promise<PortfolioData[]> {
  const db = await getDatabase()
  const collection = db.collection<PortfolioData>(PORTFOLIO_COLLECTION)

  return await collection.find({ userId, tenure }).sort({ createdAt: 1 }).toArray()
}

export async function createPortfolioData(
  data: Omit<PortfolioData, "_id" | "createdAt" | "updatedAt">,
): Promise<PortfolioData> {
  const db = await getDatabase()
  const collection = db.collection<PortfolioData>(PORTFOLIO_COLLECTION)

  const portfolioData: PortfolioData = {
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  const result = await collection.insertOne(portfolioData)
  const created = await collection.findOne({ _id: result.insertedId })

  if (!created) {
    throw new Error("Failed to create portfolio data")
  }

  return created
}

export async function updatePortfolioData(id: string, updates: Partial<PortfolioData>): Promise<void> {
  const db = await getDatabase()
  const collection = db.collection<PortfolioData>(PORTFOLIO_COLLECTION)

  await collection.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        ...updates,
        updatedAt: new Date(),
      },
    },
  )
}

export async function getPortfolioStats(userId: string): Promise<PortfolioStats | null> {
  const db = await getDatabase()
  const collection = db.collection<PortfolioStats>(STATS_COLLECTION)

  return await collection.findOne({ userId })
}

export async function updatePortfolioStats(
  userId: string,
  stats: Omit<PortfolioStats, "_id" | "userId">,
): Promise<void> {
  const db = await getDatabase()
  const collection = db.collection<PortfolioStats>(STATS_COLLECTION)

  await collection.updateOne(
    { userId },
    {
      $set: {
        ...stats,
        lastUpdated: new Date(),
      },
    },
    { upsert: true },
  )
}

export async function generateMockPortfolioData(userId: string): Promise<void> {
  const tenures: Array<"Daily" | "Weekly" | "Monthly" | "Quarterly" | "Yearly"> = [
    "Daily",
    "Weekly",
    "Monthly",
    "Quarterly",
    "Yearly",
  ]

  for (const tenure of tenures) {
    const dataPoints = {
      Daily: 30,
      Weekly: 12,
      Monthly: 12,
      Quarterly: 4,
      Yearly: 5,
    }[tenure]

    // Clear existing data for this user and tenure
    const db = await getDatabase()
    const collection = db.collection<PortfolioData>(PORTFOLIO_COLLECTION)
    await collection.deleteMany({ userId, tenure })

    // Generate new data
    for (let i = 0; i < dataPoints; i++) {
      await createPortfolioData({
        userId,
        period: `${tenure.slice(0, -2)} ${i + 1}`,
        value: Math.floor(Math.random() * 10000) + 5000,
        growth: (Math.random() - 0.5) * 20,
        tenure,
      })
    }
  }

  // Update portfolio stats
  await updatePortfolioStats(userId, {
    totalValue: Math.floor(Math.random() * 50000) + 20000,
    totalGrowth: (Math.random() - 0.3) * 30,
    bestPerforming: ["Tech Stocks", "Crypto", "Real Estate", "Bonds"][Math.floor(Math.random() * 4)],
    lastUpdated: new Date(),
  })
}
