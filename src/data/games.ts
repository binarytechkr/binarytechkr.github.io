/**
 * 다섯 게임의 소개·스토어·화면·정책 정보를 한곳에서 관리한다.
 * 새 버전을 내면 이 파일의 `update`와 `features`만 고치면 홈·게임 목록·상세가 함께 바뀐다.
 */
export type Lang = 'ko' | 'en';
export type Text = Record<Lang, string>;

export interface Screen {
	file: string;
	alt: Text;
	caption: Text;
}

export interface PolicyLink {
	label: Text;
	path: Text;
	/** 영어 화면에서도 한국어 문서로 연결되는 경우 */
	koreanOnly?: boolean;
}

export interface Game {
	slug: 'danta' | 'goraekan' | 'cardbound' | 'party-picker' | 'saessak';
	name: Text;
	status: 'live' | 'preparing';
	genre: Text;
	/** 한 줄 소개 */
	line: Text;
	lead: Text;
	metaDescription: Text;
	platforms: Text;
	operatingSystem: string[];
	price: Text;
	languages: Text;
	languageCodes: string[];
	save: Text;
	stores: { id: 'google' | 'apple'; href: Text }[];
	trailer?: Text;
	facts: { value: Text; label: Text }[];
	features: { title: Text; body: Text }[];
	screens: Screen[];
	screenSize: { width: number; height: number };
	screensNote?: Text;
	/** 홈과 상세 첫 화면에 쓰는 화면 (화면형 무대에서만 사용) */
	stageScreens?: string[];
	notice?: { title: Text; body: Text };
	update?: { date: string; title: Text; body: Text };
	policies: PolicyLink[];
	mailSubject: Text;
}

const same = (value: string): Text => ({ ko: value, en: value });
const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

const privacy = (slug: string): PolicyLink => ({
	label: { ko: '개인정보처리방침', en: 'Privacy policy' },
	path: { ko: `/privacy/${slug}/`, en: `/en/privacy/${slug}/` },
});
const terms = (slug: string): PolicyLink => ({
	label: { ko: '이용약관', en: 'Terms (Korean)' },
	path: same(`/terms/${slug}/`),
	koreanOnly: true,
});
const deletion = (slug: string, ko: string): PolicyLink => ({
	label: { ko, en: 'Account and data deletion' },
	path: { ko: `/account-deletion/${slug}/`, en: `/en/account-deletion/${slug}/` },
});

/**
 * 새싹 영지가 스토어에 공개되면 그 스토어를 true로 바꾼다.
 * 다운로드 버튼, 출시 표시, 홈·게임 목록·FAQ의 문장이 함께 바뀐다.
 */
const saessakOpen = { google: false, apple: false };
const saessakLive = saessakOpen.google || saessakOpen.apple;
const saessakPlatforms = (): Text => {
	if (saessakOpen.google && saessakOpen.apple) return same('Android · iOS');
	if (saessakOpen.google) return { ko: 'Android · iOS 준비 중', en: 'Android, iOS coming soon' };
	if (saessakOpen.apple) return { ko: 'iOS · Android 준비 중', en: 'iOS, Android coming soon' };
	return { ko: 'Android · iOS 출시 준비 중', en: 'Coming to Android and iOS' };
};

