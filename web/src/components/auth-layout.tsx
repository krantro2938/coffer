import { CheckIcon, LockKeyholeIcon } from "lucide-react";
import { Brand } from "@/components/brand";
import { PreferencesMenu } from "@/components/site-header";
import { useI18n } from "@/lib/i18n";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="grid min-h-svh lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-4 py-5 sm:px-8">
        <div className="flex items-center justify-between">
          <Brand />
          <PreferencesMenu />
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>
      <div className="hidden p-3 lg:block">
        <aside className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2.5rem] bg-hero p-12 text-hero-foreground">
          <div
            aria-hidden
            className="absolute -right-40 -bottom-40 size-[36rem] rounded-full border border-white/10"
          />
          <div
            aria-hidden
            className="absolute -right-16 -bottom-16 size-[24rem] rounded-full border border-white/10"
          />
          <div
            aria-hidden
            className="absolute right-10 bottom-10 size-[14rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--lime)_45%,transparent),transparent)]"
          />
          <span className="relative grid size-12 place-items-center rounded-2xl bg-lime text-hero">
            <LockKeyholeIcon className="size-6" />
          </span>
          <div className="relative max-w-md">
            <h2 className="text-5xl leading-[1.02] font-semibold text-balance">
              {t("Your password is the only key. We never see it.")}
            </h2>
            <ul className="mt-8 grid gap-3 text-base text-hero-foreground/85">
              {[
                "Your password stays on your device",
                "It unlocks the key that protects your files",
                "Our server only stores what it can't read",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-lime text-hero">
                    <CheckIcon className="size-3.5" />
                  </span>
                  {t(item)}
                </li>
              ))}
            </ul>
          </div>
          <p className="relative text-sm text-hero-foreground/70">
            {t("Every file, every name, every folder.")}
          </p>
        </aside>
      </div>
    </div>
  );
}

/** Always shown under a new password, and filled as it is typed: every character moves it. */
export function PasswordStrength({ password }: { password: string }) {
  const { t } = useI18n();
  const score = strength(password);
  const fill = Math.min(1, guessBits(password) / STRONG_BITS);
  const labels = ["Too short", "Weak", "Fair", "Good", "Strong"];
  const colors = ["bg-destructive", "bg-coral", "bg-coral", "bg-primary/70", "bg-primary"];
  return (
    <div className="mt-1.5 grid gap-1.5">
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <span
              className={`block h-full rounded-full transition-[width,background-color] duration-200 ease-out ${colors[score]}`}
              style={{ width: `${Math.max(0, Math.min(1, fill * 4 - i)) * 100}%` }}
            />
          </span>
        ))}
      </div>
      <span className="text-xs text-muted-foreground">
        {password ? t(labels[score]) : t("Use at least 10 characters")}
      </span>
    </div>
  );
}

/** Where the meter is full: about what a random 14-character mix of letters, digits and symbols gives. */
const STRONG_BITS = 80;

/** A rough count of the guesses needed, in bits: the alphabet the characters come from, raised to the
 *  length, with repeats and runs (aaaa, 1234) counted for less. */
function guessBits(pw: string): number {
  if (!pw) return 0;
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/\d/.test(pw)) pool += 10;
  if (/[^a-zA-Z\d]/.test(pw)) pool += 33;
  let length = 0;
  for (let i = 0; i < pw.length; i++) {
    const step = i > 0 ? pw.charCodeAt(i) - pw.charCodeAt(i - 1) : 2;
    length += step === 0 || Math.abs(step) === 1 ? 0.25 : 1;
  }
  return length * Math.log2(pool);
}

/** 0 until the 10 characters a password needs, then 1 (weak) to 4 (strong). */
export function strength(pw: string): number {
  if (pw.length < 10) return 0;
  const bits = guessBits(pw);
  if (bits >= STRONG_BITS) return 4;
  if (bits >= 60) return 3;
  if (bits >= 45) return 2;
  return 1;
}
