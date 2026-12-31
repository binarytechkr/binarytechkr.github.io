import { mailLink, withBase } from '../lib/site';
import { games, type Game, type Lang } from './games';

export interface FaqItem {
	id?: string;
	question: string;
	/** 내부에서 작성한 HTML. 외부 입력을 넣지 않는다. */
	answer: string;
}

const game = (slug: Game['slug']) => games.find((item) => item.slug === slug)!;
const store = (slug: Game['slug'], id: 'google' | 'apple', lang: Lang) =>
	game(slug).stores.find((item) => item.id === id)!.href[lang];
const mail = (slug: Game['slug'], lang: Lang, text: string) => {
	const attributes = mailLink('open', lang, game(slug).mailSubject[lang]);
	return `<a href="${attributes.href}" data-mail="${attributes['data-mail']}" data-subject="${attributes['data-subject']}">${text}</a>`;
};
/** 새싹 영지 설치 안내. 공개된 스토어에 맞춰 문장이 바뀐다. */
const saessakInstall = (lang: Lang) => {
	const stores = game('saessak').stores;
	const names = { google: 'Google Play', apple: 'App Store' } as const;
	if (lang === 'ko') {
		if (stores.length === 0) return p(`Google Play와 App Store 출시를 준비하고 있습니다. 공식 다운로드 링크는 출시 후 ${link('/products/saessak/', '새싹 영지 소개')}에 올립니다. 별도 APK는 배포하지 않습니다.`);
		const places = stores.map(({ id, href }) => `${id === 'google' ? 'Android는' : 'iPhone은'} ${out(href.ko, names[id])}`).join(', ');
		return p(`${places}에서 받을 수 있습니다. 별도 APK는 배포하지 않습니다.`);
	}
	if (stores.length === 0) return p(`We’re preparing for release on Google Play and the App Store. The official download links will appear on the ${link('/en/products/saessak/', 'Sprout Estate page')} when the game launches. We do not distribute APK files.`);
	const places = stores.map(({ id, href }) => `${id === 'apple' ? 'the ' : ''}${out(href.en, names[id])} for ${id === 'google' ? 'Android' : 'iPhone'}`).join(' or ');
	return p(`Get it on ${places}. We do not distribute APK files.`);
};
const link = (path: string, text: string) => `<a href="${withBase(path)}">${text}</a>`;
const out = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const p = (...paragraphs: string[]) => paragraphs.map((text) => `<p>${text}</p>`).join('');

