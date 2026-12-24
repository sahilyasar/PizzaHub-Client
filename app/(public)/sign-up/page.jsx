import AuthScreen from "@/components/auth/auth-screen"

export const metadata = { title: "Create an account | PizzaHub" }

export default async function SignUpPage({ searchParams }) {
  const { role, next } = await searchParams
  return (
    <AuthScreen
      isSignUp
      initialRole={role === "vendor" ? "vendor" : "customer"}
      returnToMenu={typeof next === "string" && next.startsWith("/menu/")}
    />
  )
}
