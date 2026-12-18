// Live examples for each component page. Every page is laid out in labelled
// rows (Variant, Size, State…) so each option is easy to find, like the Figma page.
import * as React from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ArrowRightIcon, CalendarIcon, CheckIcon, ChevronDownIcon, ChevronRightIcon, CircleAlertIcon, CircleCheckIcon, CopyIcon, EyeIcon, HeartIcon,
  HouseIcon, InfoIcon, LoaderCircleIcon, MailIcon, MenuIcon, MinusIcon, PlusIcon, SearchIcon, SparklesIcon, StarIcon, Trash2Icon,
  TriangleAlertIcon, UserIcon, XIcon, BoldIcon, ItalicIcon, UnderlineIcon, ChevronsUpDownIcon, FileTextIcon, InboxIcon, SettingsIcon, LogOutIcon, FolderIcon,
} from "lucide-react";
import { Row } from "@/docs/ui";
import {
  Alert, AlertDescription, AlertTitle, Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Checkbox, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
  Field, FieldDescription, FieldError, FieldGroup, FieldLabel, Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Switch, Tabs, TabsContent, TabsList, TabsTrigger, Tooltip, TooltipContent, TooltipTrigger,
  Avatar, AvatarFallback, Kbd, KbdGroup, RadioGroup, RadioGroupItem, Separator, Skeleton, Spinner, Textarea,
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
  Collapsible, CollapsibleContent, CollapsibleTrigger, Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
  Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger,
  Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HoverCard, HoverCardContent, HoverCardTrigger,
  Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle, Popover, PopoverContent, PopoverTrigger,
  Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, buttonVariants, toast,
  Combobox, Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut,
  ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger,
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger,
  Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger,
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle,
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
  AspectRatio, ButtonGroup, ButtonGroupSeparator, ButtonGroupText, Calendar, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
  ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig, DatePicker,
  InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot,
  ResizableHandle, ResizablePanel, ResizablePanelGroup, ScrollArea,
  Progress, Slider, Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, Toggle, ToggleGroup, ToggleGroupItem,
} from "@/index";

const BRAND = "brand";
const title = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, " ");
type BV = React.ComponentProps<typeof Button>["variant"];
type BadgeV = React.ComponentProps<typeof Badge>["variant"];
type AlertV = React.ComponentProps<typeof Alert>["variant"];

export const ICONS = {
  plus: PlusIcon, check: CheckIcon, x: XIcon, minus: MinusIcon, "chevron-down": ChevronDownIcon, "chevron-right": ChevronRightIcon,
  "arrow-right": ArrowRightIcon, search: SearchIcon, info: InfoIcon, "circle-alert": CircleAlertIcon, "circle-check": CircleCheckIcon,
  "triangle-alert": TriangleAlertIcon, mail: MailIcon, user: UserIcon, "trash-2": Trash2Icon, eye: EyeIcon, calendar: CalendarIcon,
  house: HouseIcon, star: StarIcon, heart: HeartIcon, menu: MenuIcon, "loader-circle": LoaderCircleIcon,
};

const BUTTONS: [BV, string, string, React.ReactNode?][] = [
  ["default", "Primary", "The one main action in an area."],
  ["secondary", "Secondary", "Other actions next to the primary one."],
  ["outline", "Outline", "A quieter action, e.g. Cancel."],
  ["ghost", "Ghost", "Toolbars, table rows and tight places."],
  ["link", "Link", "An action inside a sentence."],
  ["destructive", "Destructive", "Delete, or anything that can't be undone.", <Trash2Icon key="i" />],
  [BRAND as BV, title(BRAND), "Your signature moments. Use sparingly.", <SparklesIcon key="i" />],
];

const BADGES: [BadgeV, string, string][] = [
  ["default", "Default", "New"], ["secondary", "Secondary", "Draft"], ["outline", "Outline", "Archived"],
  ["success", "Success", "Paid"], ["warning", "Warning", "Pending"], ["info", "Info", "Beta"],
  ["destructive", "Destructive", "Overdue"], [BRAND as BadgeV, title(BRAND), "Featured"],
];

const ALERTS: [AlertV, string, React.ReactNode, string, string][] = [
  ["default", "Default", <InfoIcon key="i" />, "Heads up", "Your trial ends in 3 days."],
  ["info", "Info", <InfoIcon key="i" />, "New feature", "You can now export reports as PDF."],
  ["success", "Success", <CircleCheckIcon key="i" />, "Saved", "All your changes are saved."],
  ["warning", "Warning", <TriangleAlertIcon key="i" />, "Check your details", "Your card expires next month."],
  ["destructive", "Destructive", <CircleAlertIcon key="i" />, "Payment failed", "Try another card or contact your bank."],
  [BRAND as AlertV, title(BRAND), <SparklesIcon key="i" />, "Something special", "A highlight in your signature colour."],
];

