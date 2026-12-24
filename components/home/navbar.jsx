"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { buttonVariants } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"

import ProfileMenu from "./profile-menu"

export default function Navbar() {
  const pathname = usePathname()
  const { data: session } = authClient.useSession()
  const user = session?.user

  return (
    <header className="bg-white">
      <div className="relative mx-auto flex h-[76px] max-w-[1440px] items-center gap-4 px-4 md:gap-7 md:px-8 lg:h-[clamp(76px,6.39vw,92px)] lg:px-[min(5.55vw,80px)]">
        <Link
          href="/"
          className="text-[26px] leading-none font-bold text-[#c63c23] lg:text-[min(1.81vw,26px)]"
        >
          PizzaHub.
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden gap-7 text-sm font-medium md:flex"
        >
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="hover:underline"
          >
            Home
          </Link>
          <Link href="/#featured" className="hover:underline">
            Browse Menu
          </Link>
        </nav>

        {user ? (
          <div className="ml-auto lg:mr-3">
            <ProfileMenu user={user} />
          </div>
        ) : (
          <>
            <div className="ml-auto hidden items-center gap-6 md:flex lg:mr-3 lg:gap-8">
              <Link
                href="/sign-in"
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "h-11 w-[100px] border-[#eadacc]! bg-white! font-bold! text-[#261c18] hover:bg-[#fff8ee]!",
                })}
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className={buttonVariants({
                  className:
                    "h-11 w-[105px] bg-[#c63c23]! font-bold! text-white hover:bg-red-800!",
                })}
              >
                Sign up
              </Link>
            </div>

            <details className="ml-auto md:hidden">
              <summary
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "h-11 w-[110px] cursor-pointer list-none border-[#eadacc]! bg-white! font-bold! text-[#261c18] [&::-webkit-details-marker]:hidden",
                })}
              >
                Menu
              </summary>
              <nav
                aria-label="Mobile navigation"
                className="absolute top-full right-4 z-10 grid min-w-40 gap-3 rounded-lg border border-[#eadacc] bg-white p-4 text-sm"
              >
                <Link href="/">Home</Link>
                <Link href="/#featured">Browse Menu</Link>
                <Link href="/sign-in">Sign in</Link>
                <Link href="/sign-up">Sign up</Link>
              </nav>
            </details>
          </>
        )}
      </div>
    </header>
  )
}
