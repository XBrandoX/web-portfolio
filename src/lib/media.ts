import { siteConfig, withBase } from '../config/site';
import type { Locale } from '../i18n/locales';

export type ContentType = 'photo' | 'video' | 'essay' | 'note';

export interface PhotoVariants {
  /** Compact thumbnail (Instagram grid / low bandwidth) */
  thumb: string;
  /** Standard editorial grid derivative */
  grid: string;
  /** Full lightbox view derivative (still optimized WebP/AVIF, never raw) */
  full: string;
}

export interface PhotoMeta {
  date: string;
  location?: string;
  camera?: string;
  lens?: string;
  settings?: string;
  game?: string;
  credits?: string;
  series?: string;
}

/**
 * Source data model for every work in the archive.
 * Built for combinable multi-tag queries and future content types.
 */
export interface PhotoItem {
  id: string;
  slug: string;
  type: ContentType;
  tags: string[];
  categoryHint?: string;
  aspectRatio: string;
  variants: PhotoVariants;
  title: Record<Locale, string>;
  captions: Record<Locale, string>;
  alt: Record<Locale, string>;
  meta: PhotoMeta;
  /** Subtle series-level watermark overlay (recommended for portraits & cosplay) */
  watermark?: boolean;
  featured?: boolean;
  /** Internal build-time field ONLY — stripped before client serialization */
  consentVerified?: boolean;
  /** Optional internal log reference ID — stripped before client serialization */
  consentLogRef?: string;
}

/** Public-safe photo representation delivered to client scripts */
export type PublicPhotoItem = Omit<PhotoItem, 'consentVerified' | 'consentLogRef'>;

/**
 * Resolves a media variant path against an external CDN when configured,
 * falling back to the site's base-prefixed local path (e.g. lightweight demo SVGs).
 */
export function resolveMediaUrl(variantPath: string): string {
  if (/^https?:\/\//i.test(variantPath) || variantPath.startsWith('data:')) {
    return variantPath;
  }
  if (siteConfig.mediaBaseUrl) {
    return `${siteConfig.mediaBaseUrl}/${variantPath.replace(/^\/+/, '')}`;
  }
  return withBase(variantPath);
}

/**
 * Strips non-public internal metadata (such as consent verification tracking)
 * and resolves CDN URLs before passing items into client-side scripts or JSON.
 */
export function toPublicPhoto(item: PhotoItem): PublicPhotoItem {
  const { consentVerified: _cv, consentLogRef: _cr, variants, ...rest } = item;
  return {
    ...rest,
    variants: {
      thumb: resolveMediaUrl(variants.thumb),
      grid: resolveMediaUrl(variants.grid),
      full: resolveMediaUrl(variants.full),
    },
  };
}
