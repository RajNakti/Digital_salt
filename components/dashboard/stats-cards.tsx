"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, DollarSign, Activity } from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import { useEffect, useState } from "react"

interface PortfolioStats {
  totalValue: string
  totalGrowth: string
  bestPerforming: string
  lastUpdated: string
}

export function StatsCards() {
  const { token } = useAuth()
  const [stats, setStats] = useState<PortfolioStats>({
    totalValue: "$0.00",
    totalGrowth: "0%",
    bestPerforming: "Loading...",
    lastUpdated: "Never",
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (token) {
      fetchStats()
      // Set up real-time updates every 30 seconds
      const interval = setInterval(fetchStats, 30000)
      return () => clearInterval(interval)
    }
  }, [token])

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/portfolio/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      // Failed to fetch stats
    } finally {
      setIsLoading(false)
    }
  }

  const formatLastUpdated = (dateString: string) => {
    if (dateString === "Never") return "Never"
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`
    return date.toLocaleDateString()
  }

  const statsData = [
    {
      title: "Total Portfolio Value",
      value: isLoading ? "Loading..." : stats.totalValue,
      change: isLoading ? "..." : stats.totalGrowth,
      changeType: "positive" as const,
      icon: DollarSign,
      color: "from-green-400 to-emerald-500",
    },
    {
      title: "Monthly Growth",
      value: isLoading ? "Loading..." : stats.totalGrowth,
      change: "+4.3%",
      changeType: "positive" as const,
      icon: TrendingUp,
      color: "from-blue-400 to-cyan-500",
    },
    {
      title: "Best Performing",
      value: isLoading ? "Loading..." : stats.bestPerforming,
      change: "Top pick",
      changeType: "positive" as const,
      icon: Activity,
      color: "from-purple-400 to-pink-500",
    },
    {
      title: "Last Updated",
      value: isLoading ? "Loading..." : formatLastUpdated(stats.lastUpdated),
      change: "Real-time",
      changeType: "positive" as const,
      icon: Users,
      color: "from-orange-400 to-red-500",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => (
        <Card
          key={index}
          className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105"
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">{stat.title}</CardTitle>
            <div className={`w-8 h-8 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
              <stat.icon className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <p className="text-xs text-green-400 flex items-center mt-1">
              <span className="mr-1">↗</span>
              {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
