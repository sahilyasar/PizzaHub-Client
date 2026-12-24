"use client"

import { ArrowUpRight, Menu } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"

import { signOut } from "@/components/auth/sign-out"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const sidebarItems = {
  customer: ["My Orders", "Favorites", "Profile Settings"],
  vendor: [
    "My Menu Items",
    "Add Menu Item",
    "Customer Orders",
    "Subscription",
    "Profile Settings",
  ],
  admin: ["Manage Users", "Manage Menu Items", "Transactions"],
}

function SidebarContent({ role, roleName, closeMenu }) {
  const router = useRouter()
  const pathname = usePathname()
  const overview = `/dashboard/${role}`

  return (
    <>
      <Link href="/" className="text-2xl font-bold text-white">
        PizzaHub.
      </Link>
      <p className="mt-4 text-sm text-[#dfcec2]">{roleName} workspace</p>

      <nav
        aria-label={`${roleName} dashboard`}
        className="mt-4 grid gap-3 border-t border-[#58443b] pt-5 text-sm font-medium"
      >
        <Link
          href={overview}
          onClick={closeMenu}
          aria-current={pathname === overview ? "page" : undefined}
          className="rounded-lg px-3 py-3 text-white hover:bg-white/10 aria-[current=page]:bg-[#c63c23]"
        >
          Overview
        </Link>
        {sidebarItems[role].map((label) => (
          <span
            key={label}
            aria-disabled="true"
            title="Coming soon"
            className="px-3 py-3 text-[#c8b7ad]"
          >
            {label}
          </span>
        ))}
      </nav>

      <div className="mt-10 grid justify-items-start gap-4 text-sm text-[#dfcec2]">
        <Link
          href="/"
          className="inline-flex items-center gap-1 hover:underline"
        >
          Back to website <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
        <Button
          variant="ghost"
          className="h-auto p-0 text-[#dfcec2]! hover:bg-transparent! hover:underline"
          onClick={() => signOut(router)}
        >
          Sign out
        </Button>
      </div>
    </>
  )
}

export default function DashboardSidebar({ role, roleName }) {
  return (
    <aside className="hidden bg-[#2b211e] p-6 lg:block">
      <SidebarContent role={role} roleName={roleName} />
    </aside>
  )
}

export function MobileDashboardSidebar({ role, roleName }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          aria-label="Open dashboard menu"
          className={buttonVariants({
            variant: "outline",
            size: "icon",
            className: "border-[#eadacc]! bg-white! text-[#261c18]!",
          })}
        >
          <Menu aria-hidden="true" />
        </SheetTrigger>
        <SheetContent
          side="left"
          className="block overflow-y-auto bg-[#2b211e]! p-6 text-white! [&_[data-slot=button]]:text-white"
        >
          <SheetTitle className="sr-only">{roleName} dashboard menu</SheetTitle>
          <SidebarContent
            role={role}
            roleName={roleName}
            closeMenu={() => setOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </div>
  )
}
