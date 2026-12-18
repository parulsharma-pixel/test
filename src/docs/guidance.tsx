// Picture-style Do's and Don'ts. Each pair is built from the real components,
// so it always matches the system.
import * as React from "react";
import { CircleAlertIcon, CircleCheckIcon, CopyIcon, MailIcon, StarIcon, Trash2Icon, TriangleAlertIcon, XIcon } from "lucide-react";
import {
  Alert, AlertDescription, AlertTitle, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Checkbox,
  Field, FieldDescription, FieldError, FieldLabel, Input, Label, Select, SelectTrigger, SelectValue, Switch, Tabs, TabsList, TabsTrigger,
} from "@/index";
import { Rule, RulePair } from "@/docs/ui";

/** A still picture of a dialog (the real one covers the whole page). */
function DialogMock({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <div className="relative w-full max-w-[340px] rounded-lg border border-border bg-popover p-24 text-popover-foreground shadow-lg">
      <XIcon className="absolute top-16 right-16 size-icon text-muted-foreground" aria-hidden />
      <div className="type-heading-3">{title}</div>
      <p className="mt-8 type-body text-muted-foreground">{body}</p>
      <div className="mt-24 flex justify-end gap-8">{children}</div>
    </div>
  );
}

/** A still picture of a tooltip above a control. */
function TooltipMock({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="max-w-[240px] rounded-md bg-primary px-12 py-6 type-small text-primary-foreground shadow-md">{text}</div>
      {children}
    </div>
  );
}

