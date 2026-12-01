# blue-meteor-studio.github.io

Blue Meteor Studio의 웹사이트. <https://blue-meteor-studio.github.io> 에서 볼 수 있다.

한 페이지짜리 사이트다: 소개, 대표작(Last Marble Crusher, Ninefall Survivors), footer. 대표작은 한 번에 한 게임씩 보여 주는 슬라이드 쇼로, 4초마다 다음 게임으로 넘어간다. 두 게임 모두 "개발 중"과 제목만 보여 준다.

## 빠른 사실

| 항목 | 값 |
|---|---|
| 프레임워크 | [Astro](https://astro.build) 7 (정적 사이트), TypeScript |
| 언어 | 영어 `/`, 한국어 `/ko/`. 브라우저 언어가 한국어면 `/`에서 `/ko/`로 보낸다 |
| 배포 | `main`에 push하면 GitHub Actions가 빌드해 GitHub Pages에 올린다 (`.github/workflows/deploy.yml`) |
| Node | 22.23.4 이상 |
| 글꼴 | 스튜디오 이름은 Jost, 그 밖의 제목은 Barlow Condensed(둘 다 파일이 저장소에 있다), 본문과 한글은 기기의 시스템 글꼴 |

## 명령어

```sh
npm install        # 처음 한 번
npm run dev        # 개발 서버: http://localhost:4321
npm run build      # 타입 검사(astro check) 후 dist/ 에 빌드. 배포도 이 명령을 쓴다
npm run preview    # 빌드한 dist/ 를 그대로 띄워 본다
npm run brand      # 로고의 원본에서 brand/ 와 public/ 의 그림을 다시 만든다 (brand/README.md)
```

## 폴더

| 경로 | 내용 |
|---|---|
| `src/pages/` | 주소마다 파일 하나: `index.astro`(영어), `ko/index.astro`(한국어), `404.astro` |
| `src/components/` | 화면 조각. `Home.astro`가 `Hero` → `About` → `Games`를 차례로 놓는다 |
| `src/layouts/Base.astro` | 모든 페이지의 틀: `<head>`(제목, 언어별 주소, 공유 카드), 헤더, footer |
| `src/data/games.ts` | 게임 목록: 슬라이드 순서, 제목, 슬라이드 뒤에 그릴 그림의 종류 |
| `src/i18n/index.ts` | 사이트의 문구 전부 (언어별), 언어 목록 |
| `src/lib/random.ts` | 빌드할 때마다 같은 값이 나오는 난수. 첫 화면의 별과 구슬 떼 그림이 쓴다 |
| `src/styles/global.css` | 색과 글꼴 변수, 공통 클래스(`.button`, `.chip`, `.display` …) |
| `src/assets/fonts/` | 글꼴 파일과 라이선스(OFL): Barlow Condensed(제목), Jost(스튜디오 이름) |
| `public/` | 그대로 올라가는 파일: 파비콘, 공유 이미지 `og.png`, `robots.txt`. 그림은 `npm run brand`가 만든다 |
| `brand/` | 로고와 이름 글자형의 원본(`brand/source/`)과 거기서 만든 파일(SVG). 고치는 법은 `brand/README.md` |

## 로고

고리 하나(유성)와 그 오른쪽 아래의 파란 빛 한 줄(유성이 공기를 밀어내는 자리)로 이루어진다. 이름 BLUE METEOR에서 O 자리에 놓인 그림과 같은 그림이다.

- 고리에는 정해진 색이 없다. 놓이는 곳의 글자 색을 따른다: 어두운 배경에서는 흰색에 가까운 색(`#e9fbf6`), 흰 배경에서는 남색(`#10132a`).
- 파란 빛은 어느 배경에서나 같은 파랑(`#3c6dec`)이다.
- 크기별 그림을 따로 두지 않는다. 16px 파비콘까지 같은 그림을 쓴다.

| 파일 (`brand/`) | 쓰는 곳 |
|---|---|
| `logo-mark-on-dark.svg` | 어두운 배경. 사이트가 쓰는 색이다 |
| `logo-mark-on-light.svg` | 흰 배경과 밝은 배경 |
| `logo-mark-mono-white.svg`, `logo-mark-mono-navy.svg` | 색을 하나만 쓸 수 있을 때 |
| `wordmark-on-dark.svg`, `wordmark-on-light.svg`, `wordmark-mono-white.svg`, `wordmark-mono-navy.svg` | 이름 글자형(BLUE METEOR / STUDIO)을 같은 네 가지 색으로. 글자가 윤곽선이라 글꼴 없이도 열린다 |

로고의 모양과 색은 `brand/source/logo.mjs` 한 곳에 있다. 사이트(`src/components/Logo.astro`)는 그 파일을 읽어서 그리고, `brand/`와 `public/`의 그림은 `npm run brand`가 그 파일에서 만든다. 원본이 무엇이고 무엇을 바꾸려면 어디를 고치는지는 `brand/README.md`에 있다.

- 이름 글자형(`Wordmark.astro`): 사이트에서 스튜디오 이름을 그릴 때는 언제나 이것을 쓴다. Jost 글꼴의 자간 넓은 대문자 BLUE METEOR에서 O 자리에 로고를 놓고(`frame="letter"`), STUDIO를 그 아래 가운데에 작게 놓는다. 글자 O는 복사와 검색을 위해 화면 밖에 그대로 남겨 둔다. 크기는 놓이는 곳의 글자 크기를 따른다. 헤더, 첫 화면의 제목, footer가 쓴다.
- 로고만(`frame="symbol"`): 이름이 들어갈 자리가 없는 휴대폰 폭의 헤더.
- 첫 화면(`Hero.astro`)에서는 왼쪽 위에서 내려온 가는 빛줄기가 이름의 O에 닿는다. 닿는 자리는 글자형 안에서 O가 놓인 위치를 재서 적어 둔 값이다(`.hero__trail`). 글자형의 자간이나 O의 크기를 바꾸면 그 값도 함께 고친다(`npm run brand`가 새 값을 재서 알려 준다).

`public/`의 파비콘(`favicon.svg`, `favicon-32.png`), 홈 화면 아이콘(`apple-touch-icon.png`), `icon-512.png`는 이 로고로 만든 그림이고, 공유 이미지(`og.png`)는 첫 화면과 같은 구성(이름 글자형과 빛줄기)으로 만든 그림이다. 파비콘은 32px에서 고리가 정확히 20px이 되게 놓았다(가장자리가 픽셀 경계에 맞아 또렷하다). 이 그림들은 손으로 그린 것이 아니다. 로고나 글자형을 바꾸면 `npm run brand`로 다시 만든다.

## 무엇을 고치려면 어디를

| 하려는 일 | 고칠 곳 |
|---|---|
| 문구 (첫 화면, 소개, 대표작, 메뉴, footer) | `src/i18n/index.ts` (영어 `en`과 한국어 `ko`를 함께 고친다. 키가 빠지면 타입 검사가 실패한다) |
| 연락 메일 주소 (소개와 footer에 보인다) | `src/i18n/index.ts`의 `site.email` |
| 게임 제목, 슬라이드 순서 | `src/data/games.ts` |
| 게임 추가 | `src/data/games.ts`에 `Game`을 하나 더 만들어 `games`에 넣는다. 슬라이드와 탭이 하나씩 늘어난다. 슬라이드 뒤의 그림은 `art`로 고른다: `swarm`(구슬 떼), `fall`(떨어지는 빛 아홉 개). 새 그림은 `src/components/GameArt.astro`에 더한다 |
| 슬라이드 쇼의 넘김 간격(4초)과 넘어가는 시간 | `src/components/Games.astro`의 `SHOW_FOR`, `MOVE_FOR` (밀리초) |
| 스크린샷, 특징 목록, 웹 플레이 버튼을 다시 보이기 | 2026-12-01에 뺐다. 그 전의 화면 조각(`GameFeature.astro`, `Gallery.astro`, `FeatureIcon.astro`)과 스크린샷(`src/assets/games/`), 문구는 커밋 `fa15feb`에 그대로 있다: `git checkout fa15feb -- <경로>` |
| 색, 글자 크기 | `src/styles/global.css`의 `:root` 변수 |
| 로고, 이름 글자형, 아이콘, 공유 이미지 | `brand/README.md`의 표를 따른다. 원본을 고치고 `npm run brand` |
| 언어 추가 | `src/i18n/index.ts`의 `locales`와 사전, `astro.config.mjs`의 `i18n.locales`와 sitemap, `src/pages/<언어>/index.astro`, `src/data/games.ts`의 언어별 문구 |
| 주소(도메인) 변경 | `astro.config.mjs`의 `site`, `src/i18n/index.ts`의 `site.url`, `public/robots.txt` |
