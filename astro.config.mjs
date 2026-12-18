import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const repository = process.env.GITHUB_REPOSITORY ?? '';
const [owner, repositoryName] = repository.split('/');
const isUserOrOrgSite = repositoryName === `${owner}.github.io`;
const githubUrl = owner && repositoryName ? `https://github.com/${owner}/${repositoryName}` : 'https://github.com';
const base = process.env.GITHUB_ACTIONS === 'true' && !isUserOrOrgSite
	? `/${repositoryName}/`
	: '/';

export default defineConfig({
	site: owner ? `https://${owner}.github.io` : 'https://example.github.io',
	base,
	markdown: { onBrokenMarkdownLink: 'error' },
	redirects: {
		'/hardware/': '/pc/',
		'/admin-guide/': '/music/',
		'/guide/': '/music/',
	},
	integrations: [
		starlight({
			title: 'kimchi Docs',
			description: 'ゲーム、インフラ、ガジェット、PCのドキュメント。',
			defaultLocale: 'root',
			locales: { root: { label: '日本語', lang: 'ja' } },
			lastUpdated: true,
			pagination: false,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			customCss: ['./src/styles/custom.css'],
			head: [
				{
					tag: 'script',
					content: `
						document.documentElement.classList.add('sidebars-hidden');
						if (location.pathname === '/' || location.pathname.endsWith('/kimchi64.dev_doc/')) {
							document.documentElement.classList.add('is-home');
						}
						addEventListener('DOMContentLoaded', () => {
							const btn = document.createElement('button');
							btn.id = 'sidebar-toggle';
							btn.type = 'button';
							btn.textContent = 'サイドバー';
							btn.setAttribute('aria-pressed', 'false');
							btn.addEventListener('click', () => {
								const hidden = document.documentElement.classList.toggle('sidebars-hidden');
								btn.setAttribute('aria-pressed', String(!hidden));
							});
							document.body.appendChild(btn);
						});
					`,
				},
			],
			
			social: [{ icon: 'github', label: 'GitHub', href: githubUrl }],
			sidebar: [
				{ label: 'はじめに', link: '/' },
				{ label: 'Game', autogenerate: { directory: 'games' } },
				{ label: 'Personal', autogenerate: { directory: 'personal' } },
				{ label: 'Infra', autogenerate: { directory: 'infra' } },
				{ label: 'PC', autogenerate: { directory: 'pc' } },
				{ label: 'Gadget', autogenerate: { directory: 'gadget' } },
				{ label: 'Music', autogenerate: { directory: 'music' } },
				{ label: 'Audio', autogenerate: { directory: 'audio' } },
				{ label: 'Car & Bike', autogenerate: { directory: 'car-bike' } },
				{ label: 'Software', autogenerate: { directory: 'software' } },
				{ label: 'Dev', autogenerate: { directory: 'dev' } },
			],
		}),
	],
});
