import Link from "next/link"

export default function Footer() {
  const year = new Date().getFullYear()
  const contactEmail = process.env.PIZZAHUB_CONTACT_EMAIL?.trim()
  const contactHref = contactEmail
    ? "mailto:" + contactEmail
    : "/sign-up?role=vendor"
  const socialLinks = [
    ["Instagram", process.env.PIZZAHUB_INSTAGRAM_URL],
    ["Facebook", process.env.PIZZAHUB_FACEBOOK_URL],
    ["X", process.env.PIZZAHUB_X_URL],
  ].filter(([, href]) => {
    try {
      return new URL(href).protocol === "https:"
    } catch {
      return false
    }
  })

  return (
    <footer className="bg-[#2b211e] text-white">
      <div className="mx-auto space-y-3 px-6 py-6 md:px-7 md:py-7 lg:hidden">
        <Link href="/" className="text-2xl font-bold">
          PizzaHub.
        </Link>
        <p className="text-sm text-[#dfcec2]">
          <span className="md:hidden">Fresh pizza from local kitchens.</span>
          {socialLinks.length > 0 && (
            <span className="hidden md:inline"> / </span>
          )}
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
          <a href={contactHref} className="hover:underline">
            {contactEmail ? "Contact" : "Become a vendor"}
          </a>
          <span className="hidden md:inline">·</span>
          <div className="flex w-full gap-1.5 pt-1.5 md:w-auto md:pt-0">
            {socialLinks.map(([label, href]) => (
              <a key={label} href={href} className="hover:underline">
                {label}
              </a>
            ))}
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
            <a href={contactHref} className="hover:underline">
              {contactEmail || "Join as a vendor"}
            </a>
            <p>Dhaka, Bangladesh</p>
          </div>
        </div>
        <div>
          <h2 className="mb-1 font-bold">
            {socialLinks.length ? "Social" : "Ordering"}
          </h2>
          <p className="text-[13px] text-[#dfcec2]">
            {socialLinks.length ? (
              socialLinks.map(([label, href], index) => (
                <span key={label}>
                  {index > 0 && " / "}
                  <a href={href} className="hover:underline">
                    {label}
                  </a>
                </span>
              ))
            ) : (
              <Link href="/#how-it-works" className="hover:underline">
                How it works
              </Link>
            )}
          </p>
        </div>
        <p className="col-span-full text-xs text-[#dfcec2]">
          © {year} PizzaHub. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
