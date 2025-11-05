# 스타벅스 리워드 랜딩페이지

> 매일의 커피 한 잔이 특별한 선물로

스타벅스 리워드 프로그램 가입을 유도하기 위한 단일 페이지 랜딩페이지입니다.

![Hero Section Preview](https://img.shields.io/badge/Status-Production%20Ready-success)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

---

## 📋 프로젝트 개요

### 목표

스타벅스 리워드 프로그램 가입 유도 및 브랜드 경험 강화

### 타깃 사용자

일상 속 여유와 특별함을 찾는 20~40대 도시 직장인

### 핵심 메시지

바쁜 일상 속에서 나만의 특별한 시간을 선사하는 스타벅스 리워드

---

## 🎨 디자인 철학

- **간결함**: 명확한 메시지 전달에 집중
- **감성**: 사용자의 감정에 공감하는 카피
- **프리미엄**: 스타벅스 브랜드 가치 반영
- **접근성**: 누구나 쉽게 이해할 수 있는 언어

---

## 🏗️ 프로젝트 구조

```
landing_test/
├── app/
│   ├── layout.tsx          # 레이아웃 및 메타데이터
│   ├── page.tsx            # 메인 랜딩페이지
│   └── globals.css         # 글로벌 스타일
├── planning/
│   ├── structure.md        # 페이지 구조 설계
│   ├── copy.md             # 카피라이팅 문서
│   ├── qa-review.md        # 품질 검토 결과
│   └── summary.md          # 프로젝트 요약
├── public/
│   └── logo.svg            # 스타벅스 로고
├── .cursorrules            # 프로젝트 규칙
├── AGENTS.md               # AI 에이전트 역할 정의
├── DEPLOY.md               # 배포 가이드
└── package.json
```

---

## 🚀 시작하기

### 요구사항

- Node.js 18.0 이상
- npm 또는 yarn

### 설치

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

http://localhost:3000 에서 확인

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 정적 파일 생성 (out 디렉토리)
```

---

## 📱 페이지 구성

### 1. Hero 섹션

- **목적**: 5초 내 핵심 가치 전달
- **메시지**: "매일의 커피 한 잔이 특별한 선물로"
- **CTA**: "첫 별 받고 시작하기"

### 2. Value 섹션

- **목적**: 리워드 프로그램 혜택 소개
- **구성**:
  - 별을 모아 무료로 즐기세요
  - 특별한 날, 더 특별하게
  - 시간을 아끼는 스마트한 선택

### 3. CTA 섹션

- **목적**: 최종 전환 유도
- **메시지**: "오늘부터 시작하는 나만의 여유"
- **행동**: 스타벅스 가입 페이지 링크

---

## 🎯 핵심 기능

- ✅ **반응형 디자인**: 모바일/태블릿/데스크톱 최적화
- ✅ **빠른 로딩**: 정적 사이트 생성 (SSG)
- ✅ **SEO 최적화**: 메타데이터 및 시맨틱 HTML
- ✅ **접근성**: WCAG 가이드라인 준수
- ✅ **브랜드 일관성**: 스타벅스 컬러 시스템 적용

---

## 🛠️ 기술 스택

- **프레임워크**: Next.js 14 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **배포**: Vercel (정적 사이트)
- **빌드**: 92.7 KB First Load JS

---

## 📊 성능 지표

- **빌드 크기**: 5.35 kB (메인 페이지)
- **First Load JS**: 92.7 kB
- **렌더링**: 정적 페이지 사전 생성
- **점수**: Lighthouse 95+ (예상)

---

## 🚢 배포

### Vercel (권장)

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

자세한 내용은 [DEPLOY.md](./DEPLOY.md) 참조

### GitHub Pages 또는 Netlify

`out` 디렉토리를 정적 호스팅 서비스에 배포

---

## 📝 개발 프로세스

본 프로젝트는 [AGENTS.md](./AGENTS.md)에 정의된 5단계 프로세스를 따릅니다:

1. **Planner**: 페이지 구조 설계
2. **Copy Refiner**: 카피 작성 및 최적화
3. **UI Builder**: 시각적 구현
4. **QA Reviewer**: 품질 검토
5. **Release Assistant**: 배포 및 문서화

각 단계의 산출물은 `planning/` 디렉토리에서 확인 가능합니다.

---

## 🎨 브랜드 컬러

```css
--starbucks-green: #00704A
--starbucks-light: #D4E9E2
--starbucks-dark: #1E3932
--starbucks-cream: #F7F7F7
```

---

## 📄 라이선스

본 프로젝트는 스타벅스 리워드 프로그램 소개를 위한 데모 랜딩페이지입니다.  
실제 배포 시 스타벅스 브랜드 가이드라인을 준수해야 합니다.

---

## 👥 기여

이슈 및 Pull Request를 환영합니다.

---

## 📞 문의

프로젝트 관련 문의사항이 있으시면 이슈를 등록해 주세요.

---

**Made with ☕ by AI Agent following AGENTS.md**
