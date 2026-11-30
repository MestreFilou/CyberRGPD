"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PasswordStrength } from "@/components/auth/password-strength";
import { isPasswordStrong } from "@/lib/auth/password-policy";
import { onboardingQuestions } from "@/lib/auth/onboarding-questions";
import type { QualificationResult } from "@/lib/compliance/types";
import type { Locale } from "@/lib/i18n";

function labelFor(
  questionId: "roleFonction" | "rgpdFamiliarite" | "objectifSite",
  value: string | null,
): string {
  if (!value) return "Non renseigné";
  const question = onboardingQuestions.find((q) => q.id === questionId);
  return question?.options.find((o) => o.value === value)?.label ?? value;
}

export type ProfileData = {
  name: string;
  email: string;
  username: string | null;
  roleFonction: string | null;
  entrepriseTaille: string | null;
  rgpdFamiliarite: string | null;
  objectifSite: string | null;
  scoreConformite: number;
  profilRgpd: QualificationResult | null;
  tachesCochees: Record<string, boolean>;
};

export function ProfileView({
  locale,
  profile,
}: {
  locale: Locale;
  profile: ProfileData;
}) {
  return (
    <main className="container mx-auto flex max-w-2xl flex-col gap-6 px-4 py-16">
      <div className="print:hidden">
        <h1 className="text-2xl font-semibold">Mon profil</h1>
        <p className="text-muted-foreground">
          {profile.name} · {profile.email}
        </p>
      </div>

      <Tabs defaultValue="informations" className="print:hidden">
        <TabsList>
          <TabsTrigger value="informations">Informations</TabsTrigger>
          <TabsTrigger value="securite">Sécurité</TabsTrigger>
          <TabsTrigger value="export">Export PDF</TabsTrigger>
        </TabsList>

        <TabsContent value="informations">
          <InformationsTab profile={profile} />
        </TabsContent>
        <TabsContent value="securite">
          <SecuriteTab locale={locale} />
        </TabsContent>
        <TabsContent value="export">
          <ExportTab profile={profile} locale={locale} />
        </TabsContent>
      </Tabs>

      {/* Vue imprimable, indépendante des onglets (cf. app/globals.css @media print). */}
      <PrintableSummary profile={profile} />
    </main>
  );
}

