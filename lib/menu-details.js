import "server-only"

import { headers } from "next/headers"
import { notFound, redirect } from "next/navigation"

import { getSession } from "@/lib/core/server"
import { requestDashboard } from "@/lib/dashboard-api"

export async function getMenuDetails(id, customerOnly = false) {
  if (!/^[a-f\d]{24}$/i.test(id)) notFound()

  const path = `/menu/${id}`
  const signIn = `/sign-in?${new URLSearchParams({
    next: customerOnly ? `${path}/order` : path,
  })}`
  const requestHeaders = await headers()
  const session = await getSession(requestHeaders)
  if (!session?.user) redirect(signIn)
  if (session.user.isBlocked) notFound()
  if (customerOnly && session.user.role !== "customer") redirect(path)

  const response = await requestDashboard(`menu/${id}`, requestHeaders)
  if (response.status === 401) redirect(signIn)
  if ([403, 404].includes(response.status)) notFound()
  if (!response.ok) throw new Error("Could not load this menu item.")
  return { item: await response.json(), user: session.user }
}
