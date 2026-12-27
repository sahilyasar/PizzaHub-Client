"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

import {
  dashboardRequest,
  inputClass,
  primaryClass,
} from "@/components/dashboard/dashboard-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"

const textareaClass =
  "min-h-20 border-[#eadacc]! bg-white! text-[#261c18] placeholder:text-[#75645c]"

export default function OrderForm({ itemId }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    setBusy(true)
    setError("")
    try {
      const { id } = await dashboardRequest("customer/orders", "POST", {
        ...fields,
        itemId,
      })
      toast.add({
        title: "Order requested. Waiting for the restaurant to accept.",
        type: "success",
      })
      router.push(`/dashboard/customer/orders/${id}`)
    } catch (error) {
      setError(error.message)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor={`date-${itemId}`}>Delivery date</Label>
        <Input
          id={`date-${itemId}`}
          name="deliveryDate"
          type="date"
          required
          className={`${inputClass} scheme-light`}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`address-${itemId}`}>Delivery address</Label>
        <Textarea
          id={`address-${itemId}`}
          name="deliveryAddress"
          maxLength={500}
          required
          placeholder="House, road, area, city"
          className={textareaClass}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`message-${itemId}`}>
          Additional message (optional)
        </Label>
        <Textarea
          id={`message-${itemId}`}
          name="message"
          maxLength={500}
          placeholder="Any special instructions for the kitchen?"
          className={textareaClass}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-800">
          {error}
        </p>
      )}
      <Button
        type="submit"
        disabled={busy}
        className={`${primaryClass} h-11 w-full`}
      >
        {busy ? "Submitting…" : "Submit order request"}
      </Button>
      <p className="text-xs text-[#75645c]">
        The restaurant must accept your request to confirm your order.
      </p>
    </form>
  )
}
