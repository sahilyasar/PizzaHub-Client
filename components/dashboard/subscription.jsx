"use client"

import Link from "next/link"
import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { toast } from "@/components/ui/toast"

import DashboardAction from "./dashboard-action"
import {
  cardClass,
  dashboardRequest,
  DashboardTitle,
  DataMessage,
  formatDate,
  outlineClass,
  primaryClass,
  useDashboardData,
} from "./dashboard-data"

export default function Subscription() {
  const { data, error, refresh } = useDashboardData("vendor/subscription")
  const [busy, setBusy] = useState(false)
  const premium = data?.plan?.toLowerCase() === "premium"

  async function startCheckout() {
    setBusy(true)
    try {
      const result = await dashboardRequest(
        "vendor/subscription/checkout",
        "POST",
        {}
      )
      window.location.assign(result.url)
    } catch (error) {
      toast.add({ title: error.message, type: "error" })
      setBusy(false)
    }
  }

  return (
    <>
      <DashboardTitle
        title="Subscription"
        description="Compare plans and manage your restaurant’s Premium access."
      />
      {error || !data ? (
        <DataMessage error={error} refresh={refresh} />
      ) : (
        <>
          <Card className={cardClass}>
            <p>
              Current plan: <strong>{premium ? "Premium" : "Free"}</strong> ·{" "}
              {data.activeItems} active items
            </p>
            {data.expiresAt && (
              <p className="text-sm text-[#75645c]">
                {data.renews
                  ? "Current billing period ends"
                  : "Premium access ends"}{" "}
                {formatDate(data.expiresAt)}.
              </p>
            )}
          </Card>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className={cardClass}>
              <Badge className="bg-[#f9e9da]! text-[#af301b]!">Free</Badge>
              <h2 className="text-xl font-bold">Free plan</h2>
              <ul className="list-disc space-y-2 pl-5 text-sm text-[#75645c]">
                <li>Up to 3 active menu items</li>
                <li>Vendor dashboard</li>
                <li>Order management</li>
              </ul>
            </Card>
            <Card className={cardClass}>
              <Badge className="bg-[#f9e9da]! text-[#af301b]!">Premium</Badge>
              <h2 className="text-xl font-bold">Premium plan</h2>
              <p className="text-sm text-[#75645c]">
                One payment for {data.accessDays ?? 30} days of access. No
                automatic renewal.
              </p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-[#75645c]">
                <li>Unlimited active menu items</li>
                <li>Premium restaurant badge</li>
                <li>Featured menu placement</li>
              </ul>
              {premium && data.renews && (
                <DashboardAction
                  path="vendor/subscription/cancel"
                  method="POST"
                  body={{}}
                  refresh={refresh}
                  confirm
                >
                  Cancel renewal
                </DashboardAction>
              )}
              {!premium && (
                <Button
                  className={primaryClass}
                  disabled={!data.checkoutEnabled || busy}
                  onClick={startCheckout}
                >
                  {busy ? "Opening checkout…" : "Upgrade to Premium"}
                </Button>
              )}
              {!premium && data.hasCheckout && (
                <Link
                  href="/payment/success"
                  className={buttonVariants({
                    variant: "outline",
                    className: outlineClass,
                  })}
                >
                  Check payment
                </Link>
              )}
              {!data.checkoutEnabled && (
                <p className="text-sm text-[#75645c]">
                  Premium checkout is currently unavailable. Try again later.
                </p>
              )}
            </Card>
          </div>
        </>
      )}
    </>
  )
}
