export interface Collection {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
}

export const collections: Collection[] = [
  {
    slug: 'calm',
    name: 'CALM',
    subtitle: 'Core Everyday Essentials',
    description: 'The foundation of intentional movement. Versatile pieces designed for every aspect of your day—from morning rituals to evening wind-downs.',
    accentColor: '#8a8f94',
    bgColor: '#f5f5f3',
    textColor: '#1a1a1a',
  },
  {
    slug: 'eclipse',
    name: 'ECLIPSE',
    subtitle: 'All Black Collection',
    description: 'Power distilled into darkness. The Eclipse collection channels strength and sophistication through a unified palette of deep, commanding black.',
    accentColor: '#1a1a1a',
    bgColor: '#1a1a1a',
    textColor: '#f0f0ee',
  },
  {
    slug: 'balanced',
    name: 'BALANCED',
    subtitle: 'Earth Tones',
    description: 'Grounded in nature, elevated by design. Earth tones that move with the rhythms of the natural world—warm, rich, and deeply considered.',
    accentColor: '#5a3a24',
    bgColor: '#f0ebe4',
    textColor: '#2a1a0a',
  },
  {
    slug: 'serene',
    name: 'SERENE',
    subtitle: 'Light Neutrals',
    description: 'Clarity in every thread. Light neutrals that breathe with the body and quiet the mind—designed for those who move with calm intention.',
    accentColor: '#c8c4be',
    bgColor: '#fafaf8',
    textColor: '#2a2a2a',
  },
  {
    slug: 'bliss',
    name: 'BLISS',
    subtitle: 'Summer Collection',
    description: 'Movement in the warmth of light. The Bliss collection captures the energy of summer—bright, alive, and built for days in motion.',
    accentColor: '#d47a3a',
    bgColor: '#fdf5ee',
    textColor: '#1a1a1a',
  },
  {
    slug: 'pure',
    name: 'PURE',
    subtitle: 'Cool Blues',
    description: 'Clarity as a state of being. Cool, considered blues that mirror the calm of open water and the focus of true presence.',
    accentColor: '#1a3a8a',
    bgColor: '#eef2f8',
    textColor: '#0a1a3a',
  },
  {
    slug: 'essence',
    name: 'ESSENCE',
    subtitle: 'Greens',
    description: 'Life in motion. The Essence collection draws from the vitality of nature—deep, grounding greens that anchor performance to purpose.',
    accentColor: '#5a6b4a',
    bgColor: '#f0f2ee',
    textColor: '#1a2a0a',
  },
  {
    slug: 'desire',
    name: 'DESIRE',
    subtitle: 'Garnet Red Collection',
    description: 'Intensity with intention. Rich garnet tones that speak to ambition, passion, and the relentless pursuit of more.',
    accentColor: '#7a1a24',
    bgColor: '#f5eeed',
    textColor: '#1a0a0a',
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find(c => c.slug === slug);
}
