import DashboardSidebar, {
  DashboardBreadcrumb,
  MobileDashboardSidebar,
} from "@/components/dashboard/dashboard-sidebar"
import ProfileMenu from "@/components/home/profile-menu"
import { requireDashboardUser } from "@/lib/dashboard-session"

export const metadata = { title: "Dashboard | PizzaHub" }

export default async function DashboardLayout({ children }) {
  const user = await requireDashboardUser()
  const roleName = user.role.charAt(0).toUpperCase() + user.role.slice(1)
  const profile = {
    name: user.name,
    email: user.email,
    image: user.image,
    role: user.role,
  }

  return (
    <div className="min-h-screen bg-[#f3efeb] lg:grid lg:grid-cols-[244px_minmax(0,1fr)]">
      <DashboardSidebar role={user.role} roleName={roleName} />
      <div className="min-w-0">
        <header className="flex min-h-14 items-center gap-3 border-b border-[#eadacc] bg-white px-4 py-2 sm:px-6 lg:px-8">
          <MobileDashboardSidebar role={user.role} roleName={roleName} />
          <DashboardBreadcrumb role={user.role} roleName={roleName} />
          <div className="ml-auto">
            <ProfileMenu user={profile} inDashboard />
          </div>
        </header>
        <main className="space-y-6 px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
