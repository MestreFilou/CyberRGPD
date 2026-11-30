import { toNextJsHandler } from "better-auth/next-js";
import { NextResponse } from "next/server";
import { auth, authEnabled } from "@/lib/auth";

const notConfigured = async () =>
  NextResponse.json(
    {
      error:
        "L'authentification n'est pas configurée (DATABASE_URL / BETTER_AUTH_SECRET manquants).",
    },
    { status: 503 },
  );

export const { GET, POST } =
  authEnabled && auth ? toNextJsHandler(auth) : { GET: notConfigured, POST: notConfigured };
