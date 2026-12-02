import type { MetadataRoute } from 'next';
import {
  CONSULTING_PRACTICES,
  INDUSTRY_SECTORS,
  PRODUCT_SYSTEMS,
  CLIENT_ENGAGEMENTS,
} from '@/data/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.orizonconsultinggroup.com';
  const lastModified = new Date();

  const staticRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/why-orizon', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/what-we-do', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/what-we-do/consulting', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/what-we-do/project-management', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/industries-experience', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/products', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/team-network', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/cookie-policy', priority: 0.3, changeFrequency: 'yearly' as const },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const consultingRoutes = CONSULTING_PRACTICES.map((p) => ({
    url: `${baseUrl}/what-we-do/consulting/${p.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const industryRoutes = INDUSTRY_SECTORS.map((s) => ({
    url: `${baseUrl}/industries/${s.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const productRoutes = PRODUCT_SYSTEMS.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const engagementRoutes = CLIENT_ENGAGEMENTS.map((e) => ({
    url: `${baseUrl}/engagements/${e.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...consultingRoutes,
    ...industryRoutes,
    ...productRoutes,
    ...engagementRoutes,
  ];
}
