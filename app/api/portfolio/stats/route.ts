import { type NextRequest, NextResponse } from "next/server"
import { getPortfolioStats } from "@/lib/database/portfolio"
import jwt from "jsonwebtoken"

export async function GET(request: NextRequest) {
  try {
    // Get user from token
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any
    const userId = decoded.userId

    // Get portfolio stats from database
    const stats = await getPortfolioStats(userId)

    if (!stats) {
      return NextResponse.json({
        totalValue: "$0.00",
        totalGrowth: "0%",
        bestPerforming: "N/A",
        lastUpdated: new Date().toISOString(),
      })
    }

    return NextResponse.json({
      totalValue: `$${stats.totalValue.toLocaleString()}`,
      totalGrowth: `${stats.totalGrowth >= 0 ? "+" : ""}${stats.totalGrowth.toFixed(1)}%`,
      bestPerforming: stats.bestPerforming,
      lastUpdated: stats.lastUpdated.toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
