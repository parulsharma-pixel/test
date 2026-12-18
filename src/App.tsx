import * as React from "react";
import { InfoIcon, MoonIcon, SunIcon, SparklesIcon, TriangleAlertIcon, CircleCheckIcon } from "lucide-react";
import tokens from "../tokens/tokens.json";
import {
  Alert, AlertDescription, AlertTitle, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Checkbox, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose,
  Field, FieldDescription, FieldLabel, Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch,
  Tabs, TabsContent, TabsList, TabsTrigger, Tooltip, TooltipContent, TooltipTrigger,
} from "@/index";

// A one-page preview of the design system: colours, text styles and the 12 components.
// It reads tokens/tokens.json, so it always shows what is in the repo.

const BRAND = "brand";
type Variant = React.ComponentProps<typeof Button>["variant"];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-16 border-t border-border py-40">
      <h2 className="type-heading-2">{title}</h2>
      {children}
    </section>
  );
}

export function App() {
  const [dark, setDark] = React.useState(() => document.documentElement.classList.contains("dark"));
  React.useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  const jobs = Object.keys(tokens.theme.light);
  const type = Object.entries(tokens.type as Record<string, { size: number; lineHeight: number; weight: number }>);
  const variants: Variant[] = ["default", "secondary", "outline", "ghost", "destructive", "link", BRAND as Variant];

  return (
    <main className="mx-auto flex max-w-[1040px] flex-col px-24 py-48">
      <header className="flex flex-wrap items-center justify-between gap-16 pb-32">
        <div className="flex flex-col gap-4">
          <p className="type-label text-muted-foreground">DESIGN SYSTEM</p>
          <h1 className="type-heading-1">{tokens.$meta.name}</h1>
          <p className="type-body text-muted-foreground">Made with the Parul Design System Figma plugin. Every colour, size and text style comes from tokens/tokens.json.</p>
        </div>
        <Button variant="outline" onClick={() => setDark(d => !d)}>{dark ? <SunIcon /> : <MoonIcon />}{dark ? "Light" : "Dark"}</Button>
      </header>

      <Section title="Colours">
        <div className="grid grid-cols-2 gap-12 sm:grid-cols-4 md:grid-cols-6">
          {jobs.map(j => (
            <div key={j} className="flex flex-col gap-6">
              <div className="h-[56px] rounded-md border border-border" style={{ background: `var(--${j})` }} />
              <span className="type-small">{j}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Text styles">
        <div className="flex flex-col gap-12">
          {type.map(([name, t]) => (
            <div key={name} className="flex flex-wrap items-baseline gap-16">
              <span className="w-[140px] type-small text-muted-foreground">{name} · {t.size}/{t.lineHeight}</span>
              <span className={`type-${name}`}>The quick brown fox</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Button">
        <div className="flex flex-wrap items-center gap-12">
          {variants.map(v => <Button key={String(v)} variant={v}>{String(v)}</Button>)}
        </div>
        <div className="flex flex-wrap items-center gap-12">
          <Button size="sm">Small</Button><Button>Default</Button><Button size="lg">Large</Button>
          <Button size="icon" aria-label="Sparkle"><SparklesIcon /></Button><Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Input, Field and Select">
        <div className="grid gap-24 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input id="email" placeholder="you@example.com" />
            <FieldDescription>We only use it to send your receipts.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Plan</FieldLabel>
            <Select defaultValue="pro">
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="pro">Pro</SelectItem>
                <SelectItem value="team">Team</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </div>
      </Section>

      <Section title="Checkbox and Switch">
        <div className="flex flex-wrap items-center gap-24">
          <Label><Checkbox defaultChecked /> Remember me</Label>
          <Label><Checkbox /> Send me news</Label>
          <Label><Switch defaultChecked /> Notifications</Label>
        </div>
      </Section>

      <Section title="Badge">
        <div className="flex flex-wrap items-center gap-8">
          {(["default", "secondary", "outline", "destructive", "success", "warning", "info", BRAND] as const).map(v => (
            <Badge key={v} variant={v as React.ComponentProps<typeof Badge>["variant"]}>{v}</Badge>
          ))}
        </div>
      </Section>

      <Section title="Card and Tabs">
        <div className="grid gap-24 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Upgrade your plan</CardTitle>
              <CardDescription>More projects, more people, same price for a year.</CardDescription>
            </CardHeader>
            <CardContent><p className="type-body">You are using 3 of 5 projects.</p></CardContent>
            <CardFooter><Button>Upgrade</Button><Button variant="ghost">Not now</Button></CardFooter>
          </Card>
          <Tabs defaultValue="account">
            <TabsList><TabsTrigger value="account">Account</TabsTrigger><TabsTrigger value="password">Password</TabsTrigger></TabsList>
            <TabsContent value="account" className="type-body text-muted-foreground">Change your name and email here.</TabsContent>
            <TabsContent value="password" className="type-body text-muted-foreground">Change your password here.</TabsContent>
          </Tabs>
        </div>
      </Section>

      <Section title="Alert">
        <div className="flex flex-col gap-12">
          <Alert><InfoIcon /><AlertTitle>Heads up</AlertTitle><AlertDescription>Your trial ends in 3 days.</AlertDescription></Alert>
          <Alert variant="success"><CircleCheckIcon /><AlertTitle>Saved</AlertTitle><AlertDescription>All changes are saved.</AlertDescription></Alert>
          <Alert variant="warning"><TriangleAlertIcon /><AlertTitle>Check your details</AlertTitle><AlertDescription>Your card expires soon.</AlertDescription></Alert>
          <Alert variant="destructive"><TriangleAlertIcon /><AlertTitle>Payment failed</AlertTitle><AlertDescription>Try another card.</AlertDescription></Alert>
        </div>
      </Section>

      <Section title="Dialog and Tooltip">
        <div className="flex flex-wrap items-center gap-12">
          <Dialog>
            <DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete project?</DialogTitle>
                <DialogDescription>This removes the project and its files for everyone.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button variant="destructive">Delete</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Tooltip>
            <TooltipTrigger asChild><Button variant="secondary">Hover me</Button></TooltipTrigger>
            <TooltipContent>Tooltips explain icons and shortcuts.</TooltipContent>
          </Tooltip>
        </div>
      </Section>
    </main>
  );
}
