import "server-only";
import { headers } from "next/headers";
import { auth, authEnabled } from "@/lib/auth";

export async function getAuthUser() {
  if (!authEnabled || !auth) return null;
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
}
