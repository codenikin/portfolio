
import { getConfig } from './data'
const config = (await getConfig()).data?.config ?? null
const title = config?.seo?.title ?? 'Developer Portfolio'
const description =
  config?.seo?.description ??
  'Personal portfolio showcasing web development projects and experience.'
const SITE_URL = 'https://portfolio.codenik.in'
const personName = config?.seo?.siteOwner ?? 'Your Name'
const personId = `${SITE_URL}/#person`
const websiteId = `${SITE_URL}/#website`

export function buildHomePageSchema({
  url = SITE_URL,
}: {
  url?: string
} = {}) {
  const pageUrl = new URL(url, SITE_URL).href

  return {
    '@context': 'https://schema.org',
    '@graph': [
      // Website
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE_URL,
        name: `${personName} | Portfolio`,
        description,
        publisher: {
          '@id': personId,
        },
        inLanguage: 'en',
      },

      // Person
      {
        '@type': 'Person',
        '@id': personId,
        name: personName,
        url: SITE_URL,
        image: `${SITE_URL}/images/og-image.jpg`,
        jobTitle: 'Freelance Full Stack Developer',
        description,
        knowsAbout: [
          'Astro',
          'JavaScript',
          'TypeScript',
          'React',
          'Node.js',
          'Tailwind CSS',
          'Payload CMS',
          'TinaCMS',
          'Web Development',
          'Frontend Development',
          'Backend Development',
          'Search Engine Optimization',
        ],
        sameAs: [
          'https://github.com/shadowmkj',
          'https://www.linkedin.com/in/milanpramod/',
        ],
      },

      // Homepage
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: {
          '@id': websiteId,
        },
        about: {
          '@id': personId,
        },
        mainEntity: {
          '@id': personId,
        },
        inLanguage: 'en',
      },
    ],
  }
}

