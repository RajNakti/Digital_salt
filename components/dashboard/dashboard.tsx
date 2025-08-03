"use client"

import { Header } from "./header"
import { UserCard } from "./user-card"
import { PortfolioModal } from "./portfolio-modal"
import { StatsCards } from "./stats-cards"
import { useState } from "react"

export function Dashboard() {
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      <main className="max-w-7xl mx-auto py-4 md:py-6 px-4 sm:px-6 lg:px-8">
        <div className="space-y-6 md:space-y-8">
          <StatsCards />
          <UserCard onViewPortfolio={() => setIsPortfolioOpen(true)} />
        </div>
      </main>
      <PortfolioModal isOpen={isPortfolioOpen} onClose={() => setIsPortfolioOpen(false)} />

      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-400/10 to-pink-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  )
}