export const games: Game[] = [
	{
		slug: 'danta',
		name: { ko: '오늘도 단타', en: 'Daily Trader: Stock Game' },
		status: 'live',
		genre: { ko: '모의 주식 게임', en: 'Stock market game' },
		line: { ko: '모두가 같은 장에서 겨루는 5분 단타', en: 'Five minutes, one market, everyone trading it' },
		lead: {
			ko: '매일 새 장이 하나 열리고, 모두가 같은 시세를 받습니다. 가상 종목 7개의 차트와 호가를 읽으며 5분 동안 사고팔아 보세요.',
			en: 'A new market opens every day with the same prices for everyone. Read the charts and order books of seven fictional stocks and trade for five minutes.',
		},
		metaDescription: {
			ko: '매일 모두가 같은 장에서 겨루는 5분 단타 게임입니다. 가상 종목 7개의 차트와 호가를 읽고 사고팔아 보세요. Android·iOS 출시.',
			en: 'A five-minute trading game where everyone gets the same fictional market each day. Read charts and order books of seven made-up stocks. On Android and iOS.',
		},
		platforms: same('Android · iOS'),
		operatingSystem: ['Android', 'iOS'],
		price: { ko: '무료 · 광고와 인앱 결제', en: 'Free, with ads and in-app purchases' },
		languages: { ko: '한국어, 영어', en: 'Korean, English' },
		languageCodes: ['ko', 'en'],
		save: { ko: '기기에 저장 · 순위와 구매는 계정 연결', en: 'On your device; sign in for rankings and purchases' },
		stores: [
			{ id: 'google', href: same(play('com.binarytech.dantagame')) },
			{ id: 'apple', href: { ko: 'https://apps.apple.com/kr/app/id6832153568', en: 'https://apps.apple.com/us/app/id6832153568' } },
		],
		facts: [
			{ value: { ko: '5분', en: '5 min' }, label: { ko: '오늘의 장과 자유 매매', en: 'Today’s Market and Free Trade' } },
			{ value: { ko: '1분', en: '1 min' }, label: { ko: '번개 매매', en: 'Blitz Trade' } },
			{ value: { ko: '7종목', en: '7' }, label: { ko: '한 장에 열리는 가상 종목', en: 'fictional stocks per market' } },
			{ value: { ko: '13개', en: '13' }, label: { ko: '업적', en: 'achievements' } },
		],
		features: [
			{
				title: { ko: '오늘의 장', en: 'Today’s Market' },
				body: {
					ko: '첫 판은 하루에 한 번입니다. 끝난 뒤에는 같은 장을 한 번 더 열어 복기할 수 있습니다.',
					en: 'You get one first run a day. When it ends, you can replay the same market once to see what you missed.',
				},
			},
			{
				title: { ko: '오늘의 순위', en: 'Daily ranking' },
				body: {
					ko: '로그인하면 서버가 확인한 첫 판 기록으로 순위에 오릅니다. 점수는 내 수익률에서 7종목 평균을 뺀 값이고, 이름은 익명 별명이 기본입니다.',
					en: 'Sign in and your server-verified first run joins the ranking. Your score is your return minus the seven-stock average, shown under an anonymous alias by default.',
				},
			},
			{
				title: { ko: '시장가와 지정가', en: 'Market and limit orders' },
				body: {
					ko: '호가에 쌓인 잔량을 보며 주문합니다. 물량이 모자라면 일부만 체결되고, 남은 주문은 취소할 수 있습니다.',
					en: 'Orders fill against the volume in the order book. If there isn’t enough, you get a partial fill and can cancel the rest.',
				},
			},
			{
				title: { ko: '장비 두 개', en: 'Two pieces of equipment' },
				body: {
					ko: '불기둥 레이더, 속보 핀, 추세 돋보기, 개미 방어선, 볼린저 밴드 가운데 두 개를 골라 장에 들어갑니다.',
					en: 'Pick two of five before you start: Spike Radar, News Pin, Trend Lens, Volume Wall or Bollinger Bands.',
				},
			},
			{
				title: { ko: '번개 매매', en: 'Blitz Trade' },
				body: {
					ko: '5분 장세를 60초로 빠르게 돌립니다. 짧게 한 판만 하고 싶을 때 좋습니다.',
					en: 'A five-minute market played back in 60 seconds, for when you only have time for one.',
				},
			},
			{
				title: { ko: '도전 코드', en: 'Challenge codes' },
				body: {
					ko: '코드를 보내면 친구도 같은 종목, 같은 시세, 같은 뉴스로 한 판을 합니다. 결과 카드도 함께 보낼 수 있습니다.',
					en: 'Send a code and a friend plays the same stocks, prices and news. You can share your result card too.',
				},
			},
		],
		screens: [
			{
				file: 'home',
				alt: { ko: '오늘의 장 시작 버튼과 자유 매매, 번개 매매가 있는 홈 화면', en: 'Home screen with Today’s Market, Free Trade and Blitz Trade' },
				caption: { ko: '매일 새로 열리는 오늘의 장', en: 'A new market every day' },
			},
			{
				file: 'loadout',
				alt: { ko: '불기둥 레이더와 추세 돋보기를 장착한 출전 준비 화면', en: 'Match setup with Spike Radar and Trend Lens equipped' },
				caption: { ko: '장비 두 개를 골라 출전', en: 'Choose two pieces of equipment' },
			},
			{
				file: 'market',
				alt: { ko: '가상 종목 7개의 가격과 등락률이 나열된 시장 화면', en: 'Market list with prices and changes for seven fictional stocks' },
				caption: { ko: '거래대금과 등락으로 종목 찾기', en: 'Find a stock by turnover or price change' },
			},
			{
				file: 'chart',
				alt: { ko: '봉황에너지의 3분봉 차트와 볼린저 밴드', en: 'Three-minute candles and Bollinger Bands for Phoenix Energy' },
				caption: { ko: '분봉부터 일봉까지 보는 차트', en: 'Charts from three-minute to daily candles' },
			},
			{
				file: 'orderbook',
				alt: { ko: '매도 잔량과 매수 잔량이 쌓인 봉황에너지 호가창', en: 'Order book for Phoenix Energy with sell and buy volume' },
				caption: { ko: '매물벽이 보이는 호가', en: 'An order book that shows the walls' },
			},
		],
		screenSize: { width: 640, height: 1138 },
		notice: {
			title: { ko: '실제 투자와 관계없는 게임입니다', en: 'This is a game, with no real investing' },
			body: {
				ko: '이 게임의 종목·시세·수익은 모두 가상입니다. 실제 투자가 아니며 투자 자문을 제공하지 않습니다. 게임 결과와 재화에는 현금 가치가 없고, 현금 보상·상금·환전도 제공하지 않습니다.',
				en: 'All stocks, prices, and returns in this game are fictional. This is not real investing, and the game does not provide investment advice. Game results and virtual items have no cash value; no cash rewards, prizes, redemption, or cash-out are offered.',
			},
		},
		update: {
			date: '2026-12-03',
			title: { ko: '시즌 2 (2.0.0)', en: 'Season 2 (2.0.0)' },
			body: {
				ko: '오늘의 장과 오늘의 순위가 열렸습니다. 순위 전광판과 시상대, 상점 피팅룸도 새로 만들었습니다.',
				en: 'Today’s Market and the daily ranking are open, with a new leaderboard, podium and shop fitting room.',
			},
		},
		policies: [privacy('danta'), terms('danta'), deletion('danta', '계정 및 데이터 삭제')],
		mailSubject: { ko: '[오늘도 단타] 문의', en: '[Daily Trader] Support' },
	},
	{
		slug: 'goraekan',
		name: { ko: '고래칸', en: 'Whale Squares: Nonogram' },
		status: 'live',
		genre: { ko: '네모로직 퍼즐', en: 'Nonogram puzzles' },
		line: { ko: '찍지 않고 풀리는 네모로직 9,000개', en: '9,000 nonograms, no guessing needed' },
		lead: {
			ko: '숫자를 따라 칸을 칠하면 숨은 그림이 나옵니다. 모든 퍼즐은 논리만으로 풀리고 답은 하나입니다. 풀면서 모은 조개로 고래가 사는 바다를 꾸며 보세요.',
			en: 'Follow the numbers, fill the squares and a picture appears. Every puzzle has one solution you can reach by logic. Spend the shells you earn on a sea for your whale.',
		},
		metaDescription: {
			ko: '논리만으로 풀리는 네모로직 9,000개. 15×15부터 25×25까지 풀고, 모은 조개로 나만의 바다를 꾸밉니다. Android·iOS 출시.',
			en: '9,000 nonograms you can solve by logic alone, from 15×15 to 25×25. Earn shells and decorate your own sea. On Android and iOS.',
		},
		platforms: same('Android · iOS'),
		operatingSystem: ['Android', 'iOS'],
		price: { ko: '무료 · 광고, 광고 제거 1회 구매', en: 'Free with ads; one-time ad removal' },
		languages: { ko: '한국어, 영어, 일본어, 프랑스어, 독일어', en: 'English, Korean, Japanese, French, German' },
		languageCodes: ['ko', 'en', 'ja', 'fr', 'de'],
		save: { ko: '기기에만 저장 · 회원가입 없음', en: 'On your device only; no account' },
		stores: [
			{ id: 'google', href: same(play('kr.binarytech.goraekan')) },
			{ id: 'apple', href: { ko: 'https://apps.apple.com/kr/app/id6835263397', en: 'https://apps.apple.com/app/id6835263397' } },
		],
		facts: [
			{ value: { ko: '9,000개', en: '9,000' }, label: { ko: '답이 하나인 퍼즐', en: 'puzzles, one solution each' } },
			{ value: { ko: '3가지', en: '3' }, label: { ko: '15×15, 20×20, 25×25 크기', en: 'sizes: 15×15, 20×20, 25×25' } },
			{ value: { ko: '5편', en: '5' }, label: { ko: '조각을 모아 완성하는 큰 그림', en: 'giant pictures built from pieces' } },
			{ value: { ko: '126개', en: '126' }, label: { ko: '바다 6곳에 놓는 장식', en: 'decorations for six seas' } },
		],
		features: [
			{
				title: { ko: '하트부터 시작하는 연습', en: 'Start with a heart' },
				body: {
					ko: '5×5 하트와 10×10 돛단배로 규칙을 익힙니다. 이미 아는 분은 건너뛰면 됩니다.',
					en: 'Learn the rules on a 5×5 heart and a 10×10 sailboat, or skip straight to the puzzles.',
				},
			},
			{
				title: { ko: '세 바다, 세 크기', en: 'Three waters, three sizes' },
				body: {
					ko: '얕은 바다 1,500개, 푸른 바다 2,560개, 깊은 바다 4,940개. 깊어질수록 판이 커집니다.',
					en: '1,500 puzzles in Sunlit Shallows, 2,560 in Open Blue and 4,940 in Deep Sea. The deeper you go, the bigger the board.',
				},
			},
			{
				title: { ko: '큰 그림을 찾는 항해', en: 'Voyages' },
				body: {
					ko: '퍼즐 여러 개를 이어 커다란 풍경 하나를 완성합니다. 마지막 항해 아틀란티스는 27조각입니다.',
					en: 'Solve a set of puzzles to uncover one large scene. The last voyage, Atlantis, takes 27 pieces.',
				},
			},
			{
				title: { ko: '오늘의 퍼즐과 주간 항해', en: 'Daily puzzle, weekly voyage' },
				body: {
					ko: '하루 한 판을 풀 때마다 엽서가 한 칸씩 열립니다. 놓친 날은 일요일까지 채울 수 있습니다.',
					en: 'Each daily puzzle opens one more part of a postcard. Missed a day? You have until Sunday to catch up.',
				},
			},
			{
				title: { ko: '나의 바다', en: 'My Sea' },
				body: {
					ko: '바다 6곳에 산호와 물고기, 보물상자를 원하는 자리에 놓습니다. 고래는 그 사이를 헤엄칩니다.',
					en: 'Place coral, fish and treasure chests wherever you like across six seas while the whale swims through.',
				},
			},
			{
				title: { ko: '무료 실수 확인', en: 'Free mistake check' },
				body: {
					ko: '틀린 칸이 있는지는 언제든 무료로 확인합니다. 막힌 줄은 힌트가 다음 칸을 짚어 줍니다.',
					en: 'Check for wrong squares any time at no cost. When a line has you stuck, a hint points to the next square.',
				},
			},
		],
		screens: [
			{
				file: 'home',
				alt: { ko: '등대 앞 바다에 고래가 떠 있는 홈 화면', en: 'Home screen with a whale in front of a lighthouse' },
				caption: { ko: '이어서 풀기와 오늘 미션', en: 'Pick up where you left off' },
			},
			{
				file: 'grid',
				alt: { ko: '20×20 판에 고래 그림이 59% 채워진 풀이 화면', en: 'A 20×20 puzzle, 59% filled, showing a whale' },
				caption: { ko: '숫자를 따라 칸 칠하기', en: 'Fill squares by the numbers' },
			},
			{
				file: 'solved',
				alt: { ko: '퍼즐을 완성해 고래 모양 나무 그림이 나온 화면', en: 'A solved puzzle revealing a whale-shaped tree' },
				caption: { ko: '완성하면 나오는 숨은 그림', en: 'The picture you uncovered' },
			},
			{
				file: 'collection',
				alt: { ko: '완성한 그림이 색으로 채워진 얕은 바다 목록', en: 'Sunlit Shallows list with finished pictures in colour' },
				caption: { ko: '푼 그림이 모이는 목록', en: 'Your finished pictures' },
			},
			{
				file: 'mega-done',
				alt: { ko: '27조각을 모두 맞춘 아틀란티스 큰 그림', en: 'The finished 27-piece picture of Atlantis' },
				caption: { ko: '27조각으로 완성한 아틀란티스', en: 'Atlantis, made of 27 pieces' },
			},
			{
				file: 'sea',
				alt: { ko: '산호와 거북, 보물상자를 놓은 나의 바다', en: 'My Sea decorated with coral, a turtle and a treasure chest' },
				caption: { ko: '조개로 꾸미는 나의 바다', en: 'A sea decorated with your shells' },
			},
		],
		screenSize: { width: 640, height: 1138 },
		stageScreens: ['grid', 'sea'],
		update: {
			date: '2026-12-18',
			title: { ko: '1.0.12', en: '1.0.12' },
			body: {
				ko: '오늘의 퍼즐과 주간 항해가 생겼습니다. 하트와 돛단배 연습판, 무료 실수 확인도 더했습니다.',
				en: 'Added a daily puzzle and weekly voyage, heart and sailboat practice boards, and a free mistake check.',
			},
		},
		policies: [privacy('goraekan')],
		mailSubject: { ko: '[고래칸] 문의', en: '[Whale Squares] Support' },
	},
	{
		slug: 'cardbound',
		name: { ko: '카드 원정대', en: 'Cardbound Expedition' },
		status: 'live',
		genre: { ko: '카드 전략 게임', en: 'Card strategy' },
		line: { ko: '같은 카드 세 장이 하나로 합쳐집니다', en: 'Three matching cards become one stronger card' },
		lead: {
			ko: '손에는 매번 무작위 카드 일곱 장이 들어옵니다. 같은 카드 세 장을 모아 더 강한 한 장을 만들고, 열여덟 번의 전투 끝에 있는 보스까지 나아가세요.',
			en: 'Every hand deals you seven random cards. Collect three of a kind to forge a stronger one, and fight through eighteen battles to the final boss.',
		},
		metaDescription: {
			ko: '같은 카드 세 장이 자동으로 합쳐지는 카드 전략 게임. 영웅 3명, 전투 18번, 보스 7명. 광고 없이 오프라인으로 즐깁니다. Android 출시.',
			en: 'A card strategy game where three matching cards merge into one. Three heroes, eighteen battles, seven bosses. No ads, playable offline. On Android.',
		},
		platforms: same('Android'),
		operatingSystem: ['Android'],
		price: { ko: '1막 보스 앞까지 무료 · 본편 7,900원 1회 구매', en: 'Free up to the Act 1 boss; one purchase unlocks the full game' },
		languages: {
			ko: '한국어, 영어, 일본어, 중국어 간체·번체 등 10개 언어',
			en: '10 languages, including English, Japanese, Spanish and German',
		},
		languageCodes: ['ko', 'en', 'zh-Hans', 'zh-Hant', 'es', 'ru', 'fr', 'de', 'pt-BR', 'ja'],
		save: { ko: '기기에 저장 · 회원가입 없음', en: 'On your device; no account' },
		stores: [{ id: 'google', href: same(play('com.binarytechkr.cardgame')) }],
		trailer: {
			ko: 'https://www.youtube.com/watch?v=M2EZgpNKuzQ',
			en: 'https://www.youtube.com/watch?v=x5Ux5hjz_Uo',
		},
		facts: [
			{ value: { ko: '3명', en: '3' }, label: { ko: '카드가 서로 다른 영웅', en: 'heroes, each with their own cards' } },
			{ value: { ko: '30장', en: '30' }, label: { ko: '영웅마다 쓰는 카드', en: 'cards per hero' } },
			{ value: { ko: '18번', en: '18' }, label: { ko: '세 막에 걸친 전투', en: 'battles across three acts' } },
			{ value: { ko: '7명', en: '7' }, label: { ko: '원정마다 만나는 보스 후보', en: 'bosses to run into' } },
		],
		features: [
			{
				title: { ko: '세 장이 모이면 합성', en: 'Three of a kind' },
				body: {
					ko: '같은 카드 세 장이 모이는 순간 별이 하나 더 붙은 카드로 합쳐집니다. 따로 누를 버튼은 없습니다.',
					en: 'The moment you hold three matching cards, they merge into one with an extra star. There is no button to press.',
				},
			},
			{
				title: { ko: '보관하고, 다시 뽑고', en: 'Reserve and reroll' },
				body: {
					ko: '세 번째 카드를 기다릴 때는 보관함에 넣어 둡니다. 골드로 남은 손패를 바꾸거나 레벨을 올릴 수도 있습니다.',
					en: 'Waiting on a third copy? Keep the pair in reserve. Gold swaps the rest of your hand or raises your level.',
				},
			},
			{
				title: { ko: '기사, 연금술사, 인형사', en: 'Knight, Alchemist, Puppeteer' },
				body: {
					ko: '기사로 원정을 한 번 마치면 연금술사와 인형사가 합류합니다. 영웅이 바뀌면 카드도 모두 바뀝니다.',
					en: 'Finish one expedition as the Knight and the other two join you. A new hero means a completely new set of cards.',
				},
			},
			{
				title: { ko: '전투 사이의 상점', en: 'Shops between battles' },
				body: {
					ko: '같은 카드를 한 장 더 사거나, 상위 등급 카드를 들이거나, 가진 카드를 다듬습니다.',
					en: 'Buy one more copy, pick up a rarer card or refine one you already have.',
				},
			},
			{
				title: { ko: '원정 등급 10단계', en: 'Ten expedition grades' },
				body: {
					ko: '원정이 끝나도 성장은 남습니다. 강해진 만큼 더 어려운 등급에 도전할 수 있습니다.',
					en: 'Growth carries over after each run, so you can take on harder grades as you get stronger.',
				},
			},
			{
				title: { ko: '광고 없이 오프라인으로', en: 'No ads, no connection' },
				body: {
					ko: '광고가 없고 인터넷 없이도 진행됩니다. 연결은 본편을 구매하거나 복원할 때만 필요합니다.',
					en: 'There are no ads and you can play offline. You only need a connection to buy or restore the full game.',
				},
			},
		],
		screens: [
			{
				file: 'battle',
				alt: { ko: '기사가 폭풍 베기 카드로 바위 골렘을 겨누는 전투 화면', en: 'The Knight aims Blade Storm at a rock golem' },
				caption: { ko: '카드를 끌어 적을 겨누는 전투', en: 'Drag a card to aim' },
			},
			{
				file: 'merge',
				alt: { ko: '몰아베기 카드 세 장이 모여 합쳐지기 직전의 화면', en: 'Three Flurry cards about to merge' },
				caption: { ko: '세 장이 모여 합성되는 순간', en: 'Three Flurry cards about to merge' },
			},
			{
				file: 'puppeteer',
				alt: { ko: '인형사가 생명 거두기 카드를 쓰는 전투 화면', en: 'The Puppeteer plays a life-draining card' },
				caption: { ko: '피해를 주며 회복하는 인형사', en: 'The Puppeteer heals by dealing damage' },
			},
			{
				file: 'alchemist',
				alt: { ko: '연금술사가 적 전체에 화상을 입히는 전투 화면', en: 'The Alchemist burns every enemy' },
				caption: { ko: '불씨를 이어 터뜨리는 연금술사', en: 'The Alchemist chains burning damage' },
			},
			{
				file: 'boss',
				alt: { ko: '2막 성벽 광장 보스 강철 성문 기사가 등장하는 화면', en: 'The Act 2 boss, an iron gate knight, appears' },
				caption: { ko: '2막 보스, 강철 성문 기사', en: 'The Act 2 boss makes an entrance' },
			},
			{
				file: 'shop',
				alt: { ko: '너구리 상인이 카드를 파는 성벽 광장의 상점', en: 'A raccoon merchant sells cards at the rampart square shop' },
				caption: { ko: '성벽 광장의 상점', en: 'The rampart square shop' },
			},
		],
		screenSize: { width: 1280, height: 720 },
		update: {
			date: '2026-12-13',
			title: { ko: '12월 업데이트', en: 'December update' },
			body: {
				ko: '음악과 효과음을 모두 새로 만들고 전투·카드·상점·지도 화면을 읽기 쉽게 다듬었습니다. 새 적과 쉼터 이야기를 더하고 난이도도 조정했습니다.',
				en: 'All music and sound effects are new, and battle, card, shop and map screens are easier to read. Added new enemies and rest-stop stories, and adjusted the difficulty.',
			},
		},
		policies: [
			privacy('cardbound'),
			{
				label: { ko: '데이터 삭제 요청', en: 'Data deletion requests' },
				path: { ko: '/privacy/cardbound/#deletion', en: '/en/privacy/cardbound/#deletion' },
			},
		],
		mailSubject: { ko: '[카드 원정대] 문의', en: '[Cardbound Expedition] Support' },
	},
	{
		slug: 'party-picker',
		name: { ko: '뽑기파티', en: 'Party Picker' },
		status: 'live',
		genre: { ko: '모임용 뽑기 게임', en: 'Party games' },
		line: { ko: '휴대폰 한 대로 정하는 오늘의 주인공', en: 'One phone decides who’s it' },
		lead: {
			ko: '커피 살 사람, 발표 순서, 벌칙 받을 사람을 게임으로 정합니다. 이름을 넣고 룰렛이나 풍선, 폭탄 버튼을 고르면 바로 시작합니다. 2명부터 30명까지 함께합니다.',
			en: 'Who’s buying coffee? Who goes first? Add names, pick the wheel, the balloon or the bomb button, and let the game decide. Works for groups of 2 to 30.',
		},
		metaDescription: {
			ko: '커피 내기, 발표 순서, 벌칙을 정하는 모임용 뽑기 게임. 단체 게임 22가지를 2~30명이 휴대폰 한 대로 즐깁니다. Android·iOS·토스.',
			en: 'Settle who pays, who goes first and who takes the dare. 22 group games for 2 to 30 people on a single phone. On Android and iOS.',
		},
		platforms: { ko: 'Android · iOS · 토스 앱', en: 'Android · iOS' },
		operatingSystem: ['Android', 'iOS'],
		price: { ko: '무료 · 광고, 광고 제거 1회 구매', en: 'Free with ads; one-time ad removal' },
		languages: { ko: 'Android 10개 언어 · iOS 한국어, 영어', en: '10 languages on Android; English and Korean on iOS' },
		languageCodes: ['ko', 'en'],
		save: { ko: '기기에만 저장 · 회원가입 없음', en: 'On your device only; no account' },
		stores: [
			{ id: 'google', href: same(play('kr.binarytech.party_picker')) },
			{ id: 'apple', href: { ko: 'https://apps.apple.com/kr/app/id6832210026', en: 'https://apps.apple.com/app/id6832210026' } },
		],
		facts: [
			{ value: { ko: '22가지', en: '22' }, label: { ko: '함께 하는 단체 게임', en: 'group games' } },
			{ value: { ko: '9가지', en: '9' }, label: { ko: '혼자 하는 게임', en: 'solo games' } },
			{ value: { ko: '30명', en: '30' }, label: { ko: '한 판에 들어가는 최대 인원', en: 'players at most in one round' } },
			{ value: { ko: '1대', en: '1' }, label: { ko: '필요한 휴대폰', en: 'phone needed' } },
		],
		features: [
			{
				title: { ko: '운으로, 아니면 실력으로', en: 'Luck or skill' },
				body: {
					ko: '룰렛과 풍선은 운에 맡깁니다. 억울하다면 5초 맞히기나 반응속도처럼 실력으로 겨루는 게임을 고르세요.',
					en: 'The wheel and the balloon are pure luck. If that feels unfair, try stopping a timer at five seconds or a reaction test.',
				},
			},
			{
				title: { ko: '이름 없이 손가락 뽑기', en: 'Finger pick' },
				body: {
					ko: '각자 화면에 손가락을 하나씩 올리면 그중 하나가 뽑힙니다. 한 번에 인식하는 손가락 수는 기기마다 다릅니다.',
					en: 'Everyone puts a finger on the screen and one gets picked. How many fingers it can track depends on the phone.',
				},
			},
			{
				title: { ko: '조 나누기', en: 'Split into teams' },
				body: {
					ko: '같은 색 카드를 뽑은 사람끼리 한 조가 됩니다. 조별 인원은 고르게 나뉩니다.',
					en: 'Draw cards and join the people with your colour. Team sizes come out even.',
				},
			},
			{
				title: { ko: '단톡방에 결과 보내기', en: 'Send the result' },
				body: {
					ko: '뽑힌 사람과 게임 이름을 단체 채팅방에 바로 알립니다. 조 나누기는 조별 명단으로 보냅니다.',
					en: 'Post who was picked, and in which game, to your group chat. Team splits are sent as full lists.',
				},
			},
			{
				title: { ko: '기다릴 때는 혼자 놀기', en: 'Something to do while you wait' },
				body: {
					ko: '귤 따기 10, 스도쿠, 2048, 도넛 금고 등 9가지가 있고 오늘의 게임이 매일 바뀝니다.',
					en: 'Nine solo games, including Sudoku, 2048 and a make-ten puzzle, with a different daily pick.',
				},
			},
			{
				title: { ko: '예고하고 나오는 광고', en: 'Ads with a warning' },
				body: {
					ko: '단체 게임은 설치 후 24시간 동안 전면 광고가 없습니다. 그 뒤에는 네 판마다 한 번, 미리 알린 다음 나옵니다.',
					en: 'Group games have no full-screen ads for the first 24 hours. After that, there is one every four rounds, and we tell you first.',
				},
			},
		],
		screens: [
			{
				file: 'wheel',
				alt: { ko: '네 사람 이름이 적힌 돌려돌려 룰렛', en: 'Lucky wheel with four names' },
				caption: { ko: '돌려돌려 룰렛', en: 'Lucky wheel' },
			},
			{
				file: 'balloon',
				alt: { ko: '펌프로 풍선을 부는 조마조마 풍선', en: 'Balloon nerves, with a pump and a balloon' },
				caption: { ko: '조마조마 풍선', en: 'Balloon nerves' },
			},
			{
				file: 'five-seconds',
				alt: { ko: '5초 맞히기에서 뽑힌 사람을 알리는 결과 화면', en: 'Result screen for the five-second game' },
				caption: { ko: '딱! 5초 결과 발표', en: 'Five-second challenge results' },
			},
			{
				file: 'bomb',
				alt: { ko: '번호 버튼 가운데 폭탄을 찾는 폭탄 버튼', en: 'Bomb button, where one numbered button hides the bomb' },
				caption: { ko: '폭탄 버튼', en: 'Bomb button' },
			},
			{
				file: 'fingers',
				alt: { ko: '검은 판에 올린 손가락 가운데 하나가 뽑힌 화면', en: 'One finger lit up as the pick on a dark board' },
				caption: { ko: '손가락 뽑기', en: 'Finger pick' },
			},
			{
				file: 'tangerine',
				alt: { ko: '숫자가 적힌 귤을 묶어 10을 만드는 귤 따기', en: 'Tangerines with numbers to group into tens' },
				caption: { ko: '혼자 놀기, 귤 따기 10', en: 'Solo: tangerines that add up to ten' },
			},
		],
		screenSize: { width: 640, height: 1385 },
		stageScreens: ['wheel', 'balloon', 'fingers'],
		update: {
			date: '2026-11-28',
			title: { ko: '연말 업데이트', en: 'Holiday update' },
			body: {
				ko: '산타 캡슐 뽑기와 트리 별 달기를 추가했습니다. 도넛 금고는 난이도를 세 단계로 고를 수 있습니다.',
				en: 'Added a Santa capsule machine and a tree star puzzle. Donut Vault now has three difficulty levels.',
			},
		},
		policies: [
			privacy('party-picker'),
			{
				label: { ko: '토스 앱 버전 안내', en: 'Toss app version' },
				path: { ko: '/privacy/party-picker/#toss', en: '/en/privacy/party-picker/#toss' },
			},
		],
		mailSubject: { ko: '[뽑기파티] 문의', en: '[Party Picker] Support' },
	},
	{
		slug: 'saessak',
		name: { ko: '새싹 영지', en: 'Sprout Estate' },
		status: saessakLive ? 'live' : 'preparing',
		genre: { ko: '방치형 영지 경영', en: 'Idle farm and castle builder' },
		line: { ko: '순무밭 하나로 시작해 성을 세웁니다', en: 'Start with turnips, end up with a castle' },
		lead: {
			ko: '작은 밭을 일궈 성이 있는 영지로 키우는 방치형 경영 게임입니다. 공방에서 만든 장비를 수호신에게 입혀 원정의 탑으로 보내세요.',
			en: 'Grow a small turnip patch into a castle estate. Craft gear in your workshops, equip a guardian and send them up the Expedition Tower.',
		},
		metaDescription: {
			ko: '순무밭에서 시작해 성을 세우는 방치형 영지 경영 게임. 공방에서 만든 장비를 수호신에게 입혀 원정의 탑에 도전합니다.',
			en: 'An idle farm game that starts with turnips and grows into a castle. Craft gear, equip a guardian and climb the Expedition Tower.',
		},
		platforms: saessakPlatforms(),
		operatingSystem: ['Android', 'iOS'],
		price: { ko: '무료 · 선택형 보상 광고와 인앱 결제', en: 'Free, with optional rewarded ads and in-app purchases' },
		languages: { ko: '한국어, 영어, 일본어 등 7개 언어', en: '7 languages, including English, Japanese and Spanish' },
		languageCodes: ['ko', 'en', 'ja', 'de', 'fr', 'pt-BR', 'es-MX'],
		save: { ko: '기기에 저장 · 로그인 없이 시작', en: 'On your device; no sign-in to start' },
		stores: [
			...(saessakOpen.google ? [{ id: 'google' as const, href: same(play('kr.binarytech.saessak')) }] : []),
			...(saessakOpen.apple ? [{ id: 'apple' as const, href: { ko: 'https://apps.apple.com/kr/app/id6846735744', en: 'https://apps.apple.com/us/app/id6846735744' } }] : []),
		],
		facts: [
			{ value: { ko: '3명', en: '3' }, label: { ko: '함께할 수호신', en: 'guardians to choose from' } },
			{ value: { ko: '12단계', en: '12' }, label: { ko: '성을 키우는 단계', en: 'castle levels' } },
			{ value: { ko: '7개', en: '7' }, label: { ko: '지원 언어', en: 'languages' } },
			{ value: { ko: '0개', en: '0' }, label: { ko: '배너와 전면 광고', en: 'banner or full-screen ads' } },
		],
		features: [
			{
				title: { ko: '수호신 루카, 로빈, 루미', en: 'Luca, Robin and Lumi' },
				body: {
					ko: '해태 기사 루카는 보스전에 강합니다. 꽃사슴 궁수 로빈은 짧은 채집과 가공을, 반달곰 마법사 루미는 긴 채집을 잘합니다.',
					en: 'Luca the haetae knight is best against bosses. Robin the deer archer speeds up short jobs, and Lumi the bear mage gets more from long gathering.',
				},
			},
			{
				title: { ko: '자리를 비워도 도는 공방', en: 'Workshops that keep going' },
				body: {
					ko: '나무를 켜고 쇠를 두드리는 일을 예약해 두면 게임을 끈 동안에도 차례대로 진행됩니다.',
					en: 'Queue up planks and swords, then close the game. The jobs carry on in order while you are away.',
				},
			},
			{
				title: { ko: '원정의 탑', en: 'The Expedition Tower' },
				body: {
					ko: '무기와 장신구, 방어구를 갖춘 수호신이 한 층씩 올라갑니다. 10층마다 보스가 기다립니다.',
					en: 'Your guardian climbs floor by floor with the weapon, charm and armour you made. A boss waits on every tenth floor.',
				},
			},
			{
				title: { ko: '손으로 꾸미는 영지', en: 'An estate of your own' },
				body: {
					ko: '연못에 다리를 놓고 꽃밭을 가꿉니다. 눈 덮인 겨울 같은 계절 풍경도 있으며, 일부는 따로 판매합니다.',
					en: 'Bridge the pond, plant flower beds and change the season. Some seasonal looks are sold separately.',
				},
			},
			{
				title: { ko: '볼지 말지 고르는 광고', en: 'Ads only if you want them' },
				body: {
					ko: '추가 보상을 받고 싶을 때만 광고를 봅니다. 보지 않아도 기본 보상과 진행은 그대로입니다.',
					en: 'Watch an ad only when you want an extra reward. Skip them all and the basic rewards and progress stay the same.',
				},
			},
			{
				title: { ko: '결과가 정해진 유료 상품', en: 'You know what you’re buying' },
				body: {
					ko: '무작위로 나오는 유료 상품은 팔지 않습니다. 무엇을 받는지 보고 고를 수 있습니다.',
					en: 'No paid item is randomised. You can see what you will get before you pay.',
				},
			},
		],
		screens: [
			{
				file: 'guardians',
				alt: { ko: '해태 기사 루카, 꽃사슴 로빈, 반달곰 루미 가운데 고르는 화면', en: 'Choosing between Luca the haetae, Robin the deer and Lumi the bear' },
				caption: { ko: '함께할 수호신 고르기', en: 'Choose your guardian' },
			},
			{
				file: 'estate',
				alt: { ko: '성 아래로 밭과 공방이 펼쳐진 영지', en: 'Fields and workshops spread out below the castle' },
				caption: { ko: '성 레벨 11의 영지', en: 'An estate at castle level 11' },
			},
			{
				file: 'tower',
				alt: { ko: '원정의 탑 100층에서 별빛 용과 싸우는 루카', en: 'Luca fights the Starlight Dragon on floor 100' },
				caption: { ko: '원정의 탑 100층, 별빛 용', en: 'Floor 100, the Starlight Dragon' },
			},
			{
				file: 'forge',
				alt: { ko: '대장간에서 검 제작을 예약한 화면', en: 'Swords queued up in the forge' },
				caption: { ko: '예약해 두는 대장간', en: 'Queue up work at the forge' },
			},
			{
				file: 'hero',
				alt: { ko: '무기와 장신구, 방어구를 갖춘 로빈의 장비 화면', en: 'Robin’s weapon, charm and armour' },
				caption: { ko: '직접 만든 장비로 무장', en: 'Gear up with what you made' },
			},
			{
				file: 'winter',
				alt: { ko: '눈이 덮인 겨울 영지', en: 'The estate covered in snow' },
				caption: { ko: '눈 내린 겨울 영지', en: 'The estate in winter' },
			},
		],
		screenSize: { width: 640, height: 936 },
		policies: [privacy('saessak'), terms('saessak'), deletion('saessak', '구매 계정 및 데이터 삭제')],
		mailSubject: { ko: '[새싹 영지] 문의', en: '[Sprout Estate] Support' },
	},
];

export const liveGames = games.filter((game) => game.status === 'live');

/** 최근 업데이트가 앞에 오도록 정렬한 목록 */
export const updates = games
	.flatMap((game) => (game.update ? [{ game, ...game.update }] : []))
	.sort((a, b) => b.date.localeCompare(a.date));

export const storeLabels = { google: 'Google Play', apple: 'App Store' } as const;
