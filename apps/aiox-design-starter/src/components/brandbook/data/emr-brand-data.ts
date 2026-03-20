export const STARTER_REFERENCE_YEAR_NUMBER = 2026
export const CURRENT_YEAR_NUMBER = STARTER_REFERENCE_YEAR_NUMBER
export const CURRENT_YEAR = String(CURRENT_YEAR_NUMBER)
export const STARTER_REFERENCE_TIMESTAMP = Date.UTC(2026, 2, 19, 12, 0, 0)
export const STARTER_REFERENCE_MONTH_LABEL = "March 2026"

export const STARTER_FONT_FAMILIES = {
  display: "Poppins",
  sans: "Poppins",
  mono: "IBM Plex Mono",
} as const

export const STARTER_FONT_STACKS = {
  display: `"${STARTER_FONT_FAMILIES.display}", system-ui, sans-serif`,
  sans: `"${STARTER_FONT_FAMILIES.sans}", system-ui, sans-serif`,
  mono: `"${STARTER_FONT_FAMILIES.mono}", "SFMono-Regular", ui-monospace, monospace`,
} as const

export const STARTER_TYPOGRAPHY = {
  display: {
    family: STARTER_FONT_FAMILIES.display,
    cssToken: "--font-bb-display",
    sampleName: `${STARTER_FONT_FAMILIES.display} Bold`,
    weights: "600-800",
    usage: "Hero, headlines, section titles",
    description:
      "Display family for bold headlines, section markers, and high-impact editorial moments across the EMR design system.",
  },
  sans: {
    family: STARTER_FONT_FAMILIES.sans,
    cssToken: "--font-bb-sans",
    sampleName: `${STARTER_FONT_FAMILIES.sans} Semibold`,
    weights: "400-800",
    usage: "Body, interface copy, navigation",
    description:
      "Primary sans for product UI and long-form content. Clean, professional, and optimized for medical education contexts.",
  },
  mono: {
    family: STARTER_FONT_FAMILIES.mono,
    cssToken: "--font-bb-mono",
    sampleName: `${STARTER_FONT_FAMILIES.mono} Medium`,
    weights: "400-600",
    usage: "Labels, specs, code, status",
    description:
      "Technical voice for metadata, token specs, data labels, and system-level indicators.",
  },
} as const

export const STARTER_FONT_PAIRINGS = [
  {
    primary: STARTER_TYPOGRAPHY.display.family,
    primaryKind: "display",
    secondary: `${STARTER_TYPOGRAPHY.sans.family} Regular`,
    secondaryKind: "sans",
    context: "Headlines + Body Copy",
    example: {
      headline: "RESIDENCIA MEDICA",
      body: "Eu Medico Residente organiza preparacao, conteudo e metodologia num sistema visual unico.",
    },
  },
  {
    primary: `${STARTER_TYPOGRAPHY.sans.family} Semibold`,
    primaryKind: "sans",
    secondary: STARTER_TYPOGRAPHY.mono.family,
    secondaryKind: "mono",
    context: "UI Labels + Code/Data",
    example: {
      headline: "Token Registry",
      body: "--bb-accent: #35bd78",
    },
  },
] as const

export const STARTER_TYPOGRAPHY_SUMMARY = [
  STARTER_TYPOGRAPHY.display.family,
  STARTER_TYPOGRAPHY.sans.family,
  STARTER_TYPOGRAPHY.mono.family,
].join(", ")

export const STARTER_TYPOGRAPHY_DNA = `${STARTER_TYPOGRAPHY.mono.family} para labels. ${STARTER_TYPOGRAPHY.display.family} para headlines. ${STARTER_TYPOGRAPHY.sans.family} para corpo e interface.`

export const STARTER_PALETTE = {
  accent: {
    name: "Clinical Green",
    token: "--bb-accent",
    hex: "#35bd78",
    rgb: "53, 189, 120",
    bg: "#35bd78",
    textColor: "#050505",
    usage: "Primary EMR accent. Signals, emphasis, active states, and brand identity markers.",
  },
  dark: {
    name: "Void Dark",
    token: "--bb-dark",
    hex: "#050505",
    rgb: "5, 5, 5",
    bg: "#050505",
    textColor: "#F4F4E8",
    usage: "Canvas background and deepest black.",
  },
  surface: {
    name: "Graphite Surface",
    token: "--bb-surface",
    hex: "#0F0F0F",
    rgb: "15, 15, 15",
    bg: "#0F0F0F",
    textColor: "#F4F4E8",
    usage: "Elevated panels, cards, modals.",
  },
  surfaceAlt: {
    name: "Dark Slate",
    token: "--bb-surface-alt",
    hex: "#1A1A1A",
    rgb: "26, 26, 26",
    bg: "#1A1A1A",
    textColor: "#F4F4E8",
    usage: "Secondary dark surface and hover layers.",
  },
  cream: {
    name: "Soft Cream",
    token: "--bb-cream",
    value: "#F4F4E8",
    bg: "#F4F4E8",
    textColor: "#050505",
    usage: "Primary text on dark surfaces.",
  },
  creamAlt: {
    name: "Fog Cream",
    token: "--bb-cream-alt",
    value: "#F4F4E8",
    bg: "#F4F4E8",
    textColor: "#050505",
    usage: "Secondary light surface and soft contrast zones.",
  },
  warmWhite: {
    name: "Warm White",
    token: "--bb-warm-white",
    value: "#FFFFED",
    bg: "#FFFFED",
    textColor: "#050505",
    usage: "Highlights, inverted marks, and clean contrast moments.",
  },
  dim: {
    name: "Dim Overlay",
    token: "--bb-dim",
    value: "rgba(244, 244, 232, 0.45)",
    bg: "rgba(244, 244, 232, 0.45)",
    textColor: "#050505",
    usage: "Muted text, metadata, and support copy.",
  },
  blue: {
    name: "Bright Blue",
    token: "--bb-blue",
    hex: "#0099FF",
    bg: "#0099FF",
    textColor: "#FFFFFF",
    usage: "Info, links, and secondary emphasis.",
  },
  flare: {
    name: "Clinical Teal",
    token: "--bb-flare",
    hex: "#35a7bd",
    bg: "#35a7bd",
    textColor: "#050505",
    usage: "Warm contrast, secondary accent, and complementary emphasis.",
  },
  error: {
    name: "Error Red",
    token: "--bb-error",
    hex: "#EF4444",
    bg: "#EF4444",
    textColor: "#FFFFFF",
    usage: "Destructive and critical states.",
  },
  warning: {
    name: "Warning Gold",
    token: "--bb-warning",
    hex: "#F59E0B",
    bg: "#F59E0B",
    textColor: "#050505",
    usage: "Caution and attention states.",
  },
  grayCharcoal: { name: "Charcoal", token: "--bb-gray-charcoal", hex: "#3D3D3D" },
  grayDim: { name: "Dim Gray", token: "--bb-gray-dim", hex: "#696969" },
  grayMuted: { name: "Muted Gray", token: "--bb-gray-muted", hex: "#999999" },
  graySilver: { name: "Silver", token: "--bb-gray-silver", hex: "#BDBDBD" },
  border: {
    name: "Border",
    token: "--bb-border",
    value: "rgba(244, 244, 232, 0.15)",
  },
  borderHover: {
    name: "Border Hover",
    token: "--bb-border-hover",
    value: "rgba(244, 244, 232, 0.24)",
  },
} as const

export interface StarterPaletteSwatch {
  name: string
  hex: string
  bg: string
  textColor: string
  token: string
  rgb: string
  note: string
}

export const STARTER_CORE_PALETTE_SWATCHES: readonly StarterPaletteSwatch[] = [
  {
    name: STARTER_PALETTE.accent.name,
    hex: STARTER_PALETTE.accent.hex,
    bg: "var(--bb-accent)",
    textColor: "var(--bb-dark)",
    token: STARTER_PALETTE.accent.token,
    rgb: `RGB ${STARTER_PALETTE.accent.rgb}`,
    note: "Primary accent",
  },
  {
    name: STARTER_PALETTE.dark.name,
    hex: STARTER_PALETTE.dark.hex,
    bg: "var(--bb-dark)",
    textColor: "var(--bb-cream)",
    token: STARTER_PALETTE.dark.token,
    rgb: `RGB ${STARTER_PALETTE.dark.rgb}`,
    note: "Canvas base",
  },
  {
    name: STARTER_PALETTE.surface.name,
    hex: STARTER_PALETTE.surface.hex,
    bg: "var(--bb-surface)",
    textColor: "var(--bb-cream)",
    token: STARTER_PALETTE.surface.token,
    rgb: `RGB ${STARTER_PALETTE.surface.rgb}`,
    note: "Elevated surface",
  },
  {
    name: STARTER_PALETTE.cream.name,
    hex: STARTER_PALETTE.cream.value,
    bg: "var(--bb-cream)",
    textColor: "var(--bb-dark)",
    token: STARTER_PALETTE.cream.token,
    rgb: "RGB 244, 244, 232",
    note: "Primary light surface",
  },
  {
    name: STARTER_PALETTE.warmWhite.name,
    hex: STARTER_PALETTE.warmWhite.value,
    bg: "var(--bb-warm-white)",
    textColor: "var(--bb-dark)",
    token: STARTER_PALETTE.warmWhite.token,
    rgb: "RGB 255, 255, 237",
    note: "Highlight light",
  },
] as const

