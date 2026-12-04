import { Link } from "@tanstack/react-router";
import { SUPPORT_EMAIL } from "@/lib/contact";

export function Clause({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-xl font-medium">{title}</h2>
      <div className="mt-3 grid gap-3 text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground [&_li]:ml-5 [&_li]:list-disc [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:grid [&_ul]:gap-1.5">
        {children}
      </div>
    </section>
  );
}

export function Mail() {
  return (
    <a
      href={`mailto:${SUPPORT_EMAIL}`}
      className="font-medium text-foreground underline underline-offset-4"
    >
      {SUPPORT_EMAIL}
    </a>
  );
}

/** A link to another page of the site, inside the text. */
export function To({
  to,
  children,
}: {
  to: "/terms" | "/privacy" | "/dpa" | "/security";
  children: React.ReactNode;
}) {
  return (
    <Link to={to} className="underline underline-offset-4">
      {children}
    </Link>
  );
}
