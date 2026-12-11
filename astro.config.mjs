// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The real domain, used for canonical URLs, social previews, sitemap.xml, robots.txt and llms.txt.
	// Set SITE_URL in the host's environment variables (or in .env), e.g. SITE_URL=https://paolabogatu.com
	site: process.env.SITE_URL || 'https://paolabogatu.dev',
});
