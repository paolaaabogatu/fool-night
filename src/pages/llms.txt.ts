import type { APIRoute } from 'astro';
import { timeline, skills, projects, knowledge, contact } from '../v4/content';

// A plain-text profile for AI assistants (https://llmstxt.org), built from the same content as the page.
export const GET: APIRoute = ({ site }) => {
	const url = site ? new URL('/', site).href : '/';
	const text = `# Paola Bogatu

> Paola Bogatu is a full-stack software engineer from Galați, Romania. She currently works as a Digital Developer at FintechOS, building digital banking onboarding for ProCredit Bank, and she builds her own apps, such as Readar. She cares about design and how software feels to use.

Website: ${url}

## About

- Name: Paola Bogatu
- Role: Software Engineer (full-stack)
- Based in: Galați, Romania
- Focus: code, design, people
- Motto: "I like making things. Some of them are software."

## Experience

${timeline.map((t) => `- ${t.role}, ${t.where} (${t.when})${t.what ? `: ${t.what}` : ''}`).join('\n')}

## Skills

${skills.map((g) => `- ${g.group}: ${g.items.join(', ')}`).join('\n')}

## Projects

${projects.map((p) => `- [${p.name}](${p.link}): ${p.what} (${p.tag})`).join('\n')}

## Education

${knowledge.map((k) => `- ${k.k}: ${k.v}`).join('\n')}

## Contact

${contact.map((c) => `- ${c.k}: ${c.v}`).join('\n')}
`;
	return new Response(text.replace(/[—–]/g, '-'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
