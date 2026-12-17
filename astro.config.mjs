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
	integrations: [
		starlight({
			title: 'ゲーム・PC 技術ノート',
			description: 'ゲーム、ハードウェア、ソフトウェアの実用ガイド。',
			defaultLocale: 'root',
			locales: { root: { label: '日本語', lang: 'ja' } },
			lastUpdated: true,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			customCss: ['./src/styles/custom.css'],
			social: [{ icon: 'github', label: 'GitHub', href: githubUrl }],
			sidebar: [
				{ label: 'はじめに', link: '/' },
				{ label: 'ゲーム', autogenerate: { directory: 'games' } },
				{ label: 'ハードウェア', autogenerate: { directory: 'hardware' } },
				{ label: 'ソフトウェア', autogenerate: { directory: 'software' } },
				{ label: '管理者ガイド', link: '/admin-guide/' },
			],
		}),
	],
});
