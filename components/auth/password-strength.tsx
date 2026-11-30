"use client";

import { Check, X } from "lucide-react";
import { passwordRules } from "@/lib/auth/password-policy";
import { cn } from "@/lib/utils";

export function PasswordStrength({ password }: { password: string }) {
  return (
    <ul className="grid gap-1 text-xs">
      {passwordRules.map((rule) => {
        const ok = rule.test(password);
        return (
          <li
            key={rule.id}
            className={cn(
              "flex items-center gap-1.5",
              ok ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {ok ? (
              <Check className="size-3.5 text-primary" aria-hidden />
            ) : (
              <X className="size-3.5" aria-hidden />
            )}
            {rule.label}
          </li>
        );
      })}
    </ul>
  );
}