export const STARTER_SLIDE_PALETTE_SWATCHES: readonly StarterPaletteSwatch[] = [
  STARTER_CORE_PALETTE_SWATCHES[0],
  STARTER_CORE_PALETTE_SWATCHES[1],
  STARTER_CORE_PALETTE_SWATCHES[2],
  STARTER_CORE_PALETTE_SWATCHES[3],
  {
    name: STARTER_PALETTE.flare.name,
    hex: STARTER_PALETTE.flare.hex,
    bg: "var(--bb-flare)",
    textColor: "var(--bb-dark)",
    token: STARTER_PALETTE.flare.token,
    rgb: "RGB 53, 167, 189",
    note: "Complementary accent",
  },
] as const

export const STARTER_PRIMARY_COLORS = [
  STARTER_PALETTE.accent,
  STARTER_PALETTE.dark,
  STARTER_PALETTE.surface,
  STARTER_PALETTE.surfaceAlt,
] as const

export const STARTER_TEXT_COLORS = [
  STARTER_PALETTE.cream,
  STARTER_PALETTE.creamAlt,
  STARTER_PALETTE.dim,
] as const

export const STARTER_SEMANTIC_COLORS = [
  STARTER_PALETTE.blue,
  STARTER_PALETTE.flare,
  STARTER_PALETTE.error,
  STARTER_PALETTE.warning,
] as const

export const STARTER_GRAY_SCALE = [
  STARTER_PALETTE.grayCharcoal,
  STARTER_PALETTE.grayDim,
  STARTER_PALETTE.grayMuted,
  STARTER_PALETTE.graySilver,
] as const

export const STARTER_BORDER_TOKENS = [
  STARTER_PALETTE.border,
  STARTER_PALETTE.borderHover,
] as const

export interface StarterColorSample {
  name: string
  hex: string
  desc: string
}

export interface StarterColorStrip {
  label: string
  colors: readonly StarterColorSample[]
  lightText: boolean
  minHeight: string
  specialText?: readonly boolean[]
  isOverlay?: boolean
}

interface StarterVisualColorSample extends StarterColorSample {
  bg: string
  light: boolean
  specialText?: boolean
}

interface StarterColorGroupDefinition {
  label: string
  lightText: boolean
  minHeight: string
  isOverlay?: boolean
  colors: readonly StarterVisualColorSample[]
}

export const STARTER_COLOR_LABELS = {
  void: "VOID",
  pureWhite: "PURE WHITE",
  accent: STARTER_PALETTE.accent.name.toUpperCase(),
  accentGlow: "ACCENT GLOW",
  shadow: "SHADOW",
} as const

const STARTER_COLOR_GROUP_DEFINITIONS: readonly StarterColorGroupDefinition[] = [
  {
    label: "Dark / Background",
    lightText: true,
    minHeight: "200px",
    colors: [
      { name: STARTER_COLOR_LABELS.void, hex: "#000000", desc: "Base absolute", bg: "#000000", light: false },
      { name: STARTER_PALETTE.dark.name.toUpperCase(), hex: STARTER_PALETTE.dark.hex, desc: "Canvas base", bg: STARTER_PALETTE.dark.hex, light: false },
      { name: STARTER_PALETTE.surface.name.toUpperCase(), hex: STARTER_PALETTE.surface.hex, desc: "Card background", bg: STARTER_PALETTE.surface.hex, light: false },
      { name: STARTER_PALETTE.surfaceAlt.name.toUpperCase(), hex: STARTER_PALETTE.surfaceAlt.hex, desc: "Warm dark", bg: STARTER_PALETTE.surfaceAlt.hex, light: false },
    ],
  },
  {
    label: "Light / Foreground",
    lightText: false,
    minHeight: "200px",
    colors: [
      { name: STARTER_PALETTE.cream.name.toUpperCase(), hex: STARTER_PALETTE.cream.value, desc: "Primary text", bg: STARTER_PALETTE.cream.value, light: true },
      { name: STARTER_PALETTE.creamAlt.name.toUpperCase(), hex: STARTER_PALETTE.creamAlt.value, desc: "Secondary text", bg: STARTER_PALETTE.creamAlt.value, light: true },
      { name: STARTER_PALETTE.warmWhite.name.toUpperCase(), hex: STARTER_PALETTE.warmWhite.value, desc: "Highlights", bg: STARTER_PALETTE.warmWhite.value, light: true },
      { name: STARTER_COLOR_LABELS.pureWhite, hex: "#FFFFFF", desc: "Pure white", bg: "#FFFFFF", light: true },
    ],
  },
  {
    label: "Neutral / Gray Scale",
    lightText: true,
    minHeight: "200px",
    colors: [
      { name: STARTER_PALETTE.grayCharcoal.name.toUpperCase(), hex: STARTER_PALETTE.grayCharcoal.hex, desc: "Dark gray", bg: STARTER_PALETTE.grayCharcoal.hex, light: false },
      { name: STARTER_PALETTE.grayDim.name.toUpperCase(), hex: STARTER_PALETTE.grayDim.hex, desc: "Muted text", bg: STARTER_PALETTE.grayDim.hex, light: false },
      { name: STARTER_PALETTE.grayMuted.name.toUpperCase(), hex: STARTER_PALETTE.grayMuted.hex, desc: "Placeholder", bg: STARTER_PALETTE.grayMuted.hex, light: false },
      { name: STARTER_PALETTE.graySilver.name.toUpperCase(), hex: STARTER_PALETTE.graySilver.hex, desc: "Light border", bg: STARTER_PALETTE.graySilver.hex, light: true },
    ],
  },
  {
    label: "Accent / Brand",
    lightText: false,
    minHeight: "200px",
    colors: [
      { name: STARTER_COLOR_LABELS.accent, hex: STARTER_PALETTE.accent.hex, desc: "Primary accent", bg: STARTER_PALETTE.accent.hex, light: true },
      { name: STARTER_COLOR_LABELS.accentGlow, hex: STARTER_PALETTE.accent.hex, desc: "Active signals", bg: STARTER_PALETTE.accent.hex, light: true },
      { name: STARTER_PALETTE.blue.name.toUpperCase(), hex: STARTER_PALETTE.blue.hex, desc: "Info / links", bg: STARTER_PALETTE.blue.hex, light: false, specialText: true },
      { name: STARTER_PALETTE.flare.name.toUpperCase(), hex: STARTER_PALETTE.flare.hex, desc: "Complementary accent", bg: STARTER_PALETTE.flare.hex, light: false, specialText: true },
    ],
  },
  {
    label: "Overlay / Alpha",
    lightText: true,
    minHeight: "160px",
    isOverlay: true,
    colors: [
      { name: STARTER_PALETTE.border.name.toUpperCase(), hex: STARTER_PALETTE.border.value, desc: "Default border", bg: STARTER_PALETTE.border.value, light: false },
      { name: STARTER_PALETTE.borderHover.name.toUpperCase(), hex: STARTER_PALETTE.borderHover.value, desc: "Hover border", bg: STARTER_PALETTE.borderHover.value, light: false },
      { name: STARTER_COLOR_LABELS.shadow, hex: "rgba(0,0,0,0.2)", desc: "Drop shadow", bg: "rgba(0,0,0,0.2)", light: false },
      { name: STARTER_COLOR_LABELS.accentGlow, hex: "rgba(53,189,120,0.25)", desc: "Accent glow", bg: "rgba(53,189,120,0.25)", light: true },
    ],
  },
] as const

export const STARTER_VISUAL_COLOR_GROUPS = STARTER_COLOR_GROUP_DEFINITIONS.map(
  ({ label, colors }) => ({
    label,
    colors: colors.map(({ name, hex, desc, bg, light }) => ({
      name,
      hex,
      desc,
      bg,
      light,
    })),
  })
)

