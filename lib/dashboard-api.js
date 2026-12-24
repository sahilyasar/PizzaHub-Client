import { auth } from "@/lib/auth"

export async function requestDashboard(path, headers, options = {}) {
  let token
  try {
    const session = await auth.api.getSession({ headers, query: { disableCookieCache: true } })
    if (!session?.user) return Response.json({ message: "Sign in to continue." }, { status: 401 })
    if (session.user.isBlocked) return Response.json({ message: "Your account is blocked." }, { status: 403 })
    const result = await auth.api.getToken({ headers })
    token = result.token
    if (!token) return Response.json({ message: "Sign in to continue." }, { status: 401 })
  } catch {
    return Response.json({ message: "Could not verify your session. Try again." }, { status: 503 })
  }

  try {
    const server = process.env.PIZZAHUB_SERVER_URL || "http://localhost:8000"
    return await fetch(new URL(`/api/${path}`, server), {
      ...options,
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    })
  } catch {
    return Response.json({ message: "Could not reach the PizzaHub server. Try again." }, { status: 503 })
  }
}
