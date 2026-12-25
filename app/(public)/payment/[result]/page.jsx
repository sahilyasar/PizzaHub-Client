import { notFound } from "next/navigation"

import PaymentResult from "@/components/dashboard/payment-result"
import { requireDashboardUser } from "@/lib/dashboard-session"

export default async function PaymentPage({ params, searchParams }) {
  await requireDashboardUser("vendor")
  const { result } = await params
  if (!["success", "cancel"].includes(result)) notFound()
  const { session_id: sessionId } = await searchParams
  return <PaymentResult success={result === "success"} sessionId={sessionId} />
}
