import * as React from "react";
import { InfoIcon, SparklesIcon, TriangleAlertIcon, CircleCheckIcon, MailIcon } from "lucide-react";
import {
  Alert, AlertDescription, AlertTitle, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Checkbox, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose,
  Field, FieldDescription, FieldLabel, Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch,
  Tabs, TabsContent, TabsList, TabsTrigger, Tooltip, TooltipContent, TooltipTrigger,
} from "@/index";

const BRAND = "brand";
type BV = React.ComponentProps<typeof Button>["variant"];
type BadgeV = React.ComponentProps<typeof Badge>["variant"];

// One live example per component. The docs pages show these above the text.
export const demos: Record<string, React.ReactNode> = {
  Button: (
    <div className="flex flex-col gap-16">
      <div className="flex flex-wrap items-center gap-12">
        {(["default", "secondary", "outline", "ghost", "destructive", "link", BRAND] as BV[]).map(v => <Button key={String(v)} variant={v}>{String(v)}</Button>)}
      </div>
      <div className="flex flex-wrap items-center gap-12">
        <Button size="sm">Small</Button><Button>Default</Button><Button size="lg">Large</Button>
        <Button size="icon" aria-label="Sparkle"><SparklesIcon /></Button><Button><MailIcon />With icon</Button><Button disabled>Disabled</Button>
      </div>
    </div>
  ),
  Input: <div className="flex max-w-[360px] flex-col gap-12"><Input placeholder="you@example.com" /><Input disabled placeholder="Disabled" /><Input aria-invalid defaultValue="not-an-email" /></div>,
  Field: (
    <Field className="max-w-[360px]">
      <FieldLabel htmlFor="demo-email">Email</FieldLabel>
      <Input id="demo-email" placeholder="you@example.com" />
      <FieldDescription>We only use it to send your receipts.</FieldDescription>
    </Field>
  ),
  Checkbox: <div className="flex flex-col gap-12"><Label><Checkbox defaultChecked /> Remember me</Label><Label><Checkbox /> Send me news</Label><Label><Checkbox disabled /> Not available</Label></div>,
  Badge: <div className="flex flex-wrap gap-8">{(["default", "secondary", "outline", "destructive", "success", "warning", "info", BRAND] as BadgeV[]).map(v => <Badge key={String(v)} variant={v}>{String(v)}</Badge>)}</div>,
  Card: (
    <Card className="max-w-[420px]">
      <CardHeader><CardTitle>Upgrade your plan</CardTitle><CardDescription>More projects, more people, same price for a year.</CardDescription></CardHeader>
      <CardContent><p className="type-body">You are using 3 of 5 projects.</p></CardContent>
      <CardFooter><Button>Upgrade</Button><Button variant="ghost">Not now</Button></CardFooter>
    </Card>
  ),
  Alert: (
    <div className="flex flex-col gap-12">
      <Alert><InfoIcon /><AlertTitle>Heads up</AlertTitle><AlertDescription>Your trial ends in 3 days.</AlertDescription></Alert>
      <Alert variant="success"><CircleCheckIcon /><AlertTitle>Saved</AlertTitle><AlertDescription>All changes are saved.</AlertDescription></Alert>
      <Alert variant="warning"><TriangleAlertIcon /><AlertTitle>Check your details</AlertTitle><AlertDescription>Your card expires soon.</AlertDescription></Alert>
      <Alert variant="destructive"><TriangleAlertIcon /><AlertTitle>Payment failed</AlertTitle><AlertDescription>Try another card.</AlertDescription></Alert>
    </div>
  ),
  Select: (
    <Select defaultValue="pro">
      <SelectTrigger className="w-[220px]"><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value="free">Free</SelectItem><SelectItem value="pro">Pro</SelectItem><SelectItem value="team">Team</SelectItem></SelectContent>
    </Select>
  ),
  Switch: <div className="flex flex-col gap-12"><Label><Switch defaultChecked /> Notifications</Label><Label><Switch /> Weekly summary</Label></div>,
  Tabs: (
    <Tabs defaultValue="account" className="max-w-[420px]">
      <TabsList><TabsTrigger value="account">Account</TabsTrigger><TabsTrigger value="password">Password</TabsTrigger></TabsList>
      <TabsContent value="account" className="type-body text-muted-foreground">Change your name and email here.</TabsContent>
      <TabsContent value="password" className="type-body text-muted-foreground">Change your password here.</TabsContent>
    </Tabs>
  ),
  Dialog: (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Delete project?</DialogTitle><DialogDescription>This removes the project and its files for everyone.</DialogDescription></DialogHeader>
        <DialogFooter><DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose><Button variant="destructive">Delete</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  Tooltip: (
    <Tooltip>
      <TooltipTrigger asChild><Button variant="secondary">Hover me</Button></TooltipTrigger>
      <TooltipContent>Tooltips explain icons and shortcuts.</TooltipContent>
    </Tooltip>
  ),
};
