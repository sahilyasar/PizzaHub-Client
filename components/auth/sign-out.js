import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

export async function signOut(router) {
  try {
    const { error } = await authClient.signOut()
    if (error) throw error

    toast.add({ title: "Signed out.", type: "success" })
    router.replace("/")
  } catch {
    toast.add({ title: "Could not sign out. Try again.", type: "error" })
  }
}
