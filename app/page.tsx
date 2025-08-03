import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { LandingPage } from "@/components/landing/landing-page"

export default async function Home() {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth-token")

  if (token) {
    redirect("/dashboard")
  }

  return <LandingPage />
}
