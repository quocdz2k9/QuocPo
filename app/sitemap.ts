import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://tmq.io.vn',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ]
}