function InformationsTab({ profile }: { profile: ProfileData }) {
  const router = useRouter();
  const [roleFonction, setRoleFonction] = useState(profile.roleFonction ?? "");
  const [rgpdFamiliarite, setRgpdFamiliarite] = useState(
    profile.rgpdFamiliarite ?? "",
  );
  const [objectifSite, setObjectifSite] = useState(profile.objectifSite ?? "");
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleSave() {
    setPending(true);
    setSaved(false);
    await authClient.updateUser({ roleFonction, rgpdFamiliarite, objectifSite });
    setPending(false);
    setSaved(true);
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Informations</CardTitle>
        <CardDescription>
          Personnalisent le ton du site — sans effet sur votre qualification
          RGPD (voir l&apos;onglet Export PDF pour votre résultat de test).
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {onboardingQuestions.map((question) => {
          const value =
            question.id === "roleFonction"
              ? roleFonction
              : question.id === "rgpdFamiliarite"
                ? rgpdFamiliarite
                : objectifSite;
          const setValue =
            question.id === "roleFonction"
              ? setRoleFonction
              : question.id === "rgpdFamiliarite"
                ? setRgpdFamiliarite
                : setObjectifSite;
          return (
            <div key={question.id} className="grid gap-1.5">
              <Label>{question.label}</Label>
              <select
                className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm dark:bg-input/30"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              >
                {question.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
        <div className="flex items-center gap-3">
          <Button onClick={handleSave} disabled={pending}>
            {pending ? "Enregistrement…" : "Enregistrer"}
          </Button>
          {saved && (
            <span className="text-sm text-muted-foreground">Enregistré.</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function SecuriteTab({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    if (!isPasswordStrong(newPassword)) {
      setError("Le nouveau mot de passe ne respecte pas la politique de sécurité.");
      return;
    }
    setPending(true);
    const { error: changeError } = await authClient.changePassword({
      currentPassword,
      newPassword,
      revokeOtherSessions: true,
    });
    setPending(false);
    if (changeError) {
      setError(changeError.message ?? "Impossible de changer le mot de passe.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setSuccess(true);
  }

  async function handleDeleteAccount() {
    await authClient.deleteUser();
    router.push(`/${locale}`);
    router.refresh();
  }

  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Changer de mot de passe</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={handleChangePassword}>
            <div className="grid gap-2">
              <Label htmlFor="current-password">Mot de passe actuel</Label>
              <Input
                id="current-password"
                type="password"
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-password">Nouveau mot de passe</Label>
              <Input
                id="new-password"
                type="password"
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
              <PasswordStrength password={newPassword} />
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            {success && (
              <p className="text-sm text-muted-foreground">
                Mot de passe mis à jour.
              </p>
            )}
            <Button type="submit" disabled={pending}>
              {pending ? "Mise à jour…" : "Mettre à jour"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Supprimer mon compte</CardTitle>
          <CardDescription>
            Action définitive : votre profil et votre progression seront
            supprimés.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {confirmDelete ? (
            <div className="flex items-center gap-3">
              <Button variant="destructive" onClick={handleDeleteAccount}>
                Confirmer la suppression
              </Button>
              <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
                Annuler
              </Button>
            </div>
          ) : (
            <Button variant="destructive" onClick={() => setConfirmDelete(true)}>
              Supprimer mon compte
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ExportTab({ profile, locale }: { profile: ProfileData; locale: Locale }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Export PDF</CardTitle>
        <CardDescription>
          Générez un résumé imprimable de votre profil et de votre progression
          (utilise l&apos;impression du navigateur — choisissez
          « Enregistrer en PDF » comme destination).
        </CardDescription>
      </CardHeader>
      <CardContent>
        {profile.profilRgpd ? (
          <p className="text-sm text-muted-foreground">
            Résultat de qualification disponible — cliquez sur « Imprimer / PDF ».
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Vous n&apos;avez pas encore complété le test de qualification.{" "}
            <Link href={`/${locale}/questionnaire`} className="underline">
              Faire le test « Quel est mon rôle ? »
            </Link>
            . L&apos;export inclura vos informations de profil uniquement en
            attendant.
          </p>
        )}
        <Button className="mt-4" onClick={() => window.print()}>
          Imprimer / PDF
        </Button>
      </CardContent>
    </Card>
  );
}

function PrintableSummary({ profile }: { profile: ProfileData }) {
  const tasksTotal = Object.keys(profile.tachesCochees).length;
  const tasksDone = Object.values(profile.tachesCochees).filter(Boolean).length;
  // "Pas encore commencé" (aucune tâche assignée) est distinct d'un
  // "résultat réel à 0%" (des tâches existent, aucune n'est cochée) — les
  // deux ne doivent pas s'afficher de la même façon.
  const hasStarted = tasksTotal > 0;

  return (
    <div className="hidden print:block">
      <h1 className="text-2xl font-semibold">{profile.name}</h1>
      <p>{profile.email}</p>
      <hr className="my-4" />
      <dl className="grid grid-cols-2 gap-2 text-sm">
        <dt className="font-medium">Fonction</dt>
        <dd>{labelFor("roleFonction", profile.roleFonction)}</dd>
        <dt className="font-medium">Familiarité RGPD</dt>
        <dd>{labelFor("rgpdFamiliarite", profile.rgpdFamiliarite)}</dd>
        <dt className="font-medium">Objectif</dt>
        <dd>{labelFor("objectifSite", profile.objectifSite)}</dd>
        <dt className="font-medium">Progression conformité</dt>
        <dd>
          {hasStarted
            ? `${profile.scoreConformite}% (${tasksDone}/${tasksTotal} tâches)`
            : "Pas encore commencé"}
        </dd>
      </dl>
    </div>
  );
}
