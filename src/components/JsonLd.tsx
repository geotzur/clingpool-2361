import { company, areas } from '@/lib/data';

const BASE_URL = 'https://clingpool.com';

interface JsonLdProps {
  type: 'LocalBusiness' | 'Service' | 'FAQPage' | 'Article' | 'BreadcrumbList';
  data?: Record<string, unknown>;
}

export function JsonLd({ type, data = {} }: JsonLdProps) {
  let schema: Record<string, unknown> = {};

  if (type === 'LocalBusiness') {
    schema = {
      '@context': 'https://schema.org',
      '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
      name: company.name,
      description: company.tagline,
      telephone: company.phone,
      email: company.email,
      url: BASE_URL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Los Angeles',
        addressRegion: 'CA',
        addressCountry: 'US',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '8000',
        bestRating: '5',
        worstRating: '1',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '07:00',
          closes: '19:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday'],
          opens: '08:00',
          closes: '16:00',
        },
      ],
      areaServed: areas.map((a) => ({ '@type': 'City', name: a.name })),
      ...data,
    };
  } else if (type === 'Service') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      provider: {
        '@type': 'LocalBusiness',
        name: company.name,
        telephone: company.phone,
        url: BASE_URL,
      },
      ...data,
    };
  } else if (type === 'FAQPage') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      ...data,
    };
  } else if (type === 'Article') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      publisher: {
        '@type': 'Organization',
        name: company.name,
        url: BASE_URL,
      },
      author: {
        '@type': 'Organization',
        name: company.name,
      },
      ...data,
    };
  } else if (type === 'BreadcrumbList') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      ...data,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
