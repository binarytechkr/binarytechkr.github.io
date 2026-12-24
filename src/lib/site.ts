export const SITE = {
	nameKo: '바이너리테크',
	nameEn: 'Binarytech',
	tagline: '모바일 게임을 기획하고 만들고 운영합니다.',
	taglineEn: 'We design, build and run mobile games.',
	description:
		'바이너리테크는 모바일 게임을 기획·개발·운영하는 독립 스튜디오입니다. 오늘도 단타, 고래칸, 카드 원정대, 뽑기파티를 서비스하고 새싹 영지를 준비하고 있습니다.',
	descriptionEn:
		'Binarytech is an independent studio that designs, builds and runs mobile games: Daily Trader, Whale Squares, Cardbound Expedition, Party Picker and the upcoming Sprout Estate.',
	contentReviewedAt: '2026-12-24',
	legalUpdatedAt: '2026-12-24',
	legalEffectiveAt: '개정 약관 게시일부터',
	repositoryName: 'binarytechkr.github.io',
} as const;

/** 전자상거래법 제10·13조 사업자 신원 정보. components/BusinessInfo.astro가 첫 화면 바닥글, 소개, 새싹 영지 약관(#operator)에 접어서 보여 준다. 전화번호는 운영자 결정으로 표시하지 않는다(2026-12-06). */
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

/** GitHub Pages는 응답 헤더를 바꿀 수 없어 <meta>로 넣는다. public/의 고정 방침 문서에도 같은 값을 쓴다. */
export const CONTENT_SECURITY_POLICY =
	"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'";

export const navigation = {
	ko: [
		{ label: '게임', path: '/products/' },
		{ label: '소개', path: '/about/' },
		{ label: '고객지원', path: '/support/' },
	],
	en: [
		{ label: 'Games', path: '/en/products/' },
		{ label: 'Studio', path: '/en/about/' },
		{ label: 'Support', path: '/en/support/' },
	],
} as const;

/** 한국어 경로를 현재 언어의 경로로 바꾼다. */
export function localePath(lang: 'ko' | 'en', path = '/') {
	return lang === 'en' ? `/en${path}` : path;
}

export function withBase(path = '/') {
	const base = import.meta.env.BASE_URL.endsWith('/')
		? import.meta.env.BASE_URL
		: `${import.meta.env.BASE_URL}/`;
	if (path === '/' || path === '') return base;
	return `${base}${path.replace(/^\/+/, '')}`;
}

/**
 * 문의 메일 링크의 속성. 주소는 HTML에 쓰지 않고 public/assets/contact.js가 누를 때 만든다.
 * 스크립트가 꺼져 있으면 고객지원의 문의 안내로 간다.
 */
export function mailLink(mode: 'open' | 'show' | 'inline', lang: 'ko' | 'en', subject?: string) {
	return {
		href: withBase(localePath(lang, '/support/#contact')),
		'data-mail': mode,
		'data-subject': subject,
	};
}
