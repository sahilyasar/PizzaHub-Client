import { redirectToDashboard } from "@/lib/dashboard-session"

export default async function DashboardPage() {
  await redirectToDashboard()
}
