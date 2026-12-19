import { BLOG_POSTS, type BlogPost } from './blogData';

export const SITE_URL = 'https://lifestats.online';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-lifestats.webp`;
export const PUBLISHER_LOGO = `${SITE_URL}/images/logo-lifestats.webp`;

export const DEFAULT_KEYWORDS =
  'life stats, life expectancy, life expectancy calculator, life stats calculator, average life expectancy, US life expectancy, human lifespan calculator, my life calculator, days alive calculator, seconds alive calculator, how long have I been alive, age in seconds calculator, biological age calculator, longevity stats';

export const HOME_FAQS = [
  {
    question: 'How accurate is the Life Stats Calculator?',
    answer:
      'Our life stats calculator uses standard biological and demographic averages (such as resting heart rate, respiratory rate, sleep hours, and life expectancy baselines) to generate real-time estimates based on your exact date of birth.',
  },
  {
    question: "What is the '10,000 Days Milestone'?",
    answer:
      "The 10,000-day milestone occurs when you are approximately 27.4 years old. It's a significant numerical milestone in your life journey that many people use as a moment for deep reflection.",
  },
  {
    question: 'How do you calculate life expectancy?',
    answer:
      'By default, our life expectancy calculator benchmarks against an 80-year lifespan alongside published CDC US life expectancy (79.0 years) and WHO global averages (73.3 years) so you can visualize elapsed time and remaining weeks.',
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

export const AGE_BETWEEN_DATES_FAQS = [
  {
    question: 'How do I calculate the age between two dates?',
    answer:
      'Subtract the earlier date from the later one: years first, then months, then days. If the days are negative, borrow a month, and if the months are negative, borrow a year. Or enter both dates into an age calculator between two dates and it does the borrowing for you.',
  },
  {
    question: 'How do I calculate the age between two dates in Excel?',
    answer:
      'Use =DATEDIF(start,end,"Y") for years, "YM" for leftover months and "MD" for leftover days. For total days, subtract the two cells. Google Sheets uses the same functions.',
  },
  {
    question: 'How many days are between two dates?',
    answer:
      'Subtract the start date from the end date. The count is exclusive by default, so 1 January to 2 January is 1 day. Add 1 if you want both end dates counted. For example, 15 March 1990 to 9 December 2026 is 13,418 days.',
  },
  {
    question: 'How do I find the age difference between two people?',
    answer:
      "Enter the older person's date of birth as the start date and the younger person's as the end date. The result is a fixed gap that never changes, such as 2 years, 6 months and 12 days for 3 July 1995 and 15 January 1998.",
  },
  {
    question: 'Does the calculator count the end date?',
    answer:
      'Age calculations normally do not. A person is 0 days old on the day of birth. Inclusive counting, which adds one day, is mainly used for leave, events and project schedules.',
  },
  {
    question: 'How is age calculated for someone born on 29 February?',
    answer:
      'In common years, tools treat the birthday as either 28 February or 1 March. The total number of days is the same under both rules, but the years, months and days breakdown can differ by one day or one month.',
  },
  {
    question: 'Why is my age in years not equal to total days divided by 365?',
    answer:
      'Years have 365 or 366 days, and months have 28 to 31, so a day count does not convert cleanly. In 13,418 days, dividing by 365 gives 36.8 years, but the calendar age is 36 years, 8 months and 24 days.',
  },
  {
    question: 'Can I calculate age on a future date?',
    answer:
      'Yes. Enter any later date as the end date to see how old someone will be on it, for example on a school cutoff, a retirement date or a milestone birthday.',
  },
  {
    question: 'How far back can an age calculator go?',
    answer:
      'Most tools use the modern Gregorian calendar. For example, the Almanac age calculator works for dates between 1753 and 2100. Before countries adopted the Gregorian calendar, which happened at different times, historical dates may not match a modern calculator exactly.',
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

function truncateAtWord(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.replace(/[,:;.\-–—|]+$/, '').trim()}`;
}

