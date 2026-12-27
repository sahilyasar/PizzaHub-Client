import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { MongoClient } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { jwt } from "better-auth/plugins"

const client = new MongoClient(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 8000,
})
const db = client.db("PizzaHub")

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  socialProviders: {
    google:
      process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
        ? {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            disableIdTokenSignIn: true,
          }
        : undefined,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "customer",
        input: false,
      },
      isBlocked: {
        type: "boolean",
        defaultValue: false,
        input: false,
      },
    },
    async validateUserInfo({ user, source }, context) {
      if (source.oauth?.providerId !== "google") return
      // New accounts already default to customer. Check the saved role for existing accounts.
      if (source.action === "create-user") return

      const savedUser = await context.context.internalAdapter.findUserById(
        user.id
      )
      if (savedUser?.role !== "customer") {
        return {
          error: "google_customer_only",
          errorDescription:
            "Google sign-in is only for customers. Use email and password.",
        }
      }
    },
  },
  hooks: {
    before: createAuthMiddleware(async (context) => {
      if (context.path === "/get-session" && !context.headers?.has("cookie")) return

      try {
        // Explicitly reconnect after a failed first connection; lazy queries can retain a closed topology.
        await client.connect()
      } catch (error) {
        console.error("Better Auth MongoDB connection failed:", error.name)
        throw new APIError("SERVICE_UNAVAILABLE", {
          message: "Sign-in is temporarily unavailable. Try again shortly.",
        })
      }

      if (context.path !== "/sign-up/email") return

      const { password, role, image } = context.body
      if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
        throw new APIError("BAD_REQUEST", {
          message: "Use at least one uppercase and one lowercase letter.",
        })
      }
      if (role !== undefined && role !== "customer" && role !== "vendor") {
        throw new APIError("BAD_REQUEST", {
          message: "Choose a valid account role.",
        })
      }
      if (image && !/^https?:\/\//i.test(image)) {
        throw new APIError("BAD_REQUEST", {
          message: "Enter a valid profile photo URL.",
        })
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user, context) => {
          // The signup form may request vendor access. Other signups start as customers.
          if (
            context?.path === "/sign-up/email" &&
            context.body.role === "vendor"
          ) {
            return { data: { ...user, role: "vendor" } }
          }
        },
      },
    },
  },
  plugins: [
        jwt(), 
    ],
  session: {
    cookieCache:{
      enabled: true,
      strategy: "jwt",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    }
  }

})
