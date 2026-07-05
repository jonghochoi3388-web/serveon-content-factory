# 더서브온 AI 콘텐츠 팩토리 — Claude Code 개발 세트

이 폴더는 컨설턴트가 **Claude Code**로 MVP 웹앱을 개발하기 위한 모든 자료입니다. 압축을 풀고 아래 순서대로 진행하면 바로 개발을 시작할 수 있습니다.

## 실행 방법 (개발 완료 후 — 여기부터 읽으세요)

앱 코드는 이미 이 폴더(`osmu-ClaudeCode`)에 스캐폴딩되어 있습니다. 아래 순서로 실행하십시오.

1. **의존성 설치** (최초 1회)
   ```
   npm install
   ```
2. **API 키 설정** — 프로젝트 루트의 `.env.local` 파일을 열어 `ANTHROPIC_API_KEY` 값을 채웁니다.
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ANTHROPIC_MODEL=claude-sonnet-5
   ```
   - 발급처: `console.anthropic.com`(→ `platform.claude.com`) — claude.ai 구독과는 별개 계정/결제입니다.
   - `.env.local`은 `.gitignore`에 포함되어 있어 Git에 커밋되지 않습니다.
   - 키가 없어도 앱은 실행되며, 헤더의 **"샘플 불러오기"** 버튼으로 API 호출 없이 데모용 예시 결과를 즉시 확인할 수 있습니다.
3. **개발 서버 실행**
   ```
   npm run dev
   ```
   브라우저에서 `http://localhost:3000`(포트가 사용 중이면 다른 포트로 자동 전환) 접속.
4. **프로덕션 빌드 확인** (배포 전 필수)
   ```
   npm run build
   ```

### 데모 시연 각본 (7/8 미팅 기준)

1. 좌측 패널에 실제 블로그 원문(또는 주제)을 붙여넣고 카테고리·타깃을 선택 → **콘텐츠 생성** 클릭
2. 성공 시 20초 이내 6종 콘텐츠(블로그 제목/인스타/페북/카카오FAQ/쇼츠/지식iN) + 안전 검수 + CTA가 표시됨
3. 네트워크·API 지연 등으로 실패하면, 자연스럽게 "미리 준비한 예시로 보여드리겠습니다"라며 헤더의 **샘플 불러오기** → 두 번째 샘플("위험 표현 2건 포함")을 선택해, 안전 검수 패널에 위험 표현과 대체 문구가 붉은색으로 하이라이트되는 것을 강조
4. 결과 카드의 **복사** 버튼으로 실제 채널에 붙여넣는 흐름을 시연
5. 하단 콘텐츠 운영판에서 상태값(아이디어→초안→검수→승인→발행완료)을 변경하고, 새로고침해도 유지됨을 보여줌

### Vercel 배포

`vercel` CLI 또는 Vercel 대시보드에서 이 폴더를 새 프로젝트로 연결한 뒤, Environment Variables에 `ANTHROPIC_API_KEY`와 `ANTHROPIC_MODEL`을 등록하면 별도 설정 없이 배포됩니다. (배포는 외부 계정에 영향을 주는 작업이므로 컨설턴트가 직접 `vercel` 계정으로 실행하십시오.)

---

## 폴더 구성

```
.
├── README.md                    (지금 보고 계신 파일 — 사람이 읽는 안내)
├── CLAUDE.md                    (Claude Code가 세션 시작 시 자동으로 읽는 지침)
├── PRD.md                       (제품 요구사항 명세서 — 전체 스펙의 원천)
└── demo-assets/
    ├── demo_samples.json        (데모용 입력 예시 2건 + AI 생성 결과, F10 폴백용)
    └── 사용가이드.md              (demo_samples.json 연동 방법 및 시연 각본)
```

## 사전 준비물

1. **Node.js 18 이상** 설치 확인
   ```
   node -v
   ```
2. **Claude Code** 설치 확인
   ```
   claude --version
   ```
   설치되어 있지 않다면 `npm install -g @anthropic-ai/claude-code` (또는 최신 안내는 공식 문서 참조)
