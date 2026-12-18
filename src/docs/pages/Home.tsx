import { ArrowRightIcon, BookOpenIcon, BoxesIcon, HistoryIcon, PaletteIcon } from "lucide-react";
import { Badge, Button, Card, CardDescription, CardHeader, CardTitle } from "@/index";
import tokens from "../../../tokens/tokens.json";
import { COMPONENTS, GROUPS } from "@/docs/content";
import { Block, Bullets, CodeBlock, PageHeader } from "@/docs/ui";
import { href } from "@/docs/router";
import { NAME, VERSION } from "@/docs/site";

export function HomePage() {
  const tiles = [
    { icon: PaletteIcon, title: "Foundations", text: "Colour, type, spacing and shape: the decisions everything is built from.", to: "/foundations/colour" },
    { icon: BoxesIcon, title: "Components", text: `${COMPONENTS.length} pages, each with live examples, Do's and Don'ts, and accessibility notes.`, to: "/components" },
    { icon: BookOpenIcon, title: "How changes work", text: "Version numbers, and how a change travels from Figma to code.", to: "/versioning" },
    { icon: HistoryIcon, title: "Changelog", text: "What changed in each version, in plain words.", to: "/changelog" },
  ];
  const groups = GROUPS.filter(g => COMPONENTS.some(c => c.group === g));
  return (
    <>
      <div className="pt-64 pb-48">
        <Badge variant="brand">Version {VERSION}</Badge>
        <h1 className="mt-16 max-w-[720px] type-display">{NAME}</h1>
        <p className="mt-16 max-w-[640px] type-body-large text-muted-foreground">
          One set of colours, type, spacing and components, designed in Figma and mirrored in code with the same names. Change a foundation once and every product follows.
        </p>
        <div className="mt-24 flex flex-wrap gap-8">
          <Button asChild><a href={href("/components")}>Browse components<ArrowRightIcon /></a></Button>
          <Button variant="outline" asChild><a href={href("/foundations/colour")}>Start with foundations</a></Button>
        </div>
      </div>

      <div className="grid gap-16 pb-48 sm:grid-cols-2">
        {tiles.map(({ icon: Icon, title, text, to }) => (
          <a key={title} href={href(to)} className="group rounded-lg outline-none focus-visible:focus-ring">
            <Card className="h-full transition-colors group-hover:bg-accent">
              <CardHeader><Icon className="mb-8 size-icon-lg text-muted-foreground" /><CardTitle>{title}</CardTitle><CardDescription>{text}</CardDescription></CardHeader>
            </Card>
          </a>
        ))}
      </div>

      <Block title="At a glance">
        <div className="grid grid-cols-2 gap-16 md:grid-cols-4">
          {[[Object.keys(tokens.theme.light).length, "colour jobs, Light and Dark"], [Object.keys(tokens.type).length, "text styles"], [COMPONENTS.length, "component pages"], [groups.length, "component groups"]].map(([n, l]) => (
            <div key={String(l)}><div className="type-display">{n}</div><div className="type-small text-muted-foreground">{l}</div></div>
          ))}
        </div>
      </Block>

      <Block title="How to use this system">
        <div className="grid gap-24 md:grid-cols-2">
          <div>
            <div className="mb-8 type-heading-3">When designing</div>
            <Bullets items={["Use the components from the Figma file; don't detach them", "Pick colours by job (primary, muted-foreground), never a raw shade", "Check the component's page here for when to use it", "Need something new? Add it to the system, so every product gets it"]} />
          </div>
          <div>
            <div className="mb-8 type-heading-3">When building a product</div>
            <Bullets items={["Import components from this package: the names match Figma", "Use the Code section on each page", "Before updating, read the changelog for anything marked Breaking"]} />
          </div>
        </div>
      </Block>

      <Block title="Use it in a product">
        <CodeBlock code={`import { Button } from "@/index";\n\n<Button variant="brand">Book a call</Button>`} />
      </Block>
    </>
  );
}

export function ComponentsOverview() {
  return (
    <>
      <PageHeader eyebrow="Components" title="All components" intro={`${COMPONENTS.length} components, grouped by what they do. Each has its own page with examples and code.`} />
      {GROUPS.filter(g => COMPONENTS.some(c => c.group === g)).map(g => (
        <Block key={g} title={g}>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {COMPONENTS.filter(c => c.group === g).map(c => (
              <a key={c.slug} href={href(`/components/${c.slug}`)} className="rounded-lg border border-border bg-card p-16 outline-none transition-colors hover:bg-accent focus-visible:focus-ring">
                <span className="type-body-strong">{c.name}</span>
                <p className="mt-4 line-clamp-2 type-small text-muted-foreground">{c.what}</p>
              </a>
            ))}
          </div>
        </Block>
      ))}
    </>
  );
}
