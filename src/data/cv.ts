import type { Locale } from '../i18n/locales';

type LText = Partial<Record<Locale, string>> & { en: string };

export interface ExperienceItem {
  period: string;
  role: LText;
  org: string;
  location: string;
  summary: LText;
  highlights: string[];
}

export interface SkillGroup {
  code: string;
  label: LText;
  items: string[];
}

export interface EducationItem {
  period: string;
  degree: LText;
  institution: string;
}

export interface LanguageItem {
  code: string;
  name: string;
  level: string;
  score: number; // 1–5 visual slot level
}

export const cvData = {
  summary: {
    en: 'Computer Engineer working in technical consulting. I design maintainable architectures, automate cloud delivery pipelines, and bring the same eye for composition and restraint from photography into software interfaces.',
    es: 'Ingeniero informático en consultoría técnica. Diseño arquitecturas mantenibles, automatizo despliegues en la nube y traslado el cuidado por la composición de la fotografía al software.',
    eu: 'Aholkularitza teknikoan diharduen informatikaria. Arkitektura mantengarriak diseinatzen ditut, cloud hedapenak automatizatuz eta argazkilaritzako konposizio-zaintza softwarean aplikatuz.',
    ja: '技術コンサルティングに携わる情報工学エンジニア。保守性の高いアーキテクチャ設計とクラウド基盤の自動化を行い、写真で培った構成力をUIやプロダクト設計にも活かしています。',
    zh: '从事技术咨询的计算机工程师，专注于可维护的系统架构、云交付自动化，并将摄影中的构图与克制感带入数字产品设计。',
    ko: '기술 컨설팅을 수행하는 컴퓨터 엔지니어입니다. 유지보수 가능한 아키텍처와 클라우드 자동화를 설계하며, 사진에서 익힌 구성미를 디지털 제품에 적용합니다.',
  } satisfies LText,

  focusAreas: [
    'Distributed Systems',
    'Cloud & DevOps',
    'Technical Advisory',
    'Web Performance',
    'Data Modeling',
    'Editorial Frontends',
  ],

  experience: [
    {
      period: '2024 — Present',
      role: {
        en: 'Technology Consultant / Software Engineer',
        es: 'Consultor Tecnológico / Ingeniero de Software',
        eu: 'Aholkulari Teknologikoa / Software Ingeniaria',
        ja: 'テクノロジーコンサルタント / ソフトウェアエンジニア',
        zh: '技术顾问 / 软件工程师',
        ko: '기술 컨설턴트 / 소프트웨어 엔지니어',
      },
      org: 'Advisory & Engineering Practice',
      location: 'Basque Country · Hybrid',
      summary: {
        en: 'Delivering architecture reviews, API integrations, and production web platforms for enterprise clients.',
        es: 'Auditorías de arquitectura, integraciones API y plataformas web en producción para clientes empresariales.',
        eu: 'Arkitektura berrikuspenak, API integrazioak eta produkzioko web plataformak enpresa bezeroentzat.',
        ja: '法人クライアント向けにアーキテクチャレビュー、API統合、本番Webプラットフォーム構築を担当。',
        zh: '为企业客户提供架构评审、API 集成与生产级 Web 平台交付。',
        ko: '기업 고객을 대상으로 아키텍처 리뷰, API 통합 및 프로덕션 웹 플랫폼을 구축합니다.',
      },
      highlights: ['TypeScript', 'Cloud Infra', 'CI/CD', 'System Design'],
    },
    {
      period: '2022 — 2024',
      role: {
        en: 'Full-Stack Developer',
        es: 'Desarrollador Full-Stack',
        eu: 'Full-Stack Garatzailea',
        ja: 'フルスタック開発者',
        zh: '全栈开发工程师',
        ko: '풀스택 개발자',
      },
      org: 'Digital Systems Team',
      location: 'Remote / ES',
      summary: {
        en: 'Built internal tooling, automated testing workflows, and high-availability services with strong documentation.',
        es: 'Desarrollo de herramientas internas, pruebas automatizadas y servicios de alta disponibilidad bien documentados.',
        eu: 'Barne tresnak, proba automatizatuak eta dokumentazio argiko erabilgarritasun handiko zerbitzuak.',
        ja: '社内ツール、自動テスト基盤、保守性を重視した高可用性サービスを開発。',
        zh: '构建内部工具、自动化测试流程以及高可用后端服务。',
        ko: '내부 도구, 자동화 테스트 파이프라인 및 고가용성 서비스를 개발했습니다.',
      },
      highlights: ['Python', 'SQL', 'Docker', 'REST APIs'],
    },
  ] satisfies ExperienceItem[],

  skills: [
    {
      code: 'SYS',
      label: {
        en: 'Backend & Systems',
        es: 'Backend y Sistemas',
        eu: 'Backend eta Sistemak',
        ja: 'バックエンド・システム',
        zh: '后端与系统',
        ko: '백엔드 & 시스템',
      },
      items: ['Python', 'TypeScript', 'Node.js', 'SQL / PostgreSQL', 'REST / OpenAPI', 'Linux'],
    },
    {
      code: 'WEB',
      label: {
        en: 'Frontend & Delivery',
        es: 'Frontend y Despliegue',
        eu: 'Frontend eta Hedapena',
        ja: 'フロントエンド・配信',
        zh: '前端与交付',
        ko: '프론트엔드 & 배포',
      },
      items: ['Astro', 'HTML / CSS', 'Responsive UI', 'i18n Routing', 'Web Performance', 'SEO / OG'],
    },
    {
      code: 'OPS',
      label: {
        en: 'Cloud & Tooling',
        es: 'Cloud y Herramientas',
        eu: 'Cloud eta Tresnak',
        ja: 'クラウド・ツール',
        zh: '云与工程工具',
        ko: '클라우드 & 툴링',
      },
      items: ['Git / GitHub Actions', 'Docker', 'Cloudflare / CDN', 'GitHub Pages', 'CI/CD', 'Observability'],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      period: '2018 — 2022',
      degree: {
        en: 'B.Sc. in Computer Engineering',
        es: 'Grado en Ingeniería Informática',
        eu: 'Informatika Ingeniaritzako Gradua',
        ja: '情報工学学士',
        zh: '计算机工程学士',
        ko: '컴퓨터공학 학사',
      },
      institution: 'University / Replace with your institution',
    },
  ] satisfies EducationItem[],

  languages: [
    { code: 'ES', name: 'Español', level: 'Native', score: 5 },
    { code: 'EN', name: 'English', level: 'Professional', score: 4 },
    { code: 'EU', name: 'Euskara', level: 'Regional / Editable', score: 3 },
    { code: 'JA', name: '日本語', level: 'Learning / Editable', score: 2 },
    { code: 'ZH', name: '中文', level: 'Target Locale', score: 1 },
    { code: 'KO', name: '한국어', level: 'Target Locale', score: 1 },
  ] satisfies LanguageItem[],
};
