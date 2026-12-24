import { requestDashboard } from "@/lib/dashboard-api"

async function handleRequest(request, { params }) {
  const { path } = await params
  if (!["admin", "vendor", "customer", "profile", "me", "overview", "menu"].includes(path[0])
    || path.some((part) => !/^[a-zA-Z0-9-]+$/.test(part))) {
    return Response.json({ message: "Dashboard endpoint not found." }, { status: 404 })
  }
  if (request.method !== "GET") {
    const origin = new URL(process.env.BETTER_AUTH_URL || request.url).origin
    if (request.headers.get("origin") !== origin) {
      return Response.json({ message: "Request origin is not allowed." }, { status: 403 })
    }
  }
  const body = ["POST", "PATCH"].includes(request.method) ? await request.text() : undefined
  const { search } = new URL(request.url)
  const response = await requestDashboard(`${path.join("/")}${search}`, request.headers, { method: request.method, body })
  return new Response(response.body, {
    status: response.status,
    headers: { "Content-Type": response.headers.get("content-type") || "application/json", "Cache-Control": "no-store" },
  })
}

export { handleRequest as GET, handleRequest as POST, handleRequest as PATCH, handleRequest as DELETE }
