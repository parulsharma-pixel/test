# Clay Signal

A design system made with the **Parul Design System** Figma plugin.

| What | Where |
| --- | --- |
| All the decisions (colours, type, spacing, corners, shadows) | `tokens/tokens.json` |
| The same decisions as CSS variables and Tailwind classes | `src/styles/tokens.css` |
| 12 React components (shadcn-style) | `src/components/ui/` |
| Preview page | `src/App.tsx` (published to GitHub Pages) |

## How it stays in sync with Figma

Figma is the source. Change your foundations or components in Figma, open the plugin, and press **Send to GitHub** again.
Each send opens a pull request, so you can see the changes before they land.
Don't edit `tokens.css` by hand: the next send would overwrite it.

## Try it on your computer

```
npm install
npm run dev
```

## Use it in a product

```tsx
import { Button } from "@/index";

<Button variant="brand">Book a call</Button>
```
