import type { Theme } from '../types';

export type SectionId = 'hero' | 'about' | 'projects' | 'contact';

export interface SectionConfig {
  id: SectionId;
  enabled: boolean;
  /** Colour field applied to the full-bleed section. */
  theme: Theme;
  /** Navigation label; omit from nav by setting navLabel to null. */
  navLabel: string | null;
}

/**
 * Home page composition.
 * Reorder, disable, or change the theme of any section here.
 * Navigation is generated from the enabled, labelled sections in this order.
 */
export const sections: SectionConfig[] = [
  { id: 'hero', enabled: true, theme: 'blue', navLabel: 'Home' },
  { id: 'about', enabled: true, theme: 'dark', navLabel: 'About' },
  { id: 'projects', enabled: true, theme: 'light', navLabel: 'Projects' },
  { id: 'contact', enabled: true, theme: 'blue', navLabel: 'Contact' },
];
