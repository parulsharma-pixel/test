// Small building blocks for the docs site. They use only the design system's own tokens.
import * as React from "react";
import { CheckIcon, CopyIcon, XIcon } from "lucide-react";
import { Button } from "@/index";
import { cn } from "@/lib/utils";

/** One labelled row of examples, e.g. "Primary" or "Size". */
export function Row({ label, note, children, className }: { label?: string; note?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="border-b border-border py-20 first:pt-0 last:border-0 last:pb-0">
      {label && (
        <div className="mb-12 flex flex-wrap items-baseline gap-x-8 gap-y-2">
          <span className="type-label text-muted-foreground">{label.toUpperCase()}</span>
          {note && <span className="type-small text-muted-foreground">{note}</span>}
        </div>
      )}
      <div className={cn("flex flex-wrap items-center gap-12", className)}>{children}</div>
    </div>
  );
}

/** Page title block: small group label, big title, one-line intro. */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="pt-48 pb-32">
      {eyebrow && <div className="type-label text-muted-foreground">{eyebrow.toUpperCase()}</div>}
      <h1 className="mt-8 type-heading-1">{title}</h1>
      {intro && <p className="mt-12 max-w-[680px] type-body-large text-muted-foreground">{intro}</p>}
      {children && <div className="mt-16 flex flex-wrap items-center gap-8">{children}</div>}
    </div>
  );
}

/** A titled block inside a page. The id lets the "On this page" links jump to it. */
export function Block({ id, title, note, children }: { id?: string; title: string; note?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-80 border-t border-border py-32">
      <h2 className="type-heading-2">{title}</h2>
      {note && <p className="mt-4 max-w-[680px] type-body text-muted-foreground">{note}</p>}
      <div className="mt-20">{children}</div>
    </section>
  );
}

/** The live example area, like a Figma frame. */
export function Canvas({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-lg border border-border bg-background p-32", className)}>{children}</div>;
}

export function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-8", className)}>
      {items.map(x => (
        <li key={x} className="flex gap-8 type-body">
          <span className="mt-8 size-[4px] shrink-0 rounded-full bg-muted-foreground" aria-hidden />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

/** Do / Don't written as two lists side by side. */
export function DoDontLists({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <div className="grid gap-16 md:grid-cols-2">
      <RuleList kind="do" items={dos} />
      <RuleList kind="dont" items={donts} />
    </div>
  );
}

function RuleList({ kind, items }: { kind: "do" | "dont"; items: string[] }) {
  const isDo = kind === "do";
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className={cn("h-[4px]", isDo ? "bg-success" : "bg-destructive")} />
      <div className="p-20">
        <div className={cn("mb-12 flex items-center gap-8 type-body-strong", isDo ? "text-success-text" : "text-destructive-text")}>
          {isDo ? <CheckIcon className="size-icon" /> : <XIcon className="size-icon" />}
          {isDo ? "Do" : "Don't"}
        </div>
        <ul className="flex flex-col gap-8">
          {items.map(x => (
            <li key={x} className="flex gap-8 type-body">
              <span className={cn("shrink-0", isDo ? "text-success-text" : "text-destructive-text")} aria-hidden>{isDo ? "✓" : "✕"}</span>
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** A picture-style Do or Don't: a small live example with a caption under a coloured bar. */
export function Rule({ kind, caption, children }: { kind: "do" | "dont"; caption: string; children: React.ReactNode }) {
  const isDo = kind === "do";
  return (
    <figure className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="flex min-h-[160px] flex-1 items-center justify-center bg-background p-24">{children}</div>
      <div className={cn("h-[4px]", isDo ? "bg-success" : "bg-destructive")} />
      <figcaption className="flex gap-8 p-16 type-body">
        <span className={cn("type-body-strong", isDo ? "text-success-text" : "text-destructive-text")}>{isDo ? "Do" : "Don't"}</span>
        <span className="text-muted-foreground">{caption}</span>
      </figcaption>
    </figure>
  );
}

export function RulePair({ children }: { children: React.ReactNode }) {
  return <div className="mb-16 grid gap-16 last:mb-0 md:grid-cols-2">{children}</div>;
}

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="relative rounded-lg border border-border bg-muted">
      <pre className="overflow-x-auto p-16 pr-48 type-data text-foreground"><code>{code}</code></pre>
      <Button size="icon" variant="ghost" className="absolute top-6 right-6" aria-label="Copy code"
        onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
    </div>
  );
}

/** Very small Markdown reader for CHANGELOG.md: headings, lists, bold, code, links. */
export function Markdown({ source }: { source: string }) {
  const inline = (s: string): React.ReactNode[] =>
    s.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g).map((p, n) => {
      if (p.startsWith("**")) return <strong key={n} className="font-medium">{p.slice(2, -2)}</strong>;
      if (p.startsWith("`")) return <code key={n} className="rounded-sm bg-muted px-4 type-data">{p.slice(1, -1)}</code>;
      const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      return m ? <a key={n} href={m[2]} className="underline underline-offset-4 hover:text-muted-foreground">{m[1]}</a> : p;
    });
  const out: React.ReactNode[] = [];
  const lines = source.replace(/\r/g, "").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l.trim() || l.startsWith("<!--") || l.startsWith("# ")) continue;
    if (l.startsWith("## ")) { out.push(<h2 key={i} className="mt-40 border-t border-border pt-32 type-heading-2 first:mt-0 first:border-0 first:pt-0">{inline(l.slice(3))}</h2>); continue; }
    if (l.startsWith("### ")) { out.push(<h3 key={i} className="mt-24 type-heading-3">{inline(l.slice(4))}</h3>); continue; }
    if (/^[-*] /.test(l)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) items.push(lines[i++].slice(2));
      i--;
      out.push(<ul key={i} className="mt-12 flex list-disc flex-col gap-6 pl-20 type-body">{items.map((x, n) => <li key={n}>{inline(x)}</li>)}</ul>);
      continue;
    }
    out.push(<p key={i} className="mt-12 max-w-[720px] type-body">{inline(l)}</p>);
  }
  return <div>{out}</div>;
}
