"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { toast } from "@/components/ui/toast"

import DashboardAction from "./dashboard-action"
import {
  cardClass,
  dashboardRequest,
  DashboardTitle,
  DataMessage,
  formatDate,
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
        description="Compare plans and manage your restaurant’s subscription."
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
                Current billing period ends {formatDate(data.expiresAt)}.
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
              <ul className="list-disc space-y-2 pl-5 text-sm text-[#75645c]">
                <li>Unlimited active menu items</li>
                <li>Premium restaurant badge</li>
                <li>Featured menu placement</li>
              </ul>
              {premium ? (
                <DashboardAction
                  path="vendor/subscription/cancel"
                  method="POST"
                  body={{}}
                  refresh={refresh}
                  confirm
                >
                  Cancel renewal
                </DashboardAction>
              ) : (
                <Button
                  className={primaryClass}
                  disabled={!data.checkoutEnabled || busy}
                  onClick={startCheckout}
                >
                  {busy ? "Opening checkout…" : "Upgrade to Premium"}
                </Button>
              )}
              {!data.checkoutEnabled && (
                <p className="text-sm text-[#75645c]">
                  Stripe checkout isn’t configured yet.
                </p>
              )}
            </Card>
          </div>
        </>
      )}
    </>
  )
}
