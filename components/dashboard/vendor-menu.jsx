"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { menuCategories } from "@/lib/home-menu"
import { formatMenuPrice } from "@/lib/utils"

import DashboardAction from "./dashboard-action"
import {
  cardClass,
  dashboardRequest,
  DashboardTitle,
  DataMessage,
  formatDate,
  inputClass,
  outlineClass,
  Photo,
  primaryClass,
  selectClass,
  StatusBadge,
  uploadPhoto,
  useDashboardData,
} from "./dashboard-data"

const categories = menuCategories.map((category) => category.name)
const itemFields = {
  itemName: { label: "Item Name", maxLength: 100 },
  price: {
    label: "Price (৳)",
    type: "number",
    min: "0.01",
    max: "100000",
    step: "0.01",
  },
  location: { label: "Location (area / city)", maxLength: 100 },
}

export function VendorMenu() {
  const { data, error, refresh } = useDashboardData("vendor/items")

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DashboardTitle
          title="My Menu Items"
          description="Manage your menu, availability, and approval status."
        />
        <Link
          href="/dashboard/vendor/add-item"
          className={buttonVariants({ className: primaryClass })}
        >
          Add Menu Item
        </Link>
      </div>
      {error || !data ? <DataMessage error={error} refresh={refresh} /> : null}
      {data?.length === 0 && (
        <DataMessage>
          No menu items yet. Add your first one to get started.
        </DataMessage>
      )}
      {data?.map((item) => (
        <Card
          key={item._id}
          className={`${cardClass} sm:flex-row sm:items-center`}
        >
          <Photo
            src={item.images?.[0]}
            alt={item.itemName}
            className="h-16 w-24 rounded-lg"
          />
          <div className="min-w-0 flex-1">
            <h2 className="font-bold">{item.itemName}</h2>
            <p className="text-sm text-[#75645c]">
              {item.category} · {formatMenuPrice(item.price)} ·{" "}
              {formatDate(item.createdAt)}
            </p>
          </div>
          <StatusBadge
            status={
              item.status === "approved" && item.active === false
                ? "inactive"
                : item.status
            }
          />
          <div className="flex flex-wrap gap-2">
            <Link
              href={`/dashboard/vendor/items/${item._id}/edit`}
              className={buttonVariants({
                variant: "outline",
                className: outlineClass,
              })}
            >
              Edit
            </Link>
            {["approved", "inactive"].includes(item.status) && (
              <DashboardAction
                path={`vendor/items/${item._id}/availability`}
                body={{
                  active: item.status !== "approved" || item.active === false,
                }}
                refresh={refresh}
              >
                {item.status === "approved" && item.active !== false
                  ? "Make inactive"
                  : "Activate"}
              </DashboardAction>
            )}
            <DashboardAction
              path={`vendor/items/${item._id}`}
              method="DELETE"
              refresh={refresh}
              confirm
            >
              Delete
            </DashboardAction>
          </div>
        </Card>
      ))}
    </>
  )
}

export function MenuItemForm({ item }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const editing = Boolean(item)
  const hasImages = Boolean(item?.images?.length)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const photo = form.get("photo")
    if (!hasImages && !photo?.size) {
      setError("Choose an image for this menu item.")
      return
    }
    setBusy(true)
    setError("")
    try {
      const images = photo?.size ? [await uploadPhoto(photo)] : undefined
      form.delete("photo")
      const fields = Object.fromEntries(form)
      await dashboardRequest(
        editing ? `vendor/items/${item._id}` : "vendor/items",
        editing ? "PATCH" : "POST",
        { ...fields, images }
      )
      toast.add({ title: "Menu item submitted for review.", type: "success" })
      router.push("/dashboard/vendor/items")
    } catch (error) {
      setError(error.message)
      toast.add({ title: error.message, type: "error" })
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <DashboardTitle
        title={editing ? "Edit Menu Item" : "Add Menu Item"}
        description="New items and edits are reviewed before they appear on the menu."
      />
      <Card className={`${cardClass} max-w-3xl`}>
        <form onSubmit={handleSubmit} className="grid gap-4">
          {Object.entries(itemFields).map(([name, { label, ...props }]) => (
            <div key={name} className="grid gap-2">
              <Label htmlFor={name}>{label}</Label>
              <Input
                id={name}
                name={name}
                className={inputClass}
                defaultValue={item?.[name]}
                required
                {...props}
              />
            </div>
          ))}
          <div className="grid gap-2">
            <Label htmlFor="category">Category</Label>
            <select
              name="category"
              id="category"
              defaultValue={item?.category || ""}
              className={selectClass}
              required
            >
              <option value="" disabled>
                Choose a category
              </option>
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              required
              maxLength={1500}
              defaultValue={item?.description}
              className="min-h-24 border-[#eadacc]! bg-white! text-[#261c18]"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="photo">
              {hasImages ? "Replace item image (optional)" : "Item image"}
            </Label>
            {hasImages && (
              <div className="flex flex-wrap gap-2">
                {item.images.map((url) => (
                  <Photo src={url} alt={item.itemName} key={url} />
                ))}
              </div>
            )}
            <Input
              id="photo"
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              aria-describedby="photo-help"
              required={!hasImages}
              className={inputClass}
            />
            <p id="photo-help" className="text-xs text-[#75645c]">
              JPEG, PNG, WebP, or GIF. Maximum size: 5 MB.
            </p>
          </div>
          {error && (
            <p role="alert" className="text-sm text-red-800">
              {error}
            </p>
          )}
          <Button
            type="submit"
            disabled={busy}
            className={`${primaryClass} w-fit`}
          >
            {busy ? "Saving…" : editing ? "Save changes" : "Submit for review"}
          </Button>
        </form>
      </Card>
    </>
  )
}

export function EditMenuItem({ itemId }) {
  const { data, error, refresh } = useDashboardData(`vendor/items/${itemId}`)
  if (!data || error) return <DataMessage error={error} refresh={refresh} />
  return <MenuItemForm item={data} />
}
