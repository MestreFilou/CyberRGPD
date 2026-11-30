import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
} from "drizzle-orm/pg-core";
import type { QualificationResult } from "@/lib/compliance/types";

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  username: text("username").unique(),
  displayUsername: text("display_username"),

  // ─── Champs métier RGPD ───
  roleFonction: text("role_fonction"), // dpo | juriste | dirigeant | it | autre
  entrepriseTaille: text("entreprise_taille"), // tranche d'effectif déclarée à l'onboarding
  rgpdFamiliarite: text("rgpd_familiarite"), // réponse onboarding : débutant | intermediaire | expert
  objectifSite: text("objectif_site"), // réponse onboarding : conformite | audit | veille | formation
  onboardingCompletedAt: timestamp("onboarding_completed_at"),
  scoreConformite: integer("score_conformite").notNull().default(0),
  tachesCochees: jsonb("taches_cochees")
    .$type<Record<string, boolean>>()
    .notNull()
    .default({}),
  // Résultat du test de qualification (§ lib/compliance/types.ts) : objet à
  // plusieurs drapeaux (rôle, DPO, AIPD, registre, transferts), pas un slug
  // unique — le RGPD n'a pas d'équivalent "hors champ" simple comme NIS2.
  profilRgpd: jsonb("profil_rgpd").$type<QualificationResult>(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