export const STARTER_COLOR_STRIPS: readonly StarterColorStrip[] =
  STARTER_COLOR_GROUP_DEFINITIONS.map((group) => {
    const specialText = group.colors.some((color) => color.specialText !== undefined)
      ? group.colors.map((color) => Boolean(color.specialText))
      : undefined

    return {
      label: group.label,
      colors: group.colors.map(({ name, hex, desc }) => ({ name, hex, desc })),
      lightText: group.lightText,
      minHeight: group.minHeight,
      specialText,
      isOverlay: group.isOverlay,
    }
  }) satisfies readonly StarterColorStrip[]

export const STARTER_CONTACT_CHANNELS = {
  email: "contato@eumedicoresidente.com.br",
  website: "eumedicoresidente.com.br",
  instagramHandle: "@eumedicoresidente",
  linkedinPath: "/company/eu-medico-residente",
} as const

export const STARTER_SOCIAL_LINKS = {
  xHandle: "@eumedicoresidente",
  xUrl: "https://x.com/eumedicoresidente",
  linkedinUrl: "https://linkedin.com/company/eu-medico-residente",
  instagramUrl: "https://instagram.com/eumedicoresidente",
} as const

export const STARTER_BRAND_ASSETS = {
  brandName: "Eu Medico Residente",
  brandShortName: "EMR",
  brandLabel: "Eu Medico Residente",
  editorialSystemName: "EMR Design System",
  editionLabel: "V1.0 // EMR DESIGN SYSTEM EDITION",
  yearLabel: CURRENT_YEAR,
  confidentialityLabel: "Confidential",
  collectionLabel: `${CURRENT_YEAR} EMR BRAND COLLECTION`,
  logoLightSrc: "/variants/bruno_kosminsky/logo-light.svg",
  logoDarkSrc: "/variants/bruno_kosminsky/logo-dark.svg",
  ogImageSrc: "/variants/bruno_kosminsky/og.svg",
  logoAlt: "Eu Medico Residente",
  footerMetaLine: "EMR Design System // v1.0 // Confidential",
  slideFooterBrandLine: `Eu Medico Residente // ${CURRENT_YEAR}`,
  slideConfidentialLabel: "EMR // Confidential",
  contactEmail: STARTER_CONTACT_CHANNELS.email,
  webDomain: STARTER_CONTACT_CHANNELS.website,
  seo: {
    title: "Eu Medico Residente — Design System & Brandbook",
    description:
      "Single source of truth para identidade visual, componentes UI e a voz do Eu Medico Residente.",
    organizationName: "Eu Medico Residente",
    url: `https://${STARTER_CONTACT_CHANNELS.website}`,
    logoUrl: "https://eumedicoresidente.com.br/variants/bruno_kosminsky/logo-light.svg",
    socialImage: "/variants/bruno_kosminsky/og.svg",
    twitterHandle: STARTER_SOCIAL_LINKS.xHandle,
  },
} as const

export const STARTER_RUNTIME_LABELS = {
  navigationBrand: "EMR",
  navigationFooter: `${STARTER_BRAND_ASSETS.brandShortName} // ${STARTER_BRAND_ASSETS.yearLabel} — V1.0`,
  horizontalLogoLabel: "Horizontal Wordmark",
  dashboardLabel: "EMR Workspace",
  workspaceLabel: "EMR Workspace",
  collaborationTitle: `${STARTER_BRAND_ASSETS.brandShortName} Collaboration`,
  presentationTag: `${STARTER_BRAND_ASSETS.brandName.toUpperCase()} // REFERENCE DECK`,
  communityLabel: "EMR Community",
  closingBrandLine: STARTER_BRAND_ASSETS.brandName,
  expertMethodology: "Metodologia focada em aprovacao na Residencia Medica",
  sampleUserName: "EMR Student",
  sampleUserEmail: `team@${STARTER_CONTACT_CHANNELS.website}`,
} as const

export const STARTER_REFERENCE_LABELS = {
  competitorLeadName: STARTER_BRAND_ASSETS.brandName,
  sampleQuarterLabel: `Q1 ${CURRENT_YEAR}`,
  sampleMonthLabel: STARTER_REFERENCE_MONTH_LABEL,
  sampleYearRange: `${CURRENT_YEAR_NUMBER - 1} - ${CURRENT_YEAR}`,
  foundationsEditionLabel: "EMR Design System Edition",
} as const

export const STARTER_SLIDE_IMAGERY = {
  titleHeroBackdrop: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  welcomeHero: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  sectionBreakBackdrop: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  creativeHero: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  fullBleedHero: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  asymmetricPortrait: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  asymmetricDetail: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  asymmetricBomber: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  collaborationSecondary: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  socialProofStage: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  contactPortrait: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
  closingPortrait: {
    src: "/variants/starter/media-placeholder.svg",
    alt: "EMR media placeholder",
  },
} as const

export const STARTER_VISUAL_SYMBOLS = [
  {
    title: "Estetoscopio / Diagnostico",
    glyph: "grid",
    description:
      "O metodo clinico aplicado ao aprendizado. Cada bloco de estudo e um exame sistematico que conecta teoria e pratica.",
  },
  {
    title: "Caminho / Residencia",
    glyph: "cursor",
    description:
      "A jornada do estudante ao residente. O sistema responde a intencao de quem busca aprovacao.",
  },
] as const

export const STARTER_SYMBOL_FLOW = [
  { char: "E", label: "Estudo", color: "var(--bb-accent)" },
  { char: "M", label: "Metodo", color: "var(--bb-cream)" },
  { char: "R", label: "Resultado", color: "var(--bb-accent)" },
] as const

export const STARTER_VISUAL_TYPOGRAPHY_EXAMPLES = {
  headline: "SUA APROVACAO COMECA AQUI.",
  body:
    "Eu Medico Residente transforma preparacao, conteudo e metodologia em uma plataforma unica focada em aprovacao.",
  command: "> emr init study-plan",
} as const

export const STARTER_CHROME_LABELS = {
  designSystem: "Design System",
  uiComponents: "UI Components",
  brandIdentity: "Brand Identity",
  dataComponents: "Data Components",
  uiStates: "UI States",
  uiFeedback: "UI Feedback",
  uiNavigation: "UI Navigation",
} as const

export interface StarterPageChrome {
  navLeft?: string
  navCenter?: string
  navRight?: string
  subtitle?: string
  footerLeft?: string
  footerCenter?: string
  footerRight?: string
}

export function createStarterPageChrome(
  chrome: StarterPageChrome
): StarterPageChrome {
  return {
    navLeft: STARTER_BRAND_ASSETS.brandName,
    navRight: STARTER_BRAND_ASSETS.editionLabel,
    footerRight: STARTER_BRAND_ASSETS.yearLabel,
    ...chrome,
  }
}

function withCurrentYear(value: string): string {
  return `${value} // ${CURRENT_YEAR}`
}

