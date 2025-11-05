# 배포 가이드

## Vercel 배포 방법

### 1. Vercel 계정 준비
1. [Vercel](https://vercel.com) 접속
2. GitHub 계정으로 로그인

### 2. 프로젝트 배포

#### 방법 A: GitHub 연동 (권장)
1. GitHub에 프로젝트 푸시
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Starbucks landing page"
   git branch -M main
   git remote add origin [YOUR_GITHUB_REPO_URL]
   git push -u origin main
   ```

2. Vercel 대시보드에서 "New Project" 클릭
3. GitHub 저장소 연결
4. 자동으로 배포 시작

#### 방법 B: Vercel CLI 사용
1. Vercel CLI 설치
   ```bash
   npm i -g vercel
   ```

2. 로그인
   ```bash
   vercel login
   ```

3. 배포
   ```bash
   vercel
   ```

4. 프로덕션 배포
   ```bash
   vercel --prod
   ```

### 3. 배포 확인
- Vercel이 제공하는 URL로 접속
- 모바일/데스크톱 모두 확인
- 예시: `https://your-project.vercel.app`

---

## 로컬 테스트

### 개발 서버
```bash
npm run dev
```
http://localhost:3000 접속

### 프로덕션 빌드 테스트
```bash
npm run build
npx serve out
```

---

## 환경 설정

현재 프로젝트는 환경 변수가 필요하지 않습니다.
모든 콘텐츠가 정적으로 생성됩니다.

---

## 도메인 연결 (선택)

1. Vercel 프로젝트 설정 > Domains
2. 커스텀 도메인 추가
3. DNS 설정 따라하기

---

## 문제 해결

### 빌드 실패 시
```bash
# 로컬에서 먼저 테스트
npm run build

# node_modules 재설치
rm -rf node_modules
npm install
```

### 이미지가 안 보일 때
- public/logo.svg 파일 확인
- next.config.js의 images 설정 확인

---

## 성능 최적화

현재 적용된 최적화:
- ✅ 정적 사이트 생성 (SSG)
- ✅ 이미지 최적화 설정
- ✅ CSS 번들 최적화
- ✅ 92.7 KB First Load JS (우수)

추가 최적화 가능:
- 웹폰트 로컬 호스팅
- 이미지 lazy loading
- 애니메이션 추가 시 성능 고려

