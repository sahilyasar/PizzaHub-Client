import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { formatMenuPrice } from "@/lib/utils"

import { FavoriteButton, MenuGallery } from "./menu-item-interactions"

export default function MenuItemDetails({ item, canOrder }) {
  return (
    <section aria-labelledby="item-title" className="space-y-8">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap gap-2 text-sm text-[#75645c]"
      >
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/#featured" className="hover:underline">
          Browse Menu
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{item.itemName}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-[1.07fr_1fr] lg:gap-10">
        <MenuGallery images={item.images ?? []} name={item.itemName} />
        <div className="flex flex-col items-start gap-4">
          <Badge className="bg-[#f9e9da]! text-[#a52d20]! uppercase">
            {item.category}
          </Badge>
          <h1
            id="item-title"
            className="text-3xl leading-tight font-bold tracking-tight lg:text-5xl"
          >
            {item.itemName}
          </h1>
          <p className="text-sm text-[#75645c]">
            {item.vendorName} · {item.location}
          </p>
          {item.premium && (
            <Badge className="bg-[#fbedd7]! text-[#935218]!">
              Premium vendor
            </Badge>
          )}
          <strong className="text-3xl text-[#c63c23]">
            {formatMenuPrice(item.price)}
          </strong>
          <p className="whitespace-pre-line text-[#75645c]">
            {item.description}
          </p>
          <div className="grid w-full gap-3 border-t border-[#eadacc] pt-4">
            <p className="text-sm font-medium text-[#246341]">
              Available for scheduled delivery
            </p>
            {canOrder ? (
              <>
                <Link
                  href={`/menu/${item._id}/order`}
                  className={buttonVariants({
                    className:
                      "h-11 w-full bg-[#c63c23]! font-bold text-white! hover:bg-red-800!",
                  })}
                >
                  Order now
                </Link>
                <FavoriteButton itemId={item._id} initiallySaved={item.saved} />
              </>
            ) : (
              <p className="text-sm text-[#75645c]">
                Only customer accounts can place orders.
              </p>
            )}
          </div>
        </div>
      </div>

      <section aria-labelledby="review-title" className="space-y-3">
        <h2 id="review-title" className="text-2xl font-bold">
          Customer reviews
        </h2>
        <p className="text-sm text-[#75645c]">
          See what other PizzaHub customers are saying.
        </p>
        <Card className="border border-[#eadacc] bg-white p-5 text-sm text-[#75645c] ring-0">
          No reviews yet.
        </Card>
      </section>
    </section>
  )
}
