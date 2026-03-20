import { STARTER_FONT_FAMILIES, STARTER_THEME_TOKENS, STARTER_BRAND_ASSETS, STARTER_PALETTE } from "./starter-brand-data"
import type { TokenExportBlock } from "@/lib/tenant/types"

export type { TokenExportBlock }

const mainAccent = STARTER_THEME_TOKENS.main.tokens["--bb-accent"]
const mainAccentRgb = STARTER_PALETTE.accent.rgb
const secAccent = STARTER_THEME_TOKENS.secondary.tokens["--bb-accent"]

export const tokenExportBlocks: TokenExportBlock[] = [
  {
    id: "main",
    title: STARTER_THEME_TOKENS.main.title,
    edition: STARTER_THEME_TOKENS.main.edition,
    description: STARTER_THEME_TOKENS.main.summary,
    accentHex: mainAccent,
    surfaceHex: STARTER_THEME_TOKENS.main.tokens["--bb-surface"],
    textHex: STARTER_THEME_TOKENS.main.tokens["--bb-cream"],
    borderPreview: STARTER_THEME_TOKENS.main.tokens["--bb-border"],
    css: `/* ${STARTER_BRAND_ASSETS.editorialSystemName} — ${STARTER_THEME_TOKENS.main.title} */
/* Paste into index.css of your Tailwind + shadcn/ui project */

@layer base {
  :root {
    /* Palette */
    --background: ${STARTER_THEME_TOKENS.main.tokens["--bb-dark"]};
    --foreground: ${STARTER_THEME_TOKENS.main.tokens["--bb-cream"]};
    --primary: ${mainAccent};
    --primary-foreground: ${STARTER_THEME_TOKENS.main.tokens["--bb-dark"]};
    --card: ${STARTER_THEME_TOKENS.main.tokens["--bb-surface"]};
    --card-foreground: ${STARTER_THEME_TOKENS.main.tokens["--bb-cream"]};
    --popover: ${STARTER_THEME_TOKENS.main.tokens["--bb-surface"]};
    --popover-foreground: ${STARTER_THEME_TOKENS.main.tokens["--bb-cream"]};
    --secondary: ${STARTER_THEME_TOKENS.main.tokens["--bb-surface-alt"]};
    --secondary-foreground: ${STARTER_THEME_TOKENS.main.tokens["--bb-cream"]};
    --muted: ${STARTER_THEME_TOKENS.main.tokens["--bb-surface-panel"]};
    --muted-foreground: ${STARTER_THEME_TOKENS.main.tokens["--bb-dim"]};
    --accent: rgba(${mainAccentRgb}, 0.1);
    --accent-foreground: ${mainAccent};
    --destructive: ${STARTER_THEME_TOKENS.main.tokens["--bb-error"]};
    --destructive-foreground: #FFFFFF;
    --border: ${STARTER_THEME_TOKENS.main.tokens["--bb-border"]};
    --input: ${STARTER_THEME_TOKENS.main.tokens["--bb-border-input"]};
    --ring: rgba(${mainAccentRgb}, 0.4);
    --radius: 0.5rem;

    /* Extended Palette */
    --surface: ${STARTER_THEME_TOKENS.main.tokens["--bb-surface"]};
    --surface-alt: ${STARTER_THEME_TOKENS.main.tokens["--bb-surface-alt"]};
    --dim: ${STARTER_THEME_TOKENS.main.tokens["--bb-dim"]};
    --blue: ${STARTER_THEME_TOKENS.main.tokens["--bb-blue"]};
    --flare: ${STARTER_THEME_TOKENS.main.tokens["--bb-flare"]};
    --error: ${STARTER_THEME_TOKENS.main.tokens["--bb-error"]};
    --warning: #F59E0B;

    /* Font Stack */
    --font-sans: "${STARTER_FONT_FAMILIES.sans}", system-ui, sans-serif;
    --font-mono: "${STARTER_FONT_FAMILIES.mono}", "SFMono-Regular", ui-monospace, monospace;

    /* Motion */
    --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
    --ease-smooth: cubic-bezier(0.25, 0.1, 0.25, 1);
    --ease-decel: cubic-bezier(0, 0, 0.2, 1);
  }
}`,
  },
  {
    id: "secondary",
    title: STARTER_THEME_TOKENS.secondary.title,
    edition: STARTER_THEME_TOKENS.secondary.edition,
    description: STARTER_THEME_TOKENS.secondary.summary,
    accentHex: secAccent,
    surfaceHex: STARTER_THEME_TOKENS.secondary.tokens["--bb-surface"],
    textHex: STARTER_THEME_TOKENS.secondary.tokens["--bb-cream"],
    borderPreview: STARTER_THEME_TOKENS.secondary.tokens["--bb-border"],
    css: `/* ${STARTER_BRAND_ASSETS.editorialSystemName} — ${STARTER_THEME_TOKENS.secondary.title} */
/* Paste into index.css of your Tailwind + shadcn/ui project */

@layer base {
  :root {
    /* Palette */
    --background: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-dark"]};
    --foreground: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-cream"]};
    --primary: ${secAccent};
    --primary-foreground: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-dark"]};
    --card: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-surface"]};
    --card-foreground: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-cream"]};
    --popover: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-surface"]};
    --popover-foreground: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-cream"]};
    --secondary: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-surface-alt"]};
    --secondary-foreground: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-cream"]};
    --muted: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-surface-panel"]};
    --muted-foreground: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-dim"]};
    --accent: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-accent-10"]};
    --accent-foreground: ${secAccent};
    --destructive: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-error"]};
    --destructive-foreground: #FFFFFF;
    --border: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-border"]};
    --input: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-border-input"]};
    --ring: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-accent-40"]};
    --radius: 0.5rem;

    /* Extended Palette */
    --surface: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-surface"]};
    --surface-alt: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-surface-alt"]};
    --dim: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-dim"]};
    --blue: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-blue"]};
    --flare: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-flare"]};
    --error: ${STARTER_THEME_TOKENS.secondary.tokens["--bb-error"]};
    --warning: #F59E0B;

    /* Font Stack */
    --font-sans: "${STARTER_FONT_FAMILIES.sans}", system-ui, sans-serif;
    --font-mono: "${STARTER_FONT_FAMILIES.mono}", "SFMono-Regular", ui-monospace, monospace;

    /* Motion */
    --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
    --ease-smooth: cubic-bezier(0.25, 0.1, 0.25, 1);
    --ease-decel: cubic-bezier(0, 0, 0.2, 1);
  }
}`,
  },
]
