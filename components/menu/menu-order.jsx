import Image from "next/image"
import Link from "next/link"

import { Card } from "@/components/ui/card"
import { formatMenuPrice } from "@/lib/utils"

import OrderForm from "./order-form"

export default function MenuOrder({ item, customerName }) {
  return (
    <section aria-labelledby="order-title" className="space-y-6">
      <Link
        href={`/menu/${item._id}`}
        className="text-sm font-medium text-[#a52d20] hover:underline"
      >
        Back to item details
      </Link>
      <header>
        <h1
          id="order-title"
          className="text-3xl font-bold tracking-tight lg:text-4xl"
        >
          Schedule your order
        </h1>
        <p className="mt-2 text-sm text-[#75645c]">
          Confirm your delivery details below.
        </p>
      </header>

      <div className="grid items-start gap-5 md:grid-cols-[2fr_1fr]">
        <Card className="gap-4 border border-[#eadacc] bg-white p-5 text-[#261c18] ring-0 md:p-7">
          <h2 className="text-xl font-bold">Delivery details</h2>
          <p className="text-sm text-[#75645c]">
            Customer: {customerName} · Vendor: {item.vendorName}
          </p>
          <OrderForm itemId={item._id} />
        </Card>
        <Card className="gap-3 border border-[#eadacc] bg-white p-5 text-[#261c18] ring-0">
          <h2 className="text-lg font-bold">Order summary</h2>
          {item.images?.[0] && (
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src={item.images[0]}
                alt={item.itemName}
                fill
                unoptimized
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <p className="font-bold">{item.itemName}</p>
          <p className="text-sm text-[#75645c]">{item.vendorName}</p>
          <strong className="border-t border-[#eadacc] pt-3 text-lg text-[#c63c23]">
            {formatMenuPrice(item.price)}
          </strong>
        </Card>
      </div>
    </section>
  )
}
