"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { menuItems } from "@/lib/home-menu"
import { formatMenuPrice } from "@/lib/utils"

function MenuCard({ item }) {
  return (
    <Card className="gap-2.5 rounded-2xl border border-[#eadacc] bg-white p-2.5 text-[#261c18] ring-0 sm:p-3">
      <div className="relative aspect-[5/4] overflow-hidden rounded-xl md:aspect-[2.16/1]">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 1023px) 50vw, 420px"
          className="object-cover"
        />
      </div>
      <Badge className="h-auto! rounded-md! bg-transparent! p-0 text-[10px] font-medium text-[#af301b]! md:bg-[#f9e9da]! md:px-2 md:py-1.5 md:text-xs">
        {item.category}
      </Badge>
      <h3 className="text-base leading-tight font-bold md:text-[22px]">
        {item.name}
      </h3>
      <p className="text-[11px] text-[#75645c] md:text-[13px]">
        {item.vendor} · {item.location}
        {item.premium && (
          <span className="hidden lg:inline"> · Premium vendor</span>
        )}
      </p>
      <div className="mt-auto flex items-center gap-3">
        <strong className="text-lg text-[#c63c23] md:text-xl">
          {formatMenuPrice(item.price)}
        </strong>
        <span
          className="hidden text-[13px] text-[#75645c] md:inline"
          aria-label="Rating: 4.8 out of 5"
        >
          ★ 4.8
        </span>
      </div>
      <Link
        href={{ pathname: "/sign-in", query: { next: `/menu/${item.id}` } }}
        aria-label={`View details for ${item.name}`}
        className={buttonVariants({
          variant: "outline",
          className:
            "h-11 w-full border-[#eadacc]! bg-white! font-bold! text-[#261c18] hover:bg-[#fff8ee]!",
        })}
      >
        View details
      </Link>
    </Card>
  )
}

export default function FeaturedMenu() {
  const [selectedCategory, setSelectedCategory] = useState("")
  let featuredItems = menuItems

  if (selectedCategory) {
    featuredItems = menuItems.filter(
      (item) => item.category === selectedCategory
    )
  }

  return (
    <>
      <section aria-labelledby="categories-title">
        <h2
          id="categories-title"
          className="text-[30px] leading-tight font-bold tracking-tight lg:text-[32px]"
        >
          What are you craving?
        </h2>
        <p className="mt-2 hidden text-[#75645c] md:block">
          <span className="lg:hidden">Explore our six categories.</span>
          <span className="hidden lg:inline">
            Explore the menu, from classics to sweet endings.
          </span>
        </p>
        <div className="mt-4 grid grid-cols-3 items-start gap-2.5 md:gap-3 lg:grid-cols-6 lg:gap-4">
          {menuItems.map((item) => (
            <a
              className="rounded-2xl border border-[#eadacc] bg-white p-1.5 hover:ring-2 hover:ring-[#c63c23] aria-[current=true]:ring-2 aria-[current=true]:ring-[#c63c23] md:p-2.5"
              href="#featured"
              key={item.category}
              onClick={() => setSelectedCategory(item.category)}
              aria-current={
                selectedCategory === item.category ? "true" : undefined
              }
            >
              <div className="relative aspect-[1.48/1] overflow-hidden rounded-lg">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 33vw, 200px"
                  className="object-cover"
                />
              </div>
              <span className="mt-1.5 block text-xs leading-tight font-bold md:text-sm">
                {item.category}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section
        id="featured"
        className="scroll-mt-5"
        aria-labelledby="featured-title"
      >
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2
              id="featured-title"
              className="text-[30px] leading-tight font-bold tracking-tight lg:text-[32px]"
            >
              Featured favorites
            </h2>
            <p
              className="mt-2 text-sm text-[#75645c] md:text-base"
              aria-live="polite"
            >
              {selectedCategory || (
                <>
                  <span className="lg:hidden">
                    Fresh picks from local kitchens.
                  </span>
                  <span className="hidden lg:inline">
                    Fresh picks from approved local kitchens.
                  </span>
                </>
              )}
            </p>
          </div>
          {selectedCategory && (
            <Button
              variant="outline"
              className="border-[#eadacc]! bg-white! text-[#261c18]"
              onClick={() => setSelectedCategory("")}
            >
              Show all
            </Button>
          )}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 md:gap-5 lg:mt-9 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <MenuCard item={item} key={item.id} />
          ))}
        </div>
      </section>
    </>
  )
}
