// Foundations: the design decisions every component is built from. All read straight from tokens.json.
import tokens from "../../../tokens/tokens.json";
import { Block, DoDontLists, PageHeader } from "@/docs/ui";

const theme = tokens.theme as unknown as Record<"light" | "dark", Record<string, string>>;
const color = tokens.color as unknown as Record<string, Record<string, string> | string>;
const hexOf = (ref: string) => {
  const m = /^\{color\.([^.}]+)(?:\.([^}]+))?\}$/.exec(ref);
  if (!m) return ref;
  const v = color[m[1]];
  return typeof v === "string" ? v : (m[2] && v?.[m[2]]) || ref;
};
const nameOf = (ref: string) => ref.replace(/^\{color\.|\}$/g, "").replace(".", "/");

export function ColourPage({ dark }: { dark: boolean }) {
  const jobs = Object.keys(theme.light);
  const groups = [...new Set(jobs.map(j => j.split("-")[0]))];
  const mode = dark ? "dark" : "light";
  return (
    <>
      <PageHeader eyebrow="Foundations" title="Colour" intro="Components never use a raw shade. They use colour jobs, like primary or muted-foreground, and each job points at a shade from the palette. The dark theme points the same jobs at different shades." />
      <Block title="How colour works" note="Two layers, the same as the Figma variables.">
        <div className="grid gap-16 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-20"><div className="type-body-strong">1. Palette (Primitives)</div><p className="mt-4 type-body text-muted-foreground">The paint tins, named by shade. Never used straight on a design.</p></div>
          <div className="rounded-lg border border-border bg-card p-20"><div className="type-body-strong">2. Colour jobs (Theme)</div><p className="mt-4 type-body text-muted-foreground">What a colour is for: background, primary, border, destructive. Designs and code only use these.</p></div>
        </div>
        <div className="mt-16">
          <DoDontLists dos={["Pick colours by job: text is foreground or muted-foreground", "Pair every status colour with an icon or words"]} donts={["Use a palette shade straight on a design", "Invent a new colour for one screen: add a job instead"]} />
        </div>
      </Block>
      <Block title="Colour jobs" note={`${jobs.length} jobs. Showing the ${mode} theme: use the switch at the top to compare.`}>
        {groups.map(g => (
          <div key={g} className="mb-32 last:mb-0">
            <div className="mb-12 type-label text-muted-foreground">{g.toUpperCase()}</div>
            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {jobs.filter(j => j.split("-")[0] === g).map(j => (
                <div key={j} className="flex items-start gap-12">
                  <div className="size-control-lg shrink-0 rounded-md border border-border" style={{ background: `var(--${j})` }} />
                  <div className="min-w-0">
                    <div className="truncate type-data">{j}</div>
                    <div className="type-small text-muted-foreground">→ {nameOf(theme[mode][j])} · {hexOf(theme[mode][j])}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Block>
      <Block title="Palette" note="The primitives behind the jobs. Reference only.">
        <div className="flex flex-col gap-16">
          {Object.entries(color).filter(([k, v]) => k !== "base" && typeof v === "object").map(([scale, shades]) => (
            <div key={scale}>
              <div className="mb-6 type-label text-muted-foreground">{scale.toUpperCase()}</div>
              <div className="flex overflow-hidden rounded-md border border-border">
                {Object.entries(shades as Record<string, string>).map(([step, hex]) => <div key={step} className="h-[48px] min-w-0 flex-1" style={{ background: hex }} title={`${scale}/${step} · ${hex}`} />)}
              </div>
            </div>
          ))}
        </div>
      </Block>
    </>
  );
}

export function TypePage() {
  const type = tokens.type as unknown as Record<string, { family: string; size: number; lineHeight: number; weight: number }>;
  const fonts = [...new Set(Object.values(type).map(t => t.family))];
  return (
    <>
      <PageHeader eyebrow="Foundations" title="Typography" intro={`${Object.keys(type).length} text styles in ${fonts.join(" and ")}. In code each style is one class, like type-heading-2. In Figma it's the text style with the same name.`} />
      <Block title="Text styles">
        <div className="flex flex-col">
          {Object.entries(type).map(([name, t]) => (
            <div key={name} className="grid gap-8 border-b border-border py-16 last:border-0 md:grid-cols-[200px_1fr]">
              <div>
                <div className="type-body-strong">{name}</div>
                <div className="type-small text-muted-foreground">{t.size}/{t.lineHeight} · {t.family} {t.weight}</div>
                <div className="type-data text-muted-foreground">type-{name}</div>
              </div>
              <div className={`type-${name} min-w-0 truncate`}>The quick brown fox jumps over the lazy dog</div>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Do's and Don'ts">
        <DoDontLists dos={["One heading-1 per page, then heading-2 and heading-3 in order", "Keep body text at body size or larger"]} donts={["Skip heading levels to get a size", "Set custom sizes or weights outside these styles"]} />
      </Block>
    </>
  );
}

export function SpacePage() {
  const space = tokens.space as unknown as Record<string, number>;
  const radius = tokens.radius as unknown as Record<string, number>;
  const size = (tokens as unknown as { size?: Record<string, number> }).size || {};
  const shadow = (tokens as unknown as { shadow?: Record<string, unknown> }).shadow || {};
  return (
    <>
      <PageHeader eyebrow="Foundations" title="Spacing & shape" intro="Spacing, corners, sizes and shadows. Numbers are pixels: space-16 is 16px in Figma and p-16 in code." />
      <Block title="Space" note="Gaps and padding. Use only these steps.">
        <div className="flex flex-col gap-8">
          {Object.entries(space).map(([k, v]) => (
            <div key={k} className="grid grid-cols-[96px_1fr] items-center gap-16"><span className="type-data">space-{k}</span><div className="h-[12px] rounded-sm bg-primary" style={{ width: Math.max(v, 1) }} /></div>
          ))}
        </div>
      </Block>
      <Block title="Corners (radius)">
        <div className="grid gap-16 sm:grid-cols-3 lg:grid-cols-6">
          {Object.entries(radius).map(([k, v]) => (
            <div key={k}><div className="h-[72px] border border-border-strong bg-muted" style={{ borderRadius: v }} /><div className="mt-8 type-data">radius-{k} · {v > 999 ? "full" : `${v}px`}</div></div>
          ))}
        </div>
      </Block>
      {Object.keys(size).length > 0 && (
        <Block title="Sizes" note="Heights of controls and icons.">
          <div className="flex flex-col gap-8">
            {Object.entries(size).map(([k, v]) => <div key={k} className="grid grid-cols-[150px_60px_1fr] items-center gap-16"><span className="type-data">size-{k}</span><span className="type-small">{v}px</span><div className="h-[8px] rounded-sm bg-muted" style={{ width: v }} /></div>)}
          </div>
        </Block>
      )}
      {Object.keys(shadow).length > 0 && (
        <Block title="Shadows" note="Raised things only. The higher it floats, the bigger the shadow.">
          <div className="grid gap-24 sm:grid-cols-3 lg:grid-cols-5">
            {Object.keys(shadow).map(k => <div key={k}><div className="h-[72px] rounded-lg bg-card" style={{ boxShadow: `var(--shadow-${k})` }} /><div className="mt-12 type-data">shadow-{k}</div></div>)}
          </div>
        </Block>
      )}
      <Block title="Do's and Don'ts">
        <DoDontLists dos={["Use bigger gaps between groups than inside them", "Match corner size to the object: small things, small corners"]} donts={["Nudge things with in-between values", "Add shadows to flat things like list rows"]} />
      </Block>
    </>
  );
}
