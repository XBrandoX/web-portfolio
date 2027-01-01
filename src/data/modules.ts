export type ModuleId = 'gallery' | 'cv' | 'hub' | 'contact' | 'video' | 'notes';
export type ModuleStatus = 'active' | 'planned';

export interface ModuleSlot {
  id: ModuleId;
  index: string;
  /** Relative path under /[locale]/ */
  route: string;
  status: ModuleStatus;
  /** Key prefix in src/i18n/ui.ts (`nav.<key>`, `module.<key>.*`) */
  labelKey: ModuleId;
  /** Shown in primary mobile dock (keep compact: 4 items max) */
  mobilePrimary: boolean;
  /** Geometric glyph shape for the Character Build node indicator */
  glyph: 'aperture' | 'terminal' | 'cube' | 'mail' | 'film' | 'file';
}

export const MODULE_SLOTS: ModuleSlot[] = [
  {
    id: 'gallery',
    index: '01',
    route: '',
    status: 'active',
    labelKey: 'gallery',
    mobilePrimary: true,
    glyph: 'aperture',
  },
  {
    id: 'cv',
    index: '02',
    route: 'cv/',
    status: 'active',
    labelKey: 'cv',
    mobilePrimary: true,
    glyph: 'terminal',
  },
  {
    id: 'hub',
    index: '03',
    route: 'hub/',
    status: 'active',
    labelKey: 'hub',
    mobilePrimary: true,
    glyph: 'cube',
  },
  {
    id: 'contact',
    index: '04',
    route: 'contact/',
    status: 'active',
    labelKey: 'contact',
    mobilePrimary: true,
    glyph: 'mail',
  },
  {
    id: 'video',
    index: '05',
    route: 'video/',
    status: 'planned',
    labelKey: 'video',
    mobilePrimary: false,
    glyph: 'film',
  },
  {
    id: 'notes',
    index: '06',
    route: 'notes/',
    status: 'planned',
    labelKey: 'notes',
    mobilePrimary: false,
    glyph: 'file',
  },
];
