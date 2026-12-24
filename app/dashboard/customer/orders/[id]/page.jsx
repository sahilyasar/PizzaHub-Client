import { notFound } from "next/navigation"

import { CustomerOrder } from "@/components/dashboard/dashboard-orders"
import { requireDashboardUser } from "@/lib/dashboard-session"

export default async function OrderDetailsPage({ params }) {
  await requireDashboardUser("customer")
  const { id } = await params
  if (!/^[a-f0-9]{24}$/i.test(id)) notFound()
  return <CustomerOrder orderId={id} />
}
