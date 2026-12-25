import "server-only"

import { headers } from "next/headers"

import { auth } from "@/lib/auth"

export async function getSession(requestHeaders) {
  return auth.api.getSession({
    headers: requestHeaders ?? (await headers()),
    query: { disableCookieCache: true },
  })
}
