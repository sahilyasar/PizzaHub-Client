import Image from "next/image"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { menuCategories } from "@/lib/home-menu"
import { formatMenuPrice } from "@/lib/utils"

function MenuCard({ item }) {
  return (
    <Card className="gap-2.5 rounded-2xl border border-[#eadacc] bg-white p-2.5 text-[#261c18] ring-0 sm:p-3">
      {item.images?.[0] && (
        <div className="relative aspect-[5/4] overflow-hidden rounded-xl md:aspect-[2.16/1]">
          <Image
            src={item.images[0]}
            alt={item.itemName}
            fill
            unoptimized
            sizes="(max-width: 1023px) 50vw, 420px"
            className="object-cover"
          />
        </div>
      )}
      <Badge className="h-auto! rounded-md! bg-transparent! p-0 text-[10px] font-medium text-[#af301b]! md:bg-[#f9e9da]! md:px-2 md:py-1.5 md:text-xs">
        {item.category}
      </Badge>
      <h3 className="text-base leading-tight font-bold md:text-[22px]">
        {item.itemName}
      </h3>
      <p className="text-[11px] text-[#75645c] md:text-[13px]">
        {item.vendorName} · {item.location}
        {item.premium && (
          <span className="hidden lg:inline"> · Premium vendor</span>
        )}
      </p>
      <strong className="mt-auto text-lg text-[#c63c23] md:text-xl">
        {formatMenuPrice(item.price)}
      </strong>
      <Link
        href={`/menu/${item._id}`}
        aria-label={`View details for ${item.itemName}`}
        className={buttonVariants({
          variant: "outline",
          className:
            "h-11 w-full border-[#eadacc]! bg-white! font-bold text-[#261c18]! hover:bg-[#fff8ee]!",
        })}
      >
        View details
      </Link>
    </Card>
  )
}

async function getFeaturedItems(category) {
  try {
    const server = process.env.PIZZAHUB_SERVER_URL || "http://localhost:8000"
    const url = new URL("/api/menu", server)
    url.searchParams.set("featured", "true")
    if (category) url.searchParams.set("category", category)
    const response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return null
    const items = await response.json()
    return Array.isArray(items) ? items : null
  } catch {
    return null
  }
}

export default async function FeaturedMenu({ searchParams }) {
  const { category } = await searchParams
  const selectedCategory = menuCategories.find(
    (entry) => entry.name === category
  )?.name
  const featuredItems = await getFeaturedItems(selectedCategory)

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
          {menuCategories.map((category) => (
            <Link
              className="rounded-2xl border border-[#eadacc] bg-white p-1.5 hover:ring-2 hover:ring-[#c63c23] aria-[current=true]:ring-2 aria-[current=true]:ring-[#c63c23] md:p-2.5"
              href={{
                pathname: "/",
                query: { category: category.name },
                hash: "featured",
              }}
              key={category.name}
              aria-current={
                selectedCategory === category.name ? "true" : undefined
              }
            >
              <div className="relative aspect-[1.48/1] overflow-hidden rounded-lg">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 33vw, 200px"
                  className="object-cover"
                />
              </div>
              <span className="mt-1.5 block text-xs leading-tight font-bold md:text-sm">
                {category.name}
              </span>
            </Link>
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
            <Link
              href="/#featured"
              className={buttonVariants({
                variant: "outline",
                className: "border-[#eadacc]! bg-white! text-[#261c18]",
              })}
            >
              Show all
            </Link>
          )}
        </div>
        {featuredItems?.length ? (
          <div className="mt-5 grid grid-cols-2 gap-3 md:gap-5 lg:mt-9 lg:grid-cols-3">
            {featuredItems.map((item) => (
              <MenuCard item={item} key={item._id} />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-2xl border border-[#eadacc] bg-white p-5 text-sm text-[#75645c]">
            {featuredItems
              ? "No featured items available yet."
              : "The menu is unavailable right now. Try again later."}
          </p>
        )}
      </section>
    </>
  )
}
