# VAMOS 사이트 디자인 초안 v01

기성품 판매를 중심으로 구성한 VAMOS 자사몰의 반응형 디자인 프로토타입입니다.

## 미리보기

`preview/VAMOS_홈_프로토타입.html`을 내려받아 브라우저로 열 수 있습니다.
실제 로그인·주문·결제·상담 전송은 연결하지 않은 검토용 초안입니다.

## 로컬 실행

Node.js 22 이상과 pnpm을 사용합니다.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

개발 주소: http://127.0.0.1:4173

```sh
pnpm build
```

## 홈 구성

H01 헤더·H02 브랜드 히어로 → H03 제작 가능 상품 → H07 베스트셀러 → H08 DIY 티셔츠 → H05 커스텀 제작 → H09 브랜드 스토리 → H10 푸터.

- 첫 화면: 스토어 / 커스텀 제작 바로가기
- 메뉴: 커스텀 제작 / 스토어 / 심판 전용관 / 브랜드
- 브랜드 슬로건: WINNING MENTALITY
- 한글 카피 검토안: 이기는 마음으로, 매일의 플레이를.
- 흑백 와이어프레임, 사진·이미지 빈 영역, VAMOS 로고 적용

## 파일

- `src/`: React 화면과 스타일
- `kit/`: 시안 요청 데모에 사용하는 Stageshow UI
- `public/assets/`: VAMOS 로고 원본 및 SVG
- `docs/VAMOS_홈_화면설계서.md`: 최신 화면설계서
- `preview/`: 바로 열 수 있는 단일 HTML
- `archive/`: 이후 재사용할 이전 홈 영역

기획 카피본: https://www.figma.com/board/kEvPmKU7DItuBPuibDP9XJ/?node-id=4-20

## 버전

- 브랜치: `design/site-draft-v01`
- 기준일: 2026-12-02
- 커밋 메시지: 사이트 디자인 초안 v01

Stageshow 출처: https://github.com/benjitaylor/skills/tree/main/stageshow
