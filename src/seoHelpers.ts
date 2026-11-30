import { BLOG_POSTS, type BlogPost } from './blogData';

export const SITE_URL = 'https://lifestats.online';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-lifestats.webp`;
export const PUBLISHER_LOGO = `${SITE_URL}/images/logo-lifestats.webp`;

export const DEFAULT_KEYWORDS =
  'Life stats, Life calculator, life stats calculator, my life calculator, human life calculator, human life stats, days alive calculator, seconds alive calculator, how long have I been alive, age in seconds calculator, days since birth, biological age calculator, longevity stats';

export const HOME_FAQS = [
  {
    question: 'How accurate is the Life Stats Calculator?',
    answer:
      'Our calculator uses standard biological and lifestyle averages (like heart rate, sleep patterns, and life expectancy) to provide estimates. While highly personalized based on your birth date, these are statistical projections meant for mindfulness and reflection.',
  },
  {
    question: "What is the '10,000 Days Milestone'?",
    answer:
      "The 10,000-day milestone occurs when you are approximately 27.4 years old. It's a significant numerical milestone in your life journey that many people use as a moment for deep reflection.",
  },
  {
    question: 'How do you calculate life expectancy?',
    answer:
      'By default, we use a global average of 80 years. However, life expectancy varies by region, lifestyle, and genetics. You can use our tool to visualize how your time is allocated regardless of the total duration.',
  },
  {
    question: 'Is my data private?',
    answer:
      'Absolutely. All calculations are performed locally in your browser. We do not store your birth date or any personal statistics on our servers.',
  },
  {
    question: 'Can I share my results?',
    answer:
      "Yes! Use the 'Share Stats' button on your dashboard to share your unique life journey with friends and family on social media.",
  },
];

export const AUTHOR_PROFILE = {
  name: 'LifeStats Editorial Team',
  role: 'Data & Longevity Research Desk',
  bio: 'LifeStats Editorial compiles and verifies demographic, vital-statistics, and physiological data from primary public sources including the CDC National Center for Health Statistics (NCHS), World Health Organization (WHO), United Nations World Population Prospects, and the U.S. Bureau of Labor Statistics.',
  url: `${SITE_URL}/about`,
};

export function getCoverImageForPost(post: Pick<BlogPost, 'slug' | 'tags'>): string {
  const haystack = `${post.slug} ${post.tags.join(' ')}`.toLowerCase();
  if (
    haystack.includes('us-life-expectancy') ||
    haystack.includes('american-male') ||
    haystack.includes('life-stats') ||
    haystack.includes('world') ||
    haystack.includes('country') ||
    haystack.includes('people') ||
    haystack.includes('population') ||
    haystack.includes('cdc')
  ) {
    return '/images/covers/global.webp';
  }
  if (
    haystack.includes('heart') ||
    haystack.includes('breath') ||
    haystack.includes('biological') ||
    haystack.includes('longevity') ||
    haystack.includes('health') ||
    haystack.includes('water') ||
    haystack.includes('eye') ||
    haystack.includes('blink') ||
    haystack.includes('hair') ||
    haystack.includes('sneeze') ||
    haystack.includes('swallow') ||
    haystack.includes('crying')
  ) {
    return '/images/covers/health.webp';
  }
  if (
    haystack.includes('phone') ||
    haystack.includes('screen') ||
    haystack.includes('digital') ||
    haystack.includes('work') ||
    haystack.includes('office') ||
    haystack.includes('earnings') ||
    haystack.includes('finance') ||
    haystack.includes('productivity') ||
    haystack.includes('speaking') ||
    haystack.includes('words')
  ) {
    return '/images/covers/digital.webp';
  }
  if (
    haystack.includes('sleep') ||
    haystack.includes('dream') ||
    haystack.includes('yawn') ||
    haystack.includes('walk') ||
    haystack.includes('food') ||
    haystack.includes('meal') ||
    haystack.includes('coffee') ||
    haystack.includes('habit') ||
    haystack.includes('weekend') ||
    haystack.includes('laugh') ||
    haystack.includes('book') ||
    haystack.includes('commut') ||
    haystack.includes('driv') ||
    haystack.includes('tv') ||
    haystack.includes('wait')
  ) {
    return '/images/covers/lifestyle.webp';
  }
  return '/images/covers/time.webp';
}

export function extractFaqsFromMarkdown(content: string): { question: string; answer: string }[] {
  const faqHeadingMatch = content.match(/^##\s+(?:Frequently Asked Questions|FAQ).*$/im);
  if (!faqHeadingMatch || faqHeadingMatch.index === undefined) return [];

  const afterHeading = content.slice(faqHeadingMatch.index + faqHeadingMatch[0].length);
  const nextSectionMatch = afterHeading.match(/\n##\s+[^#]/);
  const faqSection = nextSectionMatch && nextSectionMatch.index !== undefined
    ? afterHeading.slice(0, nextSectionMatch.index)
    : afterHeading;

  const qaList: { question: string; answer: string }[] = [];
  const questionRegex = /^###\s+(.+?)\n([\s\S]*?)(?=\n###\s+|\n---|\s*$)/gm;
  let match: RegExpExecArray | null;

  while ((match = questionRegex.exec(faqSection)) !== null) {
    const rawQuestion = match[1].replace(/\*\*/g, '').trim();
    const rawAnswer = match[2]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\*\*/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (rawQuestion.length > 5 && rawAnswer.length > 10) {
      qaList.push({ question: rawQuestion, answer: rawAnswer });
    }
  }

  return qaList;
}

export function getPostFaqs(post: BlogPost): { question: string; answer: string }[] {
  if (post.faqSchema && post.faqSchema.length > 0) {
    return post.faqSchema;
  }
  return extractFaqsFromMarkdown(post.content);
}

function safeIsoDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  return isNaN(parsed.getTime()) ? '2026-11-27T00:00:00.000Z' : parsed.toISOString();
}

export interface RouteSeoMetadata {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string | null;
  ogImage: string;
  ogType: 'website' | 'article';
  robots: string;
  jsonLd: Record<string, unknown>;
}

export function buildRouteMetadata(pathname: string): RouteSeoMetadata {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const fullUrl = `${SITE_URL}${cleanPath}`;

  if (cleanPath === '/') {
    return {
      title: 'Life Stats Calculator: How Long Have I Been Alive? | Days Alive & Biological Age',
      description:
        'Calculate your exact life statistics with LifeStats. Discover how many days, seconds, and hours you have lived, heartbeats, biological age, and life milestones.',
      keywords: DEFAULT_KEYWORDS,
      canonicalUrl: `${SITE_URL}/`,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: 'Life Stats Calculator',
            description: 'Advanced tool to calculate your life in days, seconds, heartbeats, and biological age.',
            publisher: {
              '@type': 'Organization',
              name: 'LifeStats',
              url: `${SITE_URL}/`,
              logo: { '@type': 'ImageObject', url: PUBLISHER_LOGO },
            },
          },
          {
            '@type': 'SoftwareApplication',
            name: 'Life Stats Calculator',
            url: `${SITE_URL}/`,
            operatingSystem: 'Any',
            applicationCategory: 'UtilityApplication',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          {
            '@type': 'FAQPage',
            '@id': `${SITE_URL}/#faq`,
            mainEntity: HOME_FAQS.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          },
        ],
      },
    };
  }

  if (cleanPath === '/blog') {
    return {
      title: 'LifeStats Insights & Longevity Guides | Data, Health & Time Articles',
      description:
        `Explore ${BLOG_POSTS.length} research-backed articles on life expectancy, CDC vital statistics, biological age, heartbeats, and making every day count.`,
      keywords: 'life stats blog, life expectancy data, longevity guides, CDC life statistics, biological age articles',
      canonicalUrl: `${SITE_URL}/blog`,
      ogImage: `${SITE_URL}/images/covers/global.webp`,
      ogType: 'website',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${SITE_URL}/blog#webpage`,
            url: `${SITE_URL}/blog`,
            name: 'LifeStats Insights & Longevity Guides',
            description: `Explore ${BLOG_POSTS.length} data-backed articles on life expectancy, longevity, and personal time analytics.`,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
            ],
          },
        ],
      },
    };
  }

  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.slice('/blog/'.length);
    const post = BLOG_POSTS.find((p) => p.slug === slug);
    if (post) {
      const resolvedTitle = post.seoTitle || `${post.title} | Life Stats Calculator`;
      const resolvedDescription = (post.metaDescription || post.excerpt).slice(0, 160);
      const coverPath = getCoverImageForPost(post);
      const coverUrl = `${SITE_URL}${coverPath}`;
      const faqs = getPostFaqs(post);

      const graphNodes: Record<string, unknown>[] = [
        {
          '@type': post.schemaType || 'Article',
          '@id': `${fullUrl}#article`,
          isPartOf: { '@type': 'WebPage', '@id': fullUrl },
          headline: post.title,
          description: resolvedDescription,
          datePublished: safeIsoDate(post.date),
          dateModified: safeIsoDate(post.date),
          mainEntityOfPage: fullUrl,
          author: {
            '@type': 'Organization',
            name: AUTHOR_PROFILE.name,
            description: AUTHOR_PROFILE.bio,
            url: AUTHOR_PROFILE.url,
          },
          publisher: {
            '@type': 'Organization',
            name: 'Life Stats Calculator',
            url: `${SITE_URL}/`,
            logo: { '@type': 'ImageObject', url: PUBLISHER_LOGO },
          },
          image: coverUrl,
          keywords: post.keywords.join(', '),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${fullUrl}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
            { '@type': 'ListItem', position: 3, name: post.title, item: fullUrl },
          ],
        },
      ];

      if (faqs.length > 0) {
        graphNodes.push({
          '@type': 'FAQPage',
          '@id': `${fullUrl}#faq`,
          mainEntity: faqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        });
      }

      return {
        title: resolvedTitle,
        description: resolvedDescription,
        keywords: post.keywords.join(', '),
        canonicalUrl: fullUrl,
        ogImage: coverUrl,
        ogType: 'article',
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        jsonLd: { '@context': 'https://schema.org', '@graph': graphNodes },
      };
    }
  }

  const staticPages: Record<string, { title: string; description: string; breadcrumbName: string }> = {
    '/about': {
      title: 'About Us - LifeStats Calculator & Editorial Methodology',
      description:
        'Learn about LifeStats (lifestats.online), our chronological and biological life-statistics engine, public CDC and UN data methodology, and privacy-first architecture.',
      breadcrumbName: 'About Us',
    },
    '/contact': {
      title: 'Contact Us - LifeStats Calculator (lifestats.online)',
      description:
        'Contact the LifeStats team at lifestats.online for feedback, data corrections, GDPR/CCPA privacy requests, or advertising inquiries.',
      breadcrumbName: 'Contact Us',
    },
    '/privacy': {
      title: 'Privacy Policy - LifeStats Calculator (lifestats.online)',
      description:
        'Read the Privacy Policy for LifeStats Calculator (lifestats.online). Learn about client-side processing, Google AdSense cookies, and your GDPR and CCPA rights.',
      breadcrumbName: 'Privacy Policy',
    },
    '/cookies': {
      title: 'Cookie Policy - LifeStats Calculator (lifestats.online)',
      description:
        'Read the LifeStats Cookie Policy. Learn how lifestats.online uses essential storage, analytics, and Google AdSense cookies, and manage your consent preferences.',
      breadcrumbName: 'Cookie Policy',
    },
    '/disclaimer': {
      title: 'Disclaimer - LifeStats Calculator (lifestats.online)',
      description:
        'Read the official Medical, Statistical, and Advertising Disclaimer for LifeStats Calculator (lifestats.online). Understand our data limitations and editorial disclosures.',
      breadcrumbName: 'Disclaimer',
    },
    '/terms': {
      title: 'Terms & Conditions - LifeStats Calculator (lifestats.online)',
      description:
        'Read the Terms and Conditions for LifeStats Calculator (lifestats.online). Understand acceptable use, intellectual property, and simulation disclaimers.',
      breadcrumbName: 'Terms & Conditions',
    },
  };

  const staticMeta = staticPages[cleanPath];
  if (staticMeta) {
    return {
      title: staticMeta.title,
      description: staticMeta.description,
      keywords: DEFAULT_KEYWORDS,
      canonicalUrl: fullUrl,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${fullUrl}#webpage`,
            url: fullUrl,
            name: staticMeta.title,
            description: staticMeta.description,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: staticMeta.breadcrumbName, item: fullUrl },
            ],
          },
        ],
      },
    };
  }

  return {
    title: 'Page Not Found (404) - LifeStats Calculator',
    description:
      'The page you requested could not be found on LifeStats. Return to our Life Stats Calculator or browse our longevity research guides.',
    keywords: DEFAULT_KEYWORDS,
    canonicalUrl: null,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    robots: 'noindex, nofollow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Page Not Found (404)',
    },
  };
}
