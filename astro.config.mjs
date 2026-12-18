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
		'/hardware/pc-maintenance/': '/pc/pc-maintenance/',
		'/admin-guide/': '/guide/admin-guide/',
	},
	integrations: [
		starlight({
			title: 'kimchi64.dev Docs',
			description: 'ゲーム、インフラ、ガジェット、PCのドキュメント。',
			defaultLocale: 'root',
			locales: { root: { label: '日本語', lang: 'ja' } },
			lastUpdated: true,
			pagination: false,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			customCss: ['./src/styles/custom.css'],
			social: [{ icon: 'github', label: 'GitHub', href: githubUrl }],
			sidebar: [
				{ label: 'はじめに', link: '/' },
				{ label: 'Game', autogenerate: { directory: 'games' } },
				{ label: 'Infra', autogenerate: { directory: 'infra' } },
				{ label: 'Gadget', autogenerate: { directory: 'gadget' } },
				{ label: 'PC', autogenerate: { directory: 'pc' } },
				{ label: 'Software', autogenerate: { directory: 'software' } },
				{ label: 'Audio', autogenerate: { directory: 'audio' } },
				{ label: 'Car & Bike', autogenerate: { directory: 'car-bike' } },
				{ label: 'Personal', autogenerate: { directory: 'personal' } },
				{ label: 'Dev', autogenerate: { directory: 'dev' } },
				{ label: 'Guide', autogenerate: { directory: 'guide' } },
			],
		}),
	],
});