export const STARTER_PAGE_CHROME = {
  foundations: createStarterPageChrome({
    navCenter: "DESIGN FOUNDATIONS",
    subtitle: withCurrentYear("Index of all foundation tokens and primitives"),
    footerLeft: STARTER_CHROME_LABELS.designSystem,
    footerCenter: "6 Sections",
  }),
  typography: createStarterPageChrome({
    navCenter: "TYPOGRAPHY",
    subtitle: withCurrentYear("Font Families, Type Scale, Weight System"),
    footerLeft: STARTER_CHROME_LABELS.designSystem,
    footerCenter: "1 Section",
  }),
  colorTokens: createStarterPageChrome({
    navCenter: "COLOR TOKENS",
    subtitle: withCurrentYear(
      "Core Palette, Surfaces, Text, Neutrals, Signals, Borders, Opacity, Contrast, Semantic Aliases // Main + Secondary Theme Palettes"
    ),
    footerLeft: STARTER_CHROME_LABELS.designSystem,
    footerCenter: "2 Themes · 9 Sections",
  }),
  surfaces: createStarterPageChrome({
    navCenter: "SURFACES & BORDERS",
    subtitle: withCurrentYear("Elevation, Border Tokens, Radius Scale, Glass Effects"),
    footerLeft: STARTER_CHROME_LABELS.designSystem,
    footerCenter: "4 Subsections",
  }),
  motion: createStarterPageChrome({
    navCenter: "MOTION SHOWCASE",
    subtitle: withCurrentYear("EMR logo animation explorations — click any cell to replay"),
    footerLeft: "Animation System",
    footerCenter: "8 Animations",
  }),
  moodboard: createStarterPageChrome({
    navCenter: "VISUAL REFERENCES",
    subtitle: withCurrentYear("Referencias visuais, inspiracoes e DNA estetico do design system"),
    footerLeft: "9 Referencias",
    footerCenter: "4 Categorias",
  }),
  slides: createStarterPageChrome({
    navCenter: "SLIDE DECK TEMPLATES",
    subtitle: "Todas as variacoes de slides seguindo a identidade visual do EMR",
    footerLeft: "Showcase",
  }),
  lpSections: createStarterPageChrome({
    navCenter: "LP SECTION CATALOG",
    subtitle: withCurrentYear(
      "16 Kyma sections + 3 Atoms + 3 Molecules // Visual & Technical Reference"
    ),
    footerLeft: "Landing Page",
    footerCenter: "8 Categories",
  }),
  seo: createStarterPageChrome({
    navCenter: "SEO & DIGITAL IDENTITY",
    subtitle: withCurrentYear("Metadata, OG Tags, Social Cards & Structured Data"),
    footerLeft: "Digital Presence",
    footerCenter: "4 Sections",
  }),
  logo: createStarterPageChrome({
    navCenter: "LOGO SYSTEM",
    subtitle: withCurrentYear("Variants, Clear Space, Usage Rules & Color Contexts"),
    footerLeft: STARTER_CHROME_LABELS.brandIdentity,
    footerCenter: "5 Sections",
  }),
  buttons: createStarterPageChrome({
    navCenter: "BUTTON LIBRARY",
    subtitle: "Variants, sizes, states — EMR Design System Edition",
    footerLeft: STARTER_CHROME_LABELS.uiComponents,
    footerCenter: "6 Sections",
  }),
  cards: createStarterPageChrome({
    navCenter: "CARD LIBRARY",
    subtitle: "Card variants and compositions — EMR Design System Edition",
    footerLeft: STARTER_CHROME_LABELS.uiComponents,
    footerCenter: "6 Sections",
  }),
  forms: createStarterPageChrome({
    navCenter: "FORM LIBRARY",
    subtitle: "Form elements and compositions — EMR Design System Edition",
    footerLeft: STARTER_CHROME_LABELS.uiComponents,
    footerCenter: "15 Sections",
  }),
  tables: createStarterPageChrome({
    navCenter: "TABLE & DASHBOARD LIBRARY",
    subtitle:
      "Data tables, dashboard shell components, and export utilities — EMR Design System Edition",
    footerLeft: STARTER_CHROME_LABELS.dataComponents,
    footerCenter: "8 Sections",
  }),
  spacing: createStarterPageChrome({
    navCenter: "SPACING",
    subtitle: withCurrentYear("Semantic Spacing Tokens // gap, padding, margin"),
    footerLeft: STARTER_CHROME_LABELS.designSystem,
    footerCenter: "1 Section",
  }),
  spacingScale: createStarterPageChrome({
    navCenter: "SPACING SCALE",
    subtitle: withCurrentYear("14-Step Numeric Scale // --space-0 to --space-13"),
    footerLeft: STARTER_CHROME_LABELS.designSystem,
    footerCenter: "1 Section",
  }),
  spacingLayout: createStarterPageChrome({
    navCenter: "SPACING & LAYOUT",
    subtitle: withCurrentYear("Named Tokens, Numeric Scale, Z-Index Stack, Breakpoints"),
    footerLeft: STARTER_CHROME_LABELS.designSystem,
    footerCenter: "3 Sections",
  }),
  layering: createStarterPageChrome({
    navCenter: "LAYERING & BREAKPOINTS",
    subtitle: withCurrentYear("Z-Index Stack & Responsive Breakpoint Tokens"),
    footerLeft: STARTER_CHROME_LABELS.designSystem,
    footerCenter: "2 Subsections",
  }),
  semanticTokens: createStarterPageChrome({
    navCenter: "SEMANTIC TOKENS",
    subtitle: withCurrentYear("Aliases, Glow, States, Font Weights, shadcn/ui Mapping"),
    footerLeft: STARTER_CHROME_LABELS.designSystem,
    footerCenter: "6 Subsections",
  }),
  patterns: createStarterPageChrome({
    navCenter: "PATTERN LIBRARY",
    subtitle: "Grids · Frames · Hazard · Circuit · Textures",
    footerLeft: "Design Patterns",
    footerCenter: "6 Sections",
  }),
  flowDiagram: createStarterPageChrome({
    navCenter: "FLOW DIAGRAMS",
    subtitle: withCurrentYear(
      "Generic interactive flow diagram components — SVG connectors, data-driven nodes, pan & zoom canvas // 6 Components"
    ),
    footerLeft: STARTER_CHROME_LABELS.designSystem,
    footerCenter: "6 Components",
  }),
  brownfieldDiscovery: createStarterPageChrome({
    navCenter: "BROWNFIELD DISCOVERY",
    subtitle: withCurrentYear(
      "Multi-agent technical debt assessment workflow -- 10 phases // 6 agents // 3 decision points"
    ),
    footerLeft: "Workflow System",
    footerCenter: "4 Sections",
  }),
  showcaseGallery: createStarterPageChrome({
    navCenter: "BRAND SHOWCASE",
  }),
  components: createStarterPageChrome({
    navCenter: "COMPONENT CATALOG",
    subtitle: "Full UI component catalog — EMR Design System Edition",
    footerLeft: STARTER_CHROME_LABELS.uiComponents,
    footerCenter: "5 Sections",
  }),
  icons: createStarterPageChrome({
    navCenter: "ICON SYSTEM",
    subtitle: withCurrentYear("Grid Sizes, Usage Rules & Color Variants // Stroke-based"),
    footerLeft: STARTER_CHROME_LABELS.brandIdentity,
    footerCenter: "6 Sections",
  }),
  lists: createStarterPageChrome({
    navCenter: "LIST LIBRARY",
    subtitle: "List items and data lists — EMR Design System Edition",
    footerLeft: STARTER_CHROME_LABELS.uiComponents,
    footerCenter: "7 Sections",
  }),
  states: createStarterPageChrome({
    navCenter: "SYSTEM STATES",
    subtitle: "Loading, progress, skeleton — EMR Design System Edition",
    footerLeft: STARTER_CHROME_LABELS.uiStates,
    footerCenter: "6 Sections",
  }),
  effects: createStarterPageChrome({
    navCenter: "EFFECTS LIBRARY",
    subtitle: "Visual effects and animations — EMR Design System Edition",
    footerLeft: "Effects System",
    footerCenter: "5 Sections",
  }),
  advanced: createStarterPageChrome({
    navCenter: "ADVANCED UI LIBRARY",
    subtitle: "Tabs, accordion, stepper — EMR Design System Edition",
    footerLeft: STARTER_CHROME_LABELS.uiComponents,
    footerCenter: "8 Sections",
  }),
  feedback: createStarterPageChrome({
    navCenter: "FEEDBACK LIBRARY",
    subtitle: "Alerts, toasts, modals, overlays — EMR Design System Edition",
    footerLeft: STARTER_CHROME_LABELS.uiFeedback,
    footerCenter: "7 Sections",
  }),
  navigation: createStarterPageChrome({
    navCenter: "NAVIGATION LIBRARY",
    subtitle: "Search, pagination, breadcrumbs, tabs, sidebars — EMR Design System Edition",
    footerLeft: STARTER_CHROME_LABELS.uiNavigation,
    footerCenter: "6 Sections",
  }),
  templatesShowcase: createStarterPageChrome({
    navCenter: "PAGE TEMPLATES",
    subtitle: withCurrentYear("Shell, Dashboard Grid & Content Grid // Structural Patterns"),
    footerLeft: "Layout Templates",
    footerCenter: "3 Sections",
  }),
  charts: createStarterPageChrome({
    navCenter: "CHART LIBRARY",
    subtitle: "Data visualization — EMR Design System Edition",
    footerLeft: "Data Visualization",
    footerCenter: "12 Sections",
  }),
} as const

