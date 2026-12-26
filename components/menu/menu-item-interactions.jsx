"use client"

import Image from "next/image"
import { useState } from "react"

import {
  dashboardRequest,
  outlineClass,
} from "@/components/dashboard/dashboard-data"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export function MenuGallery({ images, name }) {
  const [selected, setSelected] = useState(0)
  const image = images[selected]

  return (
    <div className="space-y-3">
      <div className="relative grid aspect-[3/2] place-items-center overflow-hidden rounded-xl bg-[#f9e9da]">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            unoptimized
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <p className="text-sm text-[#75645c]">No photo available</p>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className="relative aspect-[3/2] w-24 overflow-hidden rounded-lg border border-[#eadacc] aria-pressed:ring-2 aria-pressed:ring-[#c63c23]"
            >
              <Image
                src={image}
                alt=""
                fill
                unoptimized
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function FavoriteButton({ itemId, initiallySaved }) {
  const [saved, setSaved] = useState(Boolean(initiallySaved))
  const [busy, setBusy] = useState(false)

  async function toggleFavorite() {
    setBusy(true)
    try {
      const result = await dashboardRequest(
        `customer/favorites/${itemId}`,
        "PATCH",
        { saved: !saved }
      )
      setSaved(!saved)
      toast.add({ title: result.message, type: "success" })
    } catch (error) {
      toast.add({ title: error.message, type: "error" })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      className={`${outlineClass} h-11 w-full`}
      disabled={busy}
      onClick={toggleFavorite}
    >
      {saved ? "Remove from favorites" : "Add to favorites"}
    </Button>
  )
}
