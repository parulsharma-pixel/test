// The docs for every component: what it is, when to use it, Do's and Don'ts,
// accessibility and properties. The "what" line and any extra component come
// from the Figma docs panels (src/docs/docs.json, written by the plugin), so a
// change in Figma shows up here on the next send.
import docsJson from "./docs.json";
import { MORE } from "./content-more";

export type Prop = [name: string, values: string, note: string];
export const GROUPS = ["Actions", "Forms", "Data display", "Feedback", "Overlays", "Navigation", "Layout", "Other"] as const;
export type Group = (typeof GROUPS)[number];
export type ComponentDoc = {
  slug: string;
  name: string;
  group: Group;
  what: string;
  spec: string;
  use: string[];
  do: string[];
  dont: string[];
  a11y: string[];
  props: Prop[];
  code: string;
  file: string | null;
  figma: string | null;
};

const BRAND = "brand";
const ui = (s: string) => `src/components/ui/${s}.tsx`;

const BUILT_IN: Omit<ComponentDoc, "slug">[] = [
  {
    name: "Button", group: "Actions", figma: "Button", file: ui("button"),
    what: "Starts an action: save, send, delete, open. The words say what will happen.",
    spec: `Seven variants (primary, secondary, outline, ghost, link, destructive and ${BRAND}), four sizes, and default, hover, focus and disabled states.`,
    use: ["Primary for the one main action in an area", "Secondary or outline for the other actions next to it", "Ghost in toolbars, table rows and tight places", "Link for an action inside a sentence", "Destructive only for delete or anything that can't be undone", `${BRAND} for your signature moments, used sparingly`],
    do: ["Start the label with a verb: \"Send invoice\", \"Save changes\"", "Use one primary button per area, and outline or ghost for the rest", "Put the main action on the right in dialogs and card footers"],
    dont: ["Two primary buttons side by side: pick the main one", "Link for actions that change data", "Icon-only buttons without a tooltip", "Vague words like \"OK\" or \"Submit\""],
    a11y: ["Never remove the focus ring: keyboard users need it", "Icon-only buttons need a name (aria-label)", "On phones give buttons at least 44px of tap space", "Text on every variant passes WCAG AA contrast"],
    props: [["variant", `default (primary) · secondary · outline · ghost · link · destructive · ${BRAND}`, "The look. In Figma it's the Variant property."], ["size", "sm · default · lg · icon", "Heights come from the size/control-* variables."], ["disabled", "true · false", "In Figma it's State = disabled."], ["children", "text and an optional icon", "In Figma: Label, Show icon and Icon."]],
    code: `<Button>Save changes</Button>\n<Button variant="outline" size="sm">\n  <PlusIcon /> Add item\n</Button>`,
  },
  {
    name: "Label", group: "Forms", figma: "Label", file: ui("label"),
    what: "The name of a form control. Clicking it moves focus to the control.",
    spec: "Text in the label style. Dims itself when its control is disabled.",
    use: ["Above inputs and selects", "Beside checkboxes and switches"],
    do: ["Keep it short: one to three words", "Connect it to its control with htmlFor and id"],
    dont: ["Use placeholder text instead of a label", "End labels with a colon"],
    a11y: ["Every control needs a label, even when it is visually hidden", "Clicking the label focuses or ticks the control"],
    props: [["htmlFor", "the control's id", "Connects the label to its control."]],
    code: `<Label htmlFor="email">Email</Label>\n<Input id="email" />`,
  },
  {
    name: "Input", group: "Forms", figma: "Input", file: ui("input"),
    what: "A one-line box for typing: names, emails, amounts, search.",
    spec: "One height for every form. States: default, focus, error and disabled.",
    use: ["Short answers on one line", "Search boxes, with a search icon"],
    do: ["Always pair it with a label", "Show errors under the box in plain words", "Use the right type (email, number) so phones show the right keyboard"],
    dont: ["Use the placeholder as the label: it disappears when people type", "Make boxes much wider than the answer"],
    a11y: ["Error messages are linked to the box (aria-invalid and aria-describedby)", "The focus ring is always visible", "Disabled boxes are skipped by the keyboard"],
    props: [["type", "text · email · number · password · search", "Changes the phone keyboard."], ["placeholder", "text", "An example answer, never the label."], ["aria-invalid", "true · false", "Shows the error state. In Figma: State = error."], ["disabled", "true · false", "In Figma: State = disabled."]],
    code: `<Input type="email" placeholder="you@example.com" />`,
  },
  {
    name: "Field", group: "Forms", figma: "Field", file: ui("field"),
    what: "A label, a control and a hint or error, stacked with the right spacing.",
    spec: "Label on top, then the control, then help text or an error.",
    use: ["Every form question", "Grouping several questions with FieldGroup"],
    do: ["Keep help text to one short sentence", "Swap the help text for the error when something is wrong"],
    dont: ["Show help text and an error at the same time", "Stack fields without FieldGroup spacing"],
    a11y: ["The error text is read out when the field is focused", "Required fields say so in words, not only with a star"],
    props: [["FieldLabel", "text", "The question."], ["FieldDescription", "text", "Optional help under the control."], ["FieldError", "text", "Replaces the help when something is wrong."], ["data-invalid", "true · false", "Turns the label and help red."]],
    code: `<Field>\n  <FieldLabel htmlFor="email">Email</FieldLabel>\n  <Input id="email" />\n  <FieldDescription>We only use it for receipts.</FieldDescription>\n</Field>`,
  },
  {
    name: "Checkbox", group: "Forms", figma: "Checkbox", file: ui("checkbox"),
    what: "Turns one option on or off, or picks several from a list.",
    spec: "Checked, unchecked and disabled, each with a focus ring.",
    use: ["Agreeing to terms", "Picking several items from a list", "Settings that are saved with a button"],
    do: ["Write labels as positive statements: \"Email me updates\"", "Line lists up vertically"],
    dont: ["Use a checkbox for an instant on/off setting: use a switch", "Use checkboxes when only one answer is allowed"],
    a11y: ["Space ticks and unticks it", "The label is clickable too", "Ticked state is shown by the tick, not colour alone"],
    props: [["checked / defaultChecked", "true · false", "In Figma: Checked."], ["disabled", "true · false", "In Figma: State = disabled."]],
    code: `<Checkbox id="terms" />\n<Label htmlFor="terms">I agree to the terms</Label>`,
  },
  {
    name: "Select", group: "Forms", figma: "Select", file: ui("select"),
    what: "Picks one option from a list that opens below.",
    spec: "Same height as Input. The list opens in a popover with a tick on the chosen option.",
    use: ["Choosing one of five or more options", "Forms where space is tight"],
    do: ["Put options in a sensible order (alphabetical or most used first)", "Show a helpful default when there is one"],
    dont: ["Use it for two or three options: use radio buttons or tabs", "Hide important choices inside it"],
    a11y: ["Opens with Enter, Space or arrow keys", "Typing a letter jumps to the matching option", "Escape closes it without changing the value"],
    props: [["value / defaultValue", "an option's value", "The chosen option."], ["placeholder", "text", "Shown before anything is picked."], ["disabled", "true · false", "In Figma: State = disabled."]],
    code: `<Select defaultValue="pro">\n  <SelectTrigger><SelectValue /></SelectTrigger>\n  <SelectContent>\n    <SelectItem value="free">Free</SelectItem>\n    <SelectItem value="pro">Pro</SelectItem>\n  </SelectContent>\n</Select>`,
  },
  {
    name: "Switch", group: "Forms", figma: "Switch", file: ui("switch"),
    what: "Turns a setting on or off straight away.",
    spec: "On and off, each with a focus ring and a disabled look.",
    use: ["Settings that apply instantly, like notifications"],
    do: ["Say what is switched on in the label", "Apply the change immediately"],
    dont: ["Use it in a form that needs a Save button: use a checkbox", "Write labels like \"On/Off\""],
    a11y: ["Space toggles it", "Screen readers hear \"switch, on\" or \"switch, off\""],
    props: [["checked / defaultChecked", "true · false", "In Figma: Checked."], ["disabled", "true · false", "In Figma: State = disabled."]],
    code: `<Switch id="news" defaultChecked />\n<Label htmlFor="news">Notifications</Label>`,
  },
  {
    name: "Badge", group: "Data display", figma: "Badge", file: ui("badge"),
    what: "A small label for a status, a count or a category.",
    spec: `Eight variants: default, secondary, outline, destructive, success, warning, info and ${BRAND}.`,
    use: ["Statuses like Paid, Pending, Overdue", "Counts and \"New\" tags"],
    do: ["Use one or two words", "Match the colour to the meaning: success for done, warning for attention"],
    dont: ["Make badges clickable: use a button", "Use many colours in one list without meaning"],
    a11y: ["The words carry the meaning, not only the colour", "Text passes AA contrast on every variant"],
    props: [["variant", `default · secondary · outline · destructive · success · warning · info · ${BRAND}`, "In Figma: Variant."]],
    code: `<Badge variant="success">Paid</Badge>`,
  },
  {
    name: "Card", group: "Data display", figma: "Card", file: ui("card"),
    what: "A box that groups related content and actions.",
    spec: "Header (title and description), content and footer, with the card corner and shadow.",
    use: ["Plans, summaries, settings groups", "Dashboard tiles"],
    do: ["Give every card a clear title", "Keep actions in the footer, main action on the right"],
    dont: ["Put cards inside cards", "Fill a card with many unrelated things"],
    a11y: ["The title is a heading so people can jump between cards", "If the whole card is clickable, it has one link with a clear name"],
    props: [["CardHeader", "CardTitle · CardDescription · CardAction", "The top part."], ["CardContent", "anything", "The middle."], ["CardFooter", "buttons", "Actions at the bottom."]],
    code: `<Card>\n  <CardHeader>\n    <CardTitle>Your plan</CardTitle>\n    <CardDescription>Renews on 1 May</CardDescription>\n  </CardHeader>\n  <CardContent>…</CardContent>\n</Card>`,
  },
  {
    name: "Icon", group: "Data display", figma: "Icon", file: null,
    what: "Lucide icons, drawn with your icon stroke. Swap them inside buttons, inputs and alerts.",
    spec: "Sizes icon-sm, icon, icon-lg and icon-xl. Colour follows the text colour.",
    use: ["Beside a label to help people scan", "Alone in an icon button, with a tooltip"],
    do: ["Use the same icon for the same idea everywhere", "Let icons take the text colour around them"],
    dont: ["Use icons as decoration with no meaning", "Use icons that need a legend to understand"],
    a11y: ["Icon-only controls need an aria-label", "Decorative icons get aria-hidden"],
    props: [["className", "size-icon-sm · size-icon · size-icon-lg · size-icon-xl", "Sets the size."], ["colour", "text-foreground · text-muted-foreground · …", "Icons use the current text colour."]],
    code: `import { MailIcon } from "lucide-react";\n\n<MailIcon className="size-icon" />`,
  },
  {
    name: "Alert", group: "Feedback", figma: "Alert", file: ui("alert"),
    what: "A message on the page about something important.",
    spec: `Six variants: default, info, success, warning, destructive and ${BRAND}, each with an icon, title and description.`,
    use: ["Errors on a form", "Warnings before an action", "Success after one"],
    do: ["Start with what happened, then what to do", "Match the icon to the variant"],
    dont: ["Use alerts for short-lived feedback: use a toast", "Show several alerts at once"],
    a11y: ["role=\"alert\" makes screen readers announce it", "Icon plus words, never colour alone"],
    props: [["variant", `default · info · success · warning · destructive · ${BRAND}`, "In Figma: Variant."], ["AlertTitle", "text", "One short line."], ["AlertDescription", "text", "What to do next."]],
    code: `<Alert variant="warning">\n  <TriangleAlertIcon />\n  <AlertTitle>Check your details</AlertTitle>\n  <AlertDescription>Your card expires soon.</AlertDescription>\n</Alert>`,
  },
  {
    name: "Dialog", group: "Overlays", figma: "Dialog", file: ui("dialog"),
    what: "A window on top of the page that needs an answer before going on.",
    spec: "Title, description, content and footer, over a dimmed page.",
    use: ["Confirming something that can't be undone", "Short tasks that shouldn't lose the page behind"],
    do: ["Say what will happen in the title: \"Delete project?\"", "Name the buttons after the action: \"Delete\", not \"Yes\""],
    dont: ["Open a dialog from a dialog", "Put long forms in a dialog: use a page"],
    a11y: ["Focus moves into the dialog and stays there", "Escape closes it and focus returns to the button that opened it"],
    props: [["open / onOpenChange", "true · false", "Controls it from code."], ["DialogTitle", "text", "Required: read out when it opens."], ["DialogFooter", "buttons", "Main action on the right."]],
    code: `<Dialog>\n  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>\n  <DialogContent>\n    <DialogHeader><DialogTitle>Delete project?</DialogTitle></DialogHeader>\n  </DialogContent>\n</Dialog>`,
  },
  {
    name: "Tooltip", group: "Overlays", figma: "Tooltip", file: ui("tooltip"),
    what: "A short hint that appears on hover or focus.",
    spec: "Dark box with small text and an arrow, above the control by default.",
    use: ["Explaining icon buttons", "Showing text that got cut off"],
    do: ["Keep it to a few words", "Use it on every icon-only button"],
    dont: ["Put information people need to finish a task in a tooltip", "Put links or buttons inside it"],
    a11y: ["Opens on keyboard focus too", "Touch screens can't hover: never hide anything important in one"],
    props: [["side", "top · right · bottom · left", "Where it appears."], ["TooltipContent", "text", "The hint."]],
    code: `<Tooltip>\n  <TooltipTrigger asChild><Button size="icon" aria-label="Copy"><CopyIcon /></Button></TooltipTrigger>\n  <TooltipContent>Copy</TooltipContent>\n</Tooltip>`,
  },
  {
    name: "Tabs", group: "Navigation", figma: "Tabs", file: ui("tabs"),
    what: "Switches between views of the same thing without leaving the page.",
    spec: "A tab list with the active tab raised, and one panel per tab.",
    use: ["Two to six related views, like Account and Password"],
    do: ["Keep tab names short and parallel", "Open the most used tab first"],
    dont: ["Use tabs for steps in order: use a stepper", "Use more than six tabs"],
    a11y: ["Arrow keys move between tabs", "Each panel is linked to its tab"],
    props: [["defaultValue", "a tab's value", "The tab that opens first."], ["TabsTrigger", "text", "One per tab. In Figma: Tab with State."], ["TabsContent", "anything", "The panel for each tab."]],
    code: `<Tabs defaultValue="account">\n  <TabsList>\n    <TabsTrigger value="account">Account</TabsTrigger>\n    <TabsTrigger value="password">Password</TabsTrigger>\n  </TabsList>\n  <TabsContent value="account">…</TabsContent>\n</Tabs>`,
  },
];