export const EXAMPLES: Record<string, React.FC> = {
  button: () => (
    <>
      {BUTTONS.map(([v, label, note, icon]) => (
        <Row key={label} label={label} note={note}>
          <Button variant={v}>{icon}{label === "Destructive" ? "Delete" : label}</Button>
          <Button variant={v} disabled>{label === "Destructive" ? "Delete" : label}</Button>
          <span className="type-small text-muted-foreground">Normal · Disabled</span>
        </Row>
      ))}
      <Row label="Size" note="Small, default, large and icon-only.">
        <Button size="sm">Small</Button><Button>Default</Button><Button size="lg">Large</Button>
        <Button size="icon" aria-label="Add"><PlusIcon /></Button>
      </Row>
      <Row label="With icon" note="Icon before the words; arrow after for “go on”.">
        <Button><MailIcon />Send invoice</Button><Button variant="outline">Continue<ArrowRightIcon /></Button>
      </Row>
    </>
  ),
  label: () => (
    <>
      <Row label="Above a control"><div className="flex w-full max-w-[360px] flex-col gap-8"><Label htmlFor="lbl-name">Full name</Label><Input id="lbl-name" placeholder="Alex Morgan" /></div></Row>
      <Row label="Beside a control"><Checkbox id="lbl-terms" /><Label htmlFor="lbl-terms">I agree to the terms</Label></Row>
    </>
  ),
  input: () => (
    <>
      <Row label="Default"><Input className="max-w-[320px]" placeholder="you@example.com" /></Row>
      <Row label="Filled"><Input className="max-w-[320px]" defaultValue="alex@example.com" /></Row>
      <Row label="With icon">
        <div className="relative w-full max-w-[320px]"><SearchIcon className="pointer-events-none absolute top-1/2 left-12 size-icon -translate-y-1/2 text-muted-foreground" /><Input className="pl-36" placeholder="Search" aria-label="Search" /></div>
      </Row>
      <Row label="Error"><Input className="max-w-[320px]" aria-invalid defaultValue="not-an-email" aria-label="Email" /></Row>
      <Row label="Disabled"><Input className="max-w-[320px]" disabled placeholder="Not editable" /></Row>
    </>
  ),
  field: () => (
    <>
      <Row label="With help text">
        <Field className="max-w-[360px]"><FieldLabel htmlFor="f-email">Email</FieldLabel><Input id="f-email" placeholder="you@example.com" /><FieldDescription>We only use it to send receipts.</FieldDescription></Field>
      </Row>
      <Row label="With error">
        <Field className="max-w-[360px]" data-invalid="true"><FieldLabel htmlFor="f-amount">Amount</FieldLabel><Input id="f-amount" defaultValue="-20" aria-invalid /><FieldError>Enter an amount above 0.</FieldError></Field>
      </Row>
      <Row label="Group" note="Several questions with even spacing.">
        <FieldGroup className="max-w-[360px]">
          <Field><FieldLabel htmlFor="f-first">First name</FieldLabel><Input id="f-first" /></Field>
          <Field><FieldLabel htmlFor="f-last">Last name</FieldLabel><Input id="f-last" /></Field>
        </FieldGroup>
      </Row>
    </>
  ),
  checkbox: () => (
    <>
      <Row label="Checked"><Checkbox id="c1" defaultChecked /><Label htmlFor="c1">Email me a weekly summary</Label></Row>
      <Row label="Unchecked"><Checkbox id="c2" /><Label htmlFor="c2">Include archived projects</Label></Row>
      <Row label="Disabled"><Checkbox id="c3" disabled /><Label htmlFor="c3">Share with team</Label><Checkbox id="c4" disabled defaultChecked /><Label htmlFor="c4">Always on</Label></Row>
    </>
  ),
  select: () => (
    <>
      <Row label="Default">
        <Select defaultValue="pro"><SelectTrigger className="w-[220px]" aria-label="Plan"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="free">Free</SelectItem><SelectItem value="pro">Pro</SelectItem><SelectItem value="team">Team</SelectItem></SelectContent></Select>
      </Row>
      <Row label="Placeholder">
        <Select><SelectTrigger className="w-[220px]" aria-label="Country"><SelectValue placeholder="Choose a country" /></SelectTrigger><SelectContent><SelectItem value="uk">United Kingdom</SelectItem><SelectItem value="in">India</SelectItem><SelectItem value="us">United States</SelectItem></SelectContent></Select>
      </Row>
      <Row label="Disabled">
        <Select disabled><SelectTrigger className="w-[220px]" aria-label="Locked"><SelectValue placeholder="Not available" /></SelectTrigger><SelectContent><SelectItem value="x">x</SelectItem></SelectContent></Select>
      </Row>
    </>
  ),
  switch: () => (
    <>
      <Row label="On"><Switch id="s1" defaultChecked /><Label htmlFor="s1">Notifications</Label></Row>
      <Row label="Off"><Switch id="s2" /><Label htmlFor="s2">Weekly summary</Label></Row>
      <Row label="Disabled"><Switch id="s3" disabled /><Label htmlFor="s3">Not available</Label></Row>
    </>
  ),
  badge: () => (
    <>
      {BADGES.map(([v, label, word]) => (
        <Row key={label} label={label}><Badge variant={v}>{word}</Badge><Badge variant={v}><CheckIcon />{word}</Badge></Row>
      ))}
    </>
  ),
  card: () => (
    <>
      <Row label="Default" className="items-start">
        <Card className="w-full max-w-[400px]">
          <CardHeader><CardTitle>Upgrade your plan</CardTitle><CardDescription>More projects, more people.</CardDescription></CardHeader>
          <CardContent><p className="type-body">You are using 3 of 5 projects.</p></CardContent>
          <CardFooter className="gap-8"><Button variant="ghost">Not now</Button><Button>Upgrade</Button></CardFooter>
        </Card>
      </Row>
      <Row label="With action" note="A small action in the top corner." className="items-start">
        <Card className="w-full max-w-[400px]">
          <CardHeader><CardTitle>Team members</CardTitle><CardDescription>4 people can edit.</CardDescription><CardAction><Button variant="outline" size="sm"><PlusIcon />Invite</Button></CardAction></CardHeader>
        </Card>
      </Row>
    </>
  ),
  icon: () => (
    <>
      <Row label="All icons" note={`${Object.keys(ICONS).length} icons. Add more from lucide.dev.`} className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-8">
        {Object.entries(ICONS).map(([n, I]) => (
          <div key={n} className="flex flex-col items-center gap-8 rounded-md border border-border p-12"><I className="size-icon-lg" aria-hidden /><span className="type-small text-muted-foreground">{n}</span></div>
        ))}
      </Row>
      <Row label="Size">{["size-icon-sm", "size-icon", "size-icon-lg", "size-icon-xl"].map(c => <div key={c} className="flex flex-col items-center gap-6"><StarIcon className={c} aria-hidden /><span className="type-data text-muted-foreground">{c}</span></div>)}</Row>
      <Row label="Colour" note="Icons take the text colour.">
        <MailIcon className="size-icon-lg text-foreground" aria-hidden /><MailIcon className="size-icon-lg text-muted-foreground" aria-hidden /><MailIcon className="size-icon-lg text-primary" aria-hidden /><MailIcon className="size-icon-lg text-destructive-text" aria-hidden /><MailIcon className="size-icon-lg text-success-text" aria-hidden />
      </Row>
    </>
  ),
  alert: () => (
    <>
      {ALERTS.map(([v, label, icon, t, d]) => (
        <Row key={label} label={label}><Alert variant={v} className="max-w-[560px]">{icon}<AlertTitle>{t}</AlertTitle><AlertDescription>{d}</AlertDescription></Alert></Row>
      ))}
    </>
  ),
  dialog: () => (
    <>
      <Row label="Confirm" note="Click to open.">
        <Dialog>
          <DialogTrigger asChild><Button variant="outline">Delete project</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Delete project?</DialogTitle><DialogDescription>This removes the project and its files for everyone. You can't undo this.</DialogDescription></DialogHeader>
            <DialogFooter><DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose><Button variant="destructive">Delete</Button></DialogFooter>
          </DialogContent>
        </Dialog>
      </Row>
      <Row label="Form" note="Click to open.">
        <Dialog>
          <DialogTrigger asChild><Button>Edit profile</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Edit profile</DialogTitle><DialogDescription>Change your name, then save.</DialogDescription></DialogHeader>
            <Field><FieldLabel htmlFor="d-name">Name</FieldLabel><Input id="d-name" defaultValue="Alex Morgan" /></Field>
            <DialogFooter><DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose><Button>Save</Button></DialogFooter>
          </DialogContent>
        </Dialog>
      </Row>
    </>
  ),
  tooltip: () => (
    <>
      <Row label="On an icon button" note="Hover or focus.">
        <Tooltip><TooltipTrigger asChild><Button size="icon" variant="outline" aria-label="Copy"><CopyIcon /></Button></TooltipTrigger><TooltipContent>Copy</TooltipContent></Tooltip>
      </Row>
      <Row label="Sides">
        {(["top", "right", "bottom", "left"] as const).map(s => (
          <Tooltip key={s}><TooltipTrigger asChild><Button variant="secondary">{title(s)}</Button></TooltipTrigger><TooltipContent side={s}>Shown on the {s}</TooltipContent></Tooltip>
        ))}
      </Row>
    </>
  ),
  tabs: () => (
    <>
      <Row label="Default" className="items-start">
        <Tabs defaultValue="account" className="w-full max-w-[420px]">
          <TabsList><TabsTrigger value="account">Account</TabsTrigger><TabsTrigger value="password">Password</TabsTrigger><TabsTrigger value="billing">Billing</TabsTrigger></TabsList>
          <TabsContent value="account" className="pt-12 type-body text-muted-foreground">Change your name and email here.</TabsContent>
          <TabsContent value="password" className="pt-12 type-body text-muted-foreground">Change your password here.</TabsContent>
          <TabsContent value="billing" className="pt-12 type-body text-muted-foreground">See your invoices here.</TabsContent>
        </Tabs>
      </Row>
      <Row label="With a disabled tab">
        <Tabs defaultValue="a"><TabsList><TabsTrigger value="a">Overview</TabsTrigger><TabsTrigger value="b" disabled>Reports</TabsTrigger></TabsList></Tabs>
      </Row>
    </>
  ),
  textarea: () => (
    <>
      <Row label="Default"><Textarea className="max-w-[420px]" placeholder="Write a note…" aria-label="Note" /></Row>
      <Row label="In a field">
        <Field className="max-w-[420px]"><FieldLabel htmlFor="ta-notes">Notes for the client</FieldLabel><Textarea id="ta-notes" placeholder="Thanks for your order…" /><FieldDescription>Up to 500 characters.</FieldDescription></Field>
      </Row>
      <Row label="Error"><Textarea className="max-w-[420px]" aria-invalid defaultValue="Too short" aria-label="Description" /></Row>
      <Row label="Disabled"><Textarea className="max-w-[420px]" disabled placeholder="Not editable" aria-label="Locked note" /></Row>
    </>
  ),
  "radio-group": () => (
    <>
      <Row label="Default" className="items-start">
        <RadioGroup defaultValue="monthly" aria-label="Billing">
          <div className="flex items-center gap-8"><RadioGroupItem value="monthly" id="r1" /><Label htmlFor="r1">Monthly billing</Label></div>
          <div className="flex items-center gap-8"><RadioGroupItem value="yearly" id="r2" /><Label htmlFor="r2">Yearly billing</Label></div>
          <div className="flex items-center gap-8"><RadioGroupItem value="invoice" id="r3" /><Label htmlFor="r3">Pay per invoice</Label></div>
        </RadioGroup>
      </Row>
      <Row label="Horizontal">
        <RadioGroup defaultValue="s" className="flex gap-16" aria-label="Size">
          {["s", "m", "l"].map(v => <div key={v} className="flex items-center gap-8"><RadioGroupItem value={v} id={"rs-" + v} /><Label htmlFor={"rs-" + v}>{v.toUpperCase()}</Label></div>)}
        </RadioGroup>
      </Row>
      <Row label="Disabled">
        <RadioGroup defaultValue="a" disabled aria-label="Locked"><div className="flex items-center gap-8"><RadioGroupItem value="a" id="rd1" /><Label htmlFor="rd1">Not available</Label></div></RadioGroup>
      </Row>
    </>
  ),
  separator: () => (
    <>
      <Row label="Horizontal" className="items-start">
        <div className="w-full max-w-[320px]"><div className="type-body-strong">Account</div><div className="type-small text-muted-foreground">Your name and email.</div><Separator className="my-16" /><div className="type-body-strong">Billing</div></div>
      </Row>
      <Row label="Vertical"><div className="flex h-20 items-center gap-12 type-body">Blog<Separator orientation="vertical" />Docs<Separator orientation="vertical" />Source</div></Row>
    </>
  ),
  skeleton: () => (
    <>
      <Row label="Text"><div className="flex flex-col gap-8"><Skeleton className="h-16 w-[240px]" /><Skeleton className="h-16 w-[180px]" /></div></Row>
      <Row label="Circle"><Skeleton className="size-48 rounded-full" /></Row>
      <Row label="Card" className="items-start">
        <div className="flex items-center gap-16"><Skeleton className="size-48 rounded-full" /><div className="flex flex-col gap-8"><Skeleton className="h-16 w-[200px]" /><Skeleton className="h-16 w-[140px]" /></div></div>
      </Row>
    </>
  ),
  spinner: () => (
    <>
      <Row label="On its own"><Spinner /></Row>
      <Row label="Sizes"><Spinner className="size-icon-sm" /><Spinner /><Spinner className="size-icon-lg" /></Row>
      <Row label="In a button"><Button disabled><Spinner />Saving</Button><Button variant="outline" disabled><Spinner />Loading</Button></Row>
    </>
  ),
  kbd: () => (
    <>
      <Row label="Single key"><Kbd>Esc</Kbd><Kbd>Enter</Kbd><Kbd>⌘</Kbd></Row>
      <Row label="Shortcut"><KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup><span className="type-small text-muted-foreground">to search</span></Row>
    </>
  ),
  avatar: () => (
    <>
      <Row label="Sizes"><Avatar className="size-24"><AvatarFallback className="type-label">AM</AvatarFallback></Avatar><Avatar><AvatarFallback>AM</AvatarFallback></Avatar><Avatar className="size-40"><AvatarFallback>AM</AvatarFallback></Avatar></Row>
      <Row label="Icon"><Avatar><AvatarFallback><UserIcon className="size-icon" /></AvatarFallback></Avatar></Row>
      <Row label="Group">
        <div className="flex -space-x-8 *:data-[slot=avatar]:border-2 *:data-[slot=avatar]:border-background">
          <Avatar><AvatarFallback>AM</AvatarFallback></Avatar><Avatar><AvatarFallback>JK</AvatarFallback></Avatar><Avatar><AvatarFallback>+3</AvatarFallback></Avatar>
        </div>
      </Row>
    </>
  ),
  progress: function Example() {
    const [v, setV] = React.useState(60);
    return (
      <>
        <Row label="Values" className="items-start"><div className="flex w-full max-w-[360px] flex-col gap-12">{[0, 25, 50, 75, 100].map(x => <Progress key={x} value={x} aria-label={x + "%"} />)}</div></Row>
        <Row label="With a label" className="items-start">
          <div className="flex w-full max-w-[360px] flex-col gap-8"><div className="flex justify-between type-body-strong">Importing files<span className="type-data text-muted-foreground">{v}%</span></div><Progress value={v} aria-label="Importing files" /></div>
        </Row>
        <Row label="Try it"><Button size="sm" variant="outline" onClick={() => setV(p => Math.max(0, p - 10))}>Less</Button><Button size="sm" variant="outline" onClick={() => setV(p => Math.min(100, p + 10))}>More</Button></Row>
      </>
    );
  },
  slider: () => (
    <>
      <Row label="Default"><Slider className="max-w-[320px]" defaultValue={[50]} max={100} step={1} aria-label="Alert level" /></Row>
      <Row label="Range"><Slider className="max-w-[320px]" defaultValue={[20, 80]} max={100} step={1} aria-label="Price range" /></Row>
      <Row label="Disabled"><Slider className="max-w-[320px]" defaultValue={[30]} disabled aria-label="Locked" /></Row>
    </>
  ),
  toggle: () => (
    <>
      <Row label="Default"><Toggle aria-label="Bold"><BoldIcon /></Toggle><Toggle aria-label="Italic" defaultPressed><ItalicIcon /></Toggle></Row>
      <Row label="Outline"><Toggle variant="outline" aria-label="Bold"><BoldIcon /></Toggle><Toggle variant="outline" aria-label="Italic" defaultPressed><ItalicIcon /></Toggle></Row>
      <Row label="With text"><Toggle aria-label="Italic"><ItalicIcon />Italic</Toggle></Row>
      <Row label="Disabled"><Toggle disabled aria-label="Underline"><UnderlineIcon /></Toggle></Row>
      <Row label="Toggle group" note="Several toggles that work together.">
        <ToggleGroup type="multiple" defaultValue={["bold"]} variant="outline">
          <ToggleGroupItem value="bold" aria-label="Bold"><BoldIcon /></ToggleGroupItem><ToggleGroupItem value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroupItem><ToggleGroupItem value="underline" aria-label="Underline"><UnderlineIcon /></ToggleGroupItem>
        </ToggleGroup>
      </Row>
    </>
  ),
  accordion: () => (
    <>
      <Row label="One open at a time" className="items-start">
        <Accordion type="single" collapsible defaultValue="a" className="w-full max-w-[480px]">
          <AccordionItem value="a"><AccordionTrigger>How do refunds work?</AccordionTrigger><AccordionContent>Money goes back to the original card within 5 to 10 working days.</AccordionContent></AccordionItem>
          <AccordionItem value="b"><AccordionTrigger>Can I change my plan later?</AccordionTrigger><AccordionContent>Yes, any time from Settings.</AccordionContent></AccordionItem>
          <AccordionItem value="c"><AccordionTrigger>Who can see my files?</AccordionTrigger><AccordionContent>Only people you invite.</AccordionContent></AccordionItem>
        </Accordion>
      </Row>
      <Row label="Several open" className="items-start">
        <Accordion type="multiple" defaultValue={["a", "b"]} className="w-full max-w-[480px]">
          <AccordionItem value="a"><AccordionTrigger>Shipping</AccordionTrigger><AccordionContent>2 to 4 working days.</AccordionContent></AccordionItem>
          <AccordionItem value="b"><AccordionTrigger>Returns</AccordionTrigger><AccordionContent>Free within 30 days.</AccordionContent></AccordionItem>
        </Accordion>
      </Row>
    </>
  ),
  collapsible: function Example() {
    const [open, setOpen] = React.useState(false);
    return (
      <Row label="Closed and open" className="items-start">
        <Collapsible open={open} onOpenChange={setOpen} className="flex w-full max-w-[360px] flex-col gap-8">
          <div className="flex items-center justify-between gap-16"><span className="type-body-strong">3 files need review</span><CollapsibleTrigger asChild><Button variant="ghost" size="icon" aria-label="Show all"><ChevronsUpDownIcon /></Button></CollapsibleTrigger></div>
          <div className="rounded-md border border-border px-16 py-8 type-data">report-2041.pdf</div>
          <CollapsibleContent className="flex flex-col gap-8">
            <div className="rounded-md border border-border px-16 py-8 type-data">report-2042.pdf</div><div className="rounded-md border border-border px-16 py-8 type-data">report-2043.pdf</div>
          </CollapsibleContent>
        </Collapsible>
      </Row>
    );
  },
  breadcrumb: () => (
    <>
      <Row label="Three levels">
        <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#/">Home</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbLink href="#/">Projects</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Website refresh</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
      </Row>
      <Row label="Long path" note="Hide the middle levels behind an ellipsis.">
        <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#/">Home</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Settings</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
      </Row>
    </>
  ),
  pagination: () => (
    <>
      <Row label="Default">
        <Pagination className="mx-0 w-auto"><PaginationContent>
          <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
          <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
          <PaginationItem><PaginationEllipsis /></PaginationItem><PaginationItem><PaginationNext href="#" /></PaginationItem>
        </PaginationContent></Pagination>
      </Row>
      <Row label="Page link states"><PaginationLink href="#">4</PaginationLink><PaginationLink href="#" isActive>5</PaginationLink><PaginationEllipsis /></Row>
    </>
  ),
  table: () => (
    <Row label="Header, rows and a caption" className="items-start">
      <Table className="max-w-[640px]">
        <TableCaption>Projects from the last 30 days.</TableCaption>
        <TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Owner</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader>
        <TableBody>
          {[["PRJ-2041", "Alex Morgan", "Done", "1,250.00"], ["PRJ-2042", "Sam Lee", "In review", "480.00"], ["PRJ-2043", "Jo Kim", "Late", "2,900.00"], ["PRJ-2044", "Ravi Shah", "Draft", "75.00"]].map((r, i) => (
            <TableRow key={r[0]} data-state={i === 1 ? "selected" : undefined}><TableCell className="type-data">{r[0]}</TableCell><TableCell>{r[1]}</TableCell><TableCell>{r[2]}</TableCell><TableCell className="text-right">{r[3]}</TableCell></TableRow>
          ))}
        </TableBody>
      </Table>
    </Row>
  ),
  empty: () => (
    <>
      <Row label="Default" className="items-start">
        <Empty className="max-w-[480px]"><EmptyHeader><EmptyMedia variant="icon"><InboxIcon /></EmptyMedia><EmptyTitle>Nothing here yet</EmptyTitle><EmptyDescription>Create your first project or import one from a file.</EmptyDescription></EmptyHeader>
          <EmptyContent><div className="flex gap-8"><Button>Create project</Button><Button variant="outline">Import</Button></div></EmptyContent></Empty>
      </Row>
      <Row label="Outline" className="items-start">
        <Empty className="max-w-[480px] border border-dashed border-border-strong"><EmptyHeader><EmptyMedia variant="icon"><SearchIcon /></EmptyMedia><EmptyTitle>No results</EmptyTitle><EmptyDescription>Try another word or clear the filters.</EmptyDescription></EmptyHeader></Empty>
      </Row>
    </>
  ),
  item: () => (
    <>
      {(["default", "outline", "muted"] as const).map(v => (
        <Row key={v} label={title(v)} className="items-start">
          <Item variant={v} className="max-w-[480px]"><ItemMedia variant="icon"><FileTextIcon /></ItemMedia><ItemContent><ItemTitle>Brand guidelines.pdf</ItemTitle><ItemDescription>Updated 2 days ago · 2.4 MB</ItemDescription></ItemContent><ItemActions><Button size="sm" variant="outline">Open</Button></ItemActions></Item>
        </Row>
      ))}
      <Row label="Small" className="items-start"><Item size="sm" variant="outline" className="max-w-[480px]"><ItemContent><ItemTitle>Launch plan.pdf</ItemTitle></ItemContent><ItemActions><ChevronRightIcon className="size-icon" /></ItemActions></Item></Row>
      <Row label="Group" className="items-start">
        <ItemGroup className="max-w-[480px] gap-8">
          {["Brand guidelines.pdf", "Launch plan.pdf"].map(n => <Item key={n} variant="outline"><ItemMedia variant="icon"><FileTextIcon /></ItemMedia><ItemContent><ItemTitle>{n}</ItemTitle></ItemContent></Item>)}
        </ItemGroup>
      </Row>
    </>
  ),
  popover: () => (
    <Row label="From a button" note="Click to open.">
      <Popover><PopoverTrigger asChild><Button variant="outline">Share</Button></PopoverTrigger>
        <PopoverContent className="flex w-[288px] flex-col gap-12"><div><div className="type-body-strong">Share file</div><div className="type-small text-muted-foreground">Anyone with the link can view it.</div></div><Input defaultValue="https://example.com/f/2041" aria-label="Link" /><Button size="sm">Copy link</Button></PopoverContent>
      </Popover>
    </Row>
  ),
  "hover-card": () => (
    <Row label="On a link" note="Hover or focus the name.">
      <HoverCard><HoverCardTrigger asChild><a href="#" className="type-body-strong underline underline-offset-4">@alex</a></HoverCardTrigger>
        <HoverCardContent className="flex w-[288px] gap-12"><Avatar className="size-40"><AvatarFallback>AM</AvatarFallback></Avatar><div><div className="type-body-strong">Alex Morgan</div><div className="type-small">Product designer. Loves tidy systems.</div><div className="type-small text-muted-foreground">Joined December 2026</div></div></HoverCardContent>
      </HoverCard>
    </Row>
  ),
  sheet: () => (
    <Row label="Sides" note="Click to open.">
      {(["right", "left", "bottom"] as const).map(side => (
        <Sheet key={side}><SheetTrigger asChild><Button variant="outline">{title(side)}</Button></SheetTrigger>
          <SheetContent side={side}><SheetHeader><SheetTitle>Edit profile</SheetTitle><SheetDescription>Change your details and save when you are done.</SheetDescription></SheetHeader>
            <div className="flex flex-col gap-8 px-16"><Label htmlFor={"sh-" + side}>Name</Label><Input id={"sh-" + side} defaultValue="Alex Morgan" /></div>
            <SheetFooter><Button>Save changes</Button></SheetFooter></SheetContent>
        </Sheet>
      ))}
    </Row>
  ),
  drawer: () => (
    <Row label="From the bottom" note="Made for phones. Click to open.">
      <Drawer><DrawerTrigger asChild><Button variant="outline">Set a goal</Button></DrawerTrigger>
        <DrawerContent><div className="mx-auto w-full max-w-[390px]"><DrawerHeader><DrawerTitle>Set a goal</DrawerTitle><DrawerDescription>Choose how many minutes a day.</DrawerDescription></DrawerHeader>
          <div className="px-16"><Slider defaultValue={[30]} max={120} step={5} aria-label="Minutes" /></div>
          <DrawerFooter><Button>Save goal</Button><DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose></DrawerFooter></div></DrawerContent>
      </Drawer>
    </Row>
  ),
  "alert-dialog": () => (
    <>
      {([["Default", "Publish 12 pages now?", "Everyone with the link will see them straight away.", "Publish", false], ["Destructive", "Delete this project?", "This removes the project for everyone. It cannot be undone.", "Delete project", true]] as const).map(([l, t, d, a, danger]) => (
        <Row key={l} label={l} note="Click to open.">
          <AlertDialog><AlertDialogTrigger asChild><Button variant={danger ? "destructive" : "outline"}>{a}</Button></AlertDialogTrigger>
            <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>{t}</AlertDialogTitle><AlertDialogDescription>{d}</AlertDialogDescription></AlertDialogHeader>
              <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction className={danger ? buttonVariants({ variant: "destructive" }) : undefined}>{a}</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
          </AlertDialog>
        </Row>
      ))}
    </>
  ),
  toast: () => (
    <>
      <Row label="Types" note="Click to show one in the corner.">
        <Button variant="outline" onClick={() => toast("File exported", { description: "Saved to Downloads." })}>Default</Button>
        <Button variant="outline" onClick={() => toast.success("Changes saved")}>Success</Button>
        <Button variant="outline" onClick={() => toast.error("Could not save", { description: "Check your connection and try again." })}>Error</Button>
        <Button variant="outline" onClick={() => toast.warning("Storage almost full")}>Warning</Button>
        <Button variant="outline" onClick={() => toast.info("New sign-in")}>Info</Button>
      </Row>
      <Row label="With an action"><Button variant="outline" onClick={() => toast("Project archived", { action: { label: "Undo", onClick: () => toast("Restored") } })}>Archive</Button></Row>
    </>
  ),
  "dropdown-menu": () => (
    <>
      <Row label="Default" note="Click to open.">
        <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline">Account<ChevronDownIcon /></Button></DropdownMenuTrigger>
          <DropdownMenuContent className="w-[224px]" align="start"><DropdownMenuLabel>My account</DropdownMenuLabel><DropdownMenuSeparator />
            <DropdownMenuGroup><DropdownMenuItem><UserIcon />Profile<DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut></DropdownMenuItem><DropdownMenuItem><CopyIcon />Duplicate<DropdownMenuShortcut>⌘D</DropdownMenuShortcut></DropdownMenuItem><DropdownMenuItem><SettingsIcon />Settings<DropdownMenuShortcut>⌘,</DropdownMenuShortcut></DropdownMenuItem></DropdownMenuGroup>
            <DropdownMenuSeparator /><DropdownMenuItem disabled>Team (soon)</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem variant="destructive"><LogOutIcon />Log out</DropdownMenuItem>
          </DropdownMenuContent></DropdownMenu>
      </Row>
      <Row label="With ticks" note="Settings that stay on.">
        <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline">View<ChevronDownIcon /></Button></DropdownMenuTrigger>
          <DropdownMenuContent className="w-[224px]" align="start"><DropdownMenuCheckboxItem checked>Show grid</DropdownMenuCheckboxItem><DropdownMenuCheckboxItem>Show rulers</DropdownMenuCheckboxItem></DropdownMenuContent></DropdownMenu>
      </Row>
    </>
  ),
  command: () => (
    <Row label="Search and actions" className="items-start">
      <Command className="max-w-[420px] border border-border shadow-md">
        <CommandInput placeholder="Type a command or search…" />
        <CommandList><CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions"><CommandItem><PlusIcon />New project<CommandShortcut>⌘N</CommandShortcut></CommandItem><CommandItem><SearchIcon />Search files</CommandItem><CommandItem><CalendarIcon />Calendar</CommandItem></CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings"><CommandItem><UserIcon />Profile<CommandShortcut>⌘P</CommandShortcut></CommandItem><CommandItem><SettingsIcon />Settings<CommandShortcut>⌘,</CommandShortcut></CommandItem></CommandGroup>
        </CommandList>
      </Command>
    </Row>
  ),
  combobox: function Example() {
    const [v, setV] = React.useState("lisbon");
    const cities = [{ value: "amsterdam", label: "Amsterdam" }, { value: "lisbon", label: "Lisbon" }, { value: "oslo", label: "Oslo" }, { value: "tokyo", label: "Tokyo" }];
    return (
      <>
        <Row label="Empty" note="Click, then type to filter."><Combobox options={cities} placeholder="Choose a city…" searchPlaceholder="Search cities…" /></Row>
        <Row label="Filled"><Combobox options={cities} value={v} onValueChange={setV} placeholder="Choose a city…" searchPlaceholder="Search cities…" /></Row>
      </>
    );
  },
  "context-menu": () => (
    <Row label="Right-click the box">
      <ContextMenu>
        <ContextMenuTrigger className="flex h-[120px] w-[300px] items-center justify-center rounded-lg border border-dashed border-border-strong type-body text-muted-foreground">Right-click here</ContextMenuTrigger>
        <ContextMenuContent className="w-[224px]">
          <ContextMenuItem><CopyIcon />Duplicate<ContextMenuShortcut>⌘D</ContextMenuShortcut></ContextMenuItem><ContextMenuCheckboxItem checked>Pin to top</ContextMenuCheckboxItem>
          <ContextMenuSeparator /><ContextMenuItem variant="destructive"><Trash2Icon />Delete</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </Row>
  ),
  menubar: () => (
    <Row label="Desktop-style menus" note="Click a menu.">
      <Menubar className="w-fit">
        {([["File", ["New", "Open…", "Export"]], ["Edit", ["Undo", "Redo", "Find"]], ["View", ["Show sidebar", "Zoom in", "Zoom out"]], ["Help", ["Shortcuts", "Docs", "Contact"]]] as const).map(([m, items]) => (
          <MenubarMenu key={m}><MenubarTrigger>{m}</MenubarTrigger>
            <MenubarContent>{items.map((it, i) => <React.Fragment key={it}>{i === 2 && <MenubarSeparator />}<MenubarItem>{it}{i === 0 && <MenubarShortcut>⌘N</MenubarShortcut>}</MenubarItem></React.Fragment>)}</MenubarContent>
          </MenubarMenu>
        ))}
      </Menubar>
    </Row>
  ),
  "navigation-menu": () => (
    <Row label="Website header" note="Hover Products." className="min-h-[220px] items-start">
      <NavigationMenu viewport={false}>
        <NavigationMenuList>
          <NavigationMenuItem><NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent><ul className="grid w-[400px] grid-cols-2 gap-4">
              {[["Projects", "Plan and track work."], ["Files", "Share and review files."], ["Reports", "See progress at a glance."], ["Teams", "Invite people and set roles."]].map(([t, d]) => (
                <li key={t}><NavigationMenuLink href="#/components/navigation-menu"><div className="type-body-strong">{t}</div><div className="type-small text-muted-foreground">{d}</div></NavigationMenuLink></li>
              ))}
            </ul></NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#/components/navigation-menu" className={navigationMenuTriggerStyle()}>Pricing</NavigationMenuLink></NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#/components/navigation-menu" className={navigationMenuTriggerStyle()}>Docs</NavigationMenuLink></NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Row>
  ),
  sidebar: () => (
    <Row label="App layout" note="The button at the top folds it to icons." className="items-start">
      <div className="h-[420px] w-full overflow-hidden rounded-lg border border-border [transform:translateZ(0)]">
        <SidebarProvider className="h-full min-h-0">
          <Sidebar collapsible="icon" className="absolute h-full">
            <SidebarHeader><SidebarMenu><SidebarMenuItem><SidebarMenuButton size="lg"><div className="flex size-32 items-center justify-center rounded-md bg-sidebar-primary type-body-strong text-sidebar-primary-foreground">A</div><div className="flex flex-col"><span className="type-body-strong">Acme</span><span className="type-small text-muted-foreground">Team plan</span></div></SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarHeader>
            <SidebarContent><SidebarGroup><SidebarGroupLabel>Workspace</SidebarGroupLabel><SidebarGroupContent><SidebarMenu>
              {([[HouseIcon, "Home", true, ""], [FolderIcon, "Projects", false, ""], [InboxIcon, "Inbox", false, "4"], [CalendarIcon, "Calendar", false, ""], [SettingsIcon, "Settings", false, ""]] as const).map(([I, label, active, badge]) => (
                <SidebarMenuItem key={label}><SidebarMenuButton isActive={active} tooltip={label}><I /><span>{label}</span></SidebarMenuButton>{badge && <SidebarMenuBadge>{badge}</SidebarMenuBadge>}</SidebarMenuItem>
              ))}
            </SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent>
            <SidebarFooter><SidebarMenu><SidebarMenuItem><SidebarMenuButton><Avatar className="size-20"><AvatarFallback className="text-[10px]">AM</AvatarFallback></Avatar><span>Alex Morgan</span></SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarFooter>
          </Sidebar>
          <SidebarInset className="min-h-0">
            <header className="flex h-48 items-center gap-8 border-b border-border px-12"><SidebarTrigger /><Separator orientation="vertical" className="h-16" /><span className="type-body-strong">Home</span></header>
            <div className="grid flex-1 grid-cols-3 gap-12 p-16">{[1, 2, 3].map(n => <Skeleton key={n} className="h-[96px]" />)}<Skeleton className="col-span-3 h-[160px]" /></div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </Row>
  ),
  calendar: function Example() {
    const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 11, 22));
    const [range, setRange] = React.useState<{ from: Date | undefined; to?: Date | undefined } | undefined>({ from: new Date(2026, 11, 8), to: new Date(2026, 11, 12) });
    return (
      <>
        <Row label="One date" className="items-start"><Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={new Date(2026, 11, 1)} className="w-fit rounded-lg border border-border" /></Row>
        <Row label="A range" className="items-start"><Calendar mode="range" selected={range} onSelect={setRange} defaultMonth={new Date(2026, 11, 1)} className="w-fit rounded-lg border border-border" /></Row>
      </>
    );
  },
  "date-picker": () => (
    <>
      <Row label="Empty" note="Click to open the calendar."><DatePicker /></Row>
    </>
  ),
  "input-otp": function Example() {
    const [otp, setOtp] = React.useState("482");
    return (
      <>
        <Row label="Six digits">
          <InputOTP maxLength={6} value={otp} onChange={setOtp}>
            <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup><InputOTPSeparator />
            <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
          </InputOTP>
        </Row>
        <Row label="Four digits"><InputOTP maxLength={4}><InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /><InputOTPSlot index={3} /></InputOTPGroup></InputOTP></Row>
      </>
    );
  },
  "input-group": () => (
    <>
      <Row label="Icon and count"><InputGroup className="max-w-[420px]"><InputGroupInput placeholder="Search files…" /><InputGroupAddon><SearchIcon /></InputGroupAddon><InputGroupAddon align="inline-end">12 results</InputGroupAddon></InputGroup></Row>
      <Row label="Text before and after"><InputGroup className="max-w-[420px]"><InputGroupAddon><InputGroupText>$</InputGroupText></InputGroupAddon><InputGroupInput placeholder="0.00" /><InputGroupAddon align="inline-end"><InputGroupText>USD</InputGroupText></InputGroupAddon></InputGroup></Row>
      <Row label="With a button"><InputGroup className="max-w-[420px]"><InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon><InputGroupInput defaultValue="example.com/share/2041" /><InputGroupAddon align="inline-end"><InputGroupButton><CopyIcon />Copy</InputGroupButton></InputGroupAddon></InputGroup></Row>
    </>
  ),
  "button-group": () => (
    <>
      <Row label="Outline buttons"><ButtonGroup><Button variant="outline">Day</Button><Button variant="outline">Week</Button><Button variant="outline">Month</Button><Button variant="outline">Year</Button></ButtonGroup></Row>
      <Row label="With text"><ButtonGroup><ButtonGroupText>https://</ButtonGroupText><Input placeholder="example.com" className="w-[180px]" aria-label="Website" /></ButtonGroup></Row>
      <Row label="Split button"><ButtonGroup><Button>Send</Button><ButtonGroupSeparator className="bg-primary-foreground/30" /><Button size="icon" aria-label="More"><ChevronDownIcon /></Button></ButtonGroup></Row>
    </>
  ),
  carousel: () => (
    <Row label="Slides with arrows" className="items-start">
      <div className="px-48">
        <Carousel className="w-full max-w-[320px]"><CarouselContent>
          {[1, 2, 3, 4, 5].map(n => <CarouselItem key={n}><Card><CardContent className="flex aspect-square items-center justify-center"><span className="type-display">{n}</span></CardContent></Card></CarouselItem>)}
        </CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>
      </div>
    </Row>
  ),
  chart: function Example() {
    const data = [{ month: "Jan", desktop: 80, mobile: 60 }, { month: "Feb", desktop: 120, mobile: 90 }, { month: "Mar", desktop: 100, mobile: 110 }, { month: "Apr", desktop: 140, mobile: 100 }, { month: "May", desktop: 90, mobile: 70 }, { month: "Jun", desktop: 150, mobile: 130 }];
    const config: ChartConfig = { desktop: { label: "Desktop", color: "var(--chart-1)" }, mobile: { label: "Mobile", color: "var(--chart-2)" } };
    return (
      <>
        <Row label="Bar chart" className="items-start">
          <ChartContainer config={config} className="h-[220px] w-full max-w-[480px]"><BarChart data={data} accessibilityLayer><CartesianGrid vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} /><ChartLegend content={<ChartLegendContent />} /><Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} /><Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} /></BarChart></ChartContainer>
        </Row>
        <Row label="Area chart" className="items-start">
          <ChartContainer config={config} className="h-[220px] w-full max-w-[480px]"><AreaChart data={data}><CartesianGrid vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} /><ChartTooltip content={<ChartTooltipContent />} />
            <Area dataKey="desktop" type="natural" fill="var(--color-desktop)" fillOpacity={0.15} stroke="var(--color-desktop)" /><Area dataKey="mobile" type="natural" fill="var(--color-mobile)" fillOpacity={0.3} stroke="var(--color-mobile)" /></AreaChart></ChartContainer>
        </Row>
      </>
    );
  },
  resizable: () => (
    <Row label="Drag the handle" className="items-start">
      <ResizablePanelGroup direction="horizontal" className="max-w-[560px] rounded-lg border border-border bg-card" style={{ height: 200 }}>
        <ResizablePanel defaultSize={40}><div className="flex h-full items-center justify-center type-body-strong">Inbox</div></ResizablePanel><ResizableHandle withHandle />
        <ResizablePanel defaultSize={60}><div className="flex h-full items-center justify-center type-body-strong">Message</div></ResizablePanel>
      </ResizablePanelGroup>
    </Row>
  ),
  "scroll-area": () => (
    <Row label="Scroll inside the box" className="items-start">
      <ScrollArea className="h-[200px] w-[240px] rounded-lg border border-border bg-card"><div className="p-16"><div className="mb-8 type-label text-muted-foreground">Versions</div>
        {Array.from({ length: 30 }, (_, i) => `v1.${30 - i}.0`).map(t => <React.Fragment key={t}><div className="type-data">{t}</div><Separator className="my-8" /></React.Fragment>)}
      </div></ScrollArea>
    </Row>
  ),
  "aspect-ratio": () => (
    <>
      {([["16 : 9", 16 / 9], ["4 : 3", 4 / 3], ["1 : 1", 1]] as const).map(([l, r]) => (
        <Row key={l} label={l}><div className="w-[280px]"><AspectRatio ratio={r} className="flex items-center justify-center rounded-lg bg-muted"><span className="type-data text-muted-foreground">{l}</span></AspectRatio></div></Row>
      ))}
    </>
  ),
};
