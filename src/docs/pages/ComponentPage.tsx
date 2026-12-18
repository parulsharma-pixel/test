import { ArrowLeftIcon, ArrowRightIcon, ExternalLinkIcon } from "lucide-react";
import { Badge } from "@/index";
import { COMPONENTS, type ComponentDoc } from "@/docs/content";
import { EXAMPLES } from "@/docs/examples";
import { GUIDANCE } from "@/docs/guidance";
import { Block, Bullets, Canvas, CodeBlock, DoDontLists, PageHeader } from "@/docs/ui";
import { href } from "@/docs/router";
import { REPO } from "@/docs/site";

const SECTIONS = [["example", "Example"], ["when", "When to use"], ["do-dont", "Do's and Don'ts"], ["a11y", "Accessibility"], ["props", "Properties"], ["code", "Code"]] as const;

export function ComponentPage({ doc }: { doc: ComponentDoc }) {
  const Example = EXAMPLES[doc.slug];
  const Guidance = GUIDANCE[doc.slug];
  const i = COMPONENTS.indexOf(doc);
  const prev = COMPONENTS[i - 1];
  const next = COMPONENTS[i + 1];
  const shown = SECTIONS.filter(([id]) => (id !== "props" || doc.props.length) && (id !== "code" || doc.code) && (id !== "when" || doc.use.length) && (id !== "a11y" || doc.a11y.length));
  return (
    <div className="flex gap-48">
      <article className="min-w-0 flex-1">
        <PageHeader eyebrow={doc.group} title={doc.name} intro={doc.what}>
          <Badge variant="success">Stable</Badge>
          {doc.figma ? <Badge variant="secondary">Figma page: ↳ {doc.figma}</Badge> : <Badge variant="secondary">Code only</Badge>}
        </PageHeader>

        <Block id="example" title="Example" note={doc.spec || undefined}>
          <Canvas>{Example ? <Example /> : <span className="type-body text-muted-foreground">This component is in Figma. Its code example arrives when it is built in code.</span>}</Canvas>
          <p className="mt-8 type-small text-muted-foreground">Live and clickable. Use the Light / Dark switch at the top to see the dark theme.</p>
        </Block>

        {doc.use.length > 0 && <Block id="when" title="When to use"><Bullets items={doc.use} /></Block>}

        <Block id="do-dont" title="Do's and Don'ts">
          {Guidance && <div className="mb-24"><Guidance /></div>}
          <DoDontLists dos={doc.do.length ? doc.do : ["Follow the examples above"]} donts={doc.dont.length ? doc.dont : ["Change colours or sizes by hand: use the variants"]} />
        </Block>

        {doc.a11y.length > 0 && <Block id="a11y" title="Accessibility" note="So everyone can use it: keyboard, screen reader and low-vision users."><Bullets items={doc.a11y} /></Block>}

        {doc.props.length > 0 && (
          <Block id="props" title="Properties" note="The options you set in Figma. Code uses the same names.">
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left">
                <thead><tr className="border-b border-border bg-muted">{["Property", "Values", "Notes"].map(h => <th key={h} className="px-16 py-8 type-label text-muted-foreground">{h.toUpperCase()}</th>)}</tr></thead>
                <tbody>
                  {doc.props.map(([name, vals, note]) => (
                    <tr key={name} className="border-b border-border last:border-0">
                      <td className="px-16 py-12 align-top type-data">{name}</td>
                      <td className="px-16 py-12 align-top type-small">{vals}</td>
                      <td className="px-16 py-12 align-top type-small text-muted-foreground">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Block>
        )}

        {doc.code && (
          <Block id="code" title="Code" note="For whoever builds the product. Use it like this.">
            <CodeBlock code={doc.code} />
            {REPO && doc.file && (
              <a href={`${REPO}/blob/main/${doc.file}`} target="_blank" rel="noreferrer" className="mt-12 inline-flex items-center gap-6 type-small text-muted-foreground underline underline-offset-4 hover:text-foreground">
                {doc.file} <ExternalLinkIcon className="size-icon-sm" />
              </a>
            )}
          </Block>
        )}

        <nav className="flex justify-between gap-16 border-t border-border py-32" aria-label="Previous and next component">
          {prev ? <a href={href(`/components/${prev.slug}`)} className="flex items-center gap-8 type-body hover:text-muted-foreground"><ArrowLeftIcon className="size-icon" />{prev.name}</a> : <span />}
          {next && <a href={href(`/components/${next.slug}`)} className="flex items-center gap-8 type-body hover:text-muted-foreground">{next.name}<ArrowRightIcon className="size-icon" /></a>}
        </nav>
      </article>

      <aside className="sticky top-[88px] hidden h-fit w-[160px] shrink-0 pt-48 xl:block" aria-label="On this page">
        <div className="mb-8 type-label text-muted-foreground">ON THIS PAGE</div>
        <ul className="flex flex-col gap-4">
          {shown.map(([id, label]) => (
            <li key={id}><button type="button" onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })} className="cursor-pointer py-2 text-left type-small text-muted-foreground hover:text-foreground">{label}</button></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
