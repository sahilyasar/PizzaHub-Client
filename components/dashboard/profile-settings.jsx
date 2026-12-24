"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

import {
  cardClass,
  dashboardRequest,
  DashboardTitle,
  DataMessage,
  inputClass,
  Photo,
  primaryClass,
  uploadPhoto,
  useDashboardData,
} from "./dashboard-data"

export default function ProfileSettings() {
  const router = useRouter()
  const { data, error, refresh } = useDashboardData("profile")
  const [busy, setBusy] = useState(false)
  const [saveError, setSaveError] = useState("")

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const file = form.get("photo")
    setBusy(true)
    setSaveError("")
    try {
      let image = form.get("image").trim()
      if (file?.size) image = await uploadPhoto(file)
      await dashboardRequest("profile", "PATCH", {
        name: form.get("name"),
        image,
        businessName: form.get("businessName"),
      })
      await authClient.getSession({ query: { disableCookieCache: true } })
      toast.add({ title: "Profile saved.", type: "success" })
      refresh()
      router.refresh()
    } catch (error) {
      setSaveError(error.message)
      toast.add({ title: error.message, type: "error" })
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <DashboardTitle
        title="Profile Settings"
        description="Update your name and profile photo."
      />
      {!data || error ? (
        <DataMessage error={error} refresh={refresh} />
      ) : (
        <Card className={`${cardClass} max-w-2xl`}>
          <form
            key={`${data.name}-${data.image}-${data.businessName}`}
            onSubmit={handleSubmit}
            className="grid gap-4"
          >
            <Photo src={data.image} alt="" className="size-16 rounded-full" />
            <div className="grid gap-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                name="name"
                required
                maxLength={100}
                defaultValue={data.name}
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                value={data.email}
                className={inputClass}
                readOnly
              />
            </div>
            {data.role === "vendor" && (
              <div className="grid gap-2">
                <Label htmlFor="businessName">Restaurant name</Label>
                <Input
                  id="businessName"
                  name="businessName"
                  maxLength={100}
                  defaultValue={data.businessName}
                  className={inputClass}
                />
              </div>
            )}
            <div className="grid gap-2">
              <Label htmlFor="image">Profile photo URL</Label>
              <Input
                id="image"
                name="image"
                type="url"
                defaultValue={data.image || ""}
                className={inputClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="photo">Or upload a profile photo</Label>
              <Input
                id="photo"
                name="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className={inputClass}
              />
            </div>
            {saveError && (
              <p role="alert" className="text-sm text-red-800">
                {saveError}
              </p>
            )}
            <Button
              type="submit"
              disabled={busy}
              className={`${primaryClass} w-fit`}
            >
              {busy ? "Saving…" : "Save profile"}
            </Button>
          </form>
        </Card>
      )}
    </>
  )
}
