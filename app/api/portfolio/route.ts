import { type NextRequest, NextResponse } from "next/server"
import { getPortfolioData } from "@/lib/database/portfolio"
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

    const { searchParams } = new URL(request.url)
    const tenure = searchParams.get("tenure") || "Daily"

    // Get portfolio data from database
    const portfolioData = await getPortfolioData(userId, tenure)

    // Transform data for frontend
    const transformedData = portfolioData.map((item) => ({
      period: item.period,
      value: item.value,
      growth: item.growth,
    }))

    return NextResponse.json(transformedData)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
