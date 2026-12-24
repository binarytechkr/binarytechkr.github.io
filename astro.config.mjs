// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const [githubOwner, githubRepository] = (
	process.env.GITHUB_REPOSITORY ?? ''
).split('/');
const isGitHubBuild = Boolean(
	process.env.GITHUB_ACTIONS && githubOwner && githubRepository,
);

const explicitSite = process.env.SITE_URL?.trim().replace(/\/+$/, '');
const inferredSite = isGitHubBuild
	? `https://${githubOwner}.github.io`
	: 'http://localhost:4321';

const explicitBase = process.env.BASE_PATH?.trim();
const inferredBase =
	isGitHubBuild && githubRepository !== `${githubOwner}.github.io`
		? `/${githubRepository}`
		: '/';
const configuredBase = explicitBase || inferredBase;

const site = explicitSite || inferredSite;

/** public/에 정적 HTML로 둔 정책 문서. Astro 라우트가 아니라서 사이트맵에 직접 넣는다. */
const staticPolicies = [
	'privacy/goraekan/',
	'en/privacy/goraekan/',
	'ja/privacy/goraekan/',
	'fr/privacy/goraekan/',
	'de/privacy/goraekan/',
	'privacy/cardbound/',
	'en/privacy/cardbound/',
	'privacy/party-picker/',
	'en/privacy/party-picker/',
].map((path) => new URL(`${configuredBase.replace(/\/*$/, '/')}${path}`, site).href);

export default defineConfig({
	site,
	base: configuredBase === '/' ? undefined : configuredBase,
	trailingSlash: 'always',
	build: {
		format: 'directory',
		// 콘텐츠 보안 정책(style-src 'self')이 HTML 안의 <style>을 막으므로 항상 파일로 내보낸다.
		inlineStylesheets: 'never',
	},
	integrations: [
		sitemap({
			filter: (page) => !page.endsWith('/404/'),
			customPages: staticPolicies,
		}),
	],
});
