import { redirect } from "next/navigation"

export default async function SuccessPage({ searchParams }) {
  const { session_id: sessionId } = await searchParams
  const query =
    typeof sessionId === "string"
      ? `?${new URLSearchParams({ session_id: sessionId })}`
      : ""
  redirect(`/payment/success${query}`)
}
