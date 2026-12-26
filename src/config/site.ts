/**
 * Central site configuration.
 * Public profile and contact links.
 */
export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  /** Used for <title>, Open Graph, structured data and the footer. */
  name: string;
  /** Oversized hero display lines — keep to 1–2 short words per line. */
  displayLines: [string, string];
  role: string;
  location: string;
  availability: string;
  description: string;
  contact: SocialLink;
  url: string;
  title: string;
  socials: SocialLink[];
  /** Shown in the site footer. */
  copyright: string;
}

export const site: SiteConfig = {
  name: 'Saivarshith Mitukula',
  displayLines: ['Saivarshith', 'Mitukula'],
  role: 'Electrical & Electronics Engineering',
  location: 'Surathkal, India',
  availability: 'NITK Surathkal',
  description: 'I study electrical and electronics engineering at NITK Surathkal. My work spans RISC-V processors, CMOS circuits and power electronics.',
  contact: { label: 'saivarshith.mitukula@gmail.com', href: 'mailto:saivarshith.mitukula@gmail.com' },
  url: 'https://saivarshithm.dev',
  title: 'Saivarshith Mitukula — Digital VLSI & Power Electronics',
  socials: [
    { label: 'GitHub', href: 'https://github.com/saivarshithm' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/saivarshithmitukula' },
    { label: 'Instagram', href: 'https://instagram.com/saivarshithm' },
    { label: 'X', href: 'https://x.com/Saivarshithm' },
    { label: 'ORCID', href: 'https://orcid.org/0009-0007-7773-7587' },
  ],
  copyright: '© 2026 Saivarshith Mitukula',
};