export const GUIDANCE: Record<string, React.FC> = {
  button: () => (
    <>
      <RulePair>
        <Rule kind="do" caption="One main action. The other is outline, so the eye knows where to go."><div className="flex gap-8"><Button variant="outline">Cancel</Button><Button>Send invoice</Button></div></Rule>
        <Rule kind="dont" caption="Two primary buttons side by side compete for attention."><div className="flex gap-8"><Button>Cancel</Button><Button>Send invoice</Button></div></Rule>
      </RulePair>
      <RulePair>
        <Rule kind="do" caption="Say what will happen."><Button variant="destructive"><Trash2Icon />Delete project</Button></Rule>
        <Rule kind="dont" caption="Vague words make people stop and think."><Button>OK</Button></Rule>
      </RulePair>
    </>
  ),
  label: () => (
    <RulePair>
      <Rule kind="do" caption="A short label above the box."><div className="flex w-full max-w-[260px] flex-col gap-8"><Label htmlFor="g-l1">Email</Label><Input id="g-l1" placeholder="you@example.com" /></div></Rule>
      <Rule kind="dont" caption="Placeholder as the label: it disappears when people type."><Input className="max-w-[260px]" placeholder="Email" aria-label="Email" /></Rule>
    </RulePair>
  ),
  input: () => (
    <RulePair>
      <Rule kind="do" caption="Say what's wrong and how to fix it, under the box."><Field className="w-full max-w-[260px]" data-invalid="true"><FieldLabel htmlFor="g-i1">Email</FieldLabel><Input id="g-i1" defaultValue="alex@" aria-invalid /><FieldError>Add the part after @, like example.com.</FieldError></Field></Rule>
      <Rule kind="dont" caption="A red box with no words leaves people guessing."><Input className="max-w-[260px]" defaultValue="alex@" aria-invalid aria-label="Email" /></Rule>
    </RulePair>
  ),
  field: () => (
    <RulePair>
      <Rule kind="do" caption="One short line of help."><Field className="w-full max-w-[260px]"><FieldLabel htmlFor="g-f1">Password</FieldLabel><Input id="g-f1" type="password" /><FieldDescription>At least 8 characters.</FieldDescription></Field></Rule>
      <Rule kind="dont" caption="Help and error at the same time: show only the error."><Field className="w-full max-w-[260px]" data-invalid="true"><FieldLabel htmlFor="g-f2">Password</FieldLabel><Input id="g-f2" type="password" aria-invalid /><FieldDescription>At least 8 characters.</FieldDescription><FieldError>Too short.</FieldError></Field></Rule>
    </RulePair>
  ),
  checkbox: () => (
    <RulePair>
      <Rule kind="do" caption="Checkboxes for choices saved later with a button."><div className="flex items-center gap-8"><Checkbox id="g-c1" defaultChecked /><Label htmlFor="g-c1">Email me updates</Label></div></Rule>
      <Rule kind="dont" caption="Negative labels make people think twice."><div className="flex items-center gap-8"><Checkbox id="g-c2" /><Label htmlFor="g-c2">Don't not send me emails</Label></div></Rule>
    </RulePair>
  ),
  switch: () => (
    <RulePair>
      <Rule kind="do" caption="The label says what is on."><div className="flex items-center gap-8"><Switch id="g-s1" defaultChecked /><Label htmlFor="g-s1">Notifications</Label></div></Rule>
      <Rule kind="dont" caption="“On/Off” doesn't say what changes."><div className="flex items-center gap-8"><Switch id="g-s2" defaultChecked /><Label htmlFor="g-s2">On/Off</Label></div></Rule>
    </RulePair>
  ),
  select: () => (
    <RulePair>
      <Rule kind="do" caption="Five or more options: a select keeps it tidy."><Select><SelectTrigger className="w-[200px]" aria-label="Country"><SelectValue placeholder="Choose a country" /></SelectTrigger></Select></Rule>
      <Rule kind="dont" caption="Two options hidden in a list: show them as tabs or radios."><Select><SelectTrigger className="w-[200px]" aria-label="Yes or no"><SelectValue placeholder="Yes / No" /></SelectTrigger></Select></Rule>
    </RulePair>
  ),
  badge: () => (
    <RulePair>
      <Rule kind="do" caption="Colour matches the meaning, and the word says it too."><div className="flex gap-8"><Badge variant="success">Paid</Badge><Badge variant="warning">Pending</Badge><Badge variant="destructive">Overdue</Badge></div></Rule>
      <Rule kind="dont" caption="Random colours with no meaning."><div className="flex gap-8"><Badge variant="destructive">Paid</Badge><Badge variant="info">Pending</Badge><Badge variant="success">Overdue</Badge></div></Rule>
    </RulePair>
  ),
  card: () => (
    <RulePair>
      <Rule kind="do" caption="A clear title and one idea per card."><Card className="w-full max-w-[260px]"><CardHeader><CardTitle>Storage</CardTitle><CardDescription>3 of 5 GB used</CardDescription></CardHeader></Card></Rule>
      <Rule kind="dont" caption="Cards inside cards get heavy and confusing."><Card className="w-full max-w-[260px]"><CardContent className="pt-16"><Card><CardHeader><CardTitle>Storage</CardTitle></CardHeader></Card></CardContent></Card></Rule>
    </RulePair>
  ),
  icon: () => (
    <RulePair>
      <Rule kind="do" caption="Icon plus words: quick to scan, clear to read."><Button variant="outline"><MailIcon />Email</Button></Rule>
      <Rule kind="dont" caption="Decoration that means nothing."><div className="flex items-center gap-6 type-body"><StarIcon className="size-icon" aria-hidden />Settings<StarIcon className="size-icon" aria-hidden /></div></Rule>
    </RulePair>
  ),
  alert: () => (
    <RulePair>
      <Rule kind="do" caption="What happened, then what to do."><Alert variant="destructive" className="max-w-[300px]"><CircleAlertIcon /><AlertTitle>Payment failed</AlertTitle><AlertDescription>Try another card.</AlertDescription></Alert></Rule>
      <Rule kind="dont" caption="A stack of alerts: people read none of them."><div className="flex w-full max-w-[300px] flex-col gap-6"><Alert variant="warning"><TriangleAlertIcon /><AlertTitle>Warning</AlertTitle></Alert><Alert variant="success"><CircleCheckIcon /><AlertTitle>Saved</AlertTitle></Alert><Alert variant="destructive"><CircleAlertIcon /><AlertTitle>Error</AlertTitle></Alert></div></Rule>
    </RulePair>
  ),
  dialog: () => (
    <RulePair>
      <Rule kind="do" caption="Buttons named after the action."><DialogMock title="Delete project?" body="This can't be undone."><Button variant="outline">Cancel</Button><Button variant="destructive">Delete</Button></DialogMock></Rule>
      <Rule kind="dont" caption="Yes / No makes people re-read the question."><DialogMock title="Are you sure?" body="Please confirm."><Button variant="outline">No</Button><Button>Yes</Button></DialogMock></Rule>
    </RulePair>
  ),
  tooltip: () => (
    <RulePair>
      <Rule kind="do" caption="A few words naming an icon button."><TooltipMock text="Copy link"><Button size="icon" variant="outline" aria-label="Copy link"><CopyIcon /></Button></TooltipMock></Rule>
      <Rule kind="dont" caption="Important instructions hidden in a tooltip."><TooltipMock text="Your password must have 12 characters, a number and a symbol, and can't match the last 5."><Button variant="outline">Help</Button></TooltipMock></Rule>
    </RulePair>
  ),
  tabs: () => (
    <RulePair>
      <Rule kind="do" caption="Short, parallel names for views of one thing."><Tabs defaultValue="a"><TabsList><TabsTrigger value="a">Account</TabsTrigger><TabsTrigger value="b">Password</TabsTrigger></TabsList></Tabs></Rule>
      <Rule kind="dont" caption="Tabs as numbered steps: use a stepper."><Tabs defaultValue="a"><TabsList><TabsTrigger value="a">1. Details</TabsTrigger><TabsTrigger value="b">2. Pay</TabsTrigger><TabsTrigger value="c">3. Done</TabsTrigger></TabsList></Tabs></Rule>
    </RulePair>
  ),
};
