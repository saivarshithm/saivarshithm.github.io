export type Theme = 'blue' | 'dark' | 'light';

export interface ProjectImage {
  /** WebP/AVIF basename inside /images/projects, without extension. */
  name: string;
  alt: string;
  /** Intrinsic aspect ratio used to prevent layout shift. */
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  tool: string;
  /** Short line shown next to the title in the project browser. */
  tagline: string;
  /** Neutral placeholder copy — replace with real project narrative. */
  overview: string;
  role: string;
  highlights: { label: string; value: string }[];
  image: ProjectImage;
  /** Optional external link; omit when there is no live URL. */
  externalUrl?: string;
}

export interface ProjectDetailBlock {
  heading: string;
  body: string;
}
