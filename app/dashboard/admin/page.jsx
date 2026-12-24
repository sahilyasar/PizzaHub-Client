import DashboardOverview from "@/components/dashboard/dashboard-overview"
import { requireDashboardUser } from "@/lib/dashboard-session"

export default async function AdminOverview() {
  const user = await requireDashboardUser("admin")
  return <DashboardOverview role={user.role} name={user.name} />
}