const ko: Record<Game['slug'], FaqItem[]> = {
	danta: [
		{
			question: '오늘도 단타는 어디서 다운로드할 수 있나요?',
			answer: p(`Android는 ${out(store('danta', 'google', 'ko'), 'Google Play')}, iPhone은 ${out(store('danta', 'apple', 'ko'), 'App Store')}에서 받을 수 있습니다. 설치 가능 여부는 해당 국가의 공식 스토어에서 확인하세요. 이 사이트는 별도의 APK 파일이나 비공식 설치 경로를 제공하지 않습니다. 위 공식 링크에서 앱 이름이 오늘도 단타인지 확인하세요.`),
		},
		{
			question: '오늘의 장은 하루에 몇 번 할 수 있나요?',
			answer: p('첫 판 한 번과 같은 장을 다시 보는 복기 한 번입니다. 순위에는 첫 판이 쓰입니다. 자유 매매와 번개 매매는 횟수와 관계없이 새 장으로 즐길 수 있습니다.'),
		},
		{
			question: '실제 주식이나 투자 계좌와 연결되나요?',
			answer: p('아닙니다. 모든 종목·시세·수익은 가상이며 실제 투자나 투자 자문을 제공하지 않습니다. 금융 계좌를 연결하거나 실제 자산을 거래하지 않습니다.'),
		},
		{
			question: '게임 결과나 다이아를 현금으로 바꿀 수 있나요?',
			answer: p('아닙니다. 게임 결과와 가상 재화에는 현금 가치가 없으며 현금 보상·상금·출금·환전을 제공하지 않습니다. 다이아 충전팩은 Android의 Google Play, iOS의 App Store 인앱 결제로 제공하며, 구매한 다이아나 꾸미기도 현금으로 바꿀 수 없습니다.'),
		},
		{
			question: '순위표에 내 이름이 보이나요?',
			answer: p(`로그인하고 순위 참가를 고른 판만 올라갑니다. 기본은 날짜마다 바뀌는 익명 별칭이며 이메일과 이름, 사진은 표시하지 않습니다. 닉네임을 저장하면 지난 순위에도 그 이름이 표시됩니다. 순위 보기에서 ‘순위에서 빼기’를 누르면 그 날짜의 별칭과 점수가 사라집니다. 자세한 내용은 ${link('/privacy/danta/#ranking', '순위 데이터 안내')}에 있습니다.`),
		},
		{
			question: '게임 진행은 어디에 저장되나요?',
			answer: p(`완주 기록, 무료 업적·꾸미기와 화면·차트·언어 설정은 기기에 저장합니다. Google 또는 Apple 계정을 연결하면 Firebase 계정 식별자에 서버 다이아 지갑, 유료 꾸미기와 구매·복원 상태가 연결됩니다. 자세한 처리는 ${link('/privacy/danta/', '개인정보처리방침')}에서 확인할 수 있습니다.`),
		},
		{
			question: '계정 삭제는 어떻게 하나요?',
			answer: p(`앱에서 <strong>설정 → 계정 및 구매 → 계정 삭제</strong>로 이동해 요청할 수 있습니다. 앱을 사용할 수 없을 때는 로그인 없이 열리는 ${link('/account-deletion/danta/', '계정 및 데이터 삭제 안내')}에서 이메일 요청 경로를 이용하세요. 로그아웃과 계정 삭제는 서로 다르며, 기기 로컬 진행까지 지우려면 Android에서는 앱 저장공간 삭제 또는 앱 제거를, iPhone에서는 설정 → 일반 → iPhone 저장 공간 → 오늘도 단타 → 앱 삭제를 이용하세요. iPhone의 앱 정리하기는 데이터를 남깁니다.`),
		},
		{
			question: '광고는 언제 나오나요?',
			answer: p(`판이 끝난 뒤 15분에 한 번까지 전면 광고가 나올 수 있고, 결과 화면에서 ‘광고 보고 같은 장세 재도전’을 고르면 광고가 나옵니다. 광고 제거를 구매하면 둘 다 나오지 않습니다. iPhone에서는 개인 맞춤이 아닌 광고만 요청하며 추적 권한을 묻지 않습니다. 자세한 내용은 ${link('/privacy/danta/#ads', '광고 안내')}와 ${link('/privacy/danta/#ios', 'iOS 안내')}에 있습니다.`),
		},
	],
	goraekan: [
		{
			question: '고래칸은 어디서 받을 수 있나요?',
			answer: p(`Android는 ${out(store('goraekan', 'google', 'ko'), 'Google Play')}, iPhone은 ${out(store('goraekan', 'apple', 'ko'), 'App Store')}에서 무료로 받을 수 있습니다.`),
		},
		{
			question: '기기를 바꾸면 푼 퍼즐도 옮겨지나요?',
			answer: p('퍼즐 진행, 완성 기록, 조개와 바다 장식은 기기에만 저장됩니다. 회원가입이나 게임 서버가 없어 새 기기로 자동으로 옮겨지지 않습니다. 앱을 지우거나 앱 데이터를 삭제하면 기록도 사라질 수 있습니다. 운영체제 백업에 앱 데이터가 포함되는지는 기기 설정에 따라 다릅니다.'),
		},
		{
			question: '광고 제거를 샀는데 광고가 다시 나와요.',
			answer: p('구매할 때 쓴 스토어 계정으로 로그인한 뒤 게임 설정에서 구매를 복원하세요. 광고 제거는 한 번만 결제하며, 같은 스토어 계정에서 복원됩니다. Google Play와 App Store의 구매는 서로 이어지지 않습니다.'),
		},
		{
			question: '이용 통계 공유는 무엇인가요?',
			answer: p(`어떤 크기의 퍼즐이 얼마나 쓰이는지 등을 살피는 선택 기능이며 기본으로 꺼져 있습니다. 켜지 않아도 게임 기능은 같습니다. 설정에서 언제든 바꿀 수 있고, 항목은 ${link('/privacy/goraekan/', '개인정보처리방침')}에 적어 두었습니다.`),
		},
	],
	cardbound: [
		{
			question: '카드 원정대는 어디서 받을 수 있나요?',
			answer: p(`${out(store('cardbound', 'google', 'ko'), 'Google Play')}에서 받을 수 있습니다. 지금은 Android만 지원합니다.`),
		},
		{
			question: '어디까지 무료인가요?',
			answer: p('1막 보스가 나타나기 전까지 무료입니다. 이어지는 본편은 한 번 구매하면 모두 열리며 정기 결제가 아닙니다. 한국 가격은 7,900원이고, 실제 결제 금액은 Google Play 구매 화면을 따릅니다. 게임에 광고는 없습니다.'),
		},
		{
			question: '본편을 샀는데 잠겨 있어요.',
			answer: p(`인터넷에 연결하고, 구매할 때 쓴 Google Play 계정인지 확인한 뒤 구매를 복원하세요. 다시 결제하지 마세요. 그래도 열리지 않으면 ${mail('cardbound', 'ko', '문의 메일')}로 구매일과 Google Play 주문 번호를 알려 주세요.`),
		},
		{
			question: '연금술사와 인형사는 어떻게 여나요?',
			answer: p('기사로 원정을 한 번 마치면 두 영웅이 함께 열립니다.'),
		},
		{
			question: '원정 기록은 어디에 저장되나요?',
			answer: p(`진행 중인 원정과 성장, 설정은 기기에 저장됩니다. 앱 저장공간을 지우거나 앱을 제거하면 기록이 사라질 수 있습니다. 구매 기록 등 데이터 삭제 요청 방법은 ${link('/privacy/cardbound/#deletion', '데이터 삭제 안내')}에 있습니다.`),
		},
	],
	'party-picker': [
		{
			question: '뽑기파티는 어디서 받을 수 있나요?',
			answer: p(`Android는 ${out(store('party-picker', 'google', 'ko'), 'Google Play')}, iPhone은 ${out(store('party-picker', 'apple', 'ko'), 'App Store')}에서 받습니다. 설치하지 않고 쓰려면 토스 앱에서 ‘뽑기파티’를 검색하세요.`),
		},
		{
			question: '참가자 이름이 서버로 전송되나요?',
			answer: p('아닙니다. 이름과 게임 기록은 기기에만 저장되고 광고 요청에도 들어가지 않습니다. 결과 공유를 누르면 뽑힌 사람의 이름이 직접 고른 앱과 대상에게만 전달됩니다. 최근 결과는 최대 20판 또는 7일까지 남습니다.'),
		},
		{
			question: '광고는 언제 나오나요?',
			answer: p('단체 게임은 처음 설치하고 24시간 동안 전면 광고가 나오지 않습니다. 이후 네 판을 마칠 때마다 결과 전에 한 번 나오며, 홈과 게임 화면에서 미리 알립니다. 혼자 놀기는 일정 시간 플레이한 뒤 결과 전에 나올 수 있습니다. 보상형 광고는 보상 버튼을 누를 때만 나옵니다. 광고 제거를 한 번 구매하면 배너와 전면 광고가 사라지고, 보상은 광고 없이 받습니다.'),
		},
		{
			question: '광고 제거를 다른 기기에서도 쓸 수 있나요?',
			answer: p('같은 스토어 계정으로 로그인한 기기에서는 설정의 구매 복원으로 되살릴 수 있습니다. Google Play, App Store, 토스 앱의 구매는 서로 별개입니다.'),
		},
		{
			question: '이름과 기록을 지우려면 어떻게 하나요?',
			answer: p(`설정의 데이터 초기화를 누르면 참가자 이름과 게임 기록이 지워집니다. 광고 제거 구매는 취소되지 않습니다. 버전별 차이는 ${link('/privacy/party-picker/', '개인정보처리방침')}에서 확인하세요.`),
		},
	],
	saessak: [
		{
			question: '새싹 영지는 어디서 설치할 수 있나요?',
			answer: saessakInstall('ko'),
		},
		{
			question: '진행은 어디에 저장되며 기기를 바꾸면 어떻게 되나요?',
			answer: p('로그인 없이 플레이할 수 있습니다. 영지 진행과 골드, 무료 보석, 무료 보석만으로 산 상품, 생산 기록과 배치는 기기에 저장됩니다. 앱 데이터를 지우거나 기기를 바꾸면 사라질 수 있습니다. 운영체제 백업은 기기 설정에 따라 달라집니다.'),
		},
		{
			question: '다시 설치한 뒤 어떤 구매를 복구할 수 있나요?',
			answer: p(
				'<strong>설정 → 구매 복구</strong>에서 처음 구매할 때 연결한 계정으로 로그인하세요. Android에서는 Google, iPhone에서는 Apple을 사용합니다. 이메일이 같아도 서로 다른 계정입니다.',
				'남은 유료 보석과 유료 변경권, 광고 생략 패스와 유료 장식, 영지 시작 패키지의 구매 여부와 소품, 유료 보석을 써서 구매한 상품의 보유 내역을 복구할 수 있습니다. 소품은 영지에 다시 배치할 수 있습니다. 영지 시작 패키지는 구매 계정당 한 번입니다. 골드와 재료는 각 영지 저장 데이터에 구매 내역이 처음 반영될 때 한 번 지급합니다. 이미 쓴 보석·변경권과 첫걸음 꾸러미의 일회성 골드·가속은 다시 지급하지 않습니다.',
			),
		},
		{
			question: '결제한 상품이 보이지 않아요.',
			answer: p(`같은 상품을 다시 결제하지 마세요. 인터넷 연결을 확인하고 잠시 후 구매 복구를 시도하세요. 계속 처리 중이면 ${mail('saessak', 'ko', '새싹 영지 고객지원')}에 스토어, 구매일, 상품명과 주문 번호를 알려 주세요. 비밀번호나 인증 코드, 카드번호, 구매 토큰은 보내지 마세요.`),
		},
		{
			id: 'saessak-refunds',
			question: '청약 철회나 환불은 어떻게 신청하나요?',
			answer: p(`한국에서는 쓰지 않은 유료 상품의 청약 철회를 통상 공급일로부터 7일 안에 신청할 수 있습니다. 정확한 기산일과 예외는 약관을 확인하세요. 보석은 쓰지 않은 유료 보석만큼 철회할 수 있습니다. Android에서는 ${out('https://support.google.com/googleplay/workflow/9813244?hl=ko', 'Google Play 환불 요청')}에서 구매한 계정에서 해당 주문을 선택하거나, ${mail('saessak', 'ko', '새싹 영지 고객지원 메일')}로 주문번호(GPA로 시작), 상품명과 구매일을 보내 주세요. iPhone 구매는 Apple이 환불을 처리하므로 ${out('https://support.apple.com/118223', 'Apple 환불 안내')}를 따르세요. 상품별 조건과 미성년자 결제 취소는 ${link('/terms/saessak/#refunds', '청약 철회와 환불 조건')}에 있습니다.`),
		},
		{
			question: '환불하면 보석과 상품은 어떻게 되나요?',
			answer: p('환불이 끝나면 해당 결제로 받은 유료 보석, 영웅 변경권과 상품을 회수합니다. 이미 써서 모자란 변경권은 한 장당 보석 60개로 계산합니다. 남은 유료 보석으로도 모자라면 상점 위에 부족한 수량이 표시되며, 다음에 유료 보석을 구매할 때 부족분을 먼저 채우고 나머지를 받습니다. 보석으로 산 상품은 그대로 사용할 수 있습니다. 상품이 안내와 달라 철회했거나 미성년자 결제를 취소했는데 부족한 수량이 남아 있으면 고객지원에 알려 주세요.'),
		},
		{
			question: '광고를 보지 않아도 게임을 할 수 있나요?',
			answer: p(`네. 기본 보상과 게임 진행에는 광고 시청이 필요하지 않습니다. 추가 보상을 원할 때만 보상형 광고를 선택하며, 지점별 하루 한도가 있습니다. 광고 생략 패스를 보유하면 시청 없이 같은 보상을 받습니다. 1.0.4부터는 게임을 실행한 뒤 처음 광고 버튼을 누를 때만 광고 요청을 시작합니다. 이후 설정 → 정보 → 광고 요청 중지에서 다음 요청을 멈출 수 있습니다. 광고를 직접 선택하면 다시 불러옵니다. 1.0.3 이하에서는 설정에서 보상형 광고를 끌 수 있습니다. ${link('/privacy/saessak/#ads', '광고와 동의 안내')}를 참고하세요.`),
		},
		{
			question: '구매 계정과 데이터를 지우려면 어떻게 하나요?',
			answer: p(`<strong>설정 → 구매 계정 삭제 요청 → 삭제 요청</strong>을 선택한 후 다시 로그인하세요. 미처리 주문이 있으면 구매 복구를 먼저 진행하세요. 앱 없이도 ${link('/account-deletion/saessak/', '삭제 안내의 이메일')}로 요청할 수 있습니다. 처리 중에는 새 구매가 중단됩니다. 삭제한 구매 계정에 남은 유료 보석과 변경권, 유료 보석으로 산 상품은 복구할 수 없습니다. 같은 스토어 계정으로 산 광고 생략 패스와 가을 수확제 장식 묶음은 구매 복구에서 새 구매 계정에 다시 연결할 수 있습니다. 앱 삭제와 계정 삭제, 환불은 서로 별개입니다.`),
		},
		{
			question: '기기에 남은 영지 진행을 지우려면 어떻게 하나요?',
			answer: p(`Android에서는 설정 → 애플리케이션 → 새싹 영지 → 저장공간 → 데이터 삭제를 선택하거나 앱을 삭제하세요. iPhone에서는 설정 → 일반 → iPhone 저장 공간 → 새싹 영지 → 앱 삭제를 선택하세요. ‘앱 정리하기’는 데이터를 남깁니다. 백업 사본은 기기 백업 설정에서 관리합니다. 문의 메일이나 광고 관련 기록은 ${link('/privacy/saessak/#rights', '개인정보 권리 행사 안내')}에 따라 삭제를 요청할 수 있습니다.`),
		},
		{
			question: '새싹 영지에 관해 어디에 문의하나요?',
			answer: p(`${mail('saessak', 'ko', '새싹 영지 문의 메일 작성')}을 선택하거나 게임 설정의 ‘문의하기’를 이용하세요. 게임에서 열면 메일 제목에 앱 버전이 들어갑니다. 기기 정보나 식별자는 자동으로 첨부되지 않습니다.`),
		},
	],
};

