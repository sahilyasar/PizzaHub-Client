import { requestDashboard } from "@/lib/dashboard-api"

export async function POST(request) {
  const origin = new URL(process.env.BETTER_AUTH_URL || request.url).origin
  if (request.headers.get("origin") !== origin) {
    return Response.json({ message: "Request origin is not allowed." }, { status: 403 })
  }

  const response = await requestDashboard("vendor/subscription/checkout", request.headers, {
    method: "POST",
    body: "{}",
  })
  if (!response.ok) return response

  const { url } = await response.json()
  const checkoutUrl = typeof url === "string" ? URL.parse(url) : null
  if (checkoutUrl?.origin !== "https://checkout.stripe.com") {
    return Response.json({ message: "Stripe did not return a Checkout link." }, { status: 502 })
  }

  return Response.redirect(checkoutUrl, 303)
}