export const STARTER_THEME_TOKENS = {
  main: {
    key: "main",
    title: "Main Theme",
    edition: "EMR Clinical Green Edition",
    summary:
      "Dark base with clinical green accent. Built for medical education platforms, editorial surfaces, and the EMR design system.",
    tokens: {
      "--bb-accent": "#35bd78",
      "--bb-dark": "#050505",
      "--bb-canvas": "#050505",
      "--bb-surface": "#0F0F0F",
      "--bb-surface-alt": "#1A1A1A",
      "--bb-surface-deep": "#020202",
      "--bb-surface-overlay": "rgba(15, 15, 15, 0.94)",
      "--bb-surface-panel": "#141414",
      "--bb-surface-console": "#1E1E1E",
      "--bb-surface-hover-strong": "#252525",
      "--bb-cream": "#F4F4E8",
      "--bb-cream-alt": "#F4F4E8",
      "--bb-warm-white": "#FFFFED",
      "--bb-dim": "rgba(244, 244, 232, 0.45)",
      "--bb-muted": "#DDDDDD",
      "--bb-meta": "#AFAFAF",
      "--bb-border": "rgba(244, 244, 232, 0.15)",
      "--bb-border-soft": "rgba(244, 244, 232, 0.08)",
      "--bb-border-strong": "rgba(244, 244, 232, 0.22)",
      "--bb-border-hover": "rgba(244, 244, 232, 0.24)",
      "--bb-border-input": "rgba(244, 244, 232, 0.15)",
      "--bb-blue": "#0099FF",
      "--bb-flare": "#35a7bd",
      "--bb-error": "#EF4444",
      "--bb-gray-charcoal": "#3D3D3D",
      "--bb-gray-dim": "#696969",
      "--bb-gray-muted": "#999999",
      "--bb-gray-silver": "#BDBDBD",
      "--bb-accent-02": "rgba(53, 189, 120, 0.02)",
      "--bb-accent-04": "rgba(53, 189, 120, 0.04)",
      "--bb-accent-05": "rgba(53, 189, 120, 0.05)",
      "--bb-accent-06": "rgba(53, 189, 120, 0.06)",
      "--bb-accent-08": "rgba(53, 189, 120, 0.08)",
      "--bb-accent-10": "rgba(53, 189, 120, 0.10)",
      "--bb-accent-12": "rgba(53, 189, 120, 0.12)",
      "--bb-accent-15": "rgba(53, 189, 120, 0.15)",
      "--bb-accent-20": "rgba(53, 189, 120, 0.20)",
      "--bb-accent-25": "rgba(53, 189, 120, 0.25)",
      "--bb-accent-40": "rgba(53, 189, 120, 0.40)",
      "--bb-accent-50": "rgba(53, 189, 120, 0.50)",
      "--bb-accent-75": "rgba(53, 189, 120, 0.75)",
      "--bb-accent-90": "rgba(53, 189, 120, 0.90)",
    },
  },
  secondary: {
    key: "secondary",
    title: "Secondary Theme",
    edition: "EMR Deep Green Edition",
    summary:
      "Same structural system with a deeper green accent for premium, event, and advanced course contexts.",
    tokens: {
      "--bb-accent": "#2d9e64",
      "--bb-dark": "#050505",
      "--bb-canvas": "#050505",
      "--bb-surface": "#0F0F0F",
      "--bb-surface-alt": "#1A1A1A",
      "--bb-surface-deep": "#020202",
      "--bb-surface-overlay": "rgba(15, 15, 15, 0.94)",
      "--bb-surface-panel": "#141414",
      "--bb-surface-console": "#1E1E1E",
      "--bb-surface-hover-strong": "#252525",
      "--bb-cream": "#F4F4E8",
      "--bb-cream-alt": "#F4F4E8",
      "--bb-warm-white": "#FFFFED",
      "--bb-dim": "rgba(244, 244, 232, 0.45)",
      "--bb-muted": "#DDDDDD",
      "--bb-meta": "#AFAFAF",
      "--bb-border": "rgba(244, 244, 232, 0.15)",
      "--bb-border-soft": "rgba(244, 244, 232, 0.08)",
      "--bb-border-strong": "rgba(244, 244, 232, 0.22)",
      "--bb-border-hover": "rgba(244, 244, 232, 0.24)",
      "--bb-border-input": "rgba(244, 244, 232, 0.15)",
      "--bb-blue": "#0099FF",
      "--bb-flare": "#35a7bd",
      "--bb-error": "#EF4444",
      "--bb-gray-charcoal": "#3D3D3D",
      "--bb-gray-dim": "#696969",
      "--bb-gray-muted": "#999999",
      "--bb-gray-silver": "#BDBDBD",
      "--bb-accent-02": "rgba(45, 158, 100, 0.02)",
      "--bb-accent-04": "rgba(45, 158, 100, 0.04)",
      "--bb-accent-05": "rgba(45, 158, 100, 0.05)",
      "--bb-accent-06": "rgba(45, 158, 100, 0.06)",
      "--bb-accent-08": "rgba(45, 158, 100, 0.08)",
      "--bb-accent-10": "rgba(45, 158, 100, 0.10)",
      "--bb-accent-12": "rgba(45, 158, 100, 0.12)",
      "--bb-accent-15": "rgba(45, 158, 100, 0.15)",
      "--bb-accent-20": "rgba(45, 158, 100, 0.20)",
      "--bb-accent-25": "rgba(45, 158, 100, 0.25)",
      "--bb-accent-40": "rgba(45, 158, 100, 0.40)",
      "--bb-accent-50": "rgba(45, 158, 100, 0.50)",
      "--bb-accent-75": "rgba(45, 158, 100, 0.75)",
      "--bb-accent-90": "rgba(45, 158, 100, 0.90)",
    },
  },
} as const

export const STARTER_BRAND_MANIFESTO = {
  title: "Manifesto EMR",
  paragraphs: [
    "Eu Medico Residente nasceu para transformar a preparacao para residencia medica em um processo claro, estruturado e focado em resultado.",
    "Nao e sobre estudar mais. E sobre estudar com metodo, organizar conhecimento e encurtar o caminho ate a aprovacao.",
    "Conteudo, metodologia, pratica e acompanhamento operam como um mesmo sistema.",
    "A proposta e clareza na preparacao com potencia no resultado: metodo como seta, aprovacao como destino.",
  ],
  brandLine: "O metodo e a seta. A aprovacao e sua.",
} as const

export const STARTER_NAMING_SYSTEM = {
  items: [
    {
      letter: "E",
      title: "ESTUDO",
      desc: "A base do conhecimento medico. Conteudo organizado por especialidade, banca e nivel de dificuldade.",
      highlight: true,
    },
    {
      letter: "M",
      title: "METODO",
      desc: "A camada estrategica. Planos de estudo, revisoes espacadas e simulados que otimizam o aprendizado.",
      highlight: false,
    },
    {
      letter: "R",
      title: "RESULTADO",
      desc: "O destino final. A aprovacao na residencia medica como consequencia de um processo bem estruturado.",
      highlight: true,
    },
  ],
  scores: [
    ["Clareza", "10/10"],
    ["Memorabilidade", "9/10"],
    ["Confianca", "10/10"],
    ["Relevancia", "10/10"],
    ["Metodo", "10/10"],
    ["Escalabilidade", "9/10"],
    ["Operacionalizacao", "10/10"],
    ["Resultado", "10/10"],
    ["TOTAL", "97%"],
  ],
  architecture: [
    ["EMR", "Plataforma completa"],
    ["EMR Cursos", "Preparatorio por banca"],
    ["EMR Simulados", "Avaliacao e pratica"],
    ["EMR Mentoria", "Acompanhamento individual"],
  ],
  hiddenLayers: [
    { label: "E -> R", description: "Do estudo ao resultado. O sistema existe para encurtar o caminho ate a aprovacao." },
    { label: "M", description: "Metodo. Sem metodo, volume de estudo nao garante resultado." },
    { label: "EMR", description: "Um sistema para transformar dedicacao em aprovacao real, nao so conteudo avulso." },
  ],
  tribeSegments: [
    {
      name: "Estudante de Medicina",
      pct: 35,
      desc: "Alunos de medicina nos ultimos anos que buscam preparacao estruturada para residencia.",
    },
    {
      name: "Recem-Formado",
      pct: 25,
      desc: "Medicos recem-formados focados exclusivamente na aprovacao em processos seletivos.",
    },
    {
      name: "Residente em Transicao",
      pct: 15,
      desc: "Profissionais que buscam mudar de especialidade ou complementar formacao.",
    },
    {
      name: "Coordenador Academico",
      pct: 12,
      desc: "Liderancas que precisam estruturar metodologia de preparacao para seus alunos.",
    },
    {
      name: "Mentor Medico",
      pct: 8,
      desc: "Profissionais experientes que orientam estudantes e precisam de ferramentas de acompanhamento.",
    },
    {
      name: "Instituicao de Ensino",
      pct: 5,
      desc: "Faculdades e cursinhos que precisam de uma plataforma completa de preparacao.",
    },
  ],
} as const

