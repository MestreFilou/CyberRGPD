import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { username } from "better-auth/plugins/username";
import { nextCookies } from "better-auth/next-js";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { db, databaseConfigured } from "@/db";
import * as schema from "@/db/schema";
import { isPasswordStrong } from "@/lib/auth/password-policy";

// L'auth est "non configurée" tant que la base et le secret ne sont pas
// définis — les pages login/signup/onboarding le détectent via ce flag et
// affichent un message au lieu de planter (voir lib/auth/get-user.ts).
export const authEnabled =
  databaseConfigured && Boolean(process.env.BETTER_AUTH_SECRET);

export const auth = authEnabled
  ? betterAuth({
      secret: process.env.BETTER_AUTH_SECRET,
      baseURL: process.env.NEXT_PUBLIC_APP_URL,
      database: drizzleAdapter(db, { provider: "pg", schema }),
      emailAndPassword: { enabled: true },
      // Pas de session.cookieCache : les champs dérivés (score, profil RGPD)
      // sont écrits en direct via Drizzle, hors du cycle Better-Auth — un
      // cache les rendrait stale après une mise à jour du questionnaire.
      hooks: {
        before: createAuthMiddleware(async (ctx) => {
          // Défense en profondeur : la politique de mot de passe est déjà
          // appliquée côté client (lib/auth/password-policy.ts), on la
          // réapplique ici pour /sign-up/email et /change-password.
          if (ctx.path === "/sign-up/email" || ctx.path === "/change-password") {
            const body = ctx.body as
              | { password?: unknown; newPassword?: unknown }
              | undefined;
            const password = body?.password ?? body?.newPassword;
            if (typeof password === "string" && !isPasswordStrong(password)) {
              throw new APIError("BAD_REQUEST", {
                message:
                  "Le mot de passe ne respecte pas la politique de sécurité (12 caractères min., majuscule, minuscule, chiffre, caractère spécial).",
              });
            }
          }
        }),
      },
      user: {
        additionalFields: {
          roleFonction: { type: "string", required: false },
          entrepriseTaille: { type: "string", required: false },
          rgpdFamiliarite: { type: "string", required: false },
          objectifSite: { type: "string", required: false },
          // input: false = valeur DÉRIVÉE, jamais saisie par le client.
          scoreConformite: {
            type: "number",
            required: false,
            defaultValue: 0,
            input: false,
          },
          onboardingCompletedAt: { type: "date", required: false, input: false },
          // tachesCochees et profilRgpd (jsonb) restent hors additionalFields
          // — lecture/écriture directe via `db` (lib/compliance/sync-actions.ts).
        },
        deleteUser: { enabled: true },
      },
      plugins: [username(), nextCookies()], // nextCookies() DOIT rester le dernier plugin
    })
  : null;
