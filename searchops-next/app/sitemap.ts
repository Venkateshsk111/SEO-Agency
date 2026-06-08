import { MetadataRoute } from 'next';
import { site, services, industries, guides, cases } from '@/lib/data';
export default function sitemap(): MetadataRoute.Sitemap { const base=site.url; return [
  '', '/pricing','/about','/contact','/free-audit',
  ...services.map(x=>`/services/${x.slug}`), ...industries.map(x=>`/industries/${x.slug}`), ...guides.map(x=>`/guides/${x.slug}`), ...cases.map(x=>`/case-studies/${x.slug}`)
].map(url=>({url:base+url,lastModified:new Date(),changeFrequency:'weekly',priority:url===''?1:.8})); }
