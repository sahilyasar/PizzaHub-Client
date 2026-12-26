import Image from "next/image"

import { Card } from "@/components/ui/card"

import AuthForm from "./auth-form"

export default function AuthScreen({
  isSignUp = false,
  initialRole,
  next,
  googleError,
}) {
  const googleEnabled = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  )
  const menuReturnPath =
    typeof next === "string" && next.startsWith("/menu/")
      ? /^\/menu\/[a-f\d]{24}(?:\/order)?$/i.test(next)
        ? next
        : "/#featured"
      : undefined

  return (
    <section
      aria-labelledby="auth-title"
      className={`grid items-start gap-5 md:gap-8 lg:gap-[50px] ${isSignUp ? "md:grid-cols-[7fr_9fr]" : "md:grid-cols-2"}`}
    >
      <div
        className={`relative overflow-hidden rounded-2xl ${isSignUp ? "hidden self-stretch md:block" : "aspect-[35/18] md:aspect-[31/34]"}`}
      >
        <Image
          src={
            isSignUp
              ? "/pizza/margherita-classic.webp"
              : "/pizza/pizzahub-hero.webp"
          }
          alt=""
          fill
          preload
          sizes="(max-width: 767px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <Card
        className={`gap-4 border-0 bg-transparent p-0 text-[#261c18] ring-0 md:rounded-2xl md:border md:border-[#eadacc] md:bg-white md:p-7 ${isSignUp ? "lg:p-9" : "lg:p-11"}`}
      >
        <div>
          <h1
            id="auth-title"
            className="text-3xl leading-tight font-bold tracking-tight lg:text-4xl"
          >
            {isSignUp ? (
              <>
                Create your account<span className="hidden md:inline">.</span>
              </>
            ) : (
              "Welcome back."
            )}
          </h1>
          <p className="mt-2 text-sm text-[#75645c] md:mt-4 md:text-base">
            <span className="md:hidden">
              {isSignUp
                ? "Join PizzaHub as a customer or vendor."
                : "Sign in to your PizzaHub account."}
            </span>
            <span className="hidden md:inline">
              {isSignUp
                ? "Join as a customer or a restaurant owner."
                : "Sign in to order, manage your restaurant or access your dashboard."}
            </span>
          </p>
        </div>

        {googleError && (
          <p role="alert" className="text-sm text-red-800">
            {googleError === "google_customer_only"
              ? "Google sign-in is only for customers. Use email and password."
              : "Could not continue with Google. Try again or sign in with email."}
          </p>
        )}

        <AuthForm
          isSignUp={isSignUp}
          initialRole={initialRole}
          googleEnabled={googleEnabled}
          menuReturnPath={menuReturnPath}
        />
      </Card>
    </section>
  )
}
