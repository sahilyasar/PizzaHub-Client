"use client"

import { ChevronDown } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { signOut } from "@/components/auth/sign-out"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const menuItemClass =
  "min-h-11 justify-center rounded-lg border border-[#eadacc] px-3 font-semibold"

export default function ProfileMenu({ user, inDashboard = false }) {
  const router = useRouter()
  const name = user.name?.trim() || "My account"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${name}`}
        className={buttonVariants({
          variant: "outline",
          className:
            "h-11 border-[#eadacc]! bg-white! px-3 font-bold! text-[#261c18] hover:bg-[#fff8ee]!",
        })}
      >
        <Avatar size="sm" aria-hidden="true">
          {user.image && <AvatarImage src={user.image} alt="" />}
          <AvatarFallback className="bg-[#fae8e5]! font-bold text-[#ae2f20]!">
            {name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <span className="max-w-16 truncate min-[375px]:max-w-28 sm:max-w-36">
          {name}
        </span>
        <ChevronDown aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-[min(330px,calc(100vw-2rem))]! rounded-2xl border border-[#eadacc] bg-white! p-4 text-[#261c18]! ring-0"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-0! py-1 text-[#261c18]!">
            <p className="truncate text-base font-bold">{name}</p>
            <p className="mt-1 truncate text-sm font-normal text-[#75645c]">
              {user.email}
            </p>
          </DropdownMenuLabel>

          <DropdownMenuSeparator className="mx-0! my-2 bg-[#eadacc]!" />

          <div className="grid gap-2.5">
            {!inDashboard && (
              <>
                <DropdownMenuItem
                  render={<Link href="/" />}
                  className={`${menuItemClass} md:hidden`}
                >
                  Home
                </DropdownMenuItem>
                <DropdownMenuItem
                  render={<Link href="/#featured" />}
                  className={`${menuItemClass} md:hidden`}
                >
                  Browse Menu
                </DropdownMenuItem>
              </>
            )}
            <DropdownMenuItem
              render={<Link href="/dashboard" />}
              className={`${menuItemClass} cursor-pointer focus:bg-[#fff8ee]! focus:text-[#261c18]!`}
            >
              Dashboard
            </DropdownMenuItem>
            <DropdownMenuItem
              render={<Link href={`/dashboard/${user.role}/profile`} />}
              className={`${menuItemClass} cursor-pointer focus:bg-[#fff8ee]! focus:text-[#261c18]!`}
            >
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => signOut(router)}
              className="min-h-11 cursor-pointer justify-center rounded-lg bg-[#fae8e5] px-3 font-semibold text-[#ae2f20]! focus:bg-[#f5d7d1]!"
            >
              Log out
            </DropdownMenuItem>
          </div>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
