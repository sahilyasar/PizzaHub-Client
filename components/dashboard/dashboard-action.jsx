"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { outlineClass, runAction } from "./dashboard-data"

export default function DashboardAction({
  children,
  path,
  method = "PATCH",
  body,
  refresh,
  confirm = false,
}) {
  const [busy, setBusy] = useState(false)
  const [confirming, setConfirming] = useState(false)

  async function handleClick() {
    setBusy(true)
    await runAction(path, method, body, refresh)
    setBusy(false)
    setConfirming(false)
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        type="button"
        variant="outline"
        className={outlineClass}
        disabled={busy}
        onClick={
          confirm && !confirming ? () => setConfirming(true) : handleClick
        }
      >
        {busy
          ? "Working…"
          : confirming
            ? `Confirm ${children.toLowerCase()}`
            : children}
      </Button>
      {confirming && (
        <Button
          type="button"
          variant="ghost"
          disabled={busy}
          onClick={() => setConfirming(false)}
        >
          Keep it
        </Button>
      )}
    </div>
  )
}
