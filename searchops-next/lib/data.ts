export const site = {
  name: 'SearchOps Global',
  url: 'https://searchopsglobal.com',
  description: 'SEO, AI search visibility and revenue growth systems for roofing, solar, HVAC, pest control, construction and home service businesses.',
  email: 'hello@searchopsglobal.com'
};

export const services = [
  ['seo-services','Contractor SEO Services','SEO strategy, technical fixes, content and internal linking built to turn search demand into qualified contractor leads.','SEO agency for contractors'],
  ['local-seo-services','Local SEO Services','Google Business Profile, service-area pages, reviews, citations and map visibility for local service companies.','local SEO for contractors'],
  ['ai-search-optimization','AI Search Optimization','Structure your website to appear in AI Overviews, ChatGPT-style answers, Perplexity and answer engines.','AI search optimization agency'],
  ['technical-seo-services','Technical SEO Services','Crawl, indexation, Core Web Vitals, schema, architecture and technical cleanup for stronger search visibility.','technical SEO services'],
  ['content-marketing-services','SEO Content Marketing','Buyer-intent pages, industry guides, comparison content and content clusters for long-term growth.','SEO content services'],
  ['link-building-services','Authority & Link Building','White-hat authority building using research assets, digital PR, partner links and credible industry mentions.','white hat link building services'],
  ['conversion-rate-optimization','Conversion Rate Optimization','Turn traffic into booked calls with clearer CTAs, landing pages, forms, proof and CRM-connected tracking.','CRO services for contractors'],
  ['seo-audit-services','SEO Audit Services','A practical search revenue audit covering technical SEO, rankings, AI visibility, local SEO and lead conversion leaks.','SEO audit services'],
  ['google-ai-overview-optimization','Google AI Overview Optimization','Content, schema and answer formatting designed to improve eligibility for AI-generated search answers.','SEO for Google AI Overviews'],
  ['chatgpt-visibility-services','ChatGPT Visibility Services','Entity-focused content and authority signals that help your brand become easier for AI tools to understand and cite.','ChatGPT SEO optimization']
].map(([slug,title,desc,kw])=>({slug,title,desc,kw}));

export const industries = [
  ['roofing-seo-agency','Roofing SEO Agency','SEO, local search and lead generation systems for roofing companies that need more calls, estimates and signed jobs.','roofing SEO agency'],
  ['solar-seo-agency','Solar SEO Agency','Search visibility for solar installers, EPCs and solar companies across CRM, design, proposal and installation intent.','solar SEO agency'],
  ['hvac-seo-agency','HVAC SEO Agency','Local SEO, service pages and conversion systems for HVAC contractors competing in high-value markets.','HVAC SEO company'],
  ['pest-control-seo-agency','Pest Control SEO Agency','SEO and local visibility for pest control businesses that need recurring leads and service-area growth.','pest control SEO agency'],
  ['construction-seo-agency','Construction SEO Agency','Search systems for construction contractors, remodelers and project-driven service companies.','construction SEO agency'],
  ['plumbing-seo-agency','Plumbing SEO Agency','Emergency, repair and installation SEO for plumbing companies that need local lead flow.','plumbing SEO agency'],
  ['electrical-seo-agency','Electrical SEO Agency','Local SEO and service-area visibility for electricians and electrical contractors.','electrical contractor SEO'],
  ['landscaping-seo-agency','Landscaping SEO Agency','SEO for landscaping, lawn care and outdoor service businesses that want seasonal and recurring work.','landscaping SEO agency'],
  ['garage-door-seo-agency','Garage Door SEO Agency','Local search growth for garage door repair, replacement and installation companies.','garage door SEO company'],
  ['home-remodeling-seo-agency','Home Remodeling SEO Agency','SEO for remodelers and renovation companies targeting high-value project leads.','home remodeling SEO agency']
].map(([slug,title,desc,kw])=>({slug,title,desc,kw}));

export const guides = [
  ['contractor-seo-guide','The Complete Contractor SEO Guide','A practical guide to ranking, local visibility, service pages, reviews and lead tracking for contractors.'],
  ['roofing-seo-guide','Roofing SEO Guide','How roofing companies can rank for emergency, repair, replacement, insurance and local service searches.'],
  ['hvac-seo-guide','HVAC SEO Guide','How HVAC businesses can build seasonal, emergency and local search visibility.'],
  ['solar-seo-guide','Solar SEO Guide','How solar companies can rank for installer, EPC, proposal, design and rooftop solar search intent.'],
  ['local-seo-guide','Local SEO Guide for Home Services','GBP, reviews, citations, service areas and city pages explained for home service companies.'],
  ['ai-search-optimization-guide','AI Search Optimization Guide','How businesses can structure content for AI Overviews, answer engines and AI discovery.'],
  ['google-business-profile-guide','Google Business Profile Guide','How contractors should optimize GBP for calls, reviews, local rankings and service-area trust.'],
  ['contractor-website-checklist','Contractor Website Checklist','A website checklist covering SEO, trust, CTAs, forms, proof, speed and tracking.'],
  ['lead-tracking-guide','Lead Tracking Guide','How to connect SEO traffic to forms, calls, CRM source data and revenue outcomes.'],
  ['seo-vs-google-ads-contractors','SEO vs Google Ads for Contractors','When contractors should use SEO, paid search, retargeting and landing pages together.']
].map(([slug,title,desc])=>({slug,title,desc}));

export const cases = [
  ['solar-software-keyword-recovery','Solar Platform Keyword Recovery','How a solar software website rebuilt search architecture, improved internal linking and recovered high-intent visibility.'],
  ['roofing-local-seo-growth','Roofing Local SEO Growth','A local roofing growth framework using GBP optimization, city pages, service pages and review signals.'],
  ['hvac-lead-generation-growth','HVAC Lead Generation Growth','How HVAC search demand was mapped into service pages, seasonal content and conversion-focused CTAs.'],
  ['pest-control-recurring-leads','Pest Control Recurring Lead Growth','A pest control SEO plan focused on recurring services, local visibility and quote requests.'],
  ['ai-visibility-improvement','AI Search Visibility Improvement','How entity structure, FAQs and answer-style content improved AI search readiness.']
].map(([slug,title,desc])=>({slug,title,desc}));
