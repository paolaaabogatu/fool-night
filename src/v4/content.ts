// Portfolio content, shared by the page (Stage.astro) and /llms.txt.

export const timeline: { when: string; role: string; where: string; what?: string }[] = [
	{ when: 'Jan 2026 — present', role: 'Digital Developer', where: 'FintechOS', what: 'I build digital onboarding journeys for ProCredit Bank (Kosovo & Moldova): Onfido identity verification and KYC / AML checks, Keycloak authentication, REST API integrations tested in Postman, SQL procedures for reporting, and root-cause debugging of complex production issues.' },
	{ when: 'Sep 2022 — Jan 2026', role: 'Full-Stack Developer', where: 'IV Future', what: 'Built Shopify e-commerce stores and an app for PEP (politically exposed persons) screening.' },
	{ when: '2021 — 2022', role: 'Front-End Developer', where: 'Nenos Software', what: 'Built reusable React interfaces and worked with product owners.' },
	{ when: 'Feb — Nov 2020', role: 'Software Developer Trainee', where: 'NAPA', what: 'Product features in C# and Fortran.' },
	{ when: '2019 — 2020', role: 'DevOps Trainee', where: 'NAPA', what: 'AWS AppStream environments, Auth0 and licensing.' },
	{ when: '2018 — 2019', role: 'Software Trainee', where: 'Crystal System', what: 'SAP ABAP and the Appian platform.' },
];

export const skills = [
	{ group: 'Development', items: ['React', 'Next.js', 'React Native', 'TypeScript', 'JavaScript', 'NestJS', 'Astro', 'Shopify / Liquid', 'C#', 'SQL'] },
	{ group: 'Fintech & integrations', items: ['FintechOS', 'Digital Onboarding', 'KYC / AML', 'REST APIs', 'Postman', 'Onfido', 'Keycloak'] },
	{ group: 'Data & tools', items: ['SQL procedures', 'Dashboards', 'Git', 'Docker', 'AWS', 'CI/CD', 'Jira', 'Figma'] },
	{ group: 'How I work', items: ['Debugging', 'Analytical thinking', 'Technical analysis', 'Requirements', 'Agile / Scrum'] },
];

export const projects = [
	{ name: 'Readar', tag: 'React Native · Vision Camera · Books API', what: 'My reading app: scan a book, track your reading. Designed and shipped by me.', link: 'https://readar.online' },
	// TODO: Paola to confirm this URL before publishing
	{ name: 'Tempokai', tag: 'Astro · Cloudflare', what: 'A personal web project where I explore design and development.', link: 'https://tempokai.com' },
];

export const knowledge = [
	{ k: 'Bachelor’s', v: 'Computer Science · “Dunărea de Jos” University, Galați' },
	{ k: 'Master’s', v: 'Management Strategies and Policies · “Dunărea de Jos” University' },
	{ k: 'Master’s thesis', v: 'Micromanagement and employee performance in IT' },
	{ k: 'Languages', v: 'Romanian (native) · English (professional)' },
];

// GitHub and LinkedIn are hidden until Paola sends the links: add them to this list.
export const contact = [
	{ k: 'Email', v: 'paolabogatu@gmail.com', href: 'mailto:paolabogatu@gmail.com' },
];
