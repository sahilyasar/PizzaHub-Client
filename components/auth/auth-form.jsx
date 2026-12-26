"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

const signInFields = {
  email: {
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  password: {
    label: "Password",
    type: "password",
    placeholder: "Enter password",
    autoComplete: "current-password",
  },
}

const signUpFields = {
  name: { label: "Full name", placeholder: "Your name", autoComplete: "name" },
  email: signInFields.email,
  password: {
    ...signInFields.password,
    placeholder: "Create a password",
    autoComplete: "new-password",
    minLength: 6,
  },
  image: {
    label: "Profile Photo URL",
    type: "url",
    placeholder: "https://example.com/avatar.jpg",
    required: false,
  },
}

const roles = { customer: "Customer", vendor: "Restaurant owner" }
const inputClass =
  "h-[46px] border-[#eadacc]! bg-white! text-[#261c18] placeholder:text-[#75645c] autofill:inset-shadow-[0_0_0_1000px_white] autofill:[-webkit-text-fill-color:#261c18]"
const primaryClass =
  "h-[42px] w-full bg-[#c63c23]! font-bold! text-white hover:bg-red-800!"
const outlineClass =
  "h-11 w-full border-[#eadacc]! bg-white! font-bold! text-[#261c18] hover:bg-[#fff8ee]!"

export default function AuthForm({
  isSignUp,
  initialRole = "customer",
  googleEnabled,
  menuReturnPath,
}) {
  const router = useRouter()
  const [role, setRole] = useState(initialRole)
  const [pending, setPending] = useState("")
  const [error, setError] = useState("")
  const fields = isSignUp ? signUpFields : signInFields
  const destination = menuReturnPath || "/dashboard"
  const nextQuery = menuReturnPath
    ? { next: menuReturnPath === "/#featured" ? "/menu/" : menuReturnPath }
    : {}

  function showError(message) {
    setError(message)
    toast.add({ title: message, type: "error" })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (pending) return

    const form = new FormData(event.currentTarget)
    const email = form.get("email").trim()
    const password = form.get("password")
    const name = isSignUp ? form.get("name").trim() : ""
    const image = form.get("image")?.trim() || form.get("mobileImage")?.trim()

    setError("")
    if (isSignUp && !name) {
      showError("Enter your full name.")
      return
    }
    if (isSignUp && (!/[A-Z]/.test(password) || !/[a-z]/.test(password))) {
      showError("Use at least one uppercase and one lowercase letter.")
      return
    }

    setPending("email")
    try {
      const result = isSignUp
        ? await authClient.signUp.email({
            name,
            email,
            password,
            role,
            image: image || undefined,
          })
        : await authClient.signIn.email({ email, password })

      if (result.error) {
        showError(
          result.error.status >= 500
            ? "Something went wrong. Try again."
            : result.error.message || "Authentication failed. Try again."
        )
        return
      }

      toast.add({
        title: isSignUp ? "Account created." : "Signed in.",
        type: "success",
      })
      router.replace(destination)
    } catch {
      showError("Could not connect. Try again.")
    } finally {
      setPending("")
    }
  }

  async function handleGoogle() {
    if (pending) return
    if (isSignUp && role === "vendor") {
      showError("Restaurant owners can create an account with email.")
      return
    }
    if (!googleEnabled) {
      showError(
        "Google sign-in isn’t configured yet. You can continue with email."
      )
      return
    }

    setError("")
    setPending("google")
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: destination,
        errorCallbackURL: menuReturnPath
          ? `/sign-in?${new URLSearchParams(nextQuery)}`
          : "/sign-in",
      })
      if (error) showError("Could not continue with Google. Try again.")
    } catch {
      showError("Could not connect to Google. Try again.")
    } finally {
      setPending("")
    }
  }

  const otherPage = {
    pathname: isSignUp ? "/sign-in" : "/sign-up",
    query: nextQuery,
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 md:gap-3.5">
      {Object.entries(fields).map(
        ([name, { label, required = true, ...inputProps }]) => (
          <div
            key={name}
            className={name === "image" ? "hidden gap-2 md:grid" : "grid gap-2"}
          >
            <Label
              htmlFor={`auth-${name}`}
              className="font-semibold md:text-[13px]"
            >
              {label}
            </Label>
            <Input
              {...inputProps}
              id={`auth-${name}`}
              name={name}
              required={required}
              aria-describedby={
                isSignUp && name === "password" ? "password-help" : undefined
              }
              className={inputClass}
            />
          </div>
        )
      )}

      {isSignUp && (
        <>
          <p id="password-help" className="text-xs text-[#75645c]">
            At least 6 characters, one uppercase and one lowercase.
          </p>
          <fieldset>
            <legend className="mb-3 text-sm font-bold">Account role</legend>
            <div className="grid gap-3 md:grid-cols-2">
              {Object.entries(roles).map(([value, label]) => (
                <label
                  key={value}
                  className="flex h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#eadacc] bg-white px-2 text-center text-sm font-bold has-checked:border-[#c63c23] has-checked:bg-[#c63c23] has-checked:text-white"
                >
                  <input
                    type="radio"
                    name="role"
                    value={value}
                    checked={role === value}
                    onChange={() => setRole(value)}
                    className="accent-[#c63c23]"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <details className="md:hidden">
            <summary className="cursor-pointer list-none rounded-lg border border-[#eadacc] bg-white p-3 text-center text-sm font-bold">
              Add profile photo (optional)
            </summary>
            <Label htmlFor="mobile-image" className="mt-3 mb-2">
              Profile Photo URL
            </Label>
            <Input
              id="mobile-image"
              name="mobileImage"
              type="url"
              placeholder={signUpFields.image.placeholder}
              className={inputClass}
            />
          </details>
        </>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-800">
          {error}
        </p>
      )}
      <Button
        type="submit"
        disabled={Boolean(pending)}
        className={primaryClass}
      >
        {pending === "email"
          ? "Please wait…"
          : isSignUp
            ? "Create account"
            : "Sign in"}
      </Button>
      {!isSignUp && (
        <p className="hidden text-xs text-[#75645c] md:block">or</p>
      )}
      <Button
        type="button"
        variant="outline"
        onClick={handleGoogle}
        disabled={Boolean(pending)}
        className={outlineClass}
      >
        {isSignUp && (
          <span
            className="hidden text-xl leading-none md:inline"
            aria-hidden="true"
          >
            G
          </span>
        )}
        {pending === "google" ? "Connecting…" : "Continue with Google"}
      </Button>
      <p className="text-sm font-medium text-[#c63c23]">
        {isSignUp ? "Already have an account?" : "New to PizzaHub?"}{" "}
        <Link href={otherPage} className="hover:underline">
          {isSignUp ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </form>
  )
}
