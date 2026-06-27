// Shared visual language — ported from the Pet Evolution GDD palette so the
// app and the design document stay visually consistent.
export const C = {
  G: '#155e3a', // deep forest green (primary)
  GA: '#dcfce7', // green light
  AM: '#d97706', // amber / gold accent
  AML: '#fef3c7', // amber light
  TL: '#0f766e', // teal secondary
  TLL: '#ccfbf1', // teal light
  RM: '#be123c', // rose / red
  RML: '#ffe4e6', // rose light
  PU: '#6d28d9', // purple
  PUL: '#ede9fe', // purple light
  BG: '#f7faf5', // off-white background
  TX: '#1c1917', // body text
  SM: '#6b7280', // secondary text
  WHITE: '#ffffff',
} as const;

export const RARITY_COLOR = {
  Basic: C.SM,
  Common: C.G,
  Rare: C.TL,
  Legendary: C.AM,
} as const;

export const radius = { sm: 8, md: 12, lg: 16, pill: 999 } as const;