const en: Record<Game['slug'], FaqItem[]> = {
	danta: [
		{
			question: 'Where can I download Daily Trader?',
			answer: p(`Get it on ${out(store('danta', 'google', 'en'), 'Google Play')} for Android or the ${out(store('danta', 'apple', 'en'), 'App Store')} for iPhone. Availability depends on your country’s store. We do not offer APK files or any other way to install it.`),
		},
		{
			question: 'How many times can I play Today’s Market?',
			answer: p('One first run and one replay of the same market each day. The ranking uses your first run. Free Trade and Blitz Trade give you a new market whenever you like.'),
		},
		{
			question: 'Is it connected to real stocks or a brokerage account?',
			answer: p('No. Every stock, price and return is fictional. The game does not offer real investing or investment advice, never connects to a financial account and never trades real assets.'),
		},
		{
			question: 'Can I turn results or diamonds into cash?',
			answer: p('No. Results and virtual items have no cash value, and there are no cash rewards, prizes, withdrawals or exchanges. That includes diamonds and cosmetics you bought through Google Play or the App Store.'),
		},
		{
			question: 'Does the ranking show my name?',
			answer: p(`Only runs you choose to rank while signed in appear on the board. By default you get an anonymous alias that changes each day; your email, name and photo are never shown. If you save a nickname, it also appears on past days. Choose Remove my entry to take that day’s alias and score off the board. See ${link('/en/privacy/danta/#ranking', 'Daily Ranking data')} for details.`),
		},
		{
			question: 'When do ads appear?',
			answer: p(`A full-screen ad may appear after a game ends, at most once every 15 minutes. An ad also plays if you choose to watch one and replay the same market. Ad removal turns off both. See ${link('/en/privacy/danta/#ads', 'advertising and consent')} for details.`),
		},
		{
			question: 'Where is my progress saved?',
			answer: p(`Completion records, free achievements, cosmetics and settings stay on your device. If you connect an account, your diamond wallet, paid cosmetics and purchase status are linked to it. See the ${link('/en/privacy/danta/', 'privacy policy')} for details.`),
		},
		{
			question: 'How do I delete my account?',
			answer: p(`In the app, open <strong>Settings → Account and Purchases → Delete Account</strong>. If you can’t use the app, follow the email steps on the ${link('/en/account-deletion/danta/', 'account and data deletion page')}; no sign-in is needed. Signing out does not delete your account. To remove progress from the device as well, clear the app’s storage or uninstall it.`),
		},
	],
	goraekan: [
		{
			question: 'Where can I get Whale Squares?',
			answer: p(`It is free on ${out(store('goraekan', 'google', 'en'), 'Google Play')} for Android and the ${out(store('goraekan', 'apple', 'en'), 'App Store')} for iPhone.`),
		},
		{
			question: 'Will my puzzles move to a new phone?',
			answer: p('Progress, finished puzzles, shells and sea decorations are saved on your device only. There is no account or game server, so they do not transfer automatically. Uninstalling the app or clearing its data can erase them. Whether a system backup includes app data depends on your device settings.'),
		},
		{
			question: 'I bought ad removal, but ads are back.',
			answer: p('Sign in with the store account you used to buy it, then restore purchases in the game’s settings. Ad removal is a one-time purchase and comes back on the same store account. Google Play and App Store purchases are separate.'),
		},
		{
			question: 'What does sharing usage statistics do?',
			answer: p(`It helps us see things like which puzzle sizes people play. It is optional, off by default and makes no difference to the game. You can change it in settings at any time, and the ${link('/en/privacy/goraekan/', 'privacy policy')} lists what is included.`),
		},
	],
	cardbound: [
		{
			question: 'Where can I get Cardbound Expedition?',
			answer: p(`It is on ${out(store('cardbound', 'google', 'en'), 'Google Play')}. Only Android is supported right now.`),
		},
		{
			question: 'How much of it is free?',
			answer: p('Everything up to the point where the Act 1 boss appears. One purchase then unlocks the full game; it is not a subscription. Google Play shows the price in your currency. There are no ads.'),
		},
		{
			question: 'I bought the full game, but it is still locked.',
			answer: p(`Connect to the internet, check that you are using the Google Play account you bought it with, and restore the purchase. Please don’t buy it again. If it stays locked, ${mail('cardbound', 'en', 'email us')} the purchase date and your Google Play order number.`),
		},
		{
			question: 'How do I unlock the Alchemist and the Puppeteer?',
			answer: p('Finish one expedition with the Knight and both heroes unlock.'),
		},
		{
			question: 'Where are my runs saved?',
			answer: p(`Your current run, growth and settings are saved on your device. Clearing the app’s storage or uninstalling it can erase them. To ask us to delete purchase-related data, see ${link('/en/privacy/cardbound/#deletion', 'data deletion requests')}.`),
		},
	],
	'party-picker': [
		{
			question: 'Where can I get Party Picker?',
			answer: p(`On ${out(store('party-picker', 'google', 'en'), 'Google Play')} for Android and the ${out(store('party-picker', 'apple', 'en'), 'App Store')} for iPhone.`),
		},
		{
			question: 'Are player names sent to a server?',
			answer: p('No. Names and game records stay on your device and are never added to ad requests. If you share a result, the picked name goes only to the app and people you choose. Recent results are kept for up to 20 rounds or seven days.'),
		},
		{
			question: 'When do ads appear?',
			answer: p('Group games have no full-screen ads for the first 24 hours after you install. After that, one appears before the result every four rounds, with a notice on the home and game screens first. Solo games may show one before the result after you have played for a while. Rewarded ads play only when you tap a reward button. A one-time purchase removes banner and full-screen ads and gives you the rewards without ads.'),
		},
		{
			question: 'Does ad removal work on my other devices?',
			answer: p('Yes, on devices signed in to the same store account. Use Restore purchases in settings. Google Play and App Store purchases are separate.'),
		},
		{
			question: 'How do I clear names and records?',
			answer: p(`Choose Reset data in settings. Your ad removal purchase is not affected. The ${link('/en/privacy/party-picker/', 'privacy policy')} explains the differences between versions.`),
		},
	],
	saessak: [
		{
			question: 'Where can I install Sprout Estate?',
			answer: saessakInstall('en'),
		},
		{
			question: 'Can I move my estate to a new phone?',
			answer: p('Your estate and free gems stay on your device. Clearing app data or switching phones can erase them. Restoring purchases does not transfer your estate.'),
		},
		{
			question: 'How do I recover a purchase?',
			answer: p('Open Settings → Restore Purchases. Use your original Google account on Android or Apple account on iPhone. These accounts are separate. You can recover unspent paid gems, unused paid hero change tickets and eligible items. Spent balances and one-time bonuses are not granted again.'),
		},
		{
			question: 'What if a paid item is missing?',
			answer: p(`Avoid buying the item again. Check your connection and try Restore Purchases. If that fails, ${mail('saessak', 'en', 'contact support')} with the store, order number, item and date. Never send a purchase token, password or payment details.`),
		},
		{
			id: 'saessak-refunds',
			question: 'How do I ask for a refund?',
			answer: p(`For Android purchases, use ${out('https://support.google.com/googleplay/workflow/9813244?hl=en', 'Google Play refunds')}. Apple handles refunds for iPhone purchases; see ${out('https://support.apple.com/118223', 'Apple’s refund guide')}. After a refund, the paid gems, hero change tickets and items from that purchase are taken back. Anything already spent is deducted from your next paid gems. If the item did not match its description or the purchase was made by a minor without consent, contact support to have that shortfall reviewed. The conditions for each item are in the ${link('/terms/saessak/#refunds', 'terms (Korean)')}.`),
		},
		{
			question: 'Can I turn off ads?',
			answer: p('Yes. From version 1.0.4, ads load only after you tap an ad button in a session. Then use Settings → Info → Stop ad requests to stop preloading until you choose an ad again. In earlier versions, turn off rewarded ads in Settings. You can always play and collect basic rewards without ads.'),
		},
		{
			question: 'How do I delete my purchase account?',
			answer: p(`Select Delete purchase account in Settings or submit your request by email without the app. ${link('/en/account-deletion/saessak/', 'Request account deletion')}`),
		},
	],
};

export const faq: Record<Lang, Record<Game['slug'], FaqItem[]>> = { ko, en };

/** 고객지원 페이지에서 게임별 구역에 붙이는 id. 앱이 연결하는 #faq, #saessak 주소를 유지한다. */
export const faqAnchor = (slug: Game['slug']) => (slug === 'danta' ? 'faq' : slug);
