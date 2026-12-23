"use client"

import { ArrowRight } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="flex flex-col overflow-hidden rounded-2xl bg-[#2b211e] text-white md:grid md:grid-cols-2 lg:grid-cols-[15fr_17fr] lg:rounded-3xl"
      aria-labelledby="home-title"
    >
      <div className="relative aspect-[350/230] overflow-hidden rounded-2xl md:order-2 md:aspect-auto md:min-h-[350px] lg:min-h-[clamp(350px,33.75vw,486px)] lg:rounded-3xl">
        <Image
          src="/pizza/pizzahub-hero.webp"
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, 54vw"
          preload
          className="object-cover"
        />
      </div>

      <motion.div
        className="self-center p-5 md:p-6 lg:px-[min(3.33vw,48px)] lg:py-8"
        initial={reduceMotion ? false : { y: 12 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="inline-block rounded-md bg-[#4b342c] px-2.5 py-1.5 text-xs font-semibold text-[#ffd9aa]">
          LOCAL KITCHENS
          <span className="hidden lg:inline"> · FRESHLY BAKED</span>
        </p>
        <h1
          id="home-title"
          className="mt-4 text-[clamp(1.625rem,9.4vw,2.375rem)] leading-tight font-bold tracking-tight md:text-[clamp(2rem,4.4vw,4rem)] lg:mt-6"
        >
          Good pizza.
          <br />
          Great company.
        </h1>
        <p className="mt-4 leading-snug text-[#efded4] lg:mt-5 lg:text-[min(1.39vw,20px)]">
          <span className="md:hidden">
            Fresh slices from your neighborhood, delivered when you want them.
          </span>
          <span className="hidden md:inline lg:hidden">
            Discover freshly baked pizza from your neighborhood.
          </span>
          <span className="hidden lg:inline">
            The best slices from your neighborhood, baked fresh and delivered
            when you want them.
          </span>
        </p>
        <Link
          href="#featured"
          className={buttonVariants({
            className:
              "mt-4 h-[42px] w-full bg-[#c63c23]! font-bold! text-white hover:bg-red-800! md:w-[220px] lg:mt-5 lg:w-[min(17.36vw,250px)]",
          })}
        >
          Explore pizza menu{" "}
          <ArrowRight className="hidden lg:block" aria-hidden="true" />
        </Link>
        <p className="mt-5 hidden text-[13px] text-[#efded4] lg:block">
          Explore local pizzerias and discover something delicious.
        </p>
      </motion.div>
    </section>
  )
}
