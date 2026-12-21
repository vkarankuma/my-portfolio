export type AppRoute = 'home' | 'about';

export const SITE_URL = 'https://my-portfolio-chi-beryl-ebjo6a6opq.vercel.app';
export const SITE_NAME = 'Karan Vishwakarma';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT =
  'Karan Vishwakarma — B.Tech Computer Science & Engineering (AI & ML) Student Portfolio at Swami Vivekananda Institute of Technology';

export const GITHUB_PROFILE_URL = 'https://github.com/vkarankuma';
export const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/karan-vishwakarma-12445234b';
export const ECOVOICE_REPO_URL = 'https://github.com/vkarankuma/Eco_Voice';
export const ECOVOICE_DEMO_URL = 'https://youtu.be/SZ1MVsADla0?si=P2iGoY4Vn8Bumk-X';

export interface RouteSeoMeta {
  route: AppRoute;
  path: string;
  canonicalUrl: string;
  title: string;
  description: string;
  ogType: 'website' | 'profile';
}

export const ROUTE_SEO: Record<AppRoute, RouteSeoMeta> = {
  home: {
    route: 'home',
    path: '/',
    canonicalUrl: `${SITE_URL}/`,
    title: 'Karan Vishwakarma — B.Tech CSE (AI & ML) Portfolio',
    description:
      'Portfolio of Karan Vishwakarma, B.Tech CSE (AI & ML) student at Swami Vivekananda Institute of Technology. Explore EcoVoice, MediNova research, and skills.',
    ogType: 'website',
  },
  about: {
    route: 'about',
    path: '/about',
    canonicalUrl: `${SITE_URL}/about`,
    title: 'About Karan Vishwakarma — CSE (AI & ML) Student',
    description:
      'Learn about Karan Vishwakarma, a B.Tech CSE (AI & ML) student (Class of 2029) at Swami Vivekananda Institute of Technology, his interests, and learning goals.',
    ogType: 'profile',
  },
};

export function getPersonJsonLd() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'Karan Vishwakarma',
    url: `${SITE_URL}/`,
    image: OG_IMAGE_URL,
    description:
      'B.Tech Computer Science and Engineering (AI & ML) undergraduate student at Swami Vivekananda Institute of Technology (expected graduation 2029), interested in artificial intelligence, machine learning, and software engineering fundamentals.',
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Swami Vivekananda Institute of Technology',
    },
    knowsAbout: [
      'Python',
      'C Programming',
      'Data Structures and Algorithms',
      'Artificial Intelligence',
      'Machine Learning',
    ],
    sameAs: [GITHUB_PROFILE_URL, LINKEDIN_PROFILE_URL],
  };
}

export function getWebsiteJsonLd() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'Karan Vishwakarma — Portfolio',
    description: ROUTE_SEO.home.description,
    inLanguage: 'en',
    author: { '@id': `${SITE_URL}/#person` },
    publisher: { '@id': `${SITE_URL}/#person` },
  };
}

export function getStructuredDataForRoute(route: AppRoute) {
  const meta = ROUTE_SEO[route];

  if (route === 'about') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        getPersonJsonLd(),
        getWebsiteJsonLd(),
        {
          '@type': 'ProfilePage',
          '@id': `${SITE_URL}/about#profilepage`,
          url: meta.canonicalUrl,
          name: meta.title,
          description: meta.description,
          inLanguage: 'en',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          mainEntity: { '@id': `${SITE_URL}/#person` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_URL}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'About',
              item: meta.canonicalUrl,
            },
          ],
        },
      ],
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      getPersonJsonLd(),
      getWebsiteJsonLd(),
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: meta.canonicalUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        hasPart: [
          {
            '@type': 'SoftwareSourceCode',
            '@id': `${SITE_URL}/#project-ecovoice`,
            name: 'EcoVoice — Voice-Based Waste Segregation Assistant',
            description:
              'A multilingual, voice-first waste segregation assistant submitted to the Wispr Flow × Scaler India Runs on Voice Grand Finale. Developed primarily with AI-assisted development; Karan Vishwakarma contributed to project setup, configuration, integration, testing, and troubleshooting.',
            codeRepository: ECOVOICE_REPO_URL,
            sameAs: [ECOVOICE_DEMO_URL],
            programmingLanguage: ['Python', 'TypeScript'],
            keywords:
              'voice-first assistant, waste segregation, multilingual, English, Hindi, Telugu, FastAPI, React, Google Gemini API',
            author: { '@id': `${SITE_URL}/#person` },
          },
          {
            '@type': 'CreativeWork',
            '@id': `${SITE_URL}/#project-medinova`,
            name: 'MediNova — AI-Assisted Emergency Triage & Coordination Platform (Research Concept)',
            description:
              'A research and proposal-stage concept exploring AI-assisted ambulance emergency triage and hospital coordination. Not a completed or deployed application. Karan Vishwakarma contributed the idea development and preliminary research.',
            creativeWorkStatus: 'Research and proposal stage (concept only)',
            keywords:
              'emergency triage, ambulance coordination, healthcare technology, applied research concept',
            url: `${SITE_URL}/assets/aistudio/AI-Emergency-Triage-Coordination-Platform-Research-Report_e84b824c.pdf`,
            author: { '@id': `${SITE_URL}/#person` },
          },
        ],
      },
    ],
  };
}
