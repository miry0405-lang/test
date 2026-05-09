/**
 * 과목 4: 산업복지론 — 1~15강
 * registerSubject(id, summaryData, quizData)를 호출해 앱에 등록합니다.
 * 이 파일만 수정하면 해당 과목 전체가 업데이트됩니다.
 */
registerSubject(4,

/* ════ SUMMARY DATA ════ */
{
    title: '산업복지론',
    subtitle: '1강 ~ 15강',
    icon: '🏭',
    chapters: [
      {
        num: '1강', name: '노동의 역사 1: 근대 이전의 노동',
        cards: [
          {
            icon: '🧠', title: '노동의 본질과 인간',
            html: `
              <span class="tag tag-yellow">핵심 개념 ★</span>
              <div class="hbox hbox-blue">
                <b>인간과 노동은 절대 분리될 수 없는 관계</b>이며, 노동의 가치를 존중하는 것이 복지국가의 출발점
              </div>
              <div class="sub">인간의 활동 vs 동물의 활동 비교</div>
              <table class="comp-table">
                <tr><th>구분</th><th>동물의 활동 (먹이 활동)</th><th>인간의 활동 (노동)</th></tr>
                <tr><td><b>지배 원칙</b></td><td>약육강식, 적자생존 (자연의 법칙)</td><td><b>생각하고 소통하는 존재</b></td></tr>
                <tr><td><b>목적</b></td><td>오직 생존</td><td><b>삶의 질 향상</b> 및 공동체 유지</td></tr>
                <tr><td><b>시간의 흐름</b></td><td>100년 전이나 후나 동일함 (수평적)</td><td>역사적 발전과 생산력 향상 (<b>우상향</b>)</td></tr>
                <tr><td><b>사회적 의미</b></td><td>본능에 의한 개별 활동</td><td><b>지식의 축적과 교육</b>을 통한 전수</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                동물은 자연의 법칙(보이지 않는 우리) 안에서 생존만을 목적으로 활동<br>
                인간은 <b>사고하고 소통</b>하며 삶의 질 향상을 목적으로 노동
              </div>
            `
          },
          {
            icon: '📜', title: '근대 이전 노동의 역사적 변천 ★★',
            html: `
              <span class="tag tag-blue">중요 기출</span>
              <table class="comp-table">
                <tr><th>시대</th><th>주요 특징</th><th>노동의 성격</th></tr>
                <tr><td><b>원시 공동체</b></td><td>공동 노동과 공동 분배의 원칙 작동</td><td><b>협동적 노동</b>: 잉여와 소유 발생 → 수직적 관계로 변화</td></tr>
                <tr><td><b>노예제 사회</b></td><td>전쟁 포로나 형벌의 결과로 노예 계급 출현</td><td><b>지배받는 노동</b>: 노동은 천박한 행위로 간주, 정신노동과 분리</td></tr>
                <tr><td><b>봉건제 사회</b></td><td>농노가 땅에 예속, 이동과 직업 선택 자유 제한</td><td><b>신분적 종속</b>: 영주에게 세금·생산물을 바치는 종속적 노동</td></tr>
                <tr><td><b>중상주의 체제</b></td><td>도시 상업 발달, 시장 거래를 위한 물품 생산 시작</td><td><b>상품화의 시작</b>: 노동이 생산 요소로 전환 → <b>인간과 노동이 분리</b></td></tr>
              </table>
              <div class="sub">노동 개념의 전환점 (중상주의)</div>
              <ul class="pts">
                <li><b>도시의 공기와 자유</b>: 상인들은 자유로운 거래권을 얻었으나, 노동자는 여전히 고용주에게 종속</li>
                <li><b>인간과 노동의 분리</b>: 노동이 임금을 매개로 시장에서 거래되는 '상품'이 되면서 노동의 본질이 위협받기 시작</li>
                <li><b>이윤 축적</b>: 생존을 위한 노동 → 자본의 이윤을 창출하기 위한 수단으로 노동의 목적 변화</li>
              </ul>
              <div class="hbox hbox-green" style="margin-top:8px">
                <b>생산력 향상의 3요소</b>: 노동력 + 노동수단 + 노동대상
              </div>
            `
          }
        ]
      },
      {
        num: '2강', name: '산업복지의 개념',
        cards: [
          {
            icon: '🔀', title: '산업복지에 대한 관점 비교 ★ [기출]',
            html: `
              <span class="tag tag-blue">핵심 기출</span>
              <table class="comp-table">
                <tr><th>구분</th><th>미시적 접근</th><th>거시적 접근</th></tr>
                <tr><td><b>초점</b></td><td>작업장 중심</td><td>제도적 수준</td></tr>
                <tr><td><b>영역</b></td><td>작업장 수준</td><td>사회 전반 수준</td></tr>
                <tr><td><b>방법</b></td><td>기술적 측면</td><td>정책적 측면</td></tr>
                <tr><td><b>대상</b></td><td>노동자와 고용주 (개인)</td><td>조직노동과 자본 (구조)</td></tr>
                <tr><td><b>국가 역할</b></td><td>중재적 국가</td><td>적극적(개입적) 국가</td></tr>
              </table>
              <div class="sub">관점에 따른 이슈 ★</div>
              <div class="hbox hbox-blue">
                <b>"누가 무엇을 언제 어떻게 얻는가"</b> (Who gets what, when and how)<br>
                · <b>누가(Who)</b> → 산업복지의 대상을 어디까지 정할 것인가?<br>
                · <b>무엇을(What)</b> → 이익·비용·위험을 어떤 것까지 정의할 것인가?<br>
                · <b>언제(When)</b> → 지속적으로<br>
                · <b>어떻게(How)</b> → 산업복지의 분배와 수혜 방식 (경쟁 or 비경쟁)
              </div>
              <div class="sub">관점의 핵심 정리 [기출] ★</div>
              <table class="comp-table">
                <tr><th>접근 방식</th><th>관점 특성</th></tr>
                <tr><td><b>대상 중심</b> 개인적 접근</td><td>→ <b>위계적</b> 구조로 바라봄</td></tr>
                <tr><td><b>환경 중심</b> 구조적 접근</td><td>→ <b>수평적</b> 구조로 바라봄</td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                <b>인간소외를 바라보는 관점</b> [기출] → <b>구조에 대한 인식과 자각</b>이 우선
              </div>
            `
          },
          {
            icon: '🇰🇷', title: '한국의 산업복지 — 미시적·거시적 측면',
            html: `
              <span class="tag tag-green">학문적 방향</span>
              <div class="sub">① 미시적 측면</div>
              <ul class="pts">
                <li>노동자 개인의 일상생활 <b>부적응 문제 해결</b>에 초점 (정신건강, 직무 스트레스, 가족 문제)</li>
                <li><b>종업원 원조프로그램</b>, 기업경영 방법으로서의 산업복지</li>
                <li>기업의 사회적 책임·자원봉사, 욕구측정기법, 인사노무관리</li>
                <li>미국의 산업사회사업, 독일의 산업사회사업, 일본의 산업상담</li>
              </ul>
              <div class="sub">② 거시적 측면</div>
              <ul class="pts green">
                <li>산업사회의 생성·지배구조, 산업사회와 민주주의</li>
                <li><b>노동운동</b>, 노동의 인간화, <b>인간소외</b>, 노사관계</li>
                <li>사회보험, 고용보험, 산업복지의 역사</li>
              </ul>
              <div class="sub">한국 산업복지의 학문적 방향성</div>
              <div class="hbox hbox-yellow">
                현대 산업사회에서 산업복지 접근을 위해 필요한 것<br>
                · 노동의 명확한 개념과 역사적 배경<br>
                · 전통적 노동시장과 노동시장 확대에 대한 이해<br>
                · <b>노동권과 사회권의 관계성</b><br>
                · 산업복지와 복지국가 발전의 역학관계에 대한 이해
              </div>
            `
          },
          {
            icon: '⚖️', title: '산업복지의 주체·역학관계 & 노동소외 ★',
            html: `
              <span class="tag tag-red">핵심 기출</span>
              <div class="sub">산업복지의 주체와 역학관계 ★</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>산업복지의 주체</b></td><td>노동 / 자본 / 국가 → 3자 간의 <b>평등한 관계성</b>에 기초해야 함</td></tr>
                <tr><td><b>산업복지의 역학관계</b></td><td>실제로는 국가 &gt; 자본 &gt; 노동으로 귀결됨</td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                <b>산업복지 주체가 아닌 것</b> [기출]: <b>토지</b> (주체: 국가·자본·노동)
              </div>
              <div class="sub">작업장에서의 노동소외 [기출] ★</div>
              <ul class="pts red">
                <li>아동노동: 6~7세의 아동 노동 성행</li>
                <li>장시간 노동: 12~14시간 장시간 노동의 일반화</li>
                <li>열악한 환경: 안전하지 못한 작업장 환경, 빈번한 산업재해</li>
                <li>저임금: 낮은 임금</li>
                <li>자본과 국가가 외면 → 노동자들의 <b>자조적인 공제조합</b>으로 해결</li>
              </ul>
              <div class="sub">조직된 노동의 산업복지 확보 [기출] ★</div>
              <div class="flow">
                <span class="flow-item red">불평등한 권력관계</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item yellow">노동자의 조직화 (노동조합)</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">산업복지 제도적 보장</span>
              </div>
              <ul class="pts green" style="margin-top:8px">
                <li>18세기 조직된 노동 → 임금보호, 노동시간의 제한, 휴게시간·휴일·위생시설, <b>아동노동 금지</b></li>
              </ul>
              <div class="sub">산업복지 방향성 — 산업문제의 본질</div>
              <div class="hbox hbox-purple">
                시장의 논리가 작업장의 인간을 <b>"경제적 동물로 전락"</b>시킴 [기출]<br>
                → 이를 <b>노동 상품화</b>라 함<br>
                → 해결: <b>구조에 대한 인식과 자각</b>이 우선 (노동-자본-국가 3자 관계성)
              </div>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>[기출 핵심 정리]</b><br>
                · 작업장 노동소외 현상이 <b>아닌 것</b> → <b>탈상품화</b><br>
                · 산업복지 방향성에서 "경제적 동물로 전락" → <b>노동 상품화</b><br>
                · 인간소외를 바라보는 관점 → <b>구조에 대한 인식자각</b>
              </div>
            `
          },
          {
            icon: '✅', title: '1강 핵심 체크 — 근대 이전 노동 총정리',
            html: `
              <span class="tag tag-green">체크리스트</span>
              <ul class="pts">
                <li><b>인간과 노동</b>은 분리될 수 없는 본질적 관계</li>
                <li>동물은 자연 법칙, 즉 <b>보이지 않는 우리(Pinfold)</b> 안에서 생존 활동</li>
                <li>인간은 사고와 소통을 통해 지식과 지혜를 축적 → 시간이 <b>우상향</b>으로 발전</li>
                <li>원시 공동체에서 <b>잉여와 소유</b>가 발생하며 수직적 관계가 시작</li>
                <li>노예제·봉건제 사회에서 노동은 <b>신분적 종속</b>의 성격을 가짐</li>
                <li>중상주의 체제에서 노동이 임금을 매개로 거래되며 <b>인간과 노동의 분리</b> 발생</li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>생산력 향상의 3요소</b><br>
                노동력 + 노동수단 + 노동대상
              </div>
            `
          },
          {
            icon: '🏭', title: '작업장의 의미와 산업복지의 시작 ★ [기출]',
            html: `
              <span class="tag tag-blue">보충 핵심</span>
              <div class="hbox hbox-blue">
                <b>작업장(노동현장)</b>은 노동하는 시민들의 생존과 행복 달성을 위한 물리적 공간이며,<br>
                노동자의 안전과 노동 그 자체는 기업과 국가 발전, 나아가 <b>복지국가</b>와 직결됨
              </div>
              <div class="sub">작업장의 역할과 의미</div>
              <ul class="pts">
                <li>공동체의 행복 달성을 위한 상품과 서비스의 <b>생산 현장</b></li>
                <li>노동자와 고용주의 개인적 계약관계가 노동 vs 자본의 <b>집단적 관계</b>로 확대</li>
                <li>자본은 상품·서비스 가격과 임금 조정을 통해 <b>잉여이윤</b>을 축적</li>
                <li>고용주가 노동자에 대해 불평등한 계약을 통해 <b>우위의 권력관계</b> 유지</li>
              </ul>
              <div class="flow" style="margin-top:8px">
                <span class="flow-item red">시장 논리 강화</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item yellow">자본가 이익 추구 공간</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">사회 지배 구조로 고착</span>
              </div>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>2강 결론</b><br>
                작업장 노동소외의 본질을 이해하고 해결 관점과 방법을 찾아가는 것이<br>
                <b>산업복지의 시작</b>
              </div>
            `
          }
        ]
      },
      {
        num: '3강', name: '산업복지의 분류와 관점 Ⅰ',
        cards: [
          {
            icon: '🏗️', title: '사회복지와 산업복지의 위치 규정 [기출]',
            html: `
              <span class="tag tag-blue">핵심 기출</span>
              <table class="comp-table">
                <tr><th>구분</th><th>위계적 구조</th><th>수평적 구조</th></tr>
                <tr><td><b>관계</b></td><td>사회복지(상위) &gt; 산업복지(하위)</td><td>사회복지 = 산업복지 (독립적·동등)</td></tr>
                <tr><td><b>복지 역할</b></td><td>정부 역할 <b>축소</b> 모형</td><td>정부 역할 <b>강화</b> 모형</td></tr>
                <tr><td><b>정책 우선순위</b></td><td>경제 &gt; 노동 &gt; 복지</td><td>경제 = 노동 = 복지</td></tr>
                <tr><td><b>부처 서열</b></td><td>기재부 &gt; 고용부 &gt; 복지부</td><td>기재부 = 고용부 = 복지부</td></tr>
              </table>
              <div class="sub">접근 방식의 분류 [기출] ★</div>
              <table class="comp-table">
                <tr><th>접근</th><th>특성</th><th>구조</th></tr>
                <tr><td><b>대상 중심 개인적 접근</b></td><td>사람을 대상화, 복지를 노동자 개인에 대한 부분으로 봄</td><td><b>위계적</b> 관점</td></tr>
                <tr><td><b>환경 중심 구조적 접근</b></td><td>복지를 노동자가 일하는 작업장 영역에 대한 부분으로 봄</td><td><b>수평적</b> 관점</td></tr>
              </table>
              <div class="hbox hbox-green" style="margin-top:8px">
                ★ 핵심 공식: <b>대상 = 개인적 = 위계적</b> / <b>환경 = 구조적 = 수평적</b>
              </div>
            `
          },
          {
            icon: '🎯', title: '대상체계적 관점 ★★',
            html: `
              <span class="tag tag-purple">핵심 ★★</span>
              <div class="hbox hbox-blue">
                관점의 주체: <b>기업</b>이 산업복지 실시의 주체<br>
                노동자를 <b>서비스 수혜자·복지프로그램 대상자</b>로 봄<br>
                산업복지의 주된 영역은 <b>작업장으로 한정</b>됨<br>
                <b>임의성</b>: 기업이윤에 따라 프로그램 양·질이 달라짐
              </div>
              <div class="sub">대상체계의 구분 [기출] ★★</div>
              <table class="comp-table">
                <tr><th>차수</th><th>대상</th><th>프로그램 영역</th><th>내용</th></tr>
                <tr><td><b>1차</b></td><td>노동자 개인</td><td>임금노동환경</td><td>임금, 노동시간, 안전 등 기본 고용조건</td></tr>
                <tr><td><b>2차</b></td><td>노동자의 가족</td><td>복리후생</td><td>부가급여: 수당, 상여금, 건강지원, 학자금, 직장보육시설, 급식 등</td></tr>
                <tr><td><b>3차</b></td><td>지역사회</td><td>사회공헌</td><td>기업의 이미지 향상을 통한 이윤 추구 투자의 개념</td></tr>
              </table>
              <div class="sub">프로그램 성격 분류</div>
              <ul class="pts yellow">
                <li><b>시혜적 차원</b>: 개인적 능력과 고용조건에 따라 양·질에서 차이 발생</li>
                <li><b>투자적 개념</b>: 생산성과 이윤을 향상시키기 위한 투자의 성격</li>
                <li><b>신자유주의적 요소</b>: 노동력 효과성 평가, 정부에 규제 완화 요구</li>
                <li><b>잔여주의·선별주의</b>: 성과자 중심 집중 지원 → <b>미국식 자유주의 복지국가</b>에서 활용</li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>청년 선호 기업 복지 수준</b> (2019년 통계청):<br>
                국가기관 &gt; 공기업 &gt; 대기업 &gt; 창업/자영업 &gt; 외국계 &gt; 전문직 &gt; 중소기업
              </div>
            `
          },
          {
            icon: '⚠️', title: '대상체계적 관점의 사회적 의미·특징 [기출] ★',
            html: `
              <span class="tag tag-red">기출 핵심</span>
              <div class="sub">사회적 의미 [기출] ★</div>
              <ul class="pts red">
                <li>기업의 사회적 책임 = <b>경제적 책임 + 윤리적 책임</b> (경제적 책임이 윤리적 책임보다 큼)</li>
                <li>산업복지에서 <b>"사회적 의미"</b> = <b>경쟁기제의 의미</b> [기출]</li>
                <li>유능한 노동자에게 부가적 임금을 더 주는 것 → <b>노동조합을 약화</b>시킴</li>
                <li>공적복지·사회보장이 낮을 때 대기업 복리후생이 국가복지 역할을 대신</li>
              </ul>
              <div class="sub">비판과 논쟁</div>
              <ul class="pts yellow">
                <li><b>비판</b>: 소득격차가 복지혜택의 격차로 이어짐, 지속성이 없음, <b>사회통합을 저해</b></li>
                <li><b>논쟁</b>: 기업 이윤을 시장임금 vs 사회임금으로 분배할 것인가?</li>
              </ul>
              <div class="sub">특징 ★</div>
              <ul class="pts purple">
                <li>우수 인재 이탈 방지, 노동력의 안정적 확보를 통한 이윤 축적이 목표</li>
                <li><b>가족 참여 프로그램</b>으로 기업에 대한 귀속의식·일체감 강화</li>
                <li>사회 안전망이 낮을수록 강화됨</li>
                <li>작업장별 복지의 <b>불평등과 소외</b>를 당연한 것으로 여기는 차별적 가치체계 구축</li>
                <li><b>능력 인플레이션</b> 현상 → 부유한 계층에 능력 집중 → <b>양극화</b> 확산</li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>[기출 핵심 정리]</b><br>
                · 대상체계적 관점과 거리가 먼 것 → <b>미시적 관점 노·사·정 공동책임</b><br>
                · 거시적 접근방법으로 옳지 않은 것 → <b>실천적 접근방향</b> (실천적 접근은 미시적)<br>
                · 대표 국가 → <b>미국</b> (자유주의 복지국가)<br>
                · 미국 선호 기업: 구글 &gt; 코스트코 &gt; 페이스북 &gt; 마이크로소프트 &gt; 아마존
              </div>
            `
          },
          {
        icon: '💬', title: '대상체계적 관점의 비판·논쟁 보충 ★ [기출]',
        html: `
          <span class="tag tag-yellow">보충 기출</span>
          <div class="sub">대상체계적 관점의 비판</div>
          <ul class="pts red">
            <li>소득격차가 복지혜택의 격차로 이어짐</li>
            <li>고용관계에 기반하므로 복지의 <b>지속성</b>이 약함</li>
            <li>작업장별 복지 격차가 커져 복지국가의 정책 목표인 <b>사회통합을 저해</b></li>
            <li>공적 사회보장이 낮을수록 대기업 복리후생이 국가복지 역할을 대신하게 됨</li>
          </ul>
          <div class="sub">핵심 논쟁</div>
          <table class="comp-table">
            <tr><th>논쟁 지점</th><th>내용</th></tr>
            <tr><td><b>이윤의 성격</b></td><td>공동체 소비로 발생한 기업 이윤을 사회적 가치로 볼 것인가, 기업의 이윤으로만 볼 것인가</td></tr>
            <tr><td><b>분배 방식</b></td><td>기업 중심의 <b>시장임금</b>으로 분배할 것인가, 공동체 전체의 <b>사회임금</b>으로 분배할 것인가</td></tr>
            <tr><td><b>사회적 의미</b></td><td>산업복지에서 사회적 의미란 결국 <b>경쟁기제의 의미</b></td></tr>
          </table>
          <div class="sub">수평적 구조 사례 보충</div>
          <div class="hbox hbox-blue">
            정부의 의료보험요율 산정에서 지역의료보험과 직장의료보험의 차등 여부에 따라<br>
            기업의 산업복지 정책이 달라질 수 있음
          </div>
          <div class="hbox hbox-yellow" style="margin-top:8px">
            <b>대표 국가</b>: 미국 자유주의 복지국가<br>
            <b>미국 선호 기업</b>: 구글 &gt; 코스트코 &gt; 페이스북 &gt; 마이크로소프트 &gt; 아마존
          </div>
        `
        }
        ]
      },
      {
        num: '4강', name: '산업복지의 분류와 관점 Ⅱ',
        cards: [
          {
            icon: '🔄', title: '구조체계적 관점 — 개념과 주체 ★★ [기출]',
            html: `
              <span class="tag tag-blue">핵심 기출</span>
              <div class="hbox hbox-blue">
                산업복지의 영역을 <b>작업장 + 그것을 둘러싼 환경·구조 전체</b>로 확대<br>
                작업장을 <b>복지국가 발전의 출발점</b>으로 인식<br>
                작업장은 상품·서비스의 생산을 통해 <b>개인·가족·공동체의 행복을 달성</b>하는 장소
              </div>
              <div class="sub">산업복지의 3주체 [기출] ★</div>
              <div class="hbox hbox-green">
                <b>노동(노동조합) + 자본(고용주/기업) + 국가(정부)</b><br>
                → [기출] 산업복지 주체가 아닌 것 = <b>토지</b>
              </div>
              <table class="comp-table">
                <tr><th>항목</th><th>내용</th></tr>
                <tr><td><b>근거</b></td><td>베르사이유조약에 의거 ILO 설립 → "노동의 탈상품화 가치는 지켜져야 한다"</td></tr>
                <tr><td><b>이유</b></td><td>시장자본주의 발전 과정에서 발생하는 불평등 문제의 당사자는 勞使政 3자</td></tr>
                <tr><td><b>의제</b></td><td>'노동과 자본의 불평등 관계 해소'</td></tr>
                <tr><td><b>내용</b></td><td>노동 3권 보장 / 임금 및 노동조건 개선 / 기술발전에 따른 직업교육 / 사회통합을 위한 勞·資 상호협력</td></tr>
                <tr><td><b>방식</b></td><td>1차 → 작업장 단체협상 ▷ 2차 → 사회적 대화를 통한 사회적 타협</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                예) 독일 → 디지털·AI·공장자동화에 대처하기 위해 해고 대신 <b>평생교육으로 노동자 재배치</b>
              </div>
            `
          },
          {
            icon: '🎯', title: '산업복지의 기조와 갈등의 제도화 ★★ [기출]',
            html: `
              <span class="tag tag-red">기출 핵심</span>
              <div class="sub">산업복지의 기조 [기출] ★</div>
              <div class="hbox hbox-red">
                [기출] 산업복지의 목표기조가 <b>아닌 것</b> → <b>산업재해 감소</b> ❌
              </div>
              <div class="hbox hbox-blue" style="margin-top:8px">
                <b>목표: 작업장에서의 불평등 해소 → 노동계층의 사회경제적 지위 향상 → 사회통합</b><br>
                · 기조(基調): 행동·사상 등의 바탕에 깔려 있는 주된 흐름이나 방향<br>
                · 기제(機制): 인간의 행동에 영향을 미치는 심리 작용이나 원리
              </div>
              <div class="sub">갈등의 제도화 [기출] ★</div>
              <ul class="pts">
                <li>시장민주주의 발전 → 다양한 갈등 등장 (계급, 계층, 인종, 성별, 민족, 종교, 지역, 세대)</li>
                <li>갈등을 외면하지 않고 <b>인정하고 제도적 틀 안에서 해결</b> → 사회적 합의</li>
                <li>갈등으로 인한 사회적 비용 최소화</li>
                <li>대표적 갈등의 제도화: 노동-자본-정부의 3자 관계 (작업장 영역 기본)</li>
                <li>勞·使 간의 갈등·교섭·타협에 대한 규칙과 제도가 만들어지는 과정 → <b>노동자조직 / 사용자단체 / 정부(국가)</b>의 역할이 명확해짐</li>
              </ul>
            `
          },
          {
            icon: '⚖️', title: '1차적 해결 vs 2차적 해결 ★★ [기출]',
            html: `
              <span class="tag tag-purple">핵심 ★★</span>
              <table class="comp-table">
                <tr><th>구분</th><th>주체</th><th>내용</th></tr>
                <tr><td><b>1차적 해결</b></td><td>작업장 영역의 勞·使</td><td><b>시장임금의 균형</b> (단체협상)</td></tr>
                <tr><td><b>2차적 해결</b></td><td>사회적 영역의 勞·使·政</td><td><b>사회임금의 확대</b> (사회적 타협)</td></tr>
              </table>
              <div class="sub">1차적 해결방안 [기출]</div>
              <div class="hbox hbox-red">
                [기출] 1차적 해결방안이 <b>아닌 것</b> → <b>산업재해보험 의무화</b> ❌ (이는 2차적 해결에 해당)
              </div>
              <ul class="pts">
                <li><b>단결권</b>: 노동자들의 이해관계를 대변할 노동조합 결성</li>
                <li><b>단체교섭권</b>: 임금 및 노동조건에 관한 교섭 진행 (헌법으로 보장)</li>
              </ul>
              <div class="sub">2차적 해결방안 [기출]</div>
              <ul class="pts green">
                <li><b>노동권 보장</b>: 노동 3권의 헌법 보장 / <b>근로기준법</b>: 임금·노동환경의 법적 보호</li>
                <li><b>사회권 보장</b>: 사회보험을 통한 사회임금 확보<br>
                  → <b>전국민 고용보험제도 / 직장→지역의료보험 확대 / 실업상태에도 노동의 본질 지켜내기</b></li>
                <li><b>적극적 노동시장 정책</b>: 공공부문 일자리 창출, 임금보조금, 직업훈련, 최저임금제, 사회적 약자 고용촉진, 산업재해 징벌제도</li>
                <li><b>전통적·신사회위험 정책</b>: 일·가정 양립제도, 직장내 고용차별 방지, 장애인고용촉진, 비정형노동 법률적 보호</li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                [기출] 고용기회 상실 위험에 대응하는 것 → <b>전국민 고용보험제도의 도입</b>
              </div>
            `
          },
          {
            icon: '✊', title: '노동 3권 ★ [기출]',
            html: `
              <span class="tag tag-blue">헌법 제33조</span>
              <div class="hbox hbox-blue">
                <b>헌법 제33조</b> ① 근로자는 근로조건의 향상을 위하여 자주적인 <b>단결권·단체교섭권·단체행동권</b>을 가진다.
              </div>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>권리</th><th>내용</th><th>특징</th></tr>
                <tr><td><b>단결권</b></td><td>노동자들이 주체가 되어 자주적으로 노동조합 조직</td><td>경제적·공제적·정치적·사회문화적 기능</td></tr>
                <tr><td><b>단체교섭권</b></td><td>임금·근로시간·작업장 환경 등에 관한 교섭 진행</td><td>단체협약은 조합 가입 노동자에게 적용</td></tr>
                <tr><td><b>단체행동권</b></td><td>단체교섭 거부 또는 결렬 시 파업 등 노동쟁의</td><td>노사 간 협상 결렬에 따른 최후적 수단</td></tr>
              </table>
              <div class="sub">노동 3권의 약화 원인 [기출] ★</div>
              <div class="hbox hbox-red">
                [기출] 노동 3권의 약화 원인이 <b>아닌 것</b> → <b>단체교섭</b> ❌ (단체교섭은 노동권 행사 수단)
              </div>
              <ul class="pts red">
                <li>산별노조와 산별교섭의 어려움 (기업별 노조 중심 구조로 연대 약화)</li>
                <li>사회임금 정책의 압력 → 노동권 위축</li>
                <li>노동시민 전체를 대표하는 노동조합 불가 (특수노동자·비정규직 등 제외)</li>
              </ul>
              <div class="sub">특수노동자의 특징 [기출]</div>
              <div class="hbox hbox-yellow">
                [기출] 특수노동자(예: 대리운전)의 특징이 <b>아닌 것</b> → <b>단체행동권</b> ❌<br>
                특수노동자의 특징: <b>노동의 원자화 / 고용관계의 개별화 / 노동의 조직화 방지</b>
              </div>
            `
          },
          {
            icon: '📊', title: '대상체계 vs 구조체계 비교 총정리 ★★ [기출]',
            html: `
              <span class="tag tag-purple">최종 비교</span>
              <table class="comp-table">
                <tr><th>비교 항목</th><th>대상체계적 관점</th><th>구조체계적 관점</th></tr>
                <tr><td><b>접근 방식</b></td><td>개인적 (미시적)</td><td>구조적 (거시적)</td></tr>
                <tr><td><b>주체</b></td><td>기업</td><td>노동·자본·국가 (노사정 3자)</td></tr>
                <tr><td><b>구조</b></td><td>위계적</td><td>수평적</td></tr>
                <tr><td><b>이윤 분배 기준</b></td><td>경쟁력</td><td>연대성 (재분배)</td></tr>
                <tr><td><b>복지 형평성</b></td><td>고용조건에 따른 불평등</td><td>모든 노동자에게 차별없이 적용</td></tr>
                <tr><td><b>고용기회 상실 대응</b></td><td>개인의 책임</td><td>전국민 고용보험·연금·의료보험</td></tr>
                <tr><td><b>복지국가 유형</b></td><td>자유주의 복지국가 (미국식)</td><td>사회민주주의 복지국가 (북유럽식)</td></tr>
                <tr><td><b>한국 현실</b></td><td>미시적·잔여적 접근 더 활성화</td><td>구조적 체계의 산업복지 미비</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>[4강 기출 핵심 8선]</b><br>
                1. 목표기조가 아닌 것 → <b>산업재해 감소</b><br>
                2. 1차적 해결방안이 아닌 것 → <b>산업재해보험 의무화</b><br>
                3. 고용기회 상실 대응 → <b>전국민 고용보험제도 도입</b><br>
                4. 노동 3권의 약화 원인이 아닌 것 → <b>단체교섭</b><br>
                5. 특수노동자의 특징이 아닌 것 → <b>단체행동권</b><br>
                6. 산업복지 주체가 아닌 것 → <b>토지</b><br>
                7. 인간소외를 바라보는 관점 → <b>구조에 대한 인식자각</b><br>
                8. 환경 기반 접근방법 → <b>수평적</b>
              </div>
            `
          }
        ]
      },
      {
        num: '5강', name: '노동권 보호와 지원: 헌법과 노동권 보장',
        cards: [
          {
            icon: '⚖️', title: '노동권과 생존권 ★ [기출]',
            html: `
              <span class="tag tag-blue">핵심 기출</span>
              <div class="sub">기본 개념</div>
              <ul class="pts">
                <li><b>목적</b>: 개인, 가족의 생존과 공동체의 유지를 보장</li>
                <li><b>의미</b>: 시장자본주의 체제에서 본질적 삶의 수단이자 부(富)의 원천</li>
                <li><b>상징</b>: 인간의 조건 = 노동 = 직업 = 공동체의 복리후생 달성</li>
              </ul>
              <div class="sub">노동권과 사회권의 관계</div>
              <table class="comp-table">
                <tr><th>등식</th><th>내용</th></tr>
                <tr><td>노동권 보장 = <b>사회권 보장</b></td><td>개인과 공동체의 생존권 보장</td></tr>
                <tr><td>복지국가의 수준</td><td><b>노동의 탈상품화</b></td></tr>
                <tr><td>산업복지 = 사회복지</td><td><b>사회정책</b></td></tr>
              </table>
              <div class="sub">노동의 탈상품화 [기출] ★</div>
              <div class="hbox hbox-green">
                <b>"노동은 상품이 아니다" = 탈상품화 = 복지국가 수준을 측정하는 지표</b>
              </div>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>구분</th><th>경로</th><th>제도</th></tr>
                <tr><td>① 고용 보장</td><td>고용 보장 → 행복 달성의 생활 유지</td><td>노동권 확립 → 노동권 보장 제도</td></tr>
                <tr><td>② 고용 미유지</td><td>고용 없이도 기본적 생활 유지</td><td>사회권 확립 → 사회보장 제도</td></tr>
              </table>
            `
          },
          {
            icon: '📜', title: '헌법 제32~34조 노동권 조항 ★ [기출]',
            html: `
              <span class="tag tag-red">헌법 조문</span>
              <div class="sub">제32조 (근로의 권리)</div>
              <ul class="pts">
                <li>① 모든 국민은 근로의 권리를 가짐. 국가는 <b>적정임금의 보장</b>에 노력하며 <b>최저임금제</b>를 시행하여야 함</li>
                <li>③ 근로조건의 기준은 <b>인간의 존엄성을 보장</b>하도록 법률로 정함</li>
                <li>④ 여자의 근로는 특별한 보호, 고용·임금·근로조건에서 부당한 차별을 받지 아니함</li>
                <li>⑤ 연소자의 근로는 특별한 보호를 받음</li>
                <li>⑥ 국가유공자·상이군경 및 전몰군경의 유가족은 <b>우선적으로 근로의 기회</b>를 부여받음</li>
              </ul>
              <div class="sub">제33조 (노동3권) ★ [기출]</div>
              <div class="hbox hbox-blue">
                ① 근로자는 근로조건의 향상을 위하여 자주적인 <b>단결권·단체교섭권·단체행동권</b>을 가진다.<br>
                ② 공무원인 근로자는 법률이 정하는 자에 한하여 노동3권을 가짐<br>
                ③ 주요방위산업체 근로자의 단체행동권은 법률로 제한 가능
              </div>
              <div class="sub">제34조 (사회복지권)</div>
              <ul class="pts green">
                <li>① 모든 국민은 인간다운 생활을 할 권리를 가짐</li>
                <li>② 국가는 사회보장·사회복지의 증진에 노력할 의무를 짐</li>
                <li>⑤ 생활능력이 없는 국민은 국가의 보호를 받음</li>
                <li>⑥ 국가는 재해를 예방하고 국민을 보호하기 위하여 노력</li>
              </ul>
            `
          },
          {
            icon: '🔒', title: '노동권 보호의 의미 & 노동3권이 지켜지지 않는 이유 ★ [기출]',
            html: `
              <span class="tag tag-yellow">핵심 원칙</span>
              <div class="hbox hbox-blue">
                노동권과 사회권은 헌법에 보장되어 있다는 명문적 규정에만 머물지 않고, <b>실질적으로 보장</b>하는 것이 중요함
              </div>
              <div class="sub">노동3권이 지켜지지 않는 이유 ★</div>
              <ul class="pts red">
                <li>자본과 국가에 의해 산업복지 개념이 <b>미시적 측면(대상체계적 관점)</b>에서 규정됨</li>
                <li>노동자와 고용주의 <b>개인적 계약관계</b>에 따른 접근만 인정</li>
              </ul>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>문제</th><th>설명</th></tr>
                <tr><td><b>노동의 원자화</b></td><td>개별 노동으로 국한된 상태를 유지</td></tr>
                <tr><td><b>고용관계의 개별화</b></td><td>임금과 근무환경에 대한 이윤 분배(비용투입) 최소화</td></tr>
                <tr><td><b>노동의 조직화 방지</b></td><td>불평등한 권력관계 유지</td></tr>
                <tr><td>⇒ <b>시장이윤의 축적</b></td><td>개인과 가족의 노동이 도구화, 공동체에 대한 사회적 가치의 분배가 시장의 자선 대상으로 한정</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                예) 대리운전기사, 제화공, 학습지 교사 → 법제도를 거쳐야 노동자성이 인정됨<br>
                → 자본이 노동-자본의 계약관계를 <b>개인적 수준으로 국한</b>시켜 이득을 취하려는 목적
              </div>
            `
          },
          {
            icon: '🤝', title: '노동3권의 내용 ★ [기출]',
            html: `
              <span class="tag tag-blue">단결권 · 단체교섭권 · 단체행동권</span>
              <div class="sub">1) 단결권과 노동조합의 기능 ★</div>
              <table class="comp-table">
                <tr><th>기능</th><th>내용</th></tr>
                <tr><td><b>경제적 기능</b></td><td>단체교섭 및 단체협약을 통한 노동조건의 유지·개선</td></tr>
                <tr><td><b>공제적 기능</b></td><td>조합원 상호부조 — 질병, 재해, 사망, 퇴직 등에 스스로 적립한 기금으로 지원</td></tr>
                <tr><td><b>정치적 기능</b></td><td>특정 법률 제·개정 촉구 또는 반대 — 정치활동을 통해 종국적으로 경제적 목적 달성</td></tr>
                <tr><td><b>사회·문화적 기능</b></td><td>사회 압력단체로 자리함으로써 사회·문화적 세력으로 기능</td></tr>
              </table>
              <div class="sub">2) 단체교섭과 단체협약 ★ [기출]</div>
              <ul class="pts">
                <li>개인 간 노동 계약을 <b>작업장 단위의 단체교섭으로 확대</b></li>
                <li>확대 경로: 작업장 단위 → 도시에서 산업 전체(연대임금제도) → 정책으로 확대(최저임금제·생활임금제)</li>
                <li><b>한계성</b>: 정리해고, 구조조정, 민영화 등은 단체협상 이슈로 인정되지 못함</li>
                <li>단체협약의 적용: 조합에 가입한 노동자 + 작업장 50% 초과 시 전체 적용<br>
                  단, <b>사내하청·위탁·파견·용역 등 간접고용 노동자는 제한</b> → 정규직 이기주의 양산 측면</li>
              </ul>
              <div class="sub">3) 단체행동권: 노동쟁의 ★</div>
              <div class="hbox hbox-purple">
                사용자가 단체교섭을 거부하거나 결렬될 경우 <b>파업 같은 노동쟁의</b>를 통해 단체교섭을 강제<br>
                고용불안 문제 시 1개월 이상 장기화되는 경우도 발생
              </div>
              <div class="sub">노동권의 자유권적·사회권적 의미 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>성격</th><th>내용</th></tr>
                <tr><td><b>자유권적 성격</b></td><td>작업장에서의 불평등한 고용관계에 기반해 자유로운 개인이 임금과 작업환경, 고용주에게 구속되는 것을 방지</td></tr>
                <tr><td><b>사회권적 성격</b></td><td>국가의 역할과 책임을 법률적 조항으로 명시하여 사회적 규범과 가치로 확립</td></tr>
              </table>
            `
          },
          {
            icon: '📋', title: '5강 기출 핵심 정리',
            html: `
              <span class="tag tag-yellow">기출 요약</span>
              <table class="comp-table">
                <tr><th>기출 포인트</th><th>핵심 내용</th></tr>
                <tr><td>노동의 탈상품화 의미</td><td>복지국가 수준의 지표, 고용 보장 또는 사회안전망으로 기본생활 유지</td></tr>
                <tr><td>복지국가의 노동권 보장 정책</td><td>고용보장, 적정임금 보장, 실업 시 사회안전망 작동 (정규직-비정규직 차별 강화는 ❌)</td></tr>
                <tr><td>노동3권 구성</td><td>단결권, 단체교섭권, 단체행동권 (단체노동권 ❌)</td></tr>
                <tr><td>노동권과 사회권의 관계</td><td>1차적(노동-자본 해결) → 2차적(국가 참여) 확대 = 노동권 기반 사회권 보장</td></tr>
                <tr><td>구조체계적 관점</td><td>산업복지를 노동-자본-국가라는 구조적 측면에서 접근</td></tr>
                <tr><td>노동자성 인정 문제</td><td>대상체계적 관점 + 개인적 계약관계에 따른 접근만 인정</td></tr>
              </table>
              <div class="hbox hbox-green" style="margin-top:8px">
                <b>복지국가의 시작은 작업장에서 시작</b><br>
                노동과 복지는 등치된 개념<br>
                "노동은 상품이 아니다" = <b>탈상품화</b> = 복지국가 수준의 지표
              </div>
            `
          }
        ]
      },
      {
        num: '6강', name: '작업장 위험, 사회적 위험으로의 확대',
        cards: [
          {
            icon: '⚠️', title: '작업장의 위험과 위험의 계급적 성격 ★ [기출]',
            html: `
              <span class="tag tag-red">기출 핵심</span>
              <div class="sub">작업장의 위험</div>
              <table class="comp-table">
                <tr><th>항목</th><th>내용</th></tr>
                <tr><td><b>긍정 효과</b></td><td>임금 + 사회적 가치 → 공동체 모두에게 이익 제공</td></tr>
                <tr><td><b>부정 효과</b></td><td>위험이 필연적으로 수반됨 → <b>계급적 성격</b>을 지니며 <b>저임금 영역에 집중</b> [기출]</td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                ★ 생산에 투입되는 노동은 결국 공동체를 위한 것<br>
                → <b>작업장의 위험은 사회적 책임</b> [기출]
              </div>
              <div class="sub">위험의 계급적 성격 ★ [기출]</div>
              <ul class="pts red">
                <li>위험 분배의 역사는 <b>부의 분배와 마찬가지로 계급 유형에 밀착</b></li>
                <li><b>부는 상층에 축적</b>되지만, <b>위험은 하층에 축적</b>됨 [기출]</li>
                <li>부유한 계급은 위험으로부터의 안전과 자유를 구매하는 것이 용이함</li>
                <li><b>고위험의 작업장은 고임금 노동자가 아닌 저임금 노동자가 배치될 가능성이 많음</b> [기출]</li>
                <li>비숙련노동자, 이주노동자, 여성노동자, 청년노동자, 비정규직노동자에게 위험이 집중됨</li>
              </ul>
              <div class="sub">작업장 위험에 대한 접근</div>
              <table class="comp-table">
                <tr><th>관점</th><th>작업장 위험 해석</th></tr>
                <tr><td><b>대상체계적 관점</b></td><td>개인의 책임</td></tr>
                <tr><td><b>구조체계적 관점</b></td><td>사회 구조적 문제</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                위험이 내재된 작업장에서의 노동 계약을 감수하는 이유 [기출] → <b>임금</b>
              </div>
            `
          },
          {
            icon: '🔺', title: '위험의 사회적 확장과 계급화 ★ [기출]',
            html: `
              <span class="tag tag-orange">사회적 확장</span>
              <div class="sub">노동의 유연화와 위험의 계층화</div>
              <ul class="pts yellow">
                <li>중층적 계약관계에 따른 위험의 몰아주기: <b>위험의 외주화</b> [기출]</li>
                <li>저임금 불안전한 노동환경의 제도화</li>
                <li>집중 대상: 여성, 청년층, 외국인 노동자</li>
                <li>직무영역: 물리적, 화학적, 생물학적, 심리사회적 위험요인이 집중된 노동현장</li>
                <li>콜센터 등의 감정노동 관련 정신질환 고위험군, 배달 노동 등의 특수고용 집중 배치, 3D업종 등</li>
              </ul>
              <div class="sub">위험의 사회적 확장 ★ [기출]</div>
              <div class="hbox hbox-red">
                <b>확장 순서 [기출]</b>: 작업장의 위험(노동자) → 가족의 위험 → 사회적 위험
              </div>
              <ul class="pts" style="margin-top:8px">
                <li>작업장에서의 위험을 승인하게 되면, 확장된 사회적 위험도 승인하게 됨 → <b>안전불감증</b></li>
                <li>복지국가 모델에서 산업재해를 사회서비스 영역으로 포함: <b>산재보험(베버리지 보고서)</b></li>
                <li>부를 분배하는 경제적·사회적 지위(작업장 기반)는 위험을 분배하는 경제적·사회적 지위(사회적 영역)와 <b>동일하게 구조화</b>됨 (울리히 벡, 1986)</li>
              </ul>
            `
          },
          {
            icon: '🏛️', title: '작업장 안전에 대한 시민권적 접근 ★ [기출]',
            html: `
              <span class="tag tag-purple">참여권</span>
              <div class="sub">개념</div>
              <div class="hbox hbox-purple">
                작업장의 위험은 <b>사회 문제</b>이기에 시민권적 측면에서 생산과정의 안전 보장이 형성되어야 함<br>
                시민권이 <b>작업장 안전 영역으로 재확립</b> 필요 → <b>참여권</b> [기출]
              </div>
              <div class="hbox hbox-blue" style="margin-top:8px">
                <b>참여권 정의</b> (Janoski, 1998; Tucker, 2007)<br>
                작업장의 안전문제에 관해 영향력을 행사하고 <b>의사결정에 참여할 권리</b>
              </div>
              <div class="sub">노동안전 시민권 비교 ★</div>
              <table class="comp-table">
                <tr><th>구분</th><th>위로부터의 노동안전 시민권</th><th>아래로부터의 노동안전 시민권</th></tr>
                <tr><td><b>주체</b></td><td>정부</td><td>조직된 노동 시민</td></tr>
                <tr><td><b>성격</b></td><td><b>수동적이고 한정적</b></td><td><b>적극적이고 확장성</b>을 지님</td></tr>
              </table>
              <div class="sub">집단적 발언효과 (Voice Effect) ★</div>
              <ul class="pts green">
                <li>작업장의 조직된 노동에 의한 <b>아래로부터의 노동안전 시민권</b>은 <b>집단적 발언효과(voice effect)</b>를 지님 (Freeman &amp; Medoff, 1984)</li>
                <li>집단적 발언효과는 <b>전체 노동시민의 안전을 위한 연대성</b>으로 발전</li>
              </ul>
              <div class="flow" style="margin-top:8px">
                <span class="flow-item">작업장 안전</span>
                <span class="flow-arrow">+</span>
                <span class="flow-item">조직된 노동의 시민권</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">확대된 연대적 시민 안전권</span>
              </div>
            `
          },
          {
            icon: '📋', title: '6강 기출 핵심 정리',
            html: `
              <span class="tag tag-yellow">기출 요약</span>
              <table class="comp-table">
                <tr><th>개념</th><th>내용</th></tr>
                <tr><td><b>작업장 부정 효과</b></td><td>생산에 필연적으로 수반되는 위험, 계급적 성격으로 저임금에 집중</td></tr>
                <tr><td><b>위험의 외주화</b></td><td>중층적 계약관계에 따른 위험이 하층 노동자에게 전가</td></tr>
                <tr><td><b>위험의 사회적 확장 순서</b></td><td>노동자 위험 → 가족 위험 → 사회적 위험</td></tr>
                <tr><td><b>참여권</b></td><td>작업장 안전문제에 영향력 행사 및 의사결정 참여 권리</td></tr>
                <tr><td><b>집단적 발언효과</b></td><td>조직된 노동의 집단적 발언이 연대성으로 확장 (Freeman &amp; Medoff)</td></tr>
                <tr><td><b>확대된 연대적 시민 안전권</b></td><td>작업장 안전 + 조직된 노동의 시민권 → 사회 전체 안전권</td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                <b>6강 기출 포인트 핵심</b><br>
                · <b>작업장 위험은 사회적 책임</b><br>
                · <b>위험의 계급성</b>: 부는 상층에, 위험은 하층에 축적<br>
                · <b>위험의 외주화</b>: 중층적 계약 → 저임금·비정규직에 위험 집중<br>
                · <b>사회적 확장 순서</b>: 노동자 → 가족 → 사회 (3단계)<br>
                · <b>시민권적 접근 = 참여권</b><br>
                · <b>아래로부터의 시민권</b> &gt; 위로부터의 시민권 (적극적·확장성)<br>
                · <b>집단적 발언효과</b> → 연대성 → 확대된 연대적 시민 안전권
              </div>
            `
          }
        ]
      },
      {
        num: '7강', name: '사회보험: 산재보험과 고용보험',
        cards: [
          {
            icon: '🏗️', title: '산업재해의 개념과 특징 [기출]',
            html: `
              <span class="tag tag-red">기출 핵심</span>
              <div class="hbox hbox-blue">
                <b>산업재해</b> : 업무상 사유에 따른 노동자의 <b>부상·질병·신체장애·사망</b> 등
              </div>
              <div class="sub">산업재해 발생의 불가피성 ★</div>
              <table class="comp-table">
                <tr><th>원인</th><th>내용</th></tr>
                <tr><td><b>생산수단의 발전</b></td><td>기계화, 화학화, 대규모화</td></tr>
                <tr><td><b>열악한 노동환경</b></td><td>장시간 근로, 노동강도 강화, 안전설비 미비, 중층적 노동시장</td></tr>
              </table>
              <div class="sub">산업재해의 특징</div>
              <ul class="pts">
                <li>노동력 제공과 임금 보상의 <b>고용 계약 관계</b>를 전제 → 생산현장에 노동자가 편입되는 기제의 작동</li>
                <li><b>영향</b>: 노동자·가족의 생존에 대한 위협</li>
                <li><b>보상</b>: 산업재해 발생에 따른 <b>사후 구제제도</b></li>
              </ul>
              <div class="badge-row">
                <span class="badge badge-blue">① 노동자와 가족의 인간다운 생활 보장</span>
                <span class="badge badge-green">② 산업재해 노동자의 재활 및 사회 복귀</span>
              </div>
            `
          },
          {
            icon: '⚖️', title: '자본주의 초기 산재배상 3원칙 ★★ [기출]',
            html: `
              <span class="tag tag-red">기출 ★★</span>
              <div class="hbox hbox-yellow">
                기업의 이윤극대화를 추구하는 근대 산업자본주의 하에서 확립된 산업재해 배상 방식<br>
                (복지국가 이전, 조직된 노동운동의 태동기)
              </div>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>원칙</th><th>내용</th><th class="th-red">문제점</th></tr>
                <tr><td><b>① 계약 자유의 원칙</b></td><td>사용자·노동자 계약을 형식적으로 자유롭고 평등한 관계로 규정</td><td>불평등한 권력관계 불인정</td></tr>
                <tr><td><b>② 과실책임주의</b></td><td>사용자의 고의·과실이 있는 경우에만 배상 책임</td><td>노동자가 인과관계 직접 입증 → 장기소송·고액비용·해고 위험</td></tr>
                <tr><td><b>③ 위험인수의 원리</b></td><td>노동자가 계약 시 산업재해 위험을 사전에 인수했다는 논리</td><td>노동의 종속성·불평등성 외면</td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                [기출 25번] 자본주의 초기 원칙: ①계약자유 ②과실책임 ③위험인수<br>
                → <b>개인주의</b>는 해당 없음 ❌
              </div>
            `
          },
          {
            icon: '📋', title: '산업발달 시기 — 무과실책임주의와 각종 이론 ★★ [기출]',
            html: `
              <span class="tag tag-purple">핵심 ★★</span>
              <div class="hbox hbox-blue">
                과실책임주의에 대한 사회적 비판 → <b>무과실책임주의</b> 등장
              </div>
              <div class="sub">① 사용자 책임법 (The Employer's Liability Act, 1880) [기출]</div>
              <ul class="pts">
                <li><b>내용</b>: 사용자의 관리 소홀과 의무 위반에 대한 책임성 부과</li>
                <li><b>한계</b>: 여전히 노동자가 사용자의 <b>책임 소재를 밝혀야 함</b> ← 기출 포인트!</li>
              </ul>
              <div class="sub">② 노동보호입법의 등장</div>
              <ul class="pts green">
                <li>계약 자유의 원칙에 대한 수정, 약자적 지위의 노동자 생존권 보장</li>
                <li>노동조건을 <b>국가가 공권력으로 규제</b></li>
                <li><b>한계</b>: 최적이 아닌 <b>최저기준</b>에 대한 설정</li>
                <li>노동자의 집단적 결정(단결권) 강화 → <b>사회보험제도 등장의 배경</b></li>
              </ul>
              <div class="sub">③ 직업위험이론</div>
              <ul class="pts">
                <li>산업재해 = 노동자의 직업에 <b>필연적으로 따라오는 위험</b></li>
                <li>산업재해를 <b>현실적·사회적 위험</b>으로 파악 → 보상책임의 근거 명확화</li>
              </ul>
              <div class="sub">④ 노동력보상설 / ⑤ 안전배려의무설 [기출]</div>
              <table class="comp-table">
                <tr><th>이론</th><th>핵심 내용</th></tr>
                <tr><td><b>노동력보상설</b></td><td>산재 = 사용자의 지배영역(작업장)에서 발생한 위험 → 훼손된 노동력 가치를 회복시킬 <b>의무를 사용자에게 부과</b></td></tr>
                <tr><td><b>안전배려의무설</b></td><td>노동자가 사업주에게 생명·신체·건강의 <b>희생까지 제공하는 것은 아님</b> → 안전설비 제공을 사용자의 <b>본질적 의무</b>로 파악 → 사회권적 접근</td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                [기출 26번] 산업발달 시기 이론 중 "산업재해는 개인의 부주의 책임"이 <b>아닌</b> 것 → 정답: ④
              </div>
            `
          },
          {
            icon: '🛡️', title: '사회보험제도의 등장과 산재보험 내용 ★ [기출]',
            html: `
              <span class="tag tag-green">사회권적 측면</span>
              <div class="sub">사회보험제도의 등장</div>
              <div class="flow">
                <span class="flow-item red">계약자유의 원칙</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item yellow">사용자 책임법</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">사회보험제도</span>
              </div>
              <ul class="pts green" style="margin-top:8px">
                <li>국가가 보험제도 운영 + 사용자는 <b>의무적으로 가입</b></li>
                <li>산업재해를 국가로부터 보상 → <b>국가에 의한 위험의 분산</b></li>
                <li>작업장 위험 대책 = 국가의 생활보장·사회보장제도 → <b>복지국가의 시초</b></li>
                <li>2차 세계대전 이후: <b>생존권과 노동권을 동일시</b>하는 정신 확립</li>
              </ul>
              <div class="hbox hbox-blue" style="margin-top:8px">
                <b>베버리지 보고서</b> [기출]: 복지국가 형성에서 <b>제일 먼저 보편적으로 도입</b>된 사회보험제도<br>
                "사회보장의 가장 오래된 영역, 다른 사회보장 제공의 선도역할"
              </div>
              <div class="sub">산재보험 급여의 종류 [기출] ★</div>
              <table class="comp-table">
                <tr><th>급여</th><th>내용</th></tr>
                <tr><td><b>요양급여</b></td><td>업무상 부상·질병의 치유 때까지 지급되는 현물서비스</td></tr>
                <tr><td><b>휴업급여</b></td><td>요양으로 인해 취업하지 못한 기간의 소득보장</td></tr>
                <tr><td><b>장해급여</b></td><td>신체 장해로 노동능력 상실·감소에 따른 생활위험 대비</td></tr>
                <tr><td><b>상병보상연금</b></td><td>질병이 치유되지 않고 취업이 안 될 경우 지급</td></tr>
                <tr><td><b>간병급여</b></td><td>간병이 필요한 경우 지급</td></tr>
                <tr><td><b>유족급여·장의비</b></td><td>사망 시 유족에게 지급</td></tr>
                <tr><td><b>직업재활급여</b></td><td>재활 및 사회복귀 촉진을 위한 급여</td></tr>
              </table>
            `
          },
          {
            icon: '💼', title: '고용보험 ★★ [기출]',
            html: `
              <span class="tag tag-blue">기출 ★★</span>
              <div class="sub">실업의 영향</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>미시적 영향</b></td><td>노동자 + 가족의 생존권 → 경제적 불안, 박탈</td></tr>
                <tr><td><b>거시적 영향 ★</b></td><td>실업 발생 → 유휴 노동력 → 인적 자원 손실 → 구매력 저하 → 소비수요 저하 → 총수요 감소 → 구조조정 → 실업 양산의 <b>악순환</b></td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                [기출 52번] 실업의 거시적 영향이 <b>아닌</b> 것 → <b>"노동자 재고용"</b> ❌
              </div>
              <div class="sub">고용보험제도의 개념</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>전통적 의미</b></td><td>실직노동자의 생활안정을 위한 실업보험</td></tr>
                <tr><td><b>적극적 의미</b></td><td>노동시장 재진입, 고용시장 안정 → <b>적극적 노동시장 정책</b></td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                [기출 53번] 고용보험의 역할이 <b>아닌</b> 것 → <b>"임의적"</b> ❌ (고용보험은 <b>의무 가입</b>)
              </div>
              <div class="sub">고용보험 도입 역사 ★</div>
              <table class="comp-table">
                <tr><th>국가</th><th>산재보험</th><th>고용보험</th></tr>
                <tr><td><b>독일</b></td><td>1884년</td><td>1927년</td></tr>
                <tr><td><b>영국</b></td><td>1897년</td><td>1911년</td></tr>
                <tr><td><b>한국</b></td><td>—</td><td><b>1995년 도입</b></td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                도입 당시 국가 수: 산재보험 138개국 / 공적연금 139개국 / 의료보험 86개국 / <b>고용보험 48개국</b><br>
                → 다른 사회보험에 비해 <b>상대적으로 늦게</b> 도입
              </div>
              <div class="sub">고용보험의 내용 ★</div>
              <div class="badge-row">
                <span class="badge badge-blue">실업급여 (구직급여·취업촉진수당)</span>
                <span class="badge badge-green">고용안정 (고용유지·고령자·여성고용·재고용지원)</span>
                <span class="badge badge-purple">직업능력개발 (유급훈련·실업자훈련·학자금지원)</span>
              </div>
            `
          },
          {
            icon: '📋', title: '7강 핵심 총정리 ★★',
            html: `
              <span class="tag tag-yellow">총정리</span>
              <div class="sub">산재보험 배상방식 변천</div>
              <table class="comp-table">
                <tr><th>시기</th><th>원칙 / 이론</th></tr>
                <tr><td><b>자본주의 초기</b></td><td>계약 자유의 원칙 / 과실책임주의 / 위험인수의 원리</td></tr>
                <tr><td><b>산업발달 시기</b></td><td>무과실책임주의 / 사용자 책임법(1880) / 노동보호입법 / 직업위험이론 / 노동력보상설 / 안전배려의무설</td></tr>
                <tr><td><b>사회보험 등장</b></td><td>산재보험제도(복지국가 시초) / 생활보장제도 / 생존권=노동권</td></tr>
              </table>
              <div class="sub">산재보험 vs 고용보험</div>
              <table class="comp-table">
                <tr><th>구분</th><th>산재보험</th><th>고용보험</th></tr>
                <tr><td><b>목적</b></td><td>작업장 위험으로부터 보호</td><td>실업 생활안정 + 적극적 노동시장 정책</td></tr>
                <tr><td><b>성격</b></td><td>사회권적, 의무 가입</td><td>의무 가입 (임의적 ❌)</td></tr>
                <tr><td><b>내용</b></td><td>요양·휴업·장해·상병보상연금·간병·유족·직업재활급여</td><td>실업급여 / 고용안정 / 직업능력개발</td></tr>
              </table>
              <div class="sub">산재보험 운영의 한계 & 보편성 ★</div>
              <ul class="pts red">
                <li>과로사, 공황장애, 감정노동, 회사 내 따돌림 등 <b>정신적·심리적 위험</b>까지 확대 필요</li>
                <li><b>사회보험의 사각지대</b>: 인위적·제도적 사각지대 / 중층적 노동시장의 고용관계 왜곡</li>
                <li>의료보험에 비해 산재보험의 <b>접근성이 매우 어려움</b> → 간소화·신속성·전문적 지원 필요</li>
              </ul>
              <div class="hbox hbox-green" style="margin-top:8px">
                <b>산업복지의 보편성</b><br>
                노동의 보편성 ↔ 복지의 보편성<br>
                → 작업장의 재해가 <b>사회적 위험</b>으로 인정되어 <b>보편적 제도</b>로 확대되어야 함
              </div>
            `
          }
        ]
      },
      {
        num: '8강', name: '산업복지의 실제',
        cards: [
          {
            icon: '🏥', title: '산재보험 운영의 실제 — 핵심 원칙 ★ [기출]',
            html: `
              <span class="tag tag-blue">핵심 기출</span>
              <div class="hbox hbox-blue">
                작업장 노동자의 <b>보호와 지원</b>: 소득보장 + 노동복귀<br>
                <b>대상체계적 관점</b> & <b>구조체계적 관점</b>의 적절한 조화<br>
                기업 단위가 아닌 <b>정부 차원</b>의 운영
              </div>
              <div class="sub">산재 처리 흐름</div>
              <div class="flow">
                <span class="flow-item red">산재 발생</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item yellow">신체적·정신적 재활</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">작업장 복귀</span>
              </div>
              <div class="hbox hbox-green" style="margin-top:8px">
                <b>핵심</b>: 사회보험 체계 → 작업장 위험을 <b>사회적 위험으로 전환 및 대응</b>
              </div>
              <div class="sub">★ 산재보험의 본질 [기출]</div>
              <div class="hbox hbox-purple">
                복지국가는 개인의 위험을 <b>사회적 위험으로 전환</b>시키고,<br>
                위험에 대한 대응과 분산을 위해 정부가 보험 시스템을 운영하는<br>
                <b>거대한 공공 보험회사</b>의 성격을 지닌다.
              </div>
            `
          },
          {
            icon: '🔄', title: '사례 1 — 재활을 통한 작업장 복귀',
            html: `
              <span class="tag tag-green">사례 1</span>
              <table class="comp-table">
                <tr><th>항목</th><th>내용</th></tr>
                <tr><td><b>운영 프로그램</b></td><td>'내일찾기' (근로복지공단 전문 위기 사례관리 프로그램)</td></tr>
                <tr><td><b>목표</b></td><td>원직장 복귀</td></tr>
                <tr><td><b>작업장 복귀의 의미</b></td><td>소득보장 + 노동력 회복</td></tr>
                <tr><td><b>전문적 지원</b></td><td>신체 재활 서비스(치료) + 사회심리재활서비스</td></tr>
              </table>
              <div class="sub">다양한 문제상황</div>
              <div class="badge-row">
                <span class="badge badge-red">상실감</span>
                <span class="badge badge-yellow">치료 가능 여부</span>
                <span class="badge badge-gray">복귀 가능 여부</span>
              </div>
              <div class="sub">기업의 갈등 해결</div>
              <ul class="pts green">
                <li><b>대체인력지원제도</b> + <b>직장복귀지원제도</b> 등 정책적 지원으로 해결</li>
                <li>노동자의 작업장 복귀에 대한 <b>기업 & 사회보험 시스템 간의 협력</b> 필요</li>
              </ul>
            `
          },
          {
            icon: '👨‍👩‍👧', title: '사례 2 — 소득보장과 가족에 대한 지원',
            html: `
              <span class="tag tag-purple">사례 2</span>
              <table class="comp-table">
                <tr><th>항목</th><th>내용</th></tr>
                <tr><td><b>목표</b></td><td>중증 산재노동자의 <b>생존권 보장</b></td></tr>
                <tr><td><b>특징</b></td><td>노동시장 복귀 불가 → 생활보장</td></tr>
                <tr><td><b>충격 범위</b></td><td>개인과 가족 모두에게 심리사회적 문제 발생</td></tr>
                <tr><td><b>접근 차원</b></td><td>기업 차원이 아닌 <b>제도적 차원</b></td></tr>
              </table>
              <div class="sub">지원 내용</div>
              <ul class="pts">
                <li>지역사회 연계와 자원발굴: 심리적 지원체계 전문기관 연계</li>
                <li>전문가 투입 + 위기사례관리</li>
                <li>대상체계의 전반적 회복과 관리</li>
                <li>모든 과정의 책임: <b>사회보험 체계 내에서 진행</b></li>
              </ul>
              <div class="hbox hbox-blue" style="margin-top:8px">
                <b>사례관리 → 사회관리로 확대</b>
              </div>
            `
          },
          {
            icon: '⚠️', title: '산재보험 운영의 한계 ★ [기출]',
            html: `
              <span class="tag tag-red">기출 핵심</span>
              <div class="sub">한계 1. 산재 범위의 문제 [기출]</div>
              <ul class="pts red">
                <li>산업재해의 종류는 매우 <b>다양하게</b> 발생</li>
                <li>과로사, 공황장애, 감정노동, 회사 내 따돌림 등 <b>정신적·심리적 위험</b>까지 확대 필요</li>
              </ul>
              <table class="comp-table">
                <tr><th>핵심 쟁점</th><th>내용</th></tr>
                <tr><td><b>입증 책임</b></td><td>작업장 사고의 산재 입증 책임은 누구?</td></tr>
                <tr><td><b>무과실책임주의 vs 업무기인성</b></td><td>두 원칙 간의 충돌</td></tr>
                <tr><td><b>위험 인식 문제</b></td><td>위험이 상존하는 작업장 vs 위험을 인지하고 작업하는 노동자</td></tr>
                <tr><td><b>부수적 문제</b></td><td>동료 노동자 간 갈등 → 조직된 노동으로서의 연대성 약화</td></tr>
              </table>
              <div class="sub">한계 2. 사각지대 문제 [기출]</div>
              <ul class="pts yellow">
                <li><b>사회보험의 사각지대</b> 존재 → <b>인위적인 제도적 사각지대</b></li>
                <li>중층적 노동시장 구성을 통한 <b>고용관계 왜곡</b>의 결과</li>
              </ul>
              <table class="comp-table">
                <tr><th>구분</th><th>접근성</th></tr>
                <tr><td><b>의료보험</b></td><td>상대적으로 접근 용이</td></tr>
                <tr><td><b>산재보험</b></td><td>접근성이 매우 어려움</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>과제</b>: 제도 접근의 간소화 및 신속성 + 전문적 지원의 필요성
              </div>
            `
          },
          {
            icon: '🌐', title: '산업복지의 보편성 ★ [기출]',
            html: `
              <span class="tag tag-green">보편성</span>
              <table class="comp-table">
                <tr><th>현황</th><th>방향</th></tr>
                <tr><td><b>선별적 제도</b>로서의 강한 특성</td><td><b>보편적 제도</b>로 확대 필요</td></tr>
                <tr><td>작업장 재해의 사회적 위험 미인정</td><td>사회적 위험으로 <b>공식 인정</b> 필요</td></tr>
                <tr><td>소득·재활·작업장 복귀의 접근성 부족</td><td>제도와 정책의 <b>접근성 및 전문성</b> 확보 필요</td></tr>
              </table>
              <div class="hbox hbox-green" style="margin-top:8px">
                <b>보편성의 연결 구조</b><br>
                누구나 노동에 기반한 삶을 유지하고 영위<br>
                &nbsp;&nbsp;&nbsp;↗ 노동의 보편성 &nbsp;&nbsp;&nbsp; 복지의 보편성 ↖
              </div>
            `
          },
          {
            icon: '📋', title: '8강 핵심 총정리',
            html: `
              <span class="tag tag-yellow">총정리</span>
              <table class="comp-table">
                <tr><th>#</th><th>핵심 내용</th></tr>
                <tr><td>1</td><td>산업재해 당사자의 작업장 복귀 = <b>손상된 노동력의 재활</b> → 소득보장 + 노동력 회복</td></tr>
                <tr><td>2</td><td>산재보험의 역할 = 노동력 회복을 위한 <b>전문적 지원</b> + <b>기업과의 협력</b> (사회보험 체계 내)</td></tr>
                <tr><td>3</td><td>사회보험체계로 작업장 위험에 대응 = <b>사회적 위험으로 인식</b> + 제도적 대응</td></tr>
                <tr><td>4</td><td>복지국가 = 개인 위험 → <b>사회적 위험 전환</b> → 정부 운영 <b>공공 보험 시스템</b></td></tr>
                <tr><td>5</td><td>산재보험 사각지대 발생 원인 = <b>중층적 노동시장 구조</b>로 인한 고용관계 왜곡</td></tr>
                <tr><td>6</td><td>노동자가 산업재해 시 = 소득·재활·작업장 복귀를 위한 <b>제도 접근성 및 전문성</b> 확보 필요</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>체크리스트</b><br>
                · '내일찾기' 프로그램 목표와 운영 주체: <b>근로복지공단</b><br>
                · 사례 1 (작업장 복귀) vs 사례 2 (소득보장·가족 지원) 차이<br>
                · 복지국가 = <b>거대한 공공 보험회사</b> 개념<br>
                · 산재보험 사각지대 원인: <b>중층적 노동시장, 고용관계 왜곡</b><br>
                · <b>무과실책임주의 vs 업무기인성</b> 쟁점<br>
                · 선별적 → <b>보편적 제도</b>로 확대 필요
              </div>
            `
          }
        ]
      },
      {
        num: '9강', name: '사업주 및 기업의 책임',
        cards: [
          {
            icon: '🔀', title: '미시적 vs 거시적 측면 — 두 가지 접근 ★ [기출]',
            html: `
              <span class="tag tag-blue">핵심 기출</span>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">미시적 측면 (micro)</th><th class="th-green">거시적 측면 (macro)</th></tr>
                <tr><td><b>관점</b></td><td>잔여주의·대상체계적</td><td>제도주의·구조체계적</td></tr>
                <tr><td><b>개념</b></td><td>이윤창출 = 기업의 유일한 사회적 책임 (Friedman, 1970)</td><td>이익의 분배과정 참여 + 민주적 운영 참여</td></tr>
                <tr><td><b>초점</b></td><td>주주 이익 극대화 (비용절감)</td><td>노동조합의 단체협상 → 공동경영 참여 (예: 노동이사제)</td></tr>
                <tr><td><b>핵심</b></td><td>기업 성장·수익 창출을 위한 활동</td><td>산업민주주의 확장</td></tr>
                <tr><td><b>관계성</b></td><td>자본(주체) vs 노동자·시민(객체)</td><td>노동정치 → 복지정치 → 복지국가</td></tr>
                <tr><td><b>책임성</b></td><td>임의적·선별적 복지급여 제공</td><td>참여성·민주성·투명성</td></tr>
                <tr><td><b>사례</b></td><td>미국 3대 직장 복리후생</td><td>독일 공동결정제·노동이사제</td></tr>
              </table>
            `
          },
          {
            icon: '🇺🇸', title: '미시적 측면 — 미국 사례 ★ [기출]',
            html: `
              <span class="tag tag-yellow">미시적 접근</span>
              <div class="hbox hbox-yellow">
                <b>기본 개념</b>: 이윤 창출이 기업의 유일한 사회적 책임 (Friedman, 1970)<br>
                성격: <b>시장 중심적 가치 접근</b>
              </div>
              <div class="sub">복리후생 프로그램 내용</div>
              <ul class="pts">
                <li><b>방식</b>: 부가급여, 보충임금, 근로자 원조프로그램(EAP), 비임금지급, 추가보상 등</li>
                <li><b>지원 대상 문제</b>: 가족·건강·정신건강·알코올·재정·육아·청소년 자녀문제 등</li>
                <li><b>생활지원</b>: 급식·통근·자녀학자금·공제조합·근로자저축</li>
                <li><b>시설·주거</b>: 문화·체육·보건위생시설, 사택·기숙사·주택자금대부</li>
              </ul>
              <div class="sub">미국 산업복지의 특징 (신자유주의 복지국가)</div>
              <ul class="pts red">
                <li>국가의 사회복지비 지출이 낮으며 개인과 가족의 욕구 충족에 <b>시장의존적</b></li>
                <li>개인주의, 자율, 효율성을 강조하는 이데올로기적 환경</li>
                <li>기업 규모·개별 고용계약에 따른 복지혜택 격차 → <b>자연스러운 현상으로 수용</b></li>
                <li>유럽 복지국가 모형 대비 공공복지 매우 취약, 기업별 복지 비용 상대적으로 높음</li>
              </ul>
              <div class="sub">지역사회 사회공헌 활동 (사례 2)</div>
              <ul class="pts yellow">
                <li><b>선별주의</b>: 미국식 자유주의 복지국가 모형의 <b>자선활동 형태</b>로 나타남</li>
                <li>노동자·가족 → 임금과 인센티브 제공으로 보상</li>
                <li>시민·지역사회 → 자선과 기부 활동</li>
              </ul>
            `
          },
          {
            icon: '🇩🇪', title: '거시적 측면 — 독일 사례 & 작업장 민주주의 ★ [기출]',
            html: `
              <span class="tag tag-green">거시적 접근</span>
              <div class="hbox hbox-blue">
                "사회 속에 묻어 있는 시장" — <b>칼 폴라니</b><br>
                기업의 성장부터 이윤 분배, 공동경영까지 노동조합이 참여 → <b>산업민주주의 확장</b>
              </div>
              <div class="sub">독일의 운영방식 (사례 3)</div>
              <ul class="pts green">
                <li>조직된 노동안전 시민권: <b>적극적·확장성</b>을 지님</li>
                <li><b>집단적 발언효과(voice effect)</b>: 조직된 노동에 의한 아래로부터의 노동안전 시민권 (Freeman &amp; Medoff, 1984)</li>
                <li>집단적 발언효과 → 전체 노동시민의 안전을 위한 <b>연대성으로 발전</b></li>
              </ul>
              <div class="flow" style="margin-top:8px">
                <span class="flow-item">작업장 안전</span>
                <span class="flow-arrow">+</span>
                <span class="flow-item">조직된 노동의 시민권</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">확대된 연대적 시민 안전권</span>
              </div>
              <div class="sub">작업장 민주주의 ★ [기출]</div>
              <div class="hbox hbox-purple">
                "민주주의는 공장 문 앞에서 멈추지 않는다"<br>
                — <b>캐나다 도널드 럼볼, 1979년</b> → 거시적 관점, 사업주와 사회의 책임
              </div>
              <ul class="pts purple" style="margin-top:8px">
                <li>작업장 민주주의 기반 → <b>제도적 민주주의 기반 확장</b> → 복지국가의 이념과 정책의 기본 바탕</li>
                <li>산업민주주의 → 직장민주주의 / 노동 소외 현상 → <b>노동의 인간화</b></li>
              </ul>
            `
          },
          {
            icon: '⚖️', title: '작업장 책임의 주체 & 핵심 총정리 ★ [기출]',
            html: `
              <span class="tag tag-red">기출 핵심</span>
              <table class="comp-table">
                <tr><th>항목</th><th>내용</th></tr>
                <tr><td><b>작업장의 개념</b></td><td>생애주기에서 <b>가장 오랜 기간</b>을 보내게 되는 삶의 현장</td></tr>
                <tr><td><b>작업장내 관계성</b></td><td>불평등한 권력관계 유지 <b>vs</b> 평등한 협력 관계의 달성</td></tr>
                <tr><td><b>책임 주체</b></td><td>사업주의 <b>선한 책임성</b> vs 공동의 <b>균등 책임성</b></td></tr>
                <tr><td><b>복지국가의 지향점</b></td><td><b>노동의 탈상품화</b> 달성</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>[9강 기출 포인트 정리]</b><br>
                · 미시적 관점의 개념: <b>이윤창출 = 기업의 유일한 사회적 책임</b> (Friedman, 1970)<br>
                · 거시적 관점 사례: 도널드 럼볼 → <b>거시적 관점</b><br>
                · 미시적 관점의 특징: 이윤창출을 위한 <b>사회적 투자</b> 측면이 강함<br>
                · 복지국가의 지향점: <b>노동의 탈상품화</b><br>
                · 독일 운영방식: <b>집단적 발언효과(voice effect)</b>, 노동이사제
              </div>
              <div class="sub">9강 학습 정리</div>
              <ul class="pts">
                <li>미시적 관점: 기업의 모든 활동은 <b>이윤창출을 위한 사회적 투자</b>의 측면이 강함</li>
                <li>거시적 관점: 기업의 책임은 <b>공동의 운영을 위한 구조를 마련</b>하는 것</li>
                <li>사업주의 선한 책임성 vs 공동의 균등 책임성 → 복지국가의 지향점인 <b>노동의 탈상품화</b>와 깊이 연관</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '10강', name: '노동보호제도: 여성의 노동시장 참여',
        cards: [
          {
            icon: '👩', title: '여성노동에 대한 관점 — 젠더적 접근 ★ [기출]',
            html: `
              <span class="tag tag-pink">기출 핵심</span>
              <div class="hbox hbox-red">
                <b>"가장 늦게 채용되고, 가장 먼저 해고된다"</b><br>
                <b>last hired, first fired</b> — 노동시장에서 여성의 지위를 나타내는 상징적 표현 [기출]
              </div>
              <div class="sub">젠더(gender)란? ★ [기출]</div>
              <div class="hbox hbox-purple">
                여성과 남성의 의식·행동·성역할·사회적 지위·규범 등과 관련된 차이가<br>
                단순히 <b>생물학적 차이</b>에서 비롯된 것이 아니라<br>
                <b>사회문화적으로 형성</b>된 개념으로 보는 것
              </div>
              <ul class="pts red" style="margin-top:8px">
                <li>남성중심적 사회에서 여성에 대한 차별과 불평등을 <b>정당화하고 재생산</b>하는 기제로 작동</li>
                <li>노동시장 진입 이전부터 <b>여성 또는 남성으로 사회화가 강제</b>됨</li>
                <li>노동, 직업, 고용형태, 임금, 노동환경 등 <b>모든 영역</b>에 영향</li>
                <li>취업 후에도 승진 등 노동조건 불리함 (예: <b>유리천장</b>)</li>
              </ul>
            `
          },
          {
            icon: '🏠', title: '여성노동의 가치배제 — 무급 가사노동 [기출]',
            html: `
              <span class="tag tag-yellow">가치배제</span>
              <div class="sub">성별에 따른 노동 개념의 차별</div>
              <ul class="pts yellow">
                <li>가사노동과 작업장 노동의 구분 기준: <b>취업 여부</b></li>
                <li><b>사회적 영역</b>에서 수행되는 활동만을 노동이라고 규정</li>
                <li>임금 노동(취업) 여성에 한하여 '일하는 집단'으로 규정하는 사회적 관념</li>
                <li>작업장의 불평등한 권력관계가 <b>젠더 불평등으로 확장</b></li>
                <li>여성 노동자는 <b>가사노동과 작업장 노동 모두</b>에서 불평등의 대상화</li>
              </ul>
              <div class="sub">여성의 작업장 진출 확대</div>
              <table class="comp-table">
                <tr><th>시기</th><th>내용</th></tr>
                <tr><td><b>산업혁명 이전</b></td><td>가족 구성원 모두 생존을 위한 생산활동에 노동력 투입</td></tr>
                <tr><td><b>산업혁명 이후</b></td><td>남성은 작업장, 여성은 가정내 돌봄의 <b>분업화</b> 양상</td></tr>
                <tr><td><b>산업화 발달</b></td><td>노동력 수급 필요성 + 부의 양극화 + 대중교육 확대 → 여성의 경제적 독립 욕구 → <b>노동시장 참여율 향상</b></td></tr>
              </table>
            `
          },
          {
            icon: '💼', title: '여성노동의 3대 특징 ★★ [기출]',
            html: `
              <span class="tag tag-red">기출 ★★</span>
              <div class="hbox hbox-red">
                여성노동의 3대 특징: <b>감정노동 + 돌봄노동 + 비정규직</b><br>
                [기출] 여성노동의 특징으로 볼 수 없는 것 → <b>인권가치노동</b> ❌
              </div>
              <div class="sub">① 감정노동 [기출]</div>
              <ul class="pts purple">
                <li><b>정의</b>: 개인의 적절한 감정 상태를 도출하기 위해 노동자 자신의 감정을 이끌어 내거나 억제하는 노동</li>
                <li>인간의 감정을 매개로 이윤을 축적 → <b>감정의 상품화</b></li>
                <li>육체노동·정신노동과 <b>병행하여 제공</b></li>
                <li>노동시간: 노동자 스스로가 자신으로부터 <b>소외</b>시키는 과정</li>
              </ul>
              <div class="sub">② 돌봄노동 [기출]</div>
              <ul class="pts green">
                <li><b>정의</b>: 독립적인 신체 활동이 어려운 개인과 가족에게 자신의 노동을 제공하여 일상 생활을 지원하는 노동</li>
                <li><b>주대상</b>: 영유아, 아동, 장애인, 환자 등</li>
                <li>가족 안에서 이루어지던 가사노동이 사회적 영역으로 이전 → 임금노동 분야로 확립</li>
                <li>전통적으로 여성이 전담해 왔다는 배경 → <b>직무 가치에 대한 적절한 평가 이루어지지 못함</b></li>
              </ul>
              <div class="sub">③ 비정규직 [기출]</div>
              <ul class="pts yellow">
                <li><b>노동유연화의 집중 대상</b>: 미숙련의 단기적 노동자</li>
                <li>고학력일수록 남성에 비해 <b>비정규직 비율 압도적</b></li>
                <li>20대: 정규직 + 비정규직 혼합 / 40대: <b>비정규직 압도적</b></li>
              </ul>
            `
          },
          {
            icon: '🛡️', title: '여성의 노동권 보장과 보호 ★',
            html: `
              <span class="tag tag-green">보장과 보호</span>
              <table class="comp-table">
                <tr><th>문제</th><th>방향</th></tr>
                <tr><td>장시간·강도 높은 노동 규범</td><td><b>일·가정 양립</b> 제도와 문화 정착</td></tr>
                <tr><td>주부양자 남성 모델 지배</td><td><b>성평등 인식의 노동가치</b> 확립</td></tr>
                <tr><td>지체된 돌봄의 사회화</td><td><b>공공 사회서비스 영역</b> 강화</td></tr>
                <tr><td>개별적 노동 대응의 한계</td><td><b>확장된 노동 연대와 조직화</b></td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>[10강 기출 포인트]</b><br>
                · "last hired, first fired"에 필요한 관점 → <b>젠더 관점</b><br>
                · 여성노동의 특징으로 볼 수 없는 것 → <b>인권가치노동</b> ❌<br>
                · 복지국가 수준 = <b>여성 노동권 보장 수준</b>
              </div>
              <div class="sub">10강 핵심 정리</div>
              <ul class="pts">
                <li>젠더적 관점 기반: 노동·직업·고용형태·임금·노동환경 등 <b>모든 영역</b>에서 여성의 노동은 취약한 환경</li>
                <li>작업장 노동 + <b>가사노동</b> 모두에서 불평등의 대상화</li>
                <li>감정노동·돌봄노동에 집중된 여성 노동 → <b>비정규직</b>이라는 차별적 고용지위</li>
                <li>여성 노동권 보장 = <b>남성중심 노동규범 전환 + 돌봄의 사회화 + 노동 연대·조직화</b></li>
              </ul>
            `
          }
        ]
      }
      ,{
        num: '11강', name: '적극적 차별정책: 장애인의 노동권 보장',
        cards: [
          {
            icon: '📊', title: '작업장에서의 장애인 — 현황과 차별 구조 [기출]',
            html: `
              <span class="tag tag-red">기출 핵심</span>
              <div class="sub">장애인 vs 비장애인 비교 수치 [기출]</div>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-red">장애인</th><th class="th-blue">비장애인</th></tr>
                <tr><td><b>경제활동 참가율</b> (2016)</td><td>38.5%</td><td>63.3%</td></tr>
                <tr><td><b>단순노무 종사 비율</b> (2019)</td><td>27.4%</td><td>13.3%</td></tr>
                <tr><td><b>월평균 급여</b> (2019)</td><td>183.1만원</td><td>255.8만원</td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                ★ 장애인 단순노무 비율은 전체 인구 대비 <b>2배</b> 수준 (2019년 기준)<br>
                결과: <b>고실업, 저임금, 불안정한 직종과 지위</b>에 집중
              </div>
              <div class="sub">차별의 구조적 특성</div>
              <table class="comp-table">
                <tr><th>원인</th><th>결과</th></tr>
                <tr><td>불안정한 노동으로 인한 취약성</td><td>→ <b>빈곤</b></td></tr>
                <tr><td>장애로 인한 차별성</td><td>→ <b>인권사각지대</b></td></tr>
                <tr><td>작업장 진입 장벽이 체계적·항시적 존재</td><td>→ <b>암묵적 제도화</b></td></tr>
                <tr><td>편견된 인식, 고용불안정, 저임금 고착</td><td>→ <b>구조화</b></td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>연구 결과</b> [기출]<br>
                · 외국: 고용주의 10%가 장애인이 비장애인보다 <b>업무수행능력 높다</b>고 평가 (70%는 비슷하다고 평가)<br>
                · 한국: 3개 전자회사 생산라인에서 <b>장애인 그룹의 불량률이 더 낮은</b> 경우 2개사<br>
                → ★ <b>사회적 인식이 장애인의 노동참여에 가장 큰 장애요인</b>으로 작용
              </div>
            `
          },
          {
            icon: '🔍', title: '차별의 배경 — 두 가지 관점 ★ [기출]',
            html: `
              <span class="tag tag-purple">기출 ★</span>
              <div class="sub">1) 인적자본 관점 [시장주의 기제]</div>
              <ul class="pts red">
                <li>노동을 인간 자체가 아닌 <b>자본(인적자본)</b> 개념으로 바라봄</li>
                <li>장애 = <b>흠집난 기계</b> → 생산력이 낮을 것이라는 편견</li>
                <li>결과: 노동의 가치를 실현할 기회 상실 → <b>인간소외</b> 발생</li>
              </ul>
              <div class="sub">2) 이중노동시장 관점 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>구분</th><th>특징</th><th>주요 종사자</th></tr>
                <tr><td><b>1차 노동시장</b> (핵심시장)</td><td>고임금, 질 좋은 노동환경, 다양한 승진기회, 고용 안정성 보장</td><td>엘리트집단, 관리직, 숙련 기술직, 전문직</td></tr>
                <tr><td><b>2차 노동시장</b> (주변시장)</td><td>저임금, 열악한 노동환경, 비정규직, 고용 불안정</td><td><b>여성, 장애인, 이주노동자, 빈곤계층</b></td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                결과: <b>빈곤의 양극화</b>, 사회적 취약계층으로 유지
              </div>
            `
          },
          {
            icon: '⚠️', title: '차별의 5가지 내용 ★★ [기출]',
            html: `
              <span class="tag tag-red">기출 ★★</span>
              <div class="sub">1) 의도적 노동차별 (1차적 차별) [기출]</div>
              <ul class="pts red">
                <li>고용주가 장애를 이유로 <b>고용의 기회를 의도적으로 부정</b></li>
                <li>고용주/책임자 개인의 의도적인 <b>위법한 차별</b></li>
                <li>기업·기관의 복합적이고 <b>제도적인 차별</b></li>
              </ul>
              <div class="sub">2) 결과적 노동차별 (2차적 차별) [기출]</div>
              <ul class="pts yellow">
                <li>고용에 차별이 없는 것처럼 보이나 <b>직무 배치에서 차별</b> 발생</li>
                <li>장애인 채용이 주로 <b>인턴·비정규직</b>으로 채워짐</li>
                <li>순환제 업무 배치 등 기계적 공정성을 제시하나 오히려 차별적 요소로 작용</li>
              </ul>
              <div class="sub">3) 진입 전 차별 (사회적 차별) ★ [기출]</div>
              <div class="hbox hbox-red">
                [기출 Q37] 장애인들의 노동력에 대한 가치 저하와 비난 → <b>낙인화</b> → 사회통합에 큰 장벽<br>
                → 정답: <b>진입 전 차별</b>
              </div>
              <ul class="pts red" style="margin-top:8px">
                <li>장애에 대한 사회의 <b>태도와 인식</b>의 차별</li>
                <li><b>낙인화</b>: 고용주의 고용기회 박탈 + 장애인 스스로의 <b>무력감</b> 형성</li>
              </ul>
              <div class="sub">4) 작업장 차별</div>
              <ul class="pts">
                <li>작업장으로의 <b>물리적·심리적 접근성</b> 한계 (경사로, 계단, 의사소통 도구 등)</li>
                <li>비장애인만을 중심으로 한 작업장 환경 / 인사 및 복리후생의 불평등</li>
              </ul>
              <div class="sub">5) 교육적 차별 → 노동시민으로서의 성장 기회 박탈 [기출]</div>
              <ul class="pts yellow">
                <li>고등교육 기회의 한계성 / 다양하지 못한 직업교육 프로그램</li>
                <li>최신기술·고급기술의 접근 한계성</li>
                <li>⇒ 고용기회의 <b>근본적 제한 조건</b>으로 작용</li>
              </ul>
            `
          },
          {
            icon: '🛡️', title: '적극적 차별정책 ★★ [기출]',
            html: `
              <span class="tag tag-green">기출 ★★</span>
              <div class="sub">★ 사회적 보호고용 [기출]</div>
              <div class="hbox hbox-green">
                [기출 Q38] 작업장 및 직무의 다양성에 기반하여 노동 기회를 제공하는 적극적 차별 정책<br>
                → 정답: <b>사회적 보호고용</b>
              </div>
              <ul class="pts green" style="margin-top:8px">
                <li>작업장과 직무를 <b>장애인에게 맞도록 다양화</b>시켜서 장애인 고용을 높이는 제도</li>
                <li>장애인의 <b>경제적 자립</b> 및 <b>사회통합</b>의 기회를 제공</li>
                <li>장애인이 지닌 장점과 직무의 특성을 <b>접목</b>한 작업장과 작업환경 조성</li>
              </ul>
              <div class="sub">적극적 차별정책의 의미</div>
              <div class="flow">
                <span class="flow-item">세분화</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item">다각화</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item">다차원화</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">복합화</span>
              </div>
              <div class="sub">의무고용제의 문제점</div>
              <ul class="pts red">
                <li>장애인을 고용하기보다 <b>부담금 납부를 선호</b>하는 현상</li>
                <li>장애인이 지닌 개인적 요인보다 <b>사회적 요인</b>이 장애 요인으로 작용</li>
              </ul>
              <div class="sub">노동의 가치 등식 (핵심 이념) ★</div>
              <div class="hbox hbox-blue">
                노동의 가치 = 인간의 조건 = 동등한 공동체의 구성원<br>
                = 장애인의 노동도 공동체의 행복 달성에 기여 = <b>사회통합</b><br>
                이념적 가치: <b>인권 보장</b> + 실천적 가치: <b>사회통합</b> 추구
              </div>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>[11강 기출 포인트]</b><br>
                · 장애인 단순노무 비율: 전체 인구 대비 <b>2배</b> (27.4% vs 13.3%)<br>
                · 진입 전 차별 = <b>낙인화</b> = 사회적 차별<br>
                · 사회적 보호고용 = 적극적 차별정책의 제도적 수단<br>
                · 교육적 차별 = <b>노동시민으로서의 성장 기회 박탈</b><br>
                · 적극적 차별정책 = 고용정책 <b>세분화·다차원화·복합화</b><br>
                · 사회적 인식 = <b>장애인 노동참여에 가장 큰 장애요인</b>
              </div>
            `
          }
        ]
      },
      {
        num: '12강', name: '분화된 노동시장: 비정규직과 플랫폼 노동',
        cards: [
          {
            icon: '🔀', title: '노동시장의 분화와 유연화 ★ [기출]',
            html: `
              <span class="tag tag-blue">기출 핵심</span>
              <div class="hbox hbox-blue">
                시장은 이윤 축적의 효과성을 위해 지속적으로 <b>노동 관련 비용을 줄이려</b> 함<br>
                <b>노동시장 유연화</b> → 비정규직 외부노동시장 분화 → 플랫폼 노동 확산
              </div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>이념·시기</b></td><td><b>신자유주의 + IMF 이후</b></td></tr>
                <tr><td><b>형식</b></td><td>내부 노동시장(1차) ↔ 유연화된 외부 노동시장(2차)</td></tr>
                <tr><td><b>내용</b></td><td>정규직(전형) vs 비정규직(비전형) 양분</td></tr>
                <tr><td><b>결과</b></td><td>전체 노동인구의 30% 이상이 비정규 고용 형태로 외부노동시장에 존재</td></tr>
              </table>
              <div class="sub">핵심 개념 ★ [기출]</div>
              <ul class="pts blue">
                <li><b>노동시장의 분화</b>: 노동시장이 내부노동시장(1차·전형)과 외부노동시장(2차·비전형)으로 구분되는 현상</li>
                <li><b>노동시장의 유연화</b>: 기업이 고용과 해고를 쉽게 할 수 있음</li>
                <li>전통적인 작업장 기반 복지국가 모형에 <b>위기</b>를 가져옴</li>
              </ul>
              <div class="flow" style="margin-top:8px">
                <span class="flow-item">아웃소싱·외주화</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item">플랫폼 기업 모델</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">노동비용 절감</span>
              </div>
            `
          },
          {
            icon: '📉', title: '비정규직 노동의 증가 ★ [기출]',
            html: `
              <span class="tag tag-yellow">1차적 비용절감</span>
              <div class="hbox hbox-yellow">
                비정규직 노동 = <b>2차 노동시장의 비용을 절감하는 1차적 방법</b>
              </div>
              <div class="sub">비정규직의 정의 ★ [기출]</div>
              <div class="hbox hbox-red">
                고용계약기간, 근로시간, 고용계약 주체와 사용자의 일치 여부, 계약 유형 등 여러 기준 중<br>
                <b>어느 한 가지라도 전형적 형태에서 벗어나는 경우</b>
              </div>
              <div class="sub">핵심 특징</div>
              <ul class="pts red">
                <li><b>규모</b>: 전체 노동인구의 30% 이상 (2019년 36%, 748만 명)</li>
                <li><b>증가시점</b>: IMF 이후 정리해고와 근로자 파견제 합법화 → 노동시장 유연화</li>
                <li><b>집중 대상</b>: 저학력·미숙련, 여성, 청년, 노년, 장애인</li>
                <li><b>집중 직군</b>: 서비스업, 대면·감정 노동, 단순노무, 건설현장, 돌봄노동, 배달노동, 플랫폼노동</li>
                <li><b>저임금</b>: 월평균 임금이 정규직의 <b>45%</b> 수준 (비정규직 164만 원 vs 정규직 361만 원)</li>
              </ul>
              <div class="sub">외주화·특수고용직</div>
              <ul class="pts yellow">
                <li>용역업체·하청업체에 고용되고 원청업체에 파견되어 일함</li>
                <li>고용주와 사용자가 일치하지 않는 <b>비전형적 고용관계</b></li>
              </ul>
              <div class="sub">문제점</div>
              <ul class="pts">
                <li>내부노동시장으로의 이동에 제약이 높거나 사실상 불가능</li>
                <li>가격 경쟁에서 임금 하락을 떠맡음 → <b>2중 임금제도의 하층부</b>로 전락</li>
                <li>나쁜 일자리라는 인식 확산 → <b>세대 간 사회통합 저해</b></li>
                <li>노동의 조직화가 어렵고 노동권의 사각지대에 놓임</li>
              </ul>
            `
          },
          {
            icon: '📱', title: '플랫폼 노동의 등장과 특징 ★★ [기출]',
            html: `
              <span class="tag tag-red">기출 ★★</span>
              <div class="hbox hbox-red">
                플랫폼 노동 = <b>2차 노동시장의 비용을 절감하는 2차적 방법</b><br>
                정보통신기술 발전 + 온라인 플랫폼 확산 → 노동력 거래와 노동계약 변화
              </div>
              <div class="sub">등장 배경</div>
              <ul class="pts">
                <li>정보통신과학기술의 발전</li>
                <li>온라인 플랫폼을 활용한 노동력 거래 → 노동계약의 변화</li>
                <li>오프라인 작업장 → 온라인 플랫폼으로 작업장 확대</li>
                <li>외형만 변형되었을 뿐 운영·내용은 기존 노동시장 구조를 유지</li>
              </ul>
              <table class="comp-table">
                <tr><th>특징</th><th>내용</th></tr>
                <tr><td><b>탈공간화</b></td><td>작업장이 오프라인에서 온라인 플랫폼으로 확대됐지만 노동력의 형태는 동일</td></tr>
                <tr><td><b>단순추출 보상방식</b></td><td>콜별·건별·프로젝트별 보상 → 이동시간·준비시간·휴게시간 제외 → 임금 하락</td></tr>
                <tr><td><b>탈노동자화</b></td><td>노동자가 개인사업자로 분류 → 노동을 제공함에도 사업주로 둔갑</td></tr>
                <tr><td><b>위험의 외주화</b></td><td>모든 비용과 위험을 당사자가 부담, 근로기준법·노동조합법·사회보험 적용 배제</td></tr>
                <tr><td><b>이윤의 비대칭적 분배</b></td><td>수수료 등 플랫폼 제도가 자본가에게 유리 → 이윤이 노동자에게 적게 분배</td></tr>
                <tr><td><b>노동력 상품화 극대화</b></td><td>노동시민 개별화·원자화·파편화 → 노동 불안정성 증폭</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>[기출 포인트]</b><br>
                · 플랫폼 노동의 4대 특징: <b>탈공간화·탈노동자화·위험의 개인화·이윤의 비대칭적 분배</b><br>
                · 플랫폼 노동 특징이 아닌 것: <b>고객만족과 서비스</b> ❌<br>
                · 플랫폼 노동자 수: 2019년 기준 전체 노동인구의 2%, 약 54만 명
              </div>
            `
          },
          {
            icon: '🏛️', title: '플랫폼 노동과 복지국가의 위기 ★',
            html: `
              <span class="tag tag-green">복지국가 위기</span>
              <div class="sub">전통적 복지국가 구조</div>
              <table class="comp-table">
                <tr><th>단계</th><th>내용</th></tr>
                <tr><td><b>1단계</b></td><td>고용주와 노동자 간의 고용관계를 복지국가의 시작으로 봄</td></tr>
                <tr><td><b>2단계</b></td><td>불평등 고용관계 개선 위해 노동조합 결성 / 단체협상</td></tr>
                <tr><td><b>3단계</b></td><td>단체협상 기술을 바탕으로 노·사·정이 사회 전반의 정책과 제도를 만듦</td></tr>
                <tr><td><b>4단계</b></td><td>사회협약 → 사회통합으로 발전, 복지제도 구축 → <b>사회임금 강화</b></td></tr>
                <tr><td><b>5단계</b></td><td>국가·지방자치단체가 생애주기에 맞춰 의료·보육·교육·요양 등 사회서비스 제공</td></tr>
              </table>
              <div class="sub">플랫폼 시장 모형의 긍정적 주장</div>
              <ul class="pts green">
                <li>인터넷만 구비되면 원하는 시간·장소에서 노동 가능</li>
                <li>1차 노동시장 진입이 어려운 저숙련 노동자에게 학력·경력 무관 기회 제공</li>
                <li>음식배달업, 가사서비스, 대리운전, 택배 등 일상과 밀접한 다양한 영역</li>
              </ul>
              <div class="sub">운영 방식의 실제</div>
              <ul class="pts red">
                <li><b>디지털 노동분업</b>: 단편적 노동 제공, 노동 관련 비용 본인 부담</li>
                <li><b>노동비용의 파편화</b>: 콜별·건별·프로젝트별 임금 지급</li>
                <li><b>초단기 노동</b>: 일감을 그때그때 받아 일하는 비정규직 형태</li>
                <li>고객의 노동자 평가 → 결국 자본가의 이윤 최대 창출에 기여</li>
              </ul>
              <div class="hbox hbox-purple" style="margin-top:8px">
                복지국가의 지표인 <b>노동의 탈상품화 수준이 점점 낮아지고</b><br>
                상품화 지표가 강화됨
              </div>
            `
          },
          {
            icon: '🕳️', title: '플랫폼 노동과 사회복지 사각지대 ★ [기출]',
            html: `
              <span class="tag tag-purple">사회복지 쟁점</span>
              <div class="sub">복지정책의 사각지대 3가지 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>사회보험 배제</b></td><td>개별사업자·특수고용직으로 분류 → 노동자성 불인정 → 산재보험·고용보험 등 적용 배제</td></tr>
                <tr><td><b>파편화된 노동력</b></td><td>노동력의 개별화·파편화로 조직된 노동운동이 불가능, 불평등한 계약관계 개선 어려움</td></tr>
                <tr><td><b>부의 양극화 심화</b></td><td>경제적 빈곤 → 복지제도와 정책의 지지기반 약화</td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                자발적 사회보험 예외 및 기여 회피 → <b>위험분산의 기회 상실</b>, <b>노후소득 불안정</b>
              </div>
              <div class="sub">사회서비스의 시장화</div>
              <ul class="pts yellow">
                <li>플랫폼 노동의 형태와 사회복지 서비스가 접목될 경우 <b>사회복지 서비스의 시장화 가속</b></li>
                <li>공공성과 시장화의 한복판에 사회복지 실천이 놓이게 됨</li>
                <li>생애주기 위기(출생, 양육, 취업, 실직, 퇴직 등)가 <b>개인적 위험</b>으로 전환</li>
                <li>이윤 축적이 목적인 시장 기제 → 서비스 약화와 노동착취 심화</li>
                <li>사회서비스의 안정성이 떨어짐</li>
              </ul>
            `
          },
          {
            icon: '🧭', title: '대안 및 핵심 비교 총정리 ★ [기출]',
            html: `
              <span class="tag tag-red">12강 총정리</span>
              <div class="sub">대안 및 대책</div>
              <ul class="pts green">
                <li><b>사회보장 제도 측면</b>: 상품·서비스의 생산방식 변화에 대응 필요 → 새로운 사회적 보호시스템 논의</li>
                <li><b>노동자성 개념 확장</b>: 플랫폼 시장의 새로운 고용관계에 맞게 노동자성 재정립</li>
                <li><b>새로운 패러다임 적용</b>: 자본과 노동의 계약관계 변화 필요</li>
                <li><b>인간의 조건</b>: 플랫폼 노동이라도 인간 노동의 본질은 동일</li>
                <li><b>네덜란드 사례</b>: 1982년 노·사·정 대타협 이후 전일제와 시간제 노동자가 동등한 대우</li>
              </ul>
              <div class="sub">비정규직 vs 플랫폼 노동 비교</div>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-blue">비정규직</th><th class="th-green">플랫폼 노동</th></tr>
                <tr><td><b>노동시장 절감 방법</b></td><td>2차 노동시장 비용 절감의 <b>1차적</b> 방법</td><td>2차 노동시장 비용 절감의 <b>2차적</b> 방법</td></tr>
                <tr><td><b>고용 형태</b></td><td>기간제·파견제 등 간접고용</td><td>독립계약자(개인사업자)로 분류</td></tr>
                <tr><td><b>임금</b></td><td>정규직의 45% 수준</td><td>콜·건·프로젝트별 초단기 지급</td></tr>
                <tr><td><b>사회보험</b></td><td>일부 적용 가능</td><td>사실상 배제</td></tr>
                <tr><td><b>노동조직화</b></td><td>어려움</td><td>매우 어려움 (파편화)</td></tr>
                <tr><td><b>대표 사례</b></td><td>공장·사무직 계약직</td><td>배달, 대리운전, 가사서비스</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>[12강 기출 포인트]</b><br>
                · 노동시장 분화의 이념·시기: <b>신자유주의 + IMF</b><br>
                · 비정규직 정의: 전형적 형태에서 <b>어느 한 가지라도</b> 벗어나는 경우<br>
                · 비정규직 임금 수준: 정규직의 <b>45%</b><br>
                · 플랫폼 노동 = 2차 노동시장 비용 절감의 <b>2차적 방법</b><br>
                · 복지국가 위기: 노동의 <b>탈상품화</b> 수준 하락<br>
                · 대안: <b>새로운 사회적 보호시스템 + 노동자성 개념 확장 + 새로운 패러다임 적용</b>
              </div>
            `
          }
        ]
      },
      {
        num: '13강', name: '노동과 이민: 외국인 노동',
        cards: [
          {
            icon: '🌏', title: '한국의 외국인 노동 현황 ★ [기출]',
            html: `
              <span class="tag tag-blue">기출 핵심</span>
              <div class="hbox hbox-blue">
                지난 <b>20년간</b> 외국에서 한국으로의 노동력 이주는 꾸준히 증가<br>
                한국 경제의 여러 산업분야에서 <b>노동 수요를 충족</b>하는 중요한 축이 됨
              </div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>증가 추세</b></td><td>2010년 64만 명 → 2018년 103만 명, 매년 약 10% 증가</td></tr>
                <tr><td><b>인구 비율</b></td><td>총 인구의 <b>3%</b>, 경제활동 인구의 <b>3.7%</b></td></tr>
                <tr><td><b>저숙련 임시 노동자</b></td><td>한국 거주 외국인 약 5명 중 1명 수준, 약 <b>25%</b></td></tr>
                <tr><td><b>고용 사업장</b></td><td>5인 이상 사업장 10곳 중 1곳은 외국인 노동자 고용</td></tr>
                <tr><td><b>총 고용</b></td><td>전체 고용의 약 <b>10%</b> 충당</td></tr>
              </table>
              <div class="sub">배경과 원인</div>
              <ul class="pts">
                <li><b>특정 산업 인력 부족</b>: 제조업·중소기업·건설현장·어업·농업 등 3D 업종 내국인 취업 기피</li>
                <li><b>인구 감소·고령화</b>: 생산가능인구 감소로 공동체 유지를 위한 노동력 필요</li>
                <li><b>고학력 청년 세대</b>: 고학력에 맞는 일자리 부족 → 이중 노동시장 구조 심화</li>
              </ul>
              <div class="sub">부정적 현상 ★</div>
              <ul class="pts red">
                <li>임금 착취, 강제노동, 열악한 작업환경 등 <b>노동권·인권 착취</b> 발생</li>
                <li>3D 작업장 문제와 함께 양극화된 임금구조의 <b>최하위 계층</b> 형성</li>
                <li>공동체 행복 달성 기제인 작업장이 <b>인권 사각지대</b>로 낙인</li>
              </ul>
            `
          },
          {
            icon: '👷', title: '외국인 노동자의 개념과 역사 ★ [기출]',
            html: `
              <span class="tag tag-yellow">개념·역사</span>
              <div class="hbox hbox-yellow">
                <b>외국인 노동자</b>: 대한민국 국적이 아닌 외국인으로서<br>
                국내의 작업장에서 <b>임금 노동을 제공하는 자</b>
              </div>
              <table class="comp-table">
                <tr><th>구분</th><th>직종 예시</th></tr>
                <tr><td><b>전문직</b></td><td>교수, 연구, 기술지도, 예술흥행, 특정활동 등</td></tr>
                <tr><td><b>비전문직·저숙련</b></td><td>육체적 노동의 단순노무직 등</td></tr>
              </table>
              <div class="sub">외국인 노동의 역사 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>연도</th><th>내용</th></tr>
                <tr><td><b>1980년대 후반</b></td><td>국내 노동시장에서 3D 업종 취업 기피 → 인력 부족 현상 발생</td></tr>
                <tr><td><b>1994년</b></td><td><b>산업연수생 제도</b> 실시 → 외국인 노동자 공식 유입 시작</td></tr>
                <tr><td><b>2007년</b></td><td><b>고용허가제</b>로 전환 → 중소기업 인력 지원 목적</td></tr>
              </table>
              <div class="sub">2020년 기준 현황</div>
              <ul class="pts">
                <li>취업자격 체류 외국인: <b>574,379명</b> (전체 체류 외국인의 23.7%)</li>
                <li><b>95%</b>: 저숙련 비전문직 노동자</li>
                <li><b>5%</b>: 전문직 종사자</li>
                <li>주요 종사 분야: 중소 제조업체, 건설현장, 농장·양식장·어선 등</li>
              </ul>
            `
          },
          {
            icon: '📄', title: '고용허가제와 사회적 인식 ★ [기출]',
            html: `
              <span class="tag tag-green">제도 핵심</span>
              <div class="hbox hbox-green">
                <b>고용허가제</b>: 정부가 관리 주체가 되어<br>
                MOU 체결 국가의 노동자들이 한국 정부의 허가를 받아 고용되는 제도
              </div>
              <div class="sub">고용허가제 상세 ★ [기출]</div>
              <ul class="pts green">
                <li>일정 기간 내국인 노동자를 채용하지 못하면 <b>외국인 노동자 고용을 허가</b>받는 방식</li>
                <li>중소기업 인력 지원을 목적으로 운영</li>
                <li>고용주가 계약 갱신·해지 권한을 전적으로 가짐</li>
                <li>결과적으로 외국인 노동자의 <b>협상력 취약</b></li>
              </ul>
              <div class="sub">사회적 인식과 시각 ★</div>
              <ul class="pts red">
                <li><b>사회심리적 인식</b>: 저개발국 출신 이주노동자에 대한 심리적 거리감 형성</li>
                <li><b>차별적 인권 현장</b>: 일상생활과 작업장 전반에서 차별의 대상</li>
                <li><b>임금격차</b>: 내국인 임금 대비 약 <b>50%</b> 수준</li>
                <li><b>임금체불</b>: 빈번하게 발생</li>
                <li><b>산업복지 측면</b>: 노동권과 기본권의 사각지대</li>
              </ul>
              <div class="sub">이주노동자의 작업환경</div>
              <div class="hbox hbox-red">
                <b>3D 작업장</b>: Difficult(어렵고) + Dirty(지저분하며) + Dangerous(위험한) 환경
              </div>
              <ul class="pts yellow" style="margin-top:8px">
                <li>내국인이 3D 작업장을 기피하는 이유: 낮은 임금, 낮은 사회적 인식, 노동능력 상실 위험</li>
                <li>합법·불법 체류 여부와 무관하게 위험한 작업장에서 노동력 제공</li>
              </ul>
            `
          },
          {
            icon: '⚖️', title: '정부 정책과 작업장의 현실 ★ [기출]',
            html: `
              <span class="tag tag-purple">제도와 현실</span>
              <div class="sub">정부 정책 및 제도 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>제도</th><th>내용</th></tr>
                <tr><td><b>노동 3권 보장</b></td><td>단결권·단체교섭권·단체행동권의 법률적 인정</td></tr>
                <tr><td><b>노동법 적용</b></td><td>최저임금법·근로기준법·산업재해보상법 적용</td></tr>
                <tr><td><b>표준근로계약서</b></td><td>고용주와의 불평등한 고용계약관계 개선을 위한 법적 장치</td></tr>
                <tr><td><b>실태 점검</b></td><td>고용노동부가 외국인 고용실태·주거실태 점검</td></tr>
                <tr><td><b>근로감독관</b></td><td>최저임금·강제근로·인권 사각지대 등에 대한 감시</td></tr>
              </table>
              <div class="sub">작업장의 현실: 제도의 허점 ★</div>
              <table class="comp-table">
                <tr><th>문제</th><th>내용</th></tr>
                <tr><td><b>강제근로 취약성</b></td><td>계약 갱신·해지 권한이 고용주에게 집중 → 임금협상·근로환경 개선 요구 어려움</td></tr>
                <tr><td><b>열악한 주거환경</b></td><td>최저임금에서 기준 없는 숙식비 공제 + 열악한 주거환경 생활</td></tr>
                <tr><td><b>작업장 안전 미보장</b></td><td>안전교육·안전장치 미충족 작업장이 <b>66.5%</b></td></tr>
                <tr><td><b>임금격차·임금체불</b></td><td>저임금 노동을 위해 입국한 신분으로 인해 노동력 제공 전 과정에서 차별 발생</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>[기출 포인트]</b><br>
                · 고용허가제의 허점: <b>계약 갱신·해지 권한이 고용주에게 집중</b><br>
                · 안전 미충족 작업장 비율: <b>66.5%</b>
              </div>
            `
          },
          {
            icon: '🤝', title: '산업복지적 접근 ① 포괄적 차별금지와 국제법 ★ [기출]',
            html: `
              <span class="tag tag-red">기출 중요</span>
              <div class="hbox hbox-red">
                <b>역사적 교훈</b>: 100년 전 멕시코 애니깽, 1960년대 파독 간호사·광부,<br>
                1980년대 중동 건설 현장의 한국인도 그 나라에서 <b>외국인 노동자</b>였다.
              </div>
              <div class="sub">포괄적 차별금지 ★ [기출]</div>
              <ul class="pts purple">
                <li><b>인종차별금지</b>를 넘어 <b>포괄적 차별금지법</b> 제정 필요</li>
                <li>차별의 근저에는 인종뿐 아니라 사회계층·직업·빈부·출신국 등 복합 요소가 작용</li>
                <li>인종차별금지법만으로는 문제 해결 불가능</li>
                <li>이주노동자 역시 공동체 행복 달성을 위한 <b>공동체 구성원</b>으로 인식해야 함</li>
              </ul>
              <div class="sub">국제법의 국내 적용 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>국제법</th><th>내용</th></tr>
                <tr><td><b>국제인권규약</b></td><td>인간 존엄성에 기반한 국제적 기준</td></tr>
                <tr><td><b>이주노동자권리협약</b></td><td>이주노동자의 권리 보장에 관한 국제 협약</td></tr>
                <tr><td><b>ILO 협약</b></td><td>모든 차별에 대한 금지와 균등한 대우</td></tr>
              </table>
              <div class="hbox hbox-blue" style="margin-top:8px">
                목적: 국내 노동자와 외국인 노동자의 <b>균등한 대우</b> 보장<br>
                한계: 비준하지 않은 국제법은 <b>국내 효력에 한계</b>가 있음
              </div>
            `
          },
          {
            icon: '🏭', title: '산업복지적 접근 ② 작업장 민주주의 ★★ [기출]',
            html: `
              <span class="tag tag-green">작업장 민주주의</span>
              <div class="hbox hbox-green">
                차별과 배제의 작업장을 <b>통합과 연대의 시작점</b>으로 전환해야 함
              </div>
              <div class="flow" style="margin-top:8px">
                <span class="flow-item">작업장 민주주의</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item">산업복지</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">복지국가</span>
              </div>
              <div class="sub">사회정책적 상징성</div>
              <ul class="pts">
                <li><b>국경 없는 자본과 노동의 이동</b>은 현대에 필연적 현상</li>
                <li>외국인 이민을 차별 문제가 아니라 <b>사회적 연대·인권 차원</b>으로 인식 전환 필요</li>
                <li>문화적 다양성은 사회 발전과 밀접한 관련</li>
                <li>이주노동자의 <b>인권 수준 = 그 사회의 인권 수준</b>을 직접적으로 반영</li>
              </ul>
              <div class="sub">작업장 민주주의 핵심 ★★ [기출]</div>
              <ul class="pts green">
                <li>내국인·외국인 구분 없이 <b>불평등한 고용관계</b>는 안 됨</li>
                <li>모든 노동자는 우리 사회의 구성원으로서 동일하게 노동의 가치와 사회적 가치를 보장받아야 함</li>
                <li>작업장은 공동체 행복 달성을 위한 기제이므로 차별과 배제가 아닌 <b>통합과 연대</b>의 공간이어야 함</li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>[13강 기출 포인트]</b><br>
                · 산업복지적 접근 4가지: <b>포괄적 차별금지, 국제법 국내 적용, 사회정책적 상징성, 작업장 민주주의</b><br>
                · 작업장 민주주의 → <b>산업복지</b> → <b>복지국가</b>
              </div>
            `
          },
          {
            icon: '📝', title: '13강 핵심 총정리 ★ [기출]',
            html: `
              <span class="tag tag-red">13강 총정리</span>
              <table class="comp-table">
                <tr><th>항목</th><th>핵심 내용</th></tr>
                <tr><td><b>외국인 노동 증가</b></td><td>지속적으로 증가, 전체 고용의 <b>10%</b> 수준 차지</td></tr>
                <tr><td><b>활용 분야</b></td><td>건설·농업·어업·제조업 등 특정 산업분야 노동력 수요 대응</td></tr>
                <tr><td><b>공동체 위치</b></td><td>생산과 소비 부문에서 비율 증가 → <b>공동체의 당사자</b>로 자리매김</td></tr>
                <tr><td><b>제도와 현실</b></td><td>정책·제도는 노동권·기본권 보장을 목표로 하나, 현실은 차별과 인권 사각지대 존재</td></tr>
                <tr><td><b>산업복지 방향</b></td><td><b>포괄적 차별금지</b> + <b>작업장 민주주의</b> 측면의 노동권 보장 중요</td></tr>
              </table>
              <div class="sub">핵심 키워드 체크</div>
              <ul class="pts">
                <li>이주노동자 비율: 총 인구의 <b>3%</b>, 경제활동 인구의 <b>3.7%</b></li>
                <li>산업연수생 제도 → 고용허가제 전환: <b>1994년 → 2007년</b></li>
                <li>저숙련 노동자 <b>95%</b> / 전문직 <b>5%</b></li>
                <li>3D 업종: <b>Difficult, Dirty, Dangerous</b></li>
                <li>고용허가제의 허점: 계약 갱신·해지 권한이 고용주에게 집중</li>
                <li>안전 미충족 작업장 비율: <b>66.5%</b></li>
                <li>국제법 3가지: <b>국제인권규약, 이주노동자권리협약, ILO 협약</b></li>
                <li>작업장 민주주의 → 산업복지 → 복지국가</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '14강', name: '사회서비스와 노동',
        cards: [
          {
            icon: '🤲', title: '사회서비스의 개념과 제공 주체 ★ [기출]',
            html: `
              <span class="tag tag-blue">기출 핵심</span>
              <div class="hbox hbox-blue">
                사회서비스는 생애주기에서 발생하는 개인과 가족의 생활유지 요인을<br>
                사회적 차원에서 <b>상품과 서비스로 제공 혹은 지원</b>하는 것
              </div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>광의적 개념</b></td><td>소득보장, 의료, 교육, 주거, 문화, 관광 등 보편적·기본적 인간 욕구 해결 분야</td></tr>
                <tr><td><b>협의적 개념</b></td><td>건강, 교육, 고용, 사회적 보호 등 공동체 구성원을 대상으로 한 <b>대인사회서비스</b></td></tr>
              </table>
              <div class="sub">협의의 사회서비스 명칭 ★</div>
              <ul class="pts">
                <li><b>대인사회서비스</b> (personal social service)</li>
                <li><b>사회적 돌봄</b> (social care)</li>
                <li><b>사회적 보호</b> (social protection)</li>
                <li><b>휴먼서비스</b> (human service)</li>
              </ul>
              <div class="sub">목적</div>
              <ul class="pts green">
                <li>개인의 삶의 질, 즉 <b>복지</b>를 향상시킴</li>
                <li>일상적 참여의 기회를 향상시킴</li>
                <li>보호를 담당했던 가족구성원이 사회적 활동에 참여하도록 함</li>
              </ul>
              <table class="comp-table">
                <tr><th>제공 주체</th><th>재원</th></tr>
                <tr><td><b>국가</b> (중앙정부 + 지방정부)</td><td>세금</td></tr>
                <tr><td><b>시장</b> (국가에 만족하지 못할 때)</td><td>비용·이용료</td></tr>
              </table>
            `
          },
          {
            icon: '🏥', title: '사회서비스의 등장 배경과 시장화 ★ [기출]',
            html: `
              <span class="tag tag-yellow">등장 배경</span>
              <div class="hbox hbox-yellow">
                <b>베버리지 보고서</b>를 통해 복지국가 시스템이 마련되면서 사회서비스 등장<br>
                원칙: <b>국민 개인의 생존이 국가의 의무</b>
              </div>
              <div class="sub">복지국가와 사회서비스 노동자</div>
              <ul class="pts">
                <li>복지국가는 사회서비스 정책에 전체 예산의 약 <b>30%</b> 투입</li>
                <li>예산의 대부분은 사회서비스 노동자의 임금으로 사용</li>
                <li>대표적 서비스: <b>NHS</b> (National Health Service)</li>
              </ul>
              <div class="sub">탈산업화와 신사회위험</div>
              <ul class="pts green">
                <li><b>탈산업화</b>: 제조업·공업 중심 → 서비스산업 중심으로 산업구조 전환</li>
                <li><b>신사회위험</b>: 여성의 서비스산업 노동시장 진출</li>
                <li>전통적 무임금노동인 가사·돌봄이 <b>유급 휴먼서비스 노동</b>으로 전환</li>
                <li>대표 서비스: 보육서비스, 요양서비스</li>
              </ul>
              <div class="sub">사회서비스 영역의 시장화 ★</div>
              <ul class="pts red">
                <li><b>신자유주의 등장</b>: 노동유연성 증가, 노동임금 하락, 열악한 노동환경</li>
                <li><b>복지국가의 축소</b>: 복지예산 감소, 공공서비스 축소</li>
                <li><b>신사회위험 등장</b>: 돌봄·요양·가사 등 사회서비스 욕구 강화</li>
                <li><b>가계수입 불안정</b>: 여성의 사회서비스 노동 진출 가속화</li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:8px">
                <b>사회서비스 영역의 시장화</b> + 가사·돌봄·요양 노동의 상품화 가속<br>
                → <b>사회서비스의 공공성 약화</b>
              </div>
            `
          },
          {
            icon: '🧩', title: '한국 사회서비스 노동의 분야와 특징 ★ [기출]',
            html: `
              <span class="tag tag-green">한국 사회서비스</span>
              <div class="hbox hbox-green">
                사회가 발전할수록 시민의 욕구가 다양해지므로<br>
                사회서비스 영역도 <b>질적·양적으로 강화</b>될 필요가 있음
              </div>
              <div class="sub">사회서비스 노동의 8대 대분류</div>
              <table class="comp-table">
                <tr><th>대분류</th><th>포괄 범위</th></tr>
                <tr><td><b>종합 서비스업</b></td><td>돌봄, 재활, 상담 등 복지시설·협회 서비스</td></tr>
                <tr><td><b>돌봄서비스업</b></td><td>노인, 장애인 요양·보호 및 단순 돌봄 대상자 지원</td></tr>
                <tr><td><b>상담·재활서비스업</b></td><td>상담 서비스와 의료·발달재활서비스</td></tr>
                <tr><td><b>건강지원 서비스업</b></td><td>의료 등 보건서비스</td></tr>
                <tr><td><b>교육 및 역량 개발</b></td><td>유아·청소년 발달 지원, 평생교육, 직장교육 등</td></tr>
                <tr><td><b>문화·체육 서비스</b></td><td>예술단체, 미술관, 박물관 등 문화·예술·체육 서비스</td></tr>
                <tr><td><b>사회 참여 지원</b></td><td>고용지원서비스, 직업재활, 파견·중개·알선</td></tr>
                <tr><td><b>사회서비스 행정</b></td><td>보건, 교육, 문화, 환경, 노동 등 관련 관리 기능</td></tr>
              </table>
              <div class="sub">핵심 사회서비스 영역 국제 비교 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>비교 항목</th><th class="th-blue">한국</th><th class="th-green">비교국</th></tr>
                <tr><td><b>사회서비스 노동자 고용률</b></td><td><b>13%</b></td><td>스웨덴 <b>32%</b></td></tr>
                <tr><td><b>사회복지지출 규모</b></td><td><b>11%</b></td><td>프랑스 <b>31%</b></td></tr>
                <tr><td><b>OECD 평균 고용비중</b></td><td>한국은 최하위권</td><td><b>21.3%</b></td></tr>
                <tr><td><b>OECD 평균 공공사회복지지출</b></td><td>한국 11%</td><td><b>20.1%</b></td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>한국 사회서비스 노동자 특징</b><br>
                저임금, 불규칙한 노동시간, 비정규직 채용, 감정노동, 노동자의 <b>92%가 여성</b>
              </div>
            `
          },
          {
            icon: '👩‍🍼', title: '4대 사회서비스 ★ [기출]',
            html: `
              <span class="tag tag-red">기출 핵심</span>
              <div class="hbox hbox-red">
                <b>4대 사회서비스</b>: 생애주기에 걸쳐 기존에 가정에서 담당하던<br>
                가사와 돌봄 영역이 사회서비스로 전환되면서 생긴 노동영역
              </div>
              <table class="comp-table">
                <tr><th>서비스 종류</th><th>대상</th></tr>
                <tr><td><b>산모·신생아 도우미서비스</b></td><td>산모와 신생아</td></tr>
                <tr><td><b>가사·간병서비스</b></td><td>가사 및 간병이 필요한 자</td></tr>
                <tr><td><b>장애인 활동보조인 서비스</b></td><td>장애인</td></tr>
                <tr><td><b>노인 돌봄서비스</b></td><td>노인</td></tr>
              </table>
              <div class="sub">4대 사회서비스의 특징</div>
              <ul class="pts purple">
                <li>신사회위험에 따른 가족기능 약화에 대응하는 사회적 기제</li>
                <li><b>무급 가사노동의 유급화</b></li>
                <li>4대 사회서비스 노동자의 <b>92.7%가 여성</b></li>
                <li>저임금 노동: 월평균 급여 약 <b>87만 원</b></li>
                <li>불규칙한 노동시간, 만성적 고용불안, 대인서비스 감성노동</li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>핵심 논점</b><br>
                무급 가사노동을 안정적 노동환경에 기반한<br>
                <b>신뢰성 있는 휴먼서비스 노동</b>으로 전환해야 함
              </div>
              <div class="sub">노동자와 이용자에게 요구되는 점</div>
              <ul class="pts">
                <li>피제공자는 노동자의 전문성, 노동 안정성, 사회적 연대성을 살펴봐야 함</li>
                <li>사회서비스 노동자는 전문성, 책임성, 연대감을 갖추고 노동조건을 살펴봐야 함</li>
              </ul>
            `
          },
          {
            icon: '🇸🇪', title: '복지국가와 사회서비스 노동 ★ [기출]',
            html: `
              <span class="tag tag-blue">복지국가 원칙</span>
              <div class="hbox hbox-blue">
                복지국가에서 시민은 <b>사회서비스 노동자이면서 동시에 이용자</b><br>
                휴먼서비스로서 <b>전문성·신뢰성·연대성</b>이 전제됨
              </div>
              <div class="sub">복지국가에서의 사회서비스 원칙</div>
              <ul class="pts green">
                <li>시민이 사회서비스 노동자이면서 동시에 이용자</li>
                <li>휴먼서비스로서 전문성, 신뢰성, 연대성이 필요</li>
                <li>신사회위험은 복지국가의 다양한 정책적 대응을 요구</li>
                <li>사회서비스의 확대가 필요</li>
              </ul>
              <div class="sub">스웨덴 vs 한국 비교 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>구분</th><th class="th-green">스웨덴</th><th class="th-blue">한국</th></tr>
                <tr><td><b>서비스 방식</b></td><td>시설 입소보다 <b>재가서비스</b> 중심</td><td>재가서비스 제공하나 일괄적</td></tr>
                <tr><td><b>방문 빈도</b></td><td>하루 최대 <b>8번</b> 짧고 자주 방문</td><td>한 번에 몇 시간씩 머물며 일괄 서비스</td></tr>
                <tr><td><b>특징</b></td><td><b>맞춤형</b> 서비스</td><td>정형화된 서비스</td></tr>
              </table>
              <div class="sub">사회서비스 확대 방향 논쟁 ★</div>
              <div class="hbox hbox-purple">
                확대되는 사회서비스를 <b>시장화·상품화</b>로 해결할 것인가?<br>
                아니면 <b>공공의 사회서비스 확대</b>로 해결할 것인가?
              </div>
              <ul class="pts" style="margin-top:8px">
                <li><b>국가</b>: 전문성, 신뢰성, 연대성이 보장된 사회서비스를 준비해야 함</li>
                <li><b>사회서비스 노동자</b>: 노동조합을 형성하고 시민과 연대성을 갖춰야 함</li>
                <li>사회서비스 노동자의 조직화 → 복지국가 지지세력으로 성장 → 시민성과 연대성의 필요조건</li>
              </ul>
            `
          },
          {
            icon: '🏁', title: '산업복지의 완성 & 14강 총정리 ★ [기출]',
            html: `
              <span class="tag tag-red">최종 정리</span>
              <table class="comp-table">
                <tr><th>문제</th><th>전환 방향</th></tr>
                <tr><td><b>작업장에서의 소외</b></td><td><b>노동보호</b></td></tr>
                <tr><td><b>작업장에서의 위험</b></td><td><b>사회적 안전</b></td></tr>
                <tr><td><b>작업장에서의 차별</b></td><td><b>연대</b></td></tr>
              </table>
              <div class="hbox hbox-green" style="margin-top:8px">
                노동은 개인이 공동체의 구성원임을 확인하도록 하는 기본 기제이며,<br>
                작업장은 이것이 실현되는 현장
              </div>
              <ul class="pts">
                <li><b>불평등한 계약관계의 개선</b>, 즉 작업장 민주주의 실현 = 복지국가의 시초</li>
                <li>작업장을 넘어 사회 전반의 불평등한 권력관계를 개선하는 것 = 복지국가의 완성</li>
                <li><b>"노동이 곧 복지"</b>라는 복지국가의 기본 가치를 지켜나가는 것이 산업복지의 완성</li>
              </ul>
              <div class="sub">14강 기출 핵심 요약</div>
              <table class="comp-table">
                <tr><th>키워드</th><th>핵심 내용</th></tr>
                <tr><td><b>사회서비스 협의 개념</b></td><td>대인사회서비스 = 사회적 돌봄 = 사회적 보호 = 휴먼서비스</td></tr>
                <tr><td><b>4대 사회서비스</b></td><td>산모·신생아, 가사·간병, 장애인활동보조, 노인돌봄</td></tr>
                <tr><td><b>한국 사회서비스 노동자</b></td><td>92% 여성, 저임금, 비정규직, 열악한 환경</td></tr>
                <tr><td><b>국제 비교</b></td><td>한국 고용률 13% vs 스웨덴 32%, 한국 복지지출 11% vs 프랑스 31%</td></tr>
                <tr><td><b>핵심 논쟁</b></td><td>시장화 vs 공공 사회서비스 확대</td></tr>
                <tr><td><b>베버리지 보고서</b></td><td>사회서비스 등장 근거, 전체 예산의 30% 투입</td></tr>
                <tr><td><b>신사회위험</b></td><td>탈산업화 + 여성 사회진출 → 돌봄의 유급화 필요</td></tr>
              </table>
            `
          }
        ]
      },      
      {
        num: '15강', name: '산업복지의 과제',
        cards: [
          {
            icon: '🛠️', title: '노동의 의미와 직업으로서의 노동 ★ [기출]',
            html: `
              <span class="tag tag-blue">기출 핵심</span>
              <div class="hbox hbox-blue">
                <b>노동</b> = 인간이 활동을 통하여 사회적 생산을 하는 것<br>
                = <b>사회를 만들어가는 힘</b>
              </div>
              <ul class="pts">
                <li>노동은 인간사회 형성의 <b>필수적 요소</b></li>
                <li>사회의 존속과 발전을 위한 <b>기본 조건</b></li>
                <li>개인의 생존뿐 아니라 공동체의 복리후생을 달성하는 활동</li>
              </ul>
              <div class="sub">직업으로서의 노동 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>생업으로서의 직업</b></td><td>자신과 가족의 의식주 및 생활상의 수요, 즉 행복을 충당하기 위한 수단</td></tr>
                <tr><td><b>사회적 역할 분담으로서의 직업</b></td><td>직업을 통해 사회 공동체를 형성하고 공동 행복, 존속·발전에 기여</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>핵심 등식</b><br>
                <b>노동 = 직업 = 공동체의 복리후생 달성</b>
              </div>
              <div class="hbox hbox-green" style="margin-top:8px">
                인간의 조건 = 노동 = 직업 = 공동체의 복리후생 달성
              </div>
            `
          },
          {
            icon: '🧑‍⚖️', title: '노동권 보장과 노동의 탈상품화 ★ [기출]',
            html: `
              <span class="tag tag-green">노동권 핵심</span>
              <div class="hbox hbox-green">
                <b>노동권</b> = 일할 권리<br>
                <b>노동권 보장 = 사회권 보장</b>
              </div>
              <ul class="pts">
                <li>복지국가는 노동자에 대한 보호가 <b>체제 운영의 목적</b></li>
                <li>복지국가 유형의 중요 기준: <b>노동의 탈상품화 수준</b> (Esping-Anderson, 1990)</li>
                <li>노동권과 사회권은 헌법에 보장되며, 명문 규정을 넘어 <b>실질적 보장</b>이 중요</li>
              </ul>
              <div class="sub">노동의 탈상품화 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>고용 보장</b></td><td>고용을 보장함으로써 기본적인 생활이 지속적으로 유지될 수 있도록 함</td></tr>
                <tr><td><b>사회안전망</b></td><td>고용이 일시 유지되지 않더라도 국가가 제공하는 사회안전망으로 생활 유지</td></tr>
              </table>
              <div class="sub">헌법 조항</div>
              <table class="comp-table">
                <tr><th>조항</th><th>내용</th></tr>
                <tr><td><b>제32조</b></td><td>근로의 권리·의무, 최저임금제, 인간의 존엄성, 여성·연소자 근로 특별보호</td></tr>
                <tr><td><b>제33조</b></td><td>노동 3권 보장: 단결권·단체교섭권·단체행동권</td></tr>
                <tr><td><b>제34조</b></td><td>사회복지권</td></tr>
              </table>
              <div class="hbox hbox-purple" style="margin-top:8px">
                <b>산업복지 = 사회복지 = 사회정책</b><br>
                세 영역은 동일한 가치를 추구함
              </div>
            `
          },
          {
            icon: '🏭', title: '작업장과 공동체의 행복 ★ [기출]',
            html: `
              <span class="tag tag-yellow">작업장 의미</span>
              <div class="hbox hbox-yellow">
                작업장은 공동체의 행복 달성을 위한<br>
                <b>상품과 서비스의 생산현장</b>
              </div>
              <ul class="pts">
                <li>사회 한 부분으로 역할이 기대된 전통적 인식</li>
                <li>노동자와 고용주의 개인적 계약관계 → <b>노동 vs 자본의 집단적 관계</b>로 확대</li>
                <li>자본은 상품과 서비스 가격에서 이윤을 추구하고 임금 조정으로 잉여이윤을 축적</li>
                <li>고용주·자본은 노동자에 대해 불평등한 계약을 통해 <b>우위의 권력관계</b> 유지</li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:8px">
                시장 논리가 작업장에서 강화되면<br>
                작업장의 역할이 <b>자본가의 이익 추구 공간</b>으로 전도됨
              </div>
              <div class="sub">작업장에서 노동의 조직화</div>
              <ul class="pts green">
                <li><b>노동시민의 자각</b>: 노동과 자본의 불평등한 권력관계 인식</li>
                <li>노동자 개인 vs 고용주의 계약관계 → 조직된 노동 vs 자본의 집단적 계약관계로 전환</li>
                <li>노동자의 조직화 결과 → <b>노동조합</b> 탄생</li>
              </ul>
              <div class="hbox hbox-blue" style="margin-top:8px">
                작업장 내 불평등한 권력관계를 개선시키는 것<br>
                = <b>산업복지의 첫 시작</b>
              </div>
            `
          },
          {
            icon: '⚖️', title: '산업복지의 해결 구조와 갈등의 제도화 ★ [기출]',
            html: `
              <span class="tag tag-red">산업복지 핵심</span>
              <div class="sub">산업복지의 해결 구조 ★ [기출]</div>
              <table class="comp-table">
                <tr><th>구분</th><th>주체</th><th>내용</th></tr>
                <tr><td><b>1차적 해결</b></td><td>작업장 영역의 <b>노·사</b></td><td><b>시장임금</b>의 균형</td></tr>
                <tr><td><b>2차적 해결</b></td><td>사회적 영역의 <b>노·사·정</b></td><td><b>사회임금</b>의 확대</td></tr>
              </table>
              <div class="sub">갈등의 제도화 ★ [기출]</div>
              <div class="hbox hbox-purple">
                <b>노동–자본–정부</b> 3자 관계가 대표적인 갈등의 제도화
              </div>
              <ul class="pts purple" style="margin-top:8px">
                <li>노·사 간 갈등, 교섭, 타협에 대한 <b>규칙과 제도</b>가 만들어지는 과정</li>
                <li>노동자조직, 사용자단체, 정부의 성격과 역할이 명확해짐</li>
                <li>복지국가를 향한 <b>필수적인 과정</b></li>
              </ul>
              <div class="sub">산업복지의 기조</div>
              <table class="comp-table">
                <tr><th>목표</th><th>내용</th></tr>
                <tr><td><b>불평등 해소</b></td><td>작업장에서의 불평등 해소</td></tr>
                <tr><td><b>지위 향상</b></td><td>노동계층의 사회경제적 지위 향상</td></tr>
                <tr><td><b>사회통합</b></td><td>공동체 전체의 사회통합 달성</td></tr>
              </table>
            `
          },
          {
            icon: '🗳️', title: '작업장 민주주의와 복지국가 ★ [기출]',
            html: `
              <span class="tag tag-green">작업장 민주주의</span>
              <div class="hbox hbox-green">
                작업장 내 관계성을 <b>불평등한 권력관계</b>에서<br>
                <b>평등한 협력관계</b>로 개선하는 것
              </div>
              <ul class="pts">
                <li>이윤 창출에 참여한 주체들이 <b>이익의 분배과정</b>에 참여</li>
                <li>민주적 운영 참여를 통해 작업장 내부의 권력관계 개선</li>
                <li>"사회 속에 묻어 있는 시장" — <b>칼 폴라니</b></li>
                <li>노동조합이 기업의 성장·수익·이윤 분배·공동 경영까지 참여</li>
                <li>핵심: <b>산업민주주의 확장</b></li>
                <li>사례: <b>노동이사제</b></li>
              </ul>
              <div class="flow" style="margin-top:8px">
                <span class="flow-item">작업장 민주주의 실현</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item">불평등한 계약관계 개선</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">복지국가의 시초</span>
              </div>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>핵심</b>: 불평등한 계약관계의 개선인 작업장 민주주의 실현<br>
                = <b>복지국가의 시초</b>
              </div>
            `
          },
          {
            icon: '⚠️', title: '노동의 유연화와 위험의 계층화 ★ [기출]',
            html: `
              <span class="tag tag-red">사회적 위험</span>
              <div class="hbox hbox-red">
                <b>위험의 외주화</b>: 중층적 계약관계에 따른 위험 몰아주기<br>
                → 저임금·불안전한 노동환경의 제도화
              </div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>집중 대상</b></td><td>여성, 청년층, 외국인 노동자</td></tr>
                <tr><td><b>직무 영역</b></td><td>물리적·화학적·생물학적·심리사회적 위험요인이 집중된 노동현장</td></tr>
                <tr><td><b>위험 수준</b></td><td>콜센터 감정노동, 배달 노동 특수고용, 3D 업종 등 차별적 업무 환경</td></tr>
              </table>
              <div class="sub">위험의 사회적 확장 ★ [기출]</div>
              <div class="flow" style="margin-top:8px">
                <span class="flow-item">작업장 위험</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item">노동자 가족의 위험</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item red">사회적 위험</span>
              </div>
              <ul class="pts red" style="margin-top:8px">
                <li>작업장에서의 위험을 승인하면 확장된 사회적 위험도 승인하게 됨</li>
                <li><b>안전불감증</b>: 작업장의 부정 효과가 사회적 부정 효과로 확대</li>
                <li>복지국가 모델은 산업재해를 사회서비스 영역으로 포함</li>
                <li>산재보험은 베버리지 보고서와 연결됨</li>
              </ul>
              <div class="hbox hbox-purple" style="margin-top:8px">
                <b>울리히 벡(1986)</b>: 부의 사회적 생산에는<br>
                위험의 사회적 생산이 체계적으로 수반됨
              </div>
            `
          },
          {
            icon: '🛡️', title: '작업장 안전과 시민권적 접근 ★ [기출]',
            html: `
              <span class="tag tag-blue">참여권</span>
              <div class="hbox hbox-blue">
                작업장 위험은 개인 문제가 아니라 <b>사회적 문제</b><br>
                시민권적 측면에서 생산과정의 안전 보장이 필요함
              </div>
              <div class="sub">참여권 정의 ★ [기출]</div>
              <div class="hbox hbox-yellow">
                <b>참여권</b>: 작업장의 안전 문제에 관해 영향력을 행사하고<br>
                의사결정에 참여할 권리
              </div>
              <table class="comp-table">
                <tr><th>구분</th><th>특징</th></tr>
                <tr><td><b>정부 주도 노동안전 시민권</b></td><td>수동적이고 한정적</td></tr>
                <tr><td><b>조직된 노동 안전 시민권</b></td><td>적극적이고 확장성을 지님</td></tr>
              </table>
              <ul class="pts green" style="margin-top:8px">
                <li>조직된 노동의 참여와 감시를 통해 작업장 안전의 <b>1차적 보장</b></li>
                <li><b>집단적 발언효과</b> (Freeman & Medoff, 1984)</li>
                <li>전체 노동시민의 안전을 위한 <b>연대성</b>으로 발전</li>
              </ul>
              <div class="sub">여성노동의 보호</div>
              <ul class="pts purple">
                <li>남성중심적 노동 개념은 사회적 영역에서 수행되는 활동만을 노동으로 규정</li>
                <li>작업장 내 불평등한 권력관계가 <b>젠더 불평등</b>으로 확장</li>
                <li>여성 노동자는 가사노동과 작업장 노동 모두에서 불평등의 대상화</li>
                <li>전환 방향: 일·가정 양립 제도, 돌봄의 사회화, 확장된 노동 연대와 조직화</li>
              </ul>
            `
          },
          {
            icon: '🏁', title: '산업복지의 과제 총정리 ★ [기출]',
            html: `
              <span class="tag tag-red">15강 총정리</span>
              <div class="hbox hbox-red">
                산업복지의 최종 목표는 작업장의 문제를<br>
                <b>노동보호·사회적 안전·사회적 연대</b>로 전환하는 것
              </div>
              <table class="comp-table">
                <tr><th>작업장의 문제</th><th>산업복지의 전환 방향</th></tr>
                <tr><td><b>노동소외</b></td><td><b>노동보호</b>로 전환</td></tr>
                <tr><td><b>작업장 위험</b></td><td><b>사회적 안전</b>으로 확대</td></tr>
                <tr><td><b>작업장 차별</b></td><td><b>사회적 연대</b>로 바꾸어 감</td></tr>
              </table>
              <div class="flow" style="margin-top:8px">
                <span class="flow-item">작업장 민주주의</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item">불평등한 계약관계 개선</span>
                <span class="flow-arrow">→</span>
                <span class="flow-item green">복지국가 완성</span>
              </div>
              <div class="hbox hbox-green" style="margin-top:8px">
                <b>"노동이 곧 복지"</b>라는 복지국가의 기본 가치를 지켜나가는 것이<br>
                산업복지의 중심 내용
              </div>
              <div class="sub">기출 체크리스트</div>
              <ul class="pts">
                <li><b>노동 = 직업 = 공동체의 복리후생 달성</b></li>
                <li><b>노동권 보장 = 사회권 보장</b></li>
                <li>노동의 탈상품화: 고용 보장 + 사회안전망</li>
                <li>1차적 해결: 노·사, 시장임금 / 2차적 해결: 노·사·정, 사회임금</li>
                <li><b>갈등의 제도화</b>: 노·사·정 3자 간 교섭과 타협의 규칙 형성</li>
                <li>위험의 사회적 확장: 작업장 → 가족 → 사회</li>
                <li><b>참여권</b>: 작업장 안전에 대한 시민권적 접근</li>
                <li><b>작업장 민주주의 실현 = 복지국가의 시초</b></li>
              </ul>
            `
          }
        ]
      }
    ]
},