export const STARTER_POSITIONING_SYSTEM = {
  cards: [
    {
      label: "THE ENEMY",
      title: "ESTUDO DESORGANIZADO",
      desc: "Quando o estudante consome conteudo avulso sem metodo, sem direcao e sem feedback sobre sua evolucao real.",
    },
    {
      label: "TARGET AUDIENCE",
      title: "FUTUROS RESIDENTES",
      desc: "Estudantes e medicos que precisam de um sistema estruturado de preparacao com metodologia e acompanhamento.",
      accent: true,
    },
    {
      label: "CATEGORY",
      title: "PREPARATORIO PARA RESIDENCIA MEDICA",
      desc: "Uma plataforma completa que une conteudo, metodo, simulados e mentoria em uma experiencia unica focada em aprovacao.",
    },
  ],
  isTags: [
    "Metodo comprovado",
    "Focado em aprovacao",
    "Personalizado",
    "Sistematico",
    "Baseado em evidencia",
  ],
  notTags: [
    "Conteudo generico",
    "Videoaula solta",
    "Cursinho tradicional",
    "Material sem direcao",
    "Estudo passivo",
  ],
  pyramid: [
    ['1. WHY — Direcao', '"Dar clareza e metodo para quem busca aprovacao na residencia medica."'],
    ['2. HOW — Mecanismo', '"Unir conteudo por especialidade, simulados por banca e acompanhamento individualizado."'],
    ['3. WHAT — Entrega', '"Plataforma completa com cursos, simulados, plano de estudo e mentoria."'],
  ],
} as const

export const STARTER_ARCHETYPE_SYSTEM = {
  archetypes: [
    { label: "MENTOR", pct: 50, color: "var(--bb-accent)", quote: '"Metodo antes de volume."' },
    { label: "EXPERT", pct: 30, color: "var(--bb-cream)", quote: '"Conhecimento profundo gera confianca real."' },
    { label: "GUIDE", pct: 20, color: "var(--bb-dim)", quote: '"Cada etapa do caminho precisa estar clara."' },
  ],
  analogy:
    "Se o EMR fosse uma pessoa, seria um preceptor experiente: direto, confiavel, presente e focado no resultado do aluno.",
  voices: [
    {
      title: "Clinical Voice",
      description:
        "Precisa, confiavel e baseada em evidencia. Organiza conhecimento, reduz duvida e fala como quem entende o processo seletivo.",
    },
    {
      title: "Mentor Voice",
      description:
        "Proxima, motivadora e estrategica. Explica o caminho, orienta decisoes e traduz a preparacao em passos claros.",
    },
  ],
  rule: '"O metodo orienta. O resultado e seu."',
} as const

export const STARTER_BRANDSCRIPT_CARDS = [
  {
    title: "1. O Estudante",
    color: "var(--bb-accent)",
    text: "Futuros medicos que precisam de um caminho claro e estruturado ate a aprovacao na residencia.",
  },
  {
    title: "2. O Problema",
    color: "var(--bb-accent)",
    text: "Ext: conteudo fragmentado e sem direcao.\nInt: ansiedade e inseguranca sobre o que estudar.\nFil: preparacao deveria ser um processo, nao uma loteria.",
  },
  {
    title: "3. O Guia",
    color: "var(--bb-accent)",
    text: "O EMR organiza conteudo, simulados e acompanhamento em uma plataforma que sabe o que cada banca cobra.",
  },
  {
    title: "4. O Plano",
    color: "var(--bb-accent)",
    text: "1. Escolha sua banca.\n2. Siga o plano de estudo.\n3. Pratique com simulados reais.\n4. Conquiste sua vaga.",
  },
  {
    title: "5. O Fracasso",
    color: "var(--bb-error)",
    text: "Continuar estudando sem metodo, sem direcao e sem saber se esta evoluindo de verdade.",
  },
  {
    title: "6. O Sucesso",
    color: "var(--bb-flare)",
    text: "Aprovacao na residencia medica como resultado de uma preparacao estruturada, mensuravel e confiavel.",
  },
] as const

export const STARTER_CONTRACT_SYSTEM = {
  promises: [
    { bold: "Metodo comprovado:", text: "conteudo, simulados e acompanhamento organizados por especialidade e banca." },
    { bold: "Clareza no caminho:", text: "plano de estudo personalizado com marcos e metas claras." },
    { bold: "Resultado mensuravel:", text: "simulados calibrados que mostram evolucao real ao longo do tempo." },
    { bold: "Suporte continuo:", text: "mentoria e acompanhamento para manter o foco e ajustar a rota." },
  ],
  demands: [
    { bold: "Dedicacao:", text: "seguir o plano de estudo com consistencia e disciplina." },
    { bold: "Pratica:", text: "resolver simulados e revisar erros de forma sistematica." },
    { bold: "Confianca no processo:", text: "respeitar o metodo antes de buscar atalhos." },
    { bold: "Autoavaliacao:", text: "usar os dados de desempenho para guiar decisoes de estudo." },
  ],
  declaration: [
    "Eu nao preciso estudar mais. Eu preciso estudar com metodo.",
    "O caminho ate a aprovacao e um processo, nao um acaso.",
    "Cada simulado e um diagnostico. Cada revisao e um tratamento.",
    "O sistema me mostra onde estou e para onde ir.",
    "O EMR existe para transformar preparacao em aprovacao.",
  ],
} as const

export const STARTER_JOURNEY_STEPS = [
  {
    num: "I",
    title: "A DUVIDA",
    desc: "Conteudo espalhado, materiais de diversas fontes, sem clareza sobre o que priorizar. Cada dia parece insuficiente.",
    quote: "Estudava 12 horas por dia e nao sabia se estava evoluindo.",
    author: "Lucas // Estudante 6o ano",
  },
  {
    num: "II",
    title: "O METODO",
    desc: "O estudante encontra um sistema que organiza conteudo por banca, especialidade e nivel. O estudo ganha direcao.",
    quote: "Quando tive um plano claro, a ansiedade diminuiu e o rendimento subiu.",
    author: "Marina // Recem-Formada",
  },
  {
    num: "III",
    title: "A PRATICA",
    desc: "Simulados calibrados mostram gaps reais. Revisao espacada consolida o que importa. O progresso se torna visivel.",
    quote: "Os simulados me mostraram exatamente onde eu estava errando. Mudou tudo.",
    author: "Pedro // Residente R1",
  },
  {
    num: "IV",
    title: "A APROVACAO",
    desc: "A confianca vem do processo. A preparacao vira resultado. A residencia medica deixa de ser um sonho distante.",
    quote: "A aprovacao foi consequencia. O metodo fez o trabalho pesado.",
    author: "Ana // Aprovada Dermatologia USP",
  },
] as const

export const STARTER_LONG_JOURNEY_STEPS = [
  {
    num: "I",
    title: "O Caos Inicial",
    description:
      "O estudante tenta absorver todo o conteudo de medicina sem filtro. Resumos, videos e apostilas se acumulam sem direcao.",
    quote: "Eu tinha material de sobra. O que faltava era saber o que realmente importava.",
    author: "EMR Audit",
  },
  {
    num: "II",
    title: "O Ponto de Decisao",
    description:
      "O futuro residente percebe que volume sem metodo nao garante resultado. Busca um sistema estruturado.",
    quote: "Sem metodo, qualquer dedicacao vira esforcoo disperso.",
    author: "EMR Audit",
  },
  {
    num: "III",
    title: "O Primeiro Plano",
    description:
      "Conteudo organizado por banca e especialidade. O estudo deixa de ser reativo e passa a ser estrategico.",
    quote: "O primeiro plano de estudo personalizado foi o divisor de aguas.",
    author: "EMR Audit",
  },
  {
    num: "IV",
    title: "A Calibracao",
    description:
      "Simulados mostram o real nivel de preparacao. Gaps sao identificados e tratados com precisao.",
    quote: "Os numeros nao mentem. Finalmente sabia onde precisava melhorar.",
    author: "EMR Audit",
  },
  {
    num: "V",
    title: "A Confianca",
    description:
      "O progresso consistente constroi confianca. O estudante entra na prova sabendo que fez o necessario.",
    quote: "Nao entrei na prova torcendo. Entrei preparado.",
    author: "EMR Audit",
  },
  {
    num: "VI",
    title: "O Resultado",
    description:
      "A aprovacao e consequencia do processo. O metodo escala para novas turmas e novas bancas.",
    quote: "A metodologia que me aprovou pode aprovar centenas de outros.",
    author: "EMR Audit",
  },
] as const

export const STARTER_EVIDENCE_STATS = [
  { value: "1", label: "PLATAFORMA", desc: "conteudo, simulados e mentoria", source: "emr-brand-data.ts", highlight: true },
  { value: "2", label: "TEMAS", desc: "main + secondary", source: "design-system.config.yaml" },
  { value: "3", label: "FONTES", desc: "display, sans, mono", source: "EMR typography" },
  { value: "40+", label: "PAGINAS", desc: "EMR runtime surfaces", source: "EMR routes" },
  { value: "LOCAL", label: "FIRST", desc: "config dentro do repo", source: "tenant runtime" },
  { value: "TOKEN", label: "DRIVEN", desc: "aliases e primitives", source: "globals + tokens" },
] as const

