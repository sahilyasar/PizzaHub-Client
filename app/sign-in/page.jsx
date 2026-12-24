import AuthScreen from "@/components/auth/auth-screen"

export const metadata = { title: "Sign in | PizzaHub" }

export default async function SignInPage({ searchParams }) {
  const { next } = await searchParams
  return (
    <AuthScreen
      returnToMenu={typeof next === "string" && next.startsWith("/menu/")}
    />
  )
}
