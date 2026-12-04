import { siteConfig } from '@/data/site';

export default function sitemap() {
  const lastModified = new Date();

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteConfig.url}/privacy-policy`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${siteConfig.url}/terms-and-conditions`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];
}
