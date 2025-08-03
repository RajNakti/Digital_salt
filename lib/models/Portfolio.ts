import type { ObjectId } from "mongodb"

export interface PortfolioData {
  _id?: ObjectId
  userId: string
  period: string
  value: number
  growth: number
  tenure: "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Yearly"
  createdAt: Date
  updatedAt: Date
}

export interface PortfolioStats {
  _id?: ObjectId
  userId: string
  totalValue: number
  totalGrowth: number
  bestPerforming: string
  lastUpdated: Date
}