3. **Anthropic API 키** 발급 — claude.ai Pro/Team 구독과는 **별개의 계정/결제**입니다
   - `console.anthropic.com` (→ `platform.claude.com`으로 연결) 접속 후 개발자 계정 생성
   - Billing에서 결제수단 등록 후 소액 크레딧 충전 (데모 규모면 $5~10 정도로 충분)
   - API Keys 메뉴에서 키 생성 (`sk-ant-...` 형태), 생성 시 1회만 표시되므로 안전한 곳에 즉시 보관

## 개발 시작 방법

1. 이 폴더 전체를 원하는 위치에 압축 해제
2. 터미널에서 이 폴더로 이동
   ```
   cd 더서브온-AI콘텐츠팩토리-ClaudeCode
   ```
3. Claude Code 실행
   ```
   claude
   ```
4. 아래와 같이 첫 프롬프트를 입력합니다 (그대로 복사해서 사용 가능)
   ```
   CLAUDE.md와 PRD.md를 전체 다 읽고, PRD.md 12장의 마일스톤(M1~M9) 순서대로
   더서브온 AI 콘텐츠 팩토리 MVP를 개발해줘. Plan 모드로 먼저 계획을 세우고
   TodoWrite로 마일스톤을 등록한 뒤 진행해줘. 최우선 목표는 7월 8일 데모가
   실패 없이 동작하는 것이야.
   ```
5. 프로젝트가 스캐폴딩되면(M1 완료 시점), `demo-assets/demo_samples.json`을 새로 생성된 `public/demo_samples.json` 위치로 복사하도록 Claude Code에게 요청하십시오.
   ```
   demo-assets/demo_samples.json 파일을 public/demo_samples.json으로 복사하고,
   demo-assets/사용가이드.md에 나온 대로 입력 템플릿 버튼과 F10 샘플 불러오기
   기능에 연결해줘.
   ```
6. API 키 발급이 끝나면 `.env.local` 파일을 프로젝트 루트에 만들고 아래 내용을 채웁니다.
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ANTHROPIC_MODEL=claude-sonnet-5
   ```

## 개발 중 확인 포인트

- 각 마일스톤(M1~M9)이 끝날 때마다 `npm run dev`로 직접 화면을 확인하십시오.
- `demo-assets/사용가이드.md`에 있는 "권장 시연 각본"대로 리허설을 한 번 해 보십시오. 특히 안전 검수 기능(위험 표현 하이라이트)이 실제로 작동하는지가 데모의 하이라이트입니다.
- 최종 점검은 `PRD.md` 14장 "완료 기준(Definition of Done)" 체크리스트로 하십시오.

## 문제가 생기면 (참조 위치)

| 궁금한 것 | 참조할 곳 |
|---|---|
| 어떤 기능이 있어야 하는지 | `PRD.md` 4장 (기능 요구사항) |
| 화면 구성이 어떻게 되어야 하는지 | `PRD.md` 5장 (화면 설계) |
| 데이터 구조 | `PRD.md` 6장 (데이터 모델) |
| API가 정확히 뭘 의미하는지 | `PRD.md` 7장 (API 명세) — 내부 `/api/generate`와 외부 Anthropic Claude API 두 층으로 구성 |
| AI에게 어떤 프롬프트를 줘야 하는지 | `PRD.md` 8장 (더서브온 전용 마스터 프롬프트, 그대로 사용) |
| 데모가 실패할까봐 걱정될 때 | `PRD.md` 13장 + `demo-assets/사용가이드.md` |
| 데모 이후 정식 운영으로 어떻게 키울지 | `PRD.md` 15장 (향후 확장 로드맵) |

## 이 세트와 Codex 세트의 관계

동일한 PRD 기능 요구사항을 컨설턴트 2명이 각각 Claude Code / Codex로 개발한 뒤, 7/8 미팅 후 더 나은 결과물 하나를 선택할 예정입니다. 두 세트는 기능 요구사항이 완전히 동일하므로, 이 폴더에서 임의로 기능을 추가하거나 줄이지 마십시오.