export const STARTER_TESTIMONIALS = [
  {
    quote: "Passei de 45% nos simulados para 78% em 4 meses seguindo o plano de estudo do EMR.",
    author: "Lucas // Aprovado Clinica Medica",
    type: "transformation",
  },
  {
    quote: "Parei de estudar por tentativa e erro. O metodo me mostrou exatamente o que cada banca cobra.",
    author: "Marina // Aprovada Pediatria",
    type: "transformation",
  },
  {
    quote: "A mentoria fez diferenca nos momentos de duvida. Ter alguem que ja passou por isso muda tudo.",
    author: "Pedro // Aprovado Cirurgia Geral",
    type: "empowerment",
  },
  {
    quote: "Os simulados calibrados sao o melhor termometro. Cada um e um diagnostico do meu nivel real.",
    author: "Ana // Aprovada Dermatologia",
    type: "discovery",
  },
  {
    quote: "O EMR transformou minha preparacao de caos em processo. A aprovacao foi consequencia.",
    author: "Rafael // Aprovado Ortopedia",
    type: "transformation",
  },
  {
    quote: "O plano de estudo personalizado me economizou meses de estudo disperso.",
    author: "Camila // Aprovada Oftalmologia",
    type: "empowerment",
  },
] as const

export const STARTER_PERSONALITY_SYSTEM = {
  traits: [
    { trait: "CONFIAVEL", desc: "Metodologia baseada em evidencia e resultados comprovados.", color: "var(--bb-accent)" },
    { trait: "DIRETO", desc: "Comunicacao clara, sem rodeios e focada no que importa.", color: "var(--bb-cream)" },
    { trait: "ESTRUTURADO", desc: "Cada etapa do processo esta mapeada e acessivel.", color: "var(--bb-cream)" },
    { trait: "PRESENTE", desc: "Acompanhamento constante e suporte quando o aluno precisa.", color: "var(--bb-accent)" },
  ],
  vocabFilled: ["Metodo", "Aprovacao", "Banca", "Simulado", "Plano", "Resultado"],
  vocabNormal: ["Estruturado", "Claro", "Focado", "Comprovado"],
  vocabBanned: ["Facil", "Rapido", "Sem esforco", "Milagre"],
  powerWords: [
    { word: "Metodo", tip: "Sistema de estudo organizado e replicavel." },
    { word: "Aprovacao", tip: "O resultado concreto da preparacao." },
    { word: "Banca", tip: "Cada processo seletivo tem seu perfil." },
    { word: "Simulado", tip: "Diagnostico preciso do nivel atual." },
    { word: "Plano", tip: "Roteiro personalizado de preparacao." },
    { word: "Resultado", tip: "Evidencia concreta de evolucao." },
    { word: "Revisao", tip: "Consolidacao estrategica do conteudo." },
    { word: "Progresso", tip: "Evolucao visivel ao longo do tempo." },
    { word: "Especialidade", tip: "Area de atuacao medica escolhida." },
    { word: "Mentoria", tip: "Orientacao individualizada e experiente." },
    { word: "Confianca", tip: "Seguranca construida pelo processo." },
    { word: "Diagnostico", tip: "Identificacao precisa de gaps." },
  ],
  forbidden: [
    { word: "Facil / Simples demais", alt: 'Use "claro" ou "estruturado".' },
    { word: "Sem esforco", alt: 'Use "com metodo" ou "otimizado".' },
    { word: "Garantido", alt: "Mostre resultados reais em vez de prometer." },
    { word: "Milagre", alt: 'Use "processo" ou "metodologia".' },
    { word: "Revolucionario", alt: "Prefira dados concretos a hiperbole." },
    { word: "Unico", alt: "Explique o diferencial com evidencia." },
    { word: "Hack de estudo", alt: 'Use "tecnica" ou "estrategia".' },
  ],
  tones: [
    { left: "Formal", right: "Conversational", pos: 55 },
    { left: "Dense", right: "Clear", pos: 72 },
    { left: "Rigid", right: "Adaptive", pos: 58 },
    { left: "Distant", right: "Present", pos: 65 },
    { left: "Decorative", right: "Operational", pos: 75 },
  ],
  closing:
    "O EMR fala como um preceptor confiavel: direto, claro e focado no resultado. Orienta sem criar dependencia.",
} as const

export const STARTER_VOICE_SYSTEM = {
  system: {
    title: "Clinical Voice",
    subtitle: "The evidence layer",
    traits: ["Precise", "Evidence-based", "Reliable"],
    bullets: [
      "Comunica com base em dados e resultados reais.",
      "Traduz complexidade medica em clareza operacional.",
      "Funciona em plataforma, material didatico e interface.",
    ],
    where: "Platform UI, study materials, token specs, data displays",
  },
  operator: {
    title: "Mentor Voice",
    subtitle: "The guidance layer",
    traits: ["Warm", "Strategic", "Motivating"],
    bullets: [
      "Explica o caminho com empatia e experiencia.",
      "Mostra o progresso antes de apontar o gap.",
      "Ajuda o aluno a encontrar seu ritmo ideal.",
    ],
    where: "Onboarding, mentoria, feedback, orientacao",
  },
  creatorFrame:
    "Quando o sistema fala, ele reduz duvida com evidencia. Quando o mentor fala, ele transforma ansiedade em direcao acionavel.",
} as const

export const STARTER_TEAM_ROLES = [
  {
    initials: "BK",
    name: "BRUNO KOSMINSKY",
    role: "Founder & Medical Director",
    bio: "Define a metodologia, os padroes de qualidade e a direcao pedagogica do EMR.",
    photo: "/starter/portrait-systems.svg",
  },
  {
    initials: "ED",
    name: "EDUCATION LEAD",
    role: "Content Architecture",
    bio: "Organiza conteudo por banca, especialidade e nivel de complexidade para maximizar aprovacao.",
    photo: "/starter/portrait-creative.svg",
  },
] as const

export const STARTER_TEAM_DYNAMIC = {
  title: "METODO + CONTEUDO.",
  description:
    "Uma frente garante a metodologia e o acompanhamento. A outra garante o conteudo estruturado e atualizado. Juntas, elas transformam preparacao em resultado.",
  formula: "METHOD + CONTENT = APPROVAL",
} as const

export const STARTER_SLIDE_TEAM_MEMBERS = [
  { name: "Bruno Kosminsky", role: "FOUNDER & MEDICAL DIRECTOR", initials: "BK" },
  { name: "Education Lead", role: "CONTENT ARCHITECTURE", initials: "ED" },
  { name: "Product Lead", role: "PLATFORM EXPERIENCE", initials: "PL" },
  { name: "Growth Lead", role: "STUDENT ACQUISITION", initials: "GL" },
] as const

export const STARTER_VISUAL_GALLERY = [
  "/starter/gallery-01.svg",
  "/starter/gallery-02.svg",
  "/starter/gallery-03.svg",
  "/starter/gallery-04.svg",
] as const

export const STARTER_PORTFOLIO_WORKS = [
  { title: "PREPARATORIO CLINICA MEDICA", tag: "COURSE LAUNCH", img: "/starter/gallery-01.svg" },
  { title: "SIMULADOS POR BANCA", tag: "ASSESSMENT SYSTEM", img: "/starter/gallery-02.svg" },
  { title: "MENTORIA INDIVIDUAL", tag: "COACHING PROGRAM", img: "/starter/gallery-03.svg" },
] as const

export const STARTER_MOTION_LABELS = {
  wordmark: "EMR",
  tagline: STARTER_BRAND_MANIFESTO.brandLine.toLowerCase(),
  loaderStatus: "Loading EMR",
} as const

