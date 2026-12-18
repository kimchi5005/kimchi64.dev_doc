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
						document.documentElement.classList.add('hide-left', 'hide-right');
						if (location.pathname === '/' || location.pathname.endsWith('/kimchi64.dev_doc/')) {
							document.documentElement.classList.add('is-home');
						}
						addEventListener('DOMContentLoaded', () => {
							const mk = (id, label, cls, path) => {
								const btn = document.createElement('button');
								btn.id = id; btn.type = 'button'; btn.className = 'sidebar-toggle-btn';
								btn.title = label; btn.setAttribute('aria-label', label);
								btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/>' + path + '</svg>';
								btn.addEventListener('click', () => document.documentElement.classList.toggle(cls));
								return btn;
							};
							const wrap = document.createElement('div');
							wrap.id = 'sidebar-toggles';
							wrap.append(
								mk('toggle-left', '左サイドバー', 'hide-left', '<line x1="9" y1="4" x2="9" y2="20"/>'),
								mk('toggle-right', '右サイドバー', 'hide-right', '<line x1="15" y1="4" x2="15" y2="20"/>'),
							);
							(document.querySelector('header.header') || document.body).appendChild(wrap);
							const social = document.querySelector('.social-icons');
							if (social) {
								const mkLink = (href, label, inner) => {
									const a = document.createElement('a');
									a.href = href; a.target = '_blank'; a.rel = 'me noopener';
									a.title = label; a.setAttribute('aria-label', label);
									a.className = 'social-extra'; a.innerHTML = inner;
									return a;
								};
								social.append(
									mkLink('https://note.com/kimchi2059', 'note', '<span style="font-weight:700;font-size:0.8rem">note</span>'),
									mkLink('https://www.flickr.com/people/204704831@N04/', 'Flickr', '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4" opacity="0.55"/></svg>'),
								);
							}
						});
					`,
				},
			],
						social: [
					{ icon: 'github', label: 'GitHub', href: 'https://github.com/kimchi5005' },
					{ icon: 'x.com', label: 'X', href: 'https://x.com/kimchidayo_' },
					{ icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@%E3%81%8D%E3%82%80%E3%81%A1-w4t' },
				],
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
