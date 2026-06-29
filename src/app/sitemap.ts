import type { MetadataRoute } from 'next'

const BASE = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://pod-match.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: BASE,                         lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/dashboard`,           lastModified: now, changeFrequency: 'daily',   priority: 0.9 },
    { url: `${BASE}/dashboard/slot-creation`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/dashboard/guest-matching`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/dashboard/request-response`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/dashboard/settings`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
  ]
}