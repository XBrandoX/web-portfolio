import type { Locale } from '../i18n/locales';

type LText = Partial<Record<Locale, string>> & { en: string };

export const hubData = {
  codename: 'BRANDO · V1',
  archetype: {
    en: 'Photographer & Systems Consultant',
    es: 'Fotógrafo y Consultor de Sistemas',
    eu: 'Argazkilaria eta Sistema Aholkularia',
    ja: 'フォトグラファー & システムコンサルタント',
    zh: '摄影师 & 系统顾问',
    ko: '포토그래퍼 & 시스템 컨설턴트',
  } satisfies LText,

  bio: {
    en: 'I balance analytical engineering by day with visual storytelling after hours — traveling through quiet landscapes, documenting conventions and cosplay craft, framing anime figures under studio light, and hunting compositions inside stylized game worlds.',
    es: 'Equilibro la ingeniería analítica durante el día con la narrativa visual el resto del tiempo: paisajes tranquilos, eventos y cosplay, fotografía de figuras en estudio y composiciones virtuales dentro de videojuegos.',
    eu: 'Egunez ingeniaritza analitikoa eta gainerakoan istorio bisualak uztartzen ditut: paisaia lasaiak, ekitaldiak eta cosplay-a, estudioan argazkitutako figurak eta bideojokoetako argazkilaritza birtuala.',
    ja: '日中はシステム設計とコンサルティングに取り組み、オフの時間は風景やイベント・コスプレ、フィギュアのスタジオ撮影、そしてゲーム世界のバーチャルフォトグラフィーで光と構図を追求しています。',
    zh: '白天专注系统工程与技术咨询，业余时间用镜头记录静谧风光、漫展与 Cosplay、棚拍手办，并在风格化游戏世界中探索虚拟摄影构图。',
    ko: '낮에는 시스템 엔지니어링과 컨설팅을, 나머지 시간에는 풍경, 행사와 코스프레, 스튜디오 피규어 촬영, 그리고 게임 속 버추얼 포토그래피로 빛과 구도를 기록합니다.',
  } satisfies LText,

  specs: [
    { key: 'ARCH', label: 'Primary Canvas', value: 'Light Minimal' },
    { key: 'MODE', label: 'View Priority', value: 'Mobile-First' },
    { key: 'I18N', label: 'Locales', value: '6 (ES/EU/EN/JA/ZH/KO)' },
    { key: 'HOST', label: 'Delivery', value: 'Static SSG + CDN' },
  ],

  gear: [
    { slot: 'BODY', name: 'Mirrorless Camera Body (Full-Frame / APS-C)', detail: 'Editable in src/data/hub.ts' },
    { slot: 'PRIME', name: '35mm / 50mm f/1.8', detail: 'Street, cosplay & portraits' },
    { slot: 'ZOOM', name: '70–200mm / Macro', detail: 'Wildlife, events & anime figures' },
    { slot: 'VP', name: 'Photo Mode & ReShade Pipeline', detail: 'In-game virtual photography' },
  ],

  disciplines: [
    { tag: 'landscape', score: 92 },
    { tag: 'street', score: 88 },
    { tag: 'cosplay', score: 90 },
    { tag: 'figure', score: 82 },
    { tag: 'vp', score: 94 },
    { tag: 'wildlife', score: 76 },
  ],
};
