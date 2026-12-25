import { notFound, redirect } from "next/navigation"
import { cache } from "react"

import { getSession } from "@/lib/core/server"

const dashboardPaths = {
  customer: "/dashboard/customer",
  vendor: "/dashboard/vendor",
  admin: "/dashboard/admin",
}

// Reuse the session check when a layout and page render together.
const getDashboardSession = cache(getSession)

export async function requireDashboardUser(role) {
  const session = await getDashboardSession()

  if (!session?.user) redirect("/sign-in")

  const user = session.user
  if (user.isBlocked || !Object.hasOwn(dashboardPaths, user.role)) notFound()
  if (role && user.role !== role) redirect(dashboardPaths[user.role])

  return user
}

export async function redirectToDashboard() {
  const user = await requireDashboardUser()
  redirect(dashboardPaths[user.role])
}
