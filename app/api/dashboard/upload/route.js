import { auth } from "@/lib/auth"

export async function POST(request) {
  const origin = new URL(process.env.BETTER_AUTH_URL || request.url).origin
  if (request.headers.get("origin") !== origin) {
    return Response.json(
      { message: "Request origin is not allowed." },
      { status: 403 }
    )
  }
  const session = await auth.api.getSession({
    headers: request.headers,
    query: { disableCookieCache: true },
  })
  if (!session?.user)
    return Response.json(
      { message: "Sign in to upload an image." },
      { status: 401 }
    )
  if (
    session.user.isBlocked ||
    !["vendor", "customer", "admin"].includes(session.user.role)
  ) {
    return Response.json(
      { message: "You cannot upload images." },
      { status: 403 }
    )
  }

  const key = process.env.IMGBB_API_KEY
  if (!key)
    return Response.json(
      { message: "Image uploads are currently unavailable." },
      { status: 503 }
    )

  try {
    const maxSize = 5 * 1024 * 1024
    if (Number(request.headers.get("content-length")) > maxSize + 16384) {
      return Response.json(
        { message: "Choose an image under 5 MB." },
        { status: 413 }
      )
    }
    const form = await request.formData()
    const image = form.get("image")
    if (
      !(image instanceof File) ||
      !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(
        image.type
      ) ||
      image.size > maxSize ||
      image.size === 0
    ) {
      return Response.json(
        { message: "Choose a JPEG, PNG, WebP, or GIF image under 5 MB." },
        { status: 400 }
      )
    }
    const upload = new FormData()
    upload.set("image", image)
    const url = new URL("https://api.imgbb.com/1/upload")
    url.searchParams.set("key", key)
    const response = await fetch(url, {
      method: "POST",
      body: upload,
      signal: AbortSignal.timeout(20000),
    })
    const result = await response.json()
    if (!response.ok || !result.success || !result.data?.url) {
      return Response.json(
        { message: "Image upload failed. Try again." },
        { status: 502 }
      )
    }
    return Response.json({ url: result.data.url })
  } catch {
    return Response.json(
      { message: "Image upload failed. Try again." },
      { status: 502 }
    )
  }
}
