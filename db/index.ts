import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "./schema";

// L'app doit pouvoir tourner (pages publiques, blog, glossaire...) sans base
// de données provisionnée. `db` n'est utilisé que derrière `authEnabled`
// (voir lib/auth.ts) — jamais depuis les pages publiques.
export const databaseConfigured = Boolean(process.env.DATABASE_URL);

export const db = databaseConfigured
  ? drizzle(neon(process.env.DATABASE_URL!), { schema })
  : (undefined as unknown as ReturnType<typeof drizzle<typeof schema>>);
