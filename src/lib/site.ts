export const SITE = {
	nameKo: '바이너리테크',
	nameEn: 'Binarytech',
	tagline: '게임과 앱을 만들고 오래 다듬는 독립 개발 스튜디오',
	description:
		'바이너리테크는 게임과 앱을 기획·개발·운영하는 독립 개발 스튜디오입니다.',
	supportEmail: 'binarytech804@gmail.com',
	contentReviewedAt: '2026-09-01',
	legalUpdatedAt: '2026-11-09',
	legalEffectiveAt: '개정 방침 게시일부터 (iOS 항목은 해당 기능 제공 시부터)',
	legalEffectiveAtEn: 'From publication of this revision; iOS provisions from availability of the relevant feature',
	repositoryName: 'binarytechkr.github.io',
} as const;

/** 전자상거래법 제10·13조 사업자 신원 정보. 바닥글과 약관(#operator)이 이 값을 쓴다. 전화번호는 운영자 결정으로 표시하지 않는다(2026-12-06). */
export const BUSINESS = {
	nameKo: '바이너리테크',
	nameEn: 'Binarytech',
	representative: '신선희',
	address: '서울특별시 강서구 공항대로 525, 1501 가-313호(등촌동, 비원오피스텔)',
	registrationNumber: '432-28-02155',
	mailOrderNumber: '제2026-서울강서-2463호',
	mailOrderNumberEn: '2026-서울강서-2463',
	ftcLookupUrl: 'https://www.ftc.go.kr/bizCommPop.do?wrkr_no=4322802155',
} as const;

export const koNavigation = [
	{ label: '제품', path: '/products/' },
	{ label: '회사 소개', path: '/about/' },
	{ label: '고객지원', path: '/support/' },
] as const;

export function withBase(path = '/') {
	const base = import.meta.env.BASE_URL.endsWith('/')
		? import.meta.env.BASE_URL
		: `${import.meta.env.BASE_URL}/`;
	if (path === '/' || path === '') return base;
	return `${base}${path.replace(/^\/+/, '')}`;
}

export function mailtoLink(subject?: string) {
	if (!SITE.supportEmail) return null;
	const query = subject
		? `?subject=${encodeURIComponent(subject)}`
		: '';
	return `mailto:${SITE.supportEmail}${query}`;
}
