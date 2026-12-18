// The docs site: a header, a side menu, and one page at a time.
// Every page reads tokens/tokens.json and src/docs/docs.json, which the
// Figma plugin writes, so the docs always match Figma.
import * as React from "react";
import { ExternalLinkIcon, MenuIcon, MoonIcon, SearchIcon, SunIcon, XIcon } from "lucide-react";
import { Badge, Button, Input, Toaster, TooltipProvider } from "@/index";
import { cn } from "@/lib/utils";
import { COMPONENTS, GROUPS } from "@/docs/content";
import { href, useRoute } from "@/docs/router";
import { NAME, REPO, VERSION } from "@/docs/site";
import { Markdown, PageHeader } from "@/docs/ui";
import { ComponentPage } from "@/docs/pages/ComponentPage";
import { ColourPage, SpacePage, TypePage } from "@/docs/pages/Foundations";
import { ComponentsOverview, HomePage } from "@/docs/pages/Home";
import changelog from "../CHANGELOG.md?raw";

const START = [["/", "Overview"], ["/versioning", "How changes work"], ["/changelog", "Changelog"]] as const;
const FOUNDATIONS = [["/foundations/colour", "Colour"], ["/foundations/typography", "Typography"], ["/foundations/spacing", "Spacing & shape"]] as const;

const VERSIONING = `## Version numbers

Every release has three numbers, like 1.4.2.

- The first number goes up when something is removed or renamed, so products may need changes (2.0.0).
- The middle number goes up when something new is added, like a component or a colour job (1.1.0).
- The last number goes up for fixes and small tweaks, like a colour that is a little darker (1.0.1).

## How a change travels

- A designer changes colours, type or components in Figma.
- The Figma plugin sends the change to GitHub as a pull request, with a before and after table.
- Someone reviews it and merges it. This site updates about two minutes later.
- When it is time, the plugin publishes a release with the next number and notes from the changelog.`;

function useTheme() {
  const [dark, setDark] = React.useState(() => {
    const saved = localStorage.getItem("ds-theme");
    return saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  });
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("ds-theme", dark ? "dark" : "light");
  }, [dark]);
  return [dark, setDark] as const;
}

function NavLink({ to, label, current }: { to: string; label: string; current: boolean }) {
  return (
    <a href={href(to)} aria-current={current ? "page" : undefined}
      className="relative block rounded-md py-6 pr-8 pl-12 type-body text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground aria-[current=page]:before:absolute aria-[current=page]:before:inset-y-8 aria-[current=page]:before:left-0 aria-[current=page]:before:w-[2px] aria-[current=page]:before:rounded-full aria-[current=page]:before:bg-primary">
      {label}
    </a>
  );
}

function SideNav({ path, onPick }: { path: string; onPick: () => void }) {
  const [q, setQ] = React.useState("");
  const match = (s: string) => s.toLowerCase().includes(q.trim().toLowerCase());
  React.useEffect(() => { document.querySelector('nav[aria-label="Docs"] [aria-current="page"]')?.scrollIntoView({ block: "nearest" }); }, [path]);
  const section = (title: string, items: readonly (readonly [string, string])[]) => {
    const shown = items.filter(([, l]) => match(l));
    if (!shown.length) return null;
    return (
      <div key={title} className="mb-20">
        <div className="mb-4 pl-12 type-label text-muted-foreground">{title.toUpperCase()}</div>
        {shown.map(([to, l]) => <NavLink key={to} to={to} label={l} current={path === to} />)}
      </div>
    );
  };
  return (
    <nav aria-label="Docs" onClick={e => (e.target as HTMLElement).closest("a") && onPick()}>
      <div className="relative mb-20">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-12 size-icon -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Find a component" aria-label="Find a component" className="pl-36" />
      </div>
      {section("Get started", START)}
      {section("Foundations", FOUNDATIONS)}
      {GROUPS.map(g => section(g, COMPONENTS.filter(c => c.group === g).map(c => [`/components/${c.slug}`, c.name] as const)))}
      {q && !COMPONENTS.some(c => match(c.name)) && <p className="pl-12 type-small text-muted-foreground">Nothing called “{q}”.</p>}
    </nav>
  );
}

function Page({ path, dark }: { path: string; dark: boolean }) {
  if (path === "/") return <HomePage />;
  if (path === "/components") return <ComponentsOverview />;
  if (path === "/foundations/colour") return <ColourPage dark={dark} />;
  if (path === "/foundations/typography") return <TypePage />;
  if (path === "/foundations/spacing") return <SpacePage />;
  if (path === "/changelog") return <><PageHeader eyebrow="Get started" title="Changelog" intro="Every version, newest first, in plain words." /><div className="pb-48"><Markdown source={changelog} /></div></>;
  if (path === "/versioning") return <><PageHeader eyebrow="Get started" title="How changes work" intro="Version numbers, and how a change travels from Figma to code." /><div className="pb-48"><Markdown source={VERSIONING} /></div></>;
  const doc = COMPONENTS.find(c => path === `/components/${c.slug}`);
  if (doc) return <ComponentPage key={doc.slug} doc={doc} />;
  return <PageHeader title="Page not found" intro={<>There's no page here. <a className="underline" href={href("/")}>Go to the overview</a>.</>} />;
}

export function App() {
  const path = useRoute();
  const [dark, setDark] = useTheme();
  const [menuOpen, setMenuOpen] = React.useState(false);
  React.useEffect(() => {
    const doc = COMPONENTS.find(c => path === `/components/${c.slug}`);
    const other = [...START, ...FOUNDATIONS].find(([to]) => to === path)?.[1];
    const title = doc?.name ?? (path === "/components" ? "Components" : path !== "/" ? other : null);
    document.title = title ? `${title} · ${NAME}` : NAME;
  }, [path]);

  return (
    <TooltipProvider>
      <div className="min-h-screen">
        <header className="sticky top-0 z-40 border-b border-border bg-background">
          <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between gap-12 px-24">
            <div className="flex items-center gap-12">
              <Button variant="ghost" size="icon" className="md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(o => !o)}>{menuOpen ? <XIcon /> : <MenuIcon />}</Button>
              <a href={href("/")} className="type-body-strong">{NAME}</a>
              <a href={href("/changelog")}><Badge variant="outline">v{VERSION}</Badge></a>
            </div>
            <div className="flex items-center gap-8">
              {REPO && <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex"><a href={REPO} target="_blank" rel="noreferrer">GitHub<ExternalLinkIcon /></a></Button>}
              <Button variant="outline" size="sm" onClick={() => setDark(d => !d)}>{dark ? <SunIcon /> : <MoonIcon />}{dark ? "Light" : "Dark"}</Button>
            </div>
          </div>
        </header>
        <div className="mx-auto flex max-w-[1280px] gap-48 px-24">
          <aside className={cn("shrink-0 overflow-y-auto py-32 md:sticky md:top-[64px] md:block md:h-[calc(100vh-64px)] md:w-[220px]", menuOpen ? "fixed inset-x-0 top-[64px] bottom-0 z-30 block bg-background px-24" : "hidden")}>
            <SideNav path={path} onPick={() => setMenuOpen(false)} />
          </aside>
          <main className="min-w-0 flex-1">
            <Page path={path} dark={dark} />
            <footer className="border-t border-border py-32 type-small text-muted-foreground">
              {NAME} {VERSION} · designed in Figma, sent to code with the Parul Design System plugin
              {REPO && <> · <a href={REPO} className="underline underline-offset-4" target="_blank" rel="noreferrer">GitHub</a></>}
            </footer>
          </main>
        </div>
      </div>
      <Toaster />
    </TooltipProvider>
  );
}
