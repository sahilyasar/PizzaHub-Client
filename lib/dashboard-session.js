import { headers } from "next/headers"
import { notFound, redirect } from "next/navigation"
import { cache } from "react"

import { auth } from "./auth.js"

const dashboardPaths = {
  customer: "/dashboard/customer",
  vendor: "/dashboard/vendor",
  admin: "/dashboard/admin",
}

// Reuse the session check when a layout and page render together.
const getSession = cache(async () => {
  return auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  })
})

export async function requireDashboardUser(role) {
  const session = await getSession()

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