type Panel = { name: string; what: string; sections: { label: string; text: string }[] };
const PANELS = (docsJson as { components: Panel[] }).components || [];
const slugOf = (n: string) => n.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const sentences = (t?: string) => (t || "").split(/;\s+|\.\s+(?=[A-Z])/).map(x => x.trim().replace(/\.$/, "")).filter(Boolean);
const section = (p: Panel, re: RegExp) => p.sections.find(s => re.test(s.label))?.text;

// Every built-in component, with the Figma panel's words where the designer wrote them,
// plus a page for any component that exists only in Figma, so nothing is ever missing.
export const COMPONENTS: ComponentDoc[] = (() => {
  const list: ComponentDoc[] = [...BUILT_IN, ...MORE].map(d => {
    const p = PANELS.find(x => x.name.toLowerCase() === d.name.toLowerCase());
    return { ...d, slug: slugOf(d.name), what: p?.what || d.what };
  });
  for (const p of PANELS) {
    if (list.some(d => d.name.toLowerCase() === p.name.toLowerCase())) continue;
    const props = (section(p, /variant|propert/i) || "").split(/\.\s*/).filter(x => x.includes(":")).map(x => { const i = x.indexOf(":"); return [x.slice(0, i).trim(), x.slice(i + 1).trim(), ""] as Prop; });
    list.push({
      slug: slugOf(p.name), name: p.name, group: "Other", figma: p.name, file: null, what: p.what, spec: "",
      use: sentences(section(p, /^use/i)), do: sentences(section(p, /^use/i)), dont: sentences(section(p, /^don|avoid/i)),
      a11y: sentences(section(p, /access/i)), props, code: section(p, /code/i) || "",
    });
  }
  return GROUPS.flatMap(g => list.filter(d => d.group === g));
})();
