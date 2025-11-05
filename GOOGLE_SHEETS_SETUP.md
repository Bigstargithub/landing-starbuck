# Google Sheets 연동 설정 가이드

## 1단계: Google Sheets 생성

1. [Google Sheets](https://sheets.google.com) 접속
2. 새 스프레드시트 생성
3. 시트 이름을 "랜딩페이지 리드" 등으로 변경

## 2단계: Google Apps Script 설정

1. Google Sheets에서 **확장 프로그램 > Apps Script** 메뉴 선택
2. 기본 코드를 삭제하고 `google-apps-script.js` 파일의 내용을 복사하여 붙여넣기
3. 프로젝트 이름을 "랜딩페이지 폼 핸들러"로 변경
4. **저장** 버튼 클릭 (Ctrl+S 또는 Cmd+S)

## 3단계: 웹 앱으로 배포

1. Apps Script 편집기에서 **배포 > 새 배포** 클릭
2. 설정:
   - **유형 선택**: "웹 앱"
   - **설명**: "랜딩페이지 폼 데이터 수집"
   - **다음 계정으로 실행**: "나"
   - **액세스 권한**: "모든 사용자" 선택 ⚠️ 중요!
3. **배포** 버튼 클릭
4. 권한 승인:
   - "권한 검토" 클릭
   - Google 계정 선택
   - "고급" > "안전하지 않은 페이지로 이동" 클릭
   - "허용" 클릭
5. **웹 앱 URL 복사** (예: `https://script.google.com/macros/s/ABC123.../exec`)

## 4단계: Next.js 프로젝트에 환경변수 설정

1. 프로젝트 루트에 `.env.local` 파일 생성
2. 복사한 URL을 입력:

```bash
NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

3. 개발 서버 재시작:

```bash
npm run dev
```

## 5단계: 테스트

1. 랜딩페이지 접속 (http://localhost:3000)
2. CTA 섹션으로 스크롤
3. 폼에 테스트 데이터 입력:
   - 이름: 홍길동
   - 이메일: test@example.com
   - 전화번호: 010-1234-5678
4. "첫 별 받고 시작하기" 버튼 클릭
5. "감사합니다! 곧 연락드리겠습니다." 메시지 확인
6. Google Sheets에서 데이터 확인

## 6단계: 프로덕션 배포

### Vercel 배포 시

1. Vercel 대시보드 접속
2. 프로젝트 선택 > Settings > Environment Variables
3. 환경변수 추가:
   - **Name**: `NEXT_PUBLIC_GOOGLE_SCRIPT_URL`
   - **Value**: Google Apps Script 웹 앱 URL
   - **Environment**: Production, Preview, Development 모두 선택
4. 재배포

### 다른 호스팅 서비스

각 서비스의 환경변수 설정 방법에 따라 `NEXT_PUBLIC_GOOGLE_SCRIPT_URL`을 추가하세요.

---

## 문제 해결

### 폼 제출 후 아무 반응이 없어요
- 브라우저 콘솔(F12)에서 에러 확인
- `.env.local` 파일이 올바르게 생성되었는지 확인
- 개발 서버를 재시작했는지 확인

### "설정 오류가 발생했습니다" 메시지가 나와요
- `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` 환경변수가 설정되지 않음
- `.env.local` 파일 생성 및 URL 입력 필요

### Google Sheets에 데이터가 저장되지 않아요
- Apps Script 배포 시 "액세스 권한"을 "모든 사용자"로 설정했는지 확인
- Apps Script URL이 정확한지 확인 (끝에 `/exec`가 있어야 함)
- Google Sheets의 Apps Script 로그 확인 (실행 > 로그)

### CORS 에러가 발생해요
- `mode: 'no-cors'`가 fetch 옵션에 포함되어 있는지 확인
- Google Apps Script는 CORS를 지원하지 않으므로 no-cors 모드 필수

---

## 데이터 관리

### 스프레드시트 구조
| 타임스탬프 | 이름 | 이메일 | 전화번호 |
|----------|------|--------|---------|
| 2025-11-06T00:00:00.000Z | 홍길동 | test@example.com | 010-1234-5678 |

### 데이터 내보내기
1. Google Sheets에서 **파일 > 다운로드 > CSV** 선택
2. Excel, CRM 등으로 가져오기

### 자동 알림 설정 (선택)
Apps Script에 이메일 알림 기능 추가 가능:

```javascript
// doPost 함수 내부에 추가
MailApp.sendEmail({
  to: 'your-email@example.com',
  subject: '새로운 리드 등록',
  body: `이름: ${data.name}\n이메일: ${data.email}\n전화번호: ${data.phone}`
});
```

---

## 보안 고려사항

- ✅ 환경변수로 URL 관리 (코드에 하드코딩 금지)
- ✅ `.env.local`은 `.gitignore`에 포함되어 Git에 업로드되지 않음
- ✅ Google Apps Script는 Google 인프라에서 실행되어 안전
- ⚠️ 스팸 방지를 위해 reCAPTCHA 추가 고려
- ⚠️ 개인정보 처리방침 페이지 추가 권장

---

## 추가 기능 아이디어

1. **자동 응답 이메일**: 폼 제출 시 사용자에게 확인 이메일 발송
2. **Slack 알림**: 새 리드 등록 시 Slack 채널에 알림
3. **데이터 검증**: 이메일 형식, 전화번호 형식 서버 측 검증
4. **중복 방지**: 같은 이메일로 여러 번 제출 방지
5. **통계 대시보드**: Google Data Studio로 리드 분석

---

**설정 완료!** 🎉

이제 랜딩페이지에서 수집된 모든 리드 정보가 자동으로 Google Sheets에 저장됩니다.

