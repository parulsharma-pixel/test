import * as React from "react";
import { CheckIcon, CopyIcon, MoonIcon, SunIcon } from "lucide-react";
import tokens from "../tokens/tokens.json";
import docs from "./docs/docs.json";
import changelog from "../CHANGELOG.md?raw";
import pkg from "../package.json";
import { demos } from "@/docs/demos";
import { Badge, Button } from "@/index";
import { cn } from "@/lib/utils";

// The docs site. Every page reads tokens/tokens.json and src/docs/docs.json,
// which the Figma plugin writes, so the docs always match Figma.

type Doc = { name: string; what: string; sections: { label: string; text: string }[] };
const DOCS = (docs as { components: Doc[] }).components;
const pages = [
  { id: "", label: "Overview", group: "Start" },
  { id: "colours", label: "Colours", group: "Foundations" },
  { id: "type", label: "Text styles", group: "Foundations" },
  { id: "shape", label: "Spacing and shape", group: "Foundations" },
  ...Object.keys(demos).map(n => ({ id: n.toLowerCase(), label: n, group: "Components" })),
  { id: "changelog", label: "Changelog", group: "Start" },
];

function useHash() {
  const [hash, setHash] = React.useState(() => location.hash.replace(/^#\/?/, ""));
  React.useEffect(() => {
    const on = () => { setHash(location.hash.replace(/^#\/?/, "")); window.scrollTo(0, 0); };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return hash;
}

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="relative rounded-md border border-border bg-muted">
      <pre className="overflow-x-auto p-16 pr-48 type-data"><code>{code}</code></pre>
      <Button size="icon" variant="ghost" className="absolute top-6 right-6" aria-label="Copy code"
        onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
    </div>
  );
}

function Heading({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <div className="flex flex-col gap-8 pb-32">
      <p className="type-label text-muted-foreground">{kicker.toUpperCase()}</p>
      <h1 className="type-heading-1">{title}</h1>
      {lead && <p className="max-w-[640px] type-body-large text-muted-foreground">{lead}</p>}
    </div>
  );
}

function ColourPage() {
  const modes = ["light", "dark"] as const;
  const theme = tokens.theme as Record<string, Record<string, string>>;
  const color = tokens.color as Record<string, Record<string, string>>;
  const hexOf = (ref: string) => { const m = /^\{color\.([^.]+)\.([^}]+)\}$/.exec(ref); return m ? color[m[1]]?.[m[2]] ?? ref : ref; };
  return (
    <>
      <Heading kicker="Foundations" title="Colours" lead="Use colour jobs (like primary or muted-foreground), never raw paint. Each job has a Light and a Dark value." />
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-[1fr_auto_auto] gap-16 type-label text-muted-foreground"><span>JOB</span><span className="w-[108px]">LIGHT</span><span className="w-[108px]">DARK</span></div>
        {Object.keys(theme.light).map(job => (
          <div key={job} className="grid grid-cols-[1fr_auto_auto] items-center gap-16 border-b border-border py-8">
            <code className="type-data">{job}</code>
            {modes.map(m => (
              <div key={m} className="flex items-center gap-8">
                <span className="size-[28px] rounded-sm border border-border" style={{ background: hexOf(theme[m][job]) }} />
                <span className="w-[72px] type-small text-muted-foreground">{hexOf(theme[m][job])}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <h2 className="pt-40 pb-16 type-heading-2">Paint tins</h2>
      <div className="flex flex-col gap-12">
        {Object.entries(color).filter(([f]) => f !== "base").map(([fam, scale]) => (
          <div key={fam} className="grid grid-cols-[100px_1fr] items-center gap-12">
            <span className="type-small">{fam}</span>
            <div className="flex overflow-hidden rounded-md">{Object.entries(scale).map(([s, hex]) => <div key={s} title={`${fam}-${s} ${hex}`} className="h-[32px] flex-1" style={{ background: hex }} />)}</div>
          </div>
        ))}
      </div>
    </>
  );
}

function TypePage() {
  const type = tokens.type as Record<string, { family: string; size: number; lineHeight: number; weight: number }>;
  return (
    <>
      <Heading kicker="Foundations" title="Text styles" lead="Use the class type-<name> in code, or the text style of the same name in Figma." />
      <div className="flex flex-col">
        {Object.entries(type).map(([name, t]) => (
          <div key={name} className="flex flex-col gap-4 border-b border-border py-16">
            <span className="type-small text-muted-foreground">type-{name} · {t.family} {t.weight} · {t.size}/{t.lineHeight}px</span>
            <span className={`type-${name}`}>The quick brown fox jumps</span>
          </div>
        ))}
      </div>
    </>
  );
}

function ShapePage() {
  const space = tokens.space as Record<string, number>;
  const radius = tokens.radius as Record<string, number>;
  const shadow = tokens.shadow as Record<string, unknown>;
  return (
    <>
      <Heading kicker="Foundations" title="Spacing and shape" lead="Spacing classes use the number of pixels: p-16 is 16px of padding, gap-8 is an 8px gap." />
      <h2 className="pb-16 type-heading-3">Spacing</h2>
      <div className="flex flex-col gap-6">
        {Object.entries(space).map(([k, v]) => (
          <div key={k} className="grid grid-cols-[80px_1fr] items-center gap-12"><code className="type-data">space-{k}</code><div className="h-[12px] rounded-sm bg-primary" style={{ width: v }} /></div>
        ))}
      </div>
      <h2 className="pt-40 pb-16 type-heading-3">Corners</h2>
      <div className="flex flex-wrap gap-16">
        {Object.entries(radius).map(([k, v]) => (
          <div key={k} className="flex flex-col items-center gap-6"><div className="size-[64px] border border-border-strong bg-muted" style={{ borderRadius: v }} /><code className="type-data">rounded-{k}</code></div>
        ))}
      </div>
      {Object.keys(shadow).length > 0 && (
        <>
          <h2 className="pt-40 pb-16 type-heading-3">Shadows</h2>
          <div className="flex flex-wrap gap-24">
            {Object.keys(shadow).map(k => <div key={k} className="flex size-[96px] items-center justify-center rounded-lg bg-card type-small" style={{ boxShadow: `var(--shadow-${k})` }}>shadow-{k}</div>)}
          </div>
        </>
      )}
    </>
  );
}

function ComponentPage({ name }: { name: string }) {
  const d = DOCS.find(x => x.name === name);
  const code = d?.sections.find(s => /code/i.test(s.label))?.text;
  return (
    <>
      <Heading kicker="Component" title={name} lead={d?.what} />
      <div className="rounded-lg border border-border bg-background p-32">{demos[name]}</div>
      <div className="flex flex-col gap-24 pt-32">
        {d?.sections.filter(s => !/code/i.test(s.label)).map(s => (
          <section key={s.label} className="flex flex-col gap-6">
            <h2 className="type-label text-muted-foreground">{s.label.toUpperCase()}</h2>
            <p className="max-w-[640px] type-body">{s.text}</p>
          </section>
        ))}
        {code && (
          <section className="flex flex-col gap-6">
            <h2 className="type-label text-muted-foreground">CODE</h2>
            <CodeBlock code={code} />
          </section>
        )}
      </div>
    </>
  );
}

function Markdown({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-8">
      {text.split("\n").map((line, i) => {
        if (line.startsWith("# ")) return null;
        if (line.startsWith("## ")) return <h2 key={i} className="pt-24 type-heading-3">{line.slice(3)}</h2>;
        if (line.startsWith("### ")) return <h3 key={i} className="pt-8 type-body-strong">{line.slice(4)}</h3>;
        if (line.startsWith("- ")) return <p key={i} className="pl-16 type-body before:mr-8 before:content-['•']">{line.slice(2).replace(/`/g, "")}</p>;
        return line.trim() ? <p key={i} className="type-body text-muted-foreground">{line}</p> : null;
      })}
    </div>
  );
}

function Overview() {
  return (
    <>
      <Heading kicker={`Version ${pkg.version}`} title={tokens.$meta.name} lead="The colours, text styles, spacing and components for every product we build. Made in Figma, sent to code with the Parul Design System plugin." />
      <div className="grid gap-16 sm:grid-cols-3">
        {[["Foundations", "Colours, text styles, spacing and corners.", "colours"], ["Components", `${Object.keys(demos).length} components, each with examples and code.`, "button"], ["Changelog", "What changed in each version.", "changelog"]].map(([t, d, id]) => (
          <a key={id} href={`#/${id}`} className="flex flex-col gap-6 rounded-lg border border-border bg-card p-24 transition-colors hover:bg-accent">
            <span className="type-heading-3">{t}</span><span className="type-body text-muted-foreground">{d}</span>
          </a>
        ))}
      </div>
      <h2 className="pt-40 pb-12 type-heading-3">Use it in a product</h2>
      <CodeBlock code={`import { Button } from "@/index";\n\n<Button variant="${"brand"}">Book a call</Button>`} />
    </>
  );
}

export function App() {
  const hash = useHash();
  const [dark, setDark] = React.useState(() => matchMedia("(prefers-color-scheme: dark)").matches);
  React.useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  const comp = Object.keys(demos).find(n => n.toLowerCase() === hash);
  const groups = ["Start", "Foundations", "Components"];
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col gap-24 border-border p-24 md:sticky md:top-0 md:h-screen md:w-[240px] md:overflow-y-auto md:border-r">
        <div className="flex items-center justify-between gap-8">
          <a href="#/" className="type-body-strong">{tokens.$meta.name}</a>
          <Badge variant="secondary">v{pkg.version}</Badge>
        </div>
        <nav className="flex flex-col gap-16">
          {groups.map(g => (
            <div key={g} className="flex flex-col gap-2">
              <span className="px-8 pb-4 type-label text-muted-foreground">{g.toUpperCase()}</span>
              {pages.filter(p => p.group === g).map(p => (
                <a key={p.id} href={`#/${p.id}`} className={cn("rounded-md px-8 py-6 type-body hover:bg-accent", hash === p.id && "bg-accent type-body-strong")}>{p.label}</a>
              ))}
            </div>
          ))}
        </nav>
        <Button variant="outline" size="sm" className="mt-auto" onClick={() => setDark(d => !d)}>{dark ? <SunIcon /> : <MoonIcon />}{dark ? "Light" : "Dark"}</Button>
      </aside>
      <main className="w-full max-w-[880px] px-24 py-48 md:px-48">
        {hash === "" && <Overview />}
        {hash === "colours" && <ColourPage />}
        {hash === "type" && <TypePage />}
        {hash === "shape" && <ShapePage />}
        {hash === "changelog" && (<><Heading kicker="History" title="Changelog" /><Markdown text={changelog} /></>)}
        {comp && <ComponentPage name={comp} />}
      </main>
    </div>
  );
}
