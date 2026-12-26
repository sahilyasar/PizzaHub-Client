"use client"

import { Card } from "@/components/ui/card"
import OrderForm from "@/components/menu/order-form"
import { formatMenuPrice } from "@/lib/utils"

import DashboardAction from "./dashboard-action"
import {
  cardClass,
  DashboardTitle,
  DataMessage,
  Photo,
  useDashboardData,
} from "./dashboard-data"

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
                  <details className="space-y-3">
                    <summary className="cursor-pointer text-sm font-semibold text-[#a52d20]">
                      Place order
                    </summary>
                    <OrderForm itemId={item._id} />
                  </details>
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