function formatSeoTitle(rawTitle: string): string {
  const clean = rawTitle.replace(/\s+/g, ' ').trim();
  if (clean.length <= 46) return `${clean} | LifeStats`;
  if (clean.length <= 60) return clean;
  return truncateAtWord(clean, 60);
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
  const normalized = pathname.toLowerCase();
  const cleanPath = normalized === '/' ? '/' : normalized.replace(/\/+$/, '');
  const fullUrl = `${SITE_URL}${cleanPath}`;

  if (cleanPath === '/') {
    return {
      title: 'Life Stats & Life Expectancy Calculator | Days Alive & Age',
      description:
        'Calculate your personal life stats and life expectancy in seconds. See exact days alive, heartbeats, breaths, biological age, and global lifespan milestones.',
      keywords: DEFAULT_KEYWORDS,
      canonicalUrl: `${SITE_URL}/`,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: 'LifeStats',
            url: `${SITE_URL}/`,
            email: 'devzonik@gmail.com',
            logo: {
              '@type': 'ImageObject',
              url: PUBLISHER_LOGO,
              width: 512,
              height: 512,
            },
            sameAs: ['https://www.instagram.com/devzonik/'],
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            inLanguage: 'en-US',
            url: `${SITE_URL}/`,
            name: 'Life Stats & Life Expectancy Calculator',
            description:
              'Free online life stats and life expectancy calculator to measure days alive, seconds lived, heartbeats, biological age, and lifespan milestones.',
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
          {
            '@type': ['WebApplication', 'SoftwareApplication'],
            '@id': `${SITE_URL}/#calculator`,
            inLanguage: 'en-US',
            name: 'Life Stats & Life Expectancy Calculator',
            url: `${SITE_URL}/`,
            operatingSystem: 'Any',
            browserRequirements: 'Requires JavaScript',
            applicationCategory: 'UtilityApplication',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          {
            '@type': 'FAQPage',
            '@id': `${SITE_URL}/#faq`,
            inLanguage: 'en-US',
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

  if (cleanPath === '/age-calculator-between-two-dates') {
    const title = 'Age Calculator Between Two Dates: Exact Years, Months, Days';
    const description =
      'Free age calculator between two dates: get the exact age in years, months and days. Learn the formula, leap year rules, worked examples and FAQs.';
    const keywords =
      'age calculator between two dates, age between two dates, calculate age between two dates, date difference calculator, exact age calculator, age calculator years months days, how to calculate age from date of birth, age difference calculator, days between dates, working days calculator';

    return {
      title,
      description,
      keywords,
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
            inLanguage: 'en-US',
            url: fullUrl,
            name: title,
            description,
            datePublished: '2026-12-09T00:00:00.000Z',
            dateModified: '2026-12-09T00:00:00.000Z',
            isPartOf: { '@type': 'WebSite', '@id': `${SITE_URL}/#website` },
            author: {
              '@type': 'Organization',
              name: AUTHOR_PROFILE.name,
              url: AUTHOR_PROFILE.url,
            },
          },
          {
            '@type': ['WebApplication', 'SoftwareApplication'],
            '@id': `${fullUrl}#calculator`,
            inLanguage: 'en-US',
            name: 'Age Calculator Between Two Dates',
            url: fullUrl,
            operatingSystem: 'Any',
            browserRequirements: 'Requires JavaScript',
            applicationCategory: 'UtilityApplication',
            description,
            featureList: [
              'Exact Gregorian years, months, and days calculation',
              'Total months, weeks, days, hours, minutes, and seconds conversion',
              'Monday-Friday weekdays and weekend days breakdown',
              'Leap year (February 29) counter and optional inclusive end-date toggle',
              'Optional time-of-day precision and shareable result links',
            ],
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
          {
            '@type': 'HowTo',
            '@id': `${fullUrl}#howto`,
            inLanguage: 'en-US',
            name: 'How to Calculate Age Between Two Dates',
            description:
              'Step-by-step instructions to find exact chronological age or time duration between any two calendar dates.',
            step: [
              {
                '@type': 'HowToStep',
                position: 1,
                name: 'Enter the Start Date',
                text: 'Choose the date of birth or starting calendar date in the Start Date field.',
              },
              {
                '@type': 'HowToStep',
                position: 2,
                name: 'Select the End Date',
                text: 'Pick any past, present, or future target date in the End Date field, and optionally enable inclusive day counting or time of day.',
              },
              {
                '@type': 'HowToStep',
                position: 3,
                name: 'Read Your Exact Age Breakdown',
                text: 'Review the exact years, months, and days alongside total weeks, total days, weekdays, weekend days, hours, seconds, and leap days.',
              },
            ],
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${fullUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Age Calculator Between Two Dates',
                item: fullUrl,
              },
            ],
          },
          {
            '@type': 'FAQPage',
            '@id': `${fullUrl}#faq`,
            inLanguage: 'en-US',
            mainEntity: AGE_BETWEEN_DATES_FAQS.map((item) => ({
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
      title: 'Life Stats & Life Expectancy Guides | Longevity Data & Tools',
      description:
        `Explore ${BLOG_POSTS.length} English research guides on life stats, US & global life expectancy, biological age, heartbeats, and making every day count.`,
      keywords:
        'life stats, life expectancy, life expectancy by country, US life expectancy, life statistics, longevity guides, biological age articles',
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
            inLanguage: 'en-US',
            url: `${SITE_URL}/blog`,
            name: 'Life Stats & Life Expectancy Guides',
            description: `Explore ${BLOG_POSTS.length} data-backed English articles on life stats, life expectancy, longevity, and personal time analytics.`,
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
      const resolvedTitle = post.seoTitle ? truncateAtWord(post.seoTitle, 60) : formatSeoTitle(post.title);
      const resolvedDescription = truncateAtWord(post.metaDescription || post.excerpt, 158);
      const coverPath = getCoverImageForPost(post);
      const coverUrl = `${SITE_URL}${coverPath}`;
      const faqs = getPostFaqs(post);

      const graphNodes: Record<string, unknown>[] = [
        {
          '@type': post.schemaType || 'BlogPosting',
          '@id': `${fullUrl}#article`,
          inLanguage: 'en-US',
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
            '@id': `${SITE_URL}/#organization`,
            name: 'LifeStats',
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
          inLanguage: 'en-US',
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
      title: 'About Us - LifeStats Calculator & Methodology',
      description:
        'Learn how LifeStats (lifestats.online) calculates life stats using public CDC, WHO, SSA, and UN data with a privacy-first browser architecture.',
      breadcrumbName: 'About Us',
    },
    '/brands-and-mentions': {
      title: 'Brands & Mentions - LifeStats Calculator',
      description:
        'Explore official publications, software directories, browser extensions, design showcases, and community mentions featuring LifeStats Calculator.',
      breadcrumbName: 'Brands & Mentions',
    },
    '/contact': {
      title: 'Contact Us - LifeStats Calculator',
      description:
        'Contact the LifeStats team at lifestats.online for feedback, data corrections, GDPR/CCPA privacy requests, or advertising inquiries.',
      breadcrumbName: 'Contact Us',
    },
    '/privacy': {
      title: 'Privacy Policy - LifeStats Calculator',
      description:
        'Read the Privacy Policy for LifeStats (lifestats.online). Learn about client-side processing, Google AdSense cookies, and GDPR/CCPA user rights.',
      breadcrumbName: 'Privacy Policy',
    },
    '/cookies': {
      title: 'Cookie Policy - LifeStats Calculator',
      description:
        'Read the LifeStats Cookie Policy. Learn how lifestats.online uses essential storage, analytics, and Google AdSense cookies and manage consent.',
      breadcrumbName: 'Cookie Policy',
    },
    '/disclaimer': {
      title: 'Disclaimer - LifeStats Calculator',
      description:
        'Read the Medical, Statistical, and Advertising Disclaimer for LifeStats (lifestats.online). Understand estimate limits and editorial disclosures.',
      breadcrumbName: 'Disclaimer',
    },
    '/terms': {
      title: 'Terms of Service - LifeStats Calculator',
      description:
        'Read the Terms of Service for LifeStats Calculator (lifestats.online), covering data usage, cookies, third-party Google AdSense ads, and user rights.',
      breadcrumbName: 'Terms of Service',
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
            inLanguage: 'en-US',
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
