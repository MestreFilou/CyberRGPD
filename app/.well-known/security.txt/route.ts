import { siteConfig } from "@/site.config";

/**
 * security.txt (RFC 9116) — tells researchers where to report vulnerabilities.
 * Served at /.well-known/security.txt. `Expires` is required by the spec and is
 * set one year out on each request.
 */
export const dynamic = "force-dynamic";

export function GET() {
  const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();

  const lines = [
    `Contact: ${siteConfig.linkedin}`,
    `Expires: ${expires}`,
    `Canonical: ${siteConfig.url}/.well-known/security.txt`,
    "Preferred-Languages: fr",
  ];

  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
