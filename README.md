# VAMOS 홈페이지 운영

한국몰과 일본몰을 관리하는 팀의 시작 페이지입니다.

| 하고 싶은 일 | 어디서 시작하나요? |
|---|---|
| 배너 이미지나 문구를 바꾸고 싶어요 | [원본지도](docs/홈페이지-코드-구조.md)에서 몰과 화면을 찾습니다. 홈 배너는 현재 코드 수정이 필요한 항목입니다. |
| 상품명·판매가·게시글을 수정하고 싶어요 | [카페24 연동 관리표](https://docs.google.com/spreadsheets/d/1jPbR-3Ofw0Ah5ahjfozoERWHyisrQgaOLoCYPgDXnUg/edit)에서 관리자 메뉴를 찾습니다. |
| 화면이나 버튼이 제대로 작동하지 않아요 | 이 저장소에 접근할 수 있는 AI에게 “일본몰 장바구니가 한국어로 떠”처럼 알려주세요. AI가 [GitHub Issues](https://github.com/backtoooth/vamos_site/issues)에서 중복을 확인하고 이슈 링크를 돌려줍니다. |
| 예전에 왜 그렇게 결정했는지 알고 싶어요 | [운영 결정로그](docs/결정로그.md)를 확인합니다. |
| AI로 작업을 이어가고 싶어요 | [AGENTS.md](AGENTS.md)와 작업 인계 기록 (작업 PC의 `HANDOFF.md`)을 읽습니다. |

오류를 신고할 때는 가능한 경우 **한국몰·일본몰, 화면 주소, 어떤 버튼을 눌렀는지, 실제로 보인 내용**을 함께 적어주세요. 화면을 첨부할 때는 고객 이름과 주문번호를 가립니다. 이슈를 등록하려면 팀원의 AI 환경에 이 저장소를 읽고 이슈를 작성할 수 있는 권한이 필요합니다.

## 변경한 내용을 팀에 알리는 방법

- 코드 변경은 GitHub의 변경 제안(PR)에 대상 몰, 화면, 수정 내용, 확인 결과를 적고 검토를 요청합니다.
- 카페24 관리 화면에서 상품·게시글을 직접 변경한 경우, 공유가 필요한 변경은 GitHub 이슈에 변경한 사람, 날짜, 대상 몰, 확인 화면을 남깁니다. 카페24에서 저장한 내용은 GitHub에 자동으로 기록되지 않습니다.
- 카페24 대표 스킨에 반영한 날과 고객 주소에서 확인한 결과를 관련 PR이나 이슈에 남깁니다. GitHub 승인과 카페24 반영은 별도 단계입니다.

## 이전 디자인 시안 참고

VAMOS 자사몰 디자인의 v01~v06 실험 시안, 직접 편집하는 조립실, 사용자가 선택한 현재 조합 화면을 보관합니다.

**초기 시안의 마지막 작업 대상은 [조합 인터랙션 화면](preview/VAMOS_홈_조합_인터랙션.html)입니다** ([조합 화면](preview/VAMOS_홈_조합_화면.html)에 인터랙션을 복원한 버전). 기존 시안과 조립실은 유지합니다.

> AI 에이전트(Codex·Claude Code)로 이어서 작업할 때는 [AGENTS.md](AGENTS.md)와 HANDOFF.md (작업 PC의 `HANDOFF.md`)를 먼저 확인하세요.

## 화면 열기

HTML 파일을 내려받아 브라우저에서 열면 됩니다. GitHub 파일 보기 자체에서는 실행되지 않습니다.

- [현재 조합 화면](preview/VAMOS_홈_조합_화면.html)
- [시안 조립실](preview/VAMOS_시안_조립실.html)
- [시안 비교](preview/VAMOS_홈_시안_비교.html)
- [v01 기준 초안](preview/VAMOS_홈_프로토타입.html)
- [v02 Kyntravo](preview/VAMOS_홈_시안_v02.html)
- [v03 Sportix](preview/VAMOS_홈_시안_v03.html)
- [v04 Stravo](preview/VAMOS_홈_시안_v04.html)
- [v05 올리브영](preview/VAMOS_홈_시안_v05.html)
- [v06 와디즈](preview/VAMOS_홈_시안_v06.html)

## 작업 이어가기

초안 실험 인계 (작업 PC의 `docs/초안_실험_인계.md`)에 현재 기준과 조합 순서를 기록했습니다. [조립실 사용법](editor/README.md), [시안별 메모](docs/VARIANTS.md), [화면설계서](docs/VAMOS_홈_화면설계서.md)도 포함되어 있습니다.

조합 HTML은 정적 화면입니다. 브라우저 로컬 저장소와 사용자가 별도로 보관한 조합 JSON은 이 저장소에 포함되지 않습니다. 실제 로그인·주문·결제 기능은 연결하지 않았습니다.

## 개발

Node.js 22 이상 및 pnpm을 사용합니다.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
```

개발 주소: http://127.0.0.1:4173

개발 서버의 `?variant=v02`부터 `?variant=v06`으로 시안을 선택합니다. 기본 화면은 v01입니다. 현재 사용자 조합은 별도 HTML로 보관합니다.

```sh
pnpm build:editor
pnpm export:variant v06
```

`build:editor`는 preview의 기존 시안을 포함해 조립실을 생성합니다. 실험 시안을 다시 내보내기 전에는 기존 preview 파일을 보존하세요.

## 저장 구조

- src: 시안별 React 컴포넌트 및 스타일
- editor: 조립실 소스
- preview: 독립 HTML 결과물과 현재 조합
- docs: 설계·인계·검증 기록
- archive: 이전 영역 보관본
- kit: Stageshow UI. 출처: https://github.com/benjitaylor/skills/tree/main/stageshow
- public/assets: VAMOS 로고

## 버전

- 브랜치: design/draft-experiments
- 커밋 메시지: 초안 실험
- 이전 v01: design/site-draft-v01
