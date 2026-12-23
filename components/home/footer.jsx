import Link from "next/link"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#2b211e] text-white">
      <div className="mx-auto space-y-3 px-6 py-6 md:px-7 md:py-7 lg:hidden">
        <Link href="/" className="text-2xl font-bold">
          PizzaHub.
        </Link>
        <p className="text-sm text-[#dfcec2]">
          <span className="md:hidden">Fresh pizza from local kitchens.</span>
          <span className="hidden md:inline">
            Local kitchens. Fresh pizza. Delivered when you want it.
          </span>
        </p>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-1.5 text-sm"
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          ·
          <Link href="/#featured" className="hover:underline">
            Browse menu
          </Link>{" "}
          ·
          <a href="mailto:hello@pizzahub.example" className="hover:underline">
            Contact
          </a>
          <span className="hidden md:inline">·</span>
          <div className="flex w-full gap-1.5 pt-1.5 md:w-auto md:pt-0">
            <a href="https://www.instagram.com/" className="hover:underline">
              Instagram
            </a>{" "}
            ·
            <a href="https://www.facebook.com/" className="hover:underline">
              Facebook
            </a>{" "}
            ·
            <a href="https://x.com/" className="hover:underline">
              X
            </a>
          </div>
        </nav>
        <p className="text-xs text-[#dfcec2]">© {year} PizzaHub</p>
      </div>

      <div className="mx-auto hidden max-w-[1440px] grid-cols-4 items-center gap-x-10 gap-y-5 px-12 py-11 lg:grid">
        <div>
          <Link href="/" className="font-bold">
            PizzaHub.
          </Link>
          <p className="mt-1 text-[13px] text-[#dfcec2]">
            Hot pizza, from local kitchens to your doorstep.
          </p>
        </div>
        <nav aria-label="Explore PizzaHub">
          <h2 className="mb-1 font-bold">Explore</h2>
          <div className="space-y-1 text-[13px] text-[#dfcec2]">
            <p>
              <Link href="/" className="hover:underline">
                Home
              </Link>{" "}
              ·{" "}
              <Link href="/#featured" className="hover:underline">
                Browse menu
              </Link>
            </p>
            <Link href="/sign-up?role=vendor" className="hover:underline">
              Join as a vendor
            </Link>
          </div>
        </nav>
        <div>
          <h2 className="mb-1 font-bold">Get in touch</h2>
          <div className="space-y-1 text-[13px] text-[#dfcec2]">
            <a href="mailto:hello@pizzahub.example" className="hover:underline">
              hello@pizzahub.example
            </a>
            <p>Dhaka, Bangladesh</p>
          </div>
        </div>
        <div>
          <h2 className="mb-1 font-bold">Social</h2>
          <p className="text-[13px] text-[#dfcec2]">
            <a href="https://www.instagram.com/" className="hover:underline">
              Instagram
            </a>{" "}
            ·{" "}
            <a href="https://www.facebook.com/" className="hover:underline">
              Facebook
            </a>{" "}
            ·{" "}
            <a href="https://x.com/" className="hover:underline">
              X
            </a>
          </p>
        </div>
        <p className="col-span-full text-xs text-[#dfcec2]">
          © {year} PizzaHub. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
