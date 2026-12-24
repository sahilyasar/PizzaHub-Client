"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import { formatMenuPrice } from "@/lib/utils"

import DashboardAction from "./dashboard-action"
import {
  cardClass,
  dashboardRequest,
  DashboardTitle,
  DataMessage,
  inputClass,
  Photo,
  primaryClass,
  useDashboardData,
} from "./dashboard-data"

function OrderForm({ itemId }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setBusy(true)
    setError("")
    try {
      await dashboardRequest("customer/orders", "POST", {
        itemId,
        ...Object.fromEntries(new FormData(form)),
      })
      toast.add({
        title: "Order placed. Check My Orders for updates.",
        type: "success",
      })
      form.reset()
    } catch (error) {
      setError(error.message)
      toast.add({ title: error.message, type: "error" })
    } finally {
      setBusy(false)
    }
  }

  return (
    <details>
      <summary className="cursor-pointer text-sm font-semibold text-[#a52d20]">
        Place order
      </summary>
      <form onSubmit={handleSubmit} className="mt-3 grid gap-2">
        <Label htmlFor={`date-${itemId}`}>Delivery date</Label>
        <Input
          id={`date-${itemId}`}
          name="deliveryDate"
          type="date"
          required
          className={inputClass}
        />
        <Label htmlFor={`address-${itemId}`}>Delivery address</Label>
        <Input
          id={`address-${itemId}`}
          name="deliveryAddress"
          maxLength={500}
          required
          className={inputClass}
        />
        <Label htmlFor={`message-${itemId}`}>Instructions (optional)</Label>
        <Input
          id={`message-${itemId}`}
          name="message"
          maxLength={500}
          className={inputClass}
        />
        {error && (
          <p role="alert" className="text-sm text-red-800">
            {error}
          </p>
        )}
        <Button
          type="submit"
          className={`${primaryClass} w-fit`}
          disabled={busy}
        >
          {busy ? "Submitting…" : "Request delivery"}
        </Button>
      </form>
    </details>
  )
}

export default function CustomerFavorites() {
  const { data, error, refresh } = useDashboardData("customer/favorites")
  const lists = data
    ? [
        ["Saved items", data.favorites, true],
        [
          "Discover pizzas",
          data.menu.filter(
            (item) => !data.favorites.some((saved) => saved._id === item._id)
          ),
          false,
        ],
      ]
    : []

  return (
    <>
      <DashboardTitle
        title="Favorites"
        description="Save pizzas you like and find them here again."
      />
      {error || !data ? <DataMessage error={error} refresh={refresh} /> : null}
      {lists.map(([title, items, saved]) => (
        <section key={title} className="space-y-3">
          <h2 className="text-xl font-bold">{title}</h2>
          {items.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <Card key={item._id} className={cardClass}>
                  <Photo
                    src={item.images?.[0]}
                    alt={item.itemName}
                    className="aspect-video h-auto w-full rounded-lg"
                  />
                  <div>
                    <h3 className="font-bold">{item.itemName}</h3>
                    <p className="text-sm text-[#75645c]">
                      {item.vendorName} · {formatMenuPrice(item.price)}
                    </p>
                  </div>
                  <DashboardAction
                    path={`customer/favorites/${item._id}`}
                    body={{ saved: !saved }}
                    refresh={refresh}
                  >
                    {saved ? "Remove" : "Save to favorites"}
                  </DashboardAction>
                  <OrderForm itemId={item._id} />
                </Card>
              ))}
            </div>
          ) : (
            <DataMessage>
              {saved
                ? "You haven’t saved any items yet."
                : "No new menu items are available here yet."}
            </DataMessage>
          )}
        </section>
      ))}
    </>
  )
}
