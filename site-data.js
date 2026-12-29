/*
  사이트 목록 파일입니다. 홈, 전체 도구, 해설 글 화면이 모두 이 파일을 읽습니다.

  [새 도구 추가]  만든 HTML 파일을 올리고, "tools" 안에 한 줄을 추가합니다.
    {"id":"new-tool","name":"새 도구 이름","cat":"cat-life","words":"함께 검색될 말","date":"2027-01-15"},

  [새 글 추가]  "guides" 안에 한 줄을 추가합니다. topic에 상황 이름을 적으면 그 상황에 자동으로 묶입니다.
    {"id":"guide-new","name":"글 제목","label":"퇴사","desc":"한두 문장 소개","words":"함께 검색될 말","topic":["resign"],"date":"2027-01-15"},

  [새 상황 추가]  "topics" 안에 한 줄을 추가합니다. 홈에서는 short가 버튼 이름이 되고, 버튼을 누르면 title과 steps가 보입니다.

  id   : 파일 이름에서 .html을 뺀 것
  cat  : "cats"에 있는 분야 이름
  date : 적으면 "최근 달라진 점"에 자동으로 나옵니다 (생략 가능)
  noindex : 1이면 사이트맵에 넣지 않습니다. 검색에서 빼려면 그 HTML 파일에 robots noindex 줄도 있어야 합니다 (생략 가능)
  rec  : 1이면 홈의 "추천"에 나옵니다 (생략 가능)
  줄 끝의 쉼표를 빠뜨리지 마세요. 새 주소는 sitemap.xml에도 한 줄 추가합니다.
*/
window.SITE = {
  "cats": [
    {"id": "cat-life", "name": "돈·직장"},
    {"id": "cat-house", "name": "부동산"},
    {"id": "cat-event", "name": "결혼·장례·사고"},
    {"id": "cat-daily", "name": "생활·건강·학습"},
    {"id": "cat-dev", "name": "개발·변환"},
    {"id": "cat-security", "name": "보안·네트워크"},
    {"id": "cat-pc", "name": "PC·게임"},
    {"id": "cat-fun", "name": "테스트·놀이"}
  ],
  "topics": [
    {"id": "resign", "short": "퇴사", "title": "퇴사를 앞두고 있다면", "steps": [["resign-schedule", "할 일과 기한 정리"], ["guide-resign-date", "퇴사일 정하기"], ["severance-tool", "퇴직금 계산"], ["unemployment-tool", "실업급여 알아보기"]]},
    {"id": "job", "short": "취업·알바", "title": "알바나 새 직장을 구한다면", "steps": [["wage-convert-tool", "시급을 월급으로 바꿔 보기"], ["weekly-holiday-tool", "주휴수당 확인"], ["salary-tool", "실수령액 계산"], ["guide-job-offer", "연봉 제안 비교하기"]]},
    {"id": "home", "short": "집", "title": "집을 알아보고 있다면", "steps": [["pyeong-price-tool", "평당가 비교"], ["loan-tool", "대출 상환금 계산"], ["broker-fee-tool", "중개수수료 확인"], ["guide-home-cost", "추가로 드는 돈 보기"], ["move-schedule", "이사 일정 정리"]]},
    {"id": "wedding", "short": "결혼", "title": "결혼을 준비한다면", "steps": [["wedding-checklist", "준비 일정 세우기"], ["wedding-budget", "예산 계산"], ["guide-wedding-cancel", "예식장 취소 위약금"], ["dday-tool", "기념일 날짜 확인"]]},
    {"id": "car", "short": "자동차·사고", "title": "차를 사거나 사고가 났다면", "steps": [["cartax-tool", "취득세 계산"], ["guide-car-cost", "차를 살 때 드는 돈 보기"], ["accident-checklist", "사고 현장 대응"], ["guide-accident-settle", "합의 전에 확인하기"]]},
    {"id": "funeral", "short": "장례", "title": "가족이 돌아가셨다면", "steps": [["funeral-schedule", "할 일과 기한 정리"], ["guide-inherit-debt", "빚이 있을 때 고르기"], ["funeral-checklist", "준비서류 확인"], ["funeral-cost", "장례 비용 계산"], ["inheritance-tax-tool", "상속세 계산"]]},
    {"id": "later", "short": "노후·증여", "title": "노후와 증여를 준비한다면", "steps": [["pension-tool", "국민연금 예상액 보기"], ["guide-pension-timing", "연금 받을 나이 비교"], ["guide-gift-timing", "증여 시기 비교"]]},
    {"id": "apply", "short": "지원서", "title": "지원서를 쓰고 있다면", "steps": [["guide-apply-form", "글자 수와 사진 기준 보기"], ["char-counter", "글자 수 세기"], ["photo-compress", "사진 용량 줄이기"], ["age-tool", "만나이 확인"]]},
    {"id": "study", "short": "공부·시험", "title": "공부에 집중하고 싶다면", "steps": [["guide-study-review", "하루 분량 정하기"], ["vocab-tool", "영어단어 외우기"], ["focus-rpg-timer", "집중 시간 재기"], ["sleep-cycle", "잘 시간 정하기"]]},
    {"id": "meet", "short": "모임·회식", "title": "모임이나 회식이 있다면", "steps": [["menu-tool", "메뉴 고르기"], ["team-tool", "팀 나누기와 추첨"], ["alcohol-caffeine-tool", "술 깨는 시간 짐작하기"], ["guide-hangover-drive", "다음 날 운전 조심하기"]]},
    {"id": "parents", "short": "부모님", "title": "부모님과 함께 쓴다면", "steps": [["guide-kiosk-parents", "연습 순서와 쉬운 말 보기"], ["kiosk-tool-v2", "키오스크 연습"], ["senior-memory-game", "기억력 게임"], ["pension-tool", "국민연금 예상액 보기"]]},
    {"id": "trip", "short": "해외여행", "title": "해외여행을 간다면", "steps": [["dday-tool", "출발일까지 날짜 세기"], ["convert-tool", "환율과 단위 바꾸기"], ["worldclock-tool", "현지 시간 확인"]]},
    {"id": "rest", "short": "잠깐 쉬기", "title": "잠깐 쉬고 싶다면", "steps": [["mbti-tool", "MBTI 테스트"], ["mindcolor-tool", "마음 색깔 테스트"], ["chosung-tool", "초성퀴즈"], ["mini-games-20", "랜덤 미니게임"]]}
  ],
  "tools": [
    {"id": "resign-schedule", "name": "퇴사 일정표", "cat": "cat-life", "words": "퇴직 할일 체크리스트 기한 달력 실업급여 건강보험 이직", "date": "2026-12-26"},
    {"id": "salary-tool", "name": "연봉 실수령액 계산기", "cat": "cat-life", "words": "월급 급여 세후 4대보험 연봉", "rec": 1},
    {"id": "wage-convert-tool", "name": "시급·월급·연봉 변환기", "cat": "cat-life", "words": "최저임금 시급 알바 월급"},
    {"id": "weekly-holiday-tool", "name": "주휴수당 계산기", "cat": "cat-life", "words": "알바 최저임금 주휴", "rec": 1},
    {"id": "severance-tool", "name": "퇴직금 계산기", "cat": "cat-life", "words": "퇴사 퇴직 이직 평균임금", "rec": 1},
    {"id": "retirement-tax-tool", "name": "퇴직소득세 계산기", "cat": "cat-life", "words": "퇴직금 세금 irp 퇴사", "topic": ["resign"]},
    {"id": "unemployment-tool", "name": "실업급여 모의계산기", "cat": "cat-life", "words": "구직급여 퇴사 해고 권고사직", "rec": 1},
    {"id": "pension-tool", "name": "국민연금 예상연금액", "cat": "cat-life", "words": "예상수령액 노후 노령연금 조기수령 추납 추후납부 임의계속가입 크레딧"},
    {"id": "loan-tool", "name": "대출이자·상환금 계산기", "cat": "cat-life", "words": "주담대 원리금 이자 은행 신용대출", "rec": 1},
    {"id": "cartax-tool", "name": "자동차 취득세 계산기", "cat": "cat-life", "words": "차 등록세 전기차 중고차"},
    {"id": "inheritance-tax-tool", "name": "상속세·증여세 계산기", "cat": "cat-life", "words": "상속 증여 세금 유산 자녀"},
    {"id": "move-schedule", "name": "이사 일정표", "cat": "cat-house", "words": "이사 할일 체크리스트 전입신고 확정일자 임대차신고 보증금 달력", "date": "2026-12-27"},
    {"id": "broker-fee-tool", "name": "부동산 중개수수료", "cat": "cat-house", "words": "복비 전세 월세 이사 집"},
    {"id": "pyeong-price-tool", "name": "평당가 비교 계산기", "cat": "cat-house", "words": "아파트 평수 제곱미터 집"},
    {"id": "wedding-checklist", "name": "결혼 준비 D-Day 체크리스트", "cat": "cat-event", "words": "결혼 혼인신고"},
    {"id": "wedding-budget", "name": "결혼식 비용·축의금 시뮬레이터", "cat": "cat-event", "words": "결혼 예식 축의금 하객"},
    {"id": "accident-checklist", "name": "교통사고 현장 대응 체크리스트", "cat": "cat-event", "words": "사고 접촉사고 보험 과실"},
    {"id": "funeral-schedule", "name": "사망 후 할 일 일정표", "cat": "cat-event", "words": "장례 부고 상속포기 한정승인 사망신고 기한", "date": "2026-12-26"},
    {"id": "funeral-checklist", "name": "장례·사망 후 행정 처리 체크리스트", "cat": "cat-event", "words": "장례 부고 사망신고 안심상속 유족연금"},
    {"id": "funeral-cost", "name": "장례 비용 예상 계산기", "cat": "cat-event", "words": "부고 장례식장 화장 조문객 상조"},
    {"id": "char-counter", "name": "글자 수 세기", "cat": "cat-daily", "words": "자소서 자기소개서 글자수 바이트", "rec": 1},
    {"id": "qr-generator", "name": "QR코드 생성기", "cat": "cat-daily", "words": "큐알 링크"},
    {"id": "age-tool", "name": "만나이 계산기", "cat": "cat-daily", "words": "나이 생년월일 연나이"},
    {"id": "dday-tool", "name": "D-Day 계산기", "cat": "cat-daily", "words": "디데이 기념일 날짜 계산 100일", "rec": 1, "topic": ["study"]},
    {"id": "worldclock-tool", "name": "세계시간 변환기", "cat": "cat-daily", "words": "시차 해외 시간"},
    {"id": "filesize-tool", "name": "파일 용량·다운로드 시간", "cat": "cat-daily", "words": "기가 메가 mb gb 속도"},
    {"id": "alcohol-caffeine-tool", "name": "음주·카페인 계산기", "cat": "cat-daily", "words": "술 커피 음주운전 혈중알코올"},
    {"id": "vocab-tool", "name": "영어단어 암기장", "cat": "cat-daily", "words": "영단어 토익 공부"},
    {"id": "sleep-cycle", "name": "수면 주기 계산기", "cat": "cat-daily", "words": "잠 기상 알람"},
    {"id": "notepad-tool", "name": "메모장", "cat": "cat-daily", "words": "노트 기록"},
    {"id": "menu-tool", "name": "오늘의 메뉴 추천", "cat": "cat-daily", "words": "점심 저녁 음식 뭐먹지", "rec": 1},
    {"id": "healing-message", "name": "힐링 위로 메시지", "cat": "cat-daily", "words": "위로 응원", "topic": ["rest"]},
    {"id": "digital-detox", "name": "디지털 디톡스 타이머", "cat": "cat-daily", "words": "스마트폰 중독", "topic": ["study"]},
    {"id": "photo-compress", "name": "사진 용량 줄이기", "cat": "cat-daily", "words": "이미지 압축 jpg png 증명사진", "rec": 1},
    {"id": "focus-rpg-timer", "name": "RPG 레벨업 집중 타이머", "cat": "cat-daily", "words": "뽀모도로 포모도로 공부"},
    {"id": "convert-tool", "name": "환율·단위 변환기", "cat": "cat-daily", "words": "달러 엔 길이 무게 온도"},
    {"id": "json-formatter", "name": "JSON 포맷터", "cat": "cat-dev", "words": "제이슨 정렬"},
    {"id": "regex-tool", "name": "정규식 테스터", "cat": "cat-dev", "words": "regex 정규표현식"},
    {"id": "timestamp-tool", "name": "Unix 타임스탬프 변환기", "cat": "cat-dev", "words": "epoch 유닉스 시간"},
    {"id": "uuid-tool", "name": "UUID 생성기", "cat": "cat-dev", "words": "guid"},
    {"id": "diff-tool", "name": "텍스트 비교기", "cat": "cat-dev", "words": "문서 비교 차이 diff", "topic": ["apply"]},
    {"id": "case-tool", "name": "텍스트 대소문자 변환기", "cat": "cat-dev", "words": "대문자 소문자"},
    {"id": "color-tool", "name": "컬러 코드 변환기", "cat": "cat-dev", "words": "hex rgb 색상"},
    {"id": "markdown-cleaner", "name": "AI 마크다운·수식 정리 변환기", "cat": "cat-dev", "words": "챗gpt ai 답변 수식"},
    {"id": "password-tool", "name": "비밀번호 생성·강도 확인", "cat": "cat-security", "words": "패스워드 암호", "rec": 1},
    {"id": "hash-tool", "name": "해시 생성기", "cat": "cat-security", "words": "sha 암호화"},
    {"id": "encode-tool", "name": "Base64·URL 인코더", "cat": "cat-security", "words": "인코딩 디코딩 base64"},
    {"id": "ip-info-tool", "name": "IP·브라우저 정보 확인", "cat": "cat-security", "words": "아이피 주소"},
    {"id": "pc-game-check", "name": "PC 게임 사양 체크", "cat": "cat-pc", "words": "컴퓨터 그래픽카드 스팀 롤 견적", "rec": 1},
    {"id": "aim-trainer", "name": "에임·반사신경 테스트", "cat": "cat-pc", "words": "마우스 fps", "noindex": 1},
    {"id": "mini-games-20", "name": "랜덤 미니게임 20종", "cat": "cat-fun", "words": "심심할때 게임", "noindex": 1},
    {"id": "mbti-tool", "name": "MBTI 테스트", "cat": "cat-fun", "words": "성격 심리", "rec": 1},
    {"id": "mindcolor-tool", "name": "마음 색깔 테스트", "cat": "cat-fun", "words": "심리테스트"},
    {"id": "chosung-tool", "name": "초성퀴즈", "cat": "cat-fun", "words": "퀴즈 한글"},
    {"id": "typing-tool", "name": "타자연습기", "cat": "cat-fun", "words": "타자 연습 한타"},
    {"id": "color-sense-test", "name": "색 차이 구분 테스트", "cat": "cat-fun", "words": "색감", "noindex": 1},
    {"id": "color-vision-test", "name": "색각 퀴즈", "cat": "cat-fun", "words": "색맹 색약"},
    {"id": "kiosk-tool-v2", "name": "키오스크 예행연습", "cat": "cat-fun", "words": "어르신 무인 주문 연습"},
    {"id": "memory-challenge", "name": "숫자 암기 테스트", "cat": "cat-fun", "words": "기억력", "noindex": 1},
    {"id": "mind-blank-timer", "name": "멍때리기 챌린지", "cat": "cat-fun", "words": "휴식", "noindex": 1},
    {"id": "moving-eye-test", "name": "동체시력·클릭 민첩성 테스트", "cat": "cat-fun", "words": "순발력", "noindex": 1},
    {"id": "tap-master", "name": "연타 횟수 측정기", "cat": "cat-fun", "words": "클릭 cps", "noindex": 1},
    {"id": "team-tool", "name": "팀 나누기·랜덤 추첨", "cat": "cat-fun", "words": "제비뽑기 추첨 사다리"},
    {"id": "typing-game", "name": "세계 이름 타이핑 게임", "cat": "cat-fun", "words": "타자", "noindex": 1},
    {"id": "zero-timer", "name": "0.00초 타이머", "cat": "cat-fun", "words": "스톱워치", "noindex": 1},
    {"id": "senior-memory-game", "name": "시니어 기억력·순발력 게임", "cat": "cat-fun", "words": "어르신 치매예방"}
  ],
  "guides": [
    {"id": "guide-apply-form", "name": "자기소개서 글자 수와 사진 용량, 지원서가 잘리지 않게 맞추는 법", "label": "지원서", "desc": "공백 포함과 제외, 글자와 바이트에 따라 자기소개서에 쓸 수 있는 양이 얼마나 다른지 계산하고, 증명사진 크기와 용량을 접수 기준에 맞추는 순서를 정리했습니다.", "words": "자소서 이력서 바이트 공백 증명사진 픽셀 dpi 입사지원 원서", "topic": ["apply"], "date": "2026-12-29"},
    {"id": "guide-study-review", "name": "영어단어 하루 몇 개가 적당할까: 복습까지 넣은 시험 계획 계산", "label": "공부", "desc": "시험까지 남은 날에 단어 수를 나누기만 하면 복습할 시간이 빠집니다. 1일, 3일, 7일 뒤 복습을 넣어 하루에 볼 단어와 걸리는 시간을 계산했습니다.", "words": "단어암기 토익 시험 계획 복습 공부법 자격증", "topic": ["study"], "date": "2026-12-29"},
    {"id": "guide-hangover-drive", "name": "술 마신 다음 날 아침, 왜 아직 음주운전일까: 술 깨는 시간 계산", "label": "모임", "desc": "밤 11시까지 마신 술이 아침 7시에 얼마나 남는지 가장 느린 분해 속도로 계산하고, 숙취운전의 처벌과 보험 사고부담금을 법령과 약관으로 정리했습니다.", "words": "숙취운전 음주운전 혈중알코올 회식 술깨는시간 소주 대리운전", "topic": ["meet"], "date": "2026-12-29"},
    {"id": "guide-kiosk-parents", "name": "부모님 키오스크 연습, 세 번에 나눠 하는 순서와 쉬운 말 표", "label": "부모님", "desc": "부모님이 키오스크에서 막히는 이유별로 집에서 연습하는 방법과 어려운 용어를 바꾼 쉬운 말, 옆에서 도울 때 조심할 점, 직원에게 부탁하는 말을 정리했습니다.", "words": "어르신 무인주문기 노인 디지털 교육 용어 효도", "topic": ["parents"], "date": "2026-12-29"},
    {"id": "guide-accident-settle", "name": "교통사고 합의 전에 확인할 것: 4주·7주 기한과 합의금 계산", "label": "자동차", "desc": "가벼운 교통사고로 다쳤을 때 치료가 끊기지 않으려면 언제까지 무엇을 내야 하는지, 과실에 따라 합의금이 얼마나 줄어드는지 2026년에 바뀐 시행령과 자동차보험 표준약관으로 정리했습니다.", "words": "접촉사고 합의금 과실 대인 대물 치료비 8주 경상환자 할증 보험처리 렌트", "topic": ["car"], "date": "2026-12-28"},
    {"id": "guide-wedding-cancel", "name": "예식장 계약 취소하면 얼마를 돌려받을까: 남은 날짜별 위약금 계산", "label": "결혼", "desc": "예식장 계약을 취소할 때 돌려받는 돈을 예식까지 남은 날짜별로 계산하고, 계약 후 15일 안에 취소하는 방법과 계약금 환불 불가 조항이 있을 때의 대처법을 공정거래위원회 고시로 정리했습니다.", "words": "예식장 위약금 환불 계약금 파혼 스드메 보증인원 결혼식 취소", "topic": ["wedding"], "date": "2026-12-28"},
    {"id": "guide-inherit-debt", "name": "상속포기와 한정승인, 무엇을 골라야 할까: 빚 금액별 비교와 3개월 기한", "label": "상속", "desc": "고인의 재산과 빚 금액에 따라 상속포기와 한정승인의 결과가 어떻게 다른지 비교하고, 가족 중 누가 무엇을 신고해야 빚이 넘어가지 않는지 법 조문과 판례로 정리했습니다.", "words": "빚 상속 채무 3개월 가정법원 사망보험금 손자녀", "topic": ["funeral"], "date": "2026-12-28"},
    {"id": "guide-broker-fee", "name": "부동산 중개수수료, 누가 얼마나 낼까: 만기 전 이사·분양권·부가세까지", "label": "부동산", "desc": "전세·월세·매매 금액별 중개수수료(복비) 상한과 만기 전 이사할 때 누가 내는지, 분양권 계산법, 부가세와 초과 요구 대처법을 법령과 판례로 정리했습니다.", "words": "복비 중개보수 전세 월세 만기 전 이사 분양권", "topic": ["home"], "date": "2026-12-27"},
    {"id": "guide-resign-health", "name": "퇴사 후 건강보험료 비교: 피부양자·임의계속·지역가입자", "label": "퇴사", "desc": "퇴사 후 건강보험의 세 가지 선택지를 월급과 재산에 따라 비교했습니다. 임의계속가입이 유리해지는 재산 기준과 놓치면 안 되는 신청 기한을 정리했습니다.", "words": "건보료 임의계속가입 피부양자 지역가입자 퇴직", "topic": ["resign"], "date": "2026-12-26"},
    {"id": "guide-resign-todo", "name": "퇴사 후 할 일: 놓치면 손해인 기한을 날짜순으로", "label": "퇴사", "desc": "퇴직금 14일, 피부양자 90일, 실업급여 12개월처럼 퇴사 후 챙겨야 할 기한을 날짜순으로 정리했습니다. 3월 31일 퇴사를 예로 실제 날짜까지 계산했습니다.", "words": "퇴직 체크리스트 이직확인서 실업크레딧 원천징수영수증 임금체불", "topic": ["resign"], "date": "2026-12-26"},
    {"id": "guide-2027-paycheck", "name": "2027년 1월 월급, 연봉은 그대로인데 왜 줄어들까", "label": "급여", "desc": "2027년 국민연금과 장기요양보험료 인상으로 월 실수령액이 얼마나 줄어드는지 연봉별로 계산하고, 줄어든 만큼 메우려면 연봉이 얼마나 올라야 하는지 정리했습니다.", "words": "국민연금 인상 건강보험 실수령액", "topic": ["job"]},
    {"id": "guide-job-offer", "name": "이직 제안 연봉 비교법: 400만 원 높은 연봉이 똑같은 월급인 이유", "label": "급여", "desc": "퇴직금 포함 여부, 상여금, 고정 연장수당, 식대를 같은 기준으로 바꿔 두 회사의 연봉 제안을 비교하는 방법을 계산 예시로 정리했습니다.", "words": "이직 연봉협상 상여금"},
    {"id": "guide-parttime-hours", "name": "주 14시간과 15시간 알바, 1시간 차이로 월 18만 원이 달라진다", "label": "아르바이트", "desc": "2027년 최저임금 10,700원으로 주 14시간과 15시간 아르바이트의 월급, 주휴수당, 퇴직금, 고용보험 차이를 비교하고 공고를 고를 때 확인할 점을 정리했습니다.", "words": "주휴수당 아르바이트", "topic": ["job"]},
    {"id": "guide-resign-date", "name": "퇴사일 하루 차이로 달라지는 돈: 퇴직금·연차·보험료", "label": "퇴사", "desc": "퇴사일을 정하기 전에 확인할 365일과 366일의 차이, 퇴직하는 달에 따른 퇴직금 변화, 월말과 1일 퇴사의 건강보험료 차이를 실제 숫자로 정리했습니다.", "words": "퇴직 연차 건강보험"},
    {"id": "guide-severance-irp", "name": "퇴직금 세금, 근속 한 달 차이와 IRP 수령으로 얼마나 줄어들까", "label": "퇴사", "desc": "퇴직소득세가 근속연수에 따라 달라지는 폭과 IRP로 나눠 받을 때 줄어드는 세금을 비교하고, 예전에 중간정산을 받은 사람이 확인할 점도 정리했습니다.", "words": "퇴직소득세 퇴사", "topic": ["resign"]},
    {"id": "guide-unemployment-budget", "name": "실업급여만 믿고 퇴사하면 생기는 공백, 생활비 계산법", "label": "퇴사", "desc": "실업급여와 월급의 차이, 첫 입금까지의 공백, 퇴사 후 내야 할 보험료를 반영해 퇴사 전에 모아야 할 생활비를 계산하는 방법입니다.", "words": "구직급여 퇴직", "topic": ["resign"]},
    {"id": "guide-pension-timing", "name": "국민연금 60세·65세·70세, 언제 받아야 유리할까", "label": "연금", "desc": "월 129만 원을 받는 예시로 국민연금을 일찍 받을 때와 늦게 받을 때의 누적 금액을 비교하고, 손익분기점보다 먼저 확인할 소득과 건강보험 기준을 정리했습니다.", "words": "조기수령 연기 노후"},
    {"id": "guide-loan-term", "name": "대출 기간 20년과 30년, 이자를 줄이면서 부담도 낮추는 방법", "label": "대출", "desc": "3억 원 대출의 기간별 월 상환액과 총 이자를 비교하고, 긴 기간으로 빌려 미리 갚을 때 줄어드는 이자와 예금이 나은 경우를 계산했습니다.", "words": "주담대 상환 이자", "topic": ["home"]},
    {"id": "guide-home-cost", "name": "집 살 때 매매가 말고 더 필요한 돈: 6억·7억 5천·9억 비교", "label": "부동산", "desc": "취득세와 지방교육세, 중개보수, 등기 비용까지 집값 외에 필요한 현금을 금액별로 계산하고, 잔금일과 금액 구간에서 놓치기 쉬운 점을 정리했습니다.", "words": "취득세 이사 부동산"},
    {"id": "guide-car-cost", "name": "차 살 때 첫해에 드는 세금: 휘발유차·경차·전기차 비교", "label": "자동차", "desc": "부가세를 뺀 취득세 계산법과 자동차세, 할부 이자를 더해 차값 외에 드는 돈을 비교하고 2026년과 2027년 전기차 감면의 차이를 정리했습니다.", "words": "자동차 취득세 전기차"},
    {"id": "guide-gift-timing", "name": "자녀에게 증여할 때 10년을 나누면 세금이 얼마나 줄어들까", "label": "상속·증여", "desc": "증여 공제가 10년마다 새로 생기는 구조와 결혼·출산 공제, 상속세 합산을 실제 세금으로 비교하고 신고할 때 놓치기 쉬운 점을 정리했습니다.", "words": "증여세 상속"}
  ],
  "updates": [
    {"date": "2026-12-29", "id": "chosung-tool", "text": "게임·퀴즈에 난이도, 문항 수, 인원 선택과 도전 기록 추가"},
    {"date": "2026-12-29", "id": "guide-apply-form", "text": "첫 화면에 지원서, 공부, 여행 등 상황 6개 추가"},
    {"date": "2026-12-29", "id": "notepad-tool", "text": "메모장 내려받기 등 도구 11개 기능과 설명 보완"},
    {"date": "2026-12-28", "id": "cartax-tool", "text": "2027년 전기차 감면 법안 진행 상황 반영"},
    {"date": "2026-12-26", "id": "funeral-checklist", "text": "은행·우체국 재산 조회와 서류 안내 보완"},
    {"date": "2026-12-26", "id": "salary-tool", "text": "급여·주휴수당 계산기에 2027년 기준 반영"}
  ]
};
