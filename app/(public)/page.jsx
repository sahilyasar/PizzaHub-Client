import FeaturedMenu from "@/components/home/featured-menu"
import Hero from "@/components/home/hero"
import HowItWorks from "@/components/home/how-it-works"
import WhyPizzaHub from "@/components/home/why-pizzahub"

export const metadata = {
  title: "PizzaHub — Good pizza. Great company.",
  description: "Discover local pizza shops and find your next favorite slice.",
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedMenu />
      <WhyPizzaHub />
      <HowItWorks />
    </>
  )
}
