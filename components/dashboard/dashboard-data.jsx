"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { toast } from "@/components/ui/toast"

export const cardClass =
  "gap-4 rounded-2xl border border-[#eadacc] bg-white p-5 text-[#261c18] ring-0"
export const inputClass =
  "h-10 border-[#eadacc]! bg-white! text-[#261c18] placeholder:text-stone-500!"
export const selectClass =
  "h-10 rounded-lg border border-[#eadacc] bg-white px-3 text-sm text-[#261c18]"
export const primaryClass =
  "bg-[#c63c23]! font-bold! text-white! hover:bg-red-800!"
export const outlineClass =
  "border-[#eadacc]! bg-white! text-[#261c18]! hover:bg-[#fff8ee]!"

export async function dashboardRequest(path, method = "GET", body, signal) {
  const form = body instanceof FormData
  const response = await fetch(`/api/dashboard/${path}`, {
    method,
    headers: form || !body ? undefined : { "Content-Type": "application/json" },
    body: form ? body : body ? JSON.stringify(body) : undefined,
    signal,
  })
  const result = await response.json()
  if (!response.ok)
    throw new Error(result.message || "Could not complete this request.")
  return result
}

export function useDashboardData(path) {
  const [data, setData] = useState(null)
  const [error, setError] = useState("")
  const [version, setVersion] = useState(0)

  function refresh() {
    setVersion((current) => current + 1)
  }

  useEffect(() => {
    const controller = new AbortController()
    dashboardRequest(path, "GET", undefined, controller.signal)
      .then((result) => {
        setData(result)
        setError("")
      })
      .catch((error) => {
        if (!controller.signal.aborted) setError(error.message)
      })

    return () => controller.abort()
  }, [path, version])

  return { data, error, refresh }
}

export function DashboardTitle({ title, description }) {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      {description && (
        <p className="mt-1 text-sm text-[#75645c]">{description}</p>
      )}
    </div>
  )
}

export function DataMessage({ error, refresh, children = "Loading…" }) {
  return (
    <Card className={cardClass}>
      <p
        role={error ? "alert" : "status"}
        className={error ? "text-sm text-red-800" : "text-sm text-[#75645c]"}
      >
        {error || children}
      </p>
      {error && refresh && (
        <Button
          variant="outline"
          className={`${outlineClass} w-fit`}
          onClick={refresh}
        >
          Try again
        </Button>
      )}
    </Card>
  )
}

export function Photo({ src, alt, className = "h-12 w-16 rounded-lg" }) {
  if (!src) return null
  return (
    <Image
      unoptimized
      src={src}
      alt={alt}
      width={640}
      height={480}
      className={`${className} shrink-0 object-cover`}
    />
  )
}

export function StatusBadge({ status }) {
  const colors = {
    pending: "bg-[#fff0d4]! text-[#7c4200]!",
    approved: "bg-[#e3f3e9]! text-[#185c3b]!",
    accepted: "bg-[#e3f3e9]! text-[#185c3b]!",
    paid: "bg-[#e3f3e9]! text-[#185c3b]!",
    rejected: "bg-[#fae8e5]! text-[#a52d20]!",
  }
  return (
    <Badge
      className={`capitalize ${colors[status] || "bg-stone-100! text-stone-700!"}`}
    >
      {status || "Unknown"}
    </Badge>
  )
}

export function formatDate(value) {
  if (!value) return "—"
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

export async function uploadPhoto(file) {
  const form = new FormData()
  form.set("image", file)
  const result = await dashboardRequest("upload", "POST", form)
  return result.url
}

export async function runAction(path, method, body, refresh) {
  try {
    const result = await dashboardRequest(path, method, body)
    toast.add({ title: result.message || "Changes saved.", type: "success" })
    refresh?.()
  } catch (error) {
    toast.add({ title: error.message, type: "error" })
  }
}
