# Binarytech

바이너리테크 공식 홈페이지의 Astro 정적 사이트입니다.

- 홈페이지: [binarytechkr.github.io](https://binarytechkr.github.io/)
- 배포: `main` 브랜치 · GitHub Actions · GitHub Pages

## 로컬 실행

```bash
pnpm install
pnpm dev
```

빌드와 검증:

```bash
pnpm run validate
```

## 내용 고치기

| 바꿀 것 | 고칠 곳 |
|---|---|
| 게임 소개, 스토어 링크, 화면 설명, 최근 업데이트 | `src/data/games.ts` |
| 자주 묻는 질문 | `src/data/faq.ts` |
| 사업자 정보, 메뉴, 보안 정책 | `src/lib/site.ts` |
| 문의 메일 주소 | `public/assets/contact.js` (아래 설명) |
| 게임 그림과 화면 | `public/assets/games/<게임>/` (`ko/`, `en/`에 같은 파일 이름으로) |
| 오늘도 단타·새싹 영지 정책 | `src/pages/{privacy,terms,account-deletion}/`, `src/pages/en/` |
| 고래칸·뽑기파티·카드 원정대 정책 | `public/**/privacy/<게임>/index.html` (모양은 `public/assets/legal.css`) |

새 버전을 내면 `games.ts`에서 해당 게임의 `update`에 날짜와 바뀐 내용을 적습니다. 홈과 소개 페이지는 날짜순으로 정렬됩니다.

새싹 영지를 출시하면 `games.ts`에서 `status`를 `live`로 바꾸고 `stores`에 링크를 넣은 다음, `src/views/Home.astro`의 첫 제목과 `src/views/Products.astro`의 소개 문장을 고칩니다.

앱과 스토어가 다음 주소로 직접 연결하므로 경로와 `#` 이름을 바꾸지 않습니다: `/privacy/*/`, `/terms/*/`, `/account-deletion/*/`, `/support/#saessak`, `/products/saessak/`, `/privacy/party-picker/#toss`, `/privacy/cardbound/#deletion`, `/app-ads.txt`.

## 도메인

사용자 지정 도메인은 GitHub Pages의 **Custom domain**에 연결하고, Actions 변수 `SITE_URL`과 `BASE_PATH`를 해당 주소에 맞게 설정합니다.

## 문의 메일 주소와 개인정보

문의 메일 주소는 자동 수집을 막기 위해 소스와 HTML에 그대로 쓰지 않습니다. `public/assets/contact.js`가 방문자가 누를 때 만듭니다. 주소를 바꾸려면 아래 명령의 결과를 `encodedAddress`에 넣습니다.

```sh
node -e "console.log(btoa([...process.argv[1]].reverse().join('')))" 새주소
```

페이지에 메일 링크를 넣을 때는 `mailLink()`(Astro) 또는 `data-mail` 속성(고정 HTML)을 씁니다.

사업자 정보는 전자상거래법상 표시 의무가 있어 첫 화면 바닥글, 소개, 새싹 영지 약관에 접어 두었습니다. 지우지 마세요.

`pnpm check:exposure`는 빌드 결과에 메일 주소가 그대로 들어갔거나 콘텐츠 보안 정책이 빠졌거나 정책 값이 서로 다르면 실패합니다. 정책 값을 바꿀 때는 `src/lib/site.ts`와 `public/`의 고정 HTML을 함께 고칩니다.
