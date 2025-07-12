import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { createDb } from "@/db";
import { Environment } from "@/env";
import { sendEmail } from "./email";

export const createAuth = (env: Environment) => {
  const db = createDb(env);
  return betterAuth({
    emailAndPassword: {
      enabled: true,
      sendResetPassword: async ({ user, url, token }, request) => {
        await sendEmail(
          user.email,
          "Reset your password",
          `Click the link to reset your password: ${url}`
        );
      },
    },
    // socialProviders: {
    //   google: {
    //     clientId: env.GOOGLE_CLIENT_ID,
    //     clientSecret: env.GOOGLE_CLIENT_SECRET,
    //   },
    // },
    database: drizzleAdapter(db, {
      provider: "pg",
    }),
  });
};