/* ════ QUIZ BANK ════ */
[
   {
    "id": "iw_ch1_q01",
    "chapter": 1,
    "question": "노동의 특징이 아닌 것은?",
    "options": [
      "자유와 이성에 근거를 둔다.",
      "사회적 관계를 수반한다.",
      "감정 문제를 개입한다.",
      "서비스 정신을 갖는다."
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④서비스 정신을 갖는다】 노동의 특징은 자유와 이성에 근거하고(①), 사회적 관계를 수반하며(②), 감정 문제를 개입한다(③). '서비스 정신'은 노동의 고유한 특징이 아니라 서비스업 종사자의 태도에 해당한다."
  },
  {
    "id": "iw_ch1_q02",
    "chapter": 1,
    "question": "다음 중 노동의 탈상품화 의미는?",
    "options": [
      "일할 수 있는 권리인 노동권에 대한 보장이다.",
      "실업 상태이면 사회와 관계없이 쉬어야 한다.",
      "노동도 상품처럼 팔린다.",
      "국가가 노동에 관여해야 한다."
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①일할 수 있는 권리인 노동권에 대한 보장이다】 노동의 탈상품화란 노동력이 단순히 시장에서 가격으로만 거래되는 상품 취급에서 벗어나, 노동권을 사회적 권리로 보장하는 것을 의미한다. 에스핑 앤더슨이 복지국가 유형론에서 핵심 지표로 제시하였다."
  },
  {
    "id": "iw_ch1_q03",
    "chapter": 1,
    "question": "국제노동기구 ILO 설립에 포함된 의미는?",
    "options": [
      "노동은 개인노력이다.",
      "노동의 시작은 계약이다.",
      "노동으로 성공을 이룬다.",
      "노동의 가치를 보존하자."
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④노동의 가치를 보존하자】 ILO(국제노동기구)는 1919년 베르사이유 강화조약으로 설립되었으며, 노동의 가치 보존과 노동존중을 기본 취지로 한다. 노동을 단순한 개인 노력이나 계약 관계로 보지 않고, 인간의 존엄성과 사회적 가치를 지닌 것으로 인식한다."
  },
  {
    "id": "iw_ch1_q04",
    "chapter": 1,
    "question": "다음 중 필라델피아 선언의 내용은?",
    "options": [
      "인간의 본질적 가치를 노동이 갖고 있다.",
      "인간의 가치는 지켜져야 한다.",
      "인간의 노동은 신성하다.",
      "노동하는 인간은 아름답다."
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①인간의 본질적 가치를 노동이 갖고 있다】 1944년 필라델피아 선언은 '노동은 상품이 아니다'를 선언하며, 노동이 인간의 본질적 가치를 지닌다는 원칙을 제시하였다. 노사정 세 주체가 연대의 원칙에 따라 민주적 방식으로 공동선을 증진해야 함을 명시하고 있다."
  },
  {
    "id": "iw_ch1_q05",
    "chapter": 1,
    "question": "다음 중 노동의 3권이 아닌 것은?",
    "options": [
      "단결권",
      "단체교섭권",
      "단체행동권",
      "단체노동권"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④단체노동권】 노동3권은 ①단결권(노동조합 결성권), ②단체교섭권(사용자와 협상할 권리), ③단체행동권(파업 등 행동할 권리)이다. '단체노동권'은 존재하지 않는 권리이다. 노동3권은 필라델피아 선언과 대한민국 헌법 제33조로 보장된다."
  },
  {
    "id": "iw_ch1_q06",
    "chapter": 1,
    "question": "다음 중 필라델피아 원칙이 아닌 것은?",
    "options": [
      "노동은 상품이 아니다.",
      "결사의 자유는 필수불가결하다.",
      "노.사.정 세 주체가 복지국가 공동선을 증진하는 데 민주적 방식으로 노력해야 한다.",
      "노동은 협력이 중요하다."
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④노동은 협력이 중요하다】 필라델피아 선언(1944)의 핵심 원칙은 ①노동은 상품이 아니다, ②결사의 자유는 필수불가결, ③노사정 민주적 공동선 증진(연대의 원칙), ④노동탈상품화이다. '노동은 협력이 중요하다'는 필라델피아 선언의 공식 원칙에 해당하지 않는다."
  },
  {
    "id": "iw_ch1_q07",
    "chapter": 1,
    "question": "필라델피아 선언에서 노.사.정의 어떤 기반에 관계를 맺게 되는가?",
    "options": [
      "연대원칙으로 대화와 타협",
      "자금",
      "노동",
      "조직"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①연대원칙으로 대화와 타협】 필라델피아 선언에서 노·사·정 세 주체는 연대의 원칙을 기반으로 대화와 타협을 통해 공동선을 추구한다. 이는 산업복지의 핵심 기조로, 자본과 노동의 일방적 대결 구도가 아닌 협력과 연대의 방식을 강조한다."
  },
  {
    "id": "iw_ch1_q08",
    "chapter": 1,
    "question": "노동의 탈상품화에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "복지국가의 수준을 결정짓는 중요한 지표이다.",
      "노동력이 상실된 상태여도 나와 가족의 삶의 질이 보장되는 것을 의미한다.",
      "에스핑 앤더슨이 제시하였다.",
      "노동의 탈상품화는 시장임금에만 국한되는 개념이다."
    ],
    "answer": 3,
    "occurrence": ["예상문제", "워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: ④노동의 탈상품화는 시장임금에만 국한되는 개념이다】 노동의 탈상품화는 단순히 시장임금에만 국한된 개념이 아니라, 고용 여부와 상관없이 국가가 제공하는 사회안전망(사회보험, 복지급여 등)을 통해 생활이 유지되는 것까지 포함한다. 에스핑 앤더슨이 복지국가 비교 연구에서 핵심 지표로 제시하였다."
  },
  {
    "id": "iw_ch1_q09",
    "chapter": 1,
    "question": "노동의 탈상품화에 대한 설명 중 적절하지 않는 것은 무엇인가?",
    "options": [
      "노동에 대한 탈인격화가 보장되어야 경쟁에 따른 적절한 보상이 가능한 것을 의미한다.",
      "노동의 탈상품화는 인간의 노동을 도구화시키는 것에 반대하는 것을 의미한다.",
      "노동에 대한 상품화 전략을 강화시키려 하는 것에 반대하는 것을 의미한다.",
      "노동이 가격으로만 거래되는 것에 대해 반대하는 것을 의미한다."
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①노동에 대한 탈인격화가 보장되어야 경쟁에 따른 적절한 보상이 가능한 것을 의미한다】 노동의 탈상품화는 노동을 도구화(②)·상품화(③)하거나 단순히 가격으로만 거래(④)하는 것에 반대하는 개념이다. '탈인격화가 보장되어야 경쟁에 따른 보상이 가능하다'는 탈상품화와 무관한 설명이다."
  },
  {
    "id": "iw_ch1_q10",
    "chapter": 1,
    "question": "노동존중의 원칙으로 등장한 것은 1919년 베르사이유 강화조약으로 ILO가 설립되고, 1944년 필라델피아 선언으로 노동존중 기본원칙이 제시되었다. 이와 다른 것은?",
    "options": [
      "노동 3권 보장",
      "연대의 원칙 / 탈노동상품화",
      "탈노동상품화",
      "노동윤리 확립"
    ],
    "answer":3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④노동윤리 확립】 ILO 설립과 필라델피아 선언(1944)에서 제시된 노동존중 기본원칙은 ①노동탈상품화, ②노동3권 보장, ③연대의 원칙, ④공동선 증진이다. '노동윤리 확립'은 이 원칙 목록에 해당하지 않는다."
  },
  {
    "id": "iw_ch1_q11",
    "chapter": 1,
    "question": "노동존중의 원칙으로 등장한 것은 1919년 베르사이유 강화조약으로 ILO가 설립되고, 1944년 필라델피아 선언으로 노동존중 기본원칙이 제시되었다. 이와 다른 것은?",
    "options": [
      "공동선의 원칙",
      "노동도덕과 윤리의 원칙",
      "노동 3권 보장의 원칙",
      "연대의 원칙"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②노동도덕과 윤리의 원칙】 ILO와 필라델피아 선언이 제시한 노동존중 기본원칙은 ①노동탈상품화, ②노동3권 보장, ③연대의 원칙, ④공동선 증진이다. '노동도덕과 윤리의 원칙'은 이 목록에 포함되지 않는다."
  },
  {
    "id": "iw_ch1_q12",
    "chapter": 1,
    "question": "\"직업을 잃은 사람은 사회에서 자격을 잃는다. 아무도 자신의 서비스를 원하지 않는다는 사실에 가장 큰 상처를 받는다. 그의 노동은 거부당한다. 이는 그 자신이 한 인간으로서, 시민으로서 거부당한다는 것을 의미한다.\" 노동상실을 통한 노동의 확신을 얘기한 사람은?",
    "options": [
      "토마스 험프리 마셜",
      "아사 브릭스",
      "고스타 에스핑 앤더슨",
      "필라델피아"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①토마스 험프리 마셜】 토마스 험프리 마셜(T.H. Marshall)은 시민권론에서 노동이 단순한 경제 행위를 넘어 사회적 시민권의 핵심임을 강조하였다. 직업 상실은 경제적 손실을 넘어 시민으로서의 자격 상실을 의미한다고 보았다. 참고: 아사 브릭스는 '시장 시스템의 오류를 적극 수정하는 복지국가'를 제시, 에스핑 앤더슨은 '노동의 탈상품화 수준'을 제시하였다."
  },
  {
    "id": "iw_ch1_q13",
    "chapter": 1,
    "question": "필라델피아 선언과 관계없는 것은?",
    "options": [
      "1919년 베르사이유 강화조약 → ILO 설립",
      "1944년 선언으로 복지국가의 기본 원칙을 제시",
      "\"노동은 상품이 아니다\"",
      "산재보험 가입 의무화"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④산재보험 가입 의무화】 필라델피아 선언(1944)은 ①1919년 ILO 설립의 연장선에서, ②복지국가 기본 원칙을 제시하고, ③'노동은 상품이 아니다'를 선언하였다. 산재보험 가입 의무화는 필라델피아 선언의 직접적 내용이 아니라, 이후 각 국가의 노동법·사회보험 제도를 통해 구현된 사항이다."
  },
  {
    "id": "iw_ch2_q01",
    "chapter": 2,
    "question": "복지국가로 가기위하여 노동의 문제점을 해결하기 위하여 정치단체나 개인이 정치적으로 취하는 방침이나 수단인 정책이 아닌 것은?",
    "options": [
      "자본의 지배구조 및 계급관계",
      "산업사회와 민주주의",
      "노동운동, 노사관계",
      "개인의 노동의지"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④개인의 노동의지】 복지국가로 가기 위한 노동문제 해결 정책은 ①자본의 지배구조 및 계급관계, ②산업사회와 민주주의, ③노동운동·노사관계 등 구조적·집단적 차원에서 논의된다. '개인의 노동의지'는 개인 수준의 문제로, 사회정책이 아닌 개인 영역에 해당한다."
  },
  {
    "id": "iw_ch2_q02",
    "chapter": 2,
    "question": "복지국가 노동본질의 개선 사항으로 논의 내용이 아닌 것은?",
    "options": [
      "노동의 인간화",
      "노동의 탈상품화",
      "인간소외",
      "영업이익"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④영업이익】 복지국가에서 노동본질 개선을 위한 핵심 논의는 ①노동의 인간화, ②노동의 탈상품화, ③인간소외 극복이다. '영업이익'은 기업의 재무적 목표로, 노동본질 개선의 논의 대상이 아니다."
  },
  {
    "id": "iw_ch2_q03",
    "chapter": 2,
    "question": "\"노동으로 돈을 버는 것보다, 자본으로 돈을 버는 속도가 훨씬 빠르다\"라고 작업장 불평등한 권력관계로 부의 축적을 비판한 사람은?",
    "options": [
      "토마 피케티",
      "애덤 스미스",
      "아사 브릭스",
      "고스타 에스핑 앤더슨"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①토마 피케티】 토마 피케티는 저서 《21세기 자본》에서 자본수익률이 노동소득 증가율보다 항상 높다는 것을 실증 분석하여 작업장 내 불평등한 권력관계와 부의 집중을 비판하였다. 참고: 아사 브릭스는 복지국가론, 에스핑 앤더슨은 노동탈상품화론을 제시하였다."
  },
  {
    "id": "iw_ch2_q04",
    "chapter": 2,
    "question": "작업장으로 한정되었던 노동정치가 사회 영역으로 진출하게 되었는데 이것을 무엇이라고 하는가?",
    "options": [
      "단결권",
      "단체 교섭",
      "노동정치의 확대",
      "복지 산업사회"
    ],
    "answer": 2,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ③노동정치의 확대】 노동정치의 확대란 작업장 내의 노사 관계에 국한되었던 노동문제가 사회보험, 복지정책, 시민권 등 사회 전반의 영역으로 확장되는 현상을 의미한다. 이는 노동조합이 단순한 임금 협상을 넘어 사회적 의제를 주도하는 과정이다."
  },
  {
    "id": "iw_ch2_q05",
    "chapter": 2,
    "question": "대상체계적 관점으로 사회복지를 이해하는 것은 산업복지의 주체를 기업으로 두고 기업의 사회적 책임을 논의하는 것이다. 대상체계적 관점의 노동 작업장에서 기업의 사회적 책임은 경제적 책임과 무슨 책임을 합친 것인가?",
    "options": [
      "안전책임",
      "복리후생과 지역사회공헌책임",
      "산업복지책임",
      "윤리적 책임"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④윤리적 책임】 대상체계적 관점에서 기업의 사회적 책임은 이윤 창출을 위한 경제적 책임과 사회 규범·도덕에 따른 윤리적 책임을 결합한 것이다. 이는 잔여주의·선별주의적 접근으로, 기업을 주체로 하되 법적·윤리적 의무 이행에 초점을 맞춘다."
  },
  {
    "id": "iw_ch2_q06",
    "chapter": 2,
    "question": "작업장을 대상체계적 관점으로는 기업의 이윤을 축적하는 곳이라고 본다. 그렇다면 구조체계적 관점에서는 작업장이 무엇을 생산하는 것으로 보는가?",
    "options": [
      "필수품",
      "생필품",
      "상품과 서비스",
      "소비품"
    ],
    "answer": 2,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ③상품과 서비스】 구조체계적 관점에서 작업장은 단순히 기업의 이윤 축적 장소가 아니라, 공동체 구성원의 행복 달성을 위한 상품과 서비스를 생산하는 공간이다. 따라서 작업장의 위험과 문제는 사회 전체의 책임으로 확장된다."
  },
  {
    "id": "iw_ch2_q07",
    "chapter": 2,
    "question": "작업장에서 노동소외 현상이 아닌 것은?",
    "options": [
      "아동노동 - 6~7세의 아동 노동이 성행",
      "12~14시간 장시간 노동의 일반화",
      "낮은 임금",
      "탈상품화"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④탈상품화】 노동소외 현상은 산업화 초기 ①아동노동(6~7세), ②12~14시간의 장시간 노동, ③낮은 임금 등 열악한 노동환경에서 비롯된다. '탈상품화'는 노동소외를 극복하기 위한 복지국가의 정책 방향으로, 노동소외 현상 자체가 아니다."
  },
  {
    "id": "iw_ch2_q08",
    "chapter": 2,
    "question": "대상체계적 관점과 거리가 먼 것은?",
    "options": [
      "잔여주의",
      "선별주의",
      "미국식 자유주의 복지국가 모형 중심 활용",
      "미시적 관점 노·사·정 공동책임"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④미시적 관점 노·사·정 공동책임】 대상체계적 관점은 ①잔여주의, ②선별주의, ③미국식 자유주의 복지국가 모형을 중심으로 한다. '노·사·정 공동책임'은 구조체계적(거시적) 관점의 특징이다. 대상체계적 관점은 기업과 개인의 책임을 강조하는 미시적 접근이다."
  },
  {
    "id": "iw_ch2_q09",
    "chapter": 2,
    "question": "산업복지의 관점에서 다음 표의 빈칸 (a)와 (b)에 맞는 것은?\n\n[협의(기술적)] 영역:(a) / 국가:중재적 국가\n[광의(노동-자본-국가 구조적)] 영역:제도적 수준 / 국가:(b)",
    "options": [
      "a-대상적 수준, b-민주적 국가",
      "a-작업장 수준, b-적극적 국가",
      "a-환경적 수준, b-정치적 국가",
      "a-대상적 수준, b-정치적 국가"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②a-작업장 수준, b-적극적 국가】 산업복지의 협의(기술적·미시적) 접근은 영역이 작업장 수준이며 국가는 중재적 역할을 한다. 광의(구조적·거시적) 접근은 제도적 수준을 영역으로 하며, 국가는 적극적으로 개입하는 역할을 한다."
  },
  {
    "id": "iw_ch2_q10",
    "chapter": 2,
    "question": "산업복지에서 거시적 접근방법으로 옳지 않는 것은?",
    "options": [
      "작업장 불평등",
      "권력관계",
      "노동소외 문제",
      "실천적 접근방향"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④실천적 접근방향】 산업복지의 거시적 접근방법은 ①권력관계, ②작업장 불평등, ③노동소외 문제를 다룬다. '실천적 접근방향'은 미시적 접근방법의 영역이다. 미시적 접근은 ①실천적 접근의 영향성, ②계약적 관계 문제를 다룬다."
  },
  {
    "id": "iw_ch2_q11",
    "chapter": 2,
    "question": "조직된 노동산업 확보에서 미시적 접근방법은?",
    "options": [
      "권력관계",
      "작업장 불평등",
      "계약적 관계",
      "노동소외 문제"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③계약적 관계】 산업복지의 미시적 접근방법은 ①실천적 접근의 영향성, ②계약적 관계 문제를 다룬다. 권력관계(①)·작업장 불평등(②)·노동소외 문제(④)는 거시적 접근방법에 해당한다."
  },
  {
    "id": "iw_ch2_q12",
    "chapter": 2,
    "question": "산업복지 대상 체계를 1차·2차·3차로 구분할 때, 순서대로 맞는 것은?",
    "options": [
      "1차-노동자 개인, 2차-노동자 가족, 3차-지역사회",
      "1차-지역사회, 2차-노동자 가족, 3차-노동자 개인",
      "1차-노동자 가족, 2차-노동자 개인, 3차-지역사회",
      "1차-지역사회, 2차-노동자 개인, 3차-노동자 가족"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①1차-노동자 개인, 2차-노동자 가족, 3차-지역사회】 산업복지 대상체계는 가장 직접적인 수혜 대상인 1차 노동자 개인에서 시작하여 2차 노동자 가족, 3차 지역사회로 확대된다. 이는 작업장 중심에서 사회 전체로 나아가는 구조이다."
  },
  {
    "id": "iw_ch2_q13",
    "chapter": 2,
    "question": "산업복지 대상체계에 대해서 1차·2차·3차 내용이 순서대로 맞는 것은?",
    "options": [
      "1차-사회공헌, 2차-복리후생, 3차-임금노동환경",
      "1차-임금노동환경, 2차-복리후생, 3차-사회공헌",
      "1차-복리후생, 2차-임금노동환경, 3차-사회공헌",
      "1차-사회공헌, 2차-복리후생, 3차-임금노동환경"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②1차-임금노동환경, 2차-복리후생, 3차-사회공헌】 산업복지 대상체계의 내용 순서는 1차 임금·노동환경(가장 기본적인 노동조건), 2차 복리후생(부가적 지원), 3차 사회공헌(지역사회로의 확장)이다."
  },
  {
    "id": "iw_ch2_q14",
    "chapter": 2,
    "question": "산업복지 작업장에서 \"인간소외를 바라보는 관점\"에서 맞는 시각은?",
    "options": [
      "체계에 대한 인식자각",
      "구조에 대한 인식자각",
      "행동에 대한 인식자각",
      "대상에 대한 인식자각"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②구조에 대한 인식자각】 산업복지에서 인간소외를 바라볼 때는 개인의 행동이나 대상의 문제가 아니라, 사회·경제적 구조에 의해 소외가 발생한다는 구조에 대한 인식자각이 핵심 시각이다. 이는 작업장 문제를 개인 차원이 아닌 구조적 차원에서 접근해야 함을 의미한다."
  },
  {
    "id": "iw_ch2_q15",
    "chapter": 2,
    "question": "산업복지 관점의 핵심적 사항으로 보는 관점이 서로 맞게 연결된 것은? (환경 기반 접근)",
    "options": [
      "환경을 기반으로 하는 위계적 접근방법",
      "대상으로 기반하는 구조적 접근방법",
      "환경을 기반으로 하는 수평적 접근방법",
      "대상을 기반하는 수평적 접근방법"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③환경을 기반으로 하는 수평적 접근방법】 산업복지에서 환경(구조)을 기반으로 할 때는 구조적·수평적 접근방법을 취한다. 반면, 대상(개인)을 기반으로 할 때는 개인적·위계적 접근방법을 취한다. 환경=구조적=수평적, 대상=개인적=위계적으로 연결된다."
  },
  {
    "id": "iw_ch2_q16",
    "chapter": 2,
    "question": "산업복지 관점의 핵심적 사항으로 보는 관점이 서로 맞게 연결된 것은? (대상 기반 접근)",
    "options": [
      "대상으로 기반하는 개인적이고 수평적인 접근방법",
      "환경을 기반으로 하는 구조적이고 위계적인 접근방법",
      "대상으로 기반하는 개인적이고 위계적인 접근방법",
      "환경을 기반으로 하는 개인적이고 수평적인 방법"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③대상으로 기반하는 개인적이고 위계적인 접근방법】 산업복지에서 대상(개인)을 기반으로 할 때는 개인적이고 위계적인 접근방법을 취한다. 환경(구조)을 기반으로 할 때는 구조적이고 수평적인 접근방법을 취한다. 핵심 공식: 대상=개인적=위계적 / 환경=구조적=수평적."
  },
  {
    "id": "iw_ch3_q01",
    "chapter": 3,
    "question": "다음 중 작업장 위험이 사회적 위험으로 확산되는 것에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "부의 분배 논리가 위험의 분배 논리와 일치한다.",
      "시장을 통해 완전한 해결이 가능하다.",
      "위험은 구조와 환경에 의해 발생한다.",
      "위험은 계급적으로 축적된다."
    ],
    "answer": 1,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ②시장을 통해 완전한 해결이 가능하다】 작업장 위험은 시장 원리만으로 완전히 해결될 수 없다. 위험은 ①부의 분배 논리와 연동되고, ③구조·환경에 의해 발생하며, ④계급적으로 축적되는 사회적 성격을 지닌다. 울리히 베크는 '위험은 계급적 성격을 띤다'고 지적하였다."
  },
  {
    "id": "iw_ch3_q02",
    "chapter": 3,
    "question": "다음 중 작업장 위험이 사회적 위험으로 확산되는 것에 대한 설명으로 적절하지 않는 것은?",
    "options": [
      "부의 분배 논리가 위험의 분배 논리와 일치한다.",
      "시장의 원리에 의해 완전한 해결이 가능하다.",
      "위험은 구조와 환경에 의해 발생한다.",
      "이윤 축적을 위한 대량 생산 체계가 위험을 유발한다."
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②시장의 원리에 의해 완전한 해결이 가능하다】 작업장 위험은 시장 원리만으로 해결될 수 없으며 공적·사회적 개입이 필요하다. 위험은 구조·환경(③)에 의해 발생하고 이윤 축적을 위한 대량 생산 체계(④)가 근본 원인으로 작용한다."
  },
  {
    "id": "iw_ch3_q03",
    "chapter": 3,
    "question": "작업장의 위험이 발생하는 근본적인 원인에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "작업장의 안전장치와 비용의 투입",
      "기계에 의한 생산 시스템 도입",
      "이윤 축적을 위한 대량 생산 체계",
      "노동력에 대한 도구화"
    ],
    "answer": 0,
    "occurrence": ["워크북", "예상문제"],
    "frequencyCount": 2,
    "explanation": "【정답: ①작업장의 안전장치와 비용의 투입】 작업장 위험의 근본 원인은 ②기계 생산 시스템 도입, ③이윤 축적을 위한 대량 생산 체계, ④노동력의 도구화이다. '안전장치와 비용의 투입'은 오히려 위험을 예방하는 조치로, 위험 발생 원인이 아니다."
  },
  {
    "id": "iw_ch3_q04",
    "chapter": 3,
    "question": "산업 복지적 접근에서 국제법의 국내 적용의 예로서 다른 것은?",
    "options": [
      "국제인권규약",
      "이주노동자 권리협약",
      "ILO 협약",
      "인종차별금지법"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④인종차별금지법】 산업복지적 접근에서 국제법의 국내 적용 예는 ①국제인권규약, ②이주노동자 권리협약, ③ILO 협약이다. '인종차별금지법'은 국내 입법의 형태로 국제법의 직접 적용 사례로 보기 어렵다."
  },
  {
    "id": "iw_ch3_q05",
    "chapter": 3,
    "question": "사회서비스 개념 중 광의적 개념으로 볼 수 있는 것은?",
    "options": [
      "건강, 교육, 고용, 사회적 보호 등 공동체 구성원을 대상으로 하는 서비스",
      "소득보장을 통해 욕구를 해결하는 서비스",
      "대인 사회서비스",
      "기본적 인간 욕구 해결을 위한 보편적 서비스"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④기본적 인간 욕구 해결을 위한 보편적 서비스】 사회서비스 광의적 개념은 인간의 기본적 욕구 해결을 위한 소득보장·의료·교육·주거·문화·관광 등 모든 분야를 포괄한다. 협의적 개념은 건강·교육·고용·사회적 보호 등 공동체 구성원을 대상으로 하는 대인사회서비스에 한정된다."
  },
  {
    "id": "iw_ch3_q06",
    "chapter": 3,
    "question": "사회서비스 개념 중 협의적 개념으로 볼 수 있는 것은?",
    "options": [
      "건강, 교육, 고용, 사회적 보장 등 공동체 구성원 대상 대인사회서비스",
      "욕구 해결을 위한 소득보장",
      "욕구 해결을 위한 의료·교육서비스",
      "인간의 욕구를 해결하기 위한 보편적 기능"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①건강, 교육, 고용, 사회적 보장 등 공동체 구성원 대상 대인사회서비스】 사회서비스 협의적 개념은 건강·교육·고용·사회적 보호 등 공동체 구성원을 대상으로 하는 대인사회서비스이다. 광의적 개념은 소득보장·의료·교육·주거·문화·관광 등 인간 욕구 해결을 위한 모든 분야를 포함한다."
  },
  {
    "id": "iw_ch3_q07",
    "chapter": 3,
    "question": "칼 폴라니가 주장한 \"사회 속에 묻어 있는 시장\"의 의미로 가장 적절한 표현은?",
    "options": [
      "노동조합의 단체협상을 통한 이윤 배분",
      "경영 성과에 따른 이윤 배분",
      "사회적 참여에 따른 이윤 배분",
      "주주에 따른 이윤 배분"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①노동조합의 단체협상을 통한 이윤 배분】 칼 폴라니의 '사회 속에 묻어 있는 시장' 개념은 이윤 창출에 참여한 모든 주체(노동·자본·국가)가 이익의 분배 과정에 민주적으로 참여해야 함을 의미한다. 이는 노동조합의 단체협상을 통한 이윤 배분으로 대표된다."
  },
  {
    "id": "iw_ch3_q08",
    "chapter": 3,
    "question": "사회서비스 개념 중 광의적 개념이 아닌 것은?",
    "options": [
      "소득보장을 위한 서비스",
      "교육을 위한 서비스",
      "대인을 위한 서비스",
      "문화를 위한 서비스"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③대인을 위한 서비스】 사회서비스 광의적 개념은 ①소득보장, ②교육, ④문화 등 인간 욕구 해결을 위한 모든 분야를 포괄한다. '대인 사회서비스'는 협의적 개념에 해당하며, 건강·교육·고용·사회적 보호 등 특정 영역의 대인 서비스로 범위가 한정된다."
  },
  {
    "id": "iw_ch3_q09",
    "chapter": 3,
    "question": "산업복지를 \"노동-자본-국가\"라고 일컬어지는데 이러한 측면을 무엇이라고 부르는가?",
    "options": [
      "구조적 측면",
      "사회적 측면",
      "대상적 측면",
      "환경적 측면"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①구조적 측면】 산업복지에서 노동·자본·국가의 관계를 다루는 것은 구조적 측면이다. 구조체계적 관점은 거시적 접근으로 노동과 자본, 국가 간의 권력관계와 사회경제적 구조를 분석 대상으로 한다."
  },
  {
    "id": "iw_ch3_q10",
    "chapter": 3,
    "question": "작업장에서 생산되는 상품과 서비스는 공동체 구성원의 행복 달성을 위해 필요한 것으로, 작업장의 위험은 누구의 책임인가?",
    "options": [
      "고용주의 책임",
      "노동자의 책임",
      "고용주와 노동자의 공동 책임",
      "사회적 책임"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④사회적 책임】 작업장에서 생산되는 상품과 서비스는 공동체 전체의 행복 달성을 위한 것이므로, 작업장의 위험도 고용주나 노동자 개인의 책임이 아닌 사회 전체의 책임이다. 이는 산업복지의 구조체계적 관점에서 핵심 원칙이다."
  },
  {
    "id": "iw_ch3_q11",
    "chapter": 3,
    "question": "작업장 안전에 대한 위험의 사회적 확장 순서를 바르게 설명한 것은?",
    "options": [
      "1차-노동자 위험, 2차-가족의 위험, 3차-사회적 위험",
      "1차-사회적 위험, 2차-가족의 위험, 3차-노동자 위험",
      "1차-가족의 위험, 2차-노동자의 위험, 3차-사회적 위험",
      "1차-사회적 위험, 2차-노동자의 위험, 3차-가족의 위험"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①1차-노동자 위험, 2차-가족의 위험, 3차-사회적 위험】 작업장 위험은 1차적으로 노동자 개인에게 발생하고, 2차적으로 노동자 가족의 생계와 삶의 질에 영향을 미치며, 3차적으로 사회 전체의 위험으로 확산된다. 이 확장 과정이 산재보험 등 사회적 대응을 필요로 하는 근거이다."
  },
  {
    "id": "iw_ch3_q12",
    "chapter": 3,
    "question": "작업장에서 안전에 대한 시민권적 접근을 무엇이라고 하는가?",
    "options": [
      "정치권",
      "노동권",
      "참여권",
      "시민권"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③참여권】 작업장의 위험은 사회적 문제이기 때문에 시민권적 측면에서 접근할 때 '참여권'이라고 한다. 이는 노동자가 단순한 고용 계약의 당사자를 넘어, 작업장 안전에 관한 의사결정에 시민으로서 참여할 권리를 의미한다."
  },
  {
    "id": "iw_ch3_q13",
    "chapter": 3,
    "question": "프랑스 정부는 2018년 1월 남녀의 고용에서 임금·승진에 대한 차별 금지, 출산 여성의 휴직 및 여성의 임원 승진율을 점수화하여 기업이 일정 수준에 도달하지 못하면 매출액의 1%를 벌금으로 부과하는 법령은?",
    "options": [
      "젠더인덱스법",
      "필라델피아 선언",
      "아사 브릭스법",
      "고스타 에스핑앤더슨법"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①젠더인덱스법】 2018년 프랑스가 도입한 젠더인덱스법은 기업의 성별 임금격차·승진차별·출산 휴직 보장·여성 임원 비율 등을 점수화하여 일정 기준 미달 시 매출액의 1%를 벌금으로 부과하는 법이다. 작업장 내 성별 불평등을 제도적으로 해소하려는 구조체계적 접근의 대표 사례이다."
  },
  {
    "id": "iw_ch3_q14",
    "chapter": 3,
    "question": "구조체계적 관점에서 산업복지의 기조가 아닌 것은?",
    "options": [
      "작업장에서의 불평등 해소",
      "노동계층의 사회·경제적 지위 향상",
      "사회통합을 목표로 함",
      "기술의 발달"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④기술의 발달】 구조체계적 관점에서 산업복지의 목표 기조는 ①작업장에서의 불평등 해소, ②노동계층의 사회·경제적 지위 향상, ③사회통합이다. '기술의 발달'은 산업복지 기조와 무관한 항목이다. 기조(基調)란 행동·사상의 바탕에 깔린 주된 흐름과 방향을 의미한다."
  },
  {
    "id": "iw_ch3_q15",
    "chapter": 3,
    "question": "인간의 행동에 영향을 미치는 심리의 작동기제 중, 사회적 협의나 합의를 통해 사회통합에 기여하며 작업장이 기본적 영역이 되는 산업복지의 갈등 해결 방안을 무엇이라 하는가?",
    "options": [
      "갈등의 제도화",
      "대상체계적 관점",
      "구조체계적 관점",
      "공동체 중심"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①갈등의 제도화】 갈등의 제도화란 작업장에서 발생하는 다양한 갈등을 사회적 협의와 합의를 통해 제도적으로 해결함으로써 사회통합에 기여하는 방식이다. 노사 간 단체교섭, 노사정 협의체 등이 대표적인 예이며, 이는 산업복지의 기제(機制)로 작동한다."
  },
  {
    "id": "iw_ch4_q01",
    "chapter": 4,
    "question": "복지국가에서 노동권 보장을 위해 활용하는 정책이 아닌 것은?",
    "options": [
      "안정된 일자리로서 고용을 보장하는 정책",
      "가족의 생계를 부양할 수 있는 임금을 보장하는 정책",
      "정규직과 비정규직의 차별화된 노동시장을 강화하는 정책",
      "실업 상태에 놓이게 되면 국가가 사회안전망을 작동하는 정책"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③정규직과 비정규직의 차별화된 노동시장을 강화하는 정책】 복지국가의 노동권 보장 정책은 ①고용 보장, ②생계 임금 보장, ④사회안전망 작동이다. 정규직과 비정규직의 차별을 강화하는 정책은 오히려 노동권을 침해하는 것으로 복지국가 정책 방향과 반대된다."
  },
  {
    "id": "iw_ch4_q02",
    "chapter": 4,
    "question": "현대사회에서 산업복지에 대한 접근으로 설명이 가장 적절한 것은?",
    "options": [
      "작업장은 행복의 달성을 위한 기본적 공간이다.",
      "공동체의 행복과 작업장 안전은 관계가 없다.",
      "산업복지 측면에서 노동자와 시민의 관계성은 매우 약하다.",
      "산업복지 측면에서 공동체 행복보다 시장 이윤이 우선이다."
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①작업장은 행복의 달성을 위한 기본적 공간이다】 현대 산업복지에서 작업장은 단순한 노동 공간이 아니라 개인과 공동체의 행복 달성을 위한 기본적 공간이다. 공동체 행복과 작업장 안전은 밀접히 연결되어 있으며, 노동자는 곧 시민으로서의 권리를 갖는다."
  },
  {
    "id": "iw_ch4_q03",
    "chapter": 4,
    "question": "다음 중 작업장의 역할에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "공동체의 행복 달성을 위한 생산 현장이다.",
      "개인의 노동이 시장을 거쳐 공동체의 행복으로 이어지는 출발점이다.",
      "노동자와 자본가의 계약관계로만 국한시켜 바라보아야 한다.",
      "작업장은 사회의 한 부분이다."
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③노동자와 자본가의 계약관계로만 국한시켜 바라보아야 한다】 작업장은 ①공동체 행복 달성의 생산 현장이고, ②개인 노동이 공동체 행복으로 이어지는 출발점이며, ④사회의 한 부분이다. 단순히 노동자와 자본가 간 계약관계로만 보는 것은 대상체계적(잔여주의적) 협소한 시각으로 산업복지의 접근과 거리가 멀다."
  },
  {
    "id": "iw_ch4_q04",
    "chapter": 4,
    "question": "노동과 자본의 1차적 해결이 국가 참여의 2차적 해결로 확대되는 것은 무엇을 의미하는가?",
    "options": [
      "노동과 자본의 교섭이 실패하여 국가가 강제적으로 개입하는 것이다.",
      "노동권을 바탕으로 사회권이 보장되는 것을 의미한다.",
      "국가가 노동과 자본 모두를 통제하는 것을 의미한다.",
      "노동·자본·국가가 임의적으로 할 수 있으며 의무가 아니다."
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②노동권을 바탕으로 사회권이 보장되는 것을 의미한다】 노동과 자본의 1차적 해결(시장임금·단체교섭)이 국가 참여의 2차적 해결(사회임금·사회보험)로 확대되는 것은, 노동권이 토대가 되어 모든 시민의 사회권이 보장되는 복지국가의 원리를 의미한다."
  },
  {
    "id": "iw_ch4_q05",
    "chapter": 4,
    "question": "노동권의 보장과 사회권의 보장으로 나타나는 것에 대한 적절하지 않은 설명은?",
    "options": [
      "실업 상태의 시민은 그 대상에서 제외한다.",
      "기본적인 복리후생을 전체 시민에게 보장하는 것을 의미한다.",
      "모든 시민을 노동하는 시민으로 바라본다.",
      "공동체가 사회적 가치로서 이윤을 분배받는 것이다."
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①실업 상태의 시민은 그 대상에서 제외한다】 노동권과 사회권 보장은 실업 상태의 시민까지 포함한 모든 시민을 대상으로 한다. 복지국가는 모든 시민을 노동하는 시민으로 바라보고(③) 고용 여부와 관계없이 기본적 복리후생(②)과 이윤 분배(④)를 보장한다. 실업자를 제외하는 것은 탈상품화 원칙에 위배된다."
  },
  {
    "id": "iw_ch4_q06",
    "chapter": 4,
    "question": "노동권과 생존권의 의미에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "노동은 공동체에서 자신의 존재를 확인하는 인간의 조건이므로 권리이다.",
      "노동권이 법적으로 보장된다는 것은 사회권이 보장된다는 것과 일맥상통한다.",
      "복지국가는 사회권 보장을 위한 적극적 국가 시스템이다.",
      "복지국가는 노동권 보장에 대해서는 소극적이다."
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④복지국가는 노동권 보장에 대해서는 소극적이다】 복지국가는 사회권 보장(③)뿐만 아니라 노동권 보장에도 적극적이다. 노동권의 법적 보장은 사회권 보장과 일맥상통(②)하며, 노동은 인간이 공동체에서 존재를 확인하는 기본 조건(①)으로서 권리로 인정된다."
  },
  {
    "id": "iw_ch4_q07",
    "chapter": 4,
    "question": "산업복지의 목표 기조가 아닌 것은?",
    "options": [
      "작업장에서 불평등 해소",
      "노동계층의 사회경제적 지위 향상",
      "사회통합",
      "산업재해 감소"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④산업재해 감소】 산업복지의 목표 기조는 ①작업장에서의 불평등 해소, ②노동계층의 사회경제적 지위 향상, ③사회통합이다. '산업재해 감소'는 산업복지의 수단·과제에 해당할 수 있으나, 기조(행동·사상의 바탕에 깔린 주된 방향)로 제시된 공식 항목이 아니다."
  },
  {
    "id": "iw_ch4_q08",
    "chapter": 4,
    "question": "산업복지의 1차적 해결은 노사 시장임금의 균형으로 보고 2차적 해결은 노사정의 사회임금의 확대로 보는데, 1차적 해결방안이 아닌 것은?",
    "options": [
      "노동조합 결성",
      "단체교섭권의 행사",
      "모든 민주주의 국가의 기본적인 결사의 자유 및 언론출판의 자유와 동일하며 헌법으로 보장",
      "산업재해보험 의무화"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④산업재해보험 의무화】 산업복지의 1차적 해결은 노사 간 자율적 교섭을 통한 시장임금 균형으로, ①노동조합 결성, ②단체교섭권 행사, ③결사의 자유(헌법 보장)가 해당한다. '산업재해보험 의무화'는 국가가 개입하는 2차적 해결(사회임금·사회안전망)에 해당한다."
  },
  {
    "id": "iw_ch4_q09",
    "chapter": 4,
    "question": "고용기회 상실 위험에 무엇으로 대응하는가?",
    "options": [
      "전국민 고용보험제도의 도입",
      "단체교섭권",
      "단체 단결권",
      "단체행동권"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①전국민 고용보험제도의 도입】 고용기회 상실(실업) 위험에 대한 사회적 대응은 전국민 고용보험제도의 도입이다. 이와 함께 전국민 연금, 전국민 의료보험이 사회안전망의 핵심 축을 이룬다. 단체교섭권·단결권·행동권은 노동3권으로 노동조건 개선의 수단이지 고용위험 대응책이 아니다."
  },
  {
    "id": "iw_ch4_q10",
    "chapter": 4,
    "question": "노동3권의 약화 원인이 아닌 것은?",
    "options": [
      "산별노조와 산별교섭",
      "사회임금 정책의 압력",
      "노동시민 전체를 대표하는 노동조합 불가",
      "단체교섭"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④단체교섭】 노동3권 약화의 원인은 ①산별노조·산별교섭 구조의 한계, ②사회임금 정책의 압력, ③전체 노동시민을 대표하는 노동조합 결성 불가 등이다. '단체교섭'은 노동3권의 구성 요소로, 약화 원인이 아니라 오히려 노동권 보장의 수단이다."
  },
  {
    "id": "iw_ch4_q11",
    "chapter": 4,
    "question": "대리운전처럼 법제도를 거쳐야 노동자성이 인정되는 특수 노동자의 특징이 아닌 것은?",
    "options": [
      "노동의 원자화",
      "고용관계의 개별화",
      "노동의 조직화 방지",
      "단체행동권"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④단체행동권】 특수고용 노동자(대리운전, 택배 등)의 특징은 ①노동의 원자화(개별 분산), ②고용관계의 개별화, ③노동의 조직화 방지이다. 이들은 노동자성이 법적으로 인정되지 않기 때문에 ④단체행동권 등 노동3권을 사실상 행사하기 어렵다. 단체행동권은 특수 노동자의 특징이 아니라 오히려 이들에게 부재한 권리이다."
  },
  {
    "id": "iw_ch4_q12",
    "chapter": 4,
    "question": "노동조합의 단결권이 갖는 의미로서 옳지 않은 것은?",
    "options": [
      "정치적 기능",
      "경제적 기능",
      "공제적 기능",
      "조합적 기능"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④조합적 기능】 노동조합의 단결권이 갖는 기능은 ①정치적 기능(불평등 구조 수정 압력), ②경제적 기능(임금·노동조건 교섭), ③공제적 기능(노동 능력 상실 대비 연대 기금)으로 구성된다. '조합적 기능'은 노동조합 기능의 공식 분류에 해당하지 않는다."
  },
  {
    "id": "iw_ch4_q13",
    "chapter": 4,
    "question": "산업복지에서 \"사회적 의미를 갖는 것\"은 어떤 의미를 말하는 것인가?",
    "options": [
      "협동기제 의미를 갖는다.",
      "복지기제 의미를 갖는다.",
      "이윤기제 의미를 갖는다.",
      "경쟁기제 의미를 갖는다."
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④경쟁기제 의미를 갖는다】 산업복지에서 사회적 의미는 경쟁기제(競爭機制)를 갖는다. 시장에서 자본과 노동이 경쟁하는 구도 속에서 사회적 분배와 연대를 통해 그 경쟁의 부작용을 조정하는 것이 산업복지의 사회적 역할이다."
  },
  {
    "id": "iw_ch4_q14",
    "chapter": 4,
    "question": "노동 원자화가 미치는 영향으로 옳지 않은 것은?",
    "options": [
      "교섭력 약화",
      "고용불안전성 증가",
      "사회보험 등 사회안전망 사각지대 발생",
      "고용에 따른 복지지출 증가"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④고용에 따른 복지지출 증가】 노동 원자화(노동자가 개별 분산되는 현상)는 ①교섭력 약화, ②고용불안정성 증가, ③사회보험 사각지대 발생, 그리고 노동조건 악화 및 과로 위험을 초래한다. '고용에 따른 복지지출 증가'는 원자화의 영향이 아니라 오히려 고용 안정 시 나타날 수 있는 현상이다."
  },
  {
    "id": "iw_ch4_q15",
    "chapter": 4,
    "question": "노동을 통해야만 보장되는 삶의 질 혹은 임금을 바탕으로 나와 가족의 생존이 보장되어야 한다는 개념을 극복하여 복지국가의 수준을 결정짓는 중요한 지표로 이용되는 것은?",
    "options": [
      "국민 총 생산",
      "노동인력",
      "산재율",
      "탈상품화"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④탈상품화】 탈상품화는 에스핑 앤더슨이 제시한 개념으로, 노동(고용)을 통해서만 삶의 질이 보장되는 상품화 상태를 극복하여 고용 여부와 관계없이 국가가 생활을 보장하는 정도를 나타낸다. 복지국가의 발전 수준을 비교하는 핵심 지표로 활용된다."
  },
  {
    "id": "iw_ch4_q16",
    "chapter": 4,
    "question": "탈상품화의 조건은?",
    "options": [
      "노동권의 확립",
      "산업사회",
      "복지국가",
      "산재율 감소"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①노동권의 확립】 탈상품화의 조건은 노동권의 확립이다. 고용이 유지되지 않더라도 국가가 제공하는 사회안전망이 작동하여 생활을 유지할 수 있어야 하며, 이를 위해서는 먼저 노동권이 법적·제도적으로 확립되어야 한다."
  },
  {
    "id": "iw_ch5_q01",
    "chapter": 5,
    "question": "헌법 제32조 내용과 거리가 먼 것은?",
    "options": [
      "법률이 정하는 바에 의하여 최저임금제를 시행하여야 한다.",
      "근로조건의 기준은 존엄성을 보장하도록 법률로 정한다.",
      "연소자의 근로는 특별한 보호를 받는다.",
      "산업재해는 개인 과실이다."
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④산업재해는 개인 과실이다】 헌법 제32조는 ①최저임금제 시행, ②근로조건 기준의 존엄성 보장, ③연소자 근로 특별보호를 규정한다. 또한 모든 국민의 근로 의무, 여자 근로의 특별보호(고용·임금·근로조건 부당 차별 금지), 국가유공자·상이군경·전몰군경 유가족의 우선 고용 기회 부여도 포함한다. '산업재해는 개인 과실'이라는 내용은 헌법 어디에도 없으며, 산업복지적 관점과도 정반대이다."
  },
  {
    "id": "iw_ch5_q02",
    "chapter": 5,
    "question": "헌법 제34조 내용과 거리가 먼 것은?",
    "options": [
      "국가는 사회보장·사회복지의 증진에 노력할 의무를 진다.",
      "국가는 여자의 복지와 권익의 향상을 위하여 노력하여야 한다.",
      "신체장애자 및 질병·노령 기타의 사유로 생활능력이 없는 국민은 법률이 정하는 바에 의하여 국가의 보호를 받는다.",
      "작업장의 재해는 개인과 업체의 책임이다."
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④작업장의 재해는 개인과 업체의 책임이다】 헌법 제34조는 ①사회보장·사회복지 증진 의무, ②여자의 복지·권익 향상 노력, ③장애인·질병·노령 등 생활 무능력자에 대한 국가 보호를 규정한다. 또한 '국가는 재해를 예방하고 그 위험으로부터 국민을 보호하기 위하여 노력하여야 한다'고 명시하므로, 재해 책임을 개인과 업체에만 귀속시키는 것은 헌법 정신에 반한다."
  },
  {
    "id": "iw_ch5_q03",
    "chapter": 5,
    "question": "노동3권 중 단결권에 관한 내용이다. 틀린 것은?",
    "options": [
      "노동 능력이 상실될 때를 대비하여 연대적 차원에서 스스로 적립한 기금으로 지원되는 공제적 기능이다.",
      "작업장 간의 노동조직 연대와 시민사회와의 연대를 노동정치라고 개념한다.",
      "불평등한 사회구조에 대해 수정할 것을 요구하는 압력단체로서의 역할을 사회·문화적 기능이라고 한다.",
      "노사 간 협상 결렬에 따른 최후적 수단으로 사용되며 최소한의 사용이 이루어지도록 노력하는 것이 최선이다."
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④노사 간 협상 결렬에 따른 최후적 수단으로 사용되며 최소한의 사용이 이루어지도록 노력하는 것이 최선이다】 ④는 단결권이 아닌 단체행동권(파업권)에 대한 설명이다. 단결권의 기능은 ①공제적 기능(연대 기금 적립·지원), ②노동정치(노동조직·시민사회 연대), ③사회·문화적 기능(불평등 구조 수정 압력)으로 구성된다."
  },
  {
    "id": "iw_ch5_q04",
    "chapter": 5,
    "question": "산업복지 주체가 아닌 것은?",
    "options": [
      "토지",
      "국가",
      "자본",
      "노동"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①토지】 산업복지의 주체는 국가(②), 자본(③), 노동(④)이다. '토지'는 생산 수단의 하나일 뿐 산업복지의 행위 주체가 아니다. 국가·자본·노동 세 주체가 연대의 원칙에 따라 민주적 방식으로 공동선을 추구하는 것이 산업복지의 구조적 틀이다."
  },
  {
    "id": "iw_ch5_q05",
    "chapter": 5,
    "question": "산업복지 방향성에서 \"경제적 동물로 전락시킨다\"는 뜻은 무엇인가?",
    "options": [
      "노동 경제화",
      "노동 인간화",
      "노동 상품화",
      "노동 정치화"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③노동 상품화】 '인간을 경제적 동물로 전락시킨다'는 표현은 노동 상품화를 의미한다. 노동 상품화란 인간의 노동력을 단순한 시장 거래 대상(가격)으로만 취급하여, 노동자를 인격과 존엄을 가진 인간이 아닌 생산 도구로 바라보는 것이다. 산업복지는 이에 반대하여 노동 인간화(②)를 지향한다."
  },
  {
    "id": "iw_ch5_q06",
    "chapter": 5,
    "question": "신자유주의 이념에 의거하여 노동의 조직화를 약화하고 노동의 가치를 양극화함으로써 노동에 투입되는 비용의 절감을 꾀하고 자본의 이윤을 전환하여 축적하는 방식을 적극 활용하는 것을 무엇이라 하는가?",
    "options": [
      "노동유연화",
      "양극화",
      "이윤 극대화",
      "이익추구"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①노동유연화】 노동유연화란 신자유주의 이념에 기반하여 노동 조직화를 약화시키고, 비정규직·파견·하청 등을 확대하여 노동 비용을 절감하고 자본 이윤을 극대화하는 방식이다. 울리히 베크는 '위험은 계급적 성격을 띤다'고 지적하며 노동유연화가 하층 노동자에게 위험을 집중시킨다고 비판하였다."
  },
  {
    "id": "iw_ch5_q07",
    "chapter": 5,
    "question": "작업장 위험이 2차 노동시장의 저임금 노동자에게 집중되도록 하는 것을 무엇이라 하는가?",
    "options": [
      "인간화",
      "외주화",
      "융통성",
      "시급제"
    ],
    "answer": 1,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ②외주화】 외주화(아웃소싱)란 기업이 위험하고 열악한 작업을 하청·파견 등 2차 노동시장의 저임금 노동자에게 이전하는 방식이다. 이를 통해 작업장 위험이 원청 정규직이 아닌 비정규·저임금 노동자에게 집중되는 구조적 불평등이 발생한다."
  },
  {
    "id": "iw_ch6_q01",
    "chapter": 6,
    "question": "산업화와 열악한 노동환경에서 기인하며 노동력을 잃을 뿐만 아니라 개인과 가족의 행복 달성을 위한 경제생활이 위협을 받게 되는 것을 무엇에 대한 설명인가?",
    "options": [
      "금융위기",
      "산업체 부도",
      "산업재해",
      "손상"
    ],
    "answer": 2,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ③산업재해】 산업재해란 산업화와 열악한 노동환경에서 기인하여 노동력을 상실시킬 뿐 아니라, 노동자 개인과 가족의 경제생활을 위협하는 사고·질병·장애·사망 등을 의미한다. 산업재해는 개인의 문제가 아닌 사회적 위험으로 인식되어 산재보험이라는 공적 대응 체계를 낳게 된다."
  },
  {
    "id": "iw_ch6_q02",
    "chapter": 6,
    "question": "자본주의 초기에 산재에 적용되었던 원칙이 아닌 것은?",
    "options": [
      "계약 자유의 원칙",
      "과실책임주의",
      "위험인수의 원리",
      "개인주의"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④개인주의】 자본주의 초기 산재에 적용된 원칙은 ①계약 자유의 원칙(노사 간 자유 계약 우선), ②과실책임주의(잘못을 저지른 자가 책임), ③위험인수의 원리(노동자가 스스로 위험을 감수했다고 봄)이다. '개인주의'는 사상적 배경일 뿐, 공식 법 원칙으로 분류되지 않는다."
  },
  {
    "id": "iw_ch6_q03",
    "chapter": 6,
    "question": "산업 초기 산재보험의 도입의 역사적 맥락에 따른 것과 다른 것은?",
    "options": [
      "계약 자유의 원칙",
      "무과실책임의 원칙",
      "과실책임의 원칙",
      "위험인수 원리"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②무과실책임의 원칙】 산업혁명 초기 산재보험 도입의 역사적 맥락은 ①계약 자유의 원칙, ③과실책임의 원칙, ④위험인수 원리가 지배하던 시기였다. '무과실책임의 원칙'은 이 시기 이후 사용자 책임법 등을 통해 등장한 새로운 원칙으로, 초기 맥락이 아닌 이후 극복 과정에서 나온 개념이다."
  },
  {
    "id": "iw_ch6_q04",
    "chapter": 6,
    "question": "산업발달의 시기에 나타난 이론 및 현상이 아닌 것은?",
    "options": [
      "노동보호 입법의 등장",
      "직업위험이론 : 공동체가 유지되기 위해 사회적 위험으로 처리해야 됨",
      "노동관계이론 : 노동력보상설(공동체와 고용주가 함께 책임)",
      "산업재해는 개인의 부주의 책임"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④산업재해는 개인의 부주의 책임】 산업발달 시기에는 ①노동보호 입법의 등장, ②직업위험이론(산재를 사회적 위험으로 처리), ③노동력보상설(공동체·고용주의 공동 책임)이 나타났다. '산업재해는 개인의 부주의 책임'이라는 관점은 이 시기에 극복되어야 할 과거의 시각으로, 이 시기 새롭게 등장한 이론이 아니다."
  },
  {
    "id": "iw_ch6_q05",
    "chapter": 6,
    "question": "무과실 책임주의에 의거하여 작업장에서 발생하는 모든 산업재해를 고용주가 책임져야 한다는 법이 1880년대 제정된 이 법을 무엇이라 하는가?",
    "options": [
      "노동보호법",
      "산업재해보험법",
      "사용자 책임법",
      "직업위험관리법"
    ],
    "answer": 2,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ③사용자 책임법】 사용자 책임법은 1880년대 무과실 책임주의에 근거하여 작업장 산업재해에 대한 고용주의 법적 책임을 명시한 법이다. 노동자가 스스로 사용자의 과실을 입증하지 않아도 고용주가 책임지도록 하여, 기존 과실책임주의와 위험인수 원리를 극복하는 계기가 되었다."
  },
  {
    "id": "iw_ch6_q06",
    "chapter": 6,
    "question": "사회보험제도를 의미하며 복지국가의 시초로서 의미를 갖는 것은 무엇인가?",
    "options": [
      "노동관계이론 : 안전배려 의무설",
      "산재보험제도",
      "노동력보상설",
      "실업급여"
    ],
    "answer": 1,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ②산재보험제도】 산재보험제도는 사회보험제도의 출발점이자 복지국가의 시초로 평가된다. 사회보장의 가장 오래된 영역이며, 다른 사회보장 제도(의료보험·고용보험 등) 도입의 선도자적 역할을 하였다. 비스마르크의 독일이 최초로 도입(1884년)하여 복지국가 형성의 기틀을 마련하였다."
  },
  {
    "id": "iw_ch6_q07",
    "chapter": 6,
    "question": "복지국가의 기틀을 마련한 기본으로 산재보험을 우선적으로 도입해야 한다는 주장을 관철하였고, 사회보장의 가장 오래된 영역이자 다른 사회보장 제공의 선도자적 역할이라는 평가를 받는다. 이러한 도입에 대한 보편적 주장이 담긴 복지국가의 청사진으로 상징되는 것은 어디에 잘 나타나 있는가?",
    "options": [
      "노동보호법",
      "산업재해보험법",
      "직업위험관리법",
      "베버리지 보고서"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④베버리지 보고서】 1942년 영국의 윌리엄 베버리지가 작성한 베버리지 보고서는 '요람에서 무덤까지'라는 슬로건 아래 산재보험을 포함한 포괄적 사회보장 체계를 제시하여 현대 복지국가의 청사진으로 평가받는다. 사회보험의 보편적 도입 근거를 체계적으로 정리한 문서이다."
  },
  {
    "id": "iw_ch6_q08",
    "chapter": 6,
    "question": "노동자와 가족의 인간다운 생활 보장 및 노동자 재활 및 사회복귀를 위한 프로그램인 보험은 어떤 것인가?",
    "options": [
      "고용보험",
      "산재보험",
      "사회보험",
      "의료보험"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②산재보험】 산재보험은 업무상 사유에 따른 노동자의 부상·질병·신체장애·사망 등으로 인하여 노동자와 가족의 인간다운 생활을 보장하고, 노동자의 재활 및 사회복귀를 지원하기 위한 사회적 보험이다. 복지국가에서 가장 먼저 도입된 사회보험이다."
  },
  {
    "id": "iw_ch6_q09",
    "chapter": 6,
    "question": "산재보험의 급여 종류가 아닌 것은?",
    "options": [
      "상병보상연금",
      "간병급여",
      "요양급여",
      "상병급여"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④상병급여】 산재보험의 급여 종류는 ①요양급여, ②상병보상연금, ③간병급여, ④유족급여, ⑤장의비, ⑥직업재활급여이다. '상병급여'는 산재보험이 아닌 고용보험의 급여 항목에 해당한다."
  },
  {
    "id": "iw_ch6_q10",
    "chapter": 6,
    "question": "고용보험의 급여 종류가 아닌 것은?",
    "options": [
      "상병보상연금",
      "상병급여",
      "취업촉진수당",
      "구직급여"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①상병보상연금】 고용보험의 급여 종류는 ①구직급여, ②취업촉진수당, ③상병급여, ④연장급여이다. '상병보상연금'은 산재보험의 급여 항목으로, 고용보험 급여가 아니다. 고용보험은 독일 1927년, 영국 1911년, 한국 1995년에 도입되어 복지국가 시스템에서 가장 늦게 도입된 사회보험이다."
  },
  {
    "id": "iw_ch7_q01",
    "chapter": 7,
    "question": "산재보험 운영의 핵심이 아닌 것은?",
    "options": [
      "소득보장과 노동복귀",
      "법률적·제도적으로 초점을 맞추는 것이 적절하게 조화를 맺고 있는가를 보는 것이다.",
      "정부 차원에서 운영한다.",
      "병원에서 운영한다."
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④병원에서 운영한다】 산재보험 운영의 핵심은 ①소득보장과 노동복귀, ②법률적·제도적 조화, ③정부 차원의 운영이다. 산재보험은 국가(정부)가 사회보험 방식으로 운영하는 공적 제도이며, 병원은 의료서비스를 제공하는 기관일 뿐 산재보험의 운영 주체가 아니다."
  },
  {
    "id": "iw_ch7_q02",
    "chapter": 7,
    "question": "노동력을 상실한 노동자와 가족에 대한 지원이 이루어져야 하는데, 산재보험의 대상체계적 접근과 개인에 초점을 맞춰 접근하되 지속적인 사회보장제도의 지원이 개인과 가족에게 이루어진다는 것이 중요한 접근방법은 무엇인가?",
    "options": [
      "구조체계적 접근",
      "사회구조적 접근",
      "근로복지공단 접근",
      "지역사회로의 접근"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①구조체계적 접근】 산재보험에서 노동력 상실 노동자와 가족에 대한 지원은 개인에만 초점을 맞추는 대상체계적 접근을 넘어, 지속적인 사회보장제도 지원이 개인·가족 전체에 이루어지도록 하는 구조체계적 접근이 핵심이다. 이는 산재를 개인 문제가 아닌 사회구조적 문제로 바라보는 시각과 연결된다."
  },
  {
    "id": "iw_ch7_q03",
    "chapter": 7,
    "question": "노동자가 사용자의 책임 소재를 밝혀야 한다는 한계성이 있으나, 사용자의 관리 소홀과 의무 위반이라는 책임성을 부과한 법은?",
    "options": [
      "사용자 책임법",
      "노동법",
      "산업재해 보험법",
      "최저임금제"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①사용자 책임법】 사용자 책임법은 노동자가 사용자의 관리 소홀과 의무 위반을 직접 입증해야 한다는 한계를 가지면서도, 처음으로 고용주에게 법적 책임을 부과한 법이다. 이는 자본주의 초기의 과실책임주의·위험인수 원리에서 벗어나 산재보험 도입으로 가는 중간 단계에 해당하며, 참고로 안전배려의무설과도 연결된다."
  },
  {
    "id": "iw_ch7_q04",
    "chapter": 7,
    "question": "실업의 거시적 영향이 아닌 것은?",
    "options": [
      "인적 자원(생산과 소비) 손실",
      "실직자와 가족의 구매력 저하",
      "총수요의 감소",
      "노동자 재고용"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④노동자 재고용】 실업의 거시적 영향은 ①인적 자원 손실(생산·소비 감소), ②실직자와 가족의 구매력 저하, ③총수요 감소로 이어지는 경제 악순환이다. '노동자 재고용'은 실업의 영향이 아니라 실업 문제를 해결하기 위한 정책적 대응이다."
  },
  {
    "id": "iw_ch7_q05",
    "chapter": 7,
    "question": "고용보험의 역할이 아닌 것은?",
    "options": [
      "실업급여",
      "고용안정",
      "직업능력 개발",
      "임의적"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④임의적】 고용보험의 역할은 ①실업급여(구직급여·상병급여·연장급여), ②고용안정(기업의 고용 유지 지원), ③직업능력 개발(취업촉진수당 등)이다. 고용보험은 사회보험으로서 의무 가입이 원칙이며, '임의적'은 고용보험의 역할이 아니다. 한국은 1995년에 도입하여 복지국가 시스템에서 가장 늦게 도입된 사회보험이다."
  },
  {
    "id": "iw_ch8_q01",
    "chapter": 8,
    "question": "캐나다 도널드 럼볼 기자는 1979년에 쓴 \"민주주의는 공장 문 앞에서 멈추지 않는다\"라는 글에서 복지국가의 기본 시작은 작업장 내에서 이루어지는 민주주의를 통해서 탄탄하게 발전할 수 있다고 주장한다. 이 글은 작업장의 책임을 무슨 관점으로 보는 것인가?",
    "options": [
      "미시적 관점으로 개인의 책임",
      "거시적 관점으로 사업주와 사회의 책임",
      "통합주의로 모두의 책임",
      "보편주의로 일반 상식적 책임"
    ],
    "answer": 1,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ②거시적 관점으로 사업주와 사회의 책임】 도널드 럼볼의 '민주주의는 공장 문 앞에서 멈추지 않는다'는 작업장 내 민주주의가 복지국가 발전의 토대임을 주장한다. 이는 작업장 책임을 개인이나 사업주에만 국한하지 않고, 사회 전체의 구조적 책임으로 보는 거시적 관점이다. 작업장 민주주의가 확립될 때 사업주와 사회가 함께 책임지는 구조가 가능하다."
  },
  {
    "id": "iw_ch8_q02",
    "chapter": 8,
    "question": "기업과 사업주의 책임에 대한 개념은 미시적 측면과 거시적 측면 두 가지 관점이 있는데, 미시적 측면의 잔여주의적·대상체계적 관점에서 기업과 사업주의 책임을 바라보면 기업의 모든 활동은 어떤 측면이 강한가?",
    "options": [
      "이윤창출을 위한 사회적 투자",
      "복지사회를 위한 봉사",
      "사회민주주의를 향한 기업 정신",
      "평등사회 추구"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①이윤창출을 위한 사회적 투자】 미시적 측면의 잔여주의적·대상체계적 관점에서 기업은 기본적으로 이윤창출을 위한 사회적 투자 활동을 중심으로 움직인다. 복지나 사회적 책임은 이윤창출이라는 목적 달성의 수단 또는 부차적 활동으로 간주된다. 반면 거시적·구조체계적 관점에서는 기업이 공동체의 행복 달성과 사회적 가치 실현에 기여해야 한다고 본다."
  },
  {
    "id": "iw_ch9_q01",
    "chapter": 9,
    "question": "\"가장 늦게 채용되고 가장 먼저 해고된다\"라는 말은 여성 노동 차별에 관한 것으로, 여성 노동에 대한 사회의 지배 가치를 탈피하기 위해 필요한 시각은?",
    "options": [
      "젠더 관점",
      "미시적 관점",
      "거시적 관점",
      "잔여주의적 관점"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①젠더 관점】 여성 노동 차별을 극복하기 위해서는 성별(젠더)에 따른 불평등 구조를 인식하고 분석하는 젠더 관점이 필요하다. 젠더 관점은 노동시장에서 성별에 의한 차별을 사회구조적 문제로 바라보고, 제도적 변화를 통해 해결하려는 시각이다."
  },
  {
    "id": "iw_ch9_q02",
    "chapter": 9,
    "question": "직무에 적절한 능력이나 경력에 따른 노동시장 진입보다 성별에 따른 직종 선택이 더 큰 영향요인으로 작용하는 여성의 노동시장 진출의 특징이 아닌 것은?",
    "options": [
      "감정노동",
      "돌봄노동",
      "비정규직",
      "기회균등"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④기회균등】 여성 노동시장 진출의 특징은 ①감정노동(서비스직 집중), ②돌봄노동(가사·보육·간병 등), ③비정규직(고용 불안정)이다. '기회균등'은 여성 노동의 현실적 특징이 아니라 여성 노동 차별을 해소하기 위한 정책 목표이다."
  },
  {
    "id": "iw_ch9_q03",
    "chapter": 9,
    "question": "여성이 여전히 사회적으로 지위가 불안정한 상태이다. 여성노동의 특징으로 볼 수 없는 것은?",
    "options": [
      "감정노동",
      "돌봄노동",
      "비정규직",
      "인권 가치 노동"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④인권 가치 노동】 여성노동의 대표적 특징은 ①감정노동, ②돌봄노동, ③비정규직이다. '인권 가치 노동'은 여성노동의 현실적 특징이 아니라, 여성 노동이 마땅히 지향해야 할 가치 방향에 해당한다. 여성의 노동은 여전히 저평가·비정규직화·돌봄 영역 집중이라는 구조적 문제를 안고 있다."
  },
  {
    "id": "iw_ch9_q04",
    "chapter": 9,
    "question": "장애인들이 지닌 노동력에 대한 가치 저하와 비난은 장애인의 욕구나 능력을 무시하는 결과를 보여준다. 낙인화라는 부정적 효과를 갖고 사회통합에도 매우 큰 장벽으로 작동하는 차별은?",
    "options": [
      "의도적 노동차별",
      "결과적 노동차별",
      "진입 전 차별",
      "작업장 차별"
    ],
    "answer": 2,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ③진입 전 차별】 진입 전 차별은 장애인이 노동시장에 진입하기 전 단계에서 발생하는 차별로, 교육 기회 박탈과 노동시민으로서의 성장 기회 차단을 의미한다. 낙인화를 통해 장애인의 능력과 욕구를 무시하고 사회통합의 장벽으로 작동하는 가장 근본적인 차별 형태이다. 참고: 교육적 차별은 노동시민으로서의 성장 기회를 박탈하는 진입 전 차별의 핵심이다."
  },
  {
    "id": "iw_ch9_q05",
    "chapter": 9,
    "question": "제도적 측면으로 적극적 차별 정책이 필요하다. 작업장 및 직무의 다양성에 기반하여 노동 기회를 제공할 수 있는 작업장이 마련되어야 한다는 적극적 차별 정책은 무엇인가?",
    "options": [
      "교육권 보장",
      "사회적 보호고용",
      "장애인 차별 금지법",
      "산업재해보험"
    ],
    "answer": 1,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ②사회적 보호고용】 사회적 보호고용은 장애인의 노동 능력과 욕구를 존중하여 작업장 및 직무의 다양성을 기반으로 노동 기회를 적극적으로 제공하는 제도이다. 단순한 차별 금지를 넘어 실질적인 노동시장 참여를 지원하는 적극적 차별 시정 정책으로, 장애인의 사회통합과 자립을 목표로 한다."
  },
  {
    "id": "iw_ch10_q01",
    "chapter": 10,
    "question": "노동자의 채용 형태가 정규직과 비정규직으로 구분되며 고용과 해고가 쉬운 비정규직 고용형태와 새로운 노동시장 분화로 플랫폼 노동시장이 만들어지는데, 이런 노동시장의 형태를 무엇이라 하는가?",
    "options": [
      "유연화",
      "노동분화",
      "비정규직화",
      "양극화"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①유연화】 노동시장 유연화란 정규직·비정규직의 구분, 고용과 해고의 용이성, 플랫폼 노동 등 새로운 고용형태의 확산을 통해 노동시장이 탄력적으로 재편되는 현상이다. 신자유주의 이념에 기반하여 자본의 이윤 극대화를 위해 노동 비용 절감을 꾀하는 구조로, 노동자의 임금은 하청·특수고용·파견 노동의 이중 임금제도 하층부로 전락하는 문제가 발생한다."
  },
  {
    "id": "iw_ch10_q02",
    "chapter": 10,
    "question": "플랫폼 노동의 특징이 아닌 것은?",
    "options": [
      "고용관계의 비정규직화",
      "비용과 위험의 외부화",
      "노동의 탈공간화, 노동자의 탈노동자화",
      "고객만족과 서비스"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④고객만족과 서비스】 플랫폼 노동(오토바이 배달, 택배 등)의 특징은 ①고용관계의 비정규직화(노동자성 불인정), ②비용과 위험의 외부화(기업이 부담해야 할 위험을 노동자에게 전가), ③노동의 탈공간화·노동자의 탈노동자화(특정 사업장 없이 개인 단위로 분산)이다. '고객만족과 서비스'는 플랫폼 노동의 구조적 특징이 아니라 일반적인 서비스업의 가치이다."
  },
  {
    "id": "iw_ch10_q03",
    "chapter": 10,
    "question": "노동현장의 신자유주의 등장의 특징이 아닌 것은?",
    "options": [
      "노동의 유연성",
      "노동임금의 하락",
      "노동환경의 약화",
      "사회서비스 강화"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④사회서비스 강화】 신자유주의 노동현장의 특징은 ①노동의 유연성(비정규·파견·플랫폼 고용 확대), ②노동임금의 하락(비용 절감 압력), ③노동환경의 약화(안전·복지 기준 완화)이다. 신자유주의는 국가의 역할 축소와 시장 자율을 강조하므로 '사회서비스 강화'는 오히려 신자유주의와 반대되는 방향이다."
  },
  {
    "id": "iw_ch10_q04",
    "chapter": 10,
    "question": "신자유주의 이념에 의거하여 노동의 조직화를 약화하고 노동의 가치를 양극화함으로써 노동에 투입되는 비용의 절감을 꾀하고 자본의 이윤을 전환하여 축적하는 방식을 적극 활용하는 것을 무엇이라 하는가?",
    "options": [
      "노동유연화",
      "양극화",
      "이윤 극대화",
      "이익추구"
    ],
    "answer": 0,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①노동유연화】 노동유연화는 신자유주의 이념에 기반하여 노동 조직화를 약화시키고 비정규직·파견·하청 등 유연한 고용형태를 확대함으로써 노동 비용을 절감하고 자본 이윤을 극대화하는 전략이다. 울리히 베크는 이로 인해 위험이 계급적 성격을 띠며 2차 노동시장 저임금 노동자에게 집중된다고 비판하였다."
  },
  {
    "id": "iw_ch10_q05",
    "chapter": 10,
    "question": "노동의 원자화가 미치는 영향으로 옳지 않은 것은?",
    "options": [
      "교섭력 약화",
      "고용불안전성 증가",
      "사회보험 등 사회안전망 사각지대 발생",
      "고용에 따른 복지지출 증가"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④고용에 따른 복지지출 증가】 노동 원자화(노동자가 개별·분산되는 현상)의 영향은 ①교섭력 약화(노동조합 결성 어려움), ②고용불안전성 증가(비정규·특수고용 확대), ③사회보험 사각지대 발생(노동자성 미인정으로 사회보험 적용 제외)이다. '고용에 따른 복지지출 증가'는 원자화의 결과가 아니라 안정적 고용이 유지될 때 나타나는 현상이다."
  },
  {
    "id": "iw_ch10_q06",
    "chapter": 10,
    "question": "실업급여, 고용안정, 직업능력개발로 구분되어 제공되는 서비스로 독일 1927년, 영국 1911년, 한국 1995년에 도입되었으며 복지국가 시스템에서 가장 늦게 도입되는 것은?",
    "options": [
      "실업급여",
      "의료보험",
      "산업재해보험",
      "고용보험"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④고용보험】 고용보험은 실업급여·고용안정·직업능력개발을 핵심 기능으로 하며, 독일(1927년)·영국(1911년)·한국(1995년)에 도입되었다. 사회보험 중 가장 늦게 도입된 것으로, 산재보험(최초 도입)→의료보험→연금→고용보험 순으로 복지국가 사회보험 체계가 완성된다."
  },
  {
    "id": "hr_ch11_q1",
    "chapter": 11,
    "question": "장애인들이 지닌 노동력에 대한 가치 저하와 비난은 장애인의 욕구나 능력을 무시하는 결과를 보여준다. 낙인화라는 부정적 효과를 갖고 사회통합에도 매우 큰 장벽으로 작동하는 차별은?",
    "options": [
      "의도적 노동차별",
      "결과적 노동차별",
      "진입 전 차별",
      "작업장 차별"
    ],
    "answer": 2,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ③ 진입 전 차별】 진입 전 차별(사회적 차별)은 장애인들이 지닌 노동력에 대한 가치 저하와 비난이 낙인화라는 부정적 효과를 낳고, 고용주에게는 장애인 고용을 꺼리게 하며, 장애인에게는 무력감을 준다. 교육적 차별은 노동시민으로서의 성장 기회를 박탈한다."
  },
  {
    "id": "hr_ch11_q2",
    "chapter": 11,
    "question": "제도적 측면으로 적극적 차별 정책이 필요하다. 작업장 및 직무의 다양성에 기반하여 노동 기회를 제공할 수 있는 작업장이 마련되어야 한다는 적극적 차별 정책은 무엇인가?",
    "options": [
      "교육권 보장",
      "사회적 보호고용",
      "장애인 차별 금지법",
      "산업재해보험"
    ],
    "answer": 1,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ② 사회적 보호고용】 제도적 측면의 적극적 차별 정책으로서 사회적 보호고용은 작업장과 직무를 장애인에게 맞도록 다양화시켜서 장애인 고용을 높이는 정책이다. 장애인에 대한 고용정책을 더 세분화·다각화·다차원화·복합화해야 한다."
  },
  {
    "id": "hr_ch11_q3",
    "chapter": 11,
    "question": "장애인 노동에 대한 차별의 배경 관점 중 노동을 인간 자체로 보는 것이 아니라 인적자본의 개념으로 바라보며, 장애를 흠집난 기계로 보아 생산력이 낮을 것이라는 편견을 갖는 관점은?",
    "options": [
      "이중노동시장 관점",
      "인적자본 관점",
      "구조체계적 관점",
      "대상체계적 관점"
    ],
    "answer": 1,
    "occurrence": ["스터디"],
    "frequencyCount": 1,
    "explanation": "【정답: ② 인적자본 관점】 인적자본 관점은 노동을 인간 자체가 아닌 자본(인적자본)의 개념으로 바라본다. 더 나아가 노동을 이윤 축적의 도구인 기계(물적자본)로 보기도 하며, 장애는 흠집난 기계로 보여 저생산력이라는 편견으로 이어져 인간소외를 야기한다."
  },
  {
    "id": "hr_ch11_q4",
    "chapter": 11,
    "question": "다음 중 이중노동시장 관점에 대한 설명으로 옳은 것은?",
    "options": [
      "1차 노동시장에는 주로 여성, 이주노동자, 장애인, 빈곤계층이 고용된다.",
      "2차 노동시장에는 주로 엘리트 집단, 관리직, 숙련된 기술자와 전문직이 고용된다.",
      "노동시장을 1차 노동시장(핵심시장)과 2차 노동시장(주변시장)으로 나눠서 차별적으로 바라본다.",
      "이중노동시장 관점은 장애인의 노동 차별과 관련이 없다."
    ],
    "answer": 2,
    "occurrence": ["스터디"],
    "frequencyCount": 1,
    "explanation": "【정답: ③】 이중노동시장 관점은 노동시장을 1차 노동시장(핵심시장)과 2차 노동시장(주변시장)으로 나눠서 차별적으로 바라본다. 1차 노동시장에는 엘리트·관리직·전문직이, 2차 노동시장에는 여성·이주노동자·장애인·빈곤계층이 주로 고용되며, 결과적으로 빈곤의 양극화와 사회적 취약계층 고착화를 낳는다."
  },
  {
    "id": "hr_ch11_q5",
    "chapter": 11,
    "question": "다음 중 작업장에서의 차별 유형에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "의도적 노동차별(1차적 차별): 고용주가 장애를 이유로 위법임을 알고도 의도적으로 채용하지 않는다.",
      "결과적 노동차별(2차적 차별): 장애인을 채용했더라도 능력에 따라 직무를 배치하지 않고 업무에서 배제시킨다.",
      "작업장 차별: 물리적·심리적으로 접근하기 힘든 작업공간 환경으로 인한 차별이다.",
      "진입 전 차별: 장애인이 이미 입사한 이후 발생하는 직무 배치 차별이다."
    ],
    "answer": 3,
    "occurrence": ["스터디"],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 진입 전 차별은 입사 이후 차별이 아니다】 진입 전 차별(사회적 차별)은 장애인들의 노동력에 대한 가치 저하와 낙인화로 인해 노동시장에 진입하기 전 단계에서 발생하는 차별이다. 입사 이후 직무 배치에서의 차별은 결과적 노동차별(2차적 차별)에 해당한다."
  },
  {
    "id": "hr_ch11_q6",
    "chapter": 11,
    "question": "장애인의 노동차별에 대한 사회적·정책적 대응 중 연대적 측면의 설명으로 적절하지 않은 것은?",
    "options": [
      "장애인의 교육권 보장을 위해 사회가 연대해야 한다.",
      "제도권학교와 직업훈련기관을 확충하고 노동시장 진입을 위한 교육프로그램을 다양화해야 한다.",
      "노동조합 운동을 통해 법적·제도적·정책적으로 장애인을 지지해야 한다.",
      "장애인의 노동은 공동체 행복 달성에 기여하지 못하므로 별도의 지원이 필요하다."
    ],
    "answer": 3,
    "occurrence": ["스터디"],
    "frequencyCount": 1,
    "explanation": "【정답: ④】 장애인의 노동 가치는 '인간의 조건 = 공동체의 동등한 구성원 = 공동체의 행복달성에 기여 = 사회통합'으로 이어진다. 장애인의 노동도 공동체 행복달성에 기여하며, 목표는 별도 지원이 아닌 비장애인 노동자와 평등한 노동권 및 인권 보장이다."
  },
  {
    "id": "hr_ch11_q7",
    "chapter": 11,
    "question": "2016년 기준 장애인의 경제활동 참가율로 옳은 것은?",
    "options": [
      "비장애인 63%, 장애인 38%",
      "비장애인 70%, 장애인 45%",
      "비장애인 55%, 장애인 30%",
      "비장애인 80%, 장애인 50%"
    ],
    "answer": 0,
    "occurrence": ["스터디"],
    "frequencyCount": 1,
    "explanation": "【정답: ① 비장애인 63%, 장애인 38%】 2016년 현재 경제활동 참가율은 비장애인 63%, 장애인 38%로, 장애인의 경제활동 참가율이 비장애인에 비해 현저히 낮다. 이는 장애인이 노동시장에서 가장 취약한 계층임을 보여주는 수치이다."
  },
  {
    "id": "hr_ch11_q8",
    "chapter": 11,
    "question": "장애인 노동에 대한 사회적 인식에 관한 설명으로 옳은 것은?",
    "options": [
      "대부분의 직장인은 장애인도 충분히 취업할 수 있다고 생각한다.",
      "사회적 인식이 장애인의 노동참여에 가장 큰 장애요인으로 작용한다.",
      "장애인의 업무수행 능력은 비장애인에 비해 항상 낮다는 것이 연구로 증명되어 있다.",
      "장애인 고용 문제는 개인의 노력으로 해결 가능하다."
    ],
    "answer": 1,
    "occurrence": ["스터디"],
    "frequencyCount": 1,
    "explanation": "【정답: ② 사회적 인식이 장애인의 노동참여에 가장 큰 장애요인으로 작용한다.】 직장인의 82%가 장애인은 취업하기 힘들 것이라는 편견을 가지고 있다. 반면 외국 고용주의 10%는 장애인이 비장애인보다 업무수행능력이 높다고 평가하며, 70%는 비슷하다고 답했다. 장애인의 능력 자체가 아닌 사회적 인식이 핵심 장벽이다."
  },
  {
    "id": "hr_ch12_q1",
    "chapter": 12,
    "question": "노동 원자화가 미치는 영향으로 옳지 않는 것은?",
    "options": [
      "교섭력 약화",
      "고용불안전성 증가",
      "사회보험등 사회안전망 사각지대 발생",
      "고용에 따른 복지지출 증가"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 고용에 따른 복지지출 증가】 노동의 원자화가 미치는 영향은 ① 교섭력 약화, ② 고용불안전성 증가, ③ 사회보험등 사회안전망 사각지대 발생, ④ 노동조건 악화 및 과로 위험이다. '고용에 따른 복지지출 증가'는 노동 원자화의 영향이 아니며, 오히려 노동 원자화는 사회보험 배제와 복지 사각지대를 심화시킨다."
  },
  {
    "id": "hr_ch12_q2",
    "chapter": 12,
    "question": "신자유주의 이념에 의거하여 노동의 조직화를 약화하고 노동의 가치를 양극화함으로써 노동에 투입되는 비용의 절감을 꾀하고 자본의 이윤을 전환하여 축적하는 방식을 적극 활용하는 것을 무엇이라 하는가?",
    "options": [
      "노동유연화",
      "양극화",
      "이윤 극대화",
      "이익추구"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  이윤 극대화】 신자유주의 이념에 기반하여 노동 조직화를 약화하고, 노동 가치를 양극화하여 노동 비용을 절감한 뒤 자본 이윤으로 전환·축적하는 방식은 '이윤 극대화'를 추구하는 전략이다. 울리히 베크는 '위험은 계급적 성격을 띤다'고 하였으며, 이는 노동시장 분화와 양극화로 연결된다."
  },
  {
    "id": "hr_ch12_q3",
    "chapter": 12,
    "question": "작업장 위험이 2차 노동시장의 저임금 노동자에게 집중되도록 하는 것을 무엇이라 하는가?",
    "options": [
      "인간화",
      "외주화",
      "융통성",
      "시급제"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  외주화】 '외주화'는 작업장의 위험하고 열악한 업무를 외부 2차 노동시장의 저임금 노동자에게 이전시키는 방식이다. 이를 통해 비용 절감과 위험 회피를 동시에 도모하며, 결과적으로 위험이 저임금·비정규직 노동자에게 집중되는 구조를 만든다."
  },
  {
    "id": "hr_ch12_q4",
    "chapter": 12,
    "question": "노동자의 채용 형태가 정규직과 비정규직으로 구분되며 고용과 해고가 쉬운 비정규직 공용형태와 새로운 노동시장 분화로 플랫폼 노동시장이 만들어지는데 이런 노동시장의 형태를 무엇이라 하는가?",
    "options": [
      "유연화",
      "노동분화",
      "비정규직화",
      "양극화"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  노동분화】 정규직과 비정규직으로 채용 형태가 구분되고, 플랫폼 노동시장이 새롭게 형성되는 현상은 '노동분화'이다. 노동분화는 신자유주의와 IMF 이후 내부 노동시장(정규직)과 외부 노동시장(비정규직·플랫폼 노동)으로 노동시장이 분리되는 현상을 말한다."
  },
  {
    "id": "hr_ch12_q5",
    "chapter": 12,
    "question": "플랫폼 노동의 특징이 아닌 것은?",
    "options": [
      "고용관계의 비정규직화",
      "비용과 위험의 외부화",
      "노동의 탈 공간화, 노동자의 탈노동자화",
      "고객만족과 서비스"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 고객만족과 서비스】 플랫폼 노동의 특징은 ① 고용관계의 비정규직화, ② 비용과 위험의 외부화, ③ 노동의 탈공간화·노동자의 탈노동자화이다. '고객만족과 서비스'는 플랫폼 노동의 구조적 특징이 아니다. 플랫폼 노동의 대표 사례로는 오토바이배달, 택배 등이 있다."
  },
  {
    "id": "hr_ch12_q6",
    "chapter": 12,
    "question": "노동현장의 신자유주의 등장의 특징이 아닌것은?",
    "options": [
      "노동의 유연성",
      "노동임금의하락",
      "노동환경의 악화",
      "사회서비스 강화"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 사회서비스 강화】 신자유주의 노동현장의 특징은 ① 노동의 유연성, ② 노동임금의 하락, ③ 노동환경의 악화이다. '사회서비스 강화'는 신자유주의와 반대되는 방향으로, 신자유주의는 오히려 복지 축소와 사회서비스 시장화를 추구한다."
  },
  {
    "id": "hr_ch12_q7",
    "chapter": 12,
    "question": "대리운전처럼 법제도를 거쳐야 노동자성이 인정되는데 이러한 특수 노동자의 특징이 아닌 것은?",
    "options": [
      "노동의 원자화",
      "고용관계의 개별화",
      "노동의 조직화 방지",
      "단체행동권"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 단체행동권】 플랫폼·특수고용 노동자의 특징은 ① 노동의 원자화, ② 고용관계의 개별화, ③ 노동의 조직화 방지이다. '단체행동권'은 이들 특수 노동자에게는 법적으로 보장되지 않거나 매우 제한된 권리로, 특징이 아니라 오히려 박탈되는 권리에 해당한다."
  },
  {
    "id": "hr_ch12_q8",
    "chapter": 12,
    "question": "노동3권중 단결권에 관한 내용이다 틀린것은?",
    "options": [
      "노동 능력이 상실될 때를 대비하여 연대적 차원에서 스스로 적립한 기금으로 지원되는 공제적 기능이다.",
      "작업장 간의 노동조직 연대와 시민사회와의 연대를 노동정치라고 개념한다.",
      "불평등한 사회구조에 대해 수정할 것을 요구하는 압력단체로서의 역할을 사회, 문화적 기능이라고 한다.",
      "노사 간 협상 결렬에 따른 최후적 수단으로 사용되며 최소한의 사용이 이루어지도록 노력하는 것이 최선이다."
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 노사 간 협상 결렬에 따른 최후적 수단으로 사용되며 최소한의 사용이 이루어지도록 노력하는 것이 최선이다.】 이는 단결권이 아니라 단체행동권(쟁의권)에 관한 설명이다. 단결권은 노동자가 노동조합을 결성하고 가입할 수 있는 권리로, ① 공제적 기능, ② 연대(노동정치), ③ 사회·문화적 기능을 포함한다."
  },
  {
    "id": "hr_ch12_q9",
    "chapter": 12,
    "question": "노동3권의 약화 원인이 아닌 것은?",
    "options": [
      "산별노조와 산별교섭",
      "사회임금 정책의 압력",
      "노동시민 전체를 대표하는 노동조합 불가",
      "단체교섭"
    ],
    "answer": 3,
    "occurrence": ["예상문제"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 단체교섭】 노동3권의 약화 원인은 ① 산별노조·산별교섭의 부재, ② 사회임금 정책의 압력, ③ 노동시민 전체를 대표하는 노동조합의 불가능성 등이다. '단체교섭'은 노동3권(단결권·단체교섭권·단체행동권) 중 하나로 약화 원인이 아니라 노동권의 핵심 내용이다."
  },
  {
    "id": "hr_ch12_q10",
    "chapter": 12,
    "question": "산업복지를 \"노동 자본 국가라고 일컬어지는데\" 이러한 측면을 무엇이라고 부르는가?",
    "options": [
      "구조적 측면",
      "사회적 측면",
      "대상적 측면",
      "환경적측면"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  구조적 측면】 산업복지를 '노동·자본·국가'라는 주체들의 관계로 보는 시각은 산업복지의 '구조적 측면(거시적 측면)'에 해당한다. 이는 노동시장의 분화, 비정규직, 플랫폼 노동 문제를 구조적 관점에서 접근하는 것과 연결된다."
  },
  {
    "id": "iw_ch13_q1",
    "chapter": 13,
    "question": "산업복지적 접근에서 국제법의 국내 적용의 예로서 다른 것은?",
    "options": [
      "국제인권규약",
      "이주노동자 권리협약",
      "ILO 협약",
      "인종차별금지법"
    ],
    "answer": 3,
    "occurrence": ["요정정리문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④ 인종차별금지법】 13강 '산업복지적 접근 — 국제법의 국내적용'에서 이주노동자 보호를 위한 국제법의 국내 적용 사례로 ① 국제인권규약, ② 이주노동자권리협약, ③ ILO협약이 제시된다. 인종차별금지법은 국제법의 국내 적용 예시에 해당하지 않으며, 포괄적 차별금지법 제정 필요성과 연관된 맥락에서 언급되는 개념이다."
  },
  {
    "id": "iw_ch14_q1",
    "chapter": 14,
    "question": "사회서비스 개념 중 광의적 개념으로 볼 수 있는 것은?",
    "options": [
      "건강, 교육, 고용, 사회적 보호, 공동체 구성",
      "대인 사회 서비스",
      "건강, 교육, 고용, 사회적 보호 등 공동체 구성원 대상",
      "기본적 인간 욕구 해결을 위한 소득보장, 의료, 교육, 주거, 문화, 관광 등 모든 분야"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 기본적 인간 욕구 해결】 사회서비스의 광의적 개념은 인간의 전 생애주기 동안 나타나는 욕구를 충족하기 위해 소득보장, 의료, 교육, 주거, 문화, 관광 등 모든 영역에서 제공하는 유형·무형의 서비스를 의미한다. 협의적 개념은 건강, 교육, 고용, 사회적 보호 등 공동체 구성원을 대상으로 한 대인사회서비스(personal social service)에 해당한다."
  },
  {
    "id": "iw_ch14_q2",
    "chapter": 14,
    "question": "사회서비스 개념 중 협의적 개념으로 볼 수 있는 것은?",
    "options": [
      "건강, 교육, 고용, 사회적 보호 등 공동체 구성원 대상 대인사회서비스",
      "욕구 해결을 위한 소득보장",
      "욕구 해결을 위한 의료, 교육 서비스",
      "인간의 욕구를 해결하기 위한 보편적 기능"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  건강, 교육, 고용, 사회적 보호 등 공동체 구성원 대상 대인사회서비스】 사회서비스의 협의적 개념은 건강, 교육, 고용, 사회적 보호 등 공동체 구성원을 대상으로 한 대인사회서비스(personal social service)이며, 사회적 돌봄(social care)·사회적 보호(social protection)·휴먼서비스(human service)로도 개념화된다. 광의적 개념은 소득보장, 의료, 교육, 주거, 문화, 관광 등 모든 분야를 포괄한다."
  },
  {
    "id": "iw_ch14_q3",
    "chapter": 14,
    "question": "사회서비스 개념 중 광의적 개념이 아닌 것은?",
    "options": [
      "소득보장을 위한 서비스",
      "교육을 위한 서비스",
      "대인을 위한 서비스",
      "문화를 위한 서비스"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  대인을 위한 서비스】 사회서비스의 광의적 개념은 소득보장, 의료, 교육, 주거, 문화, 관광 등 인간의 욕구를 해결하기 위한 모든 분야를 포괄한다. '대인서비스(대인을 위한 서비스)'는 광의적 개념이 아닌 협의적 개념에 해당한다. 협의적 개념이 바로 건강, 교육, 고용, 사회적 보호 등 공동체 구성원을 대상으로 한 대인사회서비스이다."
  },
  {
    "id": "iw_ch14_q4",
    "chapter": 14,
    "question": "노동현장에서 신자유주의 등장의 특징이 아닌 것은?",
    "options": [
      "노동의 유연성",
      "노동임금의 하락",
      "노동환경의 약화",
      "사회서비스 강화"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 사회서비스 강화】 신자유주의의 등장은 노동유연성 증가, 노동임금 하락, 노동환경의 약화를 초래하여 노동가치의 이중화(양극화)를 심화시켰다. 또한 복지국가의 기능을 축소시키고 공공서비스를 줄이는 방향으로 작용하였다. 따라서 '사회서비스 강화'는 신자유주의의 특징이 아니라 오히려 신자유주의가 약화시키는 영역이다."
  },
  {
    "id": "iw_ch15_q1",
    "chapter": 15,
    "question": "노동의 탈상품화에 대한 설명 중 적절하지 않은 무엇인가?",
    "options": [
      "노동에 대한 탈인격화가 보장되어야 경쟁에 따른 적절한 보상이 가능한 것을 의미한다.",
      "노동의 탈상품화는 인간의 노동을 도구화시키는 것에 반대하는 것을 의미한다.",
      "노동에 대한 상품화 전략을 강화시키려 하는 것에 반대하는 것을 의미한다.",
      "노동이 가격으로만 거래되는 것에 대해 반대하는 것을 의미한다."
    ],
    "answer": 0,
    "occurrence": ["연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①】 노동의 탈상품화는 노동이 시장 가격으로만 거래되는 것에 반대하며, 노동의 인간적 가치를 보호하는 것을 의미한다. '탈인격화가 보장되어야 경쟁에 따른 보상이 가능하다'는 설명은 오히려 시장 논리(상품화)에 해당하므로 적절하지 않다."
  },
  {
    "id": "iw_ch15_q2",
    "chapter": 15,
    "question": "복지국가에서 노동권 보장을 위해 활용하는 정책이 아닌 것은 다음 중 무엇인가?",
    "options": [
      "안정된 일자리로서 고용을 보장하는 정책",
      "가족의 생계를 부양할 수 있는 임금을 보장하는 정책",
      "정규직과 비정규직의 차별화된 노동시장을 강화하는 정책",
      "실업 상태에 놓이게 되면 국가가 사회안전망을 작동하는 정책"
    ],
    "answer": 2,
    "occurrence": ["연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ③】 복지국가의 노동권 보장 정책은 ①고용 보장, ②생계 임금 보장, ④사회안전망 작동 등이다. 정규직과 비정규직의 차별화된 노동시장을 강화하는 것은 노동시장의 불평등을 심화시키는 것으로 노동권 보장 정책이 아니다."
  },
  {
    "id": "iw_ch15_q3",
    "chapter": 15,
    "question": "현대사회에서 산업복지에 대한 접근으로 설명이 가장 적절한 것은?",
    "options": [
      "작업장은 행복 달성을 위한 기본적 공간이다.",
      "공동체의 행복과 작업장 안전은 관계가 없다.",
      "산업복지 측면에서 노동자와 시민의 관계성은 매우 약하다.",
      "산업복지 측면에서 공동체 행복보다 시장 이윤이 우선이다."
    ],
    "answer": 0,
    "occurrence": ["연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①】 산업복지에서 작업장은 공동체의 행복 달성을 위한 상품과 서비스의 생산 현장이자 기본적 공간으로 본다. 노동자는 시민이기도 하므로 작업장의 안전과 공동체 행복은 긴밀하게 연결된다."
  },
  {
    "id": "iw_ch15_q4",
    "chapter": 15,
    "question": "다음 중 작업장의 역할에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "공동체의 행복 달성을 위한 생산 현장이다.",
      "개인의 노동이 시장을 거쳐 공동체의 행복으로 이어지는 출발점이다.",
      "노동자와 자본가의 계약관계로만 국한시켜 바라보아야 한다.",
      "작업장은 사회의 한 부분이다."
    ],
    "answer": 2,
    "occurrence": ["연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ③】 작업장은 단순히 노동자와 자본가의 계약 관계에만 국한되는 것이 아니라, 사회의 한 부분으로서 공동체의 행복 달성을 위한 생산 현장이다. 노동자와 자본가의 계약관계로만 바라보는 것은 산업복지의 관점에서 적절하지 않다."
  },
  {
    "id": "iw_ch15_q5",
    "chapter": 15,
    "question": "노동과 자본의 1차적 해결이 국가 참여의 2차적 해결로 확대되는 것은 무엇을 의미하는가?",
    "options": [
      "노동과 자본의 교섭이 실패하여 국가가 강제적으로 개입하는 것이다.",
      "노동권을 바탕으로 사회권이 보장되는 것을 의미한다.",
      "국가가 노동과 자본 모두를 통제하는 것을 의미한다.",
      "노동-자본-국가가 임의적으로 할 수 있으며 의무가 아니다."
    ],
    "answer": 1,
    "occurrence": ["연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ②】 산업복지의 기조에서 노동과 자본의 1차적 해결(작업장 영역의 시장임금 균형)이 사회 영역의 국가 참여 2차적 해결(사회임금 확대)로 확대되는 것은 노동권을 바탕으로 사회권이 보장됨을 의미한다."
  },
  {
    "id": "iw_ch15_q6",
    "chapter": 15,
    "question": "노동권의 보장과 사회권의 보장으로 나타나는 것에 대한 적절하지 않은 설명은?",
    "options": [
      "실업상태의 시민은 그 대상에서 제외한다.",
      "기본적인 복리후생을 전체 시민에게 보장하는 것을 의미한다.",
      "모든 시민을 노동하는 시민으로 바라본다.",
      "공동체가 사회적 가치로서 이윤을 분배받는 것이다."
    ],
    "answer": 0,
    "occurrence": ["연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①】 노동권과 사회권의 보장은 실업 상태에 있는 시민도 포함하여 모든 시민을 대상으로 기본적인 복리후생을 보장하는 것이다. 실업상태의 시민을 대상에서 제외하는 것은 적절하지 않다."
  },
  {
    "id": "iw_ch15_q7",
    "chapter": 15,
    "question": "노동권과 생존권의 의미에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "노동은 공동체에서 자신의 존재를 확인하는 인간의 조건이므로 권리이다.",
      "노동권이 법적으로 보장된다는 것은 사회권이 보장된다는 것과 일맥상통한다.",
      "복지국가는 사회권 보장을 위한 적극적 국가 시스템이다.",
      "복지국가는 노동권 보장에 대해서는 소극적이다."
    ],
    "answer": 3,
    "occurrence": ["연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④】 복지국가는 사회권 보장뿐만 아니라 노동권 보장에도 적극적이다. 노동권 보장과 사회권 보장은 동일하게 작동하는 복지국가의 핵심 기능이며, 복지국가는 노동권에도 적극적인 국가 시스템이다."
  },
  {
    "id": "iw_ch15_q8",
    "chapter": 15,
    "question": "노동의 탈상품화에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "복지국가의 수준을 결정짓는 중요한 지표이다.",
      "노동력이 상실된 상태여도 나와 가족의 삶의 질이 보장되는 것을 의미한다.",
      "에스핑 앤더슨이 제시하였다.",
      "노동의 탈상품화는 시장임금에만 국한되는 개념이다."
    ],
    "answer": 3,
    "occurrence": ["연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ④】 노동의 탈상품화(Esping-Andersen, 1990)는 고용을 보장함으로써 기본 생활이 유지되도록 하거나, 실업 시 국가가 사회안전망을 작동시키는 것을 포함하는 개념이다. 시장임금에만 국한되는 것이 아니라 사회보험, 공공부조 등 다양한 제도를 포함한다."
  },
  {
    "id": "iw_ch15_q9",
    "chapter": 15,
    "question": "다음중 작업장 위험이 사회적 위험으로 확산되는 것에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "부의 분배 논리가 위험의 분배 논리와 일치",
      "시장을 통해 완전한 해결 가능",
      "위험은 구조와 환경에 의해 발생",
      "위험은 계급적으로 축적"
    ],
    "answer": 1,
    "occurrence": ["연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ②】 작업장 위험이 사회적 위험으로 확산되는 것은 시장으로 완전히 해결할 수 없기 때문에 사회적·국가적 개입이 필요하다. 위험은 구조와 환경에 의해 발생하고 계급적으로 축적되며 부의 분배 논리와 일치하는 특성이 있다."
  },
  {
    "id": "iw_ch15_q10",
    "chapter": 15,
    "question": "작업장의 위험이 발생하는 근본적 원인에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "작업장의 안전 장치와 비용의 투입",
      "기계에 의한 생산 시스템 도입",
      "이윤 축적을 위한 대량 생산 체계",
      "노동력에 대한 도구화"
    ],
    "answer": 0,
    "occurrence": ["연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: ①】 작업장 위험의 근본 원인은 기계에 의한 생산 시스템 도입(②), 이윤 축적을 위한 대량 생산 체계(③), 노동력의 도구화(④) 등이다. 안전 장치와 비용의 투입(①)은 위험을 방지하는 것이므로 위험 발생의 원인이 아니다."
  }
]
);
