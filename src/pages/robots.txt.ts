import type { APIRoute } from 'astro';

// Search engines and AI assistants are welcome; the old experiments (/v1–/v4) are not the portfolio.
const bots = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'CCBot', 'DuckAssistBot', 'meta-externalagent'];

export const GET: APIRoute = ({ site }) => {
	const rules = ['*', ...bots]
		.map((ua) => `User-agent: ${ua}\nAllow: /\nDisallow: /v1/\nDisallow: /v2/\nDisallow: /v3/\nDisallow: /v4/`)
		.join('\n\n');
	const sitemap = site ? `\n\nSitemap: ${new URL('/sitemap.xml', site).href}` : '';
	return new Response(rules + sitemap + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
