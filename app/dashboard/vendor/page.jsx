import DashboardOverview from "@/components/dashboard/dashboard-overview"
import { requireDashboardUser } from "@/lib/dashboard-session"

export default async function VendorOverview() {
  const user = await requireDashboardUser("vendor")
  return <DashboardOverview role={user.role} name={user.name} />
}
