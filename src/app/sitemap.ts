import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/utils'

// Only the pages the menu links to. /blog is left out while its menu link is off.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, { url: `${SITE_URL}/about` }]
}
