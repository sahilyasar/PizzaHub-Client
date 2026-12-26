"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

import { dashboardRequest, outlineClass } from "./dashboard-data"

export default function PaymentResult({ success, sessionId }) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!success) return
    const controller = new AbortController()
    dashboardRequest(
      "vendor/subscription/confirm",
      "POST",
      { sessionId },
      controller.signal
    )
      .then(({ active, pending }) => {
        if (pending) {
          setResult({
            title: "Payment processing",
            message:
              "We’re waiting for confirmation from Stripe. Check again in a moment.",
            retry: true,
          })
          return
        }
        setResult({
          title: "Payment confirmed",
          message: active
            ? "Your restaurant has Premium access."
            : "This payment was already verified and its Premium access has ended.",
        })
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setResult({
            title: "Payment not confirmed",
            message: error.message,
            retry: true,
          })
      })

    return () => controller.abort()
  }, [success, sessionId, attempt])

  const title = success
    ? (result?.title ?? "Checking your payment…")
    : "Payment cancelled"
  const message = success
    ? (result?.message ?? "We’re checking for confirmation from Stripe.")
    : "You can return to your subscription page at any time."

  return (
    <Card className="mx-auto max-w-lg items-center gap-4 border border-[#eadacc] bg-white p-8 text-center text-[#261c18] ring-0">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p role="status" className="text-sm text-[#75645c]">
        {message}
      </p>
      {result?.retry && (
        <Button
          variant="outline"
          className={outlineClass}
          onClick={() => {
            setResult(null)
            setAttempt((current) => current + 1)
          }}
        >
          Check again
        </Button>
      )}
      <Link
        href="/dashboard/vendor/subscription"
        className={buttonVariants({
          className: "bg-[#c63c23]! text-white! hover:bg-red-800!",
        })}
      >
        Back to Subscription
      </Link>
    </Card>
  )
}
