import { notFound } from "next/navigation"

import PaymentResult from "@/components/dashboard/payment-result"
import { requireDashboardUser } from "@/lib/dashboard-session"

export default async function PaymentPage({ params }) {
  await requireDashboardUser("vendor")
  const { result } = await params
  if (!["success", "cancel"].includes(result)) notFound()
  return <PaymentResult success={result === "success"} />
}
