export interface SeoData {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

export interface StructuredData {
  '@context': string;
  '@type': string;
  [key: string]: any;
}

export class SeoService {
  private static defaultSeo: SeoData = {
    title: 'Portfolio Website - Professional Web Developer',
    description: 'Professional web developer specializing in Laravel, React, and modern web technologies. View my portfolio and get in touch for your next project.',
    keywords: 'web developer, laravel, react, portfolio, web development, full stack developer',
    image: '/og-image.jpg',
    url: 'https://yourwebsite.com',
    type: 'website',
  };

  // Generate page title
  static generateTitle(pageTitle?: string, siteName?: string): string {
    const site = siteName || 'Portfolio Website';
    return pageTitle ? `${pageTitle} | ${site}` : site;
  }

  // Generate meta description
  static generateDescription(description?: string, maxLength: number = 160): string {
    const defaultDesc = this.defaultSeo.description;
    const desc = description || defaultDesc;
    
    if (desc.length <= maxLength) {
      return desc;
    }
    
    return desc.substring(0, maxLength - 3) + '...';
  }

  // Generate keywords
  static generateKeywords(keywords?: string[]): string {
    const defaultKeywords = this.defaultSeo.keywords?.split(', ') || [];
    const allKeywords = keywords ? [...defaultKeywords, ...keywords] : defaultKeywords;
    return [...new Set(allKeywords)].join(', ');
  }

  // Generate canonical URL
  static generateCanonicalUrl(path: string, baseUrl?: string): string {
    const base = baseUrl || 'https://yourwebsite.com';
    return `${base}${path.startsWith('/') ? path : `/${path}`}`;
  }

  // Generate Open Graph data
  static generateOpenGraph(seoData: SeoData) {
    return {
      title: seoData.title,
      description: seoData.description,
      url: seoData.url,
      type: seoData.type || 'website',
      image: seoData.image,
      siteName: 'Portfolio Website',
      locale: 'en_US',
    };
  }

  // Generate Twitter Card data
  static generateTwitterCard(seoData: SeoData) {
    return {
      card: 'summary_large_image',
      title: seoData.title,
      description: seoData.description,
      image: seoData.image,
      creator: '@yourusername',
      site: '@yourusername',
    };
  }

  // Generate structured data for person
  static generatePersonStructuredData(personData: {
    name: string;
    jobTitle: string;
    description: string;
    url: string;
    image?: string;
    sameAs?: string[];
    knowsAbout?: string[];
  }): StructuredData {
    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: personData.name,
      jobTitle: personData.jobTitle,
      description: personData.description,
      url: personData.url,
      image: personData.image,
      sameAs: personData.sameAs || [],
      knowsAbout: personData.knowsAbout || [],
    };
  }

  // Generate structured data for blog post
  static generateBlogPostStructuredData(blogData: {
    title: string;
    description: string;
    image: string;
    url: string;
    author: string;
    publishedTime: string;
    modifiedTime?: string;
    section?: string;
    tags?: string[];
  }): StructuredData {
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: blogData.title,
      description: blogData.description,
      image: blogData.image,
      url: blogData.url,
      author: {
        '@type': 'Person',
        name: blogData.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Portfolio Website',
        logo: {
          '@type': 'ImageObject',
          url: '/logo.png',
        },
      },
      datePublished: blogData.publishedTime,
      dateModified: blogData.modifiedTime || blogData.publishedTime,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': blogData.url,
      },
      articleSection: blogData.section,
      keywords: blogData.tags?.join(', '),
    };
  }

  // Generate structured data for portfolio project
  static generatePortfolioStructuredData(portfolioData: {
    title: string;
    description: string;
    image: string;
    url: string;
    creator: string;
    dateCreated: string;
    dateModified?: string;
    keywords?: string[];
    liveUrl?: string;
    githubUrl?: string;
  }): StructuredData {
    return {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: portfolioData.title,
      description: portfolioData.description,
      image: portfolioData.image,
      url: portfolioData.url,
      creator: {
        '@type': 'Person',
        name: portfolioData.creator,
      },
      dateCreated: portfolioData.dateCreated,
      dateModified: portfolioData.dateModified || portfolioData.dateCreated,
      keywords: portfolioData.keywords?.join(', '),
      ...(portfolioData.liveUrl && { url: portfolioData.liveUrl }),
      ...(portfolioData.githubUrl && { codeRepository: portfolioData.githubUrl }),
    };
  }

  // Generate breadcrumb structured data
  static generateBreadcrumbStructuredData(breadcrumbs: Array<{
    name: string;
    url: string;
  }>): StructuredData {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    };
  }

  // Generate organization structured data
  static generateOrganizationStructuredData(orgData: {
    name: string;
    description: string;
    url: string;
    logo?: string;
    contactPoint?: {
      telephone?: string;
      email?: string;
      contactType: string;
    };
    sameAs?: string[];
  }): StructuredData {
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: orgData.name,
      description: orgData.description,
      url: orgData.url,
      logo: orgData.logo,
      contactPoint: orgData.contactPoint ? {
        '@type': 'ContactPoint',
        ...orgData.contactPoint,
      } : undefined,
      sameAs: orgData.sameAs || [],
    };
  }
}

export default SeoService;
