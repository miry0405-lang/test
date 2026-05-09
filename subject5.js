/**
 * 과목 5: 프로그램 개발과 평가 — 1~15강
 * registerSubject(id, summaryData, quizData)를 호출해 앱에 등록합니다.
 * 이 파일만 수정하면 해당 과목 전체가 업데이트됩니다.
 */
registerSubject(5,

/* ════ SUMMARY DATA ════ */
{
    title: '프로그램 개발과 평가',
    subtitle: '1강 ~ 15강',
    icon: '📊',
    chapters: [
      {
        num: '1강', name: '사회복지와 프로그램의 이해',
        cards: [
          {
            icon: '🌍', title: '사회복지의 정의 — 학자별 비교',
            html: `
              <div class="hbox hbox-blue"><b>공통 키워드</b>: 사회적 욕구 충족 + 인간 행복 추구 + 사회적 노력</div>
              <div class="sub">해외 학자</div>
              <table class="comp-table">
                <tr><th>학자</th><th>정의 핵심</th></tr>
                <tr><td>Romanyshyn(1971)<span class="kichul">⭐ 기출</span></td><td>개인·사회 복지 증진을 위한 모든 형태의 사회적 노력 (치료·예방·인적자원개발 포함)</td></tr>
                <tr><td>Friedlander &amp; Apte(1980)</td><td>사회적 욕구 충족을 위한 입법·프로그램·급여·서비스의 <b>제도(system)</b></td></tr>
              </table>
              <div class="sub">국내 학자</div>
              <table class="comp-table">
                <tr><th>학자</th><th>정의 핵심</th></tr>
                <tr><td>조흥식 외(2015)</td><td>인간 개개인의 전 생애에 걸친 행복과 안정된 삶 추구</td></tr>
                <tr><td>김상균 외(2011)</td><td>다 함께 행복 추구를 위한 상부상조 기능 — 공동체적 노력</td></tr>
                <tr><td>유범상 외(2022)</td><td>사회적 위험에 대한 <b>공적인 대응</b></td></tr>
              </table>
              <div class="hbox hbox-yellow">해외 학자 공통점: <b>사회서비스와 제도</b> / 국내 학자 공통점: <b>행복을 추구하기 위한 사회적 노력</b></div>
            `
          },
          {
            icon: '📅', title: '사회복지의 역사 — 발달 3단계 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">빈민법 시대</th><th class="th-green">사회보험 시대</th><th class="th-purple">복지국가 시대</th></tr>
                <tr><td><b>대상</b></td><td>걸인·부랑자·구제 가치 있는 빈민</td><td>노동자 계급</td><td>시민·개인</td></tr>
                <tr><td><b>복지 제공 주체</b></td><td>국가·교회·봉건 영주</td><td>국가·노동조합</td><td>국가·시민단체</td></tr>
                <tr><td><b>대상 욕구</b></td><td>최소한의 생존</td><td>산업화로 인한 사회적 위험 최소 지원</td><td>국민최저 이상, 직업보장과 복지 관련성 중시</td></tr>
                <tr><td><b>주요 제도</b></td><td>시설보호·거택보호·공공부조</td><td>사회보험·공중보건·주택복지</td><td>확대된 사회보장·시장보완 사회경제정책</td></tr>
                <tr><td><b>권리 수준</b></td><td>권리 없음 (당국 재량)</td><td>사회보험에 입각한 권리</td><td><b>시민권</b></td></tr>
              </table>
            `
          },
          {
            icon: '🏛️', title: '에스핑-앤더슨 복지국가 3유형 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue">분류 기준: 정부·시장·가족의 역할 / 추구하는 가치 / 주요 수급대상 및 급여수준</div>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">자유주의</th><th class="th-green">보수주의</th><th class="th-purple">사민주의</th></tr>
                <tr><td>정부 역할</td><td>주변적</td><td>보조적</td><td><b>중심적</b></td></tr>
                <tr><td>시장 역할</td><td><b>중심적</b></td><td>주변적</td><td>주변적</td></tr>
                <tr><td>가족 역할</td><td>주변적</td><td><b>중심적</b></td><td>주변적</td></tr>
                <tr><td>최고 가치</td><td>자조·자립·근면</td><td>전통·질서</td><td>평등·연대</td></tr>
                <tr><td>수급대상</td><td>빈민·취약계층</td><td>남성 노동자</td><td>사회구성원 전체</td></tr>
                <tr><td>제도 특징</td><td>공공부조 중심</td><td>사회보험 중심</td><td>사회서비스 중심</td></tr>
                <tr><td>급여수준</td><td>매우 낮음</td><td>대체로 높음</td><td>대체로 높음</td></tr>
                <tr><td>대표 국가</td><td><b>미국</b></td><td><b>독일·이탈리아</b></td><td><b>스웨덴</b></td></tr>
              </table>
            `
          },
          {
            icon: '⚖️', title: '잔여주의 vs 제도주의 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">잔여주의 (Residual)</th><th class="th-green">제도주의 (Institutional)</th></tr>
                <tr><td>문제 원인</td><td><b>개인·가족</b></td><td><b>환경·구조</b></td></tr>
                <tr><td>기본가치</td><td>경쟁·자조·자립·근면</td><td>사회적 연대·평등</td></tr>
                <tr><td>평등</td><td>기회의 평등</td><td>조건·결과의 평등</td></tr>
                <tr><td>자유</td><td>소극적 자유</td><td>적극적 자유</td></tr>
                <tr><td>권리</td><td>자유권·정치권</td><td>자유권·정치권·<b>사회권</b></td></tr>
                <tr><td>복지 성격</td><td>시혜·시장 보충</td><td><b>권리</b></td></tr>
                <tr><td>재원 원칙</td><td>낸 만큼 씀 (간접세)</td><td>필요에 따라 씀 (직접세)</td></tr>
                <tr><td>스티그마(낙인)</td><td><b>있음</b></td><td><b>없음</b></td></tr>
              </table>
            `
          },
          {
            icon: '🏠', title: '자선조직협회 vs 인보관 운동 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">자선조직협회 (COS)</th><th class="th-green">인보관 운동</th></tr>
                <tr><td>관점</td><td><b>잔여적</b></td><td><b>제도적</b></td></tr>
                <tr><td>문제 원인</td><td>구매력 없는 <b>개인·가족</b></td><td><b>지원체계(구조)</b> 미비</td></tr>
                <tr><td>참여자</td><td>상류층·우애방문원</td><td>교육받은 노동계급·지역주민</td></tr>
                <tr><td>목표</td><td>빈민구제·빈곤조사·문화개조</td><td>사회개혁·연대·구조개선</td></tr>
                <tr><td>실천</td><td>기존 기관 서비스 조정</td><td>시민교육·조직력 향상</td></tr>
                <tr><td>영향</td><td><b>공동모금회</b>로 발전</td><td>사회운동·노동시민연대</td></tr>
                <tr><td>출현</td><td>영국 1869년·미국 1877년</td><td>영국 1884년·미국 1886년</td></tr>
              </table>
              <div class="hbox hbox-yellow">핵심 차이: 문제 원인을 <b>"개인"</b>으로 보느냐(COS) vs <b>"구조"</b>로 보느냐(인보관)</div>
            `
          },
          {
            icon: '📋', title: '프로그램의 정의·유형·기획 5단계',
            html: `
              <div class="hbox hbox-blue"><b>프로그램 어원</b>: 그리스어 prographein = pro(미리) + graphein(기록) → <b>어떤 일을 하기 전 미리 기록한 계획안</b></div>
              <div class="sub">주요 학자 정의 — 공통점: 사회복지적 목적·목표 달성을 위해 계획된 활동</div>
              <table class="comp-table">
                <tr><th>학자</th><th>정의 핵심</th></tr>
                <tr><td>정무성 외(2005)</td><td>사회복지적 목표 달성을 위한 활동들의 <b>집합체</b></td></tr>
                <tr><td>최미영 외(2002)</td><td>문제나 욕구 충족을 위한 국가·단체·조직의 <b>구체적 활동</b></td></tr>
                <tr><td>이봉주 외(2019)</td><td>목적 달성을 위한 계획된 활동들의 <b>구조화된 집합체</b></td></tr>
                <tr><td>김상곤 외(2012)</td><td>목적·목표 성취를 위해 설계된 <b>조직적인 활동</b></td></tr>
              </table>
              <div class="sub">프로그램 유형 분류 5기준</div>
              <ul class="pts">
                <li><b>대상별</b>: 영유아·아동·노인·장애인·여성</li>
                <li><b>시점별</b>: 일회성 / 연속성</li>
                <li><b>제공별</b>: 직접 제공 / 간접 제공</li>
                <li><b>재원별</b>: 공공재원 우선형 / 민간재원 우선형 / 민관혼합형</li>
                <li><b>내용별</b>: 전문임상·문화생활·사회연계·사회운동·사회보장</li>
              </ul>
              <div class="sub">프로그램 기획 5단계</div>
              <div class="flow">
                <span class="flow-item">①문제 확인·욕구 사정</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">②개입논리 개발</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">③내용 구체화</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">④실행</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">⑤평가</span>
              </div>
            `
          },
          {
            icon: '📜', title: '로마니쉰 발전 7방향 + 맥킨타이어 비판',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">로마니쉰(Romanyshyn, 1971) — 사회복지 발전 방향</div>
              <ul class="star-list">
                <li>잔여적 접근 → <b>제도적 접근</b></li>
                <li>자선 → <b>시민의 권리</b></li>
                <li>특수성 → <b>보편성</b></li>
                <li>최저 조건 → <b>적정 조건 급여·서비스</b></li>
                <li>개인의 변화 → <b>사회개혁</b> 지향</li>
                <li>민간 지원 → <b>공공 지원</b></li>
                <li>빈민복지 → <b>복지사회 구현</b></li>
              </ul>
              <div class="sub">맥킨타이어(McIntyre, 1982) — 잔여적 실천 3가지 문제점</div>
              <ul class="pts red">
                <li><b>개인화</b>: 사회문제를 개인의 심리 문제로 축소 → 피해자 비난(blame the victim)</li>
                <li><b>고립화</b>: 사회문제를 사적인 것으로 치부 → 집합적 해결 가능성 차단</li>
                <li><b>체제 강화</b>: 자본주의 억압 질서를 강화하고 순응하도록 만듦</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '2강', name: '관점에 따라 상이한 프로그램 개발과 평가',
        cards: [
          {
            icon: '⚡', title: '사회적 위험과 공적 대응',
            html: `
              <div class="hbox hbox-blue"><b>사회복지</b> = "사회적 위험에 대한 공적인 대응" (유범상 외, 2022)</div>
              <div class="sub">공적 대응의 두 방식</div>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">잔여적 복지</th><th class="th-green">보편적 복지</th></tr>
                <tr><td>위험 인식</td><td><b>개인의 실패</b></td><td>누구나 경험할 수 있는 <b>일시적 위기</b></td></tr>
                <tr><td>국가 개입</td><td>시혜적·제한적</td><td>공동체 구성원의 인간다운 삶 보장</td></tr>
                <tr><td>복지 방식</td><td>공공부조 중심·<b>선별적</b></td><td>권리 기반·<b>사회서비스 중심</b></td></tr>
              </table>
            `
          },
          {
            icon: '🔬', title: '잔여적 vs 제도적 접근 — 실천기술·사회적 요인',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">실천기술 비교</div>
              <table class="comp-table">
                <tr><th>잔여적 접근 (미시·인접환경)</th><th>제도적 접근 (거시·사회경제구조)</th></tr>
                <tr><td>기술·훈련·직접적 원조</td><td>사회교육</td></tr>
                <tr><td><b>수동적</b> 자원 활용</td><td><b>적극적</b> 자원 활용</td></tr>
                <tr><td><b>정서적</b> 공감·지지</td><td><b>사회적</b> 공감·지지</td></tr>
                <tr><td>자기자각 상담</td><td>비판적 자각역량 강화</td></tr>
                <tr><td>가족치료 관계 작업</td><td>사회적 옹호</td></tr>
              </table>
              <div class="sub">사회적 요인 범주</div>
              <table class="comp-table">
                <tr><th>잔여적 (인접환경)</th><th>제도적 (사회경제구조)</th></tr>
                <tr><td>의사소통 패턴·역할기대</td><td>사회적 권력의 불균형·불평등</td></tr>
                <tr><td>집단 및 가족규범</td><td>지배 이데올로기의 실천·신념</td></tr>
                <tr><td>과거의 사회적 경험</td><td>역사적·사회적 변환</td></tr>
                <tr><td>대인관계·사회지지망</td><td>사회적 낙인 과정</td></tr>
                <tr><td>물질적 자원</td><td>사회경제구조</td></tr>
              </table>
              <div class="sub">잔여주의 vs 제도주의 — 사회적 요인 인식 방식 ★ (Fook, 2007)</div>
              <table class="comp-table">
                <tr><th>잔여주의</th><th>제도주의</th></tr>
                <tr><td>사회적 요인 개념이 <b>사회적 인접환경</b>으로 제한</td><td>사회적 요인 개념이 <b>사회구조</b>로 확대</td></tr>
                <tr><td>사회적 요인이 배경·분석으로만 강조, 실천 <b>적용이 취약</b></td><td>사회적 요인이 강조되며 문제 설명과 실천에 <b>활용</b></td></tr>
                <tr><td>문제 원인을 <b>개인</b>으로 보고, 환경에 대한 <b>순응과 조정</b> 강조</td><td>문제 원인을 <b>사회구조</b>로 보고, 개인과 환경 간의 <b>변화</b> 강조</td></tr>
                <tr><td>심리적·사회적 요인에 관심, 그러나 <b>연결하는 데 취약</b></td><td>심리적 요인과 사회적 요인 간 <b>상호작용</b>에 관심</td></tr>
              </table>
            `
          },
          {
            icon: '👦', title: '지훈 사례 — 잔여적 vs 제도적 접근 적용',
            html: `
              <div class="hbox hbox-blue">지훈(남, K고 중퇴) — 가정폭력·방임으로 3년째 가출, 조손가정, 차상위 빈곤</div>
              <div class="sub">잔여적 접근 — 사정 6요인 + 목표</div>
              <table class="comp-table">
                <tr><th>사정 요인</th><th>목표</th></tr>
                <tr><td>부적절하고 비효과적인 상호작용</td><td>개인 간 상호작용 개선</td></tr>
                <tr><td>역할기대 스트레스·역할수행능력 부재</td><td>스트레스 경감·기대 수정</td></tr>
                <tr><td>집단·가족 규범 간의 갈등</td><td>개인 간 갈등 해소</td></tr>
                <tr><td>과거 경험을 통한 부정적 학습</td><td>부정적 학습 수정·현재·과거 경험 분리</td></tr>
                <tr><td>대인관계 문제·사회적 지지 부족</td><td>대인관계 개선·사회적 지지 증가</td></tr>
                <tr><td>물질적 자원의 결여</td><td>물질적 자원 제공</td></tr>
              </table>
              <div class="sub">잔여적 접근 — 주요 개입 활동 예시</div>
              <ul class="pts">
                <li>지훈·보호자 갈등 중재 → <b>정서적 지지·공감</b></li>
                <li>담임교사에게 인접환경 설명 및 <b>옹호</b></li>
                <li>가정·학교 내 <b>행동수정 프로그램</b></li>
                <li>개별상담(변화 동기 부여), 가족상담(의사소통 개선)</li>
                <li>경제적 후원·물품 제공 / 사회기술훈련·분노조절·진로지도 연계</li>
              </ul>
              <div class="sub">제도적 접근 — 사정 6요인 + 목표</div>
              <table class="comp-table">
                <tr><th>사정 요인</th><th>목표</th></tr>
                <tr><td>권력의 결여</td><td>피착취자의 권력 증진</td></tr>
                <tr><td>이데올로기로 인한 역할 제한</td><td>이데올로기의 제약 완화</td></tr>
                <tr><td>이익집단 간 갈등·집단규범의 은폐된 기능</td><td>권력의 불균형 제거·착취 경감</td></tr>
                <tr><td>변화능력 부재·사회변화 대처 능력 부재</td><td>삶에 대한 변화·통제 능력 향상</td></tr>
                <tr><td>사회적 낙인 과정의 영향</td><td>사회적 낙인에 대한 저항</td></tr>
                <tr><td>사회경제구조적 제한</td><td>구조적 제한 변화와 자원 제공</td></tr>
              </table>
              <div class="sub">제도적 접근 — 주요 개입 활동 예시</div>
              <ul class="pts green">
                <li>지훈의 행동을 사회·구조적 상황의 표출로 이해 → <b>사회적 공감·지지</b></li>
                <li>아동·청소년의 가정 내 <b>권리 보장 옹호</b></li>
                <li>사회의 본질적 문제를 자각하도록 하는 <b>시민교육</b></li>
                <li>문제의식을 가진 시민들을 모아내는 <b>조직화 활동</b></li>
                <li>청소년을 서비스 이용자가 아닌 <b>권한을 가진 주체</b>로 성장 → <b>역량강화</b></li>
                <li>조손가정 자녀에 대한 <b>낙인</b> 문제 각인 → 비판적 사고로 저항 지원</li>
              </ul>
              <div class="sub">최종 개입 목표 비교</div>
              <table class="comp-table">
                <tr><th>잔여적</th><th>제도적</th></tr>
                <tr><td>지훈의 <b>행동 수정</b></td><td>청소년에게 <b>더 많은 권한 부여</b></td></tr>
                <tr><td>가족·선생님과의 <b>의사소통 증진</b></td><td>보호자·교사의 <b>선입견 변화</b></td></tr>
              </table>
            `
          },
          {
              icon: '🐟', title: '제인 아담스 — "물고기 잡는 법" 비유 ★',
              html: `
                <span class="kichul">⭐ 기출</span>
                <div class="hbox hbox-blue"><b>제인 아담스(Jane Addams)</b>: 미국 사회개혁가·여성운동가 / 노벨 평화상 수상<br>대표 기관: <b>헐 하우스(Hull House)</b> — 1889년 시카고 설립 (빈곤 이민자 지원)</div>
                <div class="sub">인보관 운동의 핵심 철학 — "물고기" 비유</div>
                <table class="comp-table">
                  <tr><th>구분</th><th class="th-blue">잔여적 방식 (COS)</th><th class="th-green">제도적 방식 (인보관)</th></tr>
                  <tr><td><b>비유</b></td><td>물고기를 <b>잡아다 주는</b> 방식</td><td>물고기 <b>잡는 법을 가르치는</b> 방식</td></tr>
                  <tr><td><b>대상 인식</b></td><td>수혜자·자선 대상</td><td><b>이웃이자 동등한 존재</b></td></tr>
                  <tr><td><b>방식</b></td><td>시혜·자선 중심</td><td>함께 살며 가르치고 연대</td></tr>
                </table>
                <div class="sub">헐 하우스 주요 활동</div>
                <ul class="pts green">
                  <li>아동 돌봄 / 영어 교육 / 직업 훈련 / 문화 프로그램 제공</li>
                  <li>빈곤 이민자를 이웃으로 대하며 <b>함께 거주</b></li>
                </ul>
              `
          }
         ]
        },
      {
        num: '3강', name: '사회복지 프로그램의 기획',
        cards: [
          {
            icon: '📐', title: '프로그램 기획의 정의',
            html: `
            <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>학자</th><th>정의 핵심</th></tr>
                <tr><td>드로어(1967)</td><td>최적 수단으로 목적 성취를 위한 미래 행동의 <b>일련의 결정을 준비하는 과정</b></td></tr>
                <tr><td>길버트&amp;스펙트(1977)</td><td>통찰력·체계적 사고·조사·가치 적용으로 사회문제를 해결하고 <b>미래 사건을 통제하려는 의식적 노력</b></td></tr>
                <tr><td>스키드모어(1995)</td><td>목적과 표적물을 기대하고 <b>계획을 준비하는 과정</b></td></tr>
                <tr><td>정무성(2005)</td><td>특정 기간·담당자·방법·자원을 사용하여 특정 사람을 바람직한 상태로 이끄는 <b>사전에 마련된 구체적 시도</b></td></tr>
              </table>
              <div class="sub">기획(Planning) vs 계획(Plan)</div>
              <table class="comp-table">
                <tr><th>기획(Planning)</th><th>계획(Plan)</th></tr>
                <tr><td><b>과정</b> 중심 — 계획을 세워가는 활동</td><td><b>결과</b> 중심 — 결정된 행동 노선</td></tr>
                <tr><td>미래지향적·계속적</td><td>기획 과정에서 도출된 결론</td></tr>
              </table>
            `
          },
          {
            icon: '🎯', title: '요크(York) 기획 속성 5가지 + 필요성',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">프로그램 기획의 5가지 속성</div>
              <ul class="star-list">
                <li>프로그램 기획은 <b>미래지향적</b>이다</li>
                <li>프로그램 기획은 <b>일련의 연속적인 과정</b>이다</li>
                <li>프로그램 기획은 <b>의사결정 과정과 불가분의 관계</b>에 있다</li>
                <li>프로그램 개발은 <b>목표지향적</b>이다</li>
                <li>프로그램 개발은 <b>목표와 수단을 연결</b>하는 작업이다</li>
              </ul>
              <div class="sub">기획의 필요성 5가지</div>
              <ul class="pts green">
                <li><b>합리성</b> 증진</li>
                <li><b>효과성 및 효율성</b> 증진</li>
                <li>사회복지조직의 <b>책임성</b> 증진</li>
                <li>클라이언트의 <b>동기 부여</b></li>
                <li>조직 구성원의 <b>사기 증진</b></li>
              </ul>
            `
          },
          {
            icon: '🔗', title: '정보의 사슬 (Chain of Information) ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>정보의 사슬</b>: 프로그램 기획은 일회성 과정이 아니라 <b>순환적·반복적 과정</b>. 질문의 질이 프로그램 성과의 질로 연결됨</div>
              <div class="sub">정보의 사슬 순환 구조</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">① 질문하기</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">② 답 구하기<br>(질문 소화)</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">③ 기획하기</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">④ 행동</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">① 새 질문<br>(순환)</span>
              </div>
              <div class="hbox hbox-yellow">평가 결과 → 새로운 질문의 근거 → 다시 기획 → 행동 → 순환 반복<br>💡 <b>반복 순환</b>을 통해 질 좋은 프로그램 개발이 가능함</div>
              <div class="sub">기출 선지 분석</div>
              <table class="comp-table">
                <tr><th>선지</th><th>정오</th></tr>
                <tr><td>정보는 한 번만 수집하면 충분하다</td><td>❌</td></tr>
                <tr><td><b>반복되는 과정의 순환을 통해 질 좋은 프로그램 개발이 가능하다</b></td><td>✅ 정답</td></tr>
                <tr><td>정보 수집은 외부 전문가에게만 맡긴다</td><td>❌</td></tr>
                <tr><td>정보의 사슬은 프로그램 평가 단계에서만 필요하다</td><td>❌</td></tr>
              </table>
            `
          },
          {
            icon: '📐', title: '프로그램 기획 주요 활동 순서 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">프로그램 기획 주요 활동 올바른 순서</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">① 상황분석</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">② 사회문제 분석<br>및 욕구조사</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">③ 목적 및<br>목표 설정</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">④ 참여자 선정</span>
              </div>
              <table class="comp-table">
                <tr><th>단계</th><th>활동 내용</th></tr>
                <tr><td><b>① 상황분석</b></td><td>지역사회 현황, 기관 역량, 가용 자원 파악</td></tr>
                <tr><td><b>② 사회문제 분석·욕구조사</b></td><td>문제의 원인·크기 파악, 대상자 욕구 확인</td></tr>
                <tr><td><b>③ 목적 및 목표 설정</b></td><td>달성하고자 하는 방향과 구체적 목표 수립</td></tr>
                <tr><td><b>④ 참여자 선정</b></td><td>일반집단 → 위험집단 → 표적집단 → 클라이언트</td></tr>
              </table>
            `
          },
            {
            icon: '🧠', title: '기획 필요성 — 합리성 증진의 의미 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>합리성 증진</b>: 타당한 인과관계를 바탕으로 <b>논리적이고 체계적인 의사결정</b>을 하는 것</div>
              <div class="sub">기획 필요성 5가지 — 핵심 의미 정리</div>
              <table class="comp-table">
                <tr><th>필요성</th><th>핵심 의미</th></tr>
                <tr><td><b>합리성 증진</b></td><td>타당한 인과관계 기반 <b>논리적·체계적 의사결정</b></td></tr>
                <tr><td><b>효과성·효율성 증진</b></td><td>목표 달성 + <b>비용 대비 최대 성과</b></td></tr>
                <tr><td><b>책임성 증진</b></td><td>자원을 효과적·효율적으로 사용했음을 <b>증명</b></td></tr>
                <tr><td><b>클라이언트 동기 부여</b></td><td>참여 의지와 변화 <b>동기 강화</b></td></tr>
                <tr><td><b>구성원 사기 증진</b></td><td>팀의 목표 공유와 <b>참여 의식 향상</b></td></tr>
              </table>
            `
          },
          {
            icon: '💡', title: '아이디어 설정 기술 6가지 + 기획자 역량 5가지',
            html: `
              <div class="sub">프로그램 아이디어 설정 기술 6가지<span class="kichul">⭐ 기출</span></div>
              <table class="comp-table">
                <tr><th>설정 기술</th><th>내용</th><th>예시</th></tr>
                <tr><td><b>대화</b></td><td>사회복지 종사자·기관 리더·클라이언트·지역주민 등과 대화</td><td>지역주민 간담회</td></tr>
                <tr><td><b>관찰</b></td><td>클라이언트 체계적 관찰</td><td>사례관리 기록</td></tr>
                <tr><td><b>개인 및 집단면접</b></td><td>개별·집단 클라이언트 면접</td><td>프로그램 이용자 간담회</td></tr>
                <tr><td><b>사회지표</b></td><td>정부·교육·연구·사회서비스 기관 등의 생성 지표</td><td>2024년 아동학대 발생률</td></tr>
                <tr><td><b>설문조사(욕구조사)</b></td><td>온·오프라인 설문조사</td><td>지역 아동 보육 욕구조사</td></tr>
                <tr><td><b>문서분석</b></td><td>기획보고서·사례집·웹사이트·정책 매뉴얼·연차보고서·학회지 등</td><td>성과평가 보고서</td></tr>
              </table>
              <div class="sub">프로그램 기획자의 역량 5가지</div>
              <ul class="star-list">
                <li><b>모험가 정신과 위험 감수의 용기</b> — 새로운 도전 정신</li>
                <li><b>확신감 전파 능력</b> — 참여자 사기 고취</li>
                <li><b>명확하고 구체화된 목적 설정</b> — 성공의 필수요소</li>
                <li><b>큰 목적을 작은 과업으로 분해하는 능력</b> — 달성 가능한 세부목표로 구체화</li>
                <li><b>철저한 기록과 모니터링 시스템 활용</b> — 책임성과 실천 향상</li>
              </ul>
            `
          },
          {
            icon: '🔄', title: '프로그램 기획 4단계 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">1단계<br>문제의 이해</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">2단계<br>개입 논리 개발</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">3단계<br>내용 구체화</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">4단계<br>프로그램 평가</span>
              </div>
              <ul class="pts">
                <li><b>1단계 — 문제의 이해</b>: 기획의 출발점. "누가·언제·어디서·무엇을·어떻게·왜" 질문으로 문제의 크기·원인 파악</li>
                <li><b>2단계 — 개입 논리 개발</b>: 사회문제 발생 원인 이해. 원인의 작용을 <b>차단·완화</b>하는 활동 방향 결정</li>
                <li><b>3단계 — 내용 구체화</b>: 개입 논리에 맞는 프로그램 체계 4요소(자원·활동·산출·성과) 구성</li>
                <li><b>4단계 — 평가</b>: 기획한 대로 실제로 이루어졌는지 점검. 기획 자체가 <b>평가의 첫 단계</b></li>
              </ul>
            `
          },
          {
            icon: '🗂️', title: '프로그램 체계 4구성요소 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>구성요소</th><th>내용</th><th>예시</th></tr>
                <tr><td><b>자원/투입</b></td><td>과업 수행에 필요한 인적·재정적·물적·지역사회 자원</td><td>인력, 예산, 장비, 네트워크</td></tr>
                <tr><td><b>활동</b></td><td>자원을 이용하여 성과 도출을 위해 행해지는 과업</td><td>프로그램 과정·도구·행사·개입방법</td></tr>
                <tr><td><b>산출</b></td><td>활동에서 <b>직접적으로 생산되는 일차적 결과물</b></td><td>서비스 유형·수·양, 참여 인원 수</td></tr>
                <tr><td><b>성과/결과</b></td><td>참여 클라이언트의 태도·지식·기술·기능수준의 <b>긍정적 변화</b></td><td>클라이언트 삶의 질 향상</td></tr>
              </table>
              <div class="hbox hbox-yellow">
                <b>산출 vs 성과 구분</b><br>
                산출 = 활동의 <b>일차적 결과물</b> (수치·양) &nbsp;|&nbsp; 성과 = 클라이언트의 <b>긍정적 변화</b> (단기·장기)
              </div>
            `
          }
        ]
      },
      {
        num: '4강', name: '문제의 확인 및 욕구사정',
        cards: [
          {
            icon: '🔍', title: '사회문제의 요건 + 분석 4단계 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">사회문제의 4가지 요건 (최성재·최일섭, 1994)</div>
              <ul class="star-list">
                <li>사회적 <b>원인</b>을 가진 문제</li>
                <li>사회적 <b>가치 및 규범</b>에서 벗어난 문제 (예: 아동학대)</li>
                <li><b>다수 또는 영향력 있는 사람</b>이 문제로 보는 현상</li>
                <li>개선을 위해 <b>사회적·집단적 개입</b>이 필요한 문제</li>
              </ul>
              <div class="sub">문제의 분석 4단계 (York, 1982)</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">1단계<br>공백·결함 찾기</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">2단계<br>크기·특성<br>증거자료 수집</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">3단계<br>원인 찾기</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">4단계<br>지역사회에<br>알리기</span>
              </div>
              <ul class="pts">
                <li><b>1단계</b>: as-is(현실)와 to-be(이상) 사이의 공백·결함. 제일 먼저 찾는 사람 = <b>지역주민</b></li>
                <li><b>2단계</b>: 문제가 어디서·누구에게·얼마나 발생하는지 확인. 현재 서비스의 부족함 입증</li>
                <li><b>3단계</b>: 원인에 따라 프로그램 유형·방향성이 결정됨</li>
                <li><b>4단계</b>: 자원 배분자(구청장·복지부·공동모금회) 설득 → 기획자가 <b>지역사회조직가·운동가</b> 역할</li>
              </ul>
            `
          },
          {
            icon: '📊', title: '브래드쇼 욕구 4가지 유형 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue">Needs(사회적 욕구): 인간 생활에 필요하지만 충족되지 못해 그것을 필요로 하는 상태<br>Needs(사회적 욕구) ≠ Want(개인적 욕구)</div>
              <table class="comp-table">
                <tr><th>유형</th><th>정의</th><th>장점</th><th>단점</th></tr>
                <tr><td><b>규범적 욕구</b></td><td>전문가에 의해 규정. 연구·통계자료로 제시</td><td>시간·비용 절약. 신뢰 자료 확보</td><td>시대 변화 포착 어려움</td></tr>
                <tr><td><b>인지적 욕구</b> ★</td><td>클라이언트가 스스로 느끼는 욕구 (면담·설문)</td><td><b>가장 정확하고 클라이언트 대표</b></td><td>조사 과정이 용이하지 않음</td></tr>
                <tr><td><b>표출적 욕구</b></td><td>기관 서비스 이용·대기자 수 형태로 표현된 욕구</td><td>객관적 수치화</td><td>항상 <b>실제보다 낮게 평가</b>됨</td></tr>
                <tr><td><b>상대적 욕구</b></td><td>다른 지역·기관과의 <b>비교</b>를 통해 확인</td><td>욕구 파악 용이</td><td>미제공 프로그램 파악 어려움</td></tr>
              </table>
            `
          },
          {
            icon: '🪜', title: '매슬로우 욕구 5단계 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue">인간의 욕구는 위계를 가지며, 낮은 단계부터 순차적으로 충족됨 (Maslow, 1943)</div>
              <table class="comp-table">
                <tr><th>단계</th><th>욕구 유형</th><th>사회복지 서비스 예시</th></tr>
                <tr><td>5 (상위)</td><td><b>자아실현</b></td><td>직업상담·청소년상담·평생교육</td></tr>
                <tr><td>4</td><td><b>존경</b></td><td>정신건강 상담·취업지원</td></tr>
                <tr><td>3</td><td><b>사회적</b></td><td>부모교육·부부상담·가정봉사원 파견</td></tr>
                <tr><td>2</td><td><b>안전</b></td><td>쉼터·그룹홈·안부전화·보호전문기관</td></tr>
                <tr><td>1 (하위)</td><td><b>생리적</b></td><td>식사배달·가사서비스·의료·이동목욕·주거환경개선</td></tr>
              </table>
            `
          },
          {
            icon: '🔬', title: '욕구사정 방법 + 6단계 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">욕구사정 방법</div>
              <table class="comp-table">
                <tr><th>구분</th><th>방법</th><th>내용</th></tr>
                <tr><td rowspan="3"><b>양적조사</b></td><td>설문조사(Survey)</td><td>구조화된 설문지로 정보 수집</td></tr>
                <tr><td><b>델파이(Delphi) 기법</b></td><td>여러 전문가 의견을 반복적으로 모아 종합</td></tr>
                <tr><td>2차 자료 분석</td><td>기존에 수집된 자료 활용 (한국복지패널 등)</td></tr>
                <tr><td rowspan="3"><b>질적조사</b></td><td><b>초점집단면접(FGI)</b></td><td>주요 정보 제공자를 선별 구성하여 면접</td></tr>
                <tr><td>개별면접</td><td>일대일 면담 — 구체적 정보 획득</td></tr>
                <tr><td>관찰법</td><td>실제 상황의 행동 관찰</td></tr>
                <tr><td><b>기타</b></td><td>지역사회 공개토론회</td><td>주민 의견을 폭넓게 수렴·종합</td></tr>
              </table>
              <div class="sub">욕구조사 6단계</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">①범위 설정</span><span class="flow-arrow">▶</span>
                <span class="flow-item">②정보 명료화</span><span class="flow-arrow">▶</span>
                <span class="flow-item">③자료 확인</span><span class="flow-arrow">▶</span>
                <span class="flow-item">④연구방법 설정</span><span class="flow-arrow">▶</span>
                <span class="flow-item">⑤수집·분석</span><span class="flow-arrow">▶</span>
                <span class="flow-item">⑥보고서 작성</span>
              </div>
            `
          },
          {
            icon: '❓', title: 'York의 사회문제 분석 8가지 질문 + 욕구사정 필요성 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">York(1982) — 프로그램 기획자가 던져야 할 8가지 핵심 질문</div>
              <ul class="pts">
                <li>① 바람직하지 않은 <b>상황과 조건</b>은 무엇인가?</li>
                <li>② <b>누가</b> 그 문제로 고통받고 있는가?</li>
                <li>③ <b>누가</b> 그것을 사회문제로 규정하는(하지 않는)가? (언론·정치인·공무원·시민사회 등)</li>
                <li>④ 문제의 <b>원인</b>은 무엇인가?</li>
                <li>⑤ 그 문제를 다루는 <b>현재의 프로그램</b>은 무엇인가?</li>
                <li>⑥ 이 프로그램을 <b>중단</b>함으로써 예상되는 결과는 무엇인가?</li>
                <li>⑦ <b>사회변화의 목표</b>는 무엇인가?</li>
                <li>⑧ 욕구와 자원 간 격차를 줄이는 데 <b>찬성·반대하는 사람</b>은 누구인가?</li>
              </ul>
              <div class="sub">욕구사정의 필요성 6가지</div>
              <ul class="pts green">
                <li>① 지역사회 문제에 대한 <b>개입 여부 결정</b>을 위해</li>
                <li>② 새로운 <b>프로그램 개발의 정당성</b> 확인을 위해</li>
                <li>③ 기존 프로그램이 잠재적 클라이언트에게 <b>알려지거나 적용 가능한지</b> 확인을 위해</li>
                <li>④ 클라이언트의 서비스 접근 <b>장애요인</b> 확인을 위해</li>
                <li>⑤ 사회문제의 <b>현황</b> 및 악화 원인 파악을 위해</li>
                <li>⑥ 특정 목표집단에게 <b>프로그램 변경 정보</b>를 얻기 위해</li>
              </ul>
            `
          },
          {
            icon: '❓', title: 'York 분석 틀 8가지 질문 + 문제 vs 욕구 개념 차이 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">York(1982) — 문제 분석 시 던져야 할 8가지 핵심 질문</div>
              <ul class="star-list">
                <li>① 바람직하지 않은 <b>상황과 조건</b>은 무엇인가?</li>
                <li>② <b>누가</b> 그 문제로 고통받고 있는가?</li>
                <li>③ <b>누가</b> 그것을 사회문제로 규정하는(하지 않는)가? (언론·정치인·공무원·시민사회 등)</li>
                <li>④ 문제의 <b>원인</b>은 무엇인가?</li>
                <li>⑤ 그 문제를 다루는 <b>현재의 프로그램</b>은 무엇인가?</li>
                <li>⑥ 이 프로그램을 <b>중단</b>함으로써 예상되는 결과는 무엇인가?</li>
                <li>⑦ <b>사회변화의 목표</b>는 무엇인가?</li>
                <li>⑧ 욕구와 자원 간 격차를 줄이는 데 <b>찬성·반대하는 사람</b>은 누구인가?</li>
              </ul>
              <div class="sub">문제(사회문제) vs 욕구(Needs) 개념 차이</div>
              <table class="comp-table">
                <tr><th>구분</th><th>사회문제</th><th>욕구(Needs)</th></tr>
                <tr><td><b>개념</b></td><td>바람직하지 못한 사회적 조건이 존재하고, 많은 사람이 개선이 필요하다고 생각하는 상태</td><td>인간이 기능하기 위한 잠재력 발휘를 제한하는 객관적으로 확인 가능한 조건</td></tr>
                <tr><td><b>초점</b></td><td>사회의 <b>집합적</b> 측면</td><td><b>개인적</b> 차원</td></tr>
              </table>
              <div class="hbox hbox-yellow">
                <b>문제분석</b>: 무엇이 문제인지 <b>사회적으로 규정</b>하는 것<br>
                <b>욕구사정</b>: 그 문제를 개인들이 <b>어떤 기준에서, 얼마만큼 가지고 있는지</b> 파악하는 것<br>
                💡 프로그램 기획서 작성 시 <b>'욕구'</b> 용어 사용이 더 적절 (클라이언트 권리 차원 부각)
              </div>
            `
          },
          {
            icon: '📌', title: '욕구사정의 필요성 6가지 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <ul class="star-list">
                <li>① 지역사회 문제에 대한 <b>개입 여부 결정</b>을 위해</li>
                <li>② 새로운 <b>프로그램 개발의 정당성</b> 확인을 위해</li>
                <li>③ 기존 프로그램이 잠재적 클라이언트에게 <b>알려지거나 적용 가능한지</b> 확인을 위해</li>
                <li>④ 클라이언트의 서비스 접근 <b>장애요인</b> 확인을 위해</li>
                <li>⑤ 사회문제의 <b>현황</b> 및 악화 원인 파악을 위해</li>
                <li>⑥ 특정 목표집단에게 <b>프로그램 변경 정보</b>를 얻기 위해</li>
              </ul>
            `
          },
          {
            icon: '💡', title: '욕구의 개념·특성 — 상대적·탄력적 ★',
            html: `
            <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue">
                <b>욕구(Needs)</b>: 인간의 생활에 있어 필요하지만 충족되지 못해 그것을 필요로 하는 상태<br>
                현재 상태와 바람직한 상태 사이에 존재하는 <b>격차 또는 조건</b>
              </div>
              <div class="sub">욕구의 4가지 특성</div>
              <ul class="pts">
                <li>개인의 <b>결핍 상태를 충족</b>시키기 위해 필요한 상태 또는 상황</li>
                <li>욕구는 <b>상대적·탄력적</b>이며 <b>시대에 따라 변화</b>함</li>
                <li>같은 상황에 처해도 <b>개인 간 욕구 차이</b>는 다르게 표출됨</li>
                <li><b>Needs</b>(사회적 욕구) → 충족 대상 = 프로그램 개입 대상<br><b>Want</b>(개인적 욕구) → 충족 대상이 아님</li>
              </ul>
              <div class="sub">문제(사회문제) vs 욕구 차이</div>
              <table class="comp-table">
                <tr><th>구분</th><th>사회문제</th><th>욕구(Needs)</th></tr>
                <tr><td>개념</td><td>바람직하지 못한 사회적 조건이 존재하고, 많은 사람이 개선이 필요하다고 생각하는 상태</td><td>인간이 기능하기 위한 잠재력 발휘를 제한하는 객관적으로 확인 가능한 조건</td></tr>
                <tr><td>초점</td><td>사회의 <b>집합적</b> 측면</td><td><b>개인적</b> 차원</td></tr>
              </table>
              <div class="hbox hbox-yellow">프로그램 기획서 작성 시 <b>'욕구'</b> 용어 사용이 더 적절 → 클라이언트 권리 차원 부각</div>
            `
          },
          {
            icon: '👶', title: '적용 사례 — 미혼모 문제의 원인 분석',
            html: `
              <div class="sub">미혼모 발생 원인 (4수준 분석)</div>
              <table class="comp-table">
                <tr><th>수준</th><th>원인</th></tr>
                <tr><td><b>개인</b></td><td>낮은 자존감</td></tr>
                <tr><td><b>가족</b></td><td>부모 이혼, 적절한 돌봄 부재, 가족의 기능적·구조적 문제</td></tr>
                <tr><td><b>학교·지역사회</b></td><td>임신·피임 등 현실적 성교육 부재, 학교 밖 청소년 증가</td></tr>
                <tr><td><b>사회</b></td><td>성 개방과 인터넷 문화 확산으로 인한 성 경험 확대</td></tr>
              </table>
              <div class="sub">미혼모 발생 후 문제 (유형별)</div>
              <table class="comp-table">
                <tr><th>유형</th><th>주요 문제</th></tr>
                <tr><td><b>자녀를 직접<br>양육하는 경우</b></td><td>임신·출산·양육 관련 우울감 / 미혼부에 대한 원망·분노 / 원가족과의 갈등·죄책감 / 양육기술 부족·보육의 어려움 / 직업교육·취업알선 필요 / 안전한 주거환경 확보 / 미혼모에 대한 편견·무관심</td></tr>
                <tr><td><b>자녀를<br>입양 보낸 경우</b></td><td>영아기에 자녀를 떠나보내는 데서 오는 우울 등 정서적 문제 / 산후 건강 회복 / 지지체계 내 갈등·죄책감 / 중단된 학업·직장생활 재개 어려움 / 재임신 예방을 통한 정서적·직업적 안정 회복 필요</td></tr>
              </table>
              <div class="hbox hbox-yellow">어떤 원인에 초점을 맞추느냐에 따라 프로그램의 <b>유형과 방향성</b>이 결정됨 ← 기출 핵심</div>
            `
          }
        ]
      },
      {
        num: '5강', name: '프로그램 목적 및 목표의 설정',
        cards: [
          {
            icon: '🎯', title: '목적(Goal) vs 목표(Objective) ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">목적(Goal)</th><th class="th-green">목표(Objective)</th></tr>
                <tr><td>성격</td><td><b>추상적·포괄적</b></td><td><b>구체적·명확</b></td></tr>
                <tr><td>위계</td><td>상위 개념</td><td>하위 개념</td></tr>
                <tr><td>측정</td><td>측정 어려움</td><td><b>측정 가능</b></td></tr>
                <tr><td>예시</td><td>"가족 기능 강화"</td><td>"부모-자녀 대화가 주 3회 이상 증가"</td></tr>
              </table>
              <div class="sub">목표의 위계</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">설립 이념</span><span class="flow-arrow">▶</span>
                <span class="flow-item">목적(Goal)</span><span class="flow-arrow">▶</span>
                <span class="flow-item">성과목표</span><span class="flow-arrow">▶</span>
                <span class="flow-item">산출목표</span><span class="flow-arrow">▶</span>
                <span class="flow-item">활동</span>
              </div>
              <div class="sub">목표의 3가지 역할</div>
              <ul class="pts">
                <li>기획자에게 프로그램 <b>구성 방향</b> 제시</li>
                <li>실천가에게 <b>행동 지침</b> 제공</li>
                <li>프로그램 <b>평가의 기준</b> 제공</li>
              </ul>
              <div class="hbox hbox-red">❌ 기관의 인력 충원 계획 수립 → 목표의 역할이 <b>아님</b></div>
            `
          },
          {
            icon: '📈', title: '산출목표 vs 성과목표 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">성과목표(Outcome)</th><th class="th-green">산출목표(Output)</th></tr>
                <tr><td>정의</td><td>최종적으로 달성하고자 하는 목표</td><td>성과목표 달성에 기여하는 수단적 목표</td></tr>
                <tr><td>초점</td><td>클라이언트의 <b>변화</b></td><td>프로그램 활동의 <b>산출물</b></td></tr>
                <tr><td>측정</td><td>태도·지식·기술·행동 변화</td><td>참여자 수·횟수·시간 등 수치</td></tr>
                <tr><td>위계</td><td><b>상위</b> 목표</td><td><b>하위</b> 목표</td></tr>
              </table>
              <div class="sub">성과목표의 시기별 분류</div>
              <ul class="pts">
                <li><b>단기성과</b>: 학습·지식 습득·태도·가치 변화·기술 향상 (1년 이내)</li>
                <li><b>중기성과</b>: 행동 변화 (2년 이상)</li>
                <li><b>장기성과</b>: 생활여건·지위 변화·지역사회 변화</li>
              </ul>
              <div class="hbox hbox-yellow">
                성과목표 예시: "단기쉼터이용 청소년들이 직업체험 프로그램 참여를 통해 진로성숙도가 향상된다"<br>
                산출목표 예시: "따돌림 피해 학생들이 또래상담 프로그램에 10회 참여한다"
              </div>
            `
          },
          {
            icon: '⭐', title: 'SMART 원칙 ★★★',
            html: `
              <span class="kichul">⭐ 기출 최다</span>
              <table class="comp-table">
                <tr><th>원칙</th><th>영문</th><th>내용</th></tr>
                <tr><td><b>S</b></td><td>Specific</td><td><b>구체적</b>이어야 한다 — 모든 사람이 같은 의미로 이해</td></tr>
                <tr><td><b>M</b></td><td>Measurable</td><td><b>측정 가능</b>해야 한다</td></tr>
                <tr><td><b>A</b></td><td>Achievable</td><td><b>성취 가능</b>해야 한다 — 철저히 현실에 기반</td></tr>
                <tr><td><b>R</b></td><td>Result-oriented</td><td><b>결과 지향적</b>이어야 한다</td></tr>
                <tr><td><b>T</b></td><td>Time-bounded</td><td><b>시간 제한</b>이 표시되어야 한다</td></tr>
              </table>
              <div class="hbox hbox-red">❌ <b>Process-oriented(과정 지향적)</b> → SMART 원칙이 아님! (기출 오답 선지)</div>
              <div class="sub">적용 예시</div>
              <table class="comp-table">
                <tr><th>판정</th><th>예시</th><th>이유</th></tr>
                <tr><td>❌</td><td>"결혼이주여성이 자조모임 참여 후 평안한 마음을 갖는다"</td><td>S 위반 — 추상적</td></tr>
                <tr><td>✅</td><td>"결혼이주여성이 자조모임 참여로 스트레스가 완화된다"</td><td>SMART 충족</td></tr>
                <tr><td>❌</td><td>"보다 즐거운 학교생활을 한다"</td><td>S·M 위반</td></tr>
                <tr><td>✅</td><td>"학교 출석률이 향상된다"</td><td>SMART 충족</td></tr>
              </table>
            `
          },
          {
            icon: '🗝️', title: '성과목표 구성요소 4가지 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>요소</th><th>내용</th><th>예시</th></tr>
                <tr><td><b>누가(who)</b></td><td>대상 / 주요 클라이언트</td><td>"단기쉼터이용 청소년들이"</td></tr>
                <tr><td><b>어떻게(how)</b></td><td>도구·방법·전략적 활동</td><td>"직업체험 프로그램 참여를 통해"</td></tr>
                <tr><td><b>무엇을(what)</b></td><td>문제·변화 내용과 정도</td><td>"진로성숙도가"</td></tr>
                <tr><td><b>한다(do)</b></td><td>결과·방향성</td><td>"향상된다"</td></tr>
              </table>
              <div class="hbox hbox-red">❌ "얼마에(how much, 예산)" → 성과목표 구성요소에 <b>포함되지 않음</b></div>
              <div class="sub">기출 핵심 포인트</div>
              <ul class="star-list">
                <li>목적(goal)은 추상적·포괄적 → 목표의 <b>상위</b> 개념 (목적이 목표의 하위개념 → 오답)</li>
                <li>SMART에서 <b>Process-oriented(과정 지향)는 포함 안 됨</b></li>
                <li>성과목표 구성요소 4가지: who / how / what / do</li>
                <li>목표의 역할에 <b>인력 충원 계획은 해당 안 됨</b></li>
              </ul>
            `
          },
          {
            icon: '📌', title: '목적의 구성 내용 + 목표의 유형 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">목적(Goal)의 구성 내용 3가지</div>
              <ul class="pts">
                <li>① 사회문제로 인해 손상된 <b>사회적 가치의 중요성</b>과 회복의 필요성</li>
                <li>② 클라이언트에 대한 <b>개입의 필요성</b>과 핵심적인 개입 방법의 제시</li>
                <li>③ 기대되는 <b>단기 및 중장기 성과</b></li>
              </ul>
              <div class="sub">목표의 유형 1 — 서비스 제공 기준</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>직접서비스 목표</b></td><td>클라이언트에게 <b>직접 서비스를 제공</b>하는 것과 관련된 목표</td></tr>
                <tr><td><b>간접서비스 목표</b> (행정 목표)</td><td>직접 서비스 지원을 위한 <b>행정·관리</b> 목표</td></tr>
              </table>
              <div class="hbox hbox-yellow">목표의 역할: 기획자에게 <b>구성 방향</b> 제시 / 실천가에게 <b>행동 지침</b> 제공 / <b>평가의 기준</b> 제공<br>❌ 기관의 인력 충원 계획 수립 → 목표의 역할이 아님</div>
            `
          },
          {
            icon: '🗂️', title: '목표의 유형 — 직접서비스 vs 간접서비스(행정) 목표 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">유형 1 — 서비스 제공 기준</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>직접서비스 목표</b></td><td>클라이언트에게 <b>직접 서비스를 제공</b>하는 것과 관련된 목표</td></tr>
                <tr><td><b>간접서비스 목표</b> (행정 목표)</td><td>직접 서비스 지원을 위한 <b>행정·관리</b> 목표</td></tr>
              </table>
              <div class="sub">유형 2 — 산출/성과 기준</div>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">성과목표(Outcome Objective)</th><th class="th-green">산출목표(Output Objective)</th></tr>
                <tr><td>정의</td><td>최종적으로 달성하고자 하는 목표</td><td>성과목표 달성에 기여하는 수단적 목표</td></tr>
                <tr><td>초점</td><td>클라이언트의 <b>변화</b></td><td>프로그램 활동의 <b>산출물</b></td></tr>
                <tr><td>위계</td><td><b>상위</b> 목표</td><td><b>하위</b> 목표 (성과목표에서 분화)</td></tr>
              </table>
              <div class="sub">목적의 구성 내용 3가지</div>
              <ul class="pts">
                <li>사회문제로 인해 손상된 <b>사회적 가치의 중요성</b>과 회복의 필요성</li>
                <li>클라이언트에 대한 <b>개입의 필요성</b>과 핵심적인 개입 방법의 제시</li>
                <li>기대되는 <b>단기 및 중장기 성과</b></li>
              </ul>
            `
          }        ]
      },
      {
        num: '6강', name: '프로그램 설계',
        cards: [
          {
            icon: '🗺️', title: '논리모델의 개념 및 구성요소 4가지 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>논리모델(Logic Model)</b>: 프로그램이 어떻게 작동할 것인지에 대한 기대와 예측을 구체적 내용과 함께 <b>도표로 나타내는 것</b> — 프로그램의 <b>안내지도(road map)</b> 역할</div>
              <div class="sub">구조 구분</div>
              <table class="comp-table">
                <tr><th>계획된 작업</th><th>의도했던 결과</th></tr>
                <tr><td>투입(자원) + 활동</td><td>산출 + 성과</td></tr>
              </table>
              <div class="sub">4가지 구성요소</div>
              <table class="comp-table">
                <tr><th>요소</th><th>정의</th><th>예시</th></tr>
                <tr><td><b>투입(Input)</b></td><td>프로그램을 작동하게 하는 자원 (사람·재원·시간)</td><td>직원·봉사자·예산·시설·장비</td></tr>
                <tr><td><b>활동(Activities)</b></td><td>투입 자원으로 수행하는 일</td><td>직업훈련·상담·멘토링·식사 제공</td></tr>
                <tr><td><b>산출(Outputs)</b></td><td>활동에서 <b>직접적으로 생산되는 일차적 결과물</b></td><td>참여 인원수·출석률·서비스 횟수</td></tr>
                <tr><td><b>성과(Outcome)</b></td><td>프로그램 종료 후 <b>참여자 변화와 혜택</b></td><td>지식·기술·행동·지위 변화</td></tr>
              </table>
              <div class="sub">성과의 시기별 구분</div>
              <ul class="pts">
                <li><b>단기성과</b>: 학습·지식 습득, 태도·가치 변화, 기술·능력 향상</li>
                <li><b>중기성과</b>: 행동상의 변화, 실천과 의사결정</li>
                <li><b>장기성과</b>: 직업생활 유지, 생활여건·지위 변화, 지역사회 변화</li>
              </ul>
            `
          },
          {
            icon: '⚡', title: '논리모델 유용성·한계 + vs 변화이론 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">유용성 (장점)</div>
              <ul class="pts green">
                <li>프로그램 구조·작동원리·실행 과정·예상 성과를 <b>간결하고 일목요연하게 제시</b></li>
                <li>프로그램 관계자 간 <b>소통 촉진</b></li>
              </ul>
              <div class="sub">한계점 4가지</div>
              <ul class="pts red">
                <li><b>수치화 문제</b>: 사회복지 성과의 모든 영역을 수치로 표현할 수 있는가에 대한 의문</li>
                <li><b>단순화 문제</b>: 복잡한 관계와 맥락을 <b>지나치게 단순화</b>할 우려</li>
                <li><b>비선형적 인과</b>: 선형적이 아닌 <b>다양한 인과관계</b> 존재 → 예상 못한 방향으로 성과 발생</li>
                <li><b>의도적 선택 우려</b>: 성과를 쉽게 보이는 내용만 <b>의도적으로 선택</b>하는 역기능</li>
              </ul>
              <div class="sub">논리모델 vs 변화이론</div>
              <table class="comp-table">
                <tr><th>구분</th><th>논리모델</th><th>변화이론</th></tr>
                <tr><td>출발점</td><td>해당 <b>프로그램</b>에서 출발</td><td><b>변화의 목표</b>에서 출발</td></tr>
                <tr><td>주요 질문</td><td>"내가 어떤 자원으로 무엇을 하면 어떤 성과를?"</td><td>"어떤 상태를 만들려고 하는가?"</td></tr>
              </table>
            `
          },
          {
            icon: '💰', title: '예산의 속성 5가지 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>예산(budget)</b>: 일정 기간 사용할 지출과 자원의 조달계획 (일반적으로 1년, 회계연도)</div>
              <ul class="star-list">
                <li><b>정치적 과정</b>: 예산 분배를 둘러싼 집단 간 갈등·알력 존재 → 조정 과정</li>
                <li><b>프로그램 기획 과정과 불가분의 관계</b>: 예산 = 프로그램 설계의 경제적 표현 → "동전의 양면"</li>
                <li><b>프로그램 관리 과정</b>: 예산 집행 정도 = 프로그램 진행 상황 파악 기준</li>
                <li><b>인간적인 과정</b>: 실행 주체와 대상 모두 사람 → 인적·물적 자원 동원도 인간적</li>
                <li><b>미래지향적</b>: 프로그램 속성이 미래지향적이므로 예산 수립도 미래지향적</li>
              </ul>
            `
          },
          {
            icon: '📑', title: '예산 유형 3가지 + 수립 과정 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>유형</th><th>특징</th><th>기준</th><th>장단점</th></tr>
                <tr><td><b>항목별 예산</b></td><td>인건비·사업비·관리비 항목별 분류. 가장 <b>전통적·보편적</b></td><td>통제</td><td>관리 쉬움 / 목표 달성 방법 불분명</td></tr>
                <tr><td><b>성과(기능별) 예산</b></td><td>자원과 활동을 연결 (단위활동비용 × 활동량)</td><td>관리</td><td>활동·성과 연계 가능</td></tr>
                <tr><td><b>영기준 예산</b></td><td>매년 이전 실적에 <b>관계없이 0에서 새롭게 출발</b></td><td>의사결정</td><td>책임성 증대·혁신적 / 단기 프로그램에 유리</td></tr>
              </table>
              <div class="sub">예산수립 3단계</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">1단계<br>산출 항목 명확화</span><span class="flow-arrow">▶</span>
                <span class="flow-item">2단계<br>산출 근거 구체화</span><span class="flow-arrow">▶</span>
                <span class="flow-item">3단계<br>예산조달계획 명확화</span>
              </div>
              <div class="sub">직접비 vs 간접비</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>직접비</b></td><td>특정 프로그램만을 위해 <b>새롭게 편성</b>되어 지출되는 비용</td></tr>
                <tr><td><b>간접비</b></td><td>기존에 사용되던 시설·인력 중 새 프로그램에 <b>활용될 비용</b></td></tr>
              </table>
              <div class="hbox hbox-yellow">전체 예산 = <b>신청분</b>(외부 기관 지원 신청) + <b>자부담분</b>(기관 자체 조달)</div>
            `
          },
          {
            icon: '✅', title: '논리모델 구축 시 체크리스트 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>요소</th><th>확인사항</th></tr>
                <tr><td><b>투입</b></td><td>모든 자원이 목록에 포함되어 있는가? 인적·물적 자원 모두 기록했는가? 예산액·인력 수가 명확한가?</td></tr>
                <tr><td><b>활동</b></td><td>주요 활동이 목표 달성에 효과적인가? 클라이언트 선정방법·접촉방법이 명확한가? 담당자는 누구인가?</td></tr>
                <tr><td><b>산출</b></td><td>활동으로 산출되는 것이 측정 가능한가? 최대한 양적으로 정리했는가? 활동과 산출 간 연결고리가 있는가?</td></tr>
                <tr><td><b>성과</b></td><td>대상별·시기별 성과가 균형적으로 포함되어 있는가? SMART 원칙에 해당하는가? 측정 가능하며 목표치가 명확한가?</td></tr>
              </table>
              <div class="sub">프로그램 체계 4요소로 보는 평가 질문</div>
              <table class="comp-table">
                <tr><th>평가 기준</th><th>평가 질문</th></tr>
                <tr><td>자원/투입</td><td>투입은 기획한 대로 이루어졌는가?</td></tr>
                <tr><td>활동</td><td>활동은 기획한 대로 이루어졌는가?</td></tr>
                <tr><td>산출</td><td>산출은 기획한 대로 이루어졌는가?</td></tr>
                <tr><td>성과/결과</td><td>결과는 기획한 대로 이루어졌는가?</td></tr>
              </table>
              <div class="hbox hbox-blue">프로그램 기획은 <b>프로그램 평가의 첫 단계</b>라고 볼 수 있음 — 잘된 기획은 그 자체가 무엇을 어떻게 평가할지를 명료하게 보여줌</div>
            `
          }
        ,
          {
            icon: '✅', title: '논리모델 구축 체크리스트 + 예산 유형 상세 비교 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">논리모델 구축 시 체크리스트</div>
              <table class="comp-table">
                <tr><th>요소</th><th>확인사항</th></tr>
                <tr><td><b>투입</b></td><td>모든 자원이 목록에 포함되어 있는가? 인적·물적 자원 모두 기록했는가? 예산액·인력 수가 명확한가?</td></tr>
                <tr><td><b>활동</b></td><td>주요 활동이 목표 달성에 효과적인가? 클라이언트 선정방법·접촉방법이 명확한가? 담당자는 누구인가?</td></tr>
                <tr><td><b>산출</b></td><td>활동으로 산출되는 것이 측정 가능한가? 최대한 양적으로 정리했는가? 활동과 산출 간 연결고리가 있는가?</td></tr>
                <tr><td><b>성과</b></td><td>대상별·시기별 성과가 균형적으로 포함되어 있는가? SMART 원칙에 해당하는가? 목표치가 명확한가?</td></tr>
              </table>
              <div class="sub">예산 유형별 특성 비교표 (4유형)</div>
              <table class="comp-table">
                <tr><th>특성</th><th>항목별 예산</th><th>성과예산</th><th>프로그램예산</th><th>영기준 예산</th></tr>
                <tr><td><b>기준 방향</b></td><td>통제</td><td>관리</td><td>계획</td><td>의사결정</td></tr>
                <tr><td><b>범위</b></td><td>투입</td><td>투입·산출</td><td>투입·산출·효과·대안</td><td>투입·산출·효과·대안</td></tr>
                <tr><td><b>기능</b></td><td>회계</td><td>관리</td><td>경제학·기획</td><td>관리와 기획</td></tr>
                <tr><td><b>중요정보</b></td><td>지출대상</td><td>기관활동</td><td>기관목적</td><td>사업계획·기관목적</td></tr>
                <tr><td><b>정책결정방식</b></td><td>점증적</td><td>점증적</td><td>체제적</td><td>체제적</td></tr>
              </table>
              <div class="sub">예산수립 3단계 — 항목 상세</div>
              <table class="comp-table">
                <tr><th>항목</th><th>내용</th></tr>
                <tr><td><b>인건비</b></td><td>프로그램 수행을 위해 <b>직접 고용되는 직원</b>에게 지급되는 비용</td></tr>
                <tr><td><b>사업비</b></td><td>프로그램 활동에 사용되는 <b>재료·물품 구입</b> 총비용</td></tr>
                <tr><td><b>관리운영비</b></td><td>시설·공간 사용 및 부대시설·관련 장비 비용</td></tr>
                <tr><td><b>기타</b></td><td>예비비 등 위 항목에 해당하지 않는 비용</td></tr>
              </table>
            `
          }]
      },
      {
        num: '7강', name: '프로그램 기획 실제',
        cards: [
          {
            icon: '🏢', title: '공모 기관 종류 + 공동모금회 배분사업 4종류 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">주요 공모 기관</div>
              <ul class="pts">
                <li><b>사회복지공동모금회</b>: 가장 규모가 크고 대표적인 기관</li>
                <li><b>민간 복지재단(NGO)</b>: 아름다운재단, 초록우산어린이재단, 월드비전 등</li>
                <li><b>기업 기반 재단</b>: 아산사회복지재단, 이랜드복지재단 등</li>
                <li><b>광역 및 기초 지자체</b>: 서울시 사회복지기금 지원사업 등</li>
              </ul>
              <div class="sub">공동모금회 배분사업 4종류</div>
              <table class="comp-table">
                <tr><th>사업 종류</th><th>내용</th></tr>
                <tr><td><b>신청사업</b></td><td>자유주제 공모형태. 프로그램사업 / 기능보강사업</td></tr>
                <tr><td><b>기획사업</b></td><td>모금회가 주제를 정해 배분하거나 제안받아 선정하는 시범적·전문적 사업</td></tr>
                <tr><td><b>긴급지원사업</b></td><td>재난·재해 등 긴급히 지원이 필요한 경우 배분</td></tr>
                <tr><td><b>지정기탁사업</b></td><td>기부자가 배분지역·대상·사용용도를 지정한 경우 그 취지에 따라 배분</td></tr>
              </table>
              <div class="hbox hbox-yellow">신청사업 2종: <b>프로그램사업</b>(지역사회 변화·삶의 질 향상을 위한 서비스·활동) / <b>기능보강사업</b>(개·보수, 장비 구입 등 — 예: 계단을 슬로프로)</div>
            `
          },
          {
            icon: '📝', title: '사업명 필수 3요소 + 작성 형식 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue">사업명 = 사업 내용을 가장 함축적으로 표현하는 상징. 심사자가 한 눈에 이해할 수 있어야 함<br>기획 단계에서 가안으로 만들어진 후 제안서 제출 직전까지 수정 → <b>가장 늦게 확정</b></div>
              <div class="sub">사업명 필수 3요소</div>
              <div class="badge-row">
                <span class="badge badge-blue">① 대상</span>
                <span class="badge badge-green">② 목적</span>
                <span class="badge badge-yellow">③ 방법</span>
              </div>
              <div class="sub">작성 형식 3가지 패턴</div>
              <table class="comp-table">
                <tr><th>형식</th><th>예시</th></tr>
                <tr><td>①대상의 ②목적을 위한 ③방법 사업</td><td>노숙인의 자립 지원을 위한 희망가득 프로그램 사업</td></tr>
                <tr><td>③방법을 통한 ①대상의 ②목적 사업</td><td>희망가득 프로그램을 통한 노숙인의 자립 지원 사업</td></tr>
                <tr><td>①대상을 대상으로 ③방법을 활용한 ②목적 사업</td><td>노숙인을 대상으로 희망가득 프로그램을 활용한 자립 지원 사업</td></tr>
              </table>
              <div class="sub">부제(슬로건) 활용</div>
              <ul class="pts">
                <li>핵심 내용을 함축·줄임말로 상징화 — 일반인이 기억하기 쉽게 <b>친근하고 창의적</b>으로</li>
                <li>유사 사업과의 <b>차별성 부각</b></li>
                <li>예시: <i>장애·비장애 청소년의 또래 통합을 위한 지역네트워크 형성 "똑같은 우리"</i></li>
              </ul>
              <div class="hbox hbox-red">❌ 대상·목적·방법 중 일부가 생략되어 사업 내용 파악이 어려운 경우 → 부적절<br>❌ 대상에 사회적 편견이 포함될 소지가 있는 경우 → 특히 부제 사용 시 주의</div>
            `
          },
          {
            icon: '📄', title: '필요성 작성 3파트 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue">필요성 = 사업을 시작하게 된 <b>출발점과 근거</b>를 설명하는 내용</div>
              <table class="comp-table">
                <tr><th>파트</th><th>내용</th></tr>
                <tr><td><b>(1) 사업 계획 배경</b></td><td>"왜 이 사업을 기획했는가"에 대한 설득</td></tr>
                <tr><td><b>(2) 기존 유사 사업과의 차별성</b></td><td>기존 접근방식의 한계와 새로운 접근방식의 필요성</td></tr>
                <tr><td><b>(3) 신청 기관의 강점</b></td><td>사업을 성공적으로 수행할 수 있는 기관의 장점과 동원 가능 자원</td></tr>
              </table>
              <div class="sub">(1) 계획 배경 작성 내용 4가지</div>
              <ul class="pts">
                <li>문제의 <b>심각성</b></li>
                <li>핵심 참여자의 <b>특성</b> (문제 해결을 위한 참여 의지)</li>
                <li>지역사회의 <b>대응 경험</b>: 성공 및 실패 사례와 요인</li>
                <li>문제 해결을 위한 <b>새로운 관점</b>: 신청 기관의 문제 해결 의지</li>
              </ul>
              <div class="sub">(2) 기존 유사사업과의 차별성 작성 내용 3가지</div>
              <ul class="pts yellow">
                <li>지역사회 내 유사 사업의 <b>성공·실패 요인 분석</b></li>
                <li>새로운 관점에 기반한 사업의 <b>필요성 및 기획 의도</b></li>
                <li>기존 유사 사업과의 차별성 부각 — 참여자 규모, 접근 시기, 새로운 자원 활용, 과학적 근거, 예상 사회적 영향력 등</li>
              </ul>
              <div class="sub">(3) 기관 강점 작성 내용</div>
              <ul class="pts green">
                <li>유사 사업 수행 경험 → 심사자에게 성공 기대 근거 제공</li>
                <li>수행 경험 없다면: 다른 사업의 <b>노하우 적용 계획</b> 제시</li>
                <li>동원 가능한 <b>인적·물적 자원</b>과 활용 계획 제시</li>
              </ul>
              <div class="sub">필요성 작성 팁 6가지</div>
              <ul class="pts">
                <li>해당 사회문제 관련 <b>2차 자료를 먼저 수집</b></li>
                <li>필요한 내용만 제시</li>
                <li>표·그래프·그림·사진을 <b>적절히 활용</b></li>
                <li>인터뷰·관찰·기사 발췌문 등 <b>질적 자료도 포함</b> 가능</li>
                <li><b>출처를 반드시 표기</b></li>
                <li>강조하고 싶은 내용은 <b>밑줄 활용</b> 가능</li>
              </ul>
            `
          },
          {
            icon: '🎯', title: '목적·목표 작성 + 성과목표 vs 산출목표 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">프로그램 기획 4단계</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">1단계<br>사업명 설정</span><span class="flow-arrow">▶</span>
                <span class="flow-item">2단계<br>필요성 작성</span><span class="flow-arrow">▶</span>
                <span class="flow-item">3단계<br>목적 작성</span><span class="flow-arrow">▶</span>
                <span class="flow-item">4단계<br>목표 작성</span>
              </div>
              <div class="hbox hbox-yellow">목적 특성: 관념적·철학적·이상적. <b>반드시 측정 가능하거나 성취 가능할 필요는 없음</b><br>⚠️ 최근 공동모금회 신양식에서는 목적 작성 생략 추세</div>
              <div class="sub">성과목표 vs 산출목표 비교</div>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">성과목표</th><th class="th-green">산출목표</th></tr>
                <tr><td>초점</td><td>사람의 <b>변화</b></td><td>활동의 <b>생산물</b></td></tr>
                <tr><td>성격</td><td>최종 목표</td><td>수단적(하위) 목표</td></tr>
                <tr><td>예시</td><td>노인 10명의 우울감이 20% 감소</td><td>프로그램 10회기, 10명 참여</td></tr>
              </table>
              <div class="sub">성과목표 단기·중기·장기</div>
              <ul class="pts">
                <li><b>단기성과</b>: 학습·지식 습득, 태도·가치·기술·능력 변화 (1년 이내 사업)</li>
                <li><b>중기성과</b>: 참여자의 행동 변화 (2년 이상 사업)</li>
                <li><b>장기성과</b>: 참여자의 생활여건·지위 변화, 조직과 지역사회 변화</li>
              </ul>
              <div class="sub">공동모금회 신청 양식 주요 구성 항목</div>
              <ul class="pts">
                <li>세부사업명 / 전략 / 항목별 예산</li>
                <li>목표 및 평가 / 사업 종료 후 기대효과</li>
                <li>참여자 구분, 대상지역, 성과목표, 사업비, 담당자</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '8강', name: '프로그램 실행의 이해',
        cards: [
          {
            icon: '⚙️', title: '프로그램 실행 개념 + 주요 과업 4가지 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">광의 vs 협의 개념</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>광의(넓은 개념)</b></td><td>조직 편성 → 프로그램 활동 실천 → 기록·정리 → 평가에 이르는 <b>일련의 과정 전체</b></td></tr>
                <tr><td><b>협의(좁은 개념)</b></td><td>활동 내용을 매개로 참여자들과 <b>직접적으로 활동이 전개되는 과정</b></td></tr>
              </table>
              <div class="sub">실행의 주요 과업 4가지</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">① 모니터링</span><span class="flow-arrow">▶</span>
                <span class="flow-item">② 기록 및 정보관리</span><span class="flow-arrow">▶</span>
                <span class="flow-item">③ 홍보 및 참여자 확보</span><span class="flow-arrow">▶</span>
                <span class="flow-item">④ 서비스의 질 관리</span>
              </div>
            `
          },
          {
            icon: '🔍', title: '모니터링 + 기록 및 정보관리 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>모니터링</b>: 프로그램이 본래 의도한 방향으로 잘 진행되고 있는지 확인하는 점검 장치. 의도된 방향에서 <b>벗어나는 것을 경고</b>해주는 기능</div>
              <div class="sub">모니터링 주요 질문들</div>
              <ul class="pts">
                <li>기획·설계대로 실행되고 있는가?</li>
                <li>지역사회 욕구를 어느 정도 충족시키는가?</li>
                <li>적합한 대상 집단에게만 제공되고 있는가?</li>
                <li>제공되는 서비스의 양은 적절한가?</li>
                <li>재원 제공 기관의 기준에 부합하는가?</li>
              </ul>
              <div class="sub">사회복지실천 기록의 주요 유형 6가지</div>
              <div class="badge-row">
                <span class="badge badge-blue">과정기록</span>
                <span class="badge badge-green">교수/학습기록</span>
                <span class="badge badge-yellow">핵심기록</span>
                <span class="badge badge-purple">이야기체 기록</span>
                <span class="badge badge-gray">문제중심 기록</span>
                <span class="badge badge-blue">단일사례 기록</span>
              </div>
              <div class="sub">단계별 기록 서식</div>
              <table class="comp-table">
                <tr><th>단계</th><th>기록 서식</th></tr>
                <tr><td><b>준비 단계</b></td><td>프로그램 계획서, 욕구조사서, 개별 구성원 목표서·계약서, 사전사후검사지</td></tr>
                <tr><td><b>실행 단계</b></td><td>개별기록(사례관리·상담·관찰), 집단기록(과정기록·진행일지), 중간평가서</td></tr>
                <tr><td><b>평가·종결 단계</b></td><td>전체 프로그램 평가서, 종결 기록, 목표성취 기록, 의뢰서, 사후지도 계획서</td></tr>
              </table>
              <div class="sub">사회복지 조직 차원의 정보 유형 (황성철, 2005)</div>
              <table class="comp-table">
                <tr><th>정보 유형</th><th>내용</th></tr>
                <tr><td><b>지역사회 정보</b></td><td>인구통계학적 정보, 사회적·경제적 특성, 유사 서비스 기관 목록</td></tr>
                <tr><td><b>클라이언트 정보</b></td><td>현존 문제, 개인력, 서비스 수혜 유형·기간, 만족도</td></tr>
                <tr><td><b>서비스 정보</b></td><td>기관의 서비스 단위, 클라이언트 수, 제공·종결 클라이언트 수</td></tr>
                <tr><td><b>직원 정보</b></td><td>프로그램 수행 참여 시간, 담당 기간, 임면·전직·보직 변경</td></tr>
                <tr><td><b>자원할당 정보</b></td><td>전체 비용, 서비스 유형별 비용, 예산 및 결산보고서 관련 자료</td></tr>
              </table>
              <div class="sub">클라이언트 정보를 얻는 방법 7가지</div>
              <ul class="pts">
                <li>① 클라이언트의 <b>진술</b></li>
                <li>② 클라이언트가 작성한 <b>서류</b></li>
                <li>③ 사회복지사의 <b>관찰</b></li>
                <li>④ <b>심리검사 결과</b></li>
                <li>⑤ 클라이언트의 <b>비언어적 행동</b></li>
                <li>⑥ 클라이언트의 <b>주위환경</b></li>
                <li>⑦ 사회복지사의 <b>주관적 경험</b></li>
              </ul>
            `
          },
          {
            icon: '📢', title: '홍보·참여자 확보 + 서비스 질 관리',
            html: `
              <div class="sub">홍보 대상</div>
              <ul class="pts">
                <li><b>핵심 참여자</b>: 성과목표 달성에 직결되는 사람</li>
                <li><b>주변 참여자</b>: 핵심 참여자 또는 목표 달성과 밀접하게 관련된 주변인</li>
              </ul>
              <div class="sub">홍보 대상 — 핵심 vs 주변 참여자 상세</div>
              <table class="comp-table">
                <tr><th>구분</th><th>정의</th><th>예시 (조부모 손자녀 양육기술 향상 프로그램)</th></tr>
                <tr><td><b>핵심 참여자</b></td><td>성과목표 달성의 주인공, 직결되는 사람</td><td>손자녀의 <b>조부모</b></td></tr>
                <tr><td><b>주변 참여자</b></td><td>핵심 참여자의 실질적 변화에 밀접하게 관여하는 주변인</td><td>손자녀의 <b>부모</b></td></tr>
              </table>
              <div class="sub">사례 적용 예시</div>
              <ul class="pts">
                <li>발달장애인 자녀 자기주도 역량강화 프로그램: 핵심=<b>발달장애인 자녀</b>, 주변=<b>부모</b></li>
                <li>아동학대 고위험가정 재학대 예방 프로그램: 핵심=<b>피해아동+학대행위자</b>, 주변=<b>가족 구성원</b></li>
              </ul>
              <div class="sub">참여자 선정기준 고려 질문 3가지</div>
              <ul class="pts purple">
                <li>욕구의 크기 우선인가, <b>저소득층 우선</b>인가?</li>
                <li>변화의 가능성이 엿보여야 하는가, 변화의 가능성을 <b>발굴하는</b> 쪽이어야 하는가?</li>
                <li>제도권에 있는가, 아니면 <b>경계선급</b>인가?</li>
              </ul>
              <div class="sub">홍보 내용 필수 포함사항</div>
              <ul class="pts">
                <li>프로그램 제목·대상자·신청자격·목적·목표·내용·일시·장소·참가비용·담당자 연락처·신청방법</li>
              </ul>
              <div class="sub">서비스의 질 관리 — 관점</div>
              <table class="comp-table">
                <tr><th>관점</th><th>내용</th></tr>
                <tr><td><b>수요자(클라이언트)</b></td><td>서비스가 자신의 욕구와 문제에 <b>적합한 정도</b></td></tr>
                <tr><td><b>공급자(사회복지조직)</b></td><td>목적 성취에 바람직한 <b>기법이나 절차를 얼마나 활용했는지</b></td></tr>
              </table>
              <div class="sub">질 관리 접근 방법</div>
              <ul class="pts green">
                <li><b>분석적 접근방법</b>: 클라이언트의 <b>만족도</b>를 중시</li>
                <li><b>인적자원 접근방법</b>: 제공 인력의 <b>전문성</b>(자격증·학위·경험)을 중시</li>
              </ul>
            `
          },
          {
            icon: '📋', title: '5W1H 체크리스트 + 참여자 선정 4단계 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">5W1H 실행계획 체크리스트</div>
              <table class="comp-table">
                <tr><th>요소</th><th>확인 내용</th></tr>
                <tr><td><b>Who (누가)</b></td><td>실행하는 사람은? 반드시 참여해야 할 사람은?</td></tr>
                <tr><td><b>When (언제)</b></td><td>언제 실행하는 것이 바람직한가? 시기가 무리하지 않은가?</td></tr>
                <tr><td><b>Where (어디서)</b></td><td>여기서 실행하는 것이 좋은가? 다른 장소는 없는가?</td></tr>
                <tr><td><b>What (무엇을)</b></td><td>어떤 활동이 실행되고 있는가? 무관한 활동은 없는가?</td></tr>
                <tr><td><b>Why (왜)</b></td><td>왜 그 방법으로 활동을 하는가? 목적달성에 무리·무관성은?</td></tr>
                <tr><td><b>How (어떻게)</b></td><td>어떤 방법으로 실행되는가? 방법상의 일관성은 유지되는가?</td></tr>
              </table>
              <div class="sub">참여자 선정과정 4단계</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">일반집단</span><span class="flow-arrow">▶</span>
                <span class="flow-item">위험집단</span><span class="flow-arrow">▶</span>
                <span class="flow-item">표적집단</span><span class="flow-arrow">▶</span>
                <span class="flow-item">클라이언트 집단</span>
              </div>
              <table class="comp-table">
                <tr><th>집단</th><th>정의</th></tr>
                <tr><td><b>일반집단</b></td><td>해당 문제나 욕구를 가질 수 있다고 판단되는 가장 <b>포괄적인</b> 인구집단</td></tr>
                <tr><td><b>위험집단</b></td><td>특히 <b>노출될 위험이 크거나 높은 욕구</b>를 가진 집단</td></tr>
                <tr><td><b>표적집단</b></td><td>프로그램 개발자가 직접적으로 <b>서비스를 제공하고자 의도</b>하는 집단</td></tr>
                <tr><td><b>클라이언트 집단</b></td><td>실제로 서비스·교육·상담·정보제공 등을 받게 되는 <b>직접 참여자</b></td></tr>
              </table>
              <div class="hbox hbox-yellow">적용 예시 (학교폭력 피해청소년 우울예방): 일반집단=○○동 청소년 → 위험집단=학폭 피해청소년 → 표적집단=우울선별 검사에서 가능성 있는 청소년 → 클라이언트=실제 참여 가능 인원</div>
            `
          },
          {
            icon: '⚠️', title: '윤리적 고려사항 + 결과 왜곡 잠재요소 ★',
            html: `
              <div class="sub">프로그램 실행 시 윤리적 고려사항</div>
              <ul class="star-list">
                <li><b>자발적 참여와 정보 제공에 근거한 동의</b>: 참여 강요 금지, 목적 등에 대한 솔직한 정보 제공</li>
                <li><b>익명성과 비밀 보장의 원칙</b>: 참여자의 프라이버시 보호</li>
                <li><b>프로그램 실행 결과에 대한 정직성</b>: 효과적 성과뿐만 아니라 <b>실패 또한 공개</b>해야 함</li>
                <li><b>지도자의 편견 배제</b>: 자신이 가진 편견을 인식하고 최대한 배제</li>
              </ul>
              <div class="sub">결과를 왜곡하는 잠재요소 (토마스·로스만, 1994)</div>
              <ul class="pts red">
                <li>사회복지사의 <b>전문성과 숙련성에서의 차이</b></li>
                <li><b>평가절차·평가도구·평가자</b>에서의 차이</li>
                <li><b>실험적인 조건의 구축과 비교</b> 불가능</li>
                <li>프로그램 세부 활동과 <b>서비스의 양에서의 차이</b></li>
                <li>정해진 절차로부터의 <b>이탈, 활동 내용의 중도 수정</b></li>
                <li>세부 절차와 지침의 <b>통합성 부족</b></li>
              </ul>
            `
          }
        ]
      },
      {
        num: '9강', name: '프로그램 평가의 이해(1)',
        cards: [
          {
            icon: '📊', title: '프로그램 평가의 개념·특성·이유 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>프로그램 평가</b>: 수용가능한 기준(defensible criteria)을 구체화하고, 사회적·과학적 방법으로 적용하는 과정<br>→ 평가 결과: 프로그램을 축소·계속·확장할 것인지 결정하는 근거</div>
              <div class="sub">평가 3단계 과정</div>
              <table class="comp-table">
                <tr><th>과정</th><th>내용</th></tr>
                <tr><td>① 기준 설정</td><td>효과성·서비스 질·효율성·영향 등 측정 기준 설정</td></tr>
                <tr><td>② 자료 수집·분석</td><td>기획·실행·결과에 관한 자료를 수집하고 기준 활용 분석</td></tr>
                <tr><td>③ 의사결정 지원</td><td>서비스 질 향상 또는 이해관계자의 중요 의사결정을 돕는 과정</td></tr>
              </table>
              <div class="sub">사회복지 프로그램 평가의 특성 3가지</div>
              <ul class="pts">
                <li><b>효과성 측정과 의사결정</b>: 평가를 통해 효과성 등 피드백(환류정보)을 얻고, 투입·활동·산출·성과에 관한 의사결정 가능</li>
                <li><b>체계적 절차와 조사방법 활용</b>: 평가를 위해 연구설계와 조사방법을 사전에 결정하고, 이를 바탕으로 자료수집과 분석 수행</li>
                <li><b>정치사회적 특성</b>: 평가의 목적, 평가 수행 주체, 자료수집 내용 등 정치사회적 맥락에 따라 평가 결과에 차이 발생 가능</li>
              </ul>
              <div class="sub">평가를 수행하는 3가지 이유</div>
              <ul class="star-list">
                <li><b>합리적 의사결정 근거</b>: 프로그램 계속·확대·축소 여부 결정의 객관적 근거</li>
                <li><b>지식기반 확충</b>: 평가결과 누적 → 사회복지실천 지식 산출</li>
                <li><b>책무성 입증</b>: 사회로부터 할당받은 자원을 효과적·효율적으로 사용했음을 증명</li>
              </ul>
              <div class="sub">역기능적 요소 (부정적 영향)</div>
              <ul class="pts red">
                <li>프로그램 관리자·담당자가 <b>과도한 효과성</b>을 기대함</li>
                <li>평가가 <b>전문직의 가치를 훼손</b>한다고 보는 인식</li>
                <li>프로그램 진행 방해 및 <b>클라이언트 보호</b> 측면에서 부정적 태도</li>
                <li>평가 결과가 <b>인력·예산 감축, 프로그램 종결</b>을 위한 자료로 활용될 것에 대한 두려움</li>
              </ul>
            `
          },
          {
            icon: '📏', title: '프로그램 평가 기준 7가지 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>기준</th><th>평가 내용</th></tr>
                <tr><td><b>① 노력성 (effort)</b></td><td>프로그램 <b>활동의 양</b> — 얼마나 열심히 했는가</td></tr>
                <tr><td><b>② 효과성 (effectiveness)</b></td><td>프로그램 <b>목표 달성 정도</b></td></tr>
                <tr><td><b>③ 효율성 (efficiency)</b></td><td><b>산출 대비 비용</b> 정도</td></tr>
                <tr><td><b>④ 영향 (impact)</b></td><td>사회문제나 클라이언트 욕구 변화에 미친 <b>영향</b></td></tr>
                <tr><td><b>⑤ 서비스의 질 (quality)</b></td><td>프로그램 <b>전문성, 클라이언트 만족도</b></td></tr>
                <tr><td><b>⑥ 과정 (process)</b></td><td>프로그램 <b>결과 경로</b></td></tr>
                <tr><td><b>⑦ 형평성 (equity)</b></td><td>프로그램 <b>배분의 공평성</b></td></tr>
              </table>
              <div class="sub">노력성(effort) — 주요 자료</div>
              <ul class="pts">
                <li>클라이언트 수, 나이, 성별, 소득수준, 가족구성 등</li>
                <li>표적인구의 서비스 활용 정도</li>
                <li>클라이언트의 서비스 경험 (접촉 수와 빈도, 중도탈락 수 등)</li>
                <li>서비스 담당자의 활동 (<b>케이스부담률</b>, 서비스 유형 등)</li>
                <li>지출과 자원 활용, 서비스 비용</li>
              </ul>
              <div class="sub">효과성 — 성과 정보 유형</div>
              <table class="comp-table">
                <tr><th>자료 유형</th><th>설명</th><th>예시</th></tr>
                <tr><td><b>직접 자료</b></td><td>클라이언트에 대한 의도된 성과를 직접 측정</td><td>생활수준 향상, 가족기능 증진</td></tr>
                <tr><td><b>간접 자료</b></td><td>간접 지표로 성과를 추정</td><td>'노인 여가 선용' 성과를 위한 '서비스 만족도'</td></tr>
              </table>
              <div class="sub">효율성 — 필요 자료</div>
              <ul class="pts">
                <li>프로그램 산출물 단위와 관련한 비용 (예: 한 아이의 입양 비용)</li>
                <li>목표 성취에 부과된 비용 (인력·재료·장비 등)</li>
                <li>다른 프로그램과 비교한 <b>상대적 비용 (기회비용)</b></li>
                <li>프로그램 비용과 편익의 <b>화폐 가치 환산</b></li>
              </ul>
            `
          },
          {
            icon: '⚖️', title: '형성평가 vs 총괄평가 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">형성평가 (Formative)</th><th class="th-green">총괄평가 (Summative)</th></tr>
                <tr><td><b>시기</b></td><td>프로그램 운영 <b>도중</b></td><td>프로그램 <b>종결 이후</b></td></tr>
                <tr><td><b>목적</b></td><td>문제점 발견 → 수정·보완</td><td>성과와 영향 파악</td></tr>
                <tr><td><b>용도</b></td><td>프로그램 발전</td><td>계속·채택 여부 결정</td></tr>
                <tr><td><b>이해당사자</b></td><td>프로그램 집행자와 직원</td><td>집행자, 잠재 소비자, 자금제공기관</td></tr>
                <tr><td><b>수행 주체</b></td><td>주로 <b>내부평가자</b></td><td>주로 <b>외부평가자</b></td></tr>
                <tr><td><b>자료수집 빈도</b></td><td>자주</td><td>드물게</td></tr>
                <tr><td><b>표본 수</b></td><td>때로는 적게</td><td>일반적으로 많이</td></tr>
              </table>
              <div class="sub">총괄평가의 세부 유형</div>
              <ul class="pts">
                <li><b>효과성 평가</b>: 의도했던 목표를 달성했는지에 주목 (프로그램 효과가 프로그램으로 인해 발생했는가?)</li>
                <li><b>효율성 평가</b>: 프로그램 성과와 비용을 함께 고려 (직접 비용은 얼마인가?)</li>
              </ul>
            `
          },
          {
            icon: '🔢', title: '양적평가 vs 질적평가 + 평가 과정 4단계 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">양적평가 vs 질적평가</div>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">양적평가</th><th class="th-green">질적평가</th></tr>
                <tr><td>자료 성격</td><td>계량화된 자료</td><td>수량화하지 않은 자료</td></tr>
                <tr><td>분석 방법</td><td><b>연역적</b> 분석</td><td><b>귀납적</b> 분석</td></tr>
                <tr><td>도구</td><td>척도·설문지·통계</td><td>관찰·면접</td></tr>
                <tr><td>특징</td><td>가설 검증, 모집단 특성 추정</td><td>심층 통찰, 객관적 관찰기록·세부묘사</td></tr>
              </table>
              <div class="sub">내부평가 vs 외부평가</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내부평가</th><th>외부평가</th></tr>
                <tr><td>수행 주체</td><td>프로그램 직접 수행자 (관리자·수행인력)</td><td>기관 밖 외부 전문가(컨설턴트)</td></tr>
                <tr><td>성격</td><td>자기반성적 평가</td><td>외부 시각의 객관적 평가</td></tr>
              </table>
              <div class="sub">프로그램 평가 과정 4단계</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">① 평가 기획<br>및 설계</span><span class="flow-arrow">▶</span>
                <span class="flow-item">② 자료수집<br>및 분석</span><span class="flow-arrow">▶</span>
                <span class="flow-item">③ 결과 판단<br>및 활용</span><span class="flow-arrow">▶</span>
                <span class="flow-item">④ 보고서<br>작성</span>
              </div>
              <ul class="pts">
                <li><b>1단계</b>: 평가 목적 확인·대상·범위 설정·방법과 도구 결정·절차와 일정 확정</li>
                <li><b>2단계</b>: 자료 출처 확인·지표 선정·체계적 수집·분석·결과 종합정리</li>
                <li><b>3단계</b>: 평가결과 추론·가치판단·보고서 작성·결과 활용</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '10강', name: '프로그램 평가의 이해(2) — 양적 평가',
        cards: [
          {
            icon: '📐', title: '양적 평가 기초 원리 + 실험설계 3요소 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>양적 평가</b>: 계량적 방법으로 자료를 수집하고, 실험조사 설계를 통해 <b>객관적인 자료를 연역적으로 분석</b>하는 평가방법</div>
              <div class="sub">양적 평가 vs 질적 평가</div>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">양적 평가</th><th class="th-green">질적 평가</th></tr>
                <tr><td>자료 수집</td><td>계량적(수치화)</td><td>관찰기록·세부묘사</td></tr>
                <tr><td>분석 방법</td><td>통계적 이론 기반</td><td>심도있는 통찰 활용</td></tr>
                <tr><td>접근 방식</td><td><b>연역적</b></td><td><b>귀납적</b></td></tr>
                <tr><td>특성</td><td>객관성·일반화</td><td>내면적·총체적 이해</td></tr>
              </table>
              <div class="sub">실험설계의 3가지 요소</div>
              <table class="comp-table">
                <tr><th>요소</th><th>내용</th></tr>
                <tr><td><b>(1) 통제</b></td><td>실험집단(개입 대상) + 통제집단(비교 집단) 구성<br><b>난선화(random)</b>: 무작위 선정으로 두 집단 배치<br><b>선택 편의(Selection Bias)</b>: 인위적 배치로 효과 입증 실패하는 경우</td></tr>
                <tr><td><b>(2) 비교</b></td><td>사전검사(프로그램 전, <b>기초선 baseline</b> 역할) vs 사후검사(프로그램 후)<br>사전검사 = 실험·통제집단의 <b>동질성 확인</b> 기능</td></tr>
                <tr><td><b>(3) 개입</b></td><td>실험집단의 긍정적 변화 원인 = <b>사회복지사가 수행하는 프로그램</b><br>클라이언트의 욕구 해결·문제 감소와 직접 연관이 있어야 함</td></tr>
              </table>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">실험집단<br>사전검사 → 개입 → 사후검사</span>
                <span class="flow-arrow">비교</span>
                <span class="flow-item">통제집단<br>사전검사 → (없음) → 사후검사</span>
              </div>
            `
          },
          {
            icon: '🔬', title: '양적 평가 4가지 유형 비교 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>유형</th><th>난선화</th><th>사전검사</th><th>통제집단</th><th>내적 타당도</th><th>현장 활용</th></tr>
                <tr><td><b>실험설계</b></td><td>✅ 무작위</td><td>✅</td><td>✅</td><td>높음</td><td>어려움</td></tr>
                <tr><td><b>준실험설계</b></td><td>❌ 임의/매칭</td><td>✅</td><td>✅</td><td>중간</td><td><b>많이 사용</b></td></tr>
                <tr><td><b>원시실험설계</b></td><td>❌</td><td>❌</td><td>△</td><td>심각하게 손상</td><td><b>가장 많이 사용</b></td></tr>
                <tr><td><b>단일사례설계</b></td><td>❌</td><td>(반복측정)</td><td>❌</td><td>낮음</td><td>소수 사례</td></tr>
              </table>
              <div class="sub">준실험설계 (Quasi-Experimental Design)</div>
              <ul class="pts">
                <li><b>비동일 통제집단 비교설계</b>라고도 함</li>
                <li>집단을 <b>무작위가 아닌 임의 혹은 매칭</b>으로 배치 → 사회복지사의 편의(bias) 가능</li>
                <li>무작위 배치가 윤리적·현실적으로 어려울 때 적용. 실제 사회복지 분야에서 <b>많이 사용</b></li>
              </ul>
              <div class="sub">원시실험설계 (Pre-Experimental Design)</div>
              <ul class="pts">
                <li>난선화 + 사전검사가 <b>결핍</b>된 유형 → 내적 타당도가 <b>심각하게 손상</b></li>
                <li>통제집단을 구하기 어렵거나, 사전검사 불가능 시 사용</li>
                <li>사회복지 현장에서 <b>가장 많이 사용</b>되는 방식</li>
              </ul>
            `
          },
          {
            icon: '📈', title: '단일사례설계 (Single Case Design) ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>단일사례설계</b>: 하나의 사례에 개입 후 변화 여부를 관찰·기록·평가하는 방식</div>
              <div class="sub">사용 상황</div>
              <ul class="pts">
                <li>통제사례(집단)를 만들기 현실적으로 어려울 때</li>
                <li>동일·유사한 클라이언트가 없을 때</li>
                <li>인원수가 소수라 통계적 검증 적용이 어려울 때</li>
              </ul>
              <div class="sub">원리</div>
              <ul class="pts">
                <li>개입 <b>전</b>: 반복 측정 → 기초선 구간 (<b>A 구간</b>)</li>
                <li>개입 <b>후</b>: 반복 측정 → 개입 구간 (<b>B 구간</b>)</li>
                <li>1회씩만 측정하면 신뢰 어려움 → <b>여러 번 측정</b>으로 안정적 평균값 도출</li>
              </ul>
              <div class="sub">설계 유형</div>
              <table class="comp-table">
                <tr><th>유형</th><th>설명</th><th>주요 사용처</th></tr>
                <tr><td><b>AB설계</b> ★</td><td>기초선(A) → 개입(B)</td><td><b>사회복지 현장에서 주로 활용</b></td></tr>
                <tr><td>ABA설계</td><td>기초선 → 개입 → 기초선 재측정</td><td>연구논문</td></tr>
                <tr><td>ABAB설계</td><td>A → B → A → B 반복</td><td>연구논문</td></tr>
                <tr><td>BAB설계</td><td>개입 → 기초선 → 개입</td><td>연구논문</td></tr>
              </table>
              <div class="hbox hbox-yellow">실제 사회복지 현장에서는 <b>AB설계</b>를 주로 활용</div>
              <div class="sub">AB설계 측정 도식</div>
              <div class="hbox hbox-blue" style="font-family:monospace; font-size:0.85em;">
                O₁ O₂ O₃ O₄ O₅ &nbsp;<b>X</b>&nbsp; O₆ O₇ O₈ O₉ O₁₀<br>
                [── 기초선(A) ──] &nbsp;&nbsp;&nbsp;[── 개입(B) ──]<br>
                <span style="font-size:0.8em;">O = 측정 &nbsp;|&nbsp; X = 프로그램(개입)</span>
              </div>
              <div class="sub">AB설계 적용 예시 — 발달장애아동 일상생활훈련</div>
              <table class="comp-table">
                <tr><th>구분</th><th>기초선(A)</th><th>개입(B)</th></tr>
                <tr><td>측정시점</td><td>1·2·3·4·5</td><td>6·7·8·9·10·11·12·13·14</td></tr>
                <tr><td>상의 입는 시간(분)</td><td>26·24·29·30·31</td><td>28·24·19·17·15·16·13·12·10</td></tr>
              </table>
              <div class="hbox hbox-yellow">💡 기초선 단계에서 상의 입는 시간 반복 측정 → 프로그램 개입 후 시간이 점차 <b>감소</b> → 효과 입증</div>
            `
          },
          {
            icon: '😊', title: '만족도 조사 — 방법·형식·7가지 내용 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>만족도 조사</b>: 클라이언트에게 프로그램에 대해 어떻게 생각하는지, 어느 정도 만족하였는지 묻는 것<br>→ 가장 <b>쉽게 시행</b>할 수 있고, 가장 <b>자주 사용</b>되는 프로그램 평가 방법</div>
              <div class="sub">만족도 조사 방법</div>
              <div class="badge-row">
                <span class="badge badge-blue">전화 조사</span>
                <span class="badge badge-green">우편 조사</span>
                <span class="badge badge-yellow">이메일 조사</span>
                <span class="badge badge-purple">현장 직접 조사</span>
                <span class="badge badge-gray">온라인 설문</span>
              </div>
              <div class="sub">만족도 조사의 형식</div>
              <table class="comp-table">
                <tr><th>유형</th><th>특징</th></tr>
                <tr><td><b>객관식 질문</b></td><td>5점 척도 활용 (①매우 만족 ~ ⑤매우 불만족)</td></tr>
                <tr><td><b>주관식 질문</b></td><td>좋았던 점·부족한 점·이용경험 등 개방형 질문</td></tr>
              </table>
              <div class="sub">만족도 조사 내용 7가지 (Soliman &amp; Poulin, 1997)</div>
              <ul class="star-list">
                <li>① 프로그램의 <b>적절성</b> (appropriateness)</li>
                <li>② 프로그램의 <b>유용성</b> (availability)</li>
                <li>③ 프로그램의 <b>명확성</b> (clarity)</li>
                <li>④ 프로그램 <b>제공의 시기</b> (timing)</li>
                <li>⑤ 프로그램의 <b>질적 수준</b> (dignified treatment)</li>
                <li>⑥ 프로그램의 <b>효과</b> (impact)</li>
                <li>⑦ 사회복지사의 <b>유능성</b> (skillfulness)</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '11강', name: '프로그램 평가의 이해(3) — 질적 평가',
        cards: [
          {
            icon: '💬', title: '질적 평가 기초 원리 + 수행 4가지 경우 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>질적 평가</b>: 질적 연구방법을 적용하여 <b>프로그램이나 서비스의 과정 및 성과</b>를 평가하는 것</div>
              <div class="sub">핵심 특징 3가지</div>
              <table class="comp-table">
                <tr><th>특징</th><th>내용</th></tr>
                <tr><td>① 목적</td><td>사물·현상의 양을 숫자로 단순화하지 않고, <b>속성·가치·유용성을 파악</b></td></tr>
                <tr><td>② 방법</td><td>연역법보다 <b>귀납법</b> 활용</td></tr>
                <tr><td>③ 관점</td><td>특정 현상을 <b>있는 그대로 이해</b>하고 의미를 해석하며 본질 탐구</td></tr>
              </table>
              <div class="hbox hbox-red">❌ "사물이나 현상의 양을 숫자로 단순화한다" → 질적 평가의 특징이 <b>아님</b></div>
              <div class="sub">질적 평가를 수행하는 4가지 경우</div>
              <ul class="pts">
                <li>① 양적 평가 결과를 <b>적절히 얻기 어려운</b> 경우 (예: 사회적 바람직성 편향 발생)</li>
                <li>② 평가 결과를 <b>수치화하기 어려운</b> 경우 (예: 발달장애인·영유아 대상)</li>
                <li>③ 양적 평가의 의미를 <b>더 풍부하게 이해</b>하기 위해 (양적 평가와 병행)</li>
                <li>④ <b>프로그램 과정을 평가</b>하기 위해 (당초 계획대로 추진되었는지 확인)</li>
              </ul>
              <div class="hbox hbox-red">❌ "프로그램 비용을 정확히 측정하기 위해" → 질적 평가 수행 이유가 <b>아님</b></div>
            `
          },
          {
            icon: '🎙️', title: '심층면접 ★★ — 형태·유의사항·Patton 3유형',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>심층면접</b>: 질적 연구에서 <b>가장 일반화된 자료수집방법</b>. 특정 주제에 초점을 두고 면접자와 피면접자가 주의 깊게 나누는 대화 형식</div>
              <div class="sub">심층면접 형태</div>
              <table class="comp-table">
                <tr><th>형태</th><th>내용</th></tr>
                <tr><td>개입 전·후 회기 면접</td><td>1~2시간 정도 면접 진행</td></tr>
                <tr><td>수시 평가 면접</td><td>개입 초기/중간/매 회기마다 10~20분 진행</td></tr>
                <tr><td><b>FGI (초점집단인터뷰)</b></td><td>소집단 형식 <b>(5~15명)</b>, 2시간 정도 집단 면접</td></tr>
              </table>
              <div class="hbox hbox-red">❌ FGI는 대규모 단체집단이 아니라 <b>소집단 형식(5~15명)</b></div>
              <div class="sub">면접 시 유의사항</div>
              <ul class="pts">
                <li>반드시 <b>녹음이나 녹화</b> 필요 (연구참여자 <b>동의</b> 필수)</li>
                <li>가능한 한 빨리 <b>녹취록</b> 작성</li>
              </ul>
              <div class="sub">Patton(1990) — 3가지 개방적 면접 유형 (구조화 정도)</div>
              <table class="comp-table">
                <tr><th>유형</th><th>구조화</th><th>특징</th></tr>
                <tr><td><b>표준화된 개방적 면접</b></td><td>가장 높음</td><td>사전 계획된 질문으로 일관성 확보. 시간·자원 부족 시 필요</td></tr>
                <tr><td><b>면접지침접근법</b></td><td>중간</td><td>표준화보다 덜 구조화, 비공식보다 더 구조화. 어느 정도 순서에 따라 진행</td></tr>
                <tr><td><b>비공식대화면접</b></td><td>가장 낮음 (가장 개방적)</td><td>계획되지 않고 자연스럽게 일어나는 언어적 상호작용. 일상적 대화와 구별해야 함</td></tr>
              </table>
              <div class="hbox hbox-red">❌ 면접지침접근법은 표준화된 개방적 면접보다 <b>더 구조화</b>되어 있다 → 오답 (덜 구조화)</div>
            `
          },
          {
            icon: '👁️', title: '관찰 7단계 + 기록 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">관찰 두 가지 유형</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>참여관찰</b></td><td>관찰자가 참여자들과 <b>상호작용</b>하면서 참여자 입장에서 프로그램 경험</td></tr>
                <tr><td><b>비참여관찰</b></td><td>관찰자가 참여자들과 <b>전혀 상호작용하지 않으면서</b> 관찰의 영향력 최소화</td></tr>
              </table>
              <div class="sub">관찰 진행 절차 7단계</div>
              <ul class="pts">
                <li>① <b>관찰할 장소(site) 선택 + 접근 허가 취득</b> ← 가장 먼저</li>
                <li>② 누구를, 언제, 얼마나 오랫동안, <b>무엇을 관찰할지 확인</b> (문지기/주요 정보제공자 활용)</li>
                <li>③ 초기에 <b>관찰자로서의 역할 결정</b> (완전한 참여자 ~ 완전한 관찰자)</li>
                <li>④ 현장 노트 기록 방법으로 <b>관찰지침서 작성</b> (기술 노트 + 반영 노트 포함)</li>
                <li>⑤ 정보제공자, 물리적 세팅, 특별 사건, 자신의 반응 <b>묘사 기록</b></li>
                <li>⑥ 관찰 중 수동적·우호적 자세 유지, 초기 세션은 <b>제한적 관찰</b></li>
                <li>⑦ 관찰 이후 참여자에게 사의 표시 후 <b>천천히 철수</b></li>
              </ul>
              <div class="sub">기록물 예시</div>
              <ul class="pts green">
                <li>프로그램 진행일지, 상담일지, 소감문, 활동지(가계도·생태도·자서전·인생 곡선·포토보이스)</li>
                <li>일지나 면접지의 빈 공간에 기록한 메모, 관찰일지</li>
              </ul>
              <div class="hbox hbox-red">❌ <b>설문지</b>는 기록물에 해당하지 않음 → 양적 평가 자료수집 방법</div>
            `
          },
          {
            icon: '🔺', title: '질적 평가 분석 3단계 + 다원화(삼각 측정) ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">질적 평가 분석 과정 3단계</div>
              <table class="comp-table">
                <tr><th>단계</th><th>과정</th><th>내용</th></tr>
                <tr><td><b>1단계</b></td><td>질적 자료 선별</td><td>수집된 자료 중 유용한 자료 선별 + <b>유사한 내용끼리 범주화</b></td></tr>
                <tr><td><b>2단계</b></td><td>의미 해석</td><td>어떤 변화가 <b>왜, 어떻게, 얼마나</b> 발생했는지 의미 찾기</td></tr>
                <tr><td><b>3단계</b></td><td>주제 제시</td><td>해석된 내용을 기초로 <b>프로그램 목표와 관련된 단어·문장</b>으로 의미 제시</td></tr>
              </table>
              <div class="hbox hbox-yellow">분석 과정은 한 번에 완성되지 않음 → <b>반복적·순환적 작업</b>을 통해 수정 완성</div>
              <div class="sub">다원화(삼각 측정, Triangulation) — 객관성 확보 방법</div>
              <table class="comp-table">
                <tr><th>유형</th><th>내용</th></tr>
                <tr><td><b>자료의 다원화</b></td><td>다양한 출처의 자료를 활용</td></tr>
                <tr><td><b>평가자의 다원화</b></td><td>여러 명의 평가자가 참여</td></tr>
                <tr><td><b>방법론적 다원화</b></td><td>다양한 평가 방법을 활용</td></tr>
              </table>
              <div class="hbox hbox-red">❌ "다양한 지역에서 동일한 프로그램을 평가" → 다원화 방법이 <b>아님</b></div>
              <div class="sub">질적 평가 유형별 수집 자료 요약</div>
              <table class="comp-table">
                <tr><th>수집방법</th><th>주요 자료</th></tr>
                <tr><td><b>심층면접</b></td><td>비구조화/반구조화 개방형 면접 기록, 녹음 필사, FGI</td></tr>
                <tr><td><b>관찰</b></td><td>참여관찰·비참여관찰을 통한 현장노트(field note)</td></tr>
                <tr><td><b>문서 및 기존 자료</b></td><td>일지·일기·사적 서류·공문서·자서전·사진/비디오·전자우편 등</td></tr>
              </table>
            `
          }
        ]
      },
      {
        num: '12강', name: '프로그램 실행 및 평가 실제',
        cards: [
          {
            icon: '📋', title: '결과보고서의 의미 + 작성 원칙 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">결과보고서 개념</div>
              <ul class="pts">
                <li><b>결과보고서</b>: 사업이 <b>종료된 시점</b>에서 내·외부 이해관계자들에게 사업 수행 <b>과정과 결과</b>에 대해 보고하는 것</li>
                <li><b>결과(평가)보고서</b>: 평가를 시행한 이후, 결과를 제시하고 <b>실천적·정책적 제언</b>을 제시하는 것</li>
              </ul>
              <div class="hbox hbox-red">❌ 프로그램 진행 과정 중 발생한 문제를 나열하는 것 → 결과보고서가 <b>아님</b></div>
              <div class="sub">결과보고서 작성 원칙</div>
              <table class="comp-table">
                <tr><th>원칙</th><th>내용</th></tr>
                <tr><td><b>평가 초점 ★</b></td><td>결과보고서는 <b>'평가'</b>에 초점. 사업의 목적을 달성하였는지 <b>객관적</b>으로 확인</td></tr>
                <tr><td><b>가독성</b></td><td>과장 없이 정확하고 가독성 있게 작성</td></tr>
                <tr><td><b>자료 수집</b></td><td>사업 수행 과정에서 발생하는 <b>모든 자료</b> 수집</td></tr>
              </table>
              <div class="hbox hbox-yellow">가장 중요한 점: <b>사업 목적 달성 여부를 객관적으로 확인</b> ('평가'에 초점)<br>❌ 단순 과정 설명 / 재무 상황 분석 / 향후 계획 제시 → 해당 안 됨</div>
            `
          },
          {
            icon: '📁', title: '수집 자료 종류 + 집행 금액·기관 현황 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">수집해야 할 자료 종류</div>
              <table class="comp-table">
                <tr><th>구분</th><th>자료</th></tr>
                <tr><td><b>결과 평가 자료</b></td><td>홍보 관련 자료, 대상자 선정 서류, 행사 사진, 회의록, 위원 명단, 대상자별 기록지 등</td></tr>
                <tr><td><b>회계 평가 자료</b></td><td>현금출납부, 통장 사본, 회계 장부, 결의서, 급여대장, 종합증빙서류 등</td></tr>
              </table>
              <div class="sub">집행 금액 작성 방법</div>
              <ul class="star-list">
                <li>결과보고서 작성 기준일까지 <b>자부담 비용을 제외</b>하고 집행한 총금액</li>
                <li><b>이자 수입 집행분 포함</b>하여 작성 ★</li>
              </ul>
              <div class="hbox hbox-red">❌ "이자 수입 집행분 <b>제외</b>하고 작성한다" → <b>오답</b></div>
              <div class="sub">신청기관 현황 작성 요령</div>
              <ul class="pts">
                <li>기관의 특성과 실적을 일목요연하게 작성</li>
                <li>직원 현황에는 <b>상근자 수</b> 반드시 기록</li>
                <li>동일한 내용의 프로그램이라도 효과성이 좋아 확산·보급이 필요한 경우 <b>3년 이상 지속 수행 가능</b> ★</li>
              </ul>
              <div class="hbox hbox-red">❌ "3년 이상 수행하지 않는 것을 원칙으로 한다" → <b>오답</b></div>
            `
          },
          {
            icon: '✍️', title: '사업명 작성 + 필요성 3파트 (복습·심화) ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">사업명 필수 3요소 + 작성 원칙</div>
              <div class="badge-row">
                <span class="badge badge-blue">① 대상</span>
                <span class="badge badge-green">② 목적</span>
                <span class="badge badge-yellow">③ 방법</span>
              </div>
              <ul class="pts">
                <li>제목만 보고도 사업 내용의 전개방향을 감잡을 수 있어야 함</li>
                <li>화려한 슬로건 ❌ → <b>정확한 슬로건</b> ✅</li>
                <li>부제는 핵심 내용을 함축적으로 나타내는 줄임말·상징 사용 가능</li>
              </ul>
              <div class="sub">사업명 적절·부적절 사례</div>
              <table class="comp-table">
                <tr><th>판정</th><th>사례</th><th>이유</th></tr>
                <tr><td>❌ 부적절</td><td>"내 일을 잡(job)아라! 너의 손안에 펼쳐질 세계가 있다."</td><td>대상·목적·방법이 불명확</td></tr>
                <tr><td>✅ 적절</td><td>성인 발달장애인의 자립생활을 지원하기 위한 식생활 개선 프로그램</td><td>3요소 명확히 포함</td></tr>
                <tr><td>✅ 적절</td><td>저소득층 방임아동의 보호·학습 지원을 위한 야간보호사업 "꿈나무" 교실</td><td>3요소 + 부제 활용</td></tr>
              </table>
              <div class="sub">필요성 작성 3파트</div>
              <table class="comp-table">
                <tr><th>파트</th><th>내용</th></tr>
                <tr><td><b>(1) 사업 계획 배경</b></td><td>왜 이 사업을 기획했는가 설득 / 참여자 집단 특성·지역사회 문제·새로운 관점 제시</td></tr>
                <tr><td><b>(2) 기존 유사사업과의 차별성</b></td><td>기존 성공·실패 요인 분석 / 새로운 아이디어·접근방식의 필요성</td></tr>
                <tr><td><b>(3) 신청기관의 강점</b></td><td>기관의 기획·수행 경험 / 동원 가능한 인적·물적 자원 및 활용계획</td></tr>
              </table>
              <div class="hbox hbox-red">❌ '사업을 성공적으로 펀딩받기 위해' → 필요성 작성 이유가 아님<br>❌ '기획자의 경력사항' → 필요성 작성에 포함하지 않음</div>
              <div class="sub">필요성 작성의 이유 3가지 ★</div>
              <ul class="star-list">
                <li>사업이 어떻게 시작하게 되었는지 <b>근거를 설명</b>하기 위해</li>
                <li>무엇이 가장 심각하고 시급한지 <b>우선순위를 정하기</b> 위해</li>
                <li>객관적 근거와 사례를 통해 <b>사업의 필요성을 강조</b>하기 위해</li>
              </ul>
              <div class="hbox hbox-red">❌ '사업을 성공적으로 <b>펀딩받기 위해</b>' → 필요성 작성 이유에 <b>해당하지 않음</b> (기출 오답 선지)</div>
            `
          },
          {
            icon: '📊', title: '기출 핵심 O/X 정리',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">기출 핵심 O/X 정리</div>
              <table class="comp-table">
                <tr><th>내용</th><th>정오</th></tr>
                <tr><td>결과보고서는 <b>'평가'</b>에 초점을 두어야 한다</td><td>✅ O</td></tr>
                <tr><td>결과보고서는 <b>'결과'</b>에 초점을 두어야 한다</td><td>❌ X</td></tr>
                <tr><td>집행금액: 이자 수입 집행분 <b>포함</b>하여 작성</td><td>✅ O</td></tr>
                <tr><td>집행금액: 이자 수입 집행분 <b>제외</b>하고 작성</td><td>❌ X</td></tr>
                <tr><td>동일 프로그램 효과성 좋으면 <b>3년 이상 수행 가능</b></td><td>✅ O</td></tr>
                <tr><td>사업명 요소: 대상 + 목적 + 방법 3가지 반드시 포함</td><td>✅ O</td></tr>
                <tr><td>화려한 슬로건보다 <b>정확한</b> 슬로건</td><td>✅ O</td></tr>
              </table>
            `
          }
        ]
      },
      {
        num: '13강', name: '현장 인터뷰(1) — 잔여적 프로그램',
        cards: [
          {
            icon: '⚖️', title: '잔여주의 vs 제도주의 비교 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue"><b>사회복지 프로그램을 바라보는 두 가지 관점</b>: 잔여주의(Residual) vs 제도주의(Institutional)</div>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">잔여주의</th><th class="th-green">제도주의</th></tr>
                <tr><td><b>문제의 원인</b></td><td>개인, 가족</td><td>환경, 구조</td></tr>
                <tr><td><b>시장</b></td><td>부분적 결함이 있을 수 있지만 <b>진보의 핵심 동력</b></td><td><b>교정되어야 할 제도</b> 또는 불평등의 온상</td></tr>
                <tr><td><b>기본가치</b></td><td>경쟁, 자조, 자립, 근면</td><td>사회적 연대, 평등</td></tr>
                <tr><td><b>평등</b></td><td><b>기회의 평등</b></td><td><b>조건의 평등, 결과의 평등</b></td></tr>
                <tr><td><b>자유</b></td><td>소극적인 자유</td><td>적극적인 자유</td></tr>
                <tr><td><b>권리</b></td><td>자유권과 정치권</td><td>자유권, 정치권, <b>사회권</b></td></tr>
                <tr><td><b>사회복지</b></td><td>시혜, 시장에 대한 보충성</td><td><b>권리</b></td></tr>
                <tr><td><b>재원 원칙</b></td><td>능력에 따라 내고 <b>낸 만큼 씀</b><br>시장임금, 간접세, 소득보존</td><td>능력에 따라 내고 <b>필요에 따라 씀</b><br>사회적 임금, 직접세, 소득이전</td></tr>
                <tr><td><b>스티그마</b></td><td><b>있음</b></td><td>없음</td></tr>
              </table>
              <div class="hbox hbox-yellow">💡 핵심 암기: 잔여주의 = <b>기회의 평등 + 스티그마 있음</b> / 제도주의 = <b>결과의 평등 + 사회권 + 스티그마 없음</b></div>
            `
          },
          {
            icon: '👩', title: '현장 사례: 미혼모 홀로서기 — 기획 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue">기관: <b>(사)한국미혼모지원네트워크</b><br>사업명: <b>미혼모홀로서기지원사업</b> "따뜻한홀로서기, 나는엄마니까요"<br>관점: <b>잔여주의적 관점</b> 적용</div>
              <div class="sub">사업 개요</div>
              <table class="comp-table">
                <tr><th>항목</th><th>내용</th></tr>
                <tr><td>사업기간</td><td>2016.7.5 ~ 2017.7.4</td></tr>
                <tr><td>서비스 대상</td><td>취업 의지가 높은 <b>양육미혼모</b></td></tr>
                <tr><td>실인원수</td><td><b>25명</b></td></tr>
                <tr><td>서비스 단가</td><td>2,160,000원 (총사업비 54,000,000 ÷ 25세대)</td></tr>
                <tr><td>서비스 지역</td><td>전국</td></tr>
              </table>
              <div class="sub">사업목적</div>
              <ul class="pts">
                <li>구직등록부터 취업 후 정착까지 <b>맞춤형 취업상담 및 코칭</b>을 통해 취업의지가 높은 양육미혼모들이 <b>일·가정 양립</b>을 이루게 함</li>
              </ul>
              <div class="sub">성과목표 4가지</div>
              <ul class="pts">
                <li>① 참여한 미혼모들이 <b>취업활동계획서</b>를 작성하고 실천</li>
                <li>② 취업활동 코칭을 통해 <b>취업정보 제공 및 교육 지원</b></li>
                <li>③ 취업교육 및 취업초기 <b>아이돌봄서비스 비용지원</b>으로 직장 정착 성공</li>
                <li>④ 미혼모홀로서기 지원사업 <b>평가 및 개선방안</b> 도출</li>
              </ul>
              <div class="sub">세부 프로그램</div>
              <table class="comp-table">
                <tr><th>프로그램명</th><th>주요 내용</th></tr>
                <tr><td><b>취업활동계획<br>작성하기</b></td><td>취업 관련 초기 상담 / 취업활동계획서 작성</td></tr>
                <tr><td><b>취업활동코칭</b></td><td>구직등록부터 면접까지 전 과정 긍정적 피드백과 코칭<br>전문기관 직업상담·교육·취업알선 독려<br>필요한 취업교육훈련비 지원</td></tr>
                <tr><td><b>아이돌봄<br>서비스지원</b></td><td>보육공백 대처 상담과 코칭<br>취업교육·면접 시 아이돌봄서비스 비용 지원<br>취업 후 <b>1~3개월</b> 아이돌봄서비스 비용 지원</td></tr>
                <tr><td><b>연구사업<br>성과평가</b>(외부위탁)</td><td>사업평가 실시 / 단계별 설문조사 및 면담<br>만족도·한계·향후 욕구·성과 자료 수집·분석</td></tr>
              </table>
              <div class="sub">대상자 선정기준 (표적대상: 취업의지 높은 재가양육미혼모 25명)</div>
              <ul class="pts">
                <li>① 취업의지가 높은 양육미혼모 심사 후 선정</li>
                <li>② <b>3~4개월 이내</b>에 취업할 사람 우선</li>
                <li>③ 지원 효과가 높은 사람 우선 (기술·전문성 확보자, 경력단절 기간 짧은 사람, 젊은 사람)</li>
              </ul>
              <div class="hbox hbox-yellow">✅ [기출] "한국미혼모지원네트워크는 경제적 어려움을 겪는 미혼모의 자립을 돕고 기회의 평등을 실현하기 위해 &lt;미혼모 홀로서기&gt; 사업을 수행하였다." → <b>O</b><br>💡 '기회의 평등' = 잔여주의적 가치 (조건·결과의 평등은 제도주의 관점)</div>
            `
          },
          {
            icon: '📋', title: '현장 사례: 미혼모 홀로서기 — 평가 ★',
            html: `
              <div class="hbox hbox-blue"><b>2018년 미혼모 홀로서기지원사업 평가</b> (2018.12 발간)<br>2017년 2차 사업 성과 평가</div>
              <div class="sub">연구방법 (3가지 자료 활용)</div>
              <ul class="pts">
                <li>① <b>2017년 사업 참여미혼모 자료 분석</b>: 사회경제적 배경, 취업요구 분석</li>
                <li>② <b>2016년 사업 참여미혼모 인터뷰</b>: 취업 관련 현황 및 사업 영향 파악</li>
                <li>③ <b>2017년 사업 참여미혼모 인터뷰</b>: 취업교육 경험, 사업 과정 분석</li>
              </ul>
              <div class="sub">사업의 배경 — 대상자 욕구와 문제점</div>
              <ul class="pts">
                <li>양육미혼모의 가장 큰 걱정: <b>경제적 어려움</b></li>
                <li>미혼모 가구: 2000년 117,764가구 → 2010년 166,609가구로 꾸준히 증가</li>
                <li><b>재가 양육미혼모</b>: 취업 챙겨주는 곳 없음, 아이돌봄 도움도 없음 → 취업은커녕 직업훈련도 어려움</li>
                <li>임신 5~6개월부터 경력 단절 → 초기 양육 1~2년간 <b>기초생활수급대상자</b>로 생활하는 경우 많음</li>
                <li>사회적 편견 + 경제적 어려움 = <b>악순환의 고리</b></li>
              </ul>
              <div class="sub">사업과 관련된 지역 복지자원</div>
              <table class="comp-table">
                <tr><th>기관</th><th>주요 기능</th></tr>
                <tr><td>여성인력개발센터</td><td>직업의식 교육, 직업교육훈련, 취업 알선 (전국 53개)</td></tr>
                <tr><td>고용지원센터</td><td>취업지원서비스, 실업급여, 직업훈련 (워크넷·알바워크넷)</td></tr>
                <tr><td>건강가정지원센터</td><td>아이돌보미 사업</td></tr>
                <tr><td>서울시직장맘센터</td><td>일·가정 양립 지원사업, 찾아가는 교육</td></tr>
                <tr><td>일가정양립지원센터</td><td>직업교육훈련프로그램 알선 및 교육비 지원, 보육돌봄서비스</td></tr>
              </table>
              <div class="sub">예산 구성 (신청금액 54,000,000원)</div>
              <ul class="pts">
                <li>인건비: 4,500,000원 (8.3%)</li>
                <li>사업비: 49,260,000원 (91.3%) — 취업교육·아이돌봄지원비, 연구사업비, 홍보비</li>
                <li>관리운영비: 240,000원 (0.4%)</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '14강', name: '현장 인터뷰(2) — 월드비전 꿈꾸는아이들',
        cards: [
          {
            icon: '🌐', title: '월드비전 소개 + 꿈꾸는아이들 사업 배경 ★',
            html: `
              <div class="sub">월드비전이란?</div>
              <div class="hbox hbox-blue">
                전 세계 <b>100여개국</b>에서 가장 취약한 아동·가정·지역사회가 빈곤과 불평등에서 벗어나도록 사랑을 실천하는 <b>세계 최대 국제구호개발옹호 NGO</b><br>
                ※ 1950년 한국전쟁의 폐허 속에서 탄생 / 직원 37,000명 / 후원자 610,000명
              </div>
              <div class="sub">왜 '꿈'인가? — 꿈의 4가지 의미</div>
              <ul class="pts green">
                <li>① 모든 아동이 가지는 기본적인 권리 — <b>'꿈을 가질 권리'</b></li>
                <li>② 어떠한 삶을 살 것인가에 대한 <b>'삶의 방향'</b>을 결정짓는 중요한 열쇠</li>
                <li>③ 아동의 건강한 성장을 돕는 큰 동력, <b>신체·정서적 발달</b>과 긴밀히 연결</li>
                <li>④ 아동이 처한 환경(빈곤, 부정적 경험 등)을 <b>극복할 수 있는 원동력</b></li>
              </ul>
              <div class="sub">가난으로 인한 꿈의 악순환 (2017 한국미래세대꿈실태조사)</div>
              <div class="hbox hbox-red">
                꿈없음 → <b>동기/의욕 없음</b>(행복점수 2.35점) → <b>꿈/현실 포기</b>(현실적 포기 45.1%) → <b>무기력</b>(빈곤 탈출율 22.6%)<br>
                💡 무기력의 시작점 "꿈 없음"을 바꿔준다면?
              </div>
              <div class="sub">빈곤아동의 현실</div>
              <ul class="pts">
                <li>미래에 대한 부정적 인식이 높고 <b>진로성숙도가 낮음</b></li>
                <li>처지에 맞춰지는 꿈 — 돈이 많이 드는 꿈은 도전 전에 포기</li>
                <li>혼자 꾸는 꿈 — 어른의 도움을 받아본 적이 없거나 기대하기 어려운 상황</li>
                <li>힘겹게 밀어줌 — 관심·지지만으로는 한계</li>
              </ul>
            `
          },
          {
            icon: '🦋', title: '꿈꾸는아이들 사업 개요 + 3대 성과목표 ★',
            html: `
              <div class="sub">꿈꾸는아이들 사업이란?</div>
              <div class="hbox hbox-blue">
                취약계층 아동청소년이 <b>자기를 탐색</b>하고 꿈을 이루기 위해 <b>주도적으로 실천</b>하며,<br>
                다양한 경험의 기회, 경제적 도움과 지지를 통해<br>
                <b>꿈꾸고 도전하고 나누는 사람</b>으로 성장할 수 있도록 지원하는 사업
              </div>
              <div class="sub">인재상 (3가지)</div>
              <table class="comp-table">
                <tr><th>인재상</th><th>특징</th></tr>
                <tr><td><b>꿈꾸는 아동</b></td><td>자기를 알아가는 / 목표와 비전을 가진 / 가치관이 확립되어 가는 아동</td></tr>
                <tr><td><b>도전하는 아동</b></td><td>끊임없이 자신을 개발·발휘하는 / 과정을 소중히 여기는 / 실패를 두려워하지 않는 아동</td></tr>
                <tr><td><b>나누는 아동</b></td><td>배려하고 존중하는 / 나눔의 가치를 알고 실천하는 / 선한 영향력을 미치는 아동</td></tr>
              </table>
              <div class="sub">3대 성과목표</div>
              <table class="comp-table">
                <tr><th>성과목표</th><th>핵심</th><th>세부 내용</th></tr>
                <tr><td><b>성과목표 1</b><br>"지지체계"</td><td>공식·비공식·보호자 지지체계 강화</td><td>공식 지지체계 강화 / 비공식 지지체계 강화 / 보호자 지지체계 강화</td></tr>
                <tr><td><b>성과목표 2</b><br>"인성"</td><td>자기이해·목표관리·대인관계·정서관리 역량강화</td><td>자기이해 증진 / 목표 및 계획 관리 / 대인관계 역량 / 신념체계 변화</td></tr>
                <tr><td><b>성과목표 3</b><br>"진로"</td><td>일과 직업세계 이해, 진로탐색·관리 역량강화</td><td>일과 직업세계 이해 / 진로탐색 역량 / 준비역량 강화</td></tr>
              </table>
            `
          },
          {
            icon: '🎯', title: '꿈디자이너 프로그램 — 대상·내용·연간 일정 ★',
            html: `
              <div class="sub">꿈디자이너 개요</div>
              <table class="comp-table">
                <tr><th>항목</th><th>내용</th></tr>
                <tr><td><b>대상/기간</b></td><td>초등 5학년 ~ 고등 3학년 / <b>8년</b></td></tr>
                <tr><td><b>주요 내용</b></td><td>개별코칭 / 꿈지원금(11만원/월) / 단계적 진로탐색 활동(교육·체험) / 보호자 지원 활동</td></tr>
                <tr><td><b>실인원수</b></td><td>기관당 10명 (2023년 기준 전국 6,367명)</td></tr>
              </table>
              <div class="sub">참여 대상자 기준</div>
              <ul class="pts">
                <li><b>경제적 기준:</b> 기초생활보장수급자 / 기준중위소득 60% 이하 / 차상위 계층 / 저소득 가구</li>
                <li><b>선발 우선순위:</b> 동일·유사 서비스 미이용 아동 / 다문화가정·조손가정 아동 / <b>MVC아동(Most Vulnerable Children)</b></li>
                <li><b>선발 조건:</b> 인테이크 후 면접을 통해 선발. 참여 의지 약해도 반드시 필요한 경우 <b>30% 이내</b>에서 선발 가능</li>
              </ul>
              <div class="sub">학교급별 프로그램 구성</div>
              <table class="comp-table">
                <tr><th>초등</th><th>중등</th><th>고등</th></tr>
                <tr><td>자아탐색 교육<br>특별활동<br>비전원정대<br>보호자활동</td><td>자아탐색 교육<br>자기성장계획서(IDP)<br>특별활동<br>비전원정대·국토대장정<br>보호자활동</td><td>자아탐색 교육<br>자기성장계획서(IDP)<br><b>개별코칭</b><br>특별활동<br>비전원정대<br>보호자활동</td></tr>
              </table>
              <div class="sub">연간 주요 활동 흐름</div>
              <div class="hbox hbox-blue">
                면접(1월) → 자아탐색 프로그램(2~4월) → <b>IDP 작성</b> → 국토대장정(6~7월) → 비전원정대·보호자활동(8~9월) → <b>IDP 중간점검</b> → 꿈꾸는아카데미/멘토데이(10~11월) → <b>IDP 평가</b>(12월) → 연 1회 가정방문
              </div>
            `
          },
          {
            icon: '📊', title: '성과체계 및 평가 — 꿈실태조사 3종 ★',
            html: `
              <div class="sub">성과 측정 도구 3종</div>
              <table class="comp-table">
                <tr><th>구분</th><th>주기</th><th>내용</th></tr>
                <tr><td><b>꿈실태조사</b></td><td>3년 주기</td><td>사회적 이슈·일반아동 비교군 등 꿈 연구를 위한 설문 (2017·2019·2022 실시)</td></tr>
                <tr><td><b>꿈디자이너 기초선조사</b></td><td>사업실행 전 / 고3 종결 후</td><td>꿈디자이너 성과목표상 3년 주기로 진행하는 설문</td></tr>
                <tr><td><b>꿈디자이너 축약 설문조사</b></td><td>연 1회</td><td>아동 및 사업성과 평가를 위해 1년 주기로 활용 가능한 설문</td></tr>
              </table>
              <div class="sub">효과측정 결과 (2017 한국미래세대꿈실태조사)</div>
              <div class="hbox hbox-green">
                <b>꿈지원사업 참여아동(407명) vs 일반빈곤아동(379명) 비교</b><br>
                좋은 항목은 증가↑ + 나쁜 항목은 감소↓<br>
                5가지 긍정적 항목 ↑: <b>자아존중 · 진로성숙 · 진로준비 · 행복지수 · 회복탄력성</b> + <b>문제행동↓</b>
              </div>
              <div class="sub">꿈실태조사 1·2·3차 공통 결과</div>
              <ul class="pts">
                <li>꿈이 있는 아동이 꿈이 없는 아동보다 <b>아동발달에 더 긍정적인 결과</b></li>
                <li>꿈이 있는 빈곤 아동이 꿈이 없는 비빈곤 아동보다 <b>아동발달 지표 점수가 높게</b> 나타남</li>
                <li>꿈이 있는 아동이 꿈이 없는 아동보다 <b>부정적 생애 경험을 긍정적으로 극복</b>함</li>
              </ul>
              <div class="hbox hbox-yellow">📌 아동발달지표: 행복지수·회복탄력성·희망지수·문제행동·자아존중감·건강상태·성취동기·학업성적·자기표현·학교생활적응·부모와의 관계·성공경험 등</div>
            `
          },
          {
            icon: '📢', title: '정책옹호 — 꿈실태조사와 정책제안 ★',
            html: `
              <div class="sub">꿈실태조사 3차 경과 (한국미래세대 꿈 실태조사)</div>
              <table class="comp-table">
                <tr><th>회차</th><th>연도</th><th>주안점</th></tr>
                <tr><td><b>1차</b></td><td>2017</td><td>꿈 실태조사 첫 시도 / 빈곤-비빈곤 꿈 격차 비교</td></tr>
                <tr><td><b>2차</b></td><td>2019</td><td>가정 밖·학교 밖 대상 포함 / 부정적 생애경험과 꿈 관련성</td></tr>
                <tr><td><b>3차</b></td><td>2022</td><td>꿈과 코로나 관련성 조사</td></tr>
              </table>
              <div class="sub">1차(2017) 꿈실태조사 결과 → 사업 적용</div>
              <ul class="pts">
                <li>꿈과 직업을 동일시하는 경향 → <b>꿈디자이너 프로젝트</b>: 자아탐색PG·IDP·부모교육</li>
                <li>꿈 지원 조기 개입의 중요성 → <b>꿈날개클럽 주니어 첫 도입</b>(초5-6 연령층 확대)</li>
                <li>사례관리에 '꿈' 포함 필요 → <b>꿈지원아동 사례관리</b>: IDP 작성·점검·평가</li>
              </ul>
              <div class="sub">3차(2022) 꿈실태조사 4대 정책제안</div>
              <ul class="pts green">
                <li>① <b>꿈/진로에 대한 사회적 인식 제고</b> — 교육기본법 내 '진로교육' 포함 필요</li>
                <li>② <b>소외계층 아동의 꿈 꿀 준비나 역량 제고</b> — 심리정서적 지원 선행 필요</li>
                <li>③ <b>차별 없는 진로교육법 적용 확대</b> — 진로교육법상 "학생"을 "모든 아동"으로 개정</li>
                <li>④ <b>거점기관으로서 진로지원센터 기능강화</b> — 소외계층 아동을 위한 장기·주기적 지지체계 강화</li>
              </ul>
              <div class="hbox hbox-yellow">✅ "꿈꾸는아이들 사업은 제도적 관점의 프로그램이다" → <b>O</b><br>✅ "정책옹호를 통해 개인이 아닌 사회구조 변화를 추구한다" → <b>O</b></div>
            `
          }
        ]
      },
      {
        num: '15강', name: '종합 논의',
        cards: [
          {
            icon: '🔄', title: '로마니쉰 발전 7방향 + 맥킨타이어 비판 (종합) ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">로마니쉰(Romanyshyn, 1971) — 사회복지 발전 방향</div>
              <ul class="star-list">
                <li>① 잔여적(residual) → <b>제도적(institutional)</b></li>
                <li>② 자선(charity) → <b>시민의 권리(citizen right)</b></li>
                <li>③ 특수성(special) → <b>보편성(universal)</b></li>
                <li>④ 최저(minimum) 조건 → <b>적정(optimum) 조건 급여·서비스</b></li>
                <li>⑤ 개인의 변화 → <b>사회개혁(social reform) 지향</b></li>
                <li>⑥ 민간(voluntary) 지원 → <b>공공(public) 지원</b></li>
                <li>⑦ 빈민복지 → <b>복지사회(welfare society) 구현</b></li>
              </ul>
              <div class="sub">맥킨타이어(McIntyre, 1982) — 잔여적 실천 비판 3가지</div>
              <ul class="pts red">
                <li><b>개인화</b>: 복잡한 사회문제를 개인의 심리 문제로 축소 → 피해자 비난(blame the victim)</li>
                <li><b>고립화</b>: 사회문제를 사적인 것으로 치부 → 공통 경험 공유·집합적 해결 가능성 차단</li>
                <li><b>체제 강화</b>: 자본주의적 억압 질서를 강화하고 순응하도록 만듦</li>
              </ul>
              <div class="hbox hbox-yellow">⚠️ 잔여적 복지와 제도적 복지는 <b>대립이 아닌 상호 보완적인 관계</b>. 현장에서 두 접근을 균형 있게 활용하는 것이 중요!</div>
            `
          },
          {
            icon: '⚖️', title: '잔여주의 vs 제도주의 — 자유·권리·재원 ★★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">잔여주의</th><th class="th-green">제도주의</th></tr>
                <tr><td><b>문제 원인</b></td><td>개인·가족</td><td>환경·구조</td></tr>
                <tr><td><b>기본가치</b></td><td>경쟁·자조·자립·근면</td><td>사회적 연대·평등</td></tr>
                <tr><td><b>평등</b></td><td>기회의 평등</td><td><b>조건의 평등·결과의 평등</b></td></tr>
                <tr><td><b>자유 개념</b></td><td>국가 개입에서 자유로운 <b>소극적 자유</b></td><td>국가의 적극적 보장을 통한 <b>실질적(적극적) 자유</b></td></tr>
                <tr><td><b>권리</b></td><td>자유권·정치권</td><td>자유권·정치권·<b>사회권</b></td></tr>
                <tr><td><b>재원 원칙</b></td><td>낸 만큼 씀 (간접세·소득보존)</td><td>필요에 따라 씀 (직접세·소득이전)</td></tr>
                <tr><td><b>스티그마(낙인)</b></td><td><b>있음</b></td><td><b>없음</b></td></tr>
              </table>
              <div class="sub">실천기술 비교</div>
              <table class="comp-table">
                <tr><th>잔여적 접근 (인접환경 강조)</th><th>제도적 접근 (사회경제구조 강조)</th></tr>
                <tr><td>기술·훈련·직접적 원조</td><td>사회교육</td></tr>
                <tr><td><b>수동적</b> 자원 활용</td><td><b>적극적</b> 자원 활용</td></tr>
                <tr><td><b>정서적</b> 공감·지지</td><td><b>사회적</b> 공감·지지</td></tr>
                <tr><td>자기자각 상담</td><td>비판적 자각역량 강화</td></tr>
                <tr><td>가족치료 관계 작업</td><td>사회적 옹호</td></tr>
                <tr><td>개인의 환경 적응에 초점</td><td>구조를 바꾸려는 <b>시민 형성</b></td></tr>
              </table>
            `
          },
          {
            icon: '🌳', title: '현장 사례: 그루터기 + 지훈이 사례 종합 ★',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">중원노인종합복지관 〈그루터기〉 사업</div>
              <div class="hbox hbox-blue">수행 기관: <b>중원노인종합복지관</b><br>사업명: <b>선배시민 자원봉사단 〈그루터기〉</b><br>핵심: 노인을 <b>수혜자</b>에서 <b>시민(선배시민)</b>으로의 관점 전환</div>
              <div class="hbox hbox-red">❌ [기출 OX] "〈그루터기〉 사업은 잔여주의적 사회복지 실천에 머무른 사례다" → <b>X (오답)</b><br>→ 노인을 능동적 시민으로 바라보는 <b>제도적 관점</b>이 반영된 사례</div>
              <div class="sub">지훈이 사례 — 관점별 개입 목표 비교</div>
              <div class="hbox hbox-blue">K고 중퇴 남학생 지훈이 — 가정폭력·방임, 가출 3년째, 조손가정, 차상위 빈곤</div>
              <table class="comp-table">
                <tr><th>잔여적 개입 목표</th><th>제도적 개입 목표</th></tr>
                <tr><td>학급·가정·학교에서 지훈이의 <b>행동을 수정</b></td><td>청소년들에게 <b>더 많은 힘(역량)을 부여</b></td></tr>
                <tr><td>가족·선생님과의 <b>의사소통 증진</b></td><td>보호자·교사의 <b>정형화된 관점(선입견)을 변화</b></td></tr>
                <tr><td>→ 개인의 기능 수준 향상·<b>적응 촉진</b></td><td>→ 개인이 처한 상황 변화·<b>잠재역량 강화</b></td></tr>
              </table>
              <div class="sub">사회적 요인 범주 비교</div>
              <table class="comp-table">
                <tr><th>잔여적 (인접환경)</th><th>제도적 (사회경제구조)</th></tr>
                <tr><td>의사소통 패턴·역할기대</td><td>사회적 권력의 불균형·불평등</td></tr>
                <tr><td>집단 및 가족규범</td><td>지배 이데올로기의 실천·신념</td></tr>
                <tr><td>과거의 사회적 경험</td><td>역사적·사회적 변환</td></tr>
                <tr><td>대인관계·사회지지망</td><td><b>사회적 낙인 과정</b></td></tr>
                <tr><td>물질적 자원</td><td>사회경제구조</td></tr>
              </table>
            `
          }
        ]
      }
    ]
},

/* ════ QUIZ BANK ════ */
[
  {
  "id": "hr_ch1_q1",
  "chapter": 1,
  "question": "로마니쉰의 사회복지 개념이 아닌 것은?",
  "options": [
    "개인과 사회 전체의 복지를 증진하려는 사회적 노력",
    "인간 생활의 향상에 직접적인 관련을 갖는 시책과 과정",
    "사회적 위험에 대한 공적인 대응",
    "사회적 서비스 제공과 사회 제도를 개선하려는 노력"
  ],
  "answer": 2,
  "occurrence": [
    "워크북"
  ],
  "frequencyCount": 1,
  "explanation": "【정답: ③ 사회적 위험에 대한 공적인 대응】 '사회적 위험에 대한 공적인 대응'은 유범상의 사회복지 개념이다. 로마니쉰(Romanyshyn, 1971)은 사회복지를 '개인과 사회 전체의 복지를 증진시키려는 사회적 노력', '인간 생활의 향상에 직접적인 관련을 갖는 시책과 과정', '사회적 서비스 제공과 사회 제도를 개선하려는 노력' 등으로 정의하였다."
  },
  {
    "id": "hr_ch1_q2",
    "chapter": 1,
    "question": "사회복지의 정의 중 옳은 것은?",
    "options": [
      "자격이 있는 개인을 구제하려는 사회적 노력",
      "개인과 사회 전체의 복지를 증진시키려는 모든 노력",
      "기업의 욕구를 충족시키기 위한 제반 시책으로써의 제도",
      "개인의 사유재산 축적을 위한 경제적 노력"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 개인과 사회 전체의 복지를 증진시키려는 모든 노력】 ①은 사회적 위험에 대한 공적인 대응(유범상)의 오용된 표현, ③은 '사회적 욕구를 충족시키기 위한 제반 시책으로써의 입법, 프로그램, 급여, 서비스를 포함하는 제도'가 올바른 표현, ④는 '개인의 전 생애에 걸친 행복과 안정되고 바람직한 삶을 추구하는 인간의 사회적 노력'이 올바른 표현이다."
  },
  {
    "id": "hr_ch1_q3",
    "chapter": 1,
    "question": "빈민법 시대에는 걸인, 부랑자 구제, 가치가 있는 빈민을 국가, 교회, 봉건 영주가 공공부조나 시설보호, 거택보호의 형태로 복지정책을 펼쳤으며 이는 선별적, 잔여적 맥락의 복지이다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 빈민법 시대는 구제할 '가치가 있는 빈민(노동 불능자)'에게만 선별적으로 복지를 제공하였으며, 이는 잔여적 관점에 해당한다."
  },
  {
    "id": "hr_ch1_q4",
    "chapter": 1,
    "question": "비스마르크의 사회보험 시대에는 복지의 대상자가 모든 시민이었으며 국가나 노동조합에서 복지를 제공하였고 사회보험에 가입하여 보험료를 냄으로써 수급권을 보장받았다. 이를 구입한 권리라고도 한다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X】 사회보험 시대의 복지 대상자는 모든 시민이 아닌 '노동자 계급'이었다. 보험료를 납부함으로써 수급권을 보장받는다는 의미에서 '구입한 권리'라는 설명은 맞다."
  },
  {
    "id": "hr_ch1_q5",
    "chapter": 1,
    "question": "에스핑 앤더슨의 복지국가 유형별 구분이 바르게 짝지어진 것은?",
    "options": [
      "자유주의 - 가족의 역할 중심 - 공공부조 - 독일, 이탈리아",
      "조합주의 - 가족의 역할 중심 - 사회보험 - 미국, 영국, 호주",
      "사민주의 - 정부의 역할 중심 - 사회서비스 - 스웨덴, 덴마크",
      "조합주의 - 정부의 역할 보조 - 공공부조 - 미국, 독일"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 사민주의 - 정부의 역할 중심 - 사회서비스 - 스웨덴, 덴마크】 에스핑-앤더슨의 3가지 유형: ①자유주의(시장 중심, 공공부조, 미국·영국·호주), ②보수주의/조합주의(가족 중심, 사회보험, 독일·이탈리아), ③사민주의(정부 중심, 사회서비스, 스웨덴·덴마크)."
  },
  {
    "id": "hr_ch1_q6",
    "chapter": 1,
    "question": "'사회복지 프로그램'이란 일정한 목적을 달성하기 위해 계획된 활동들의 구조화된 집합체이다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 사회복지 프로그램은 일정한 목적을 달성하기 위해 계획된 활동들의 구조화된 집합체로 정의된다."
  },
  {
    "id": "hr_ch1_q7",
    "chapter": 1,
    "question": "사회복지 프로그램이란 특정한 목적과 목표를 성취하기 위해 설계된 조직적인 활동이다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 사회복지 프로그램은 특정한 목적과 목표를 성취하기 위해 설계된 조직적인 활동으로 정의된다."
  },
  {
    "id": "hr_ch1_q8",
    "chapter": 1,
    "question": "다음 중 사회복지 프로그램의 유형별 사례와 맞지 않는 것은?",
    "options": [
      "대상별 - 장애인 권익보호, 자치, 조직화, 의식화",
      "시점별 연속성 - 노인을 위한 컴퓨터 교육 프로그램 6회기",
      "재원별 민간재원 우선형 - 아산복지재단, 삼성복지재단",
      "내용별 - 사회연계, 행정지원, 후원물품 제공"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 내용별 - 사회연계, 행정지원, 후원물품 제공】 내용별 유형 중 '사회연계'는 홍보·마케팅, 자조모임, 자원봉사 등을 포함한다. 행정지원, 후원물품 제공은 내용별 분류에서 사회연계에 해당하지 않는다."
  },
  {
    "id": "hr_ch1_q9",
    "chapter": 1,
    "question": "프로그램의 목적은 클라이언트 삶의 긍정적인 변화, 즉 삶의 질 향상을 추구하는 것이다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 사회복지 프로그램의 궁극적 목적은 클라이언트 삶의 긍정적인 변화를 통한 삶의 질 향상이다."
  },
  {
    "id": "hr_ch1_q10",
    "chapter": 1,
    "question": "프로그램의 목적을 달성하기 위해 세심한 계획이 필요하며 이를 목적 지향적인 활동 계획이라고 한다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X】 '목적 지향적'이 아니라 '목표 지향적' 활동 계획이라고 한다. 목표(goal)는 목적 달성을 위한 구체적이고 측정 가능한 하위 단계이다."
  },
  {
    "id": "hr_ch1_q11",
    "chapter": 1,
    "question": "프로그램 기획의 5단계 중 틀린 것은?",
    "options": [
      "1단계 : 문제의 확인 및 욕구사정",
      "2단계 : 개입 논리의 개발",
      "3단계 : 프로그램 실행",
      "5단계 : 프로그램 평가"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 3단계 : 프로그램 실행】 3단계는 '프로그램 실행'이 아니라 '내용의 구체화'이며, 4단계가 '프로그램 실행'이다. 기획 5단계: ①문제의 확인 및 욕구사정 → ②개입 논리의 개발 → ③내용의 구체화 → ④프로그램 실행 → ⑤프로그램 평가."
  },
  {
    "id": "hr_ch1_q12",
    "chapter": 1,
    "question": "사회복지의 대상을 사회적 약자 계층이나 요보호 대상자들로 한정하여 보호하고 치료하는 소극적이고 제한적인 사회복지의 관점은?",
    "options": [
      "잔여적 관점",
      "제도적 관점",
      "보편적 관점",
      "포괄적 관점"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ① 잔여적 관점】 잔여적 관점은 사회복지 대상을 사회적 약자나 요보호 대상자로 한정하는 소극적·제한적 접근이다. 반면 제도적 관점은 모든 시민을 대상으로 하는 보편적 접근이다."
  },
  {
    "id": "hr_ch1_q13",
    "chapter": 1,
    "question": "사회복지의 역사 중 '복지국가 시대'의 특성에 해당하지 않는 것은?",
    "options": [
      "국가와 시민단체가 복지 제공의 주체가 됨",
      "국민최저 이상 직업보장과, 복지의 관련성 중시",
      "시장을 보완하기 위한 사회경제정책 도입",
      "복지 대상이 노동자 계급으로 한정됨"
    ],
    "answer": 3,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 복지 대상이 노동자 계급으로 한정됨】 복지국가 시대에는 모든 시민을 대상으로 보편적 복지를 제공하였다. 복지 대상이 노동자 계급으로 한정된 것은 '사회보험 시대(비스마르크)'의 특성이다."
  },
  {
    "id": "hr_ch1_q14",
    "chapter": 1,
    "question": "빈민법 시대의 사회복지 특성으로 옳은 것은?",
    "options": [
      "모든 시민을 대상으로 보편적 복지를 제공하였다",
      "사회보험 제도를 통해 수급 권리를 보장하였다",
      "구제 가치가 없는 빈민에게는 개입하지 않았다",
      "국민최저 이상의 생활수준을 보장하였다"
    ],
    "answer": 2,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 구제 가치가 없는 빈민에게는 개입하지 않았다】 빈민법 시대에는 '가치 있는 빈민(노동 불능자)'에게만 선별적으로 복지를 제공하고, '가치 없는 빈민(노동 가능한 자)'에게는 개입하지 않았다."
  },
  {
    "id": "hr_ch1_q15",
    "chapter": 1,
    "question": "다음 중 Romanyshyn(1971)이 제시한 사회복지의 정의에 포함되지 않는 것은?",
    "options": [
      "사회문제의 치료와 예방",
      "인적 자원 개발 및 인간 생활 향상",
      "사회제도의 강화와 개선",
      "개인의 경제적 이익 극대화"
    ],
    "answer": 3,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 개인의 경제적 이익 극대화】 로마니쉰의 사회복지 정의는 ①사회문제의 치료와 예방, ②인적 자원 개발 및 인간 생활 향상, ③사회제도의 강화와 개선, 개인·집단·지역사회의 복지 향상 등을 포함한다. 개인의 경제적 이익 극대화는 포함되지 않는다."
  },
  {
    "id": "hr_ch1_q16",
    "chapter": 1,
    "question": "Esping-Andersen의 복지국가 유형론 중 자유주의 복지국가의 특징으로 옳은 것은?",
    "options": [
      "정부가 중심적 역할을 담당한다",
      "가족이 중심적 역할을 담당한다",
      "시장이 중심적 역할을 담당한다",
      "사회서비스 중심의 급여체계를 갖는다"
    ],
    "answer": 2,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 시장이 중심적 역할을 담당한다】 자유주의 복지국가(미국·영국·호주)는 시장이 중심적 역할을 담당하며, 공공부조 중심의 잔여적 복지를 제공한다. 가족 중심은 보수주의, 정부 중심은 사민주의의 특성이다."
  },
  {
    "id": "hr_ch1_q17",
    "chapter": 1,
    "question": "보수주의 복지국가에서 강조하는 최고 가치는?",
    "options": [
      "자조와 자립",
      "전통과 질서, 가족",
      "평등과 연대",
      "시장 경쟁"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 전통과 질서, 가족】 보수주의(조합주의) 복지국가는 전통, 질서, 가족을 최고 가치로 강조하며, 가족의 역할이 중심이고 국가는 보충성의 원칙에 따라 보조적 역할을 한다(독일·이탈리아 등)."
  },
  {
    "id": "hr_ch1_q18",
    "chapter": 1,
    "question": "사민주의 복지국가의 주요 제도적 특징으로 옳은 것은?",
    "options": [
      "공공부조 중심",
      "사회보험 중심",
      "사회서비스 중심",
      "민간자선 중심"
    ],
    "answer": 2,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 사회서비스 중심】 사민주의 복지국가(스웨덴·덴마크 등)는 사회서비스 중심의 보편적 복지를 제공하며 정부가 중심적 역할을 담당한다. 공공부조 중심은 자유주의, 사회보험 중심은 보수주의의 특성이다."
  },
  {
    "id": "hr_ch1_q19",
    "chapter": 1,
    "question": "베버리지 보고서와 관련하여 복지국가 시대의 발전 방향을 가장 잘 설명한 것은?",
    "options": [
      "자선에서 시민의 권리로 발전하였다",
      "권리에서 자선 중심으로 변화하였다",
      "보편성에서 특수성으로 변화하였다",
      "공공지원에서 민간지원으로 이동하였다"
    ],
    "answer": 0,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ① 자선에서 시민의 권리로 발전하였다】 로마니쉰(1971)이 제시한 사회복지의 발전 방향 중 하나는 '자선에서 시민의 권리로'이다. 베버리지 보고서(1942)는 복지를 시민의 권리로 명시하였다."
  },
  {
    "id": "hr_ch1_q20",
    "chapter": 1,
    "question": "스웨덴의 저출산 문제 접근법에 대한 설명으로 옳은 것은?",
    "options": [
      "출산수당 지급 후 개인 책임을 강조하는 잔여주의적 접근",
      "성평등을 통해 출산율 상승과 성평등 두 가지 목표를 달성",
      "노동자 계급 중심의 사회보험으로 출산 장려",
      "시장 경쟁을 통한 가족 복지 강화"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 성평등을 통해 출산율 상승과 성평등 두 가지 목표를 달성】 스웨덴은 사민주의적(제도주의적) 접근을 통해 성평등 정책과 함께 출산율 상승이라는 두 가지 목표를 동시에 달성한 대표적 사례이다."
  },
  {
    "id": "hr_ch1_q21",
    "chapter": 1,
    "question": "'프로그램(program)'의 어원적 의미로 옳은 것은?",
    "options": [
      "사후에 결과를 기록하는 보고서",
      "어떤 일을 하기 전에 미리 기록해 둔 계획안",
      "사회복지기관의 연간 사업 목록",
      "클라이언트의 욕구를 정리한 문서"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 어떤 일을 하기 전에 미리 기록해 둔 계획안】 '프로그램(program)'은 그리스어 'programma'에서 유래하였으며, 어떤 일을 하기 전에 미리 기록해 둔 계획안을 의미한다."
  },
  {
    "id": "hr_ch1_q22",
    "chapter": 1,
    "question": "사회복지 프로그램의 궁극적 목적으로 가장 적절한 것은?",
    "options": [
      "기관의 재정 확보",
      "수요자(클라이언트) 삶의 긍정적 변화와 삶의 질 향상",
      "사회복지사의 전문성 강화",
      "정부 정책의 홍보"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 수요자(클라이언트) 삶의 긍정적 변화와 삶의 질 향상】 사회복지 프로그램의 궁극적 목적은 클라이언트 삶의 긍정적인 변화를 통한 삶의 질 향상이다."
  },
  {
    "id": "hr_ch1_q23",
    "chapter": 1,
    "question": "사회복지 프로그램의 유형 분류 중 '대상별' 유형에 해당하지 않는 것은?",
    "options": [
      "영유아",
      "노인",
      "장애인",
      "기능보강사업"
    ],
    "answer": 3,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 기능보강사업】 대상별 유형에는 영유아, 아동, 청소년, 노인, 장애인 등 복지 대상 집단이 포함된다. 기능보강사업은 사회복지공동모금회 배분사업의 유형으로 대상별 유형에 해당하지 않는다."
  },
  {
    "id": "hr_ch1_q24",
    "chapter": 1,
    "question": "사회복지공동모금회 배분사업 중 '신청사업'에 대한 설명으로 옳은 것은?",
    "options": [
      "모금회가 주제를 정하여 배분하는 전문적 시범사업",
      "자유주제 공모형태로 복지사업을 신청받아 배분하는 사업",
      "긴급하게 지원이 필요한 경우 배분하는 사업",
      "기부자가 배분 지역과 용도를 지정하는 사업"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 자유주제 공모형태로 복지사업을 신청받아 배분하는 사업】 신청사업은 자유주제 공모형태로 민간 사회복지기관의 복지사업을 신청받아 배분하는 사업이다. ①은 기획사업, ③은 긴급지원사업, ④는 지정기탁사업이다."
  },
  {
    "id": "hr_ch1_q25",
    "chapter": 1,
    "question": "프로그램 기획 과정의 올바른 순서는?",
    "options": [
      "문제의 이해 → 프로그램 내용 구체화 → 개입논리 개발 → 평가",
      "문제의 이해 → 개입논리 개발 → 프로그램 내용 구체화 → 평가",
      "개입논리 개발 → 문제의 이해 → 프로그램 내용 구체화 → 평가",
      "프로그램 내용 구체화 → 문제의 이해 → 개입논리 개발 → 평가"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 문제의 이해 → 개입논리 개발 → 프로그램 내용 구체화 → 평가】 프로그램 기획 4단계: ①문제의 이해 → ②개입논리의 개발 → ③프로그램 내용 구체화 → ④프로그램의 평가."
  },
  {
    "id": "hr_ch1_q26",
    "chapter": 1,
    "question": "사회복지 프로그램의 '재원별' 유형에 해당하지 않는 것은?",
    "options": [
      "공공재원 우선형",
      "민간재원 우선형",
      "민관혼합형",
      "대상별 혼합형"
    ],
    "answer": 3,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 대상별 혼합형】 재원별 유형에는 공공재원 우선형, 민간재원 우선형, 민관혼합형이 있다. '대상별 혼합형'은 대상별 유형의 분류에 해당한다."
  },
  {
    "id": "hr_ch1_q27",
    "chapter": 1,
    "question": "프로그램 기획 과정에서 '개입논리의 개발' 단계에 대한 설명으로 옳은 것은?",
    "options": [
      "클라이언트의 욕구를 설문으로 조사하는 단계이다",
      "사회문제 원인에 대한 이해를 바탕으로 프로그램이 목적 달성에 적합한 대안임을 논리적으로 설명하는 단계이다",
      "프로그램 예산을 편성하는 단계이다",
      "평가 결과를 보고서로 작성하는 단계이다"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 사회문제 원인에 대한 이해를 바탕으로 프로그램이 목적 달성에 적합한 대안임을 논리적으로 설명하는 단계이다】 개입논리의 개발 단계는 사회문제의 원인을 이해하고, 프로그램이 그 문제를 해결하기에 적합한 대안임을 논리적으로 설명하는 단계이다."
  },
  {
    "id": "hr_ch1_q28",
    "chapter": 1,
    "question": "복지국가 유형론 중 보수주의 복지국가에서 정부는 보조적인 역할에 머물렀다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 0,
    "occurrence": [
      "2025연습문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 보수주의(조합주의) 복지국가에서는 가족과 사회연대가 중심이 되고, 국가(정부)는 보충성의 원칙(subsidiarity)에 따라 가족이나 공동체가 해결할 수 없을 때만 개입하는 보조적 역할을 담당한다."
  },
  {
    "id": "hr_ch1_q29",
    "chapter": 1,
    "question": "제도주의 관점에서 사회복지는 결과의 평등을 중시한다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 0,
    "occurrence": [
      "2025연습문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 제도주의 관점에서는 기회의 평등을 넘어 조건의 평등과 결과의 평등을 중시한다. 반면 잔여주의 관점에서는 기회의 평등을 강조한다."
  },
  {
    "id": "hr_ch2_q1",
    "chapter": 2,
    "question": "국가 복지 발전의 단계에 해당하지 않는 것은?",
    "options": [
      "빈민법 시대",
      "인보관 운동",
      "사회보험시대",
      "복지국가시대"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 인보관 운동】 국가(공적) 복지 발전의 단계는 빈민법 시대 → 사회보험시대 → 복지국가시대이다. 인보관 운동은 민간 복지의 두 흐름 중 제도주의적 흐름에 해당하며, 국가 복지 발전의 단계가 아니다."
  },
  {
    "id": "hr_ch2_q2",
    "chapter": 2,
    "question": "민간 복지의 두 흐름에 대해 잘못 짝지은 것은?",
    "options": [
      "자선조직협회 - 잔여주의",
      "인보관운동 - 자선을 통한 빈민구제",
      "자선조직협회 - 자선, 박애, 온정주의",
      "인보관운동 - 토인비홀, 헐 하우스"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 인보관운동 - 자선을 통한 빈민구제】 자선을 통한 빈민구제는 자선조직협회(COS)의 특성이다. 인보관 운동은 제도주의적 관점에서 환경의 영향을 강조하며, 사회구조 개선과 연대·협력을 통한 변화를 목표로 하였다."
  },
  {
    "id": "hr_ch2_q3",
    "chapter": 2,
    "question": "제인 아담스의 인보관 운동은 문제의 원인이 구조에 있다고 보고 함께 살면서 '물고기를 잡아다 주는 방식처럼 시민들을 대했다.' ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X】 인보관 운동은 시민들을 수혜자가 아닌 이웃으로 대하였으며, '물고기 잡는 법을 가르치는 방식'으로 함께 살며 직접 가르치고 연대하였다."
  },
  {
    "id": "hr_ch2_q4",
    "chapter": 2,
    "question": "프로그램 개발에서 잔여적 접근으로 보는 개인적·사회적 요인은?",
    "options": [
      "사회적 요인은 인접환경으로 제한된다.",
      "사회적 요인은 사회구조로 확대된다.",
      "문제의 원인이 사회구조이므로 구조의 변화에 초점을 둔다.",
      "문제를 설명하고 실천에 활용한다."
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ① 사회적 요인은 인접환경으로 제한된다.】 잔여적 접근에서 사회적 요인은 개인의 인접환경(가족, 지역사회)으로 제한된다. ②③은 제도주의적 접근에서 사회구조로 확대되는 특성이다."
  },
  {
    "id": "hr_ch2_q5",
    "chapter": 2,
    "question": "인보관 운동에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "문제의 원인을 개인과 가족에 대한 지원체계의 부족으로 보았다",
      "기존 제도와 질서에 대한 비판, 사회구조의 개선을 목표로 하였다",
      "기존 기관들의 서비스 조정을 위한 노력을 기울였다",
      "사회운동과 사회개혁운동에 영향을 미쳤다"
    ],
    "answer": 2,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 기존 기관들의 서비스 조정을 위한 노력을 기울였다】 기존 기관들의 서비스 조정을 위한 노력은 자선조직협회(COS)의 특성이다. 인보관 운동은 시민교육, 사회개혁, 연대와 협력을 통한 구조개선을 실천하였다."
  },
  {
    "id": "hr_ch2_q6",
    "chapter": 2,
    "question": "자선조직협회(COS)와 인보관 운동의 가장 큰 차이점은?",
    "options": [
      "빈곤문제에 개입 여부",
      "빈곤 원인을 개인으로 보느냐(COS) 사회구조로 보느냐(인보관)의 차이",
      "활동 지역이 농촌이냐 도시냐의 차이",
      "공공재원 사용 여부"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 빈곤 원인을 개인으로 보느냐(COS) 사회구조로 보느냐(인보관)의 차이】 COS(자선조직협회)는 빈곤 원인을 개인의 문제(잔여주의)로, 인보관 운동은 사회구조의 문제(제도주의)로 보았다는 것이 가장 큰 차이점이다."
  },
  {
    "id": "hr_ch2_q7",
    "chapter": 2,
    "question": "잔여적 접근의 주요 실천기술에 해당하지 않는 것은?",
    "options": [
      "정서적 지지와 공감",
      "기술 훈련 및 직접적 원조",
      "사회적 옹호",
      "가족치료, 관계 작업"
    ],
    "answer": 2,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 사회적 옹호】 사회적 옹호는 제도주의(제도적) 접근의 실천기술이다. 잔여적 접근의 주요 실천기술은 정서적 지지, 공감, 기술 훈련, 직접적 원조, 가족치료, 관계 작업 등 개인·가족 수준의 개입이다."
  },
  {
    "id": "hr_ch2_q8",
    "chapter": 2,
    "question": "제도주의 관점에서 사회복지가 강조하는 평등 개념은?",
    "options": [
      "기회의 평등",
      "조건의 평등과 결과의 평등",
      "능력에 따른 평등",
      "시장에서의 평등한 경쟁"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 조건의 평등과 결과의 평등】 제도주의 관점에서는 기회의 평등을 넘어 조건의 평등(출발선의 평등)과 결과의 평등을 중시한다. 기회의 평등은 잔여주의 관점에서 강조하는 개념이다."
  },
  {
    "id": "hr_ch2_q9",
    "chapter": 2,
    "question": "잔여주의와 제도주의 접근에서 스티그마(낙인)의 차이로 옳은 것은?",
    "options": [
      "잔여주의 : 없음 / 제도주의 : 있음",
      "잔여주의 : 있음 / 제도주의 : 없음",
      "두 접근 모두 스티그마가 있음",
      "두 접근 모두 스티그마가 없음"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 잔여주의 : 있음 / 제도주의 : 없음】 잔여주의 접근은 선별적 복지 제공으로 수급자에게 낙인효과(스티그마)가 발생한다. 제도주의 접근은 모든 시민에게 보편적 복지를 제공하므로 스티그마가 없다."
  },
  {
    "id": "hr_ch2_q10",
    "chapter": 2,
    "question": "Romanyshyn(1971)이 제시한 국가발전단계에 따른 사회복지 프로그램의 발전 방향으로 옳은 것은?",
    "options": [
      "제도적 복지에서 잔여적 복지로",
      "자선에서 시민의 권리로",
      "보편성에서 특수성으로",
      "공공지원에서 민간지원으로"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 자선에서 시민의 권리로】 로마니쉰(1971)의 국가발전단계에 따른 사회복지 프로그램의 발전 방향: 잔여적→제도적, 자선→시민의 권리, 특수성→보편성, 민간지원→공공지원."
  },
  {
    "id": "hr_ch2_q11",
    "chapter": 2,
    "question": "제도주의 접근의 실천 기술에 해당하는 것은?",
    "options": [
      "개인의 환경 적응에 초점을 둔 행동수정",
      "사회교육과 비판적 역량 강화, 사회적 옹호",
      "자기자각 상담과 개인 치료",
      "가족의 의사소통 개선"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 사회교육과 비판적 역량 강화, 사회적 옹호】 제도주의 접근의 실천기술은 사회교육, 비판적 역량 강화, 사회적 옹호, 시민 상호관계 향상, 사회개혁운동 참여 등이다. ①③④는 잔여적 접근의 실천기술이다."
  },
  {
    "id": "hr_ch2_q12",
    "chapter": 2,
    "question": "잔여적 사회복지 실천에 대한 맥킨타이어(McIntyre, 1982)의 비판으로 옳지 않은 것은?",
    "options": [
      "복잡한 사회문제를 개인의 심리적 문제로 축소시킨다",
      "사회문제를 사적인 것으로 치부한다",
      "억압적 사회질서를 강화한다",
      "사회구조적 불평등을 근본적으로 해결한다"
    ],
    "answer": 3,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 사회구조적 불평등을 근본적으로 해결한다】 맥킨타이어(1982)의 잔여적 사회복지 비판: ①사회문제를 개인의 심리적 문제로 축소, ②사회문제를 사적인 것으로 치부, ③억압적 사회질서 강화. ④사회구조적 불평등을 근본적으로 해결하는 것은 제도주의적 접근의 목표이지, 잔여적 접근의 특성이 아니다."
  },
  {
    "id": "hr_ch2_q13",
    "chapter": 2,
    "question": "제도주의 관점에서 권리 개념에 포함되는 것은?",
    "options": [
      "자유권만",
      "자유권과 정치권",
      "자유권, 정치권, 사회권 모두",
      "경제적 권리만"
    ],
    "answer": 2,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 자유권, 정치권, 사회권 모두】 제도주의 관점에서는 자유권, 정치권 외에 사회권(교육권, 노동권, 사회보장권 등)도 기본권에 포함된다. 잔여주의에서는 자유권과 정치권만을 강조하는 경향이 있다."
  },
  {
    "id": "hr_ch2_q14",
    "chapter": 2,
    "question": "'잔여적 접근에서 자유'의 개념은?",
    "options": [
      "국가의 적극적 보장을 통한 자유",
      "국가 개입으로부터 자유로운 소극적 자유",
      "사회구조의 변화를 통한 실질적 자유",
      "경제적 자유권"
    ],
    "answer": 1,
    "occurrence": [
      "연습문제100선"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 국가 개입으로부터 자유로운 소극적 자유】 잔여주의 접근에서 자유는 국가 개입으로부터의 소극적 자유(negative freedom)이다. 제도주의에서는 국가의 적극적 보장을 통한 적극적 자유(positive freedom)를 강조한다."
  },
  {
    "id": "hr_ch2_q15",
    "chapter": 2,
    "question": "잔여적 사회복지실천의 목표에 해당하지 않는 것은?",
    "options": [
      "개인 간 상호작용 개선",
      "스트레스 경감, 기대의 수정",
      "사회경제구조적 제한을 변화시킴",
      "부정적인 학습에 대한 수정"
    ],
    "answer": 2,
    "occurrence": [
      "2025연습문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 사회경제구조적 제한을 변화시킴】 사회경제구조적 제한을 변화시키는 것은 제도주의적 접근의 목표이다. 잔여적 실천의 목표는 개인의 기능 향상, 스트레스 경감, 기대의 수정, 상호작용 개선, 부정적 학습 수정 등 개인·가족 수준의 변화에 집중한다."
  },
  {
    "id": "hr_ch3_q1",
    "chapter": 3,
    "question": "프로그램 기획의 속성에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "프로그램 기획은 미래지향적이다",
      "프로그램 기획은 목표지향적이다",
      "프로그램 기획은 의사결정과정과 연결되어 있다",
      "프로그램 기획은 단기적이고 일시적인 과정이다"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④번 프로그램 기획은 단기적이고 일시적인 과정이다】 요크(York, 1982)가 제시한 프로그램 기획의 속성은 ①미래지향적, ②일련의 연속적인 과정, ③의사결정과 불가분의 관계, ④목표지향적, ⑤목표와 수단을 연결하는 작업이다. 프로그램 기획은 단기·일시적이 아니라 지속적·미래지향적인 과정이다."
  },
  {
    "id": "hr_ch3_q2",
    "chapter": 3,
    "question": "프로그램 기획의 필요성에 해당하지 않는 것은?",
    "options": [
      "합리성 증진",
      "효과성 및 효율성 증진",
      "사회복지조직의 인력 증가",
      "사회복지조직 구성원의 사기 증진"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번 사회복지조직의 인력 증가】 프로그램 기획의 필요성은 ①합리성 증진, ②효과성·효율성 증진, ③책임성 증진, ④클라이언트의 동기부여, ⑤구성원의 사기 증진이다. 인력 증가는 기획의 필요성이나 목적이 아니다."
  },
  {
    "id": "hr_ch3_q3",
    "chapter": 3,
    "question": "'기획(planning)'과 '계획(plan)'의 차이를 옳게 설명한 것은?",
    "options": [
      "기획은 결과이고, 계획은 과정이다",
      "기획은 과정이고, 계획은 기획에서 도출된 결론이다",
      "기획과 계획은 동일한 의미이다",
      "기획은 단기적, 계획은 장기적이다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번 기획은 과정이고, 계획은 기획에서 도출된 결론이다】 기획(planning)은 계획을 세워가는 활동과 과정에 초점을 두는 계속적인 행동이며, 계획(plan)은 기획에서 도출된 결론으로 이미 결정된 행동 노선을 의미한다."
  },
  {
    "id": "hr_ch3_q4",
    "chapter": 3,
    "question": "프로그램 기획의 필요성 중 '합리성 증진'의 의미로 옳은 것은?",
    "options": [
      "최소 비용으로 최대 효과를 달성하는 것",
      "타당한 인과관계를 바탕으로 논리적이고 체계적인 의사결정을 하는 것",
      "프로그램 목표를 달성하는 것",
      "기관의 인력과 예산을 늘리는 것"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번 타당한 인과관계를 바탕으로 논리적이고 체계적인 의사결정을 하는 것】 합리성 증진은 타당한 인과관계를 설명하고 논리적·체계적 의사결정을 향상시키는 것이다. 최소 비용으로 최대 효과를 달성하는 것은 효율성 증진에 해당한다."
  },
  {
    "id": "hr_ch3_q5",
    "chapter": 3,
    "question": "프로그램 아이디어 설정 기술 중 '사회지표 방법'에 해당하는 예시는?",
    "options": [
      "프로그램 이용자 간담회 개최",
      "지역 아동학대 전문가 심층면담",
      "정부나 연구기관이 생성한 통계(예: 2024년 아동학대 발생률) 활용",
      "온라인 설문조사 실시"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번 정부나 연구기관이 생성한 통계 활용】 사회지표 방법은 정부·교육기관·연구기관·사회서비스기관 등이 생성한 통계자료(사회지표)를 활용하는 방법이다. ①은 대화, ②는 개인 및 집단면접, ④는 설문조사(욕구조사)에 해당한다."
  },
  {
    "id": "hr_ch3_q6",
    "chapter": 3,
    "question": "프로그램 기획자가 갖추어야 할 역량으로 적절하지 않은 것은?",
    "options": [
      "모험가 정신과 위험을 감수하는 용기",
      "명확하고 구체화된 목적 설정 능력",
      "큰 목적을 작은 과업으로 분해하는 능력",
      "불확실성을 배제하고 완벽한 계획만 실행하는 태도"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④번 불확실성을 배제하고 완벽한 계획만 실행하는 태도】 기획자의 역량에는 ①모험 정신과 위험 감수, ②확신감 전파 능력, ③명확한 목적 설정, ④과업 분해 능력, ⑤기록·모니터링 활용이 있다. 기획은 본질적으로 불확실한 미래를 다루므로 완벽한 계획만 고집하는 태도는 기획 정신에 반한다."
  },
  {
    "id": "hr_ch3_q7",
    "chapter": 3,
    "question": "프로그램 기획에서 '문제의 이해' 단계에서 파악해야 할 내용이 아닌 것은?",
    "options": [
      "문제의 크기와 심각성",
      "문제의 원인에 대한 이해",
      "클라이언트가 가진 문제에 대한 정확한 사정",
      "예산 집행 결과 보고"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④번 예산 집행 결과 보고】 문제의 이해 단계에서는 문제의 크기·심각성, 문제의 원인, 클라이언트의 문제 사정, 문제가 어디서 누구에게 얼마나 발생하는지 등을 파악한다. 예산 집행 결과 보고는 프로그램 평가 단계에서 이루어진다."
  },
  {
    "id": "hr_ch3_q8",
    "chapter": 3,
    "question": "프로그램 기획의 '정보의 사슬'에 대한 설명으로 옳은 것은?",
    "options": [
      "정보는 한 번만 수집하면 충분하다",
      "반복되는 과정의 순환을 통해 질 좋은 프로그램 개발이 가능하다",
      "정보 수집은 외부 전문가에게만 맡긴다",
      "정보의 사슬은 프로그램 평가 단계에서만 필요하다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번 반복되는 과정의 순환을 통해 질 좋은 프로그램 개발이 가능하다】 프로그램 기획의 '정보의 사슬'은 질문-대답-실천-기획-평가가 상호 연결되어 순환적으로 이루어지는 과정이다. 반복적 순환을 통해 새로운 정보를 획득하고 양질의 프로그램 개발이 가능해진다."
  },
  {
    "id": "hr_ch3_q9",
    "chapter": 3,
    "question": "프로그램 기획에서 효율성 증진의 의미는?",
    "options": [
      "목표를 달성하는 것",
      "최소 비용으로 최대 효과를 달성하는 것",
      "인력을 늘리는 것",
      "책임성을 확보하는 것"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번 최소 비용으로 최대 효과를 달성하는 것】 효율성(efficiency) 증진은 최소 비용으로 최대 효과를 달성하는 것을 의미한다. 목표를 달성하는 것은 효과성(effectiveness) 증진에 해당한다."
  },
  {
    "id": "hr_ch3_q10",
    "chapter": 3,
    "question": "프로그램 기획의 주요 활동 순서로 옳은 것은?",
    "options": [
      "목적 및 목표설정 → 상황분석 → 사회문제 분석 → 참여자 선정",
      "상황분석 → 사회문제 분석 및 욕구조사 → 목적 및 목표설정 → 참여자 선정",
      "사회문제 분석 → 참여자 선정 → 상황분석 → 목적 설정",
      "참여자 선정 → 목적 설정 → 상황분석 → 사회문제 분석"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번 상황분석 → 사회문제 분석 및 욕구조사 → 목적 및 목표설정 → 참여자 선정】 프로그램 기획의 주요 활동 순서는 상황분석(아이디어) → 사회문제 분석 및 욕구조사 → 목적 및 목표설정(개입전략 수립) → 참여자 선정이다."
  },
  {
    "id": "hr_ch3_q11",
    "chapter": 3,
    "question": "프로그램 기획의 4단계 중 문제의 이해에 대한 설명이 아닌 것은?",
    "options": [
      "개입하려는 문제에 대한 정확한 이해",
      "클라이언트가 가지고 있는 문제에 대한 정확한 사정",
      "문제로 인한 국가의 경제적 손실",
      "문제의 원인에 대한 이해"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번 문제로 인한 국가의 경제적 손실】 문제의 이해 단계에서는 ①개입하려는 문제에 대한 정확한 이해, ②클라이언트 문제 사정, ③문제의 크기와 종류(심각성), ④문제의 원인에 대한 이해가 포함된다. '문제로 인한 국가의 경제적 손실'은 문제의 이해 단계 내용이 아니다."
  },
  {
    "id": "hr_ch3_q12",
    "chapter": 3,
    "question": "프로그램 기획의 4단계 중 개입논리의 개발에 대한 설명이 아닌 것은?",
    "options": [
      "인과관계 속에서 내가 속한 단체가 개입가능한 지점이 있는가",
      "사회문제의 원인과 결과 사이에 프로그램이 개입하여 완화시킬 수 있는가",
      "어떤 논리로 프로그램의 성공을 설득시킬 것인가?",
      "프로그램 개입을 통해 의도한 결과를 도출할 수 있는가?"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번 어떤 논리로 프로그램의 성공을 설득시킬 것인가?】 개입논리 개발은 사회문제의 인과관계를 파악하고 프로그램이 개입하여 문제를 완화할 수 있음을 논리적으로 제시하는 단계이다. 프로그램의 성공을 설득시키는 것은 기획자의 역량에 해당하며, 개입논리 개발의 핵심 내용이 아니다."
  },
  {
    "id": "hr_ch3_q13",
    "chapter": 3,
    "question": "프로그램 기획의 4단계 중 프로그램 내용의 구체화 단계를 잘 나타낸 것은?",
    "options": [
      "활동 / 자원 투입 - 성과·결과 - 산출",
      "자원 투입 / 활동 – 산출 – 성과·결과",
      "산출 – 자원 투입 / – 활동 – 성과·결과",
      "자원 투입 / 산출 – 활동 – 성과·결과"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번 자원 투입 / 활동 – 산출 – 성과·결과】 프로그램 내용 구체화는 논리모델에 따라 자원 투입(인적·재정적·물적 자원) → 활동(성과 도출을 위한 과업) → 산출(서비스 유형·수와 양·참여인원) → 성과/결과(클라이언트 삶의 질 향상) 순으로 구성된다."
  },
  {
    "id": "hr_ch3_q14",
    "chapter": 3,
    "question": "프로그램 기획의 4단계 중 프로그램 평가에 대한 설명 중 맞는 것은?",
    "options": [
      "자원 투입/: 자원을 최대한 많이 확보했는가?",
      "활동: 프로그램 활동이 펀딩기관을 만족시켰는가?",
      "산출: 산출은 기획한 대로 이루어졌는가?",
      "성과·결과: 성과와 결과치가 100%를 달성하였는가?"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번 산출: 산출은 기획한 대로 이루어졌는가?】 프로그램 평가는 논리모델에 입각하여 역방향으로 질문한다. ①투입은 기획한대로 이루어졌는가, ②활동은 기획한대로 이루어졌는가, ③산출은 기획한대로 이루어졌는가, ④결과는 기획한대로 이루어졌는가(변화·향상에 초점, 변수가 생기므로 100% 달성을 목표로 하지 않음)."
  },
  {
    "id": "hr_ch4_q1",
    "chapter": 4,
    "question": "사회문제의 요건에 대한 설명으로 옳은 것은?",
    "options": [
      "개인적 원인에 의해 발생한 문제",
      "사회적 가치와 규범을 따르는 행동",
      "다수 또는 영향력 있는 사람이 문제로 보는 현상",
      "개인적 노력만으로 해결 가능한 문제"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 다수 또는 영향력 있는 사람이 문제로 보는 현상】 사회문제의 요건(최성재·최일섭, 1994): ① 사회적인 원인을 가진 문제, ② 사회적 가치 및 규범에서 벗어남, ③ 다수 또는 영향력 있는 사람이 문제로 보는 현상, ④ 개선을 위해서 사회적·집단적 개입이 필요한 것. ①개인적 원인은 아닌 사회적 원인이어야 하고, ②사회적 규범에서 '벗어난' 것이어야 하며, ④개인적 노력이 아닌 사회적 집단적 개입이 필요한 것이 요건임."
  },
  {
    "id": "hr_ch4_q2",
    "chapter": 4,
    "question": "욕구의 개념과 특성에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "인간 생활에 있어 필요하지만 무엇이 충족되지 못해 그것을 필요로 하는 상태를 말함",
      "현재의 상태와 바람직한 상태 사이에 존재하는 격차 또는 조건",
      "욕구는 보편적이고 절대적인 특성이 있어 시대에 따른 변화가 없음.",
      "똑같은 상황에 처해 있더라도 개인간 욕구의 차이는 다르게 표현됨"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 욕구는 보편적이고 절대적인 특성이 있어 시대에 따른 변화가 없음.】 욕구(needs)는 상대적이고 탄력적이며 시대에 따라 변화하는 특성이 있음. 절대적·불변의 개념이 아니라, 시대·문화·사회적 맥락에 따라 달라지는 동태적 개념임."
  },
  {
    "id": "hr_ch4_q3",
    "chapter": 4,
    "question": "브래드쇼가 제시한 욕구의 분류에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "규범적 욕구는 시대와 기술 가치변화에 따른 변화를 빠르게 포착 반영할 수 있음",
      "인지적 욕구는 클라이언트의 욕구를 가장 잘 대표하는 정확한 욕구임",
      "표출적 욕구는 지역주민의 진정한 욕구 수준보다 낮게 평가되는 문제가 있음",
      "상대적 욕구는 유사한 지역사회나 지역에 존재하는 서비스 수준의 차이로 측정함"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ① 규범적 욕구는 시대와 기술 가치변화에 따른 변화를 빠르게 포착 반영할 수 있음】 규범적 욕구(normative need)는 전문가가 표준(규범)에 근거하여 규정하는 욕구로, 전문가의 판단에 의존하기 때문에 시대와 기술·가치 변화를 빠르게 반영하기 '어렵다'는 단점이 있음. '빠르게 포착 반영할 수 있음'은 잘못된 설명임."
  },
  {
    "id": "hr_ch4_q4",
    "chapter": 4,
    "question": "4단계 문제 분석 단계 중 1단계 '공백 찾기'에 대한 설명으로 옳은 것은?",
    "options": [
      "현재 서비스가 문제를 해결하는 데 부족함을 입증하는 단계",
      "현재 상황(as-is)과 이상적인 상황(to-be) 사이에 존재하는 틈새를 파악하는 단계",
      "문제 해결을 위해 지역사회를 동원하는 단계",
      "공백의 원인을 찾는 단계"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 현재 상황(as-is)과 이상적인 상황(to-be) 사이에 존재하는 틈새를 파악하는 단계】 문제 분석 4단계: 1단계=공백이나 결함 찾기(현실과 이상의 틈새 파악), 2단계=공백이나 결함에 대한 증거자료 수집, 3단계=공백이나 결함의 원인 찾기, 4단계=문제 해결을 위해 지역사회 동원하기. ③은 4단계, ④는 3단계에 해당함."
  },
  {
    "id": "hr_ch4_q5",
    "chapter": 4,
    "question": "Bradshaw가 제시한 욕구 분류 중 '규범적 욕구'에 대한 설명으로 옳은 것은?",
    "options": [
      "클라이언트가 직접 인지하는 욕구로 가장 정확하다",
      "전문가에 의해 제시되는 욕구로 시대 변화를 빠르게 반영하기 어렵다",
      "서비스 대기자 명단을 통해 파악되는 욕구이다",
      "타 지역과의 비교를 통해 측정되는 욕구이다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 전문가에 의해 제시되는 욕구로 시대 변화를 빠르게 반영하기 어렵다】 Bradshaw 욕구 4분류: ①규범적 욕구=전문가에 의해 규정, ②인지적 욕구=클라이언트가 직접 느끼는 가장 정확한 욕구, ③표출적 욕구=서비스 대기자 명단으로 파악, ④상대적 욕구=타 지역과의 비교로 측정."
  },
  {
    "id": "hr_ch4_q6",
    "chapter": 4,
    "question": "Bradshaw의 욕구 분류 중 '인지적 욕구'의 특징으로 옳은 것은?",
    "options": [
      "전문가가 표준에 근거하여 규정하는 욕구이다",
      "당사자인 클라이언트가 자신의 욕구로 느끼는 것으로 가장 정확하다",
      "서비스 이용 대기자 수로 파악된다",
      "유사 지역사회와의 서비스 수준 비교로 측정된다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 당사자인 클라이언트가 자신의 욕구로 느끼는 것으로 가장 정확하다】 인지적 욕구(felt need)는 클라이언트 당사자가 직접 자신의 욕구로 인식하는 것으로, 클라이언트의 욕구를 가장 잘 대표하는 정확한 욕구임."
  },
  {
    "id": "hr_ch4_q7",
    "chapter": 4,
    "question": "Bradshaw의 욕구 분류 중 '표출적 욕구'에 대한 설명으로 옳은 것은?",
    "options": [
      "전문가의 판단에 의해 규정된다",
      "당사자가 주관적으로 느끼는 욕구이다",
      "서비스에 대한 요구로 대기자 명단을 통해 파악되며 실제 욕구보다 낮게 평가되는 경향이 있다",
      "타 지역과의 비교를 통해 나타난다"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 서비스에 대한 요구로 대기자 명단을 통해 파악되며 실제 욕구보다 낮게 평가되는 경향이 있다】 표출적 욕구(expressed need)는 기관의 서비스 이용과 대기자 수요라는 형태로 표현된 욕구임. 서비스를 원하지 않거나 접근하지 않는 사람들의 욕구는 반영되지 않아 실제 욕구보다 낮게 평가되는 문제가 있음."
  },
  {
    "id": "hr_ch4_q8",
    "chapter": 4,
    "question": "욕구사정 방법 중 '포커스 그룹 인터뷰(FGI)'의 장점은?",
    "options": [
      "많은 사람의 의견을 한 번에 수집할 수 있다",
      "집단 역동성을 이해하고 중요한 정보를 가진 대상을 선별하여 심층 파악이 가능하다",
      "전문가의 판단을 반영하는 데 유리하다",
      "비용이 가장 적게 든다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 집단 역동성을 이해하고 중요한 정보를 가진 대상을 선별하여 심층 파악이 가능하다】 포커스 그룹 인터뷰(초점집단면접)는 잠재적인 클라이언트 중에서 중요한 정보를 얻을 수 있는 대상을 선별하여 집단을 구성하고 면접을 진행하는 질적 조사 방법임. 집단 역동성을 활용한 심층 정보 수집이 강점임."
  },
  {
    "id": "hr_ch4_q9",
    "chapter": 4,
    "question": "욕구(needs)와 원츠(wants)의 차이를 옳게 설명한 것은?",
    "options": [
      "원츠는 사회적 욕구이고 니즈는 개인적 욕구이다",
      "니즈(needs)는 프로그램의 개입 대상이 되는 사회적 욕구이고 원츠는 개인적 욕망으로 충족 대상이 아니다",
      "니즈와 원츠는 동일한 개념이다",
      "원츠가 니즈보다 더 우선시되어야 한다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 니즈(needs)는 프로그램의 개입 대상이 되는 사회적 욕구이고 원츠는 개인적 욕망으로 충족 대상이 아니다】 프로그램 기획서 작성 시 니즈(needs)를 사용하는 이유는 클라이언트의 권리 차원에서 사회적 적극 개입의 필요성을 부각시키기 위함임. 원츠(wants)는 개인적 욕망으로 프로그램의 개입 대상이 아님."
  },
  {
    "id": "hr_ch4_q10",
    "chapter": 4,
    "question": "Maslow 욕구 단계 중 '안전의 욕구'에 해당하는 사회복지 서비스는?",
    "options": [
      "직업상담 및 평생교육 프로그램",
      "취업지원 프로그램",
      "쉼터 그룹홈 아동 노인·보호전문기관 서비스",
      "정신건강 상담 서비스"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 쉼터 그룹홈 아동 노인·보호전문기관 서비스】 Maslow 욕구 5단계와 서비스: ①생리적 욕구=식사배달·의료·가사·가정간호·이동목욕, ②안전의 욕구=쉼터·그룹홈·안부전화·보호전문기관, ③사회적 욕구=부모교육·부부상담·가정봉사원파견, ④존경의 욕구=정신건강상담·취업지원프로그램, ⑤자아실현의 욕구=직업상담·청소년상담·평생교육프로그램."
  },
  {
    "id": "hr_ch4_q11",
    "chapter": 4,
    "question": "욕구조사에서 '델파이(Delphi) 기법'에 대한 설명으로 옳은 것은?",
    "options": [
      "클라이언트 당사자를 1:1로 면접하는 방법",
      "여러 전문가의 의견을 반복적으로 수집·교환하여 합의를 도출하는 방법",
      "서비스 대기자 명단을 활용하는 방법",
      "현장을 직접 방문하여 행동을 관찰하는 방법"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 여러 전문가의 의견을 반복적으로 수집·교환하여 합의를 도출하는 방법】 델파이 기법은 여러 전문가의 의견을 되풀이해 모으고 교환하고 발전시켜 의견을 종합하는 양적 조사 방법임. ①은 개별면접, ③은 표출적 욕구 파악 방법, ④는 관찰법에 대한 설명임."
  },
  {
    "id": "hr_ch4_q12",
    "chapter": 4,
    "question": "문제 분석에서 '공백이나 결함의 증거자료 수집' 단계(2단계)에 포함되지 않는 것은?",
    "options": [
      "기존 통계 및 기관 자료 활용",
      "포커스 그룹 및 전문가 의견 수집",
      "문제가 해결되지 않았을 때의 피해 심각성 확인",
      "지역사회 동원 방법 결정"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 지역사회 동원 방법 결정】 지역사회 동원 방법 결정은 4단계(문제 해결을 위해 지역사회 동원하기)에 해당함. 2단계 '증거자료 수집'에는 기존 통계·기관 자료 활용, 포커스 그룹·전문가 의견 수집, 문제 해결되지 않았을 때의 피해 심각성 확인 등이 포함됨."
  },
  {
    "id": "hr_ch4_q13",
    "chapter": 4,
    "question": "'사회문제의 원인'에 초점을 맞추는 것이 중요한 이유로 가장 적절한 것은?",
    "options": [
      "원인 파악은 보고서 작성에만 필요하다",
      "어떤 원인에 초점을 맞추느냐에 따라 프로그램의 유형과 방향성이 결정된다",
      "원인을 알면 예산 확보가 쉬워진다",
      "원인 분석은 평가 단계에서 수행한다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 어떤 원인에 초점을 맞추느냐에 따라 프로그램의 유형과 방향성이 결정된다】 문제의 원인에 대한 이해는 프로그램의 개입 방향을 결정하는 핵심 요소임. 같은 사회문제라도 어떤 원인에 초점을 맞추느냐에 따라 전혀 다른 유형의 프로그램이 개발됨."
  },
  {
    "id": "hr_ch4_q14",
    "chapter": 4,
    "question": "욕구사정 조사의 필요성으로 옳지 않은 것은?",
    "options": [
      "지역사회의 문제에 대한 개입 여부를 결정하기 위해",
      "새로운 프로그램 개발의 정당성을 확인하기 위해",
      "기관 사회복지사의 급여 수준을 결정하기 위해",
      "클라이언트의 서비스 접근 장애요인을 확인하기 위해"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 기관 사회복지사의 급여 수준을 결정하기 위해】 욕구사정 조사의 필요성: ①문제 개입 여부 결정, ②새 프로그램 개발 정당성 확인, ④클라이언트 서비스 접근 장애요인 확인 등. 사회복지사의 급여 수준은 욕구사정과 무관함."
  },
  {
    "id": "hr_ch4_q15",
    "chapter": 4,
    "question": "다음 중 Maslow의 욕구 5단계를 하위에서 상위 순서로 올바르게 나열한 것은?",
    "options": [
      "생리적 → 안전 → 사회적 → 존경 → 자아실현",
      "안전 → 생리적 → 사회적 → 존경 → 자아실현",
      "생리적 → 사회적 → 안전 → 존경 → 자아실현",
      "사회적 → 생리적 → 안전 → 자아실현 → 존경"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ① 생리적 → 안전 → 사회적 → 존경 → 자아실현】 Maslow의 욕구 위계: 1단계 생리적 욕구(가장 기본적), 2단계 안전의 욕구, 3단계 사회적 욕구(소속·애정), 4단계 존경의 욕구, 5단계 자아실현의 욕구(최상위)."
  },
  {
    "id": "hr_ch4_q16",
    "chapter": 4,
    "question": "프로그램 기획서 작성 시 '개인 문제'보다 '욕구'라는 용어를 사용하는 이유로 옳은 것은?",
    "options": [
      "욕구라는 단어가 더 전문적으로 들리기 때문에",
      "클라이언트의 권리 차원에서 사회적 적극 개입의 필요성을 더 부각시키기 위해",
      "욕구는 개인의 책임을 강조하는 개념이기 때문에",
      "정부 보고서에서 요구하는 용어이기 때문에"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 클라이언트의 권리 차원에서 사회적 적극 개입의 필요성을 더 부각시키기 위해】 '개인 문제' 대신 '욕구'를 사용하면 개인의 책임이 아니라 사회가 충족시켜야 할 권리의 관점에서 접근하게 되어, 사회적·집단적 개입의 정당성과 필요성을 강조할 수 있음."
  },
  {
    "id": "hr_ch4_q17",
    "chapter": 4,
    "question": "욕구의 개념 및 특성으로 알맞지 않은 것은?",
    "options": [
      "개인의 결핍을 충족하기 위하여 필요로 하는 상태나 상황",
      "현재의 상태와 바람직한 상태 사이에 존재하는 격차나 조건",
      "상대적이고 탄력적이며 시대에 따라 변화한다",
      "똑같은 상황에서 개인들이 느끼는 욕구는 거의 차이가 없다"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 똑같은 상황에서 개인들이 느끼는 욕구는 거의 차이가 없다】 똑같은 상황에 처해 있더라도 개인 간 욕구의 차이는 다르게 표출됨. 욕구는 개인의 주관적 인식에 따라 다르게 나타나는 상대적이고 탄력적인 개념임."
  },
  {
    "id": "hr_ch4_q18",
    "chapter": 4,
    "question": "매슬로우의 욕구 5단계를 잘못 연결한 것을 찾으시오",
    "options": [
      "생리적 욕구 – 식사배달, 의료, 가사, 가정간호, 이동목욕, 주거환경 서비스",
      "안전의 욕구 – 쉼터, 그룹홈, 안부전화, 보호전문기관",
      "사회적 욕구 – 부모교육, 부부상담, 가정봉사원 파견",
      "자아실현의 욕구 – 정신건강 상담 서비스, 취업지원 프로그램"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 자아실현의 욕구 – 정신건강 상담 서비스, 취업지원 프로그램】 정신건강 상담 서비스와 취업지원 프로그램은 존경의 욕구(4단계)에 해당함. 자아실현의 욕구(5단계)에 해당하는 서비스는 직업상담, 청소년상담, 평생교육 프로그램임."
  },
  {
    "id": "hr_ch4_q19",
    "chapter": 4,
    "question": "브래드쇼의 4가지 욕구가 아닌 것은?",
    "options": [
      "규범적 욕구 – 전문가에 의한 규정",
      "인지적 욕구 – 클라이언트로부터의 정보",
      "표출적 욕구 – 클라이언트로부터의 요청",
      "상대적 욕구 – 타지역의 서비스 양과 수준의 비교"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 표출적 욕구 – 클라이언트로부터의 요청】 표출적 욕구(expressed need)는 클라이언트의 개인적 요청이 아니라 기관의 서비스 이용과 대기자 수요라는 형태로 표현된 욕구임. '클라이언트로부터의 정보'는 인지적 욕구에 대한 설명임."
  },
  {
    "id": "hr_ch4_q20",
    "chapter": 4,
    "question": "규범적 욕구가 있는 대상 중에서 욕구의 강도와 표현적 욕구의 표출 정도에 따라 욕구를 분석하였다. 틀린 것은?",
    "options": [
      "최우선 집단 – 규범적 욕구 강함 + 표현적 욕구 강함",
      "우선적 집단 – 규범적 욕구 강함 + 표현적 욕구 높음",
      "잠재적 집단 – 규범적 욕구 낮음 + 표현적 욕구 낮음",
      "비클라이언트집단 – 규범적 욕구 낮음 + 표현적 욕구 낮음"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 잠재적 집단 – 규범적 욕구 낮음 + 표현적 욕구 낮음】 잠재적 집단은 규범적 욕구나 표현적 욕구가 높은 수준이거나, 표현적 욕구만 현저히 낮은 경우(복지기관 불신, 낮은 인지도 등)임. 규범적 욕구가 강하지만 표현적 욕구가 낮은 경우가 잠재적 집단에 해당함."
  },
  {
    "id": "hr_ch4_q21",
    "chapter": 4,
    "question": "욕구사정의 필요성 중 적합하지 않은 것은?",
    "options": [
      "문제의 개입여부를 결정하기 위해",
      "새로운 프로그램 개발의 정당성을 확인하기 위해",
      "클라이언트가 서비스에 접근할 때 장애요인이 무엇인지 확인하기 위해",
      "규범적 욕구가 낮은 집단의 욕구를 끌어올리기 위해"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 규범적 욕구가 낮은 집단의 욕구를 끌어올리기 위해】 규범적 욕구가 낮은 집단의 경우 서비스 제공이 불필요한 집단일 가능성이 높으므로 욕구사정 자체가 불필요함. 욕구사정은 서비스 필요성과 정당성을 확인하고 개입 방향을 결정하기 위해 실시함."
  },
  {
    "id": "hr_ch4_q22",
    "chapter": 4,
    "question": "욕구사정의 방법에는 양적조사와 질적 조사가 있다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O (맞다)】 욕구사정 방법은 양적조사(설문조사, 델파이기법, 2차자료 분석)와 질적조사(초점집단면접, 개별면접, 관찰법)로 구분됨."
  },
  {
    "id": "hr_ch4_q23",
    "chapter": 4,
    "question": "양적 조사의 종류에는 설문조사, 델파이기법, 2차자료 분석이 있다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O (맞다)】 양적 조사의 종류: 설문조사, 델파이기법(전문가 의견 반복 수렴), 2차자료 분석(기존 통계·기관 자료 활용)."
  },
  {
    "id": "hr_ch4_q24",
    "chapter": 4,
    "question": "질적 조사의 종류에는 초점 집단면접, 지역사회 대상 공개 토론회, 개별 면접 등이 있다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X (틀리다)】 질적 조사의 종류는 초점집단면접(FGI), 개별면접, 관찰법임. '지역사회 대상 공개 토론회'는 질적 조사 종류에 포함되지 않음."
  },
  {
    "id": "hr_ch4_q25",
    "chapter": 4,
    "question": "욕구조사를 진행하는 단계는 1.범위설정 → 2.정보명료화 → 3.연구방법설정 → 4.활용가능한자료의 확인 → 5.자료수집과 분석 → 6.욕구조사보고서작성 의 순서이다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X (틀리다)】 올바른 욕구조사 단계 순서: 1.범위설정 → 2.정보명료화 → 3.활용가능한 자료의 확인(기관, 초점집단면접, 공공기관, 도서관, 인터넷) → 4.연구방법설정(조사설계: 과정, 대상, 변수, 조사도구, 타당도) → 5.자료수집과 분석 → 6.욕구조사 보고서작성. 3단계와 4단계의 순서가 뒤바뀌어 있어 틀림."
  },
  {
    "id": "hr_ch5_q1",
    "chapter": 5,
    "question": "프로그램 목적에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "프로그램을 통해 성취하고자 하는 포괄적인 형태의 성취 수준에 관한 추상적인 기술임",
      "실현 가능하고 결과 중심적인 하위의 세부 목표들에 대한 상위 개념을 의미함",
      "목적은 기관의 소명이나 헌신과 일치해야 함",
      "프로그램이 변화시키려고 하는 상황이나 문제에 대한 특정한 기준을 의미함"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 프로그램이 변화시키려고 하는 상황이나 문제에 대한 특정한 기준을 의미함】 ④는 목적(goal)이 아닌 목표(objective)에 대한 설명임. 목적은 포괄적이고 추상적인 기술이며, 목표는 목적을 달성하기 위한 구체적이고 측정 가능한 기준임."
  },
  {
    "id": "hr_ch5_q2",
    "chapter": 5,
    "question": "성과목표 설정의 원칙에 해당하지 않는 것은?",
    "options": [
      "구체적이어야 한다",
      "측정할 수 있어야 한다",
      "시간제한이 표시되어야 한다",
      "과정 지향적이어야 한다"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 과정 지향적이어야 한다】 SMART 원칙: ①Specific(구체적), ②Measurable(측정가능), ③Achievable(성취가능), ④Result-oriented(결과지향적), ⑤Time-Bounded(시간제한). '과정 지향적'이 아니라 '결과 지향적(Result-oriented)'이어야 함."
  },
  {
    "id": "hr_ch5_q3",
    "chapter": 5,
    "question": "성과목표(outcome objective)의 주요 구성 요소가 아닌 것은?",
    "options": [
      "누가(who): 대상",
      "어떻게(how): 도구와 방법",
      "무엇을(what): 문제와 변화 내용",
      "얼마에(how much): 예산"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 얼마에(how much): 예산】 성과목표의 주요 구성 요소는 누가(who: 대상), 어떻게(how: 도구와 방법), 무엇을(what: 문제와 변화 내용), 한다(do: 방향) 4가지임. '얼마에(예산)'는 구성 요소에 해당하지 않음."
  },
  {
    "id": "hr_ch5_q4",
    "chapter": 5,
    "question": "다음 중 SMART 원칙에 맞게 개선된 성과목표는?",
    "options": [
      "결혼이주여성이 자조모임에 참여하여 평안한 마음을 갖는다",
      "결혼이주여성이 자조모임에 참여하여 스트레스가 완화된다",
      "사회복지사가 클라이언트에게 좋은 서비스를 제공한다",
      "지역아동센터 아동들이 문화탐방을 한다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 결혼이주여성이 자조모임에 참여하여 스트레스가 완화된다】 ①의 '평안한 마음'은 추상적이어서 SMART의 Specific(구체성) 원칙에 부합하지 않음. ②의 '스트레스가 완화된다'는 구체적이고 측정 가능한 변화를 표현함. ③은 주체가 사회복지사(클라이언트가 아님), ④는 변화 내용(what)이 없음."
  },
  {
    "id": "hr_ch5_q5",
    "chapter": 5,
    "question": "산출목표(output objective)의 특징으로 옳은 것은?",
    "options": [
      "클라이언트의 태도·지식·기술 변화를 나타낸다",
      "프로그램 활동이 종료되었을 때 도출되는 산출물의 양을 나타낸다",
      "추상적인 개념으로 측정이 어렵다",
      "장기적인 사회구조 변화를 목표로 한다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 프로그램 활동이 종료되었을 때 도출되는 산출물의 양을 나타낸다】 산출목표는 성과목표 달성에 기여하는 수단적 성격의 목표로, 참여자 수·횟수·시간 등 활동의 직접적 생산물의 양을 나타냄. ①은 성과목표, ③은 목적, ④는 성과목표의 장기성과에 해당함."
  },
  {
    "id": "hr_ch5_q6",
    "chapter": 5,
    "question": "프로그램 목표의 역할로 옳지 않은 것은?",
    "options": [
      "프로그램 기획자에게 구성 방향을 제시한다",
      "프로그램 실천가에게 행동 지침을 제공한다",
      "프로그램 평가의 기준을 제공한다",
      "기관의 인력 충원 계획을 수립한다"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 기관의 인력 충원 계획을 수립한다】 프로그램 목표의 3가지 역할: ①기획자에게 구성 방향 제시, ②실천가에게 행동 지침 제공, ③프로그램 평가의 기준 제공. 기관의 인력 충원 계획 수립은 목표의 역할이 아님."
  },
  {
    "id": "hr_ch5_q7",
    "chapter": 5,
    "question": "다음 성과목표를 분석할 때 '어떻게(how)'에 해당하는 부분은? '단기쉼터이용 청소년들이 1년 동안 직업체험 프로그램 참여를 통해 진로성숙도가 향상된다'",
    "options": [
      "단기쉼터이용 청소년들이",
      "직업체험 프로그램 참여를 통해",
      "진로성숙도가",
      "향상된다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 직업체험 프로그램 참여를 통해】 성과목표 구성 요소 분석: who(누가)=단기쉼터이용 청소년들이, how(어떻게)=직업체험 프로그램 참여를 통해, what(무엇을)=진로성숙도가, do(한다)=향상된다."
  },
  {
    "id": "hr_ch5_q8",
    "chapter": 5,
    "question": "'Achievable(성취 가능성)'에 대한 설명으로 옳은 것은?",
    "options": [
      "모든 가능한 성과를 포괄적으로 담아야 한다",
      "프로그램은 철저히 현실에 기반을 두어야 하며, 실행 불가능한 목표를 세우면 안 된다",
      "성취 가능성은 예산 규모에 따라서만 결정된다",
      "이상적인 목표를 설정해야 한다"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 프로그램은 철저히 현실에 기반을 두어야 하며, 실행 불가능한 목표를 세우면 안 된다】 SMART의 Achievable은 목표가 현실에 기반하여 실제로 달성 가능한 것이어야 함을 의미함. 이상적이더라도 실행 불가능한 목표는 적절하지 않음."
  },
  {
    "id": "hr_ch5_q9",
    "chapter": 5,
    "question": "프로그램의 목적과 목표의 설명 중 틀린 것을 고르시오.",
    "options": [
      "목적은 포괄적이고 추상적인 기술이다.",
      "목적은 목표의 하위개념이다.",
      "목표는 구체적인 개념이다.",
      "목표는 실현가능하고 측정 가능하여야 한다."
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 목적은 목표의 하위개념이다.】 목적(goal)은 목표(objective)의 상위개념이고, 목표는 목적의 하위개념임. 목적은 포괄적이고 추상적인 방향을 제시하며, 목표는 목적을 달성하기 위한 구체적이고 측정 가능한 기준임."
  },
  {
    "id": "hr_ch5_q10",
    "chapter": 5,
    "question": "프로그램 목표의 역할 중 해당하지 않는 것을 고르시오.",
    "options": [
      "기획자에게 구성방향을 제시한다",
      "실천가에게 행동지침을 제공한다",
      "클라이언트의 욕구를 파악한다",
      "프로그램 평가의 기준을 제공한다"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 클라이언트의 욕구를 파악한다】 클라이언트의 욕구를 파악하는 것은 프로그램 목표의 역할이 아니라 욕구사정(needs assessment) 단계에서 수행하는 활동임. 목표의 역할은 기획자에게 방향 제시, 실천가에게 지침 제공, 평가 기준 제공 3가지임."
  },
  {
    "id": "hr_ch5_q11",
    "chapter": 5,
    "question": "프로그램 목표의 위계는 설립이념 - 목적 - 성과목표 - 산출목표 - 활동의 순서이다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O (맞다)】 프로그램 목표의 위계(상위→하위): 설립이념 → 목적(goal) → 성과목표(outcome objective) → 산출목표(output objective) → 활동."
  },
  {
    "id": "hr_ch5_q12",
    "chapter": 5,
    "question": "산출/성과 기준으로는 산출목표와 성과목표가 있다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O (맞다)】 프로그램 목표의 유형은 크게 두 가지 기준으로 분류됨: ①서비스의 직/간접 제공 기준 → 직접서비스목표/간접서비스목표, ②산출/성과 기준 → 산출목표(활동의 직접 생산물)/성과목표(변화 정도)."
  },
  {
    "id": "hr_ch5_q13",
    "chapter": 5,
    "question": "서비스의 직/간접 제공 기준으로는 직접 서비스 목표와 행정 목표가 있다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O (맞다)】 서비스의 직/간접 제공 기준에 따른 목표 유형: 직접서비스목표(클라이언트에게 직접 서비스를 제공)와 행정목표(간접서비스목표, 프로그램 운영·관리 지원)."
  },
  {
    "id": "hr_ch5_q14",
    "chapter": 5,
    "question": "성과목표 설정의 원칙(SMART)이 아닌 것은?",
    "options": [
      "구체적이어야 한다",
      "측정할 수 있어야 한다",
      "미래 지향적이어야 한다",
      "시간 제한이 표시되어야 한다"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 미래 지향적이어야 한다】 SMART 원칙: ①Specific(구체적), ②Measurable(측정가능), ③Achievable(성취가능), ④Result-oriented(결과지향적), ⑤Time-Bounded(시간제한). '미래 지향적'은 SMART 원칙에 없으며, 올바른 항목은 '결과 지향적(Result-oriented)'임."
  },
  {
    "id": "hr_ch5_q15",
    "chapter": 5,
    "question": "다음 성과목표에서 누락되어 있는 요소는 무엇일까? '학교 밖 청소년들이 사전·사후검사를 통해 자존감이 20% 향상되었다.'",
    "options": [
      "대상",
      "도구",
      "문제",
      "방향"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 도구】 성과목표 구성 요소 분석: who(대상)=학교 밖 청소년들이(✓), how(도구/방법)=누락(✗, '사전·사후검사'는 측정방법이지 개입 도구가 아님), what(문제)=자존감이(✓), do(방향)=향상되었다(✓). 실제 개입 활동이나 도구(예: 자기주도 학습을 통해)가 빠져 있음."
  },
  {
    "id": "hr_ch5_q16",
    "chapter": 5,
    "question": "다음 예에서 제시하는 성과목표에 적합한 산출목표는 무엇일까? 성과목표: 65세 이상 독거노인이 지역문화축제 기획에 참여하여 우울이 감소된다.",
    "options": [
      "65세 이상 독거노인이 지역문화축제 홍보활동을 통해 불안이 감소된다.",
      "65세 이상 독거노인이 문화관광 해설사 교육에 10회 참여한다.",
      "65세 이상 독거노인이 지역사회에 봉사활동을 5회 참여한다.",
      "65세 미만 독거노인이 문화체험 부스를 운영을 위해 10회 교육프로그램을 참여한다."
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 65세 이상 독거노인이 문화관광 해설사 교육에 10회 참여한다.】 산출목표는 성과목표 달성에 기여하는 구체적인 활동량(횟수·인원 등)을 수치화한 목표임. ②는 성과목표의 '지역문화축제 기획 참여'와 연결되는 구체적 활동을 횟수로 제시하여 적합함. ①은 다른 성과목표(불안), ③은 축제 기획과 무관, ④는 대상 연령이 다름."
  },
  {
    "id": "hr_ch6_q1",
    "chapter": 6,
    "question": "다음은 무엇에 대한 설명인가?\n\"이것은 우리가 어떻게 행동해야 하는가, 우리가 어떻게 살아가야만 하는가에 대한 도덕적 판단을 의미한다.\"",
    "options": ["윤리", "문화", "과학", "이성"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①윤리】 윤리학은 '우리가 어떻게 행동해야 하는가, 어떻게 살아가야만 하는가'에 대한 도덕적 판단을 다루는 학문이다. 행위와 의무에 대한 도덕적 판단(어떻게 행동해야 하는가)과 가치·미덕에 대한 도덕적 판단(올바른 삶, 좋은 삶에 대한 질문)이 윤리학의 핵심 질문이다."
  },
  {
    "id": "hr_ch6_q2",
    "chapter": 6,
    "question": "다음 중 윤리 혹은 윤리학(ethics)의 어원으로, 사람들이 가지고 있는 습관이나 관습 혹은 인간의 정신 상태나 마음가짐을 의미하는 것은 무엇인가?",
    "options": ["파토스(pathos)", "로고스(logos)", "에토스(ethos)", "피지스(physis)"],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③에토스(ethos)】 윤리학(Ethics)의 어원은 그리스어 '에토스(ethos)'로, 습관·관습·품성·마음가짐 등을 의미한다. ①파토스(pathos)는 감정·정서, ②로고스(logos)는 이성·말, ④피지스(physis)는 자연을 의미한다."
  },
  {
    "id": "hr_ch6_q3",
    "chapter": 6,
    "question": "다음 중 아리스토텔레스가 인간의 목적으로 제시한 것은 무엇인가?",
    "options": ["구원", "의무", "이익", "행복"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④행복】 아리스토텔레스는 목적론적 윤리관에서 세상의 모든 존재는 고유한 목적을 가지며, 인간의 궁극적인 목적은 '행복(에우다이모니아, 그 자체로 좋은 삶)'이라고 제시하였다. 구원은 기독교 윤리, 의무는 칸트의 의무론에 해당한다."
  },
  {
    "id": "hr_ch6_q4",
    "chapter": 6,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n벤담은 쾌락이나 행복을 가져다 주는 것이 '선'이라 주장하였다. ( )",
    "options": ["○ (옳다)", "X (틀리다)"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ○(옳다)】 벤담(Jeremy Bentham)은 쾌락의 양을 기준으로 도덕성을 판단하며, 쾌락이나 행복을 가져다 주는 것을 '선(善)'으로, 고통을 가져다 주는 것을 '악(惡)'으로 정의하였다. 쾌락의 총량이 고통의 총량보다 많게 하는 것이 도덕의 최고 목적이다."
  },
  {
    "id": "hr_ch6_q5",
    "chapter": 6,
    "question": "다음 중 공리주의의 도덕법칙은 무엇인가?",
    "options": ["절대적 도덕법칙을 따르는 것", "쾌락의 총량이 많게 하는 것", "보편적 도덕법칙을 따르는 것", "선의지에 의해 행위하는 것"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②쾌락의 총량이 많게 하는 것】 공리주의(Utilitarianism)의 도덕법칙은 '최대 다수의 최대 행복'을 추구하는 것으로, 쾌락의 총량이 고통의 총량보다 많게 하는 것이 도덕의 최고 목적이다(벤담). ①③절대적·보편적 도덕법칙과 ④선의지는 칸트의 의무론에 해당한다."
  },
  {
    "id": "hr_ch6_q6",
    "chapter": 6,
    "question": "다음 중 칸트의 실천이성에 해당하는 것은 무엇인가?",
    "options": ["인간은 무엇을 알 수 있는가?", "인간은 무엇을 바랄 수 있는가?", "인간은 무엇을 해야 하는가?", "인간은 무엇을 가져야 하는가?"],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③인간은 무엇을 해야 하는가?】 칸트는 이성을 세 영역으로 구분하였다: ①순수이성(인간은 무엇을 알 수 있는가?), ③실천이성(인간은 무엇을 해야 하는가? → 도덕적 행위의 문제), ②판단력(인간은 무엇을 바랄 수 있는가?). 실천이성은 이성적 존재인 인간이 따라야 할 보편적 도덕 법칙(정언 명령)을 다룬다."
  },
  {
    "id": "hr_ch7_q1",
    "chapter": 7,
    "question": "사회복지 프로그램 계획서를 공모하는 기관 중 가장 규모가 크고 대표적인 기관은?",
    "options": [
      "아름다운재단",
      "사회복지공동모금회",
      "아산사회복지재단",
      "서울시 사회복지기금"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 사회복지공동모금회】 공모기관의 유형에는 사회복지공동모금회(가장 규모가 크고 대표적), 민간 복지재단(NGO: 아름다운재단·초록우산어린이재단·월드비전 등), 기업 기반 재단(아산사회복지재단·이랜드복지재단 등), 광역 및 기초 지방자치단체(서울시 사회복지기금 지원사업 등)가 있다."
  },
  {
    "id": "hr_ch7_q2",
    "chapter": 7,
    "question": "사회복지공동모금회의 배분사업 종류로 옳지 않은 것은?",
    "options": [
      "신청사업",
      "기획사업",
      "긴급지원사업",
      "협약사업"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 협약사업】 사회복지공동모금회의 배분사업 종류는 신청사업, 기획사업, 긴급지원사업, 지정기탁사업의 4가지이다. '협약사업'은 해당하지 않는다."
  },
  {
    "id": "hr_ch7_q3",
    "chapter": 7,
    "question": "사회복지공동모금회 신청사업의 배분한도액(연간)으로 옳은 것은?",
    "options": [
      "1,000만원 이하",
      "2,000만원 이하",
      "3,000만원 이하",
      "5,000만원 이하"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 3,000만원 이하】 사회복지공동모금회 지회 신청사업의 배분한도액은 연간 3,000만원 이하이다."
  },
  {
    "id": "hr_ch7_q4",
    "chapter": 7,
    "question": "프로그램 사업명(이름) 설정에 관한 설명으로 옳지 않은 것은?",
    "options": [
      "사업명은 추진하고자 하는 사업의 내용을 가장 함축적으로 표현하는 상징이다.",
      "사업명은 대상, 목적, 방법의 3요소가 반드시 포함되어야 한다.",
      "사업명은 기획 초기 단계에서 가장 먼저 확정하는 것이 일반적이다.",
      "필요 시 부제로 슬로건이나 별명을 추가할 수 있다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③】 사업명은 기획 단계에서 가안으로 만들어진 후 제안서 제출 직전까지 수정·검토를 통하여 가장 늦게 확정하는 경우가 많다. 초기에 먼저 확정하는 것이 아니다."
  },
  {
    "id": "hr_ch7_q5",
    "chapter": 7,
    "question": "프로그램 사업명에 반드시 포함되어야 하는 3요소를 모두 바르게 나열한 것은?",
    "options": [
      "목적, 예산, 기간",
      "대상, 목적, 방법",
      "대상, 장소, 기간",
      "목적, 방법, 담당자"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ② 대상, 목적, 방법】 사업명에는 대상, 목적, 방법의 3요소가 반드시 포함되어야 한다. 예를 들어 '노숙인(대상)의 자립 지원(목적)을 위한 희망가득 프로그램(방법) 사업'과 같이 작성한다."
  },
  {
    "id": "hr_ch7_q6",
    "chapter": 7,
    "question": "프로그램 사업명 설정 시 유의해야 할 사항으로 옳지 않은 것은?",
    "options": [
      "사업명에 대상, 목적, 방법 중 일부가 생략되어 사업내용을 파악하기 어려운 경우는 피해야 한다.",
      "사업의 내용이나 대상에 대해 사회적 편견이 포함될 소지가 있는 경우는 피해야 한다.",
      "부제 사용 시 사회적 편견이 포함되지 않도록 특히 주의가 필요하다.",
      "사업명은 제안서 제출 전에 가능한 한 초기에 확정하여 일관성을 유지해야 한다."
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④】 사업명은 기획 단계에서 가안으로 먼저 설정하고, 제안서 제출 직전까지 수정·검토 후 가장 늦게 확정하는 경우가 많다. 초기에 미리 확정해야 하는 것이 아니다."
  },
  {
    "id": "hr_ch7_q7",
    "chapter": 7,
    "question": "프로그램 필요성 작성 시 세 부분으로 구분하여 제시하는 내용으로 옳지 않은 것은?",
    "options": [
      "프로그램(사업) 계획 배경",
      "기존 유사 사업과의 차별성",
      "신청 기관의 강점",
      "프로그램 담당 인력의 전문성"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 프로그램 담당 인력의 전문성】 프로그램 필요성 작성 시에는 ① 프로그램(사업) 계획 배경, ② 기존 유사 사업과의 차별성, ③ 신청 기관의 강점의 세 부분으로 구분하여 제시한다."
  },
  {
    "id": "hr_ch7_q8",
    "chapter": 7,
    "question": "프로그램 계획 배경 작성 시 포함되어야 할 내용으로 옳지 않은 것은?",
    "options": [
      "문제의 심각성",
      "핵심참여자의 특성(문제 해결을 위한 참여 의지 포함)",
      "지역사회의 대응 경험(성공 및 실패 사례와 요인)",
      "타 기관 프로그램과 동일한 접근 방식 제시"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④】 계획 배경에는 ①문제의 심각성, ②핵심참여자의 특성, ③지역사회의 대응 경험(성공·실패 사례), ④문제 해결을 위한 새로운 관점과 해당 사업과의 연관성을 포함해야 한다. 타 기관과 동일한 접근 방식을 제시하는 것은 오히려 차별성이 없어 기피해야 할 내용이다."
  },
  {
    "id": "hr_ch7_q9",
    "chapter": 7,
    "question": "기존 유사 사업과의 차별성 서술 시 포함하기 바람직한 내용으로 옳지 않은 것은?",
    "options": [
      "지역사회 내 신청 기관 혹은 타 기관에서 시도한 유사 사업의 성공 및 실패 요인 분석",
      "새로운 관점에 기반한 사업의 필요성 및 기획 의도",
      "기존 유사 사업과의 차별성 부각(참여자 규모, 접근 시기, 새로운 자원 활용 등)",
      "신청 기관의 재정 규모와 법인 설립 연도"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 신청 기관의 재정 규모와 법인 설립 연도】 차별성 서술에는 유사 사업의 성공·실패 요인 분석, 새로운 관점에 기반한 기획 의도, 참여자 규모·접근 시기·새로운 자원 활용·과학적 근거·예상 사회적 영향력 등을 포함하는 것이 바람직하다."
  },
  {
    "id": "hr_ch7_q10",
    "chapter": 7,
    "question": "프로그램 필요성 작성 시 실용적인 팁(tip)으로 옳지 않은 것은?",
    "options": [
      "우선적으로 해당 사회문제 및 문제해결 노력과 관련한 2차 자료를 수집한다.",
      "표, 그래프, 그림, 사진을 적절하게 활용한다.",
      "강조하고 싶은 내용은 밑줄을 활용해도 된다.",
      "출처 표기는 심사 평가에 불리할 수 있으므로 생략하는 것이 좋다."
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④】 프로그램 필요성 작성 시 출처는 반드시 표기해야 한다. 그 밖의 팁으로는 ① 2차 자료 우선 수집, ② 필요한 내용만 제시, ③ 표·그래프·그림·사진 활용, ④ 인터뷰·관찰·기사 발췌문 등 질적 자료 포함, ⑤ 강조 내용에 밑줄 활용 가능 등이 있다."
  },
  {
    "id": "hr_ch7_q11",
    "chapter": 7,
    "question": "프로그램 목적(goal)에 대한 설명으로 옳은 것은?",
    "options": [
      "반드시 측정 가능하고 성취 가능해야 한다.",
      "관념적이고 철학적이며 이상적인 성격을 지닌다.",
      "목표(objective)보다 구체적인 하위 개념이다.",
      "SMART 원칙에 입각하여 작성해야 한다."
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②】 프로그램 목적(goal)은 관념적이고 철학적이며 이상적인 성격을 지니며, 반드시 측정 가능하거나 성취 가능할 필요는 없고, 프로그램의 방향성을 제시한다. 목적은 목표(objective)의 상위 개념이다. SMART 원칙은 목표 작성에 적용된다."
  },
  {
    "id": "hr_ch7_q12",
    "chapter": 7,
    "question": "프로그램 성과목표(outcome objective)에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "인적·물적 노력과 시간을 조직·투여하여 최종적으로 달성하고자 하는 목표를 의미한다.",
      "1년 이내 사업의 경우 단기 성과에 초점을 두어 목표를 설정한다.",
      "SMART 원칙에 입각하여 작성하는 것이 바람직하다.",
      "논리모델에서 프로그램 활동의 직접적인 생산물(실적)을 의미한다."
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④】 논리모델에서 프로그램 활동의 직접적인 생산물(실적)을 의미하는 것은 산출목표(output objective)이다. 성과목표는 참여자의 변화(학습·태도·행동·지위 변화 등)를 의미하며, 산출목표와 구분된다."
  },
  {
    "id": "hr_ch7_q13",
    "chapter": 7,
    "question": "프로그램 산출목표(output objective)에 대한 설명으로 옳은 것은?",
    "options": [
      "참여자의 태도·지식·기술의 변화를 의미한다.",
      "성과목표 달성에 기여하는 수단적 성격의 목표이다.",
      "장기적인 지역사회 변화를 최종 목표로 한다.",
      "SMART 원칙 적용 대상이 아니다."
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②】 산출목표(output objective)는 성과목표 달성에 기여하는 수단적 성격의 목표로, 참여자 몇 명에게 몇 회·시간의 활동을 제공하겠다는 계획을 수치화한 목표이다. 측정 가능한 지표로 제시되어야 하며 일반적으로 사업의 실적으로 제시된다."
  },
  {
    "id": "hr_ch7_q14",
    "chapter": 7,
    "question": "성과목표와 산출목표를 비교한 것으로 옳지 않은 것은?",
    "options": [
      "성과목표는 참여자의 변화에 초점을 두고, 산출목표는 활동의 생산물(실적)에 초점을 둔다.",
      "산출목표는 성과목표의 상위 개념으로 최종 목적에 해당한다.",
      "성과목표는 단기·중기·장기로 구분하여 설정할 수 있다.",
      "산출목표는 참여자 수, 활동 횟수 등 수치화된 지표로 제시된다."
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②】 산출목표는 성과목표의 상위 개념이 아니라, 성과목표 달성에 기여하는 수단적 성격의 하위 목표이다. 성과목표가 최종적으로 달성하고자 하는 목표이며, 산출목표는 이를 위한 활동의 직접적 생산물(실적)을 의미한다."
  },
  {
    "id": "hr_ch7_q15",
    "chapter": 7,
    "question": "다음 중 프로그램 사업명 작성 형식의 예시로 옳은 것은? (대상: 노숙인, 목적: 자립 지원, 방법: 희망가득 프로그램)",
    "options": [
      "희망가득 프로그램: 노숙인 자립 지원의 새로운 패러다임",
      "노숙인의 자립 지원을 위한 희망가득 프로그램 사업",
      "사회적 취약계층의 자립을 돕는 희망가득 프로그램",
      "희망가득 사업을 통한 자립지원 모델 개발"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②】 사업명의 기본 형식은 '①대상의 ②목적을 위한 ③방법 사업'이다. 따라서 '노숙인(대상)의 자립 지원(목적)을 위한 희망가득 프로그램(방법) 사업'이 올바른 형식이다."
  },
  {
    "id": "hr_ch8_q1",
    "chapter": 8,
    "question": "프로그램의 실행시 넓은 의미에서는 실제적으로 실행하기 위해 운영조직을 편성하는 것부터 평가활동까지 일련의 과정 모두를 말한다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 광의의 프로그램 실행 개념은 계획된 프로그램을 실제적으로 실행하기 위해서 운영조직을 편성하는 것에서부터, 실제 프로그램 활동을 실천하고, 그 결과를 기록·정리하여 평가하는 활동에 이르는 일련의 과정을 포괄적으로 의미한다."
  },
  {
    "id": "hr_ch8_q2",
    "chapter": 8,
    "question": "프로그램 실행의 좁은 의미는 활동 내용을 매개로 참여자들을 선정하는 것을 말한다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X】 협의의 프로그램 실행 개념은 해당 프로그램의 활동 내용을 매개로 참여자들과 '직접적으로 활동이 전개되는 과정'을 의미한다. '참여자 선정'이 아닌 참여자들과의 직접적 활동 전개가 핵심이다."
  },
  {
    "id": "hr_ch8_q3",
    "chapter": 8,
    "question": "프로그램 실행의 주요 과업 리스트가 아닌 것은?",
    "options": [
      "모니터링",
      "정보의 수집",
      "홍보 및 참여자 확보",
      "서비스의 질 관리"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번 정보의 수집】 프로그램 실행의 주요 과업은 (1)모니터링, (2)기록 및 정보 관리, (3)홍보 및 참여자 확보, (4)서비스의 질 관리의 네 가지이다. '정보의 수집'이 아니라 '기록 및 정보 관리'가 올바른 표현이다."
  },
  {
    "id": "hr_ch8_q4",
    "chapter": 8,
    "question": "모니터링을 하는 이유가 아닌 것은?",
    "options": [
      "클라이언트를 감시하기 위해",
      "계획한 대로 인적·물적 자원이 적절하게 투입되는지 검토하기 위해",
      "프로그램이 본래의 의도에 맞게 진행되고 있는지 점검하기 위해",
      "프로그램이 의도된 방향에서 벗어나는 것을 경고하기 위해"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  클라이언트를 감시하기 위해】 클라이언트는 감시의 대상이 아니다. 모니터링은 프로그램이 계획대로 잘 진행되고 있는지를 점검하는 것으로, 인적·물적 자원의 적절한 투입 여부 확인, 본래 의도에 맞는 진행 점검, 의도된 방향에서 벗어나는 것을 경고하는 기능을 한다."
  },
  {
    "id": "hr_ch8_q5",
    "chapter": 8,
    "question": "모니터링을 할 때 적절하지 않은 질문은?",
    "options": [
      "원래 의도한 기획 및 설계대로 실행되는가?",
      "지역사회 욕구를 어느 정도 충족하고 있는가?",
      "적합한 대상 집단의 클라이언트에게만 제공되고 있는가?",
      "재원을 제공한 정부 및 단체에 과정을 보고하고 있는가?"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④번 재원을 제공한 정부 및 단체에 과정을 보고하고 있는가?】 모니터링은 프로그램 목표에 대한 성찰·반성의 맥락으로 의도된 방향에서 벗어나는 것을 경고해 주는 기능을 한다. 재원 제공 주체에 대한 보고 여부는 모니터링의 질문 범위에 포함되지 않는다."
  },
  {
    "id": "hr_ch8_q6",
    "chapter": 8,
    "question": "프로그램 실행에 있어 기록은 어떤 역할을 가지고 있는가?",
    "options": [
      "실행에 있어 관례적으로 해 오던 행정절차이다.",
      "갈등이 자주 일어나니 소송을 대비해 과정을 세세히 기록한다.",
      "실행은 동적인 활동이라 과정을 기록하는 역할이 중요하다.",
      "간단하게 표나 그래프로 도식화하여 기록하여야 한다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  실행은 동적인 활동이라 과정을 기록하는 역할이 중요하다.】 사회복지 프로그램에 대한 기록을 통해 프로그램이 제대로 진행되는지 확인하고, 서비스 질 향상을 위한 사례회의, 모니터링, 평가 등을 수행할 수 있다. 프로그램 실행은 동적인 활동이므로, 이를 어떻게 체계적으로 문서화하여 기록물로 변환시킬 것인가가 중요한 역할이다."
  },
  {
    "id": "hr_ch8_q7",
    "chapter": 8,
    "question": "프로그램 실행단계에서 기록의 서식 단계가 아닌 것은?",
    "options": [
      "프로그램 준비단계",
      "프로그램 실행 단계",
      "프로그램 평가 및 종결단계",
      "프로그램 성공사례 단계"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④번 프로그램 성공사례 단계】 프로그램 실행단계의 기록 서식은 ① 프로그램 준비 단계, ② 프로그램 실행 단계, ③ 프로그램 평가 및 종결 단계의 세 단계로 구분된다. '성공사례 단계'는 기록 서식 단계에 포함되지 않는다."
  },
  {
    "id": "hr_ch8_q8",
    "chapter": 8,
    "question": "클라이언트의 정보를 얻는 방법이 아닌 것은?",
    "options": [
      "클라이언트의 진술",
      "사회복지사의 관찰",
      "심리검사 결과",
      "클라이언트를 감시"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④번 클라이언트를 감시】 클라이언트의 정보를 얻는 방법에는 클라이언트의 진술, 클라이언트가 작성한 서류, 사회복지사의 관찰, 심리검사 결과, 클라이언트의 비언어적 행동 등이 있다. 클라이언트는 감시의 대상이 아니다."
  },
  {
    "id": "hr_ch8_q9",
    "chapter": 8,
    "question": "실행의 주요과업 중 홍보에 관한 것 중 옳지 않은 것은?",
    "options": [
      "홍보의 대상은 핵심참여자 및 주변 참여자를 말한다.",
      "홍보하는 대상에 따라 강조점이 달라진다.",
      "과거에는 포스터, 홍보부스, 우편물, 신문, 방송 매체를 주로 이용했다.",
      "문자 메세지로 광고하는 것은 스미싱으로 오해받을 수 있으므로 삼간다."
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④번 문자 메세지로 광고하는 것은 스미싱으로 오해받을 수 있으므로 삼간다.】 현재에는 휴대폰 문자 메시지, 인터넷(SNS 등) 등 다양한 매체를 통해 홍보가 가능하다. 문자 메시지 홍보를 삼가야 한다는 것은 틀린 설명이다."
  },
  {
    "id": "hr_ch8_q10",
    "chapter": 8,
    "question": "실행의 주요과업에서 서비스의 질을 판단하는데 있어 필요한 정보는 유일하게 클라이언트의 만족도 밖에 없다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X】 서비스의 질 관리에 대한 관점은 수요자(클라이언트)의 만족도를 중시하는 분석적 접근방법과, 공급자(제공 인력)의 전문성을 중시하는 인적자원 접근방법이 대표적이다. 클라이언트의 만족도가 핵심적인 지표이나 유일한 기준은 아니다."
  },
  {
    "id": "hr_ch8_q11",
    "chapter": 8,
    "question": "프로그램 실행시 윤리적으로 고려할 사항이 있다. 틀린 것을 고르시오.",
    "options": [
      "자발적 참여와 정보제공에 근거한 동의",
      "익명성과 비밀보장의 원칙",
      "프로그램 실행결과에 대한 비밀보장의 원칙",
      "지도자의 편견 배제"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  프로그램 실행결과에 대한 비밀보장의 원칙】 실행 결과에 대해서는 효과적 성과뿐만 아니라 실패 또한 공개해야 하는 '정직성'이 요구되며, 비밀보장의 원칙을 적용하는 것은 옳지 않다."
  },
  {
    "id": "hr_ch8_q12",
    "chapter": 8,
    "question": "프로그램 실행시 결과를 왜곡할 수 있는 잠재요소에는 어떤 것이 있을까?",
    "options": [
      "클라이언트의 교육 수준 차이",
      "평가절차, 도구, 평가자의 차이",
      "프로그램 세부 활동과 서비스 양의 차이",
      "사회복지사의 전문성과 숙련성 차이"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번 클라이언트의 교육 수준 차이】 토마스와 로스만(1994)이 제시한 왜곡 잠재요소는 사회복지사의 전문성·숙련성 차이, 평가절차·도구·평가자의 차이, 프로그램 세부 활동과 서비스 양의 차이 등이다. 클라이언트의 교육 수준 차이는 왜곡 잠재요소에 해당하지 않는다."
  },
  {
    "id": "hr_ch8_q13",
    "chapter": 8,
    "question": "프로그램 실행 시 결과를 왜곡할 수 있는 잠재 요소에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "프로그램을 운영하는 사회복지사의 전문성과 숙련성에서의 차이",
      "실험적 조건의 구축과 비교 불가능",
      "프로그램의 세부 활동과 서비스 양의 차이",
      "세부 절차와 지침의 일관된 적용"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④번 세부 절차와 지침의 일관된 적용】 왜곡 요소는 '세부 절차와 지침의 통합성 부족' 또는 '정해진 절차와 지침으로부터의 이탈'이다. '일관된 적용'은 왜곡 요소가 아니다."
  },
  {
    "id": "hr_ch8_q14",
    "chapter": 8,
    "question": "프로그램 참여자에는 핵심 참여자와 주변 참여자가 있다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 프로그램 참여자는 핵심 참여자(main participants)와 주변 참여자(sub participants)로 구분할 수 있다."
  },
  {
    "id": "hr_ch8_q15",
    "chapter": 8,
    "question": "핵심 참여자란 성과목표 달성 여부와 직결되는 사람이다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 핵심 참여자(main participants)는 성과목표 달성의 주인공으로서 성과목표 달성 여부와 직결되는 사람이다."
  },
  {
    "id": "hr_ch8_q16",
    "chapter": 8,
    "question": "주변 참여자란 성과목표를 달성하는데 있어 매우 밀접하게 영향을 줄 수 있는 사람이다. ( )",
    "options": [
      "O",
      "X"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 주변 참여자(sub participants)는 성과목표를 달성하는 데 또는 핵심 참여자가 실질적으로 변화하는 데 매우 밀접하게 관여하게 되는 중요한 주변인이다."
  },
  {
    "id": "hr_ch8_q17",
    "chapter": 8,
    "question": "프로그램 참여자 선정과정에서 실제 프로그램을 통해 서비스를 받게 되는 집단은 어떤 집단인가?",
    "options": [
      "일반집단",
      "위험집단",
      "표적집단",
      "클라이언트 집단"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④번 클라이언트 집단】 클라이언트 집단은 실제로 프로그램을 통해 서비스·교육·상담·정보제공 등을 받게 되는 프로그램의 직접 참여자이다."
  },
  {
    "id": "hr_ch8_q18",
    "chapter": 8,
    "question": "프로그램 참여자 선정과정에 대한 설명으로 적절한 것은?",
    "options": [
      "일반 집단 – 프로그램 개발자가 직접적으로 서비스를 제공하고자 의도하는 집단",
      "위험 집단 – 프로그램을 통해 개입하고자 하는 문제에 노출될 위험이 크거나 높은 욕구를 가질 수 있는 인구 집단",
      "표적 집단 – 실제로 프로그램을 통해 서비스, 교육, 상담, 정보 제공 등을 받게 되는 프로그램 직접 참여자",
      "클라이언트 집단 – 해당 문제나 욕구를 가질 수 있다고 판단되는 가장 포괄적인 인구 집단"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번 위험 집단】 위험 집단은 일반 집단 중에서 프로그램을 통해 개입하고자 하는 문제에 특히 노출될 위험이 크거나 높은 욕구를 가질 수 있는 인구집단이다. ①은 표적집단, ③은 클라이언트 집단, ④는 일반집단의 설명이다."
  },
  {
    "id": "hr_ch9_q1",
    "chapter": 9,
    "question": "프로그램 평가의 주요 과정이 아닌 것은?",
    "options": [
      "프로그램 성과 측정을 위한 기준 설정",
      "프로그램 기획, 실행, 결과에 관한 자료 수집 및 분석",
      "프로그램 예산 증액",
      "프로그램 서비스 질 향상 및 의사결정 지원"
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③프로그램 예산 증액】 예산 증액은 평가의 과정이 아니라 평가 결과를 바탕으로 이루어지는 후속 조치에 해당한다. 프로그램 평가의 주요 과정은 ①기준 설정, ②자료 수집·분석, ③서비스 질 향상 및 의사결정 지원이다."
  },
  {
    "id": "hr_ch9_q2",
    "chapter": 9,
    "question": "프로그램 평가 결과가 활용되는 주요 목적이 아닌 것은?",
    "options": [
      "프로그램 개발",
      "프로그램 유지",
      "프로그램 확장",
      "프로그램 축소"
    ],
    "answer": 0,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①프로그램 개발】 프로그램 평가는 이미 개발된 프로그램의 효과성을 평가하는 것이다. 평가 결과에 따라 프로그램을 축소·유지·확장 등을 결정하는 근거로 활용되며, 새로운 프로그램을 개발하는 것은 평가 결과 활용의 주요 목적이 아니다."
  },
  {
    "id": "hr_ch9_q3",
    "chapter": 9,
    "question": "사회복지 프로그램 평가의 이유로 옳지 않은 것은?",
    "options": [
      "합리적 의사결정을 위한 객관적 근거로 활용된다.",
      "사회복지 지식 기반을 확충하는 데 기여한다.",
      "사회복지 프로그램의 책무성을 입증할 수 있다.",
      "평가를 통해 프로그램의 성공을 자동으로 보장한다."
    ],
    "answer": 3,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④평가를 통해 프로그램의 성공을 자동으로 보장한다】 사회복지 프로그램 평가는 합리적 의사결정의 근거를 제공하고, 지식 기반을 확충하며, 책무성을 입증하는 데 도움이 된다. 그러나 평가가 프로그램의 성공을 자동으로 보장하지는 않는다."
  },
  {
    "id": "hr_ch9_q4",
    "chapter": 9,
    "question": "프로그램 평가를 실시해야 하는 이유로 거리가 먼 것은?",
    "options": [
      "프로그램을 제공받은 참여자들의 만족도 결과를 확인하기 위해서이다.",
      "기관평가 시 주관적 사실을 인식하도록 영향력을 행사하기 위해서이다.",
      "프로그램 진행상 발생한 문제점과 개선 방안을 찾기 위해서이다.",
      "효율성 및 효과성을 검증하기 위해서이다."
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②기관평가 시 주관적 사실을 인식하도록 영향력을 행사하기 위해서이다】 프로그램 평가를 실시할 때는 그 근거를 객관적으로 평가하고, 객관적인 사실을 인식하도록 해야 한다. 주관적 사실을 인식하도록 영향력을 행사하는 것은 평가의 목적에 어긋난다."
  },
  {
    "id": "hr_ch9_q5",
    "chapter": 9,
    "question": "프로그램 평가의 역기능적 요소에 대한 설명 중 옳지 않은 것은?",
    "options": [
      "프로그램 관리자 및 담당자가 프로그램에 대해 과도한 효과성을 기대한다.",
      "프로그램에 대한 평가가 전문직의 가치 훼손을 가져온다고 보는 인식이 있다.",
      "프로그램 진행상의 방해와 클라이언트 보호 측면에서 평가에 대해 긍정적인 태도를 보일 수 있다.",
      "프로그램 평가 결과가 인력 및 예산 감축과 프로그램 종결을 위한 자료로 활용되는 것에 대한 두려움이 있다."
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③프로그램 진행상의 방해와 클라이언트 보호 측면에서 평가에 대해 긍정적인 태도를 보일 수 있다】 프로그램 평가가 프로그램 진행상의 방해와 클라이언트 보호 측면에서 '부정적인' 영향을 줄 수 있다는 것이 역기능적 요소이다. '긍정적인 태도'를 보인다는 설명은 틀리다."
  },
  {
    "id": "hr_ch9_q6",
    "chapter": 9,
    "question": "프로그램 평가의 기준에 대한 설명 중 옳지 않은 것은?",
    "options": [
      "노력성(effort): 프로그램 활동 양",
      "효과성(effectiveness): 산출 대비 비용 정도",
      "영향(impact): 사회문제나 클라이언트 욕구 변화에 미친 영향",
      "과정(process): 프로그램 결과 경로"
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 2,
    "explanation": "【정답: ②효과성(effectiveness): 산출 대비 비용 정도】 효과성은 '프로그램 목표 달성 정도'이고, '산출 대비 비용 정도'는 효율성(efficiency)의 정의이다. 7가지 평가 기준: 노력성(활동 양), 효과성(목표 달성), 효율성(산출 대비 비용), 영향(욕구 변화에 미친 영향), 서비스의 질, 과정(결과 경로), 형평성(배분 공평성)."
  },
  {
    "id": "hr_ch9_q7",
    "chapter": 9,
    "question": "프로그램의 평가 기준의 내용에 대한 설명으로 옳은 것은?",
    "options": [
      "효과성은 프로그램을 위해 동원한 자원의 정도와 활동의 양이 어느 정도인가에 대한 평가 기준을 말한다.",
      "노력성은 투입한 인력 및 예산과 함께 프로그램을 수행하면서 전개된 활동의 양이 얼마나 되는지 산출하는 것을 말한다.",
      "효율성은 목표 달성의 총량에 기여한 성취 정도를 측정할 때의 산출 결과를 말한다.",
      "영향은 일반적으로 자원을 최소한 투입하여 효과를 최대한 이끌어 내는 것을 의미한다."
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②노력성은 투입한 인력 및 예산과 함께 프로그램을 수행하면서 전개된 활동의 양이 얼마나 되는지 산출하는 것을 말한다】 ①은 노력성의 설명, ③은 효과성의 설명, ④는 효율성의 설명이다. 각 기준의 정의: 노력성=활동 양, 효과성=목표달성 정도, 효율성=산출 대비 비용, 영향=사회문제/욕구 변화에 미친 영향."
  },
  {
    "id": "hr_ch9_q8",
    "chapter": 9,
    "question": "프로그램 평가 기준의 내용 중 프로그램을 위해 동원한 자원의 정도와 활동의 양이 어느 정도인가에 대한 평가 기준은 무엇인가? (18년 기출문제)",
    "options": [
      "영향",
      "효과성",
      "효율성",
      "노력성"
    ],
    "answer": 3,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 2,
    "explanation": "【정답: ④노력성】 프로그램을 위해 투입한 인력 및 예산과 프로그램 수행으로 전개된 활동의 양을 산출하는 것이 노력성(effort) 기준이다. 노력 기준의 평가에서는 클라이언트 수·특성, 서비스 담당자 활동량, 지출과 자원 활용 등의 자료가 활용된다."
  },
  {
    "id": "hr_ch9_q9",
    "chapter": 9,
    "question": "프로그램 평가의 기준 중 효율성(efficiency)의 평가 기준에 포함되지 않는 것은?",
    "options": [
      "프로그램 목표들을 성취하는 데 부과된 비용",
      "클라이언트의 서비스 경험",
      "다른 프로그램들과 비교한 상대적 비용",
      "프로그램 비용과 편익의 화폐 가치 환산"
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②클라이언트의 서비스 경험】 클라이언트의 서비스 경험(서비스 접촉 수와 빈도, 중도탈락 사례 수 등)은 노력성(effort) 평가의 기준에 해당한다. 효율성 평가 기준에는 ①성취 비용, ③상대적 비용 비교, ④비용과 편익의 화폐 가치 환산, 프로그램 산출물 단위당 비용 등이 포함된다."
  },
  {
    "id": "hr_ch9_q10",
    "chapter": 9,
    "question": "프로그램 평가의 기준에서 제공된 서비스와 성취된 결과 간의 관계를 평가하여 프로그램의 달성 정도를 나타내는 것은 효율성이다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X】 제공된 서비스와 성취된 결과 간의 관계를 평가하여 프로그램의 달성 정도를 나타내는 것은 '효과성(effectiveness)'이다. 효율성(efficiency)은 산출 대비 비용 정도를 평가하는 기준이다."
  },
  {
    "id": "hr_ch9_q11",
    "chapter": 9,
    "question": "프로그램 평가 방법에 따라 구분된 프로그램 평가의 유형을 고르시오.",
    "options": [
      "형성평가",
      "총괄평가",
      "양적평가",
      "외부평가"
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③양적평가】 평가 방법에 따라 양적평가와 질적평가로 구분한다. ①형성평가·②총괄평가는 평가 목적에 따른 구분이며, ④외부평가는 평가 주체에 따른 구분이다."
  },
  {
    "id": "hr_ch9_q12",
    "chapter": 9,
    "question": "형성평가는 프로그램이 종결된 이후 프로그램 결과를 평가하여 프로그램의 성과와 영향을 파악하기 위해 수행되는 평가이다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X】 형성평가(formative evaluation)는 프로그램을 '운영하는 도중에' 수행되는 평가로, 프로그램 진행 과정에서 도출되는 문제점을 발견하여 수정·보완하는 것을 목적으로 한다. 프로그램 종결 이후 성과와 영향을 파악하는 것은 총괄평가(summative evaluation)이다."
  },
  {
    "id": "hr_ch9_q13",
    "chapter": 9,
    "question": "자연스러운 상황에 대한 관찰이나 면접을 통해 귀납적으로 자료를 획득하고 분석하는 평가 방법은? (18년 기출문제)",
    "options": [
      "내부 평가",
      "외부 평가",
      "양적 평가",
      "질적 평가"
    ],
    "answer": 3,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 2,
    "explanation": "【정답: ④질적 평가】 질적 평가는 수량화하지 않은 자연스러운 상황에 대한 관찰이나 면접을 통해 귀납적으로 자료를 획득하고 분석하는 평가 방법이다. 양적 평가는 계량화된 자료와 연역적 분석을 활용한다."
  },
  {
    "id": "hr_ch9_q14",
    "chapter": 9,
    "question": "평가를 위해 수집되는 자료가 주로 계량화 되어있고, 실험조사와 같은 조사 설계를 통해 객관적 자료가 연역적으로 분석되는 평가 방법을 활용한 것은?",
    "options": [
      "효과성 평가",
      "효율성 평가",
      "양적 평가",
      "질적 평가"
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③양적 평가】 양적 평가는 계량화된 자료를 활용하고, 실험조사와 같은 조사 설계를 통해 객관적 자료를 연역적으로 분석한다. ①효과성 평가는 목표 달성 정도를 평가하는 기준이고, ②효율성 평가는 산출 대비 비용 정도를 평가하는 기준이다."
  },
  {
    "id": "hr_ch9_q15",
    "chapter": 9,
    "question": "양적평가와 질적평가에 대한 설명 중 틀린 것은?",
    "options": [
      "양적 평가는 주로 계량화된 자료가 사용되며 통계적 이론을 기반으로 결과를 기술하고 가설을 검증한다.",
      "질적 평가는 주로 관찰이나 면접을 통해 자연스러운 상황에 대한 자료를 획득하며 객관적인 관찰기록을 추구한다.",
      "양적 평가는 실험조사와 같은 조사 설계를 통해 객관적 자료가 연역적으로 분석되는 평가 방법을 활용한다.",
      "질적 평가는 주로 계량화된 측정 기준을 사용하여 측정하며 통계적 이론을 기반으로 결과를 기술한다."
    ],
    "answer": 3,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④질적 평가는 주로 계량화된 측정 기준을 사용하여 측정하며 통계적 이론을 기반으로 결과를 기술한다】 이는 양적 평가의 특징이다. 질적 평가는 주로 수량화하지 않은 자료를 획득하고, 관찰이나 면접을 통한 귀납적 방법으로 분석한다."
  },
  {
    "id": "hr_ch9_q16",
    "chapter": 9,
    "question": "평가를 수행하는 주체가 프로그램을 직접 수행하는 사람에 의해 이루어지고 조직이나 프로그램 운영의 과정이나 결과에 대한 자기반성적 평가의 성격을 가져 프로그램을 개선하려는 목적으로 사용되는 평가의 유형은 내부 평가다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 0,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 내부 평가는 평가를 수행하는 주체가 프로그램을 직접 수행하는 사람(기관 내부)에 의해 이루어지며, 자기반성적 평가의 성격을 지닌다. 프로그램 개선을 주목적으로 하며, 비용이 적게 들고 내부 사정을 잘 안다는 장점이 있다."
  },
  {
    "id": "hr_ch9_q17",
    "chapter": 9,
    "question": "프로그램 평가의 절차를 올바르게 나타낸 것은?",
    "options": [
      "자료수집 및 분석 → 평가 기획 및 설계 → 보고서 작성 → 결과 판단 및 활용",
      "평가 기획 및 설계 → 자료수집 및 분석 → 보고서 작성 → 결과 판단 및 활용",
      "자료수집 및 분석 → 평가 기획 및 설계 → 결과 판단 및 활용 → 보고서 작성",
      "평가 기획 및 설계 → 자료수집 및 분석 → 결과 판단 및 활용 → 보고서 작성"
    ],
    "answer": 3,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④평가 기획 및 설계 → 자료수집 및 분석 → 결과 판단 및 활용 → 보고서 작성】 프로그램 평가의 올바른 절차는 ①평가 기획 및 설계 → ②자료수집 및 분석 → ③결과 판단 및 활용(평가 결과 추론·가치판단·보고서 작성과 제출·평가 결과 활용) 순이다."
  },
  {
    "id": "hr_ch9_q18",
    "chapter": 9,
    "question": "프로그램 평가의 과정 중 가장 먼저 해야 할 과업은?",
    "options": [
      "평가 목적 확인",
      "평가 목표 진술",
      "평가 설계 선정",
      "평가 도구 선택"
    ],
    "answer": 0,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①평가 목적 확인】 프로그램 평가의 첫 번째 단계인 '평가 기획 및 설계' 단계에서 가장 먼저 해야 할 과업은 평가의 목적을 확인하는 것이다. 이후 평가 목표 진술 → 평가 방법·도구 결정 → 평가 절차·일정 확정 순으로 진행된다."
  },
  {
    "id": "hr_ch9_q19",
    "chapter": 9,
    "question": "프로그램 평가의 과정 중 평가 기획 및 설계 단계의 내용이 아닌 것은?",
    "options": [
      "평가 목적 확인",
      "자료 출처 확인과 선정",
      "평가 방법과 도구 결정",
      "평가 절차와 일정 확정"
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②자료 출처 확인과 선정】 자료 출처 확인과 선정은 두 번째 단계인 '자료수집과 분석' 단계의 내용이다. 평가 기획 및 설계 단계에는 ①평가 목적 확인, ③평가 방법·도구 결정, ④평가 절차·일정 확정 등이 포함된다."
  },
  {
    "id": "hr_ch9_q20",
    "chapter": 9,
    "question": "프로그램 평가의 절차 중 평가 결과 추론, 가치판단, 평가 보고서 작성과 제출, 평가 결과 활용이 이루어지는 단계는?",
    "options": [
      "평가 기획 및 설계 단계",
      "자료수집과 분석 단계",
      "결과 판단 및 활용 단계",
      "보고서 작성 단계"
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③결과 판단 및 활용 단계】 평가 결과 추론, 가치판단, 평가 보고서 작성과 제출, 평가 결과 활용은 세 번째 단계인 '결과 판단 및 활용 단계'에서 이루어진다. 평가 절차는 ①기획·설계 → ②자료수집·분석 → ③결과 판단·활용 순이다."
  },
  {
    "id": "hr_ch9_q21",
    "chapter": 9,
    "question": "사회복지 프로그램을 평가하는 이유로 적절하지 않은 것은?",
    "options": [
      "합리적 의사결정을 위한 객관적 근거로 활용",
      "사회복지 프로그램의 홍보 및 참여자 확보",
      "사회복지 프로그램의 책무성을 입증",
      "사회복지 지식기반을 확충"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②사회복지 프로그램의 홍보 및 참여자 확보】 사회복지 프로그램 평가를 실시하는 이유는 ①합리적 의사결정의 객관적 근거 활용, ③책무성 입증, ④지식기반 확충이다. 홍보 및 참여자 확보는 프로그램 실행 단계(홍보 및 참여자 확보 과업)에 해당하며, 평가를 실시하는 이유가 아니다."
  },
  {
    "id": "hr_ch9_q22",
    "chapter": 9,
    "question": "프로그램 평가의 기준과 설명의 연결이 적절하지 않은 것은?",
    "options": [
      "노력성: 사회문제나 클라이언트 욕구에 미친 영향",
      "효과성: 프로그램 목표 달성 정도",
      "효율성: 산출 대비 비용 정도",
      "형평성: 프로그램 배분 공평성"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①노력성: 사회문제나 클라이언트 욕구에 미친 영향】 '사회문제나 클라이언트 욕구에 미친 영향'은 영향(impact)의 정의이다. 노력성(effort)은 '프로그램 활동의 양'으로, 투입한 인력·예산과 전개된 활동의 양을 산출하는 기준이다."
  },
    {
    "id": "hr_ch10_q1",
    "chapter": 10,
    "question": "다음은 괄호 안에 들어갈 알맞은 단어는 무엇인가?\n역사는 (     )가 빚은 그릇이다.",
    "options": ["경제", "문화", "정치", "예술"],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 3번 정치】 마이클 패런티(Michael Parenti)의 관점에서 역사는 승자, 권력자가 결정하고 강제한다. '정치'가 빚은 그릇이라는 표현은 역사가 정치권력에 의해 구성된다는 비판적 역사관을 반영한다."
  },
  {
    "id": "hr_ch10_q2",
    "chapter": 10,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n프랑스 혁명은 모든 인간이 자유롭고 평등한 세상을 만들었다. (     )",
    "options": ["○", "×"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: × (틀림)】 프랑스 혁명은 신분제 철폐 등 형식적 자유와 평등을 가져왔으나, 산업화 이후 자본주의 체제 속에서 계약의 자유, 직업 선택의 자유 등은 형식적인 자유에 머물렀다. 마르크스의 비판처럼 실질적 평등과 자유는 이루어지지 않았다."
  },
  {
    "id": "hr_ch10_q3",
    "chapter": 10,
    "question": "다음 중 근대 이후 시장의 특징으로 잘못된 것은 무엇인가?",
    "options": ["핵심적", "보조적", "일상적", "필수적"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 2번 보조적】 근대 이후 시장은 경제생활의 핵심적·일상적·필수적 공간으로 변화하였다. '보조적'은 전근대 시장의 특징으로, 근대 이전에는 시장이 경제생활에서 보조적 역할을 담당하였다."
  },
  {
    "id": "hr_ch10_q4",
    "chapter": 10,
    "question": "다음 중 로크의 자연권에 해당하지 않는 것은 무엇인가?",
    "options": ["자아실현", "생명(신체)", "자유", "재산"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 1번 자아실현】 존 로크(John Locke)는 자연권으로 생명(신체), 자유, 재산을 제시하였다. '자아실현'은 로크의 자연권 개념에 포함되지 않으며, 이는 이후 인본주의 심리학 등에서 다루는 개념이다."
  },
  {
    "id": "hr_ch10_q5",
    "chapter": 10,
    "question": "다음 중 아담 스미스가 사회 전체의 이익을 위한 \"보이지 않는 손\"이라고 주장한 것은 무엇인가?",
    "options": ["정치", "국가", "세금", "시장"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 4번 시장】 아담 스미스는 개인의 이기심에 따른 경제 활동이 시장의 '보이지 않는 손'에 의해 조율되어 사회 전체의 이익을 증진한다고 주장하였다. 이는 자본주의 윤리 형성의 핵심 내용이다."
  },
  {
    "id": "hr_ch10_q6",
    "chapter": 10,
    "question": "다음 중 영국에서 빈민을 통제하기 위해 1601년에 제정된 법은 무엇인가?",
    "options": ["빈민법", "길버트법", "스핀햄랜드법", "사회보장법"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 1번 빈민법】 엘리자베스 빈민법(1601년)은 영국에서 빈민을 통제하기 위해 제정된 법으로, 노동 가능 빈민과 노동 불가능 빈민을 구분하여 처우하였다. 노동 가능 빈민은 노동 교화소 수용·처벌, 노동 불가능 빈민은 구빈세를 통한 구호가 이루어졌다."
  },
  {
    "id": "hr_ch10_q7",
    "chapter": 10,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n엘리자베스 여왕 시대의 빈민법은 노동을 할 수 있는 사람과 그렇지 않은 사람을 구분하지 않았다. (     )",
    "options": ["○", "×"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: × (틀림)】 엘리자베스 빈민법(1601년)은 노동 가능 빈민(노동 교화소 수용·처벌)과 노동 불가능 빈민(구빈세를 통한 구호)을 명확히 구분하였다."
  },
  {
    "id": "hr_ch10_q8",
    "chapter": 10,
    "question": "다음 중 1832년부터 1834년까지 실시된 왕립빈민법관리조사의 결론이 아닌 것은 무엇인가?",
    "options": ["빈민은 다시 부지런해졌다.", "빈민은 검소한 습관을 발전시켰다.", "빈민은 사회적 구조로 인해 빈곤에서 벗어나지 못한다.", "빈민의 노동에 대한 요구가 증가하였다."],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 빈민은 사회적 구조로 인해 빈곤에서 벗어나지 못한다.】 왕립빈민법관리조사(1832~1834)는 도덕적·사회적 조건 향상을 결론으로 제시하였다. 빈민을 도덕적 문제로 보아 피처벌을 통한 근면성·검소함·노동 의욕 증진을 강조하였으며, 빈곤의 구조적 원인은 인정하지 않았다."
  },
  {
    "id": "hr_ch10_q9",
    "chapter": 10,
    "question": "다음 중 신빈민법(1834년)의 원칙이 아닌 것은 무엇인가?",
    "options": ["균일처우의 원칙", "교정의 원칙", "원외구호금지의 원칙", "열등처우의 원칙"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 교정의 원칙】 신빈민법(1834년)의 3대 원칙은 균일처우의 원칙(전국 단위 빈민 구호 방식 통일), 원외구호금지(작업장 밖 구호 금지), 열등처우의 원칙(구호 대상자의 처우를 최저 노동자보다 열악하게 유지)이다. '교정의 원칙'은 신빈민법의 공식 원칙에 해당하지 않는다."
  },
  {
    "id": "hr_ch10_q10",
    "chapter": 10,
    "question": "다음 중 러다이트 운동이 문제의 원인으로 지목한 것은 무엇인가?",
    "options": ["기계", "정치", "관계", "구조"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 1번 기계】 러다이트 운동은 기계 파괴를 통해 일자리를 보전하려 한 운동이다. 그러나 강의 자료에 따르면 문제의 본질은 기계 자체가 아님을 인식하게 되었고, 이후 차티스트 운동 등 정치 참여를 통한 해결 모색으로 발전하였다."
  },
  {
    "id": "hr_ch10_q11",
    "chapter": 10,
    "question": "다음 중 베버리지 보고서의 윤리적 원칙이 아닌 것은 무엇인가?",
    "options": ["분파이익 금지", "5대악의 금지", "국가와 개인의 협력", "능력에 따른 분배"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 능력에 따른 분배】 베버리지 보고서의 윤리적 원칙은 분파이익 추구 금지, 5가지 사회적 악(결핍·질병·무지·불결·나태) 반대, 국가와 개인의 협력 추구이다. '능력에 따른 분배'는 베버리지 보고서가 아닌 자본주의 체제의 원리에 해당한다."
  },
  {
    "id": "hr_ch10_q12",
    "chapter": 10,
    "question": "다음 중 대처 수상이 주장한 빅토리아 시대의 윤리와 관련이 없는 것은 무엇인가?",
    "options": ["질서", "연대", "용기", "자립"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 연대】 대처 수상은 빅토리아 시대의 개인 윤리(질서, 품위, 용기, 자립, 독립심)를 강조하였다. '연대'는 개인 책임과 자립을 강조한 대처의 신자유주의적 윤리관과 상반되는 사회적 가치로, 빅토리아 시대 윤리 목록에 포함되지 않는다."
  },
  {
    "id": "hr_ch10_q2",
    "chapter": 10,
    "question": "실험설계에서 실험집단과 통제집단을 나누는 방법은?",
    "options": [
      "난선화(random)",
      "필요에 따라 배치",
      "인위적 배치",
      "매칭(matching)"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①난선화(random)】 실험집단과 통제집단을 인위적으로 나누거나 필요에 따라 배치한다면 클라이언트의 변화가 프로그램이 아닌 다른 요인에 의한 변화로 추정될 수 있기 때문에 난선화(무작위선정, random) 방식으로 나눈다."
  },
  {
    "id": "hr_ch10_q3",
    "chapter": 10,
    "question": "실험설계에서 통제집단이 필요한 이유로 적절한 것은?",
    "options": [
      "프로그램의 비용을 줄이기 위해",
      "클라이언트의 만족도를 높이기 위해",
      "외부 요인의 영향을 배제하기 위해",
      "프로그램의 내용을 다양화하기 위해"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③외부 요인의 영향을 배제하기 위해】 통제집단은 실험집단의 변화에 외부 영향 요인이 있는지를 통제하기 위한 비교집단이다. 통제집단이 없으면 클라이언트의 변화가 프로그램에 기인한 것인지 확인하기 어렵다."
  },
  {
    "id": "hr_ch10_q4",
    "chapter": 10,
    "question": "다음 중 프로그램의 효과성을 평가하기 위한 실험설계의 세 가지 요소에 해당하지 않는 것은?",
    "options": [
      "통제",
      "비교",
      "개입",
      "피드백"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④피드백】 실험설계가 갖는 세 가지 요소는 통제, 비교, 개입이다. '피드백'은 실험설계의 구성 요소가 아니다."
  },
  {
    "id": "hr_ch10_q5",
    "chapter": 10,
    "question": "아래 내용을 나타내는 프로그램 양적 평가의 유형은?\n·실험집단과 통제집단을 임의 혹은 매칭을 통해 배치함.\n·비동일 통제집단 비교설계라고도 함.\n·인간 대상의 연구와 같이 무작위 배치가 윤리적·현실적으로 어려울 때 적용\n·실제 사회복지 분야의 집단설계에서 많이 사용되는 설계 방식",
    "options": [
      "실험설계",
      "준실험설계",
      "원시실험설계",
      "단일사례설계"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②준실험설계】 준실험설계(quasi-experimental design)는 실험집단과 통제집단을 임의 배치 혹은 매칭을 통해 배치하며, 비동일 통제집단 비교설계라고도 한다. 무작위 배치가 윤리적·현실적으로 어려운 인간 대상 연구에서 많이 활용된다."
  },
  {
    "id": "hr_ch10_q6",
    "chapter": 10,
    "question": "원시실험설계의 설명으로 옳은 것은?",
    "options": [
      "실험집단과 통제집단을 무작위로 배치한다.",
      "사전검사와 사후검사를 모두 실시한다.",
      "사전검사가 결핍된 실험설계 유형이다.",
      "프로그램 효과성 검증 논리가 매우 높은 수준이다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③사전검사가 결핍된 실험설계 유형이다】 원시실험설계(pre-experimental design)는 난선화와 함께 사전검사가 결핍된 실험설계 유형이다. 내적 타당도가 심각하게 손상되므로 프로그램 효과성 검증 논리는 매우 낮은 수준이다."
  },
  {
    "id": "hr_ch10_q7",
    "chapter": 10,
    "question": "프로그램 평가의 단일사례설계 유형에서 개입 효과를 확인하기 위해 사용하는 방식으로 실제 사회복지 현장에서 주로 활용하고 있는 설계 방식은?",
    "options": [
      "AB설계",
      "ABA설계",
      "ABAB설계",
      "BAB설계"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①AB설계】 ABA, ABAB, BAB설계는 일반적으로 연구논문을 위해 필요한 설계 방식이다. 실제 사회복지 현장에서는 기초선(A) 구간과 개입(B) 구간으로 구성된 AB설계를 주로 활용한다."
  },
  {
    "id": "hr_ch10_q8",
    "chapter": 10,
    "question": "프로그램 만족도 조사에 관한 내용으로 틀린 것은?",
    "options": [
      "간단하면서도 쉽게 시행할 수 있다.",
      "기관이 클라이언트의 의견을 중시하고 그들의 경험과 생각을 매우 귀중하게 간주한다는 메시지를 전달한다.",
      "기관의 예산 절감을 돕는다.",
      "프로그램 개선점을 찾고 보완하는 데 많은 도움이 된다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③기관의 예산 절감을 돕는다】 프로그램 만족도 조사의 목적은 클라이언트 의견 수렴, 프로그램 개선, 책무성 확보 등이다. '기관의 예산 절감'은 만족도 조사의 목적이나 기능에 해당하지 않는다."
  },
  {
    "id": "hr_ch10_q9",
    "chapter": 10,
    "question": "프로그램 만족도 조사의 형식에서 기관, 프로그램, 추천여부, 도움 정도 등을 5점 척도로 활용하여 질문하는 것은 객관식질문이다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 5점 척도를 활용하여 추천여부, 도움 정도 등을 묻는 것은 정해진 선택지 중에서 고르는 객관식 질문(폐쇄형 질문)에 해당한다."
  },
  {
    "id": "hr_ch10_q10",
    "chapter": 10,
    "question": "단일사례설계에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "개입효과를 비교할 수 있는 통제집단을 만들기 어려울 때 사용함",
      "사전·사후 측정을 반복하여 좀 더 안정적인 값을 얻고자 함",
      "세부적으로 여러 유형의 설계를 할 수 없음",
      "하나의 사례에 대해 개입을 실시한 후, 변화 발생 여부를 관찰·기록·평가함"
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③세부적으로 여러 유형의 설계를 할 수 없음】 단일사례설계는 세부적으로 여러 유형의 설계가 가능하다. AB설계, ABA설계, ABAB설계, BAB설계 등 다양한 유형이 존재하며, A 구간(기초선)과 B 구간(개입)의 조합으로 다양하게 설계할 수 있다."
  },
  {
    "id": "hr_ch11_q1",
    "chapter": 11,
    "question": "프로그램의 만족도 조사에서 참여자들에게 확인해야 할 주요 내용이 아닌 것은?",
    "options": [
      "프로그램의 적절성",
      "프로그램의 비용",
      "프로그램 제공의 시기",
      "프로그램의 명확성"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②프로그램의 비용】 프로그램 만족도 조사에서 참여자들에게 확인해야 할 주요 내용은 프로그램의 적절성, 유용성, 명확성, 제공 시기, 질적 수준, 효과, 사회복지사의 유능성 등이다. '프로그램의 비용'은 만족도 조사의 확인 항목에 해당하지 않는다."
  },
  {
    "id": "hr_ch11_q2",
    "chapter": 11,
    "question": "질적 평가에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "현상이 가지고 있는 속성, 가치, 유용성을 파악하는 것을 목적으로 함",
      "실험조사나 계량적인 방식으로 객관적 자료를 수집하여 연역적으로 분석함",
      "양적 접근의 한계를 보완하기 위해 사용함",
      "현상을 있는 그대로 이해하고, 의미를 해석하며 본질을 탐구하려는 관점임"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②실험조사나 계량적인 방식으로 객관적 자료를 수집하여 연역적으로 분석함】 실험조사나 계량적 방식, 연역적 분석은 양적 평가의 특징이다. 질적 평가는 귀납법을 활용하여 자연스러운 상황에 대한 관찰이나 면접을 통해 자료를 획득하고 분석한다."
  },
  {
    "id": "hr_ch11_q3",
    "chapter": 11,
    "question": "프로그램 질적 평가의 특징이 아닌 것은?",
    "options": [
      "사물이나 현상의 양을 숫자로 단순화한다.",
      "귀납법을 주로 활용한다.",
      "특정 현상을 있는 그대로 이해하고 해석한다.",
      "사물이나 현상이 갖고 있는 속성, 가치, 유용성 등을 파악하는 것에 목적이 있다."
    ],
    "answer": 0,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①사물이나 현상의 양을 숫자로 단순화한다】 질적 평가는 사물이나 현상의 양을 숫자로 단순화하는 것이 아니라, 그것이 갖고 있는 속성·가치·유용성 등을 파악하는 것에 목적을 둔다. 숫자로 단순화하는 것은 양적 평가의 특징이다."
  },
  {
    "id": "hr_ch11_q4",
    "chapter": 11,
    "question": "프로그램 질적 평가를 수행하는 경우가 아닌 것은?",
    "options": [
      "양적 평가 결과의 함정을 보완하기 위해",
      "양적 평가의 의미를 풍부하게 이해하기 위해",
      "평가 결과를 수치화하기 어려운 경우",
      "프로그램 비용을 보다 정확히 측정하기 위해"
    ],
    "answer": 3,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④프로그램 비용을 보다 정확히 측정하기 위해】 질적 평가는 현상의 의미를 이해하고 해석하는 데 중점을 두므로, 비용 측정과 같은 수치화된 데이터를 평가하는 데는 적절하지 않다. 질적 평가를 수행하는 경우는 ①양적 평가의 한계를 보완, ②양적 평가의 의미를 풍부하게 이해, ③결과 수치화가 어려운 경우, ④프로그램·서비스 과정을 이해하기 위한 경우이다."
  },
  {
    "id": "hr_ch11_q5",
    "chapter": 11,
    "question": "가정폭력 감소 프로그램의 경우 양적 평가 결과가 왜곡될 수 있는 이유는?",
    "options": [
      "프로그램 참여자 수가 적어서 통계적 유의성이 낮기 때문",
      "응답자가 바람직한 방향으로 응답하는 편향이 나타날 수 있기 때문",
      "프로그램 참여자의 특성이 다양하기 때문",
      "프로그램 효과를 단기적으로만 측정했기 때문"
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②응답자가 바람직한 방향으로 응답하는 편향이 나타날 수 있기 때문】 가정폭력 감소 프로그램에서는 참여자가 사회적으로 바람직한 방향(가정폭력이 줄었다)으로 응답할 가능성이 있어 양적 평가 결과가 왜곡될 수 있다. 이런 경우 질적 평가를 통해 실제 변화를 심층적으로 파악하는 것이 적절하다."
  },
  {
    "id": "hr_ch11_q6",
    "chapter": 11,
    "question": "프로그램 질적 평가 유형 중 가장 일반화된 수집 방법으로 특정 주제에 초점을 두고 평가자와 참여자가 주의 깊게 대화를 나누는 형식의 자료수집 방법은?",
    "options": [
      "관찰",
      "심층 면접",
      "설문조사",
      "기록"
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②심층 면접】 심층 면접은 질적 연구에서 가장 일반화된 자료수집방법이다. 특정 주제에 초점을 두고 면접자와 피면접자 간의 주의 깊게 나누는 대화 형식의 자료수집방법이며, 개방적 질문으로 참여자의 생각·의도·행동 패턴을 알아낸다."
  },
  {
    "id": "hr_ch11_q7",
    "chapter": 11,
    "question": "초점집단인터뷰(FGI: Focus Group Interview)는 특정주제에 관하여 집중적으로 대화를 나누는 대규모 단체집단으로 구성하여 2시간 정도 집단 면접을 진행한다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X】 초점집단인터뷰(FGI)는 대규모 단체집단이 아니라 소집단 형식(5~15명)으로 구성하여 2시간 정도 집단 면접을 진행한다."
  },
  {
    "id": "hr_ch11_q8",
    "chapter": 11,
    "question": "프로그램 질적 평가에서 활용되는 관찰 방법 중 참여자와 상호작용하지 않는 방법은?",
    "options": [
      "참여관찰",
      "비참여관찰",
      "초점집단인터뷰",
      "심층면접"
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②비참여관찰】 비참여관찰은 관찰자가 참여자들과 전혀 상호작용하지 않으면서 관찰에 의한 영향력을 최소화하려는 방법이다. 반면 참여관찰은 관찰자가 참여자들과 상호작용하면서 참여자 입장에서 프로그램을 경험하는 방법이다."
  },
  {
    "id": "hr_ch11_q9",
    "chapter": 11,
    "question": "프로그램 질적 평가에서 활용되는 기록물에 해당하지 않는 것은?",
    "options": [
      "프로그램 소감문",
      "프로그램 활동지",
      "설문지",
      "프로그램 진행일지"
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③설문지】 설문지는 양적 평가에 활용되는 자료수집 방법이므로 질적 평가의 기록물에 해당하지 않는다. 질적 평가의 기록물로는 프로그램 진행일지·상담일지, 소감문, 활동지(가계도, 생태도, 포토보이스 등), 메모 등이 있다."
  },
  {
    "id": "hr_ch11_q10",
    "chapter": 11,
    "question": "관찰과 같은 질적 자료를 수집할 때 평가자의 진행 절차 중 가장 첫 번째 단계는?",
    "options": [
      "초기에 관찰자로서의 역할을 결정한다.",
      "관찰할 장소를 선택하고 접근 허가를 받는다.",
      "현장에서 노트를 기록하는 관찰지침서를 만든다.",
      "관찰 대상, 시간, 방법 등을 확인한다."
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②관찰할 장소를 선택하고 접근 허가를 받는다】 질적 자료 수집 시 관찰 절차의 1단계는 관찰할 장소(site)를 선택하여 장소에 대한 접근을 확보하는 데 필요한 허가를 받는 것이다. 이후 ②관찰 대상·시간 확인, ③관찰자 역할 결정, ④관찰지침서 작성 순으로 진행된다."
  },
  {
    "id": "hr_ch11_q11",
    "chapter": 11,
    "question": "프로그램 질적 평가의 분석 과정에서 객관성을 높이기 위해 활용되는 다원화 방법이 아닌 것은?",
    "options": [
      "다양한 출처의 자료를 활용",
      "여러 명의 평가자가 참여",
      "다양한 평가 방법을 활용",
      "다양한 지역에서 동일한 프로그램을 평가"
    ],
    "answer": 3,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④다양한 지역에서 동일한 프로그램을 평가】 질적 평가의 객관성을 높이기 위한 다원화(삼각 측정, triangulation) 방법은 세 가지이다: ①다양한 출처의 자료 활용(자료의 다원화), ②여러 명의 평가자 참여(평가자의 다원화), ③다양한 평가 방법 활용(방법론적 다원화). '다양한 지역에서 동일한 프로그램 평가'는 다원화 방법에 해당하지 않는다."
  },
  {
    "id": "hr_ch11_q12",
    "chapter": 11,
    "question": "심층 면접 방법 중 표준화된 개방적 면접의 특징으로 옳지 않은 것은?",
    "options": [
      "평가자의 영향과 편견을 최소화할 수 있다.",
      "정확히 사전 계획된 질문을 통해 면접의 일관성을 확보할 수 있다.",
      "시간과 자원이 부족한 상황에서 구조화되지 않은 면접을 충분히 시행할 수 있는 경우 필요하다.",
      "오랜 시간 동안 참여자를 추적하여 면접하는 경우 평가자에 의한 참여자의 영향력을 줄일 수 있다."
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③시간과 자원이 부족한 상황에서 구조화되지 않은 면접을 충분히 시행할 수 있는 경우 필요하다】 표준화된 개방적 면접은 시간과 자원이 부족한 상황에서 구조화되지 않은 면접을 충분히 시행할 수 '없을' 경우에 필요한 방법이다. '시행할 수 있는 경우'라는 표현이 틀렸다."
  },
  {
    "id": "hr_ch11_q13",
    "chapter": 11,
    "question": "면접지침접근법의 특징으로 옳은 것은?",
    "options": [
      "표준화된 개방적 면접보다 더 구조화된 면접이다.",
      "비공식 대화 면접보다 덜 구조화된 면접이다.",
      "질문 순서의 구조화 정도가 낮을수록 평가자의 편견을 줄일 수 있다.",
      "평가자는 면접에서 다루어야 할 주제를 열거하고 지침의 순서에 따라 면접을 시행한다."
    ],
    "answer": 3,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④평가자는 면접에서 다루어야 할 주제를 열거하고 지침의 순서에 따라 면접을 시행한다】 면접지침접근법은 표준화된 개방적 면접보다 '덜' 구조화(①오답), 비공식 대화 면접보다 '더' 구조화(②오답)된 중간 형태이다. 구조화 정도가 '높을수록' 편견이 줄어든다(③오답). 평가자가 면접 주제를 열거하고 지침 순서에 따라 진행하는 것이 핵심 특징이다."
  },
  {
    "id": "hr_ch11_q14",
    "chapter": 11,
    "question": "비공식대화면접의 특징으로 옳은 것은?",
    "options": [
      "면접 과정이 매우 구조화되어 있다.",
      "평가자가 사전에 계획된 질문만을 사용한다.",
      "일상적 대화와 너무 비슷하여 평가자는 주의가 필요하다.",
      "질문 순서가 고정되어 있다."
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③일상적 대화와 너무 비슷하여 평가자는 주의가 필요하다】 비공식대화면접은 현장관찰 중에 계획되지 않고 자연스럽게 일어나는 언어적 상호작용으로, 가장 개방적인 면접 방법이다. 일상의 대화와 너무 비슷하기 때문에 평가자는 일상적 대화를 하고 있는 것이 아니라는 사실을 계속 주지시켜야 한다."
  },
  {
    "id": "hr_ch12_q1",
    "chapter": 12,
    "question": "다음 중 프로그램 결과 보고서의 의미로 옳지 않은 것은?",
    "options": [
      "사업이 종료된 시점에서 사업 수행 과정과 결과를 일정한 형식으로 보고하는 것",
      "사업 수행 기관의 내·외부 이해관계자들에게 사업 수행 과정을 보고하는 것",
      "프로그램 진행 과정 중 발생한 문제를 나열하는 것",
      "평가 연구 결과를 제시하고 실천적·정책적 제언을 제공하는 것"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③프로그램 진행 과정 중 발생한 문제를 나열하는 것】 프로그램 결과보고서는 사업이 종료된 시점에서 평가를 통해 얻은 결과를 일정한 형식으로 보고하고, 그 결과를 바탕으로 실천적·정책적 제언을 제공하는 것이다. 단순히 문제를 나열하는 것이 목적이 아니다."
  },
  {
    "id": "hr_ch12_q2",
    "chapter": 12,
    "question": "프로그램 결과 보고서 작성 원칙으로 옳지 않은 것은?",
    "options": [
      "결과 보고서는 결과에 초점을 두어야 한다.",
      "과정 없이 정확하고 가독성있게 작성되어야 한다.",
      "사업 수행 과정에서 발생하는 모든 자료는 잘 수집되어야 한다.",
      "결과평가를 위한 자료와 회계평가를 위한 자료가 필요하다."
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①결과 보고서는 결과에 초점을 두어야 한다】 프로그램 결과보고서는 '결과'가 아닌 '평가'에 초점을 두고 작성하여야 한다. 단순히 결과를 나열하는 것이 아니라, 사업이 의도한 목적을 달성했는지를 평가하는 관점에서 작성해야 한다."
  },
  {
    "id": "hr_ch12_q3",
    "chapter": 12,
    "question": "프로그램 결과보고서 작성 시 가장 중요한 점은?",
    "options": [
      "사업 수행 과정에 대한 자세한 설명",
      "사업 수행 결과에 대한 객관적 평가",
      "사업 수행 기관의 재무 상황 분석",
      "사업 수행 기관의 향후 계획 제시"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②사업 수행 결과에 대한 객관적 평가】 프로그램 결과보고서 작성 시 가장 중요한 점은 사업 수행 과정에서 해당 사업의 목적을 달성하였는지 객관적으로 확인할 수 있어야 한다는 것이다. 즉 결과보고서는 '평가'에 초점을 두어야 한다."
  },
  {
    "id": "hr_ch12_q4",
    "chapter": 12,
    "question": "프로그램 사업명 작성 요령으로 바르지 않은 것은?",
    "options": [
      "제목만 보고도 사업내용의 전개방향에 대해 감을 잡을 수 있어야 한다.",
      "제목만으로도 시선을 사로잡기 위해서는 화려한 슬로건으로 작성하는 것이 좋다.",
      "이후의 내용을 가장 압축적으로 표현하면서 내용을 이끌 수 있어야 한다.",
      "프로그램 대상, 목적, 방법을 파악할 수 있어야 한다."
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②제목만으로도 시선을 사로잡기 위해서는 화려한 슬로건으로 작성하는 것이 좋다】 사업명은 시선을 사로잡을 수 있어야 하지만, '화려한' 슬로건보다는 사업 내용이 명확하게 전달되는 '정확한' 슬로건으로 작성하는 것이 바람직하다."
  },
  {
    "id": "hr_ch12_q5",
    "chapter": 12,
    "question": "프로그램 사업명의 예시로 적절하지 않은 것은?",
    "options": [
      "성인 발달장애인의 자립생활을 지원하기 위한 식생활 개선 프로그램",
      "장애·비장애 청소년의 지역 네트워크 형성을 통한 또래 통합 프로그램",
      "내 일을 잡(job)아라!: 너의 손안에 펼쳐질 세계가 있다.",
      "저소득층 방임아동의 보호·학습 지원을 위한 야간보호사업: \"꿈나무\" 교실"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③내 일을 잡(job)아라!: 너의 손안에 펼쳐질 세계가 있다】 사업명에는 대상·목적·방법의 3요소가 명확히 드러나야 한다. ③은 슬로건 형식으로 대상과 목적, 방법이 명확하게 파악되지 않아 적절하지 않다. ①②④는 대상, 목적, 방법이 모두 포함되어 있다."
  },
  {
    "id": "hr_ch12_q6",
    "chapter": 12,
    "question": "성과 중심형 사업 결과 보고서 내용 중 집행 금액 작성 시, 결과 보고서 작성 기준일까지 자부담 비용을 제외하고 집행한 총금액을 이자 수입 집행분을 제외하고 작성한다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: X】 성과 중심형 사업 결과 보고서의 집행 금액 작성 시에는 이자 수입 집행분을 '제외'하는 것이 아니라 '포함'하여 작성한다."
  },
  {
    "id": "hr_ch12_q7",
    "chapter": 12,
    "question": "신청기관 현황 작성 요령으로 바르지 않은 것은?",
    "options": [
      "기관의 특성과 실적을 일목요연하게 작성해야 한다.",
      "프로그램 수행 능력이 충분히 있음을 보여 주어야 한다.",
      "동일한 내용의 프로그램을 3년 이상 수행하지 않는 것을 원칙으로 한다.",
      "직원 현황에는 상근자의 수를 반드시 기록한다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③동일한 내용의 프로그램을 3년 이상 수행하지 않는 것을 원칙으로 한다】 동일한 내용의 프로그램이라 하더라도 사업의 효과성이 좋아서 확산 또는 보급이 필요할 경우에는 3년 이상 지속하여 수행할 수도 있다. '무조건 3년 이상 수행 금지'는 원칙이 아니다."
  },
  {
    "id": "hr_ch13_q1",
    "chapter": 13,
    "question": "한국미혼모지원네트워크는 경제적 어려움을 겪는 미혼모의 자립을 돕고 기회의 평등을 실현하기 위해 <미혼모 홀로서기> 사업을 수행하였다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 한국미혼모지원네트워크는 잔여적 관점에 기반하여 경제적 어려움을 겪는 미혼모의 자립을 돕고 기회의 평등을 실현하기 위한 <미혼모 홀로서기> 사업을 수행하였다. 이 사업은 개인의 취약점을 중심으로 사정하고, 미혼모가 사회 상황에 적응하고 대처할 수 있도록 원조하는 잔여적 프로그램의 대표적 사례이다."
  },
  {
    "id": "hr_ch13_q2",
    "chapter": 13,
    "question": "잔여적 프로그램에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "시장이나 가족, 개인의 노력으로 문제가 해결되지 않았을 때 마지막 수단으로 국가가 개입하는 복지 프로그램이다",
      "선별적 복지에 해당하며 소득이나 자산 기준으로 자격이 제한된다",
      "낙인 효과가 없으며 모든 국민을 대상으로 보편적으로 제공된다",
      "긴급하거나 일시적인 도움에 초점을 두는 한시적·보충적 프로그램이다"
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③낙인 효과가 없으며 모든 국민을 대상으로 보편적으로 제공된다】 잔여적 프로그램은 낙인 효과(스티그마)가 있으며, 모든 국민이 아닌 취약계층을 대상으로 선별적으로 제공된다. 낙인 효과가 없고 모든 국민을 대상으로 하는 것은 제도적·보편적 프로그램의 특징이다."
  },
  {
    "id": "hr_ch13_q3",
    "chapter": 13,
    "question": "잔여적 사회복지실천의 사정 방법이 아닌 것은?",
    "options": [
      "부적절하고 비효과적인 상호작용이 있었는가?",
      "역할 수행능력 부재가 있었는가?",
      "사회적 낙인 과정은 없었는가?",
      "물질적 자원의 결여가 있었는가?"
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③사회적 낙인 과정은 없었는가?】 사회적 낙인 과정을 파악하는 것은 제도적 사회복지실천의 사정 방법이다. 잔여적 사회복지실천은 개인의 취약점을 중심으로 사정하며, ①비효과적 상호작용, ②역할수행능력 부재, ④물질적 자원의 결여 등 개인·환경(인접환경) 요인을 중심으로 파악한다."
  },
  {
    "id": "hr_ch13_q4",
    "chapter": 13,
    "question": "제도적 사회복지실천의 사정 방법이 아닌 것은?",
    "options": [
      "개인이 권력의 부족을 느꼈는가?",
      "이데올로기로 인한 제한을 받았는가?",
      "사회적 낙인 과정은 없었는가?",
      "과거 경험을 통한 부정적 학습이 있었는가?"
    ],
    "answer": 3,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④과거 경험을 통한 부정적 학습이 있었는가?】 과거 경험을 통한 부정적 학습 여부는 잔여적 사회복지실천의 사정 방법이다. 제도적 실천은 사회구조적 요인(권력 불균형, 이데올로기, 사회적 낙인 과정 등)을 중심으로 사정한다."
  },
  {
    "id": "hr_ch13_q5",
    "chapter": 13,
    "question": "제도적 사회복지 실천 시 접근법의 방향이 다른 한 가지는?",
    "options": [
      "갈등관계를 해소하기 위한 중재",
      "힘의 균형에서 약자인 클라이언트의 권리가 보장될 수 있도록 옹호",
      "개별상담과 정서적 지지를 통해 행동변화를 일으키는 동기부여",
      "사회적 낙인이 어떻게 찍혔는지 과정을 깨닫도록 비판의식을 발전시킴"
    ],
    "answer": 2,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③개별상담과 정서적 지지를 통해 행동변화를 일으키는 동기부여】 개별상담과 정서적 지지는 잔여적 접근의 실천기술이다. 제도적 접근의 실천기술은 사회적 옹호, 비판의식 강화, 중재(갈등 해소) 등 사회구조 변화를 지향하는 방향이다."
  },
  {
    "id": "hr_ch13_q6",
    "chapter": 13,
    "question": "맥킨타이어(McIntyre, 1982)의 잔여적 사회복지 실천 비판으로 옳지 않은 것은?",
    "options": [
      "복잡한 사회문제를 개인의 심리적 문제로 축소시킨다",
      "사회문제를 사적인 것으로 치부한다",
      "억압적 사회질서를 강화한다",
      "사회구조적 불평등을 근본적으로 해결한다"
    ],
    "answer": 3,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ④사회구조적 불평등을 근본적으로 해결한다】 맥킨타이어는 잔여적 사회복지 실천이 사회구조적 불평등을 근본적으로 해결하지 못하고 오히려 억압적 사회질서를 강화한다고 비판하였다. ①복잡한 사회문제를 개인의 심리적 문제로 축소, ②사회문제를 사적인 것으로 치부하여 집합적 해결 가능성 차단, ③자본주의적 억압 질서 강화가 잔여적 실천의 비판 논리이다."
  },
  {
    "id": "hr_ch13_q7",
    "chapter": 13,
    "question": "잔여적 사회복지 실천에서 맥킨타이어(McIntyre, 1982)의 비판 논리에 대해 OX로 답하시오.\n- 잔여적 사회복지는 복잡한 사회문제를 개인의 심리적 문제로 축소시켜 설명하여 사회적 원인으로 발생한 문제를 클라이언트가 책임지도록 함\n- 사회문제를 가진 사람들의 문제를 함께 경험을 나누며 문제를 해결한다\n- 자본주의라는 억압적인 사회질서를 강화하고 그에 따른다",
    "options": [
      "O, O, O",
      "O, X, O",
      "X, O, X",
      "X, X, O"
    ],
    "answer": 1,
    "occurrence": [
      "기출문제"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②O, X, O】 맥킨타이어의 잔여적 실천 비판: ①사회문제를 개인 심리 문제로 축소 → O(사실), ②함께 경험을 나누며 문제를 해결한다 → X(오히려 사회문제를 사적인 것으로 치부하여 공통 경험 공유를 차단한다고 비판), ③억압적 사회질서 강화 → O(사실)."
  },
  {
    "id": "hr_ch14_q1",
    "chapter": 14,
    "question": "월드비전은 모든 아동이 꿈을 가질 권리를 보장하는 사회환경과 구조를 만들어, 아이들이 사회적 배제와 차별로 좌절하지 않도록 지원하는 <꿈꾸는 아이들> 사업을 수행하였다.",
    "options": [
      "O (맞다)",
      "X (틀리다)"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: O】 월드비전은 제도적 관점에서 모든 아동이 꿈을 가질 권리를 보장하는 사회환경과 구조를 만들고, 아이들이 사회적 배제와 차별로 좌절하지 않도록 지원하는 <꿈꾸는 아이들> 사업을 수행하였다. 이 사업은 개인의 문제 해결보다 사회구조적 변화와 아동 권리 옹호를 목적으로 한 제도적 접근의 사례이다."
  }
]
);
