const siteUrl = 'https://handly-website.vercel.app';

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'HANDLY',
    url: siteUrl,
    description: 'A Nigerian-first marketplace for discovering service providers, local businesses and products, with additional ecosystem services planned in stages.',
    founder: { '@type': 'Person', name: 'Ibitoye Oluwasegun Emmanuel' },
    areaServed: { '@type': 'Country', name: 'Nigeria' },
    knowsAbout: [
      'Local service-provider discovery',
      'Business directories and product listings',
      'Local commerce',
      'Marketplace transaction protection'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      email: 'handlysupport@gmail.com'
    }
  };
}

export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'HANDLY',
    url: siteUrl,
    inLanguage: 'en-NG'
  };
}

export function getSoftwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'HANDLY',
    applicationCategory: 'ShoppingApplication',
    operatingSystem: 'iOS',
    url: siteUrl,
    downloadUrl: 'https://apps.apple.com/us/app/handly-app/id6778122913',
    description: 'Discover service providers, local businesses and products on HANDLY.'
  };
}

export function getBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}

export function getFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer }
    }))
  };
}

export function getArticleSchema(article: {
  title: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
  author: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: { '@type': 'Person', name: article.author },
    mainEntityOfPage: { '@type': 'WebPage', '@id': article.url }
  };
}


// Optional local business schema. Ratings are emitted only when verified source data is supplied.
export function getLocalBusinessSchema(business: {
  name: string;
  description: string;
  address: string;
  phone?: string;
  rating?: number;
  reviewCount?: number;
}) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    description: business.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address
    }
  };
  if (business.phone) schema.telephone = business.phone;
  if (typeof business.rating === 'number' && typeof business.reviewCount === 'number' && business.reviewCount > 0) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: business.rating,
      reviewCount: business.reviewCount
    };
  }
  return schema;
}

// Optional product schema. Call only with actual listing data; do not fabricate ratings or reviews.
export function getProductSchema(product: {
  name: string;
  description: string;
  image: string;
  price: string;
  currency: string;
  rating?: number;
  reviewCount?: number;
}) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: product.currency
    }
  };
  if (typeof product.rating === 'number' && typeof product.reviewCount === 'number' && product.reviewCount > 0) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount
    };
  }
  return schema;
}
