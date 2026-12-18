// Docs for the components beyond the core set (ported from the reference docs, brand-neutral).
import type { ComponentDoc } from "./content";

export const MORE: Omit<ComponentDoc, "slug">[] = [
// <textarea>
  {
    "name": "Textarea",
    "group": "Forms",
    "figma": "Textarea",
    "file": "src/components/ui/textarea.tsx",
    "what": "A box for longer text: notes, messages, descriptions. Grows with the text in code.",
    "spec": "Same border, surface and focus ring as Input. Grows with its content.",
    "use": [
      "Anything longer than one line",
      "Inside a Field, with a label and help text",
      "Help text for limits (\"Up to 500 characters\")"
    ],
    "do": [
      "Use it for answers longer than one line",
      "Show a character limit in help text when there is one",
      "Start it tall enough for the expected answer (3+ lines)"
    ],
    "dont": [
      "One-line answers: use Input",
      "Placeholder as the label",
      "Tiny boxes that hide what people wrote"
    ],
    "a11y": [
      "Needs a label (use Field)",
      "Errors in words, not colour only",
      "Never remove the focus ring"
    ],
    "props": [
      [
        "placeholder · value",
        "text",
        "Same as Input."
      ],
      [
        "state",
        "default · focus · invalid · disabled",
        "Figma only."
      ]
    ],
    "code": "<Textarea placeholder=\"Write a note for the client…\" />"
  },
// </textarea>
// <radio-group>
  {
    "name": "Radio group",
    "group": "Forms",
    "figma": "Radio group",
    "file": "src/components/ui/radio-group.tsx",
    "what": "Pick exactly one from a short list where every option is visible.",
    "spec": "16px circle, primary dot when chosen.",
    "use": [
      "2 to 5 options, one answer",
      "When people should compare the options side by side"
    ],
    "do": [
      "Use for 2 to 5 options where exactly one is picked",
      "Pre-select the most common or safest option",
      "Put the options in a logical order (smallest to largest, most to least used)"
    ],
    "dont": [
      "Several answers: use Checkboxes",
      "Long lists: use Select",
      "A group with nothing picked by default, unless \"none\" is a real answer"
    ],
    "a11y": [
      "Arrow keys move between options",
      "The chosen one shows a dot, not only colour",
      "Give the group a heading or legend"
    ],
    "props": [
      [
        "checked",
        "false · true",
        "In code the group holds the value."
      ],
      [
        "label",
        "text",
        "A <Label> next to each item."
      ],
      [
        "state",
        "default · focus · invalid · disabled",
        "Figma only."
      ]
    ],
    "code": "<RadioGroup defaultValue=\"monthly\">\n  <div className=\"flex items-center gap-8\">\n    <RadioGroupItem value=\"monthly\" id=\"m\" />\n    <Label htmlFor=\"m\">Monthly billing</Label>\n  </div>\n</RadioGroup>"
  },
// </radio-group>
// <separator>
  {
    "name": "Separator",
    "group": "Data display",
    "figma": "Separator",
    "file": "src/components/ui/separator.tsx",
    "what": "A thin line that splits content into groups.",
    "spec": "A 1px line in the border colour, horizontal or vertical.",
    "use": [
      "Between groups in menus and cards",
      "Vertical, between inline links or toolbar groups"
    ],
    "do": [
      "Use to split groups, not every row",
      "Use vertical separators between inline links or toolbar groups"
    ],
    "dont": [
      "A line between every row: use space instead",
      "Thick or coloured lines"
    ],
    "a11y": [
      "Purely visual by default (decorative)"
    ],
    "props": [
      [
        "orientation",
        "horizontal · vertical",
        "Same name in code."
      ]
    ],
    "code": "<Separator />\n<Separator orientation=\"vertical\" />"
  },
// </separator>
// <skeleton>
  {
    "name": "Skeleton",
    "group": "Feedback",
    "figma": "Skeleton",
    "file": "src/components/ui/skeleton.tsx",
    "what": "Grey shapes that stand in for content while it loads, so the page does not jump.",
    "spec": "Muted placeholder that pulses while content loads.",
    "use": [
      "Lists, cards and tables while data loads",
      "Match the size of the real content"
    ],
    "do": [
      "Match the shape and size of the real content",
      "Use for lists, cards and tables while data loads"
    ],
    "dont": [
      "Skeletons for under half a second: show nothing",
      "A spinner and a skeleton together"
    ],
    "a11y": [
      "Tell screen readers it is loading (aria-busy on the area)"
    ],
    "props": [
      [
        "shape",
        "text · circle · block",
        "Resize to fit."
      ]
    ],
    "code": "<Skeleton className=\"h-16 w-[240px]\" />"
  },
// </skeleton>
// <spinner>
  {
    "name": "Spinner",
    "group": "Feedback",
    "figma": "Spinner",
    "file": "src/components/ui/spinner.tsx",
    "what": "A turning circle that says \"working on it\".",
    "spec": "A 16px loading icon. Put it inside buttons while something saves.",
    "use": [
      "Inside a button while it saves",
      "Small areas loading for a moment"
    ],
    "do": [
      "Put it inside the button that started the work",
      "Pair it with words: \"Saving…\"",
      "Use for short waits, under a few seconds"
    ],
    "dont": [
      "Whole pages: use Skeletons",
      "More than one spinner on screen"
    ],
    "a11y": [
      "Has role=\"status\" and a hidden \"Loading\" label",
      "Respect reduced motion"
    ],
    "props": [
      [
        "size",
        "default 16 · lg 24",
        "Takes the text colour around it."
      ]
    ],
    "code": "<Button disabled>\n  <Spinner /> Saving…\n</Button>"
  },
// </spinner>
// <kbd>
  {
    "name": "Kbd",
    "group": "Data display",
    "figma": "Kbd",
    "file": "src/components/ui/kbd.tsx",
    "what": "Shows a keyboard key or shortcut, like ⌘K.",
    "spec": "Keyboard keys, in mono on muted.",
    "use": [
      "In menus, tooltips and help text",
      "Group keys for a shortcut"
    ],
    "do": [
      "Show shortcuts next to menu items and in tooltips",
      "Use symbols people know: ⌘, ⇧, Esc",
      "Group the keys of one shortcut together"
    ],
    "dont": [
      "Shortcuts people cannot use on phones as the only way"
    ],
    "a11y": [
      "Screen readers read the symbol: add words where it matters (\"Command K\")"
    ],
    "props": [
      [
        "key",
        "text",
        "One key per Kbd."
      ]
    ],
    "code": "<KbdGroup>\n  <Kbd>⌘</Kbd><Kbd>K</Kbd>\n</KbdGroup>"
  },
// </kbd>
// <avatar>
  {
    "name": "Avatar",
    "group": "Data display",
    "figma": "Avatar",
    "file": "src/components/ui/avatar.tsx",
    "what": "A small round picture that stands for a person or team. Shows initials or an icon when there is no photo.",
    "spec": "Round, 32px by default. Initials on muted when there's no photo.",
    "use": [
      "Next to names in lists, comments and menus",
      "sm in dense tables, lg in profiles"
    ],
    "do": [
      "Show the person's name next to it, or in a tooltip",
      "Use initials on muted when there's no photo",
      "Stack avatars with a background ring to show a team"
    ],
    "dont": [
      "Avatars without the name nearby, unless there is a tooltip",
      "Square avatars for people: keep squares for companies"
    ],
    "a11y": [
      "Photos need alt text (the person’s name)",
      "Initials on muted pass AA"
    ],
    "props": [
      [
        "size",
        "sm 24 · default 32 · lg 40",
        "32 and 40 are linked to size/control-*."
      ],
      [
        "type",
        "initials · icon",
        "Code: AvatarImage with AvatarFallback."
      ],
      [
        "initials",
        "text",
        "Two letters."
      ]
    ],
    "code": "<Avatar>\n  <AvatarImage src=\"/alex.jpg\" alt=\"Alex\" />\n  <AvatarFallback>AM</AvatarFallback>\n</Avatar>"
  },
// </avatar>
// <progress>
  {
    "name": "Progress",
    "group": "Feedback",
    "figma": "Progress",
    "file": "src/components/ui/progress.tsx",
    "what": "A bar that shows how much of a task is done.",
    "spec": "8px track in primary at 20%, filled with primary.",
    "use": [
      "Uploads, imports, onboarding steps",
      "Show the % in words next to it"
    ],
    "do": [
      "Show the % or \"3 of 5\" in words next to the bar",
      "Use for tasks with a known length: uploads, imports, onboarding"
    ],
    "dont": [
      "Unknown length: use a Spinner",
      "Showing scores or ratings (that is a meter)"
    ],
    "a11y": [
      "Has role=\"progressbar\" with the value",
      "Say the % in text too"
    ],
    "props": [
      [
        "value",
        "0 · 25 · 50 · 75 · 100",
        "In code any number 0 to 100."
      ]
    ],
    "code": "<Progress value={75} />"
  },
// </progress>
// <slider>
  {
    "name": "Slider",
    "group": "Forms",
    "figma": "Slider",
    "file": "src/components/ui/slider.tsx",
    "what": "Drag a knob along a line to pick a number in a range.",
    "spec": "Muted track, primary range, 16px thumb.",
    "use": [
      "Settings where rough values are fine (volume, budget alert %)",
      "Show the chosen value as text"
    ],
    "do": [
      "Show the chosen value as text next to the slider",
      "Use sensible steps (5, 10, 25) instead of every number",
      "Use two thumbs for a range (min and max)"
    ],
    "dont": [
      "Exact numbers: use an Input",
      "Tiny ranges (1 to 3): use Radio or Toggle group"
    ],
    "a11y": [
      "Arrow keys move it, Home/End jump to the ends",
      "Never remove the focus ring"
    ],
    "props": [
      [
        "state",
        "default · focus · disabled",
        "Figma only. Resize the range to move the knob."
      ]
    ],
    "code": "<Slider defaultValue={[50]} max={100} step={1} />"
  },
// </slider>
// <toggle>
  {
    "name": "Toggle",
    "group": "Actions",
    "figma": "Toggle",
    "file": "src/components/ui/toggle.tsx",
    "what": "A button that stays pressed until you press it again, like Bold. Toggle group joins several.",
    "spec": "On/off buttons. Toggle group joins them; on uses the accent fill.",
    "use": [
      "Text formatting and view options (grid / list)",
      "Toggle group type=\"single\" for picking one view"
    ],
    "do": [
      "Use for options that stay on, like Bold or Grid view",
      "Use Toggle group type=\"single\" when only one view can be on",
      "Add a tooltip to icon-only toggles"
    ],
    "dont": [
      "Settings that save: use a Switch",
      "Actions that happen once: use a Button"
    ],
    "a11y": [
      "Icon-only toggles need aria-label",
      "Pressed is shown by fill, not colour of the icon alone"
    ],
    "props": [
      [
        "variant",
        "default · outline",
        "Same as shadcn."
      ],
      [
        "pressed",
        "false · true",
        "Same name in code."
      ],
      [
        "label + showLabel",
        "text · on/off",
        "Icon-only by default."
      ],
      [
        "state",
        "default · hover · focus · disabled",
        "Figma only."
      ]
    ],
    "code": "<ToggleGroup type=\"multiple\">\n  <ToggleGroupItem value=\"bold\" aria-label=\"Bold\"><Bold /></ToggleGroupItem>\n</ToggleGroup>"
  },
// </toggle>
// <accordion>
  {
    "name": "Accordion",
    "group": "Navigation",
    "figma": "Accordion",
    "file": "src/components/ui/accordion.tsx",
    "what": "A list of sections where each one opens to show more. Good for FAQs and long settings.",
    "spec": "Rows that open one at a time. Border between items, chevron turns when open.",
    "use": [
      "FAQs and help",
      "Optional detail people only sometimes need"
    ],
    "do": [
      "Write each trigger as a clear question or topic",
      "Open the most useful item by default",
      "Let people open one at a time for FAQs"
    ],
    "dont": [
      "Hiding things everyone needs",
      "Nesting accordions",
      "A single item: use Collapsible"
    ],
    "a11y": [
      "Triggers are buttons: Enter and Space open them",
      "The chevron is extra, the title must be clear"
    ],
    "props": [
      [
        "open",
        "false · true",
        "Code: the Accordion value."
      ],
      [
        "title · content",
        "text",
        "AccordionTrigger and AccordionContent."
      ],
      [
        "state",
        "default · focus",
        "Figma only."
      ]
    ],
    "code": "<Accordion type=\"single\" collapsible>\n  <AccordionItem value=\"refunds\">\n    <AccordionTrigger>How do refunds work?</AccordionTrigger>\n    <AccordionContent>…</AccordionContent>\n  </AccordionItem>\n</Accordion>"
  },
// </accordion>
// <collapsible>
  {
    "name": "Collapsible",
    "group": "Navigation",
    "figma": "Collapsible",
    "file": "src/components/ui/collapsible.tsx",
    "what": "One area with a button that shows or hides more content.",
    "spec": "Shows and hides one area. No styling of its own: you design the trigger.",
    "use": [
      "\"Show more\" lists",
      "Advanced options in a form"
    ],
    "do": [
      "Use for \"Show more\" and advanced options",
      "Show a hint of what's hidden: \"3 linked accounts\""
    ],
    "dont": [
      "Several sections: use Accordion"
    ],
    "a11y": [
      "The trigger button needs a name (aria-label) when it is icon-only"
    ],
    "props": [
      [
        "open",
        "false · true",
        "Same name in code."
      ],
      [
        "title",
        "text",
        "Header text."
      ]
    ],
    "code": "<Collapsible>\n  <CollapsibleTrigger asChild><Button variant=\"ghost\" size=\"icon\"><ChevronsUpDown /></Button></CollapsibleTrigger>\n  <CollapsibleContent>…</CollapsibleContent>\n</Collapsible>"
  },
// </collapsible>
// <breadcrumb>
  {
    "name": "Breadcrumb",
    "group": "Navigation",
    "figma": "Breadcrumb",
    "file": "src/components/ui/breadcrumb.tsx",
    "what": "Shows where you are: the path from home to this page.",
    "spec": "Where you are. Muted links, current page in foreground.",
    "use": [
      "Pages 2 or more levels deep",
      "At the top of the page, above the title"
    ],
    "do": [
      "Place it above the page title",
      "Shorten long paths with the ellipsis",
      "Show the current page as plain text, not a link"
    ],
    "dont": [
      "On the home page",
      "As the only navigation"
    ],
    "a11y": [
      "Wrapped in nav with aria-label=\"breadcrumb\"",
      "The current page has aria-current=\"page\""
    ],
    "props": [
      [
        "level1 · level2 · page",
        "text",
        "Links, then the current page."
      ],
      [
        "showLevel2",
        "on/off",
        "Hide the middle level."
      ]
    ],
    "code": "<Breadcrumb>\n  <BreadcrumbList>\n    <BreadcrumbItem><BreadcrumbLink href=\"/\">Home</BreadcrumbLink></BreadcrumbItem>\n    <BreadcrumbSeparator />\n    <BreadcrumbItem><BreadcrumbPage>INV-2041</BreadcrumbPage></BreadcrumbItem>\n  </BreadcrumbList>\n</Breadcrumb>"
  },
// </breadcrumb>
// <pagination>
  {
    "name": "Pagination",
    "group": "Navigation",
    "figma": "Pagination",
    "file": "src/components/ui/pagination.tsx",
    "what": "Moves between pages of a long list or table.",
    "spec": "Ghost buttons, the current page as outline.",
    "use": [
      "Tables and lists with many pages",
      "Show where you are (current page outlined)"
    ],
    "do": [
      "Show the current page clearly (outlined)",
      "Keep Previous and Next at the ends",
      "Use the ellipsis when there are more than 7 pages"
    ],
    "dont": [
      "Feeds people scroll through: load more instead",
      "More than 7 page links: use the ellipsis"
    ],
    "a11y": [
      "Wrapped in nav with aria-label=\"pagination\"",
      "Current page has aria-current=\"page\""
    ],
    "props": [
      [
        "type",
        "page · previous · next · ellipsis",
        "PaginationLink, Previous, Next, Ellipsis."
      ],
      [
        "active",
        "false · true",
        "isActive in code."
      ],
      [
        "number",
        "text",
        "The page number."
      ]
    ],
    "code": "<Pagination>\n  <PaginationContent>\n    <PaginationItem><PaginationPrevious href=\"#\" /></PaginationItem>\n    <PaginationItem><PaginationLink href=\"#\" isActive>2</PaginationLink></PaginationItem>\n    <PaginationItem><PaginationNext href=\"#\" /></PaginationItem>\n  </PaginationContent>\n</Pagination>"
  },
// </pagination>
// <table>
  {
    "name": "Table",
    "group": "Data display",
    "figma": "Table",
    "file": "src/components/ui/table.tsx",
    "what": "Rows and columns of data, like invoices or users.",
    "spec": "Muted header text, border between rows, accent on hover.",
    "use": [
      "Comparing many items with the same fields",
      "Numbers right-aligned, IDs in the Data style",
      "Status as Badges in your designs"
    ],
    "do": [
      "Right-align numbers and use tabular figures",
      "Show IDs and codes in the Data text style",
      "Use Badges for status and a ghost menu button for row actions"
    ],
    "dont": [
      "Layouts: tables are for data only",
      "More than 7 or 8 columns on small screens"
    ],
    "a11y": [
      "Use real table markup so screen readers read headers",
      "Give the table a caption"
    ],
    "props": [
      [
        "type",
        "header · row",
        "TableHeader/TableHead or TableBody/TableCell."
      ],
      [
        "state",
        "default · hover · selected",
        "selected = data-state=\"selected\"."
      ],
      [
        "col1 … col4",
        "text",
        "Cell text for the row."
      ]
    ],
    "code": "<Table>\n  <TableCaption>Invoices from the last 30 days.</TableCaption>\n  <TableHeader><TableRow><TableHead>Invoice</TableHead>…</TableRow></TableHeader>\n  <TableBody><TableRow><TableCell>INV-2041</TableCell>…</TableRow></TableBody>\n</Table>"
  },
// </table>
// <empty>
  {
    "name": "Empty",
    "group": "Data display",
    "figma": "Empty",
    "file": "src/components/ui/empty.tsx",
    "what": "What people see when a list or page has nothing in it yet. Says why, and what to do next.",
    "spec": "When there's nothing yet: icon, title, one line, one action.",
    "use": [
      "First-time screens",
      "Search with no results",
      "Cleared lists"
    ],
    "do": [
      "Say what will appear here and why it's empty",
      "Give one clear next step, like \"Create project\"",
      "Use a simple icon that matches the content"
    ],
    "dont": [
      "Blank areas with no message",
      "Jokes when something failed: say what happened"
    ],
    "a11y": [
      "The title is a heading",
      "One main action"
    ],
    "props": [
      [
        "outline",
        "false · true",
        "Dashed border, for empty areas inside a page."
      ],
      [
        "title · description",
        "text",
        "EmptyTitle, EmptyDescription."
      ],
      [
        "showActions",
        "on/off",
        "Buttons for the next step."
      ]
    ],
    "code": "<Empty>\n  <EmptyHeader>\n    <EmptyMedia variant=\"icon\"><Search /></EmptyMedia>\n    <EmptyTitle>No invoices yet</EmptyTitle>\n    <EmptyDescription>…</EmptyDescription>\n  </EmptyHeader>\n  <EmptyContent><Button>Create invoice</Button></EmptyContent>\n</Empty>"
  },
// </empty>
// <item>
  {
    "name": "Item",
    "group": "Data display",
    "figma": "Item",
    "file": "src/components/ui/item.tsx",
    "what": "One row of content: a picture or icon, a title, a line of detail and actions.",
    "spec": "A flexible list row: media, title, description, actions.",
    "use": [
      "Lists of cards, files, people, integrations",
      "outline for separate items, muted for highlighted ones"
    ],
    "do": [
      "Use for lists of people, files, invoices or integrations",
      "Keep the title to one line and the description to one or two",
      "Put one clear action on the right"
    ],
    "dont": [
      "Data with many fields: use Table"
    ],
    "a11y": [
      "If the whole row is clickable, make it one link (asChild)"
    ],
    "props": [
      [
        "variant",
        "default · outline · muted",
        "Same as shadcn."
      ],
      [
        "size",
        "default · sm",
        "sm is tighter."
      ],
      [
        "title · description",
        "text",
        "ItemTitle, ItemDescription."
      ],
      [
        "showMedia · showActions",
        "on/off",
        "Hide the parts you do not need."
      ]
    ],
    "code": "<Item variant=\"outline\">\n  <ItemMedia variant=\"icon\"><CreditCard /></ItemMedia>\n  <ItemContent>\n    <ItemTitle>Visa ending 4242</ItemTitle>\n    <ItemDescription>Expires 08/28</ItemDescription>\n  </ItemContent>\n  <ItemActions><Button size=\"sm\" variant=\"outline\">Edit</Button></ItemActions>\n</Item>"
  },
// </item>
// <popover>
  {
    "name": "Popover",
    "group": "Overlays",
    "figma": "Popover",
    "file": "src/components/ui/popover.tsx",
    "what": "A small floating panel that opens from a button, for quick tasks without leaving the page.",
    "spec": "A small floating panel you click to open.",
    "use": [
      "Share settings, filters, small forms",
      "Content people interact with (unlike a Tooltip)"
    ],
    "do": [
      "Use for small tasks: a filter, a budget, share settings",
      "Open it next to the button that triggered it",
      "Keep it to a few fields"
    ],
    "dont": [
      "Big forms: use a Sheet or Dialog",
      "Lists of actions: use a Dropdown menu"
    ],
    "a11y": [
      "Focus moves in, Esc closes",
      "The trigger says what opens"
    ],
    "props": [
      [
        "title · description",
        "text",
        "Optional header."
      ],
      [
        "content",
        "swap",
        "Your own content."
      ]
    ],
    "code": "<Popover>\n  <PopoverTrigger asChild><Button variant=\"outline\">Share</Button></PopoverTrigger>\n  <PopoverContent>…</PopoverContent>\n</Popover>"
  },
// </popover>
// <hover-card>
  {
    "name": "Hover card",
    "group": "Overlays",
    "figma": "Hover card",
    "file": "src/components/ui/hover-card.tsx",
    "what": "A preview card that appears when you hover a link, like a profile.",
    "spec": "A preview that appears when you hover a link.",
    "use": [
      "Previewing people, companies or links",
      "Extra detail that is nice to have"
    ],
    "do": [
      "Use for nice-to-have previews of people or links",
      "Keep the link useful on its own"
    ],
    "dont": [
      "Anything people must see: phones cannot hover",
      "Buttons inside it"
    ],
    "a11y": [
      "The link must work on its own; the card is a bonus"
    ],
    "props": [
      [
        "name · bio · meta",
        "text",
        "The three lines."
      ]
    ],
    "code": "<HoverCard>\n  <HoverCardTrigger asChild><a href=\"/parul\">@parul</a></HoverCardTrigger>\n  <HoverCardContent>…</HoverCardContent>\n</HoverCard>"
  },
// </hover-card>
// <sheet>
  {
    "name": "Sheet",
    "group": "Overlays",
    "figma": "Sheet",
    "file": "src/components/ui/sheet.tsx",
    "what": "A panel that slides in from the side for editing or details, while the page stays behind.",
    "spec": "A panel that slides in from the side, over the overlay.",
    "use": [
      "Editing one record from a list",
      "Filters and settings",
      "right for details, left for navigation on phones"
    ],
    "do": [
      "Use for editing one record while the list stays in view",
      "Put Save in the footer, always visible",
      "Slide from the right for details, from the left for navigation"
    ],
    "dont": [
      "Short confirmations: use Alert dialog",
      "Sheets on top of sheets"
    ],
    "a11y": [
      "Focus moves in, Esc closes, focus returns to the trigger"
    ],
    "props": [
      [
        "side",
        "right · left · bottom",
        "Same as SheetContent side."
      ],
      [
        "title · description",
        "text",
        "SheetTitle, SheetDescription."
      ]
    ],
    "code": "<Sheet>\n  <SheetTrigger asChild><Button variant=\"outline\">Edit</Button></SheetTrigger>\n  <SheetContent side=\"right\">\n    <SheetHeader><SheetTitle>Edit client</SheetTitle></SheetHeader>\n  </SheetContent>\n</Sheet>"
  },
// </sheet>
// <drawer>
  {
    "name": "Drawer",
    "group": "Overlays",
    "figma": "Drawer",
    "file": "src/components/ui/drawer.tsx",
    "what": "A panel that slides up from the bottom, made for phones. Drag the handle to close.",
    "spec": "A panel from the bottom with a grab handle. Best on phones.",
    "use": [
      "Mobile versions of Dialogs and Sheets",
      "Quick actions on phones"
    ],
    "do": [
      "Use on phones instead of a Dialog or Sheet",
      "Keep the main button within thumb reach at the bottom",
      "Include a visible Cancel or Close button"
    ],
    "dont": [
      "Desktop-only screens: use Dialog"
    ],
    "a11y": [
      "Can also close with a button, not only dragging"
    ],
    "props": [
      [
        "title · description",
        "text",
        "DrawerTitle, DrawerDescription."
      ]
    ],
    "code": "<Drawer>\n  <DrawerTrigger asChild><Button>Move money</Button></DrawerTrigger>\n  <DrawerContent>…</DrawerContent>\n</Drawer>"
  },
// </drawer>
// <alert-dialog>
  {
    "name": "Alert dialog",
    "group": "Overlays",
    "figma": "Alert dialog",
    "file": "src/components/ui/alert-dialog.tsx",
    "what": "A Dialog that must be answered before going on. Only the two buttons close it.",
    "spec": "Asks before something that can't be undone. No × button: you must choose.",
    "use": [
      "Deleting, sending or paying: things that cannot be undone",
      "action=destructive when it removes something"
    ],
    "do": [
      "Use only for actions that can't be undone",
      "Say exactly what will be lost in the description",
      "Use a destructive button named after the action: \"Delete workspace\""
    ],
    "dont": [
      "Everyday saves",
      "Vague buttons: say the action (\"Delete workspace\")"
    ],
    "a11y": [
      "Focus starts on Cancel for risky actions",
      "role=\"alertdialog\""
    ],
    "props": [
      [
        "action",
        "default · destructive",
        "The look of the main button."
      ],
      [
        "title · description",
        "text",
        "Say what will happen."
      ]
    ],
    "code": "<AlertDialog>\n  <AlertDialogContent>\n    <AlertDialogHeader><AlertDialogTitle>Delete this workspace?</AlertDialogTitle></AlertDialogHeader>\n    <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Delete</AlertDialogAction></AlertDialogFooter>\n  </AlertDialogContent>\n</AlertDialog>"
  },
// </alert-dialog>
// <toast>
  {
    "name": "Toast",
    "group": "Feedback",
    "figma": "Toast",
    "file": "src/components/ui/sonner.tsx",
    "what": "A short message in the corner that confirms something happened, then disappears.",
    "spec": "A short message in the corner that disappears on its own.",
    "use": [
      "Confirming an action (sent, saved, copied)",
      "An Undo button for things that can be reversed",
      "loading while something finishes in the background"
    ],
    "do": [
      "Confirm actions in a few words: \"Invoice sent\"",
      "Add Undo for actions that can be reversed",
      "Use one toast at a time for one action"
    ],
    "dont": [
      "Errors people must fix: use an Alert in the page",
      "Long text or several buttons"
    ],
    "a11y": [
      "Announced by screen readers (aria-live)",
      "Stays long enough to read; pauses on hover"
    ],
    "props": [
      [
        "type",
        "default · success · error · warning · info · loading",
        "Sonner functions."
      ],
      [
        "title · description",
        "text",
        ""
      ],
      [
        "showAction",
        "on/off",
        "One small button."
      ]
    ],
    "code": "toast.success(\"Invoice sent\", {\n  description: \"Northwind Ltd will get it in a minute.\",\n  action: { label: \"Undo\", onClick: undo },\n})"
  },
// </toast>
// <dropdown-menu>
  {
    "name": "Dropdown menu",
    "group": "Overlays",
    "figma": "Dropdown menu",
    "file": "src/components/ui/dropdown-menu.tsx",
    "what": "A list of actions that opens from a button: account menus, row actions, \"more\" menus.",
    "spec": "Popover surface, shadow-md, rows with icons and shortcuts. The same look is shared by Context menu and Menubar.",
    "use": [
      "3 to 10 related actions",
      "Row actions in tables (behind a ghost icon button)",
      "destructive items at the bottom, after a separator"
    ],
    "do": [
      "Group related actions with separators",
      "Put destructive items last, after a separator",
      "Show shortcuts on the right with Kbd style"
    ],
    "dont": [
      "Picking a value for a form: use Select",
      "Hiding the main action in a menu",
      "Menus inside menus where avoidable"
    ],
    "a11y": [
      "Arrow keys move, Enter picks, Esc closes",
      "Icons are extra: the words must make sense alone"
    ],
    "props": [
      [
        "variant",
        "default · destructive",
        "Same as DropdownMenuItem."
      ],
      [
        "label · shortcut",
        "text",
        "Shortcut is optional (showShortcut)."
      ],
      [
        "showIcon",
        "on/off",
        "Swap the icon layer for another."
      ],
      [
        "state",
        "default · highlighted · disabled",
        "Figma only."
      ]
    ],
    "code": "<DropdownMenu>\n  <DropdownMenuTrigger asChild><Button variant=\"outline\">Account</Button></DropdownMenuTrigger>\n  <DropdownMenuContent>\n    <DropdownMenuLabel>My account</DropdownMenuLabel>\n    <DropdownMenuSeparator />\n    <DropdownMenuItem>Profile</DropdownMenuItem>\n  </DropdownMenuContent>\n</DropdownMenu>"
  },
// </dropdown-menu>
// <command>
  {
    "name": "Command",
    "group": "Overlays",
    "figma": "Command",
    "file": "src/components/ui/command.tsx",
    "what": "A search box with a list of actions or pages under it. The ⌘K menu.",
    "spec": "A searchable list of actions, like a command palette.",
    "use": [
      "Quick jump to pages and actions",
      "Searchable lists inside Popovers (Combobox)"
    ],
    "do": [
      "Group results under headings: Suggestions, Settings",
      "Show shortcuts next to items",
      "Open it with ⌘K and show that shortcut somewhere"
    ],
    "dont": [
      "Short lists that fit on screen"
    ],
    "a11y": [
      "Arrow keys move, Enter runs",
      "Show the ⌘K shortcut with Kbd"
    ],
    "props": [
      [
        "Item: state",
        "default · highlighted · disabled",
        "highlighted = keyboard is on it."
      ],
      [
        "Item: selected",
        "false · true",
        "Tick on the right."
      ],
      [
        "Item: label · showIcon",
        "text · on/off",
        ""
      ]
    ],
    "code": "<CommandDialog>\n  <CommandInput placeholder=\"Type a command or search…\" />\n  <CommandList>\n    <CommandGroup heading=\"Suggestions\"><CommandItem>New invoice</CommandItem></CommandGroup>\n  </CommandList>\n</CommandDialog>"
  },
// </command>
// <combobox>
  {
    "name": "Combobox",
    "group": "Forms",
    "figma": "Combobox",
    "file": "src/components/ui/combobox.tsx",
    "what": "A Select you can type into to filter a long list.",
    "spec": "A select you can type into: Popover with a Command list inside.",
    "use": [
      "Long lists: clients, countries, currencies"
    ],
    "do": [
      "Use for long lists people search by name: clients, countries",
      "Write a clear search placeholder: \"Search clients…\"",
      "Show a friendly empty message when nothing matches"
    ],
    "dont": [
      "Fewer than 10 options: use Select"
    ],
    "a11y": [
      "role=\"combobox\" on the trigger",
      "Typing filters, arrows move, Enter picks"
    ],
    "props": [
      [
        "filled",
        "false · true",
        "Placeholder or chosen value."
      ]
    ],
    "code": "<Popover>\n  <PopoverTrigger asChild><Button variant=\"outline\" role=\"combobox\">Select client…<ChevronsUpDown /></Button></PopoverTrigger>\n  <PopoverContent><Command>…</Command></PopoverContent>\n</Popover>"
  },
// </combobox>
// <context-menu>
  {
    "name": "Context menu",
    "group": "Overlays",
    "figma": "Context menu",
    "file": "src/components/ui/context-menu.tsx",
    "what": "The menu that opens with a right-click (or long-press) on something.",
    "spec": "Right-click the box to open it.",
    "use": [
      "Shortcuts for power users on rows, files and canvas items"
    ],
    "do": [
      "Offer shortcuts to actions that are also visible elsewhere",
      "Keep the same order as the matching Dropdown menu"
    ],
    "dont": [
      "The only way to reach an action: also put it in a visible menu"
    ],
    "a11y": [
      "Also opens with Shift+F10 / the menu key"
    ],
    "props": [
      [
        "items",
        "same as Dropdown menu",
        "Reuses Dropdown menu items."
      ]
    ],
    "code": "<ContextMenu>\n  <ContextMenuTrigger>Right-click here</ContextMenuTrigger>\n  <ContextMenuContent><ContextMenuItem>Profile</ContextMenuItem></ContextMenuContent>\n</ContextMenu>"
  },
// </context-menu>
// <menubar>
  {
    "name": "Menubar",
    "group": "Navigation",
    "figma": "Menubar",
    "file": "src/components/ui/menubar.tsx",
    "what": "A row of menus along the top, like File and Edit in a desktop app.",
    "spec": "A desktop-app style menu bar.",
    "use": [
      "Editors and tools with many commands"
    ],
    "do": [
      "Use the familiar order: File, Edit, View",
      "Show shortcuts next to items"
    ],
    "dont": [
      "Websites and simple apps: use navigation or buttons"
    ],
    "a11y": [
      "Arrow keys move across menus and down items"
    ],
    "props": [
      [
        "open",
        "false · true",
        "Trigger state."
      ],
      [
        "label",
        "text",
        "Menu name."
      ]
    ],
    "code": "<Menubar>\n  <MenubarMenu>\n    <MenubarTrigger>File</MenubarTrigger>\n    <MenubarContent><MenubarItem>New invoice</MenubarItem></MenubarContent>\n  </MenubarMenu>\n</Menubar>"
  },
// </menubar>
// <navigation-menu>
  {
    "name": "Navigation menu",
    "group": "Navigation",
    "figma": "Navigation menu",
    "file": "src/components/ui/navigation-menu.tsx",
    "what": "The main links of a website, with panels that open under some of them.",
    "spec": "Website-style top navigation with panels.",
    "use": [
      "Marketing sites and docs",
      "Grouping many pages under a few headings"
    ],
    "do": [
      "Use for websites and docs with a few main sections",
      "Give each link in a panel a one-line description"
    ],
    "dont": [
      "Inside an app: use Sidebar or Tabs"
    ],
    "a11y": [
      "Wrapped in nav; panels open with keyboard too"
    ],
    "props": [
      [
        "type",
        "trigger · link",
        "Trigger opens a panel; link goes to a page."
      ],
      [
        "state",
        "default · open / active",
        ""
      ],
      [
        "label",
        "text",
        ""
      ]
    ],
    "code": "<NavigationMenu>\n  <NavigationMenuList>\n    <NavigationMenuItem>\n      <NavigationMenuTrigger>Products</NavigationMenuTrigger>\n      <NavigationMenuContent>…</NavigationMenuContent>\n    </NavigationMenuItem>\n  </NavigationMenuList>\n</NavigationMenu>"
  },
// </navigation-menu>
// <sidebar>
  {
    "name": "Sidebar",
    "group": "Navigation",
    "figma": "Sidebar",
    "file": "src/components/ui/sidebar.tsx",
    "what": "The app’s main navigation down the left side, with the workspace at the top and the user at the bottom.",
    "spec": "App navigation using the sidebar colour jobs. The button at the top collapses it to icons (also ⌘B).",
    "use": [
      "Apps with 4 or more main sections",
      "Group items under small labels"
    ],
    "do": [
      "Put the workspace at the top and the person at the bottom",
      "Group items under small labels",
      "Show the current page with the active style"
    ],
    "dont": [
      "More than 2 levels deep",
      "Marketing websites"
    ],
    "a11y": [
      "Current page has aria-current=\"page\"",
      "Collapsed sidebar shows tooltips with the names"
    ],
    "props": [
      [
        "Item: active",
        "false · true",
        "The page you are on."
      ],
      [
        "Item: state",
        "default · hover",
        "Figma only."
      ],
      [
        "Item: label",
        "text",
        "Swap the icon layer."
      ]
    ],
    "code": "<SidebarProvider>\n  <Sidebar>\n    <SidebarHeader>…</SidebarHeader>\n    <SidebarContent><SidebarGroup>…</SidebarGroup></SidebarContent>\n    <SidebarFooter>…</SidebarFooter>\n  </Sidebar>\n</SidebarProvider>"
  },
// </sidebar>
// <calendar>
  {
    "name": "Calendar",
    "group": "Forms",
    "figma": "Calendar",
    "file": "src/components/ui/calendar.tsx",
    "what": "A month of days for picking a date or a range of dates.",
    "spec": "Pick a day. Today on accent, the chosen day in primary.",
    "use": [
      "Inside a Date picker popover",
      "Booking and scheduling screens (range)"
    ],
    "do": [
      "Use range mode for bookings and reports (start and end)",
      "Grey out days that can't be picked",
      "Show it inside a Date picker in forms"
    ],
    "dont": [
      "Birthdays or dates far away: let people type the date"
    ],
    "a11y": [
      "Arrow keys move between days",
      "Today and selected differ by fill, not colour of text alone"
    ],
    "props": [
      [
        "Day: type",
        "default · today · selected · range-middle · outside · disabled",
        "Set by the calendar in code."
      ],
      [
        "Day: day",
        "text",
        "The number."
      ]
    ],
    "code": "<Calendar mode=\"single\" selected={date} onSelect={setDate} />"
  },
// </calendar>
// <date-picker>
  {
    "name": "Date picker",
    "group": "Forms",
    "figma": "Date picker",
    "file": "src/components/ui/date-picker.tsx",
    "what": "An outline button showing a date that opens a Calendar.",
    "spec": "A button that opens the Calendar in a Popover.",
    "use": [
      "Forms with a date field (due date, start date)"
    ],
    "do": [
      "Show the chosen date in words on the button: \"17 Dec 2026\"",
      "Open the calendar on the month people most likely need",
      "Use with a Field label like any other input"
    ],
    "dont": [
      "Dates people know by heart: allow typing too"
    ],
    "a11y": [
      "The button text says the chosen date in words"
    ],
    "props": [
      [
        "filled",
        "false · true",
        "Placeholder or chosen date."
      ]
    ],
    "code": "<Popover>\n  <PopoverTrigger asChild><Button variant=\"outline\"><CalendarIcon /> {date ? format(date, \"PPP\") : \"Pick a date\"}</Button></PopoverTrigger>\n  <PopoverContent><Calendar mode=\"single\" … /></PopoverContent>\n</Popover>"
  },
// </date-picker>
// <input-otp>
  {
    "name": "Input OTP",
    "group": "Forms",
    "figma": "Input OTP",
    "file": "src/components/ui/input-otp.tsx",
    "what": "One box per digit for one-time codes sent by text or email.",
    "spec": "One box per digit, for verification codes.",
    "use": [
      "Sign-in and payment confirmation codes"
    ],
    "do": [
      "Match the number of boxes to the code length",
      "Let people paste the whole code at once",
      "Say where the code was sent: \"We sent a code to ••• 4102\""
    ],
    "dont": [
      "Passwords or long numbers"
    ],
    "a11y": [
      "Paste fills all boxes",
      "autocomplete=\"one-time-code\""
    ],
    "props": [
      [
        "filled",
        "false · true",
        ""
      ],
      [
        "active",
        "false · true",
        "The box being typed in."
      ],
      [
        "digit",
        "text",
        ""
      ]
    ],
    "code": "<InputOTP maxLength={6}>\n  <InputOTPGroup><InputOTPSlot index={0} />…</InputOTPGroup>\n  <InputOTPSeparator />\n  <InputOTPGroup>…</InputOTPGroup>\n</InputOTP>"
  },
// </input-otp>
// <input-group>
  {
    "name": "Input group",
    "group": "Forms",
    "figma": "Input group",
    "file": "src/components/ui/input-group.tsx",
    "what": "An Input with extra pieces inside its border: a prefix, an icon or a small button.",
    "spec": "An input with icons, text or buttons inside its border.",
    "use": [
      "Currency ($), URLs (https://), copy buttons, search with a shortcut"
    ],
    "do": [
      "Use prefixes and suffixes for units: $, %, https://",
      "Keep the add-ons short: an icon, a symbol or one word",
      "Still give the input a label above it"
    ],
    "dont": [
      "Long labels inside the box: use Field"
    ],
    "a11y": [
      "Prefix text is not the label: still use a Label"
    ],
    "props": [
      [
        "start · value",
        "text",
        ""
      ],
      [
        "showStart · showEnd",
        "on/off",
        ""
      ]
    ],
    "code": "<InputGroup>\n  <InputGroupAddon>https://</InputGroupAddon>\n  <InputGroupInput placeholder=\"example.com\" />\n  <InputGroupAddon align=\"inline-end\"><InputGroupButton>Copy</InputGroupButton></InputGroupAddon>\n</InputGroup>"
  },
// </input-group>
// <button-group>
  {
    "name": "Button group",
    "group": "Actions",
    "figma": "Button group",
    "file": "src/components/ui/button-group.tsx",
    "what": "Several outline buttons joined into one bar.",
    "spec": "Buttons joined together, sharing borders.",
    "use": [
      "Related actions or a small set of views (Day / Week / Month)"
    ],
    "do": [
      "Group 2 to 4 closely related actions that act on the same thing",
      "Keep every button in the group the same variant and size",
      "Give the group a label for screen readers (aria-label)"
    ],
    "dont": [
      "Unrelated actions",
      "Picking one that stays pressed: use Toggle group"
    ],
    "a11y": [
      "Grouped with role=\"group\" and a label"
    ],
    "props": [
      [
        "labels",
        "Button label on each",
        "Change on each button."
      ]
    ],
    "code": "<ButtonGroup>\n  <Button variant=\"outline\">Day</Button>\n  <Button variant=\"outline\">Week</Button>\n</ButtonGroup>"
  },
// </button-group>
// <carousel>
  {
    "name": "Carousel",
    "group": "Data display",
    "figma": "Carousel",
    "file": "src/components/ui/carousel.tsx",
    "what": "A row of slides you move through with arrows or a swipe.",
    "spec": "Slides you swipe or step through with arrows.",
    "use": [
      "Onboarding tips, image galleries, featured items"
    ],
    "do": [
      "Use for a few nice-to-see items, like tips or images",
      "Show part of the next slide so people know there's more",
      "Keep it to 3 to 7 slides"
    ],
    "dont": [
      "Important content: many people never see slide 2",
      "Auto-playing slides"
    ],
    "a11y": [
      "Arrow buttons need names (Previous slide, Next slide)",
      "Works with arrow keys"
    ],
    "props": [
      [
        "Slide: label",
        "text",
        "Placeholder number; replace with your content."
      ]
    ],
    "code": "<Carousel>\n  <CarouselContent>\n    <CarouselItem>…</CarouselItem>\n  </CarouselContent>\n  <CarouselPrevious />\n  <CarouselNext />\n</Carousel>"
  },
// </carousel>
// <chart>
  {
    "name": "Chart",
    "group": "Data display",
    "figma": "Chart",
    "file": "src/components/ui/chart.tsx",
    "what": "Bars, lines and areas for numbers over time, in our six chart colours.",
    "spec": "Charts use the chart-1, chart-2… (as many as you chose) colour jobs, so they switch with the theme.",
    "use": [
      "chart-1 for the main series, then 2, 3… in order",
      "Legend and tooltip for every chart with 2+ series"
    ],
    "do": [
      "Use chart-1 for the main series, then chart-2, chart-3 in order",
      "Give every chart a title that says what it shows",
      "Add a legend when there are 2 or more series"
    ],
    "dont": [
      "More than 6 series",
      "Colour as the only way to tell series apart: add labels"
    ],
    "a11y": [
      "Give the chart a text summary",
      "Chart colours were checked for contrast in step 2"
    ],
    "props": [
      [
        "title · description",
        "text",
        "Card header."
      ],
      [
        "Legend item: label",
        "text",
        "Change the square colour on the layer."
      ]
    ],
    "code": "<ChartContainer config={chartConfig}>\n  <BarChart data={data}>\n    <Bar dataKey=\"paid\" fill=\"var(--chart-1)\" radius={4} />\n    <ChartTooltip content={<ChartTooltipContent />} />\n  </BarChart>\n</ChartContainer>"
  },
// </chart>
// <resizable>
  {
    "name": "Resizable",
    "group": "Layout",
    "figma": null,
    "file": "src/components/ui/resizable.tsx",
    "what": "Panels side by side (or stacked) that people resize by dragging the handle between them.",
    "spec": "Panels you resize by dragging the handle. Behaviour only, so it has no Figma component.",
    "use": [
      "Mail and messaging layouts",
      "Editors with a preview"
    ],
    "do": [
      "Use for split views people adjust: inbox and message, code and preview",
      "Set sensible minimum sizes so panels can't disappear",
      "Show the grab handle so people know it moves"
    ],
    "dont": [
      "Phones: there isn't room, stack the panels instead",
      "Resizing just for decoration"
    ],
    "a11y": [
      "The handle works with arrow keys",
      "Never remove the focus ring on the handle"
    ],
    "props": [
      [
        "direction",
        "horizontal · vertical",
        "Side by side or stacked."
      ],
      [
        "defaultSize",
        "% of the space",
        "Where each panel starts."
      ],
      [
        "withHandle",
        "on/off",
        "Shows the grab handle."
      ]
    ],
    "code": "<ResizablePanelGroup direction=\"horizontal\">\n  <ResizablePanel defaultSize={40}>Inbox</ResizablePanel>\n  <ResizableHandle withHandle />\n  <ResizablePanel>Message</ResizablePanel>\n</ResizablePanelGroup>"
  },
// </resizable>
// <scroll-area>
  {
    "name": "Scroll area",
    "group": "Layout",
    "figma": null,
    "file": "src/components/ui/scroll-area.tsx",
    "what": "A box that scrolls on its own, with a slim scrollbar in the system's colours.",
    "spec": "A scrolling box with a slim, themed scrollbar. Behaviour only.",
    "use": [
      "Long lists inside a small box",
      "Menus and side panels"
    ],
    "do": [
      "Use for small boxes with long content, like tag lists",
      "Give it a fixed height so the page doesn't jump"
    ],
    "dont": [
      "The whole page: let the browser scroll it",
      "Boxes inside boxes that both scroll"
    ],
    "a11y": [
      "Works with the mouse wheel, touch and keyboard",
      "Make sure scrollable content can be focused"
    ],
    "props": [
      [
        "className",
        "height and width",
        "Give it a fixed height."
      ]
    ],
    "code": "<ScrollArea className=\"h-[200px]\">\n  {tags.map((t) => <div key={t}>{t}</div>)}\n</ScrollArea>"
  },
// </scroll-area>
// <aspect-ratio>
  {
    "name": "Aspect ratio",
    "group": "Layout",
    "figma": null,
    "file": "src/components/ui/aspect-ratio.tsx",
    "what": "Keeps a box at a fixed shape, like 16:9, whatever its width.",
    "spec": "Keeps a box at a fixed shape (here 16:9). Behaviour only.",
    "use": [
      "Images, videos and maps",
      "Thumbnails in a grid that must line up"
    ],
    "do": [
      "Use for images, videos and maps that must keep their shape",
      "Pick common shapes: 16:9 for video, 1:1 for avatars, 4:3 for photos"
    ],
    "dont": [
      "Text content: it may get cut off",
      "Odd shapes nobody recognises"
    ],
    "a11y": [
      "Images inside still need alt text"
    ],
    "props": [
      [
        "ratio",
        "a number, e.g. 16 / 9",
        "Width divided by height."
      ]
    ],
    "code": "<AspectRatio ratio={16 / 9}>\n  <img src=\"…\" alt=\"Office\" />\n</AspectRatio>"
  },
// </aspect-ratio>
];
