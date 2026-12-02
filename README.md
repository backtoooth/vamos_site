# VAMOS 초안 실험

VAMOS 자사몰 디자인의 v01~v06 실험 시안, 직접 편집하는 조립실, 사용자가 선택한 현재 조합 화면을 보관합니다.

**앞으로 수정할 기준은 [현재 조합 화면](preview/VAMOS_홈_조합_화면.html)입니다.** 기존 시안과 조립실은 유지합니다.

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

[초안 실험 인계](docs/초안_실험_인계.md)에 현재 기준과 조합 순서를 기록했습니다. [조립실 사용법](editor/README.md), [시안별 메모](docs/VARIANTS.md), [화면설계서](docs/VAMOS_홈_화면설계서.md)도 포함되어 있습니다.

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
