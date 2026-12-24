import DashboardOverview from "@/components/dashboard/dashboard-overview"
import { requireDashboardUser } from "@/lib/dashboard-session"

export default async function CustomerOverview() {
  const user = await requireDashboardUser("customer")
  return <DashboardOverview role={user.role} name={user.name} />
}
