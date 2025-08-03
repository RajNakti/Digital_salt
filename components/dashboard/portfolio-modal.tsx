"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { PortfolioChart } from "./portfolio-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, Percent, Calendar, RefreshCw } from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"

interface PortfolioModalProps {
  isOpen: boolean
  onClose: () => void
}

type Tenure = "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Yearly"

interface PortfolioStats {
  totalValue: string
  totalGrowth: string
  bestPerforming: string
  lastUpdated: string
}

export function PortfolioModal({ isOpen, onClose }: PortfolioModalProps) {
  const { token } = useAuth()
  const [selectedTenure, setSelectedTenure] = useState<Tenure>("Daily")
  const [chartData, setChartData] = useState([])
  const [stats, setStats] = useState<PortfolioStats>({
    totalValue: "$0.00",
    totalGrowth: "0%",
    bestPerforming: "Loading...",
    lastUpdated: "Never",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const tenures: Tenure[] = ["Daily", "Weekly", "Monthly", "Quarterly", "Yearly"]

  useEffect(() => {
    if (isOpen && token) {
      fetchChartData(selectedTenure)
      fetchStats()

      // Set up real-time updates every 30 seconds
      const interval = setInterval(() => {
        fetchChartData(selectedTenure)
        fetchStats()
      }, 30000)

      return () => clearInterval(interval)
    }
  }, [isOpen, selectedTenure, token])

  const fetchChartData = async (tenure: Tenure) => {
    if (!token) return

    setIsLoading(true)
    try {
      const response = await fetch(`/api/portfolio?tenure=${tenure}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setChartData(data)
      }
    } catch (error) {
      console.error("Failed to fetch chart data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchStats = async () => {
    if (!token) return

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
      console.error("Failed to fetch stats:", error)
    }
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await Promise.all([fetchChartData(selectedTenure), fetchStats()])
    setIsRefreshing(false)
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-900 to-purple-900 border-white/20">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-white flex items-center justify-between">
            <div className="flex items-center">
              <TrendingUp className="h-6 w-6 mr-2 text-cyan-400" />
              Portfolio Performance Analytics
              <Button
                onClick={handleRefresh}
                disabled={isRefreshing}
                variant="outline"
                size="sm"
                className="ml-6 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-300 flex items-center">
                  <DollarSign className="h-4 w-4 mr-1" />
                  Total Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-white">{stats.totalValue}</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-300 flex items-center">
                  <Percent className="h-4 w-4 mr-1" />
                  Growth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p
                  className={`text-2xl font-bold ${stats.totalGrowth.startsWith("+") ? "text-green-400" : stats.totalGrowth.startsWith("-") ? "text-red-400" : "text-white"}`}
                >
                  {stats.totalGrowth}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-300 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Best Performing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-bold text-cyan-400">{stats.bestPerforming}</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-gray-300 flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  Last Updated
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-bold text-white">{formatLastUpdated(stats.lastUpdated)}</p>
              </CardContent>
            </Card>
          </div>

          {/* Tenure Selection */}
          <div className="flex flex-wrap gap-2">
            {tenures.map((tenure) => (
              <Button
                key={tenure}
                variant={selectedTenure === tenure ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTenure(tenure)}
                className={
                  selectedTenure === tenure
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-0"
                    : "bg-white/10 border-white/20 text-white hover:bg-white/20"
                }
              >
                {tenure}
              </Button>
            ))}
          </div>

          {/* Chart */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                {selectedTenure} Performance Overview
                <div className="flex items-center text-sm text-gray-300">
                  <div
                    className={`w-2 h-2 rounded-full mr-2 ${isLoading ? "bg-yellow-400 animate-pulse" : "bg-green-400"}`}
                  ></div>
                  {isLoading ? "Loading..." : "Live Data"}
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
                  </div>
                ) : (
                  <PortfolioChart data={chartData} tenure={selectedTenure} />
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
