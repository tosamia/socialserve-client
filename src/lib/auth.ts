import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { mongoClient, mongoDb, supportsTransactions } from "./db";

const betterAuthUrl = process.env.BETTER_AUTH_URL || "http://localhost:3000";
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

function createAuth() {
  if (!mongoDb) {
    throw new Error("MONGODB_URI is missing. Set it in socialserve-client/.env.local");
  }

  return betterAuth({
    baseURL: betterAuthUrl,
    secret: process.env.BETTER_AUTH_SECRET,
    // BetterAuth manages its own auth collections via the MongoDB adapter.
    // Do NOT create Mongoose models for BetterAuth users/sessions/accounts.
    database: mongodbAdapter(mongoDb, {
      ...(mongoClient ? { client: mongoClient } : {}),
      transaction: supportsTransactions,
    }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 6,
    },
    socialProviders:
      googleClientId && googleClientSecret
        ? {
            google: {
              clientId: googleClientId,
              clientSecret: googleClientSecret,
            },
          }
        : {},
    plugins: [
      jwt({
        jwt: {
          issuer: betterAuthUrl,
          audience: betterAuthUrl,
          expirationTime: "15m",
          // Controlled payload: only identity claims needed by the Express API.
          // Keep it minimal (no unnecessary personal data beyond basic identity).
          definePayload: ({ user }) => ({
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image ?? null,
          }),
        },
      }),
      // Must be last so Set-Cookie headers work in Next.js server actions/routes.
      nextCookies(),
    ],
  });
}

type AuthInstance = ReturnType<typeof createAuth>;

// Lazy init: avoids crashing Next.js build/type collection when env vars are not present.
// Runtime requests will fail clearly if MONGODB_URI/BETTER_AUTH_SECRET are missing.
let _auth: AuthInstance | undefined;

export function getAuth(): AuthInstance {
  if (!_auth) _auth = createAuth();
  return _auth;
}

// Callable/function target + handler trap so this works with better-auth's toNextJsHandler,
// which uses `"handler" in auth ? auth.handler(req) : auth(req)`.
export const auth: AuthInstance = new Proxy((() => undefined) as unknown as AuthInstance, {
  get(_target, prop) {
    const instance = getAuth() as unknown as Record<PropertyKey, unknown>;
    const value = instance[prop];
    return typeof value === "function" ? (value as Function).bind(instance) : value;
  },
  has(_target, prop) {
    return prop in (getAuth() as unknown as object);
  },
  apply(_target, _thisArg, argArray) {
    return (getAuth() as unknown as (...args: unknown[]) => unknown)(...argArray);
  },
});
