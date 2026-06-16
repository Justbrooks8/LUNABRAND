// LUNA ACTIVE — Design Tokens
// Single source of truth for all brand values

export const colors = {
  // Global shell — neutral, palette-agnostic
  shell: {
    surface: "#F7F5F2",
    text: "#141414",
    textSecondary: "#8A8885",
    border: "#E0DDD8",
    overlay: "rgba(20, 20, 20, 0.88)",
  },

  // Collection worlds — each owns a surface, text, and accent
  collections: {
    calm: {
      surface: "#EAE8E4",
      text: "#3D3B38",
      accent: "#9DA8A0",
      descriptor: "Stillness. Breath. The space between reps.",
    },
    bliss: {
      surface: "#F2EBE0",
      text: "#2E2419",
      accent: "#C8956A",
      descriptor: "Warmth earned. The golden hour after.",
    },
    pure: {
      surface: "#F8F8F6",
      text: "#141414",
      accent: "#BDBDBD",
      descriptor: "Clean. Precise. Nothing extraneous.",
    },
    balanced: {
      surface: "#E8E2D8",
      text: "#2A2318",
      accent: "#7B8C72",
      descriptor: "Grounded. Rooted. Earth underfoot.",
    },
    serene: {
      surface: "#1E2535",
      text: "#C8CFD8",
      accent: "#4A6FA5",
      descriptor: "Still water. Controlled power. 2AM.",
    },
    essence: {
      surface: "#D8D2C8",
      text: "#1F1C18",
      accent: "#8B7355",
      descriptor: "Stripped to what remains. Raw and honest.",
    },
    eclipse: {
      surface: "#0A0A0A",
      text: "#F4F4F2",
      accent: "#7A1A1A",
      descriptor: "Total dark. Power at rest. The original.",
    },
    desire: {
      surface: "#1A0A0A",
      text: "#F0E8E8",
      accent: "#8B1A1A",
      descriptor: "The edge. Wanting more. Almost.",
    },
  },
} as const;

export const collections = [
  "calm",
  "bliss",
  "pure",
  "balanced",
  "serene",
  "essence",
  "eclipse",
  "desire",
] as const;

export type CollectionName = (typeof collections)[number];

export const typography = {
  display: "Playfair Display, Georgia, serif",
  body: "DM Sans, system-ui, sans-serif",
} as const;

export const easing = {
  standard: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number],
  enter: [0.0, 0.0, 0.2, 1.0] as [number, number, number, number],
  exit: [0.4, 0.0, 1.0, 1.0] as [number, number, number, number],
} as const;

export const duration = {
  fast: 0.2,
  standard: 0.4,
  slow: 0.6,
  xslow: 0.9,
} as const;
