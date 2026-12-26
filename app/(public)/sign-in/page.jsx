import AuthScreen from "@/components/auth/auth-screen"

export const metadata = { title: "Sign in | PizzaHub" }

export default async function SignInPage({ searchParams }) {
  const { next, error } = await searchParams
  return (
    <AuthScreen
      next={next}
      googleError={typeof error === "string" ? error : undefined}
    />
  )
}