export const GUIDELINES_PAGE_CONTENT = {
  headerBanner: {
    navLeft: "EU MEDICO RESIDENTE",
    navCenter: "BRAND GUIDELINES",
    navRightPrefix: "V1.0 //",
    eyebrow: "O DOCUMENTO MESTRE.",
    description:
      "ORGANIZANDO PREPARACAO, CONTEUDO E METODOLOGIA NUM SISTEMA VISUAL UNICO. DESENHADO PARA EDUCACAO MEDICA.",
    footer: {
      left: "Section 01",
      center: "Identity System",
      right: CURRENT_YEAR,
    },
  },
  tickerRow: {
    items: [
      "EMR",
      "Brand Identity System",
      "v1.0",
      "Design Tokens",
      "Pattern Library",
      "Motion System",
    ],
    speed: 25,
  },
  typographyPanel: {
    header: { label: "TYPOGRAPHY", concept: "Type System", num: "02" },
    intro: {
      lead: "Hello, I'm",
      highlight: "Poppins",
      description:
        "The primary typeface for EMR. A versatile geometric sans-serif optimized for medical education interfaces, from data-dense dashboards to editorial content.",
    },
    titleLines: ["Poppins", "Typeface"],
    characterSetLines: [
      "abcdefghijklmnopqrstuvwxyz",
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      "0123456789!@#$%^&*()_+",
    ],
    metaLines: ["Display: Poppins 800", "Mono: IBM Plex Mono 500"],
    weightLabels: [
      { label: "THIN", highlight: true },
      { label: "REG", highlight: false },
      { label: "BOLD", highlight: false },
      { label: "BLACK", highlight: false },
    ],
    specimen: {
      weightLabel: "WEIGHT: 300 // THIN",
      glyph: "Aa",
      pangram: "The quick brown fox jumps over the lazy dog.",
      characterLines: [
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        "abcdefghijklmnopqrstuvwxyz",
        "0123456789 !@#$%&*()",
      ],
      note: "O metodo e a seta. A aprovacao e sua. Do estudo ao resultado em passos claros.",
    },
    footer: {
      left: "Brand Guidelines",
      center: "Typography System",
      right: "01",
    },
  },
  colorPalettePanel: {
    header: { label: "COLOR PALETTE", concept: "Core Identity", num: "03" },
    fixedColors: [
      {
        name: "VOID DARK",
        hex: "var(--bb-dark)",
        bg: "var(--bb-dark)",
        textColor: "var(--bb-cream)",
        rgb: "Theme dark",
        cmyk: "Theme token",
      },
      {
        name: "SURFACE",
        hex: "var(--bb-surface)",
        bg: "var(--bb-surface)",
        textColor: "var(--bb-cream)",
        rgb: "Theme surface",
        cmyk: "Theme token",
      },
      {
        name: "WARM WHITE",
        hex: "var(--bb-warm-white)",
        bg: "var(--bb-warm-white)",
        textColor: "var(--bb-dark)",
        rgb: "Theme white",
        cmyk: "Theme token",
      },
    ],
    footer: {
      left: "Color Space",
      center: "Restricted Palette",
      right: "02",
    },
  },
  logoConstructionPanel: {
    header: { label: "LOGO CONSTRUCTION", concept: "Logo Metrics", num: "04" },
    safeSpaceLabel: "Safe Space (x)",
    footer: {
      left: "Brand Hierarchy",
      center: "Construction Grid",
      right: "03",
    },
  },
  manifestoPanel: {
    header: { label: "THE MANIFESTO", concept: "Core Belief", num: "05" },
    quoteLines: [
      STARTER_BRAND_MANIFESTO.paragraphs[0],
      STARTER_BRAND_MANIFESTO.brandLine.toUpperCase(),
    ],
    bodyParagraphs: STARTER_BRAND_MANIFESTO.paragraphs.slice(1),
    footer: {
      left: "Core Belief",
      center: "Manifesto",
      right: "04",
    },
  },
  symbolsPanel: {
    header: { label: "SYMBOLS & MEANING", concept: "Glyphs", num: "06" },
    symbols: [
      {
        key: "stethoscope",
        title: STARTER_VISUAL_SYMBOLS[0].title.toUpperCase(),
        description: STARTER_VISUAL_SYMBOLS[0].description,
      },
      {
        key: "path",
        title: STARTER_VISUAL_SYMBOLS[1].title.toUpperCase(),
        description: STARTER_VISUAL_SYMBOLS[1].description,
      },
    ],
    footer: {
      left: "Symbol Library",
      center: "Visual Language",
      right: "05",
    },
  },
  namingFlowPanel: {
    header: { label: "NAMING & CONCEPT FLOW", concept: "Semantics", num: "07" },
    items: STARTER_SYMBOL_FLOW.map((s, i) => ({
      letter: s.char,
      color: s.color,
      borderColor: s.color,
      title: s.label.toUpperCase(),
      description: STARTER_NAMING_SYSTEM.items[i].desc,
    })),
    footer: {
      left: "Concept Architecture",
      center: "Semantic Flow",
      right: "06",
    },
  },
  positioningPanel: {
    header: { label: "POSITIONING", concept: "Strategy", num: "08" },
    cards: [
      {
        label: STARTER_POSITIONING_SYSTEM.cards[0].label,
        title: STARTER_POSITIONING_SYSTEM.cards[0].title,
        description: STARTER_POSITIONING_SYSTEM.cards[0].desc,
        variant: "default",
      },
      {
        label: STARTER_POSITIONING_SYSTEM.cards[1].label,
        title: STARTER_POSITIONING_SYSTEM.cards[1].title,
        description: STARTER_POSITIONING_SYSTEM.cards[1].desc,
        variant: "accent",
      },
      {
        label: STARTER_POSITIONING_SYSTEM.cards[2].label,
        title: STARTER_POSITIONING_SYSTEM.cards[2].title,
        description: STARTER_POSITIONING_SYSTEM.cards[2].desc,
        variant: "surface",
      },
    ],
    footer: {
      left: "Brand Position",
      center: "Market Strategy",
      right: "07",
    },
  },
  archetypesPanel: {
    header: { label: "ARCHETYPES", concept: "DNA", num: "09" },
    items: STARTER_ARCHETYPE_SYSTEM.archetypes.map((a) => ({
      label: a.label,
      pct: a.pct,
      color: a.color,
      description: a.quote,
    })),
    closingLine: STARTER_ARCHETYPE_SYSTEM.analogy,
    footer: {
      left: "Brand Archetypes",
      center: "Personality Core",
      right: "08",
    },
  },
  evidencePanel: {
    header: {
      label: "EVIDENCE & RESULTS",
      concept: "Proof",
      num: "10",
    },
    stats: STARTER_EVIDENCE_STATS.slice(0, 4).map((s) => ({
      value: s.value,
      label: s.label,
      description: s.desc,
      source: s.source,
      accent: "highlight" in s ? Boolean(s.highlight) : false,
    })),
    footer: {
      left: "Validated Results",
      center: "Real Evidence",
      right: "09",
    },
  },
  narrativePanel: {
    header: { label: "THE NARRATIVE", concept: "Student Journey", num: "11" },
    steps: STARTER_JOURNEY_STEPS.map((s) => ({
      num: s.num,
      title: s.title,
      description: s.desc,
    })),
    footer: {
      left: "Story Arc",
      center: "Transformation",
      right: "10",
    },
  },
  voicesPanel: {
    header: { label: "VOICES", concept: "Testimonials", num: "12" },
    testimonials: STARTER_TESTIMONIALS.slice(0, 5).map((t) => ({
      quote: `"${t.quote}"`,
      author: `-- ${t.author}`,
    })),
    footer: {
      left: "Real Voices",
      center: "Social Proof",
      right: "11",
    },
  },
  personalityPanel: {
    header: { label: "PERSONALITY", concept: "Traits", num: "13" },
    intro: {
      lead: STARTER_ARCHETYPE_SYSTEM.analogy.split(",")[0] + ",",
      highlight: "Preceptor",
      description:
        "confiavel, presente, focado no resultado do aluno e que nao faz por voce, mas revela o caminho.",
    },
    traits: STARTER_PERSONALITY_SYSTEM.traits.map((t, i) => ({
      trait: t.trait,
      description: t.desc,
      variant: i === 0 ? "dark-accent" : i < 3 ? "surface" : "dark",
    })),
    vocabulary: {
      title: "BRAND VOCABULARY",
      filled: STARTER_PERSONALITY_SYSTEM.vocabFilled.slice(0, 4),
      normal: STARTER_PERSONALITY_SYSTEM.vocabNormal,
      bannedTitle: "BAN LIST (Never Use)",
      banned: STARTER_PERSONALITY_SYSTEM.vocabBanned,
    },
    footer: {
      left: "Personality",
      center: "Vocabulary",
      right: "12",
    },
  },
  dualVoicePanel: {
    header: { label: "DUAL VOICE", concept: "Voices", num: "14" },
    brandVoice: {
      title: "EMR",
      subtitle: STARTER_VOICE_SYSTEM.system.subtitle.toUpperCase(),
      tags: STARTER_VOICE_SYSTEM.system.traits,
      bullets: STARTER_VOICE_SYSTEM.system.bullets,
    },
    founderVoice: {
      title: "BRUNO",
      subtitle: STARTER_VOICE_SYSTEM.operator.subtitle.toUpperCase(),
      tags: STARTER_VOICE_SYSTEM.operator.traits,
      bullets: STARTER_VOICE_SYSTEM.operator.bullets,
    },
    footer: {
      left: "Voice Strategy",
      center: "Brand vs Founder",
      right: "13",
    },
  },
} as const
