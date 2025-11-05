/**
 * Google Apps Script - 랜딩페이지 폼 데이터를 Google Sheets에 저장
 *
 * 설정 방법:
 * 1. Google Sheets 생성
 * 2. 확장 프로그램 > Apps Script 메뉴 선택
 * 3. 아래 코드를 복사하여 붙여넣기
 * 4. 배포 > 새 배포 > 유형: 웹 앱
 * 5. 액세스 권한: "모든 사용자"로 설정
 * 6. 배포 후 받은 URL을 .env.local의 NEXT_PUBLIC_GOOGLE_SCRIPT_URL에 입력
 */

function doPost(e) {
  try {
    // 스프레드시트 설정
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // 헤더가 없으면 추가
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["타임스탬프", "이름", "이메일", "전화번호"]);
    }

    // POST 데이터 파싱
    const data = JSON.parse(e.postData.contents);

    // 데이터 추가
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || "",
      data.email || "",
      data.phone || "",
    ]);

    // 성공 응답
    return ContentService.createTextOutput(
      JSON.stringify({
        status: "success",
        message: "데이터가 저장되었습니다.",
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    // 에러 응답
    return ContentService.createTextOutput(
      JSON.stringify({
        status: "error",
        message: error.toString(),
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// GET 요청 테스트용
function doGet(e) {
  return ContentService.createTextOutput(
    "Google Apps Script가 정상 작동 중입니다."
  ).setMimeType(ContentService.MimeType.TEXT);
}
