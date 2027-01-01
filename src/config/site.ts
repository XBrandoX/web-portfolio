export const siteConfig = {
  author: 'Brando',
  handle: '@brando.frames',
  siteName: 'Brando — Visual & Systems Archive',
  location: 'Basque Country · ES',
  email: 'hello@example.com',
  watermarkText: '© Brando · @brando.frames',
  mediaBaseUrl: (import.meta.env.PUBLIC_MEDIA_BASE_URL ?? '').replace(/\/+$/, ''),
  model3dUrl: (import.meta.env.PUBLIC_MODEL_3D_URL ?? '').trim(),
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@brando.frames',
      url: 'https://instagram.com/',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'XBrandoX',
      url: 'https://github.com/XBrandoX',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/brando',
      url: 'https://linkedin.com/',
    },
    {
      id: 'x',
      label: 'X / Twitter',
      handle: '@brando_frames',
      url: 'https://x.com/',
    },
  ],
} as const;

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
