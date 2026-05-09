/**
 * 과목 1: 사회복지학개론 — 1~15강
 * registerSubject(id, summaryData, quizData)를 호출해 앱에 등록합니다.
 * 이 파일만 수정하면 해당 과목 전체가 업데이트됩니다.
 */
registerSubject(1,

/* ════ SUMMARY DATA ════ */
{
    title: '사회복지학개론',
    subtitle: '1강 ~ 15강 전범위 카드 요약',
    icon: '🌍',
    chapters: [
      {
        num: '1강', name: "사회복지란 무엇인가",
        cards: [
          { icon: "🌍", title: "사회복지의 정의",
            html: `<span class="tag tag-blue">핵심 개념</span>
<div class="hbox hbox-blue">
<b>사회복지</b> = 사회적 위험에 대한 <b>공적인 대응</b><br/>
      시민이 자기 목소리로 공동체에 참여하고, 사회적 위험에 공적으로 함께 대응하는 이론·실천·프로그램
    </div>
<div class="sub">사회복지의 두 축</div>
<table class="comp-table">
<tr><th>축</th><th>내용</th></tr>
<tr><td>시민 형성</td><td>자기 목소리로 공동체에 참여하는 <b>능동적 시민</b> 육성</td></tr>
<tr><td>공적 대응</td><td>사회적 위험에 사회 전체가 공적으로 대응하는 체계</td></tr>
</table>
<div class="sub">사회적 위험의 예시</div>
<div class="badge-row">
<span class="badge badge-red">질병</span>
<span class="badge badge-red">소득 결핍</span>
<span class="badge badge-red">노령</span>
<span class="badge badge-red">장애</span>
<span class="badge badge-red">사고·재해</span>
</div>
<div class="hbox hbox-yellow" style="margin-top:12px">
<b>"이상이 일상이 되도록 상상하라"</b>
<table class="comp-table" style="margin-top:8px">
<tr><th>개념</th><th>의미</th></tr>
<tr><td><b>이상</b></td><td>시민의 공동체 참여 + 사회적 위험의 공적 해결</td></tr>
<tr><td><b>일상</b></td><td>그 이상이 현실 속에서 구체적으로 실현되는 상태</td></tr>
<tr><td><b>상상</b></td><td>현실을 넘어 더 나은 사회를 그리는 힘</td></tr>
</table>
</div>
<div class="hbox hbox-green" style="margin-top:8px">
      사회복지 = <b>토론하는 동료와 함께 떠나는 즐거운 소풍길</b>
</div>` },
          { icon: "⚖️", title: "개인 vs 사회·국가 책임",
            html: `<span class="tag tag-red">핵심 관점</span>
<div class="hbox hbox-red">
<b>★ 핵심</b>: 질문이 달라지면 세상이 다르게 보이고, 보이는 게 달라지면 <b>실천이 달라진다</b>
</div>
<div class="sub">사례별 관점 비교</div>
<table class="comp-table">
<tr><th>사례</th><th class="th-red">개인 책임론</th><th class="th-green">사회·국가 책임론</th></tr>
<tr><td>참치캔</td><td>손 다친 개인의 부주의</td><td>위험 제품 방치한 기업·국가</td></tr>
<tr><td>세월호</td><td>선박 회사의 잘못</td><td>안전규제 완화한 정부 책임</td></tr>
<tr><td>장애</td><td>개인의 신체적 손상</td><td>접근 불가능한 환경 방치한 사회</td></tr>
<tr><td>가습기 살균제</td><td>사용자 부주의</td><td>국가의 안전 관리 미흡</td></tr>
</table>
<ul class="pts" style="margin-top:10px">
<li>캡슐형 세제 — 젤리 모양으로 착각해 다친 사례 <b>2년간 1만 7천 건</b> 이상 → 개인 탓? 국가·기업 탓?</li>
<li>세월호 — 배 연한 20년→30년 규제 완화 → 국가 책임</li>
</ul>` },
          { icon: "♿", title: "장애의 사회적 모델",
            html: `<span class="tag tag-purple">핵심 이론</span>
<table class="comp-table">
<tr><th></th><th class="th-red">의료적(개인적) 모델</th><th class="th-green">사회적 모델</th></tr>
<tr><td>원인</td><td>개인의 신체적 손상</td><td>접근 불가능한 사회 환경</td></tr>
<tr><td>해결</td><td>개인 치료·재활</td><td>사회 환경·제도 개선</td></tr>
</table>
<div class="sub">핵심 사례</div>
<ul class="pts">
<li><b>마서스 비니어드 섬</b>: 수어가 공용어 → 수어 못 하면 오히려 장애인이 됨 → 환경이 핵심</li>
<li>청각 손상자가 수화 가족 집에서는 장애를 느끼지 못함</li>
<li>저상버스가 없는 사회 → 장애인이 못 나오는 것이지 없는 것이 아님</li>
<li>장애 = 개인의 불편함이 아니라 <b>사회가 관리되지 않아서 생기는 것</b></li>
</ul>` },
          { icon: "🧠", title: "비판적 사고 — 생각하는가 vs 생각 당하는가",
            html: `<span class="tag tag-yellow">비판적 사고</span>
<div class="hbox hbox-yellow">
<b>벼룩의 비유</b><br/>
      벼룩은 자기 몸의 200배를 뜀 → 20배짜리 상자에 가두면 → 뚜껑을 열어도 <b>여전히 20배만 뜀</b><br/>
      처음에는 외부 지배 → 결국 <b>스스로 내면화 (학습된 무기력)</b>
</div>
<div class="sub">악의 평범성 — 한나 아렌트 (Hannah Arendt)</div>
<table class="comp-table">
<tr><th>인물</th><th>역할</th><th>의미</th></tr>
<tr><td><b>아이히만</b></td><td>히틀러 시대 독일 관료</td><td>자신의 직무만 열심히 함 — 악한 의도 없이 명령에 복종</td></tr>
<tr><td><b>폼젤</b></td><td>히틀러 시대 독일 비서</td><td>"나는 정치와 무관하다"고 생각 — 중립 착각</td></tr>
</table>
<div class="hbox hbox-red">
<b>평범한 사람들의 무비판적 복종이 악을 만든다</b><br/>
      → 사회복지는 <b>비판적으로 생각하는 능동적 시민</b>을 길러내는 것
    </div>
<div class="sub">사회복지를 연극으로 표현하는 이유</div>
<table class="comp-table">
<tr><th>번호</th><th>이유</th><th>근거</th></tr>
<tr><td>①</td><td>인생은 연극</td><td>셰익스피어: "세상은 무대, 사람들은 배우" — 요람에서 무덤까지 인생 전반에 개입</td></tr>
<tr><td>②</td><td>연극은 협동의 산물</td><td>연출·카메라·배우 모두 협동 → 사회복지도 공동체적 작업</td></tr>
<tr><td>③</td><td>연극은 상상</td><td>사회가 어디로 갈지 상상하고 공유 → 사회복지도 더 나은 공동체를 상상하는 행위</td></tr>
</table>` },
          { icon: "✊", title: "헬렌 켈러 — 자선가가 아닌 사회운동가",
            html: `<span class="tag tag-purple">핵심 인물</span>
<div class="hbox hbox-purple">
      장애를 극복한 위인 ✗ → <b>사회 구조 변화를 요구한 운동가</b> ✓
    </div>
<div class="sub">헬렌 켈러의 실제 활동</div>
<div class="badge-row">
<span class="badge badge-red">노동자 조건 개선</span>
<span class="badge badge-blue">여성 참정권</span>
<span class="badge badge-yellow">전쟁 반대</span>
<span class="badge badge-purple">장애인 권리</span>
<span class="badge badge-red">사회주의 지지</span>
</div>
<ul class="pts" style="margin-top:10px">
<li><b>"아무리 노력해도 구조가 바뀌지 않으면 안 된다"</b></li>
<li>사회주의 지지 → <b>FBI 1급 관리 대상</b>, '빨갱이' 소리까지 들음</li>
<li>88세까지 생존 (당시 평균수명 50대를 훨씬 초과)</li>
</ul>
<div class="sub">장애인 단체의 입장</div>
<div class="hbox hbox-blue">
      "장애는 국가가 책임져야 할 <b>권리</b>이지, <b>자선의 대상</b>이 아니다"
    </div>
<div class="sub">역사학자 로엔의 연구</div>
<div class="hbox hbox-yellow">
      10년간 미국 학생들에게 물어봐도 헬렌 켈러가 무슨 일을 했는지 <b>단 한 명도 모름</b><br/>
      → 교과서는 "장애를 극복한 헬렌 켈러"만 가르치고, 사회운동가 헬렌 켈러는 <b>지워버린 것</b>
</div>
<div class="hbox hbox-red" style="margin-top:6px">
      ★ 이것이 바로 <b>"생각 당하는 것"</b>의 사례 — 사회가 우리에게 보여주고 싶은 것만 보게 만든다
    </div>` },
          { icon: "🏛️", title: "국가의 규제 역할 vs 시장 자율",
            html: `<span class="tag tag-yellow">국가 vs 시장</span>
<table class="comp-table">
<tr><th>관점</th><th class="th-blue">국가 규제론</th><th class="th-red">시장 자율론</th></tr>
<tr><td>핵심</td><td>국가가 안전 기준 만들어 기업 규제</td><td>시장이 자율적으로 해결</td></tr>
<tr><td>대표</td><td>북유럽 복지국가</td><td>미국 (소비자 주권주의)</td></tr>
<tr><td>미국 특징</td><td>—</td><td>소비자 운동은 활발, 국가 비판 취약 → 공공의료 약함</td></tr>
</table>
<div class="sub">국가 규제 실패 사례</div>
<ul class="pts red">
<li><b>세월호</b>: 배 연한 20→30년 규제 완화 → 국가 책임</li>
<li><b>가습기 살균제</b>: 국가의 안전 관리 미흡 → 국가 책임</li>
<li><b>캡슐형 세제</b>: 젤리 모양 위험 제품 기준 미규제 → 2년간 1만 7천 건 이상 피해</li>
</ul>
<div class="hbox hbox-blue">
<b>시각장애인 팔 잡기 사례 — "생각 당하는" 사례</b><br/>
      선의로 갑자기 팔을 확 잡음 → 당사자에겐 큰 위협·공포 → <b>하루 종일 심장이 쿵쾅거림</b><br/>
      잡은 사람은 선의였지만 결과는 반대 → 이유: 장애인을 <b>불쌍한 대상</b>으로 보는 사회적 인식이 학습된 것<br/>
      장애는 "우리보다 조금 다른 것"인데 <b>불쌍함으로 판단하는 사회</b>가 오히려 문제
    </div>` }
        ] },
      {
        num: '2강', name: "인간관과 자본주의 — 이기심인가, 협력인가",
        cards: [
          { icon: "📜", title: "중세→근대: 인간관의 전환",
            html: `<span class="tag tag-blue">시대 배경</span>
<table class="comp-table">
<tr><th></th><th>중세 인간</th><th>근대 인간</th></tr>
<tr><td>세계관</td><td>신(하나님) 중심</td><td>이성(인간) 중심</td></tr>
<tr><td>소유</td><td>땅은 신의 것 → 인간은 점유권만</td><td>노동으로 만든 것 = 나의 소유권</td></tr>
<tr><td>진리의 근거</td><td>신·교황·성경</td><td>인간의 이성</td></tr>
<tr><td>신분 구조</td><td>성직자 → 귀족·영주 → 농노 (지배자 2%)</td><td>부르주아지(시민계급) 등장</td></tr>
</table>
<div class="hbox hbox-blue">
<b>부르주아지(Bourgeoisie)</b>란?<br/>
      중세 땅 위에 스스로 <b>성(Bourg)을 쌓고 도시에서 살기 시작</b>한 새로운 인간 계층<br/>
      → 귀족·농노라는 신분 구조 바깥에서 생겨난 상인·수공업자 계층
    </div>
<div class="sub">데카르트 — 이성이 진리의 기준</div>
<div class="quote">
<b>"나는 생각한다, 고로 존재한다"</b><br/>
      Cogito, ergo sum / I think, therefore I am
    </div>
<ul class="pts">
<li>인간의 이성·사유 능력이야말로 진리에 도달하는 기준</li>
<li>신을 부정한 것이 아님 → 신의 존재도 <b>인간이 생각해서</b> 확인하는 것</li>
<li>교황의 권위에 도전 → <b>근대 계몽주의의 출발점</b></li>
</ul>` },
          { icon: "💰", title: "존 로크 & 아담 스미스 — 자본주의의 이론적 토대",
            html: `<span class="tag tag-yellow">핵심 사상가</span>
<div class="sub">존 로크 — 노동 가치설과 소유권 ★★</div>
<div class="hbox hbox-blue">
<b>노동 가치설</b>: 내 몸(노동)을 섞어서 만든 것은 나의 소유이다
    </div>
<table class="comp-table">
<tr><th>개념</th><th>내용</th></tr>
<tr><td><b>로크의 단서</b><br/>(Lockean Proviso)</td><td><b>썩지 않는 것</b>(화폐·토지·집 등)은 무한히 축적해도 된다<br/>단, 타인의 몫을 침해하거나 <b>썩을 물건(식량 등)을 낭비</b>해서는 안 됨</td></tr>
<tr><td>의미</td><td>부르주아지의 재산 축적에 <b>정당성</b> 부여 → 자본주의 이론적 토대</td></tr>
<tr><td>자연권</td><td>생명·자유·재산 → <b>사회계약론의 선구</b></td></tr>
<tr><td>저서</td><td>「통치론」</td></tr>
</table>
<div class="sub">아담 스미스 — 국부론과 보이지 않는 손 ★★</div>
<div class="quote">
<b>"우리를 잘 먹고 잘 살게 하는 것은 푸줏간 주인의 이타심이 아니라 이기심 덕분이다"</b>
</div>
<table class="comp-table">
<tr><th>번호</th><th>개념</th><th>내용</th></tr>
<tr><td>①</td><td>이기심 → 분업 → 대량생산</td><td>더 많이 벌려는 이기심이 생산을 분업화, 비용 절감</td></tr>
<tr><td>②</td><td>경쟁 → 가격 조정</td><td>경쟁자 증가 → 가격 하락 → 소비자 이익</td></tr>
<tr><td>③</td><td>보이지 않는 손</td><td>시장의 공급·수요·경쟁이 자연스럽게 균형을 이루는 원리</td></tr>
<tr><td>④</td><td>국부론</td><td>이기심과 시장 경쟁이 국가를 부유하게 만든다</td></tr>
</table>` },
          { icon: "⚠️", title: "아담 스미스의 또 다른 면 — 도덕감정론",
            html: `<span class="tag tag-purple">자주 놓치는 내용</span>
<div class="hbox hbox-purple">
      아담 스미스는 <b>철학자 출신</b> (글라스고 대학 철학과 교수)<br/>
      「도덕감정론(Theory of Moral Sentiments)」에서 인간이 반드시 이기적이지 않다고 경고
    </div>
<table class="comp-table">
<tr><th>개념</th><th>내용</th></tr>
<tr><td><b>셀프 러브</b><br/>(Self-love)</td><td>자기 자신을 사랑하는 이기적 본성</td></tr>
<tr><td><b>공평한 관찰자</b><br/>(Impartial Spectator)</td><td>타인의 입장에서 자신의 행동을 바라보는 인간의 또 다른 본성<br/>→ 인간은 단순히 이기적이지만은 않다</td></tr>
</table>
<div class="hbox hbox-red">
<b>국부론 1권 11장의 자기 경고</b><br/>
      신흥 부르주아지는 공평한 관찰자가 아닐 수 있다<br/>
      → <b>아담 스미스 스스로</b>: 이기심이 탐욕으로 흐를 위험성을 경고
    </div>
<div class="hbox hbox-yellow" style="margin-top:8px">
      ★ 아담 스미스를 "이기심을 찬양한 사람"으로만 이해하는 것은 <b>절반의 진실</b>
</div>` },
          { icon: "🧩", title: "호모 이코노미쿠스 — 자본주의가 전제하는 인간관",
            html: `<span class="tag tag-red">핵심 개념</span>
<div class="hbox hbox-red">
<b>호모 이코노미쿠스 (Homo Economicus)</b><br/>
      경제적 합리성을 추구하는 이기적 인간 — 자본주의가 전제하는 인간관
    </div>
<ul class="pts red">
<li>자본주의의 전제: 이기적 인간들이 시장에서 최선을 다할 때 사회가 잘 돌아간다</li>
<li><b>문제점</b>: 이기적일 때 반드시 사회가 잘 되지는 않음 — 게임 이론이 반증</li>
</ul>
<div class="sub">게임 이론 — 이기심의 한계 증명 ★★</div>
<table class="comp-table">
<tr><th>게임</th><th>내용</th><th>결론</th></tr>
<tr><td><b>죄수의 딜레마</b></td><td>이기적 판단 → 둘 다 자백 → 더 높은 형량</td><td>이기적 행동 = 집단적 나쁜 결과</td></tr>
<tr><td><b>최후통첩 게임</b></td><td>소액 제안 → 불공정하면 감정적으로 거절 (둘 다 0원)</td><td>전 세계 공통: 절반 나누는 경향</td></tr>
<tr><td><b>독재자 게임</b></td><td>거절 불가 조건에서도 절반 나눠주는 사례 다수</td><td>인간은 반드시 이기적이지 않음</td></tr>
</table>
<div class="hbox hbox-green">
<b>세 게임의 공통 결론</b>: 이기적 합리성만으로는 인간 행동을 설명할 수 없다
    </div>` },
          { icon: "🦌", title: "다윈·제도·구조 — 협력하는 인간, 호모 폴리티쿠스",
            html: `<span class="tag tag-green">결론적 인간관</span>
<div class="sub">다윈의 진화론 ★</div>
<table class="comp-table">
<tr><th></th><th>내용</th></tr>
<tr><td>다윈이 주장하지 않은 것</td><td>약육강식(弱肉强食), 승자독식</td></tr>
<tr><td class="ok"><b>다윈이 실제 주장한 것</b></td><td>적자생존 = 환경에 잘 적응한 자 = <b>잘 협력한 종이 오래 살아남는다</b></td></tr>
</table>
<div class="hbox hbox-green">
<b>사슴 사냥 게임</b>: 협력하면 큰 사슴 사냥 성공 / 불신하면 각자 토끼만<br/>
      → 신뢰하고 협력할 때 더 큰 이익 → <b>협력의 중요성</b>
</div>
<div class="sub">제도·구조가 인간 행동을 결정한다 ★★</div>
<div class="hbox hbox-blue">
<b>"인간이 이기적이냐 이타적이냐의 문제는<br/>개인의 본성이 아니라 관계·구조·제도의 문제이다"</b>
</div>
<table class="comp-table">
<tr><th>제도</th><th>유발되는 행동</th></tr>
<tr><td><b>절대평가</b></td><td>스터디·서로 격려·협력 → 이타적·협력적 행동 유발</td></tr>
<tr><td><b>상대평가</b></td><td>경쟁·정보 공유 기피·스펙 집착 → 이기적·경쟁적 행동 유발</td></tr>
<tr><td><b>과외 경쟁</b></td><td>모두 안 하면 최선이지만 이기적 판단으로 모두 과외 → 사회적 낭비 (죄수의 딜레마 구조)</td></tr>
</table>
<ul class="pts purple">
<li>더 이타적·협력적인 사회를 만드는 것은 <b>정치와 제도의 역할</b></li>
</ul>
<div class="sub">2강의 결론: 인간관 전환</div>
<div class="flow">
<span class="flow-item red">호모 이코노미쿠스<br/><small>경제적 동물·이기적 이익 극대화</small></span>
<span class="flow-arrow">→</span>
<span class="flow-item green">호모 폴리티쿠스<br/><small>공동체에 참여·제도를 만드는 존재 (아리스토텔레스)</small></span>
</div>
<div class="hbox hbox-yellow" style="margin-top:10px">
<b>강의의 인간 전제</b>: 인간 = 자기 목소리로 공동체에 참여하여<br/>
      제도·구조·인간다운 권리를 요구하는 존재
    </div>` }
        ] },
      {
        num: '3강', name: "이념과 복지 — 자유주의·사민주의·복지 모델",
        cards: [
          { icon: "⚠️", title: "위험사회 — 울리히 벡",
            html: `<span class="tag tag-red">핵심 이론</span>
<div class="quote">
<b>"부(富)는 상층에 축적되지만, 위험(危險)은 하층에 축적된다"</b> — 울리히 벡, 「위험사회」
    </div>
<ul class="pts red">
<li>현대 사회: 산업화가 만들어낸 새로운 위험(환경재해·질병·빈곤)이 편재</li>
<li>위험은 계층과 관계없이 발생하지만, 실제 피해는 <b>취약계층에 집중</b></li>
</ul>
<div class="sub">뉴올리언즈 수해 사례 — 시장 자율론의 실패</div>
<table class="comp-table">
<tr><th></th><th>시장 자율론 주장</th><th>실제 결과</th></tr>
<tr><td>물가 폭등</td><td>"상인들이 몰려들어 자연스럽게 물가가 내려갈 것"</td><td>복구 비용 없는 빈곤층은 마을을 떠나야 함</td></tr>
<tr><td>재난 성격</td><td>시장이 알아서 해결</td><td>있는 사람에게는 <b>기회</b>, 없는 사람에게는 <b>이중 피해</b></td></tr>
</table>
<div class="sub">시카고 사례</div>
<ul class="pts red">
<li>백인과 흑인의 평균 수명 차이: <b>8.8년</b> → 오랜 빈곤·의료 접근성 차이로 인한 위험의 불평등한 분배</li>
</ul>` },
          { icon: "🦾", title: "닉부이치치 논쟁 & 마서스 비니어드 섬",
            html: `<span class="tag tag-red">장애 사회적 모델 심화</span>
<div class="sub">닉부이치치(Nick Vujicic) 논쟁</div>
<div class="hbox hbox-yellow">
      사지가 없이 태어났지만 전 세계 강연자가 된 닉부이치치 → 많은 사람이 용기를 얻지만<br/>
<b>장애인들 중 일부는 오히려 화를 낸다</b>
</div>
<ul class="pts red">
<li>이유: 닉부이치치는 <b>기적 같은 희귀 케이스</b> → 평생에 한 번 일어날까 말까 한 극히 예외적 사례</li>
<li>"닉부이치치도 했는데 왜 못 하냐?" → 구조적 문제를 <b>개인 탓으로 돌리는 소재로 악용</b></li>
<li>장애의 개인 모델이 강조하는 것 → 사실 대부분의 장애인에게 해당하지 않는 희귀 사례</li>
</ul>
<div class="sub">마서스 비니어드 섬 (Martha's Vineyard) — 어떤 섬인가?</div>
<div class="hbox hbox-blue">
      미국 매사추세츠 주 <b>보스턴 남부 해안</b>에 위치한 작은 섬<br/>
      역사적으로 <b>유전적 이유</b>로 청각장애인 비율이 매우 높았음 (일반 사회의 수십 배)<br/>
      → 섬 전체가 자연스럽게 <b>수어(수화)를 공용어</b>로 채택
    </div>
<div class="sub">마서스 비니어드 섬의 두 가지 사회 모형</div>
<table class="comp-table">
<tr><th>유형</th><th>내용</th><th>비유</th></tr>
<tr><td><b>사람이 사회에 맞추는 사회</b></td><td>청각 손상자가 사회에 적응해야 함</td><td>국어·영어·수학만 잘해야 하는 사회</td></tr>
<tr><td><b>사회가 사람에게 맞추는 사회</b></td><td>수어를 공용어로 채택 → 청각 손상 = 장애 아님</td><td>그림을 잘 그려도 인정받는 사회</td></tr>
</table>
<div class="hbox hbox-blue">
      기준이가 그림을 잘 그려도 인정받지 못하는 사회 → <b>베버리지식 사회보장</b>으로 해결 가능
    </div>` },
          { icon: "🧭", title: "이념의 역할 & 선별복지 vs 보편복지 심화",
            html: `<span class="tag tag-purple">이념 = 방향</span>
<div class="hbox hbox-purple">
<b>"이념은 속도가 아니라 방향이다"</b> — 이념은 사회복지의 나침반
    </div>
<div class="sub">통 비유 — 이념별 자본주의 대응</div>
<div class="hbox hbox-yellow">
<b>통 = 자본주의</b> → 통에 어떻게 대응하느냐에 따라 이념이 나뉜다
    </div>
<table class="comp-table" style="margin-top:8px">
<tr><th>이념</th><th>통 비유</th><th>변화 방식</th><th>인간관</th></tr>
<tr><td>자유주의</td><td>통 그대로 유지</td><td>적응·유지</td><td>호모 이코노미쿠스</td></tr>
<tr><td>사회민주주의</td><td>통을 넓힘 (수정자본주의)</td><td>개혁</td><td>호모 폴리티쿠스</td></tr>
<tr><td>사회주의</td><td>통 자체를 해체·교체</td><td>혁명·변혁</td><td>공동 생산자</td></tr>
</table>
<div class="sub">적응 실패자 유형 — 왜 통을 넓혀야 하는가</div>
<table class="comp-table">
<tr><th>유형</th><th>예시</th><th>의미</th></tr>
<tr><td>① <b>통 안에서 쓰러지는 사람</b></td><td>왕따, 학교폭력 피해자</td><td>경쟁 구조에 적응 못해 내부에서 탈락</td></tr>
<tr><td>② <b>통 밖으로 뛰쳐나가는 사람</b></td><td>가출 청소년, 탈학교 청소년</td><td>견디지 못하고 구조 자체를 이탈</td></tr>
</table>
<div class="hbox hbox-green">
<b>해결책: 통을 넓히면</b> 모두가 더 자유롭고 독립적으로 될 수 있다<br/>
      → 이것이 사회민주주의(수정자본주의)의 핵심 논리
    </div>
<div class="sub">빅소사이어티 (Big Society) — 큰 사회론</div>
<ul class="pts">
<li>보수주의·자유주의 입장: 국가·공공 의존 대신 <b>개인·가족·마을</b>에 의존</li>
<li>→ 선별복지 = 잔여적 복지 → 통 안에서 탈락한 사람들만 최소 지원</li>
</ul>` },
          { icon: "🔀", title: "자유주의 vs 사회민주주의",
            html: `<span class="tag tag-purple">이념 비교</span>
<table class="comp-table">
<tr><th>개념</th><th class="th-blue">자유주의</th><th class="th-green">사회민주주의</th></tr>
<tr><td>자유</td><td>국가로부터의 자유 (국가 개입 반대)</td><td>국가를 통한 자유 (5대 거인을 막아줘야 자유)</td></tr>
<tr><td>평등</td><td>기회의 평등 (동등한 기회 제공)</td><td>조건의 평등 (출발선을 같게)</td></tr>
<tr><td>복지</td><td>선별적·잔여적 복지</td><td>보편적·제도적 복지</td></tr>
<tr><td>인간관</td><td>호모 이코노미쿠스</td><td>호모 폴리티쿠스</td></tr>
</table>
<div class="hbox hbox-yellow">
<b>의존의 역설</b>: 복지를 충분히 주면 독립적이 되고, 찔끔 주면 오히려 의존적이 된다
    </div>` },
          { icon: "🏰", title: "베버리지의 5대 거인 (악)",
            html: `<span class="tag tag-blue">핵심 암기</span>
<div class="hbox hbox-blue">
<b>베버리지(Beveridge) 1942년</b>: 5가지 사회악을 국가가 막아주면 사람들이 자유로울 수 있다<br/>
      → 영국 보편적 복지국가 탄생의 <b>설계 도면</b>
</div>
<table class="comp-table" style="margin-top:8px">
<tr><th>영어</th><th>한국어</th><th>내용</th><th>대응 급여</th></tr>
<tr><td><b>Want</b></td><td>소득 결핍</td><td>어떤 상황에서도 소득 보장</td><td>아동수당·노령수당·실업수당·장애수당</td></tr>
<tr><td><b>Ignorance</b></td><td>무지</td><td>누구나 교육받을 수 있는 환경</td><td>공교육·교육수당</td></tr>
<tr><td><b>Disease</b></td><td>질병</td><td>병에 걸려도 치료받을 수 있는 의료보장</td><td>의료급여·건강보험</td></tr>
<tr><td><b>Squalor</b></td><td>불결·주거불량</td><td>모든 사람이 괜찮은 주택을 가질 권리</td><td>주거급여·공공임대</td></tr>
<tr><td><b>Idleness</b></td><td>나태·실업</td><td>완전고용 — 일자리 보장으로 나태 예방</td><td>고용보험·직업훈련</td></tr>
</table>
<div class="hbox hbox-green" style="margin-top:8px">
<b>암기법</b>: <b>"빈 병이 무지 나불거린다"</b><br/>
<span style="font-size:.85em;line-height:2">
<b>빈</b> = 빈곤(Want) · 소득 결핍  
      <b>병</b> = 질병(Disease)  
      <b>무지</b> = 무지(Ignorance)  
      <b>나</b> = 나태(Idleness) · 실업  
      <b>불</b> = 불결(Squalor) · 주거불량
      </span>
</div>` },
          { icon: "🔄", title: "상품화·탈상품화·재상품화 / 제3의 길",
            html: `<span class="tag tag-cyan">핵심 개념</span>
<table class="comp-table">
<tr><th>개념</th><th>영어</th><th>내용</th><th>이념</th></tr>
<tr><td><b>상품화</b></td><td>Commodification</td><td>교육·의료도 시장에서 사고팔림</td><td>자유주의</td></tr>
<tr><td><b>탈상품화</b></td><td>Decommodification</td><td>필수재를 시장 바깥에 두어 상품이 되지 않게 함</td><td>사회민주주의</td></tr>
<tr><td><b>재상품화</b></td><td>Recommodification</td><td>시장 이탈자를 다시 시장(노동)으로 복귀</td><td>제3의 길</td></tr>
</table>
<div class="sub">제3의 길 — 워크페어(Workfare)</div>
<ul class="pts">
<li><b>토니 블레어</b>: 웰페어(Welfare) → 워크페어(Workfare) = <b>일을 위한 복지</b> = 생산적 복지</li>
<li>퇴직·실직·기술 변화 → 기술 습득 계획서 제출 시 교육 비용 지원</li>
<li>본질: <b>재상품화</b> — 시장 이탈자를 다시 시장으로 복귀시킴</li>
</ul>
<div class="sub">다니엘 블레이크 — 워크페어의 비극 (실화 기반 영화)</div>
<div class="hbox hbox-red">
<b>① 심장병으로 일할 수 없는 노인</b> → 질병 수당 신청<br/>
<b>② "일할 수 있다"며 거부</b> → 실업수당으로 전환<br/>
<b>③ 일자리를 알아보니</b> → "심장병 있어 안 된다"고 거절<br/>
<b>④ 재심 청구 대기 중 사망</b><br/>
      → 일을 위한 복지가 지나치면 사람을 극단적 상황으로 내몰 수 있음
    </div>
<div class="hbox hbox-yellow" style="margin-top:6px">
      ★ <b>복지와 노동의 조건부 연결</b>이 지나칠 때 나타나는 비극 → 워크페어의 한계
    </div>` }
        ] },
      {
        num: '4강', name: "빈곤의 역사 — 구빈법에서 보편복지로",
        cards: [
          { icon: "🔍", title: "빈곤을 바라보는 3가지 관점",
            html: `<span class="tag tag-blue">핵심 암기</span>
<table class="comp-table">
<tr><th>관점</th><th>시대</th><th>빈곤 원인</th><th>대응 방식</th></tr>
<tr><td>①운명론</td><td>봉건(중세)시대</td><td>태어난 신분이 곧 운명</td><td>노블리스 오블리제(귀족 자선)</td></tr>
<tr><td>②개인책임론</td><td>초기 자본주의</td><td>게으름·의지 부족</td><td>최소한의 구빈 (징벌적)</td></tr>
<tr><td>③사회책임론</td><td>복지국가 시대</td><td>저임금·노령·장애 등 구조</td><td>보편적 복지, 국가 책임</td></tr>
</table>
<div class="sub">노블리스 오블리제 (Noblesse Oblige) 상세</div>
<ul class="pts">
<li>"귀족은 사회에 책임을 져야 한다"는 프랑스어 — 귀족이 가난한 사람을 돕는 것을 <b>자신의 명예</b>로 여김</li>
<li>봉건시대의 한계: 농노는 태어날 때부터 빈곤이 <b>운명</b> → 제도적 변화 자체가 불가능</li>
<li>귀족의 자선은 구조 변화가 아닌 <b>개인적 은혜</b> → 권리 아닌 시혜</li>
</ul>
<div class="hbox hbox-blue">
<b>★ 핵심</b>: 관점이 달라지면 보이는 것이 달라지고 → <b>정책과 실천이 달라진다</b><br/>
      "노블리스 오블리제(자선) → 구빈법(최소 국가 개입) → 보편복지(권리)"의 역사적 전환
    </div>` },
          { icon: "📜", title: "구빈법 → 스핀햄랜드 → 신빈민법",
            html: `<span class="tag tag-red">역사 흐름</span>
<div class="flow" style="align-items:stretch">
<span class="flow-item" style="display:inline-flex;align-items:center;justify-content:center;text-align:center;min-height:44px">구빈법</span>
<span class="flow-arrow" style="display:inline-flex;align-items:center">→</span>
<span class="flow-item yellow" style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:44px;line-height:1.3;padding:5px 10px">스핀햄랜드<small style="font-weight:400;display:block;margin-top:1px">기본소득 원형</small><small style="color:#dc2626;font-weight:700;display:block;margin-top:1px">실패</small></span>
<span class="flow-arrow" style="display:inline-flex;align-items:center">→</span>
<span class="flow-item red" style="display:inline-flex;align-items:center;justify-content:center;text-align:center;min-height:44px">신빈민법</span>
<span class="flow-arrow" style="display:inline-flex;align-items:center">→</span>
<span class="flow-item green" style="display:inline-flex;align-items:center;justify-content:center;text-align:center;min-height:44px">보편 복지국가</span>
</div>
<div class="sub">구빈법 (엘리자베스 구빈법) — 실질은 빈민처벌법</div>
<ul class="pts">
<li>자본주의 등장 → 부랑인·빈민 폭증 → <b>최초 국가 개입</b></li>
<li>본질: 빈민을 구하는 것이 아니라 <b>최소한으로만 지원</b> = 사실상 빈민처벌법</li>
<li><b>올리버 트위스트</b>: 풀죽도 충분히 못 받는 아이 → "빈곤은 개인 책임이므로 최소 지원"</li>
</ul>
<div class="sub">빈민 대응 3단계</div>
<table class="comp-table">
<tr><th>단계</th><th>내용</th></tr>
<tr><td>1단계</td><td>채찍질·낙인·사형으로 부랑인 억압</td></tr>
<tr><td>2단계</td><td>구빈법 제정 (국가 정책적 개입 시작)</td></tr>
<tr><td>3단계</td><td>스핀햄랜드 제도 도입</td></tr>
</table>
<div class="sub">스핀햄랜드 제도 — 기본소득의 원형 (칼 폴라니 「거대한 전환」)</div>
<ul class="pts yellow">
<li><b>도입 배경</b>: 영국 농촌 지역에서 노동자들의 <b>도시 이탈을 막기 위해</b> 도입</li>
<li>빵 가격에 연동, 최저 수준 소득 차액 보전 → 가족 수에 따라 추가 지원 → 영국 전역으로 확산</li>
<li><b>실패 원인</b>: 임금 하락(지주가 최저 이하로 지급) + 근로 의욕 저하 + 세금 불만 폭발</li>
<li><b>"복지를 주면 사람들이 게을러진다"는 편견의 역사적 기원</b></li>
</ul>
<div class="sub">신빈민법 — 두 가지 원칙과 오늘날의 영향</div>
<table class="comp-table">
<tr><th>원칙</th><th>내용</th><th>오늘날 의미</th></tr>
<tr><td>① 원외구호 금지</td><td>구빈원 입소해야만 복지 제공</td><td>낙인 효과, 높은 접근 장벽</td></tr>
<tr><td>② 열등처우의 원칙</td><td>빈민은 열등한 존재 → 가혹하게 대우</td><td>"기초수급자는 좋은 물건을 가지면 안 된다"는 인식의 뿌리</td></tr>
</table>
<div class="hbox hbox-red">
      오늘날 "기초수급자가 에어컨을 사면 안 된다", "좋은 핸드폰을 쓰면 안 된다"는 인식<br/>
      → 이것이 바로 <b>열등처우의 원칙</b>이 현대에 살아 있는 것
    </div>` },
          { icon: "✊", title: "노동자 저항 운동 — 복지국가의 동력",
            html: `<span class="tag tag-green">복지국가의 토대</span>
<div class="hbox hbox-blue">
      역사는 <b>권리의 결핍이 있는 사람들이 목소리를 내는 데서</b> 바뀌기 시작한다
    </div>
<div class="sub">저항 운동의 순서와 의미</div>
<table class="comp-table">
<tr><th>운동</th><th>내용</th><th>의미</th></tr>
<tr><td><b>러다이트 운동</b></td><td>기계 파괴</td><td>기계가 아닌 <b>자본가·정부가 문제</b>임을 나중에 인식</td></tr>
<tr><td><b>차티즘 운동</b></td><td>투표권(참정권) 요구</td><td>노동권·정치권 획득의 <b>시발점</b></td></tr>
<tr><td><b>노동조합 결성</b></td><td>단체교섭권 확보</td><td>공장법 요구 → <b>노동조건 개선</b></td></tr>
<tr><td><b>정당 창당</b></td><td>노동자 정당 설립</td><td><b>사회복지법 입법</b> 시도</td></tr>
</table>
<div class="flow" style="margin-top:10px">
<span class="flow-item red">러다이트</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">차티즘</span>
<span class="flow-arrow">→</span>
<span class="flow-item blue">노동조합</span>
<span class="flow-arrow">→</span>
<span class="flow-item blue">공장법</span>
<span class="flow-arrow">→</span>
<span class="flow-item green">정당 창당</span>
</div>` },
          { icon: "🔬", title: "사회조사 — 빈곤의 원인을 과학적으로 밝히다",
            html: `<span class="tag tag-blue">실증 연구</span>
<table class="comp-table">
<tr><th>조사자</th><th>저서</th><th>지역</th><th>결과</th></tr>
<tr><td><b>찰스 부스</b><br/><small>귀족 출신</small></td><td>「런던 시민의<br/>생활과 노동」<br/>(1886년)</td><td>런던</td><td>런던 인구의 <b>30% 이상</b>이 빈민</td></tr>
<tr><td><b>라운트리</b></td><td>요크 사회조사</td><td>요크(York)</td><td>유사한 결과 → 사회구조적 문제 재확인</td></tr>
</table>
<div class="hbox hbox-yellow" style="margin-top:8px">
<b>부스 조사의 아이러니</b>: 귀족 출신인 부스는 처음에 "런던 빈민율 25%라는 주장은 과장이다"라고 반박하기 위해 <b>사비를 들여 직접 조사</b><br/>
      → 결과: 오히려 <b>30% 이상</b>으로 더 높게 나옴 → 스스로 충격<br/>
      → 빈곤이 개인 책임이 아닌 <b>사회구조의 문제</b>임을 스스로 증명하게 됨
    </div>
<ul class="pts green" style="margin-top:8px">
<li>두 조사 모두: 빈곤 원인 = 개인 게으름 ✗ → <b>저임금·노령·장애 등 사회구조</b> ✓</li>
<li>사회책임론의 <b>과학적·실증적 토대</b> 마련 → 소수파 보고서로 연결</li>
</ul>` },
          { icon: "⚡", title: "소수파 보고서 & 베아트리체 웹 & 정치의 삼각형",
            html: `<div class="sub">소수파 vs 다수파 보고서</div>
<table class="comp-table">
<tr><th></th><th class="th-red">다수파 보고서</th><th class="th-green">소수파 보고서</th></tr>
<tr><td>주도</td><td>보수주의자 다수</td><td>베아트리체·시드니 웹</td></tr>
<tr><td>빈곤 원인</td><td>개인의 게으름</td><td>사회구조의 문제</td></tr>
<tr><td>내용</td><td>신빈민법 강화, 복지 검열</td><td>빈곤의 사회적 책임, 제도적 대안</td></tr>
<tr><td>이념</td><td>개인책임론</td><td>사회책임론</td></tr>
<tr><td>영향</td><td>선별복지 유지</td><td>보편복지국가의 토대</td></tr>
</table>
<div class="sub">베아트리체 웹 — 사상의 전환</div>
<ul class="pts">
<li>귀족 집안 출신 → 처음엔 보수적·자선 중심 활동 (자선조직협회)</li>
<li>사촌 형부 <b>부스</b>의 사회조사를 도우면서 → 빈곤의 사회적 원인 깨달음, 사상 전환</li>
<li>진보적 노동자 출신 <b>시드니 웹</b>과 결혼 → 소수파 보고서 공동 작성</li>
<li>자서전: <b>「나의 도제 시절」</b> — 자신의 사상 변화 과정 기록</li>
</ul>
<div class="hbox hbox-purple">
      보수파가 귀족 출신인 그녀를 <b>자기편인 줄 알고 왕립위원회에 임명</b> → 역풍
    </div>
<div class="flow" style="margin-top:10px">
<span class="flow-item purple">소수파 보고서</span>
<span class="flow-arrow">→</span>
<span class="flow-item blue">강의·교육 확산</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">베버리지 리포트(1942)</span>
<span class="flow-arrow">→</span>
<span class="flow-item green">보편적 복지국가</span>
</div>
<div class="sub">정치의 삼각형 &amp; 역사적 제도주의</div>
<div class="hbox hbox-blue">
<b>"정책은 세력관계가 응축된 것이다"</b> — 밥 제솝
    </div>
<div class="flow" style="margin-top:8px">
<span class="flow-item blue">정치적 세력</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">제도 형성</span>
<span class="flow-arrow">→</span>
<span class="flow-item blue">정치적 관계에 영향</span>
<span class="flow-arrow">→</span>
<span class="flow-item green">정책 재형성</span>
<span class="flow-arrow">→ (반복)</span>
</div>
<div class="hbox hbox-red" style="margin-top:8px">
<b>전략적 선택성</b>: 제도는 중립적이지 않다<br/>
      늘 <b>누군가에게는 유리하고, 누군가에게는 불리하게</b> 전략적으로 설계됨<br/>
      → 사회복지 정책의 역사는 늘 <b>정치의 관점</b>에서 바라봐야 한다
    </div>` }
        ] },
      {
        num: '5강', name: "빈곤의 역사 심화 — 노동자 운동·사회조사·소수파 보고서",
        cards: [
          { icon: "🔄", title: "빈곤 역사 흐름 복습",
            html: `<span class="tag tag-blue">4강 → 5강 연결</span>
<table class="comp-table" style="margin-top:6px">
<tr>
<th style="width:22%">시대</th>
<th style="width:22%">이념</th>
<th style="width:26%">대표 제도</th>
<th>핵심 특징</th>
</tr>
<tr style="background:#fff1f1">
<td style="font-weight:700;color:var(--c3)">🏰 봉건시대</td>
<td><span style="color:var(--c3);font-weight:800">운명론</span><br/><span style="font-size:.8em;color:var(--muted)">가난 = 신의 뜻</span></td>
<td><b>구빈법</b><br/><span style="font-size:.78em;color:var(--muted)">엘리자베스 구빈법</span></td>
<td style="font-size:.82em">최초 국가 개입<br/>낙인·징벌 성격</td>
</tr>
<tr style="background:#fffbeb">
<td rowspan="2" style="font-weight:700;color:var(--c4)">🏭 초기<br/>자본주의</td>
<td rowspan="2"><span style="color:var(--c4);font-weight:800">개인책임론</span><br/><span style="font-size:.8em;color:var(--muted)">가난 = 게으름</span></td>
<td><b>스핀햄랜드</b><br/><span style="font-size:.78em;color:var(--c3)">▶ 실패</span></td>
<td style="font-size:.82em">기본소득의 원형<br/>(칼 폴라니) → 실패</td>
</tr>
<tr style="background:#fff8e1">
<td><b>신빈민법</b></td>
<td style="font-size:.82em">구빈법 강화<br/>열등처우 원칙</td>
</tr>
<tr style="background:#f0fff4">
<td rowspan="2" style="font-weight:700;color:var(--c2)">🏛️ 복지국가</td>
<td rowspan="2"><span style="color:var(--c2);font-weight:800">사회책임론</span><br/><span style="font-size:.8em;color:var(--muted)">가난 = 구조 문제</span></td>
<td><b>사회조사·소수파 보고서</b><br/><span style="font-size:.78em;color:var(--muted)">부스·라운트리</span></td>
<td style="font-size:.82em">빈곤 = 사회구조적 문제<br/><b>과학적 실증</b></td>
</tr>
<tr style="background:#e8faf0">
<td><b>보편적 복지국가</b><br/><span style="font-size:.78em;color:var(--muted)">베버리지 리포트(1942)</span></td>
<td style="font-size:.82em">권리로서의 복지<br/>보편적 급여 실현</td>
</tr>
</table>
<div class="hbox hbox-blue" style="margin-top:10px">
<b>5강의 핵심 질문</b>: 역사는 어떻게 바뀌는가?<br/>
      → <b>"권리의 결핍이 있는 사람들이 자기 목소리를 내는 데서 바뀌기 시작한다"</b>
</div>` },
          { icon: "✊", title: "노동자 저항 운동 — 복지국가 변화의 동력",
            html: `<span class="tag tag-red">역사 흐름</span>
<table class="comp-table">
<tr><th>운동</th><th>내용</th><th>의미</th></tr>
<tr><td><b>러다이트 운동</b></td><td>기계 파괴</td><td>기계가 아닌 자본가·국가가 문제임을 나중에 인식</td></tr>
<tr><td><b>차티즘 운동</b></td><td>투표권(참정권) 요구</td><td>노동권·정치권 획득의 시발점</td></tr>
<tr><td><b>노동조합 결성</b></td><td>단체교섭권 확보</td><td>공장법 요구 → 노동조건 개선</td></tr>
<tr><td><b>공장법 제정</b></td><td>노동시간·아동노동 규제</td><td>국가가 노동조건에 개입하는 선례</td></tr>
<tr><td><b>정당 창당</b></td><td>노동자 정당 설립</td><td>사회복지법 입법 시도</td></tr>
</table>
<div class="sub">순서 정리 (암기용)</div>
<div class="flow">
<span class="flow-item red">러다이트</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">차티즘</span>
<span class="flow-arrow">→</span>
<span class="flow-item blue">노동조합</span>
<span class="flow-arrow">→</span>
<span class="flow-item blue">공장법</span>
<span class="flow-arrow">→</span>
<span class="flow-item green">정당</span>
</div>
<div class="hbox hbox-yellow">
<b>러다이트 운동의 교훈</b>: 노동자들이 처음에는 기계를 적으로 봤지만, 진짜 문제는 기계를 이용해 착취하는 <b>자본가와 이를 방치한 국가</b>였음
    </div>` },
          { icon: "🔬", title: "사회조사 — 빈곤의 원인을 과학적으로 밝히다",
            html: `<span class="tag tag-green">실증 연구</span>
<table class="comp-table">
<tr><th>조사자</th><th>지역</th><th>저서</th><th>결과</th></tr>
<tr><td><b>찰스 부스</b><br/><small>귀족 출신</small></td><td>런던</td><td>「런던 시민의 생활과 노동」(1886)</td><td>런던 인구의 <b>30% 이상</b>이 빈민 → 스스로 충격</td></tr>
<tr><td><b>라운트리</b></td><td>요크 (York)</td><td>요크 사회조사</td><td>유사한 결과 → 빈곤의 사회구조적 원인 재확인</td></tr>
</table>
<div class="hbox hbox-blue">
      부스는 귀족 출신으로 "절대 그럴 리 없다"며 <b>사비를 들여</b> 직접 조사<br/>
      → 결과: 예상보다 더 높은 빈곤율 → 스스로 충격<br/>
      → 빈곤이 개인의 게으름이 아닌 <b>사회구조(저임금·노령·장애)의 문제</b>임이 과학적으로 증명
    </div>
<ul class="pts green">
<li>두 조사 모두: 빈곤 원인 = 개인 게으름 ✗ → <b>저임금·노령·장애 등 사회구조적 문제</b> ✓</li>
<li>사회책임론의 <b>과학적·실증적 토대</b> 마련</li>
</ul>` },
          { icon: "📋", title: "왕립위원회 — 소수파 vs 다수파 보고서",
            html: `<span class="tag tag-purple">핵심 대립</span>
<table class="comp-table">
<tr><th>구분</th><th class="th-red">다수파 보고서</th><th class="th-green">소수파 보고서</th></tr>
<tr><td>주도</td><td>보수주의자 다수</td><td>베아트리체 웹·시드니 웹</td></tr>
<tr><td>빈곤 원인</td><td>개인의 게으름·의지 부족</td><td>사회구조의 문제</td></tr>
<tr><td>내용</td><td>신빈민법 강화, 복지 철저 검열</td><td>빈곤의 사회적 책임, 제도적 대안 제시</td></tr>
<tr><td>이념</td><td>개인책임론</td><td>사회책임론</td></tr>
<tr><td>후속 영향</td><td>선별복지 유지</td><td>보편복지국가의 토대</td></tr>
</table>
<div class="hbox hbox-purple">
      보수파가 귀족 출신인 <b>베아트리체 웹</b>을 자기편인 줄 알고 왕립위원회에 임명<br/>
      → 소수파 보고서에 사회적 책임 논리를 담아 <b>진보적 전환의 씨앗</b>을 뿌림
    </div>
<div class="sub">베아트리체 웹의 사상 여정</div>
<table class="comp-table">
<tr><th>단계</th><th>내용</th></tr>
<tr><td>출발</td><td>귀족 집안 출신 (아버지: 철도회사 사장) → 보수적·자선 중심 활동</td></tr>
<tr><td>전환</td><td>사촌 형부 <b>부스</b>의 사회조사 보조 → 빈곤의 사회적 원인 인식</td></tr>
<tr><td>심화</td><td>진보적 노동자 출신 <b>시드니 웹</b>과 결혼 → 소수파 보고서 공동 작성</td></tr>
<tr><td>저서</td><td>노동조합론, 협동조합론 / 자서전: <b>「나의 도제 시절」</b></td></tr>
</table>
<div class="flow" style="margin-top:10px">
<span class="flow-item purple">소수파 보고서</span>
<span class="flow-arrow">→</span>
<span class="flow-item blue">강의·교육으로 확산</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">베버리지 리포트 (1942)</span>
<span class="flow-arrow">→</span>
<span class="flow-item green">보편적 복지국가 탄생</span>
</div>` },
          { icon: "⚡", title: "정치의 삼각형 & 역사적 제도주의 & 전략적 선택성",
            html: `<span class="tag tag-cyan">제도 분석 틀</span>
<div class="hbox hbox-blue">
<b>"정책은 세력관계가 응축된 것이다"</b> — 밥 제솝<br/>
      정치의 삼각형: 정책 = 어떤 세력이 자신의 철학을 관철한 결과물
    </div>
<div class="sub">역사적 제도주의 (Historical Institutionalism) 순환 구조</div>
<div class="flow">
<span class="flow-item blue">세력 관계</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">제도 형성</span>
<span class="flow-arrow">→</span>
<span class="flow-item blue">정치적 관계에 영향</span>
<span class="flow-arrow">→</span>
<span class="flow-item green">제도 재형성</span>
<span class="flow-arrow">→ (반복)</span>
</div>
<div class="sub">전략적 선택성 (Strategic Selectivity)</div>
<div class="hbox hbox-red">
<b>제도는 중립적이지 않다</b><br/>
      늘 <b>누군가에게는 유리하고, 누군가에게는 불리하게</b> 전략적으로 설계됨<br/>
      → 제도가 누구에게 유리한지 보려면 그 안의 <b>세력 관계</b>와 <b>철학</b>을 봐야 한다
    </div>
<div class="hbox hbox-yellow">
      ★ 사회복지 정책의 역사는 <b>늘 정치의 관점</b>에서 바라봐야 한다
    </div>` },
          { icon: "🗣️", title: "소수파·다수파 보고서 — 현대적 해석",
            html: `<span class="tag tag-yellow">보수 vs 진보 관점</span>
<div class="hbox hbox-yellow" style="margin-bottom:10px">
      역사적 대립은 지금도 계속된다 — <b>보수(기준이 관점) vs 진보(아름이 관점)</b>
</div>
<table class="comp-table">
<tr><th>쟁점</th><th class="th-red">보수적 관점 (다수파)</th><th class="th-green">진보적 관점 (소수파)</th></tr>
<tr><td>복지 변화<br/>이유</td><td>근로자들의 떼쓰기 +<br/>정치인의 포퓰리즘</td><td>노동자 권리 투쟁 +<br/>사회조사의 과학적 증명</td></tr>
<tr><td>빈곤 원인</td><td>개인의 게으름·의지 부족</td><td>저임금·불리한 사회적 제도</td></tr>
<tr><td>복지 방식</td><td>선별적 복지</td><td>보편적 복지</td></tr>
</table>
<div class="sub">영국병(복지병) — 보수주의의 핵심 주장</div>
<div class="hbox hbox-red">
<b>마가렛 대처 수상</b>: "복지 과잉이 영국인을 게으르게 만들었다"<br/>
      → 이를 <b>영국병(복지병)</b>이라 부름 — 스핀햄랜드 실패 이후 형성된<br/>
      "복지가 게으름을 만든다"는 편견의 현대판
    </div>
<div class="hbox hbox-green" style="margin-top:8px">
<b>진보적 해석</b>: 복지국가의 발전은 노동자들의 권리 투쟁 + 부스·라운트리의<br/>
      사회조사가 빈곤의 사회구조적 원인을 <b>과학적으로 증명</b>한 결과
    </div>
<div class="hbox hbox-yellow" style="margin-top:8px">
      ★ 같은 역사를 보더라도 <b>어떤 철학·세력 관점</b>에서 해석하느냐에 따라 결론이 달라진다<br/>
      → 이것이 바로 <b>정치의 삼각형</b>이 작동하는 방식
    </div>` }
        ] },
      {
        num: '6강', name: "빈곤의 역사 총복습 — 4·5강 핵심 정리",
        cards: [
          { icon: "📚", title: "4~5강 핵심 키워드 총정리",
            html: `<span class="tag tag-blue">핵심 암기</span>
<table class="comp-table">
<tr><th>키워드</th><th>내용</th></tr>
<tr><td><b>노블리스 오블리제</b></td><td>귀족이 사회에 책임져야 한다 → 봉건시대 운명론적 빈곤관</td></tr>
<tr><td><b>구빈법 (빈민처벌법)</b></td><td>최초 국가 개입, 그러나 최소 지원·낙인·징벌의 성격</td></tr>
<tr><td><b>스핀햄랜드 제도</b></td><td>기본소득의 원형(칼 폴라니 「거대한 전환」) → 실패 → "복지가 게으름을 만든다"는 편견의 기원</td></tr>
<tr><td><b>원외구호 금지</b></td><td>신빈민법 원칙 ① — 구빈원 입소해야만 복지 제공</td></tr>
<tr><td><b>열등처우의 원칙</b></td><td>신빈민법 원칙 ② — 빈민은 열등한 존재 → 오늘날 선별복지 논리의 뿌리</td></tr>
<tr><td><b>러다이트·차티즘</b></td><td>노동자 권리 투쟁의 시작 → 복지국가의 토대</td></tr>
<tr><td><b>부스 (런던 30%)</b></td><td>귀족 출신이 사비로 조사 → 빈곤 = 사회구조 실증</td></tr>
<tr><td><b>소수파 보고서</b></td><td>베아트리체·시드니 웹 → 베버리지 리포트 → 보편복지</td></tr>
<tr><td><b>역사적 제도주의</b></td><td>세력→제도→정치 관계→제도 재형성 (순환)</td></tr>
<tr><td><b>전략적 선택성</b></td><td>제도는 중립적이지 않다 — 누군가에게 유리하게 설계됨</td></tr>
</table>` },
          { icon: "🔴🔵", title: "보수 vs 진보 관점 대립 — 기준이 vs 아름이",
            html: `<span class="tag tag-yellow">관점 비교</span>
<table class="comp-table">
<tr><th>관점</th><th class="th-red">기준이 엄마·아빠 (보수)</th><th class="th-green">아름이 아빠 (진보)</th></tr>
<tr><td>복지 변화 이유</td><td>근로자들의 떼쓰기 + 정치인의 포퓰리즘</td><td>노동자 권리 투쟁 + 사회조사의 결과</td></tr>
<tr><td>빈곤 원인</td><td>개인의 게으름·의지 부족</td><td>저임금·불리한 사회적 제도</td></tr>
<tr><td>복지 방식</td><td>선별적 복지</td><td>보편적 복지</td></tr>
<tr><td>역사적 대응</td><td>다수파 보고서 (신빈민법 강화)</td><td>소수파 보고서 (보편복지 토대)</td></tr>
</table>
<div class="hbox hbox-yellow">
      이 두 관점의 대립은 역사적으로 <b>소수파 보고서 vs 다수파 보고서</b>로 나타남<br/>
      오늘날에도 복지 논쟁의 핵심 축은 여전히 이 두 관점의 충돌
    </div>` },
          { icon: "🇬🇧", title: "영국병(복지병) 논쟁 & 6강 핵심 흐름 정리",
            html: `<div class="sub">영국병(복지병) 논쟁</div>
<div class="hbox hbox-red">
<b>마가렛 대처 수상</b>: "복지 과잉이 영국인을 게으르게 만들었다"<br/>
      → 이것이 바로 <b>스핀햄랜드 실패 이후</b> 형성된 "복지가 게으름을 만든다"는 편견의 현대판
    </div>
<ul class="pts red">
<li>보수 관점: 복지병(영국병) → 복지 축소 주장</li>
<li>진보 관점: 복지는 노동자 권리 투쟁의 결과 → 축소는 역사 후퇴</li>
</ul>
<div class="sub">6강 = 4강 + 5강 핵심 요약</div>
<table class="comp-table">
<tr><th>4강</th><th>5강</th></tr>
<tr><td>빈곤 3관점 (운명·개인·사회)</td><td>노동자 저항 운동 (러다이트→차티즘→노조→정당)</td></tr>
<tr><td>구빈법 → 스핀햄랜드 → 신빈민법</td><td>부스·라운트리 사회조사 (30% 빈민)</td></tr>
<tr><td>노블리스 오블리제</td><td>소수파 보고서 → 베버리지 리포트</td></tr>
<tr><td>부스·라운트리 사회조사 도입</td><td>정치의 삼각형 + 전략적 선택성</td></tr>
</table>
<div class="hbox hbox-green" style="margin-top:8px">
<b>★ 핵심 연결고리</b>:<br/>
      소수파 보고서 (베아트리체·시드니 웹) → 강의·교육으로 확산 → <b>베버리지 리포트 (1942)</b> → 영국 보편적 복지국가 탄생
    </div>` }
        ] },
      {
        num: '7강', name: "복지국가의 유형 — 국민의 집·가장의 집·연민의 집",
        cards: [
          { icon: "🧠", title: "결핍 심리 — 어떤 집에 사느냐가 마음을 결정한다",
            html: `<span class="tag tag-yellow">빈곤의 심리적 영향</span>
<div class="hbox hbox-yellow">
<b>"어떤 집에 살고 있느냐에 따라 시민들의 마음이 달라진다. 국가도 마찬가지다."</b>
</div>
<div class="sub">계층별 식사 후 반응</div>
<table class="comp-table">
<tr><th>계층</th><th>반응</th><th>초점</th></tr>
<tr><td>중산층</td><td>"맛있게 먹었어"</td><td>맛에 집중</td></tr>
<tr><td>상류층</td><td>"접시가 예쁘다, 뷰가 멋있다"</td><td>환경·문화에 집중</td></tr>
<tr><td>빈곤층</td><td>"배부르다, 한 아름 배불러"</td><td>충족(결핍의 역설)에 집중</td></tr>
</table>
<div class="sub">짤짤이 순례 &amp; 강아지 비유</div>
<ul class="pts red">
<li><b>짤짤이 순례</b>: 빈곤 어르신들이 자선단체의 밥을 먹기 위해 지하철로 순례하는 것</li>
<li>세 끼를 다 줘도 배부른 상태에서 계속 먹는 이유: <b>"있을 때 먹어둬야 한다"는 결핍 심리</b></li>
</ul>
<table class="comp-table">
<tr><th>강아지 상태</th><th>밥을 주면</th></tr>
<tr><td>평소 밥을 많이 받는 강아지</td><td>먹고 싶은 만큼만 먹고 멈춤</td></tr>
<tr><td>평소 밥을 못 받는 강아지</td><td>배부른 지 모르고 계속 먹음</td></tr>
</table>
<div class="hbox hbox-red">
<b>결핍의 내면화</b>: 빈곤한 환경이 지속되면 뇌와 행동 패턴 자체가 바뀜<br/>
      → 기준이 엄마의 지하철 빈 자리 달려가기, 부동산 욕심도 같은 맥락
    </div>` },
          { icon: "🏠", title: "에스핑 앤더슨의 3가지 복지국가 유형",
            html: `<span class="tag tag-blue">핵심 암기</span>
<table class="comp-table">
<tr><th>유형</th><th>별칭</th><th>이념</th><th>특징</th><th>대표 국가</th></tr>
<tr><td><b>사회민주주의</b></td><td>국민의 집</td><td>사민주의</td><td>보편 보장, 국가 적극 개입</td><td>북유럽</td></tr>
<tr><td><b>조합주의</b></td><td>가장의 집</td><td>보수주의</td><td>가족·아버지 중심, 사회보험 발달</td><td>독일·프랑스</td></tr>
<tr><td><b>자유주의</b></td><td>연민의 집</td><td>자유주의</td><td>개인·시장 책임, 선별 지원</td><td>미국·영국</td></tr>
</table>
<div class="sub">탈상품화 vs 계층화 수준 비교</div>
<table class="comp-table">
<tr><th>유형</th><th>탈상품화</th><th>계층화</th></tr>
<tr><td>사회민주주의</td><td class="ok"><b>높음</b></td><td class="ok">낮음 (평등)</td></tr>
<tr><td>조합주의</td><td>중간</td><td>중간</td></tr>
<tr><td>자유주의</td><td class="no"><b>낮음</b></td><td class="no">높음 (불평등)</td></tr>
</table>
<div class="hbox hbox-purple">
<b>"철학이 다르면 정책이 다르고, 정책이 다르면 시민들의 삶이 달라진다"</b>
</div>` },
          { icon: "🏛️", title: "비스마르크 & 국민의 집",
            html: `<div class="sub">비스마르크 (조합주의 복지국가)</div>
<ul class="pts">
<li><b>온정적 가부장주의</b>: 가족을 책임져야 한다는 의식 → 백성 책임으로 확장</li>
<li><b>브레드위너(Breadwinner)</b>: 빵 벌어오는 아버지 지원에 집중</li>
<li>표준 가족 모델 (아버지 생계·어머니 가사) 중심 복지 설계</li>
</ul>
<div class="sub">페르알빈 한손 총리 (스웨덴 복지국가의 아버지)</div>
<div class="quote">"훌륭한 가족은 어떤 구성원도 특별대우하거나 천대하지 않는다. 특권을 가진 자와 천대받은 자, 부자와 빈자로 갈라놓은 모든 사회경제적 장벽을 철폐한다."</div>
<ul class="pts green">
<li><b>에를란데르 총리</b>: 한손 후임, 23년 집권 → 퇴임 후 살 집도 없었음 → 시민들이 통나무집 마련</li>
<li>부인이 총리 볼펜을 국가에 반납 — "이것은 국가의 재산"</li>
</ul>
<div class="sub">라떼 파파 (Latte Papa)</div>
<ul class="pts">
<li>북유럽 육아휴직 남성 — 한 손엔 라떼, 한 손엔 유모차</li>
<li>남성이 90일 이상 휴직 시 추가 지원금 지급</li>
<li><b>아이 기르기 좋은 나라 = 여성이 살기 좋은 나라</b>: 스웨덴·핀란드·덴마크</li>
</ul>` },
          { icon: "🏥", title: "미국 의료 & 한국 노인 현실",
            html: `<div class="sub">캐나다 복지 시스템</div>
<ul class="pts green">
<li>"캐나다의 총리는 장남의 역할을 한다" — 월 최소 150만 원 생활비 지원</li>
<li>의료 무상 제공, 치매·돌봄은 정부가 책임</li>
</ul>
<div class="sub">미국 의료 시스템 (연민의 집의 현실)</div>
<table class="comp-table">
<tr><th>항목</th><th>내용</th></tr>
<tr><td>기반</td><td>민간보험 중심 → 미가입자 약 5천만 명</td></tr>
<tr><td>제왕절개</td><td><b>4,600만 원</b></td></tr>
<tr><td>중풍 응급</td><td><b>1억 5천만 원</b></td></tr>
<tr><td>오바마 케어</td><td>기업·공화당의 반대로 유명무실화</td></tr>
</table>
<div class="sub">한국 노인 빈곤 실태</div>
<table class="comp-table">
<tr><th>지표</th><th>내용</th></tr>
<tr><td>노인 빈곤율</td><td class="no">OECD 압도적 1위</td></tr>
<tr><td>노인 자살률</td><td class="no">OECD 압도적 1위 (평균의 3배)</td></tr>
<tr><td>2025년</td><td>초고령사회 (노인 20% 초과)</td></tr>
<tr><td>2047년</td><td>노인 50% 육박 예상</td></tr>
</table>` }
        ] },
      {
        num: '8강', name: "사회복지 급여·전달체계·재원",
        cards: [
          { icon: "💰", title: "사회복지 급여의 종류",
            html: `<span class="tag tag-blue">핵심 암기</span>
<div class="sub">물질적 급여 3가지</div>
<table class="comp-table">
<tr><th>종류</th><th>내용</th><th>장점</th><th>단점</th></tr>
<tr><td><b>현금</b></td><td>돈으로 직접 지급 (아동수당 등)</td><td>수급자 자율성·선택권</td><td>의도치 않은 용도 사용</td></tr>
<tr><td><b>현물</b></td><td>물건·서비스 직접 제공</td><td>특정 욕구에 정확히 대응</td><td>행정비용 높음, 선택 제한</td></tr>
<tr><td><b>바우처</b></td><td>특정 용도 현금성 증서</td><td>현금+현물의 절충</td><td>가맹점 제한, 낙인감</td></tr>
</table>
<div class="sub">비물질적 급여 2가지</div>
<table class="comp-table">
<tr><th>종류</th><th>내용</th><th>예시</th></tr>
<tr><td><b>권력</b></td><td>운영·의사결정 참여 권한</td><td>노인복지관 운영위원회</td></tr>
<tr><td><b>기회</b></td><td>참여·고용의 기회 제공</td><td>장애인 고용할당제, 여성 비례대표 50%</td></tr>
</table>
<div class="hbox hbox-blue">
      사회복지 = 현금·현물을 주는 것을 넘어 <b>권력과 기회</b>를 주는 것까지 포함
    </div>` },
          { icon: "🏷️", title: "낙인감(Stigma) & 선배 시민",
            html: `<div class="sub">낙인감 (Stigma)</div>
<ul class="pts red">
<li>어원: 노예에게 인두로 찍던 낙인 → 수급자임이 드러날 때 느끼는 수치심</li>
<li>아동 급식 카드: 기초수급자임이 드러나 → 아이들이 밥 먹는 것 자체를 거부</li>
<li>역사적 기원: 신빈민법의 <b>열등처우 원칙</b></li>
<li><span class="ok"><b>보편복지 → 낙인감 없음</b></span> / <span class="no"><b>선별복지 → 낙인감 유발</b></span></li>
</ul>
<div class="sub">선배 시민 개념</div>
<table class="comp-table">
<tr><th>호칭</th><th>이미지</th></tr>
<tr><td>늙은이</td><td>체념·비하 (부정적)</td></tr>
<tr><td>어르신</td><td>존경의 대상 (거리감)</td></tr>
<tr><td class="ok"><b>선배 시민</b></td><td>권리·의무 가진 능동적 시민 ★</td></tr>
</table>
<ul class="pts green" style="margin-top:8px">
<li>청소년 = <b>후배 시민</b> / 노인 = <b>선배 시민</b></li>
<li>선만세 = 선배 시민이 만들어가는 세상</li>
</ul>` },
          { icon: "🏢", title: "복지관 3대 기능 & 재원",
            html: `<div class="sub">복지관 3대 기능</div>
<table class="comp-table">
<tr><th>기능</th><th>내용</th></tr>
<tr><td>① 서비스 전달</td><td>현금·현물·바우처 등 급여를 필요한 사람에게 전달</td></tr>
<tr><td>② 지역 조직화</td><td>지역 주민들을 조직하여 지역사회 변화 촉진</td></tr>
<tr><td>③ 사례 관리</td><td>위험에 처한 개인 발굴·지속 관리 (세 모녀 자살 사건 등)</td></tr>
</table>
<div class="sub">재원 — 소득이전의 정치</div>
<table class="comp-table">
<tr><th>방식</th><th>내용</th><th>이념</th></tr>
<tr><td><b>누진세</b></td><td>고소득자에게 더 많이 걷어 재분배 (소득세·종부세)</td><td>사회민주주의</td></tr>
<tr><td><b>일률적 세금</b></td><td>부가가치세처럼 모두에게 동일하게 부과</td><td>자유주의</td></tr>
</table>
<div class="sub">사회보장이 경제에 유익한 이유</div>
<div class="badge-row">
<span class="badge badge-green">노동력 재생산</span>
<span class="badge badge-blue">유효수요 창출</span>
<span class="badge badge-purple">사회통합</span>
<span class="badge badge-yellow">효율성</span>
</div>
<div class="hbox hbox-green" style="margin-top:8px">
      미국(시장 의료) vs 영국(보편 의료) → 1인당 의료 비용은 <b>미국이 더 높음</b> → 보편의료가 더 효율적
    </div>` },
          { icon: "🔄", title: "클라이언트 → 시민: 개념의 변화",
            html: `<span class="tag tag-green">관점 전환</span>
<table class="comp-table">
<tr><th>시기</th><th>명칭</th><th>의미</th></tr>
<tr><td>전통적</td><td>클라이언트 (Client)</td><td>남에게 의존해서 사는 사람 → 수동적 수혜자</td></tr>
<tr><td>민영화 시대</td><td>고객·의뢰인</td><td>시장에서 서비스를 구매하는 소비자</td></tr>
<tr><td class="ok"><b>현대</b></td><td><b>지역 주민·시민</b></td><td>권리를 가진 능동적 공동체 구성원</td></tr>
</table>
<div class="hbox hbox-blue">
      클라이언트 → 시민 전환의 의미:<br/>
      "불쌍한 사람 돕기"에서 <b>"모든 시민이 인간답게 사는 것"</b>으로
    </div>
<div class="sub">범칙금 소득비례 제도 (유럽)</div>
<ul class="pts">
<li>소득에 따라 범칙금을 차등 부과 → <b>실질적 평등</b></li>
<li>부자에게 1만 원 vs 가난한 사람에게 1만 원은 다른 의미 → 소득비례 부과가 공정</li>
</ul>` }
        ] },
      {
        num: '9강', name: "사회보험 제도 — 산재·고용·건강·연금·장기요양",
        cards: [
          { icon: "⛑️", title: "5대 사회보험 개요",
            html: `<span class="tag tag-blue">핵심 암기</span>
<table class="comp-table">
<tr><th>보험</th><th>도입</th><th>대상 위험</th></tr>
<tr><td><b>산재보험</b></td><td>가장 먼저</td><td>업무상 사고·질병</td></tr>
<tr><td><b>건강보험</b></td><td>1963년 도입, 2000년 통합</td><td>질병·의료비</td></tr>
<tr><td><b>국민연금</b></td><td>1988년</td><td>노령·장애·사망</td></tr>
<tr><td><b>고용보험</b></td><td>—</td><td>실업</td></tr>
<tr><td><b>장기요양보험</b></td><td>—</td><td>노인 돌봄</td></tr>
</table>
<div class="sub">사회보험 vs 민간보험</div>
<table class="comp-table">
<tr><th></th><th>사회보험</th><th>민간보험</th></tr>
<tr><td>가입</td><td><b>강제</b></td><td>임의</td></tr>
<tr><td>목적</td><td>비영리</td><td>영리</td></tr>
<tr><td>규모</td><td>대규모 (규모의 경제)</td><td>소규모</td></tr>
</table>` },
          { icon: "🏗️", title: "산재보험",
            html: `<span class="tag tag-red">OECD 1위</span>
<table class="comp-table">
<tr><th>지표</th><th>내용</th></tr>
<tr><td>연간 사망</td><td>2,000명 이상 (재해+질병)</td></tr>
<tr><td>산재 사망률</td><td class="no"><b>OECD 압도적 1위</b> (영국의 20배 이상)</td></tr>
<tr><td>재범률</td><td><b>97%</b> (같은 사업장에서 반복 발생)</td></tr>
<tr><td>한국 벌금</td><td>산재 사망 시 약 430만 원</td></tr>
<tr><td>영국 벌금</td><td><b>7억 원 이상</b> + 기업살인죄 적용</td></tr>
</table>
<ul class="pts" style="margin-top:10px">
<li><b>공상처리</b>: 산재를 합의금으로 종결 → 기업 부담 → 국민 의료보험 부담으로 전가</li>
<li><b>무과실책임주의</b>: 사고 발생 시 잘잘못 불문, 보험으로 처리</li>
<li>사회보험 중 <b>가장 먼저 도입</b> (노동자·기업주·정부 모두 필요성 합의)</li>
</ul>
<div class="sub">주요 산재 사례</div>
<ul class="pts red">
<li><b>이민호 군</b>: 실습 중 컨베이어 벨트 협착 (2인 1조 규정 미준수)</li>
<li><b>구의역 스크린도어</b>: 19세 청년 혼자 작업 중 사망</li>
<li><b>김용균 씨법</b> 발의 → 산재 예방 강화 입법</li>
</ul>` },
          { icon: "💼", title: "고용보험 & 사각지대",
            html: `<ul class="pts">
<li>한국: 실업보험 대신 <b>고용보험</b> (재취업 연계 강조)</li>
<li>2009년 쌍용차 해고 사건: "해고는 살인이다" → 해고 노동자·가족 30여 명 자살</li>
</ul>
<div class="sub">고용보험 사각지대 — 특수고용직</div>
<div class="badge-row">
<span class="badge badge-red">보험설계사</span>
<span class="badge badge-red">학습지 교사</span>
<span class="badge badge-red">택배기사</span>
<span class="badge badge-red">대리운전기사</span>
<span class="badge badge-red">배달라이더</span>
</div>
<div class="hbox hbox-red">
      개인사업자로 분류 → 고용보험 적용 안 됨 / 비정규직 고용보험 가입률 약 40%
    </div>
<div class="hbox hbox-green" style="margin-top:6px">
      해결 방향: <b>전 국민 고용보험</b> 도입 (사업소득세와 보험료 연동)
    </div>` },
          { icon: "🏥", title: "국민건강보험 & 국민연금",
            html: `<div class="sub">국민건강보험</div>
<ul class="pts">
<li>강제 가입, 국가+기업(절반)+개인 공동 부담</li>
<li>유럽(완전 탈상품화)과 미국(완전 시장) 사이의 중간형</li>
</ul>
<table class="comp-table">
<tr><th>항목</th><th>한국</th><th>미국</th></tr>
<tr><td>감기</td><td>보험으로 저렴</td><td>비용 부담으로 그냥 버팀</td></tr>
<tr><td>제왕절개</td><td>보험 적용</td><td>4,600만 원</td></tr>
<tr><td>손가락 봉합</td><td>보험 적용</td><td>1개당 1,600만~7,500만 원</td></tr>
</table>
<div class="sub">국민연금</div>
<table class="comp-table">
<tr><th>항목</th><th>내용</th></tr>
<tr><td>도입</td><td>1988년</td></tr>
<tr><td>소득 대체율</td><td>40% (40년 가입 기준)</td></tr>
<tr><td>실질 대체율</td><td><b>약 20%</b> (평균 가입 기간 20년이기 때문)</td></tr>
<tr><td>수급 현황</td><td>78%가 월 50만 원 미만 ("용돈 연금" 비판)</td></tr>
</table>
<ul class="pts green" style="margin-top:8px">
<li><b>임계장 이야기</b>: 공기업 퇴직 후에도 산재 4번 → 국민연금 한계 + 사회보장 미흡</li>
<li>임계장 = <b>임</b>시<b>계</b>약직 노인<b>장</b></li>
</ul>` },
          { icon: "🏡", title: "장기요양보험",
            html: `<span class="tag tag-green">노인 돌봄을 권리로</span>
<div class="hbox hbox-green">
      노령·질환으로 돌봄이 필요한 사람을 지원하는 보험<br/>
<b>돌봄 = 효자가 하는 것 → 시민이 정부에게 권리로 요구하는 것</b>
</div>
<ul class="pts">
<li>요양원 입소 시 <b>등급(1~2등급) 판정</b> 필요</li>
<li><b>국민연금 한계(실질 대체율 20%)</b>와 연결 → 노후 소득 부족 → 장기요양의 필요성 증가</li>
</ul>
<div class="sub">한국 요양원의 문제점</div>
<ul class="pts red">
<li>요양원 <b>98%가 민간(영리) 운영</b> → 수익 목적</li>
<li>인력 부족, 허위 청구, 노인을 <b>통제·관리의 대상</b>으로 취급</li>
<li>국가 운영 요양원 거의 없음</li>
</ul>
<div class="sub">연결 흐름</div>
<div class="flow">
<span class="flow-item red">임계장 이야기</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">국민연금 한계 (실질 20%)</span>
<span class="flow-arrow">→</span>
<span class="flow-item green">장기요양보험 필요성</span>
<span class="flow-arrow">→</span>
<span class="flow-item">효자가 아닌 시민의 권리</span>
</div>` }
        ] },
      {
        num: '10강', name: "시민, 노인, 여성 — 사회복지의 관점과 실천",
        cards: [
          { icon: "⚖️", title: "권위 vs 권위주의",
            html: `<span class="tag tag-green">핵심 개념</span>
<div class="hbox hbox-blue" style="margin-bottom:10px">
      사회복지 실천에서 전문가와 대상자의 관계를 결정하는 핵심 개념
    </div>
<table class="comp-table">
<tr><th></th><th class="th-green">권위적 (Authoritative)</th><th class="th-red">권위주의적 (Authoritarian)</th></tr>
<tr><td>의미</td><td>인정받는 전문성·능력 기반 영향력</td><td>지위·권력을 이용한 억압·통제</td></tr>
<tr><td>관계</td><td>소통·대화·합의</td><td>일방적 명령·복종 요구</td></tr>
<tr><td>양육 방식</td><td>권위적·민주적 양육<br/><small style="color:var(--muted)">(아이와 소통)</small></td><td>권위주의적·독재적 양육<br/><small style="color:var(--muted)">(억압·통제)</small></td></tr>
<tr><td>사회복지</td><td>클라이언트와 파트너 관계</td><td>시혜자·수혜자 관계</td></tr>
</table>
<div class="sub">바움린드(Baumrind)의 양육 유형 ★</div>
<div class="hbox hbox-yellow" style="margin-bottom:8px;font-size:.83em">
<b>다이애나 바움린드</b>: 아동발달 전문가, 양육 유형을 4가지로 분류
    </div>
<table class="comp-table">
<tr><th>유형</th><th>내용</th><th>결과</th></tr>
<tr><td class="ok"><b>권위적(민주적)</b></td><td>소통·애정·명확한 규칙</td><td>자존감 높은 아이</td></tr>
<tr><td class="no"><b>권위주의적(독재적)</b></td><td>애정 없이 통제·억압</td><td>복종하지만 창의성·자존감 낮음</td></tr>
<tr><td>허용적</td><td>통제 없이 애정만</td><td>자율성 부재</td></tr>
<tr><td>방임적</td><td>애정도 통제도 없음</td><td>다양한 문제 발생</td></tr>
</table>` },
          { icon: "🏫", title: "존 듀이 — 시민성 교육",
            html: `<span class="tag tag-blue">교육 철학</span>
<div class="hbox hbox-blue">
<b>존 듀이(John Dewey)</b>: 교육학자, 민주주의 교육 철학<br/>
      "학교는 <b>시민성 교육</b>을 해야 한다"
    </div>
<ul class="pts" style="margin-top:10px">
<li>시민성 교육 = 한 인간이고 권리를 가진 <b>시민</b>임을 학교에서부터 가르쳐야 함</li>
<li>현실 비판: 대학 입시 준비만 강조 → 시민으로서 권리·의식 교육 부재</li>
</ul>
<div class="hbox hbox-yellow" style="margin-top:8px">
<b>"교복 입은 시민"</b><br/>
      학교 앞에서 인권이 멈추어서는 안 됨<br/>
      → 학생도 교복을 입고 있는 동안 시민의 권리를 온전히 누려야 한다
    </div>` },
          { icon: "👩‍🍳", title: "가사노동 = 그림자 노동",
            html: `<span class="tag tag-purple">핵심 개념</span>
<div class="hbox hbox-red" style="margin-bottom:10px">
<b>"여자들이 집에서 논다는 것은 새빨간 거짓말이다"</b>
</div>
<div class="sub">인클로저 운동 → 1+1 논리</div>
<div class="flow">
<span class="flow-item">인클로저 운동</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">공유지 사유화·농민 추방</span>
<span class="flow-arrow">→</span>
<span class="flow-item">노동자 고용</span>
</div>
<div class="hbox hbox-purple" style="margin-top:10px">
<b>1+1 논리</b>: 자본가가 노동자 1명을 고용할 때 사실상 <b>주부 1명</b>도 함께 고용하는 것<br/><br/>
      노동자가 공장에서 일하려면 → 체력 비축이 필요 → 먹고 쉬고 자야 함<br/>
      → 이를 가능케 하는 것 = 주부의 가사노동<br/>
      ∴ 자본가는 노동자 1명 + 주부 1명 = <b>1+1을 착취</b>
</div>
<div class="sub">그림자 노동 (Shadow Work)</div>
<table class="comp-table">
<tr><th>개념</th><th>내용</th></tr>
<tr><td><b>그림자 노동·보이지 않는 노동</b></td><td>임금을 받지 않아 가치가 인정되지 않는 가사노동</td></tr>
<tr><td><b>돈을 주지 않는 이유</b></td><td>노동으로 인정하면 임금을 지급해야 하기 때문</td></tr>
<tr><td><b>결과</b></td><td>주부 = 집에서 노는 사람이라는 <b>거짓말</b> 탄생</td></tr>
</table>
<div class="sub">사회임금 논의</div>
<div class="hbox hbox-green">
      가사노동을 노동으로 인정한다면<br/>
      → 남편·자본가·사회가 <b>사회임금</b>을 지급해야 함<br/>
      → 사회복지에 대한 <b>상상력이 달라짐</b>
</div>` },
          { icon: "👴", title: "선배시민론",
            html: `<span class="tag tag-green">핵심 이론 ★★</span>
<div class="hbox hbox-green" style="margin-bottom:10px">
      노인을 시민으로, 공동체 변화의 <b>능동적 주체</b>로 바라보는 이론
    </div>
<div class="sub">노인 호칭 비교</div>
<table class="comp-table">
<tr><th>호칭</th><th>이미지</th><th>한계</th></tr>
<tr><td>늙은이</td><td>체념·돌봄의 대상</td><td>"늘 그러니" (체념)</td></tr>
<tr><td>어르신</td><td>존경·권위</td><td>거리감·격리된 느낌</td></tr>
<tr><td class="ok"><b>선배 시민</b></td><td>권리·의무를 가진 능동적 시민</td><td class="ok">★ 없음</td></tr>
</table>
<div class="sub">학문적 근거</div>
<ul class="pts">
<li>영어 <b>Senior Citizen</b>(시니어 시티즌)에서 출발 → 보통 명사</li>
<li>사회과학적 의미 부여: 시민으로서의 권리를 요구하는 <b>능동적 주체</b></li>
<li><b>한국노인복지관협회</b>와 공동으로 <b>선배시민대학</b> 프로그램 운영</li>
</ul>
<div class="sub">선배 시민의 4가지 권리</div>
<div class="badge-row">
<span class="badge badge-blue">배고프지 않을 권리</span>
<span class="badge badge-green">잘 아플 권리</span>
<span class="badge badge-purple">잘 늙을 권리</span>
<span class="badge badge-yellow">집에 있을 권리</span>
</div>
<div class="sub">선배 시민 실천 사례 ★</div>
<table class="comp-table">
<tr><th>사례</th><th>내용</th></tr>
<tr><td><b>인천 노인복지관</b></td><td>할머니들 → 청소년과 함께 꽃밭 가꾸기 → 시의회에 법안·예산 반영 요구 → 노인 자문위원</td></tr>
<tr><td><b>성남시 바리스타</b></td><td>커피 자격증 취득 → 대학생 시험 기간에 "후배 시민 응원" 커피 배달 → 한 달에 한 번 사회 토론</td></tr>
<tr><td><b>진천군 선아메</b></td><td>무분별한 호텔 건설 반대 → 조례 검토 및 주민 대응</td></tr>
</table>
<div class="hbox hbox-blue" style="margin-top:8px">
      선배 시민이 참여했을 때 노인들의 변화:<br/>
<b>"드디어 내가 돌봄의 대상에서 돌봄의 주체가 됐다"</b><br/>
<b>"내가 비로소 의미 있는 존재라는 것을 알게 됐다"</b>
</div>` },
          { icon: "🤝", title: "자원봉사 유형 & 나눔의 두 단계",
            html: `<span class="tag tag-yellow">비교 개념</span>
<div class="hbox hbox-yellow" style="margin-bottom:10px">
<b>"자원봉사에도 철학이 있다"</b>
</div>
<div class="sub">자원봉사의 두 가지 유형 ★★</div>
<table class="comp-table">
<tr><th></th><th class="th-red">시혜형 (자선형)</th><th class="th-green">권리형</th></tr>
<tr><td>별칭</td><td>자선형 자원봉사</td><td>권리형 자원봉사</td></tr>
<tr><td>관점</td><td>개인책임론</td><td>사회책임론</td></tr>
<tr><td>내용</td><td>성공한 사람이 실패한 사람에게 베푸는 은전<br/><small style="color:var(--muted)">(노블리스 오블리주)</small></td><td>불쌍한 사람이 <b>생기지 않도록</b> 사회 구조를 바꾸는 시민 참여</td></tr>
</table>
<div class="sub">나눔의 두 단계 ★</div>
<table class="comp-table">
<tr><th>단계</th><th>내용</th></tr>
<tr><td><b>나눔 1.0</b></td><td>불쌍한 사람에게 가진 것을 나누어주는 것 (물질적 나눔)</td></tr>
<tr><td><b>나눔 2.0</b></td><td>불쌍한 사람이 <b>생기지 않도록</b> 하는 것 (권력을 나눔 → 구조 변화)</td></tr>
</table>
<div class="hbox hbox-green" style="margin-top:8px">
      나눔 1.0 → 2.0: 개인에게 물질을 주는 것에서<br/>
<b>구조를 바꾸는 힘(권력)을 나누는 것</b>으로 사회복지의 상상력이 확장된다
    </div>` }
        ] },
      {
        num: '11강', name: "사회복지 실천 — 오드리햇번형 vs 헬렌켈러형, COS vs 인보관 운동",
        cards: [
          { icon: "🌟", title: "오드리햇번형 vs 헬렌켈러형",
            html: `<span class="tag tag-purple">핵심 비교 ★★</span>
<div class="sub">오드리 햇번 — 자선형 실천의 상징</div>
<ul class="pts">
<li>유니세프 친선대사 (연봉 1달러) → 아프리카·아시아 빈곤 아동 지원</li>
<li>암 투병 중에도 소말리아 봉사활동 (1992년)</li>
<li><span class="no">한계</span>: 아프리카의 구조적 불평등(제국주의적 수탈)은 건드리지 못함<br/>
        → 불쌍한 사람을 돕지만, 불쌍한 사람이 생기는 <b>구조를 바꾸지는 못함</b></li>
</ul>
<div class="sub">헬렌 켈러 — 사회운동가형 실천</div>
<ul class="pts green">
<li>인생 전반: 장애 극복에 헌신 → 인생 후반: <b>장애를 만드는 사회 시스템 개선</b>에 헌신</li>
<li>여성 참정권 운동 / 노동권 운동 / 반전운동 / 구조적 불평등 저항운동</li>
</ul>
<div class="quote">
      헬렌 켈러: "나는 사회운동을 한 헬렌 켈러가 좋다. 장애를 극복한 헬렌 켈러는 잊어줬으면 좋겠다."<br/>
<b>"나를 보고 누구나 노력하면 된다고 생각할까 봐 두렵다"</b>
</div>
<div class="sub">두 가지 실천 유형 비교</div>
<table class="comp-table">
<tr><th></th><th class="th-red">오드리 햇번형</th><th class="th-green">헬렌 켈러형</th></tr>
<tr><td>별칭</td><td>자선형 자원봉사</td><td>권리형 자원봉사</td></tr>
<tr><td>관점</td><td>불쌍한 사람을 도움</td><td>불쌍한 사람이 생기는 구조를 바꿈</td></tr>
<tr><td>접근</td><td>개인적 문제 → 개인 지원</td><td>구조적 문제 → 사회 변화</td></tr>
<tr><td>실천</td><td>현금·현물 제공, 봉사</td><td>정치 참여, 권력관계 변화</td></tr>
<tr><td>한계</td><td>구조적 문제에 침묵</td><td>즉각적 도움이 부족할 수 있음</td></tr>
</table>
<div class="hbox hbox-yellow" style="margin-top:8px">
      ★ 두 가지 모두 장단점이 있으나, <b>보다 근본적인 것은 헬렌 켈러형</b>
</div>` },
          { icon: "💰", title: "저커버그 기부 비판 — 자선의 한계",
            html: `<span class="tag tag-red">핵심 비판 ★★</span>
<div class="hbox hbox-blue" style="margin-bottom:10px">
      저커버그(Facebook 창시자)가 딸 탄생을 기념해 <b>52조 원</b> 기부 선언<br/>
      → 미담처럼 보이지만 세 가지 치명적 문제가 있다
    </div>
<table class="comp-table">
<tr><th>번호</th><th>문제</th><th>내용</th></tr>
<tr><td>①</td><td><b>세금 회피</b></td><td>재단 기부 형태로 내야 할 세금이 면제됨<br/>→ 사회복지에 쓰여야 할 공공 재원 감소</td></tr>
<tr><td>②</td><td><b>마케팅 도구</b></td><td>회사의 이미지 쇄신·마케팅으로 활용<br/>→ 경제적·사회적 영향력을 동시에 획득</td></tr>
<tr><td>③</td><td><b>선택적 지원</b></td><td>기부자 입맛에 맞는 것만 지원<br/>→ 노동운동·민주시민 교육에 요청하면 <b>100% 거부</b></td></tr>
</table>
<div class="hbox hbox-red" style="margin-top:8px">
<b>결론</b>: 자선·기부는 <b>자기 방식으로 세상을 설계</b>하는 행위<br/>
      → 진정한 변화는 세금으로 걷혀 <b>공적 복지</b>에 사용되는 것
    </div>` },
          { icon: "🏘️", title: "COS vs 인보관 운동",
            html: `<span class="tag tag-blue">핵심 비교 ★★</span>
<div class="sub">COS — 자선조직협회 (Charity Organization Society)</div>
<ul class="pts red">
<li>상류층 부인들이 빵 바구니를 들고 빈민 지역을 방문</li>
<li><b>우애방문단(Friendly Visitor)</b>: 친절하게 방문하여 도움을 주고 돌아감</li>
<li>불쌍한 사람을 <b>시혜의 대상</b>으로 봄 — 출발점: 노블리스 오블리제</li>
</ul>
<div class="sub">인보관 운동 — Settlement House Movement</div>
<ul class="pts green">
<li><b>바넷(Barnett) 목사</b>가 옥스퍼드·케임브리지 학생들을 이끌고 빈민 지역에 <b>정착(Settlement)</b></li>
<li><b>토인비(Toynbee)</b>: 20대 시간강사로 밤낮 가리지 않고 활동 → 과로로 사망</li>
<li>그를 기리는 <b>토인비 홀(Toynbee Hall)</b> 설립</li>
<li>인보관 = <b>사회과학 실험실</b> 역할 → 교육·조직화·협동조합·노동조합 결성</li>
<li>오늘날 <b>복지관 모델의 원형</b></li>
</ul>
<div class="sub">비교표</div>
<table class="comp-table">
<tr><th></th><th class="th-red">COS (자선조직협회)</th><th class="th-green">인보관 운동 (Settlement House)</th></tr>
<tr><td>방식</td><td>방문 후 귀환</td><td>빈민 지역에 <b>정착</b></td></tr>
<tr><td>관계</td><td>시혜자 - 수혜자</td><td>함께하는 동료</td></tr>
<tr><td>철학</td><td>개인 책임론</td><td>사회 구조 책임론</td></tr>
<tr><td>실천</td><td>빵·물품 제공</td><td>교육·조직·정책 변화</td></tr>
</table>` },
          { icon: "🔬", title: "잔여적 vs 제도적 실천",
            html: `<span class="tag tag-cyan">실천 이론 ★★</span>
<table class="comp-table">
<tr><th></th><th class="th-blue">잔여적(자선적) 실천</th><th class="th-green">제도적 실천</th></tr>
<tr><td>이념</td><td>자유주의</td><td>사회민주주의</td></tr>
<tr><td>문제 원인</td><td>개인</td><td>구조·권력</td></tr>
<tr><td>실천 이론</td><td>정신역동 모델<br/>강점 모델, 생태 모델</td><td>푸코의 권력론<br/>알린스키의 조직론<br/>프레이리의 교육론</td></tr>
<tr><td>실천 기술</td><td>심리치료, 사례관리, 상담</td><td>권력관계 변화<br/>지역사회 조직화</td></tr>
<tr><td>지지</td><td>정서적·가족적 지지</td><td>사회적 지지, 권력 부여</td></tr>
</table>
<div class="sub">힐링(Healing) vs 필링(Peeling) ★</div>
<table class="comp-table">
<tr><th>개념</th><th>내용</th></tr>
<tr><td><b>힐링 (Healing)</b></td><td>상처받은 개인을 위로·치유 → 구조는 그대로 → 일시적 위로</td></tr>
<tr><td><b>필링 (Peeling)</b></td><td>문제의 껍질을 벗겨 구조적 원인을 드러냄 → 근본적 변화 추구</td></tr>
</table>
<div class="hbox hbox-yellow" style="margin-top:8px">
<b>인디언의 비유</b>: 말을 달리다 멈추는 이유 — "내 영혼이 쫓아오지 못할까 봐"<br/>
      힐링은 중요하지만, <b>구조가 바뀌지 않으면 다음날 또 같은 문제가 반복</b>됨
    </div>` },
          { icon: "⚖️", title: "사정(Assessment) & 세일즈맨의 죽음",
            html: `<span class="tag tag-yellow">핵심 개념 ★★</span>
<div class="sub">사정(Assessment) — 관점에 따라 달라지는 실천</div>
<div class="hbox hbox-blue" style="margin-bottom:10px">
      사회복지 실천에서 <b>사정(문제 원인 판단) → 목표 설정 → 평가</b>의 흐름<br/>
      문제 원인을 <b>어떻게 보느냐</b>에 따라 실천 방법이 완전히 달라진다
    </div>
<table class="comp-table">
<tr><th>사정 관점</th><th>원인 판단</th><th>실천 방법</th></tr>
<tr><td><b>개인 책임</b></td><td>심리적·정서적 문제</td><td>정서적 지지, 상담, 심리치료</td></tr>
<tr><td><b>구조 책임</b></td><td>사회적·제도적 문제</td><td>사회적 지지, 권력 부여, 구조 변화</td></tr>
</table>
<div class="sub">세일즈맨의 죽음 (아서 밀러) — 자살의 사회적 해석 ★</div>
<table class="comp-table">
<tr><th>인물</th><th>내용</th></tr>
<tr><td><b>윌리 (아버지)</b></td><td>산업화 시대 세일즈맨 — "열심히 살면 성공한다"고 믿음<br/>아들을 이해 못하고 "게으름" 탓으로 돌림 → 해고 후 자살(보험금 남김)</td></tr>
<tr><td><b>비프 (아들)</b></td><td>대공황 이후 시대 — 아무리 노력해도 1달러짜리 일자리</td></tr>
</table>
<div class="hbox hbox-red" style="margin-top:8px">
<b>자살의 두 가지 해석</b><br/>
      · 개인 해석: 나약하고 게으른 자의 선택<br/>
      · <b>사회 해석: 구조적 압박(해고·빈곤·불평등)으로 인한 사회적 타살</b>
</div>` }
        ] },
      {
        num: '12강', name: "한국적 민주주의 — 반공주의·발전주의·신자유주의 공정",
        cards: [
          { icon: "🎬", title: "영화로 보는 한국적 민주주의 — 「국제시장」 vs 「1987」",
            html: `<span class="tag tag-yellow">도입 프레임 ★★</span>
<table class="comp-table">
<tr><th>영화</th><th>주제</th><th>시대</th><th>철학</th></tr>
<tr><td><b>국제시장</b></td><td>가장(아버지)의 희생과 가족 책임</td><td>산업화 시대</td><td>한국적 민주주의 (반공+발전주의) <b>찬양</b></td></tr>
<tr><td><b>1987</b></td><td>민주화 운동, 박종철·이한열</td><td>민주화 시대</td><td>한국적 민주주의에 대한 <b>저항·인권 요구</b></td></tr>
</table>
<ul class="pts" style="margin-top:10px">
<li><b>박종철</b>: 독재에 저항하다 물고문으로 사망</li>
<li><b>이한열</b>: 최루탄에 맞아 사망</li>
</ul>
<div class="hbox hbox-yellow" style="margin-top:8px">
      국제시장 = 산업화 세대가 체화한 한국적 민주주의의 상징<br/>
      1987 = 그 한국적 민주주의에 <b>저항한 민주화 세대</b>의 이야기<br/>
      → 두 영화는 같은 시대를 전혀 다른 관점으로 바라본다
    </div>` },
          { icon: "🇰🇷", title: "한국적 민주주의의 두 축",
            html: `<span class="tag tag-red">핵심 이론 ★★</span>
<div class="hbox hbox-red" style="margin-bottom:10px">
<b>한국적 민주주의</b> = <b>반공주의</b> + <b>발전주의(성장제일주의)</b>
</div>
<table class="comp-table">
<tr><th>축</th><th>정권</th><th>핵심 내용</th></tr>
<tr><td><b>반공주의</b></td><td>이승만 정부</td><td>1949년 "우리의 맹서" 발표 (교과서 수록, 1960년까지)<br/>공산주의 타도·남북통일 완수</td></tr>
<tr><td><b>발전주의</b></td><td>박정희 정부</td><td>경제 성장 최우선<br/>가족 이데올로기: 아버지=산업전사, 어머니=현모양처<br/>학교 교훈: "충효" / 건물 외벽: "반공 방첩"</td></tr>
</table>
<div class="sub">두 축이 만든 것: 국민교육헌장</div>
<div class="quote">"우리는 민족 중흥의 역사적 사명을 띠고 이 땅에 태어났다"</div>
<ul class="pts red" style="margin-top:8px">
<li>박정희 정부가 대학교수들(서울대 박종홍 등)과 함께 제정</li>
<li>모든 학생 암기 의무 — 못 외우면 체벌 / 암송대회 개최 / 군인·공무원도 참여</li>
<li><span class="no">비판</span>: 일제 때 <b>교육칙어</b>와 유사</li>
<li>1978년 전남대 12인 교수 "우리의 교육 지표" 성명 발표 → <b>해직</b></li>
</ul>` },
          { icon: "🎭", title: "중립주의라는 우아한 거짓말",
            html: `<span class="tag tag-purple">핵심 개념 ★★</span>
<div class="hbox hbox-purple">
<b>"중립은 존재하지 않는다. 중립이라는 정의만 존재한다"</b>
</div>
<ul class="pts" style="margin-top:10px">
<li>반공주의·발전주의를 옳다고 생각하는 사람: 그것이 자신에게 <b>중립</b></li>
<li>그것을 국가주의·전체주의라 비판하는 사람: 그것이 자신에게 <b>중립</b></li>
<li>중립을 믿으면 → 나머지 입장을 <b>"빨갱이"</b>로 규정 → 독재 정당화</li>
</ul>
<div class="sub">폼젤(Pomsel) 사례</div>
<div class="hbox hbox-yellow">
      히틀러 시대 비서: <b>"나는 정치와 무관하다"</b> (본인은 중립이라 생각)<br/>
      → 중립이라는 착각이 <b>악에 복무하게 만드는 구조</b>
</div>` },
          { icon: "🏠", title: "동정의 집 & 짤짤이 순례 할머니",
            html: `<span class="tag tag-red">핵심 사례 ★★</span>
<div class="sub">동정의 집 — 한국의 자녀적 복지국가</div>
<div class="hbox hbox-blue" style="margin-bottom:8px">
      한국적 민주주의에 기반한 한국의 사회복지 유형
    </div>
<ul class="pts">
<li><b>자산조사</b>: 복지를 받으려면 "나는 정말 돈이 없다"를 입증</li>
<li><b>부양의무</b>: "돌봐줄 가족이 없다"도 입증</li>
<li>선별적 복지 → 동정의 대상 → <b>동정의 집</b></li>
</ul>
<div class="sub">정치의 삼각형으로 본 한국 복지</div>
<div class="flow">
<span class="flow-item red">철학: 반공주의+발전주의</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">정책: 동정의 집 (선별복지)</span>
<span class="flow-arrow">→</span>
<span class="flow-item">세력: 반공 보수 정권·재벌</span>
</div>
<div class="divider"></div>
<div class="sub">짤짤이 순례 할머니 — 한국적 민주주의의 내면화</div>
<ul class="pts red">
<li><b>노인 빈곤율</b>: OECD 1위 (한때 50% 근접, 현재 약 45%)</li>
<li><b>짤짤이 순례</b>: 자선단체 줄 서서 동전(500원·1000원)을 모으는 노인들</li>
<li>원인: 젊었을 때 <b>"가난은 나라도 구하지 못한다"</b>는 믿음 내면화 → 국가 복지 요구 못함</li>
</ul>
<div class="hbox hbox-yellow" style="margin-top:8px">
<b>역설</b>: 그 할머니도 "복지 받으면 후손들 세금 부담이 늘까 봐 두렵다"고 발언<br/>
      → 국가 복지를 요구해야 할 사람이 <b>스스로 포기</b><br/>
      → 반공주의+발전주의가 시민들의 머릿속에 깊이 새겨진 결과
    </div>` },
          { icon: "💹", title: "87년 민주화 → IMF → 신자유주의적 공정",
            html: `<span class="tag tag-yellow">역사적 흐름 ★★</span>
<table class="comp-table" style="margin-bottom:10px">
<tr><th>시기</th><th>사건</th><th>영향</th></tr>
<tr><td><b>1987년</b></td><td>민주화 항쟁<br/>(호헌철폐·독재타도)</td><td>정치적 민주주의 확대</td></tr>
<tr><td><b>1997년</b></td><td>IMF 외환위기</td><td>신자유주의 경쟁 사회 시작</td></tr>
<tr><td><b>1997년 이후</b></td><td>신자유주의 확산</td><td>"각자 경쟁에서 살아남아야 한다"</td></tr>
</table>
<div class="hbox hbox-red" style="margin-bottom:10px">
      87년 민주화도, 촛불도 → <b>사회권·보편적 복지 요구는 부재</b><br/>
      → 한국적 민주주의 + 신자유주의 결합 = 새로운 공정 개념 탄생
    </div>
<div class="sub">신자유주의적 공정 개념 ★★</div>
<div class="hbox hbox-yellow" style="margin-bottom:8px">
<b>"열심히 노력해서 경쟁을 이긴 사람이 특권을 누리는 것은 공정하다"</b>
</div>
<table class="comp-table">
<tr><th>사례</th><th>신자유주의적 공정의 논리</th><th>놓치는 것</th></tr>
<tr><td><b>비정규직 정규직화 반대</b></td><td>"시험도 안 보고 정규직이 되면 불공정"</td><td>비정규직이 된 원인(출발선의 차이, 가족 찬스 여부)</td></tr>
<tr><td><b>의대 정원 논란</b></td><td>"열심히 공부해서 들어간 것"</td><td>의대 진학자 부모 대부분 의사·변호사 → <b>부의 세습</b></td></tr>
</table>
<div class="hbox hbox-red" style="margin-top:8px">
<b>신자유주의 공정의 핵심 문제</b>: <b>원인의 원인을 보지 못하는 합리적 차별</b><br/>
      → 선민의식으로 발전 → 의술이 돈벌이 수단 → 환자는 소비자<br/>
      IMF 세대: 부모 찬스도 "지형지물"로 이용해야 하는 경쟁 도구로 인식
    </div>` }
        ] },
      {
        num: '13강', name: "진폐증 연구, 노동조합, 플랫폼 노동과 시민운동",
        cards: [
          { icon: "🫁", title: "진폐증 — 복합적 사회문제의 교차점",
            html: `<span class="tag tag-red">복합 취약성</span>
<div class="hbox hbox-blue">
<b>진폐증</b>: 탄광 등에서 미세 분진을 흡입 → 폐가 딱딱해지는 직업병 (증상 발현 약 30년 소요)
    </div>
<div class="sub">진폐증 환자의 복합 취약성</div>
<div class="badge-row">
<span class="badge badge-blue">노인</span>
<span class="badge badge-red">빈곤층 ("막장 인생")</span>
<span class="badge badge-yellow">산재 피해자</span>
<span class="badge badge-purple">장애인</span>
</div>
<div class="sub">한국 vs 영국 진폐 제도 비교</div>
<table class="comp-table">
<tr><th></th><th>한국</th><th>영국</th></tr>
<tr><td>법률 수준</td><td>더 우수 (진폐특별법 1984년)</td><td>낮음</td></tr>
<tr><td>환자 불만</td><td><b>매우 높음</b> (데모·집회 잦음)</td><td>별로 없음</td></tr>
<tr><td>핵심 이유</td><td>병원 입원이 유일한 생계수단</td><td>연금+무상의료로 생계 보장</td></tr>
<tr><td>협상 주체</td><td>진폐협회 (이익집단)</td><td><b>노동조합 → 노총 → 노동당</b></td></tr>
</table>` },
          { icon: "✊", title: "노동조합 — 기업별 vs 산별",
            html: `<div class="sub">한국 노동조합 조직률</div>
<table class="comp-table">
<tr><th>국가</th><th>조직률</th></tr>
<tr><td>스웨덴</td><td class="ok"><b>80%</b></td></tr>
<tr><td>한국</td><td class="no"><b>약 11~12%</b></td></tr>
<tr><td>비정규직 가입률</td><td class="no"><b>3% 미만</b></td></tr>
</table>
<div class="sub">노동조합 약화 원인</div>
<div class="badge-row">
<span class="badge badge-red">정치 활동 금지법</span>
<span class="badge badge-red">제3자 개입 금지</span>
</div>
<div class="sub">기업별 노조 vs 산별 노조</div>
<table class="comp-table">
<tr><th></th><th>기업별 노조</th><th class="th-green">산별 노조</th></tr>
<tr><td>가입 범위</td><td>특정 기업 (대기업 정규직)</td><td>동일 산업 전체 노동자</td></tr>
<tr><td>관심사</td><td>그 기업의 문제만</td><td>산업 전체·국가 노동정책</td></tr>
<tr><td>정치 진출</td><td>미약</td><td>강함 (정당과 연계)</td></tr>
<tr><td>대표 사례</td><td>한국 대부분</td><td>영국 NUM→노동당, 스웨덴 LO→사민당</td></tr>
</table>` },
          { icon: "📱", title: "플랫폼 노동 & 라이더 유니온",
            html: `<span class="tag tag-yellow">깁 이코노미</span>
<div class="hbox hbox-yellow">
<b>깁 이코노미(Gig Economy)</b>: 플랫폼 앱을 통해 일시적으로 일하는 경제 구조<br/>
      사장님이지만 실질적으로 노동자 → 노동법 보호 없음
    </div>
<div class="sub">배달 청년 현실</div>
<ul class="pts red">
<li>하루 12시간 × 주 6일, 건당 수수료 방식</li>
<li>오토바이 리스비·보험료·기름값 공제 후 월 200만 원 미만</li>
<li>교통법규 준수하면 돈 못 버는 구조 → 사고 위험 증가</li>
<li><b>청년 산재 사망 원인 1위</b>: 배달 오토바이 사고 (2017~2019년 청년 사망의 44%)</li>
</ul>
<div class="sub">라이더 유니온</div>
<ul class="pts green">
<li><b>2019년 5월 1일</b> 출범 — 배달 플랫폼 노동자들의 노동조합</li>
<li>구호: "라이더는 배달하는 기계가 아니다"</li>
</ul>
<div class="sub">새로운 유니온 유형</div>
<div class="badge-row">
<span class="badge badge-blue">라이더 유니온</span>
<span class="badge badge-green">민달팽이 유니온</span>
<span class="badge badge-yellow">청년 유니온</span>
<span class="badge badge-purple">노년 유니온</span>
<span class="badge badge-gray">희망 유니온</span>
</div>` },
          { icon: "🗳️", title: "시민운동과 정치 참여",
            html: `<span class="tag tag-green">일상이 곧 정치</span>
<div class="quote">
<b>"목욕물을 보고 아이까지 버리지 말라"</b><br/>
      → 정치꾼들의 정치를 혐오하더라도 <b>정치 자체</b>를 버리면 안 됨
    </div>
<div class="sub">정치가 일상과 연결되는 사례</div>
<table class="comp-table">
<tr><th>사례</th><th>내용</th></tr>
<tr><td><b>정치하는 엄마들</b></td><td>보육·노동 문제 등 일상의 정치 참여</td></tr>
<tr><td><b>맘인수노 (서울대)</b></td><td>대학원생 엄마들의 수유 공간·보육 시설 요구 운동</td></tr>
<tr><td><b>지역 도서관 활동</b></td><td>후배 시민들과 함께 세상 공부</td></tr>
</table>
<div class="hbox hbox-blue">
<b>교수님의 학문 여정</b>: 강원도 영월 출신 → 정치학(빈곤 해결은 정치) → 노동 정치 → 유학(사회 정책 박사) → 사회복지학<br/>
      "사회복지가 곧 정치다"
    </div>` }
        ] },
      {
        num: '14강', name: "사회복지사의 정체성 — 마리다·COS vs 인보관·페이비안 협회",
        cards: [
          { icon: "👤", title: "사회복지사 = 노동자이자 전문가이자 사이언티스트+아티스트",
            html: `<span class="tag tag-blue">핵심 정체성</span>
<table class="comp-table">
<tr><th>역할</th><th>내용</th></tr>
<tr><td><b>노동자</b></td><td>노동력 제공 대가로 임금을 받음 (≠ 자본가)</td></tr>
<tr><td><b>전문가</b></td><td>사례관리·지역조사·심리분석 등 전문 역량 필요 (≠ 비전문가)</td></tr>
<tr><td><b>사이언티스트</b></td><td>사람들의 삶·빈곤·자살 원인을 체계적으로 분석하는 <b>사회과학자</b></td></tr>
<tr><td><b>아티스트</b></td><td>갈등을 조정하고 분배 문제를 예술적으로 풀어가는 실천가</td></tr>
</table>
<div class="hbox hbox-blue">
      "노동자냐 전문가냐"의 이분법 자체가 잘못된 질문 → 사회복지사는 <b>동시에 둘 다</b>
</div>` },
          { icon: "🎨", title: "마리다 (Marida) — 이상적 사회복지사 롤모델",
            html: `<span class="tag tag-purple">핵심 개념</span>
<div class="hbox hbox-purple">
<b>마리다</b> = 마르다(Martha) + 마리아(Maria)
    </div>
<table class="comp-table">
<tr><th>인물</th><th>특징</th><th>한계</th></tr>
<tr><td><b>마르다 (언니)</b></td><td>음식 준비 등 실천에 헌신</td><td>의미·방향을 모름 → "마르고 닳도록 일만"</td></tr>
<tr><td><b>마리아 (동생)</b></td><td>예수의 말씀을 듣고 의미 탐구</td><td>일(실천)을 하지 않음</td></tr>
<tr><td class="ok"><b>마리다 ★</b></td><td>의미를 물으면서 실천하는 사람</td><td>이상적 롤모델</td></tr>
</table>
<div class="hbox hbox-yellow">
      마리다 = <b>사이언티스트이자 아티스트</b> = 의미를 찾아 실천하는 사람
    </div>` },
          { icon: "🐢", title: "페이비안 협회 (Fabian Society)",
            html: `<span class="tag tag-green">핵심 전략</span>
<div class="hbox hbox-green">
<b>파피우스 장군</b>에서 유래 — 정면 대결 대신 적을 지치게 해서 이기는 전략
    </div>
<div class="sub">페이비안 협회의 3원칙</div>
<table class="comp-table">
<tr><th>원칙</th><th>내용</th></tr>
<tr><td>① 준비하면서 기다린다</td><td>거북이 로고 — 학습·연구로 준비</td></tr>
<tr><td>② 침투해서 설득한다</td><td>각종 조직 안으로 들어가 팸플릿·책·교육으로 설득</td></tr>
<tr><td>③ 정책으로 관철시킨다</td><td>준비된 사람들이 정치에 진출하여 정책화</td></tr>
</table>
<div class="sub">페이비안 협회의 성과</div>
<ul class="pts green">
<li>LSE(런던정경대)를 페이비안 협회 회원들이 설립</li>
<li>1945년 영국 노동당 집행부 장관 <b>80%</b>가 페이비안 협회 회원</li>
<li>베버리지 리포트 → 영국 복지국가 탄생의 기반</li>
</ul>
<div class="sub">사회복지사의 5가지 현실</div>
<div class="badge-row">
<span class="badge badge-red">깔때기 (소진·감정노동)</span>
<span class="badge badge-yellow">안전성 문제</span>
<span class="badge badge-blue">양극화</span>
<span class="badge badge-purple">자율성 부족</span>
<span class="badge badge-green">목소리 필요</span>
</div>` },
          { icon: "🌐", title: "포스트 코로나 시대의 조직화 & 인보관 심화",
            html: `<span class="tag tag-cyan">언택트 + 콘택트</span>
<div class="hbox hbox-blue">
<b>언택트(Untact) + 콘택트(Contact)</b> = 온라인과 오프라인의 결합<br/>
      오프라인 만남이 근본 → 온라인은 효율을 높이는 보조 수단
    </div>
<ul class="pts">
<li>소규모 오프라인(5~6명) + 온라인 연결(전체) 방식</li>
<li>인보관 운동의 정신을 <b>포스트 코로나 시대</b>에 맞게 재구성</li>
</ul>
<div class="sub">현대 인보관 운동 사례</div>
<ul class="pts green">
<li>성남시 노인복지관 4년간 사회복지사·노인 공동 학습 → 지역사회 변화</li>
<li>기존: 노인들이 건강 관리 프로그램 요구 → 변화 후: <b>지역사회 체육시설 조사 및 개선 요구</b></li>
</ul>
<div class="sub">사회복지 교육 조직론</div>
<div class="flow">
<span class="flow-item">사회복지 교육 (주민·복지사 공부)</span>
<span class="flow-arrow">+</span>
<span class="flow-item">사회복지 조직론 (현장 변화)</span>
<span class="flow-arrow">=</span>
<span class="flow-item green">사회복지 교육 조직론</span>
</div>
<div class="hbox hbox-purple" style="margin-top:8px">
      이론적 기반: <b>프레이리(Paulo Freire)</b> + <b>알린스키(Saul Alinsky)</b>
</div>` }
        ] },
      {
        num: '15강', name: "복지국가의 미래 — 저출산·담론 정치·마중물 철학·상상마실",
        cards: [
          { icon: "👶", title: "저출산과 복지국가",
            html: `<span class="tag tag-red">인과관계 역전</span>
<div class="hbox hbox-red">
      저출산 = 복지국가의 <b>원인</b>이 아니라 <b>결과</b>
</div>
<ul class="pts">
<li><b>실제 원인</b>: 경제적 불안정 → 88만원 세대, 삼포 세대 (연애·결혼·출산 포기) → n포 세대</li>
<li><b>뮈르달 부부 (스웨덴)</b>: 저출산 대응책 = <b>사회적 돌봄</b> → 복지국가가 해결책</li>
<li>교육·의료·주거 등 아이 키우기 좋은 사회를 만들면 저출산이 자연스럽게 해결</li>
</ul>
<div class="sub">그리스 위기 — 복지 때문이 아님</div>
<table class="comp-table">
<tr><th>지표</th><th>실상</th></tr>
<tr><td>연간 노동시간</td><td>약 2천 시간 → <b>유럽에서 가장 긴</b></td></tr>
<tr><td>실제 위기 원인</td><td>EU 가입(불리한 체급) + 재정 거짓말 + 2008 금융위기 + 부정부패</td></tr>
</table>
<div class="hbox hbox-yellow">
      "복지가 경제 위기의 원인"이라는 말은 <b>어불성설</b> — 한국 보수 언론의 담론
    </div>` },
          { icon: "💬", title: "담론 정치 & 에포케",
            html: `<div class="sub">담론 정치 (Discourse Politics)</div>
<table class="comp-table">
<tr><th>국가</th><th>위기 대응</th><th>방향</th></tr>
<tr><td><b>영국</b></td><td>"작업장으로 돌아가라"</td><td>신자유주의적 개인 경쟁</td></tr>
<tr><td><b>스웨덴</b></td><td>"도서관으로 가자"</td><td>복지국가 유지·강화</td></tr>
</table>
<div class="hbox hbox-blue">
      복지국가 결정 변수: 인구수? ✗ / 자원·경제 수준? ✗ / ★ <b>사회 구성원의 합의 + 시민정치</b>
</div>
<div class="sub">에포케 (Epoché) + 전략적 중립주의</div>
<table class="comp-table">
<tr><th>개념</th><th>내용</th></tr>
<tr><td><b>에포케</b></td><td>현상학의 판단 중지 — 내 편견을 괄호 안에 넣고 상대방을 있는 그대로 듣기</td></tr>
<tr><td><b>전략적 중립주의</b></td><td>상대방 입장을 충분히 듣고 이해한 뒤 나의 입장을 정하는 태도</td></tr>
</table>
<div class="flow">
<span class="flow-item red">편견 괄호에 넣기 (에포케)</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">상대방 편견 없이 듣기</span>
<span class="flow-arrow">→</span>
<span class="flow-item green">성찰 → 나의 입장 형성</span>
</div>` },
          { icon: "💧", title: "마중물 철학 & 상상마실",
            html: `<span class="tag tag-green">핵심 철학</span>
<div class="hbox hbox-green">
<b>마중물</b>: 펌프에서 물이 나오도록 먼저 붓는 한 바가지 물
    </div>
<div class="sub">마중물의 4가지 특징</div>
<table class="comp-table">
<tr><th>번호</th><th>특징</th><th>의미</th></tr>
<tr><td>①</td><td>한 바가지로 큰 물줄기를</td><td>작은 실천이 엄청난 변화를 일으킴</td></tr>
<tr><td>②</td><td>누구나 마중물이 될 수 있다</td><td>노인·장애인·주부·청소년 → 모두 가능</td></tr>
<tr><td>③</td><td>도처에 마중물이 있다</td><td>변화는 서울이 아닌 지역 곳곳에서 일어남</td></tr>
<tr><td>④</td><td>쓰고 나면 버려지지만 전파된다</td><td>권력으로부터 자유롭되 공동체에 헌신</td></tr>
</table>
<div class="sub">상상마실 (방송대 사회복지학과 모토)</div>
<div class="flow">
<span class="flow-item blue">이상이 일상이 되도록 상상 (상상상)</span>
<span class="flow-arrow">→</span>
<span class="flow-item green">상상이 일상이 되도록 마을에서 실천 (상상마실)</span>
</div>
<div class="sub">사회복지 실천가의 3가지 태도</div>
<table class="comp-table">
<tr><th>태도</th><th>설명</th></tr>
<tr><td class="no"><b>냉소주의자</b></td><td>현실만 봄 → "세상은 바뀌지 않는다"</td></tr>
<tr><td class="no"><b>공상주의자</b></td><td>이상만 봄 → "모든 것이 잘 될 것이다"</td></tr>
<tr><td class="ok"><b>이상적 현실주의자</b> ★</td><td>이상을 포기하지 않으면서 현실에서 실천 — 마중물 철학의 실천가</td></tr>
</table>
<div class="hbox hbox-purple" style="margin-top:10px">
<b>모소대나무</b>: 4년간 뿌리를 내리고 → 6주 만에 15m 성장<br/>
<b>"정의는 고정된 것이 아니라 움직이는 것"</b> — 끊임없이 논쟁하고 성찰하며 찾아가는 과정
    </div>` },
          { icon: "📖", title: "정의를 찾는 소녀 & 강의 전체 결론",
            html: `<span class="tag tag-purple">우화·결론</span>
<div class="sub">정의를 찾는 소녀 (교수님 저작 우화)</div>
<ul class="pts purple">
<li>호기심 많은 소녀가 정의를 찾아 동물 마을 여행</li>
<li>칸트, 벤담, 플라톤 등이 각자 다른 정의를 주장</li>
<li>결론: 모두 정의를 주장하지만 다 다름 → <b>"정의들이 존재한다"</b></li>
<li>초등학생도 읽을 수 있는 사회복지 철학 우화</li>
</ul>
<div class="hbox hbox-purple">
<b>정의는 고정된 것이 아니라 움직이는 것</b><br/>
      → 끊임없이 논쟁하고 성찰하면서 내가 찾아가는 과정 속에 있음
    </div>
<div class="sub">15강 전체 강의 핵심 메시지</div>
<ul class="star-list">
<li>사회복지 = <b>이상이 일상이 되도록 상상하는 것</b></li>
<li>냉소주의도, 공상주의도 아닌 <b>이상적 현실주의자</b>가 되자</li>
<li>마중물 철학: 작은 실천으로 큰 변화를 — 누구나, 어디서나 가능</li>
<li><b>토론하는 동료와 함께 떠나는 즐거운 소풍길</b></li>
</ul>
<div class="sub">강의 전체 키워드 흐름</div>
<div class="flow">
<span class="flow-item red">사회적 위험</span>
<span class="flow-arrow">→</span>
<span class="flow-item yellow">공적 대응</span>
<span class="flow-arrow">→</span>
<span class="flow-item blue">시민 형성</span>
<span class="flow-arrow">→</span>
<span class="flow-item green">상상마실</span>
</div>` }
        ] }
    ]
},

/* ════ QUIZ BANK ════ */
[
     {
    "id": "ch1_001",
    "chapter": 1,
    "question": "참치캔을 따다가 다쳤을 때 다음 중 나머지 반응과 다른 하나의 태도는?",
    "options": [
      "엄마가(아이에게) 조심하지 그랬어!",
      "아빠가(엄마에게) 애 좀 잘 돌보지!",
      "할머니가(부모에게) 위험한 물건을 아이들이 보이지 않는 곳에 잘 치워라!",
      "아빠가(엄마에게) 정부는 뭐하고 있었어!"
    ],
    "answer": 3,
    "occurrence": [
      "18기말1학년",
      "19기말2학년",
      "19기말3학년",
      "16동계",
      "18동계"
    ],
    "frequencyCount": 5,
    "explanation": "①②③은 모두 사고의 원인을 아이 자신, 부모의 부주의, 가정의 안전관리 소홀 등 개인·가족의 책임으로 보는 관점이다. 반면 ④는 국가(정부)에 책임을 묻는 사회적·구조적 관점으로, 나머지와 성격이 다르다. 사회복지는 개인의 문제를 사회적 위험으로 인식하고 국가의 책임을 강조하는 제도주의적 관점을 중시한다."
  },
  {
    "id": "ch1_002",
    "chapter": 1,
    "question": "참치 캔을 따다가 다친 아이에 대한 태도 중 성격이 다른 하나는?",
    "options": [
      "어느 회사 제품이야?",
      "애 좀 잘 돌 보지?",
      "조심하라 그랬지!",
      "안전교육을 잘 시켰어야지!"
    ],
    "answer": 0,
    "occurrence": [
      "13대체"
    ],
    "frequencyCount": 1,
    "explanation": "②③④는 모두 사고 원인을 부모의 양육 태도, 아이의 부주의, 안전교육 미흡 등 개인과 가족의 책임으로 귀속시키는 잔여주의적 시각이다. ①은 제품 제조사, 즉 기업과 사회의 책임을 묻는 구조적 관점으로 나머지와 성격이 다르다."
  },
  {
    "id": "ch1_003",
    "chapter": 1,
    "question": "참치캔을 따다가 다친 아이가 울고 있다. 다음 중 다른 태도인 것은?",
    "options": [
      "정부는 뭣하고 있었어!",
      "애 좀 잘 돌 보지?",
      "어느 회사 제품이야?",
      "정부는 왜 아이들의 안전교육 시간을 확보하지 않지!"
    ],
    "answer": 1,
    "occurrence": [
      "14기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "①③④는 모두 사고의 책임을 정부 정책, 제조사 등 사회·구조적 요인에서 찾는 제도주의적 관점이다. ②만 부모의 양육 소홀이라는 개인·가족의 책임을 묻고 있어 나머지와 성격이 다르다."
  },
  {
    "id": "ch1_004",
    "chapter": 1,
    "question": "참치 캔을 따다가 다친 아이에 대한 태도 중 성격이 다른 하나는?",
    "options": [
      "어느 회사제품이야?",
      "시민들을 조직해서 안전관리에 대한 법을 제정해야겠다.",
      "국가는 뭐하고 있었어?",
      "안전교육을 애에게 시키라고 했지!"
    ],
    "answer": 3,
    "occurrence": [
      "16대체"
    ],
    "frequencyCount": 1,
    "explanation": "①②③은 모두 사고 원인을 기업, 사회 제도, 국가에서 찾는 구조적·제도주의적 관점이다. ④만 '아이에게 안전교육을 시켰어야 했다'는 개인·가족 책임 관점으로, 나머지와 성격이 다르다."
  },
  {
    "id": "ch1_005",
    "chapter": 1,
    "question": "참치 캔을 따다가 다친 아이에 대한 태도 중 성격이 다른 하나는?",
    "options": [
      "조심하지!",
      "애 좀 잘 돌 보지?",
      "국가는 뭐하고 있었어?",
      "안전교육을 애에게 시키라고 했지!"
    ],
    "answer": 2,
    "occurrence": [
      "18기말3학년"
    ],
    "frequencyCount": 1,
    "explanation": "①②④는 아이 본인, 부모의 양육, 안전교육 등 개인·가족의 책임을 묻는 잔여주의적 관점이다. ③만 국가에 책임을 묻는 사회적·구조적 관점으로, 나머지와 성격이 다르다."
  },
  {
    "id": "ch1_006",
    "chapter": 1,
    "question": "다음의 질문들 중 문제의 원인과 책임에 대한 상이한 태도를 나타낸다. 성격이 다른 질문은?",
    "options": [
      "어느 회사 제품이야?",
      "당신의 건강상의 어떤 문제 때문에 그 일을 하는데 어려운가?",
      "사람들이 당신과 대화하는 능력을 지니지 못해 당신은 어떤 어려움을 느끼는가?",
      "당신은 국가에게 어떤 문제가 있는지 말해 줄 수 있는가?"
    ],
    "answer": 1,
    "occurrence": [
      "14기말1학년",
      "18기말2학년",
      "19기말1학년",
      "14동계",
      "17동계",
      "19동계"
    ],
    "frequencyCount": 6,
    "explanation": "①③④는 모두 문제의 원인을 제품·사회·국가 등 외부 구조에서 찾는 제도주의적 관점이다. ②는 '건강상의 문제' 즉 개인의 신체적 결함에서 원인을 찾는 잔여주의(의료적 모델) 관점으로, 나머지와 성격이 다르다."
  },
  {
    "id": "ch1_007",
    "chapter": 1,
    "question": "다음의 질문 중 성격이 다른 것은?",
    "options": [
      "당신 신체의 어떤 문제 때문에 힘드는가?",
      "당신의 건강상의 어떤 문제 때문에 그 일을 하는 것이 어려운가?",
      "당신은 사람들이 당신과 대화하는 능력을 지니지 못해 어떤 어려움을 느끼는가?",
      "당신은 자신에게 어떤 문제가 있는지 말해 줄 수 있는가?"
    ],
    "answer": 2,
    "occurrence": [
      "13기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "①②④는 문제 원인을 개인의 신체적·정신적 결함에서 찾는 의료적(잔여주의) 모델의 질문이다. ③은 '사람들이 수화를 배우지 않아서 생기는 어려움'을 묻는 것으로, 문제의 원인을 사회적 환경에서 찾는 사회적 모델(제도주의) 관점이어서 나머지와 다르다."
  },
  {
    "id": "ch1_008",
    "chapter": 1,
    "question": "다음의 질문 중에 성격이 다른 하나는 무엇인가?",
    "options": [
      "당신 신체의 어떤 결함이 물체를 붙잡고, 쥐고, 돌리는 데 어려움을 발생시킵니까?",
      "청각 상의 문제 때문에 당신은 사람들과 의사소통하는데 어려움이 있습니까?",
      "부적절하게 설계된 버스가 당신이 그것을 이용하는데 어떤 어려움을 발생시키나요?",
      "당신은 자신에게 어떤 문제가 있는지 말해 줄 수 있습니까?"
    ],
    "answer": 2,
    "occurrence": [
      "19기말2학년",
      "17대체",
      "18동계"
    ],
    "frequencyCount": 3,
    "explanation": "①②④는 개인의 신체적·감각적 결함이나 개인 문제에서 원인을 찾는 의료적(잔여주의) 모델의 질문이다. ③은 '부적절하게 설계된 버스'라는 사회 인프라 문제에서 장애의 원인을 찾는 사회적 모델(제도주의) 관점으로, 나머지와 성격이 다르다."
  },
  {
    "id": "ch1_009",
    "chapter": 1,
    "question": "다음의 질문 중에 성격이 다른 하나는 무엇인가?",
    "options": [
      "당신 신체의 어떤 결함이 물체를 붙잡고, 쥐고, 돌리는 데 어려움을 발생시킵니까?",
      "청각 상의 문제 때문에 당신은 사람들과 의사소통하는데 어려움이 있습니까?",
      "당신의 어떤 장애가 버스를 이용하는데 어려움을 발생시키나요?",
      "당신은 사회에 어떤 문제가 있는지 말해줄 수 있습니까?"
    ],
    "answer": 3,
    "occurrence": [
      "19기말3학년"
    ],
    "frequencyCount": 1,
    "explanation": "①②③은 개인의 신체적·감각적 결함, 장애에서 원인을 찾는 의료적(잔여주의) 모델의 질문이다. ④는 '사회에 어떤 문제가 있는지'를 묻는 것으로 사회적 구조에서 문제 원인을 찾는 제도주의적 관점이어서 나머지와 성격이 다르다."
  },
  {
    "id": "ch1_010",
    "chapter": 1,
    "question": "지하상가 상인들이 반대하여 횡단보도를 설치하지 않은 도로를 건너다가 노인이 다쳤다. 나머지 것과 태도가 다른 반응은?",
    "options": [
      "조심해서 건넜어야 했다.",
      "왜 지하상가로 건너지 않았을까. 노인의 준법정신이 문제다.",
      "건널목을 설치하지 않은 제도적 결함이 빚은 사고이다.",
      "노인은 혼자 나다니지 않아야 한다."
    ],
    "answer": 2,
    "occurrence": [
      "14기말1학년",
      "18기말2학년",
      "19기말1학년",
      "19기말2학년",
      "14동계",
      "16동계",
      "17동계",
      "19동계"
    ],
    "frequencyCount": 8,
    "explanation": "①②④는 사고 원인을 노인의 부주의, 준법정신 부족, 이동 능력의 한계 등 개인에게 귀속시키는 잔여주의적 관점이다. ③은 횡단보도를 설치하지 않은 제도적·사회적 결함에서 원인을 찾는 제도주의적 관점으로, 나머지와 성격이 다르다."
  },
  {
    "id": "ch1_011",
    "chapter": 1,
    "question": "사회복지는 문제의 원인과 책임을 개인 또는 국가의 관점에서 해석한다. 세월호 침몰에 대한 다음의 진술 중 나머지 것과 다른 관점은?",
    "options": [
      "세월호 침몰은 선장의 잘못으로 인해 발생한 참극이다.",
      "위험에 대한 책임은 개인에게 있기 때문에 국가는 책임을 질 필요가 없다.",
      "수학여행을 제주도까지 가려고 했던 것이 잘못이다. 설악산에 갔다면 이런 일이 없었을 것이다.",
      "규제완화로 인해 18년이나 된 배를 도입했다. 문제는 정부의 신자유주의적인 정책에 있다."
    ],
    "answer": 3,
    "occurrence": [
      "14기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "①②③은 사고 원인을 선장 개인의 잘못, 개인의 책임, 피해자의 선택으로 돌리는 잔여주의(개인책임) 관점이다. ④는 규제완화라는 정부 정책과 신자유주의적 구조를 원인으로 보는 제도주의(사회구조책임) 관점으로, 나머지와 다르다."
  },
  {
    "id": "ch1_012",
    "chapter": 1,
    "question": "살균제 가습기에 대한 태도 중 성격이 다른 하나는?",
    "options": [
      "정부는 뭐하고 있었어?",
      "제품을 잘 보고 고르라고 했지?",
      "교통사고처럼 가해자와 피해자가 합의 처리해야 해!",
      "회사로부터 적정한 보상을 받고 빨리 마무리 지어야 하지 않나!"
    ],
    "answer": 0,
    "occurrence": [
      "16기말1학년",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 3,
    "explanation": "②③④는 피해자의 선택 책임, 개인 간 합의, 적정 보상으로 사건을 종결하려는 개인적·사적 처리 관점이다. ①은 정부의 감독·규제 실패에 책임을 묻는 사회적·구조적 관점으로, 나머지와 성격이 다르다."
  },
  {
    "id": "ch1_013",
    "chapter": 1,
    "question": "다음의 질문 중 성격이 다른 것은?",
    "options": [
      "살균제 가습기 때문에 142명이 죽는 동안 정부는 무엇을 하고 있었는가?",
      "당신의 건강상의 어떤 문제 때문에 그 일을 하는 것이 어려운가?",
      "지적인 어떤 문제로 인해 당신은 어려운가?",
      "당신은 자신에게 어떤 문제가 있는지 말해 줄 수 있는가?"
    ],
    "answer": 0,
    "occurrence": [
      "18기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "②③④는 개인의 건강, 지적 능력, 개인 문제에서 원인을 찾는 의료적·개인주의 관점의 질문이다. ①은 정부의 감독 실패를 묻는 구조적·사회적 관점의 질문으로, 나머지와 성격이 다르다."
  },
  {
    "id": "ch1_014",
    "chapter": 1,
    "question": "다음의 행위 중 사회복지를 가장 시혜의 관점에서 실천하고 있는 것은?",
    "options": [
      "물고기를 잡아다 준다.",
      "물고기 잡는 법을 가르쳐 준다.",
      "물고기 잡는 법과 그물을 사준다.",
      "물고기 잡는 것이 권리라는 것을 가르쳐 준다."
    ],
    "answer": 0,
    "occurrence": [
      "15기말2학년",
      "18기말3학년",
      "14동계",
      "17동계"
    ],
    "frequencyCount": 4,
    "explanation": "시혜(charity)의 관점은 클라이언트를 수동적 수혜자로 보고 물질적 도움을 제공하는 것이다. ①은 물고기를 직접 잡아다 줌으로써 상대방의 자립 능력을 키우지 않고 의존을 심화시키는 가장 전형적인 시혜 방식이다. ②③은 역량강화, ④는 권리옹호(권리 관점)에 해당하여 제도주의적 실천에 가깝다."
  },
  {
    "id": "ch1_015",
    "chapter": 1,
    "question": "다음의 권리 중 사회복지와 가장 가까운 것은?",
    "options": [
      "사회권",
      "정치권",
      "공민권",
      "참정권"
    ],
    "answer": 0,
    "occurrence": [
      "15기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "마셜(Marshall)의 시민권 이론에 따르면 자유권(공민권)→정치권(참정권)→사회권 순으로 발전했다. 사회권은 교육, 의료, 주거, 소득 보장 등 사회적 위험으로부터 시민을 보호하는 권리로 사회복지와 가장 밀접하게 연관된다."
  },
  {
    "id": "ch1_016",
    "chapter": 1,
    "question": "마서스 비니어드(Martha's Vineyard) 섬에 관한 설명으로 옳은 것은?",
    "options": [
      "연대의 상징이다.",
      "문제의 원인을 개인으로 본다.",
      "수화는 전문가만이 할 수 있다.",
      "이 섬에선 청각장애인이 많아 수화활동보조서비스가 지원된다."
    ],
    "answer": 0,
    "occurrence": [
      "17대체"
    ],
    "frequencyCount": 1,
    "explanation": "마서스 비니어드 섬은 섬 주민 대다수가 유전성 청각장애를 가지고 있었고, 비장애인들도 모두 수화를 배워 소통했다. 이 섬에서는 청각장애가 장애가 아니었는데, 이는 사회 전체가 연대하여 환경을 바꿈으로써 장애를 해소한 사례다. 문제 원인을 개인이 아닌 사회에서 찾는 사회적 모델의 상징이다."
  },
  {
    "id": "ch1_017",
    "chapter": 1,
    "question": "마서스 비니어드 섬에 관한 설명이다. 거리가 먼 것은?",
    "options": [
      "연대의 상징이다.",
      "문제의 원인을 개인으로 본다.",
      "수화가 공용어이다.",
      "이 섬에선 수화를 못하면 오히려 장애인 취급을 받을 수도 있다."
    ],
    "answer": 1,
    "occurrence": [
      "16동계"
    ],
    "frequencyCount": 1,
    "explanation": "마서스 비니어드 섬은 ①연대의 상징, ③수화가 공용어, ④수화를 못하면 불편한 곳 등으로 유명하다. ②는 이 섬의 철학과 정반대다. 이 섬은 문제 원인을 개인(장애인 본인)이 아닌 사회적 환경과 구조에서 찾는 사회적 장애 모델의 대표적 사례다."
  },
  {
    "id": "ch1_018",
    "chapter": 1,
    "question": "다음은 베버리지가 말한 5대 악(5대 거인)과 그에 대한 대응으로 틀린 것은?",
    "options": [
      "결핍 - 소득보장",
      "무지 - 의무교육",
      "질병 - 공공의료",
      "불결 - 공공 화장실"
    ],
    "answer": 3,
    "occurrence": [
      "16동계"
    ],
    "frequencyCount": 1,
    "explanation": "베버리지(Beveridge)가 말한 5대 악은 결핍(Want)·무지(Ignorance)·질병(Disease)·불결(Squalor)·나태(Idleness)이며, 각각 소득보장·의무교육·공공의료·공공주택·완전고용으로 대응해야 한다고 주장했다. '불결(Squalor)'은 공공화장실이 아니라 '공공주택(주거)'으로 대응하는 것이 옳다."
  },
  {
    "id": "ch2_001",
    "chapter": 2,
    "question": "다음 중 아담 스미스의 생각과 가장 거리가 먼 것은?",
    "options": [
      "인간은 이타적이기 때문에 시장은 인간 본성에 맞게 조직되어야 한다.",
      "보이지 않는 손인 시장에서 자유로운 경쟁을 보장해 줘야 한다.",
      "아담 스미스의 국부론은 국가가 부유해지는 방법을 제시한다.",
      "우리가 좋은 음식을 싸게 먹을 수 있는 것은 인간의 이기심 때문이다."
    ],
    "answer": 0,
    "occurrence": [
      "15기말2학년",
      "16기말1학년",
      "17기말1학년",
      "16대체",
      "17대체",
      "14동계",
      "16동계"
    ],
    "frequencyCount": 7,
    "explanation": "아담 스미스는 인간이 '이기적'이기 때문에 시장에서 자유로운 경쟁을 하면 결과적으로 사회 전체에 이익이 된다고 보았다(보이지 않는 손). ①은 '이타적'이라고 했으므로 스미스의 생각과 정반대다. 스미스의 『국부론』은 시장의 자유로운 경쟁을 통해 국가가 부유해지는 방법을 제시했다."
  },
  {
    "id": "ch2_002",
    "chapter": 2,
    "question": "아담 스미스에 관한 설명으로 옳은 것은?",
    "options": [
      "『도덕감정론』과 『시장론』을 서술했다.",
      "보이지 않는 손은 시장을 의미한다.",
      "우리가 잘 먹고 잘 사는 것은 자본가의 이타심 덕택이라고 말했다.",
      "자유로운 시장은 불평등을 만들기 때문에 철저하게 규제되어야 한다고 믿었다."
    ],
    "answer": 1,
    "occurrence": [
      "16기말2학년",
      "17기말1학년",
      "17기말2학년",
      "18기말1학년",
      "18기말2학년",
      "15대체",
      "17대체",
      "18동계"
    ],
    "frequencyCount": 8,
    "explanation": "아담 스미스의 저서는 『도덕감정론』과 『국부론』이다(①은 '시장론'이 틀림). ②는 옳다: 스미스는 시장을 '보이지 않는 손'에 비유했다. ③은 '이타심'이 아니라 '이기심' 덕택이 옳다. ④는 틀림: 스미스는 시장의 자유로운 경쟁을 지지했다."
  },
  {
    "id": "ch2_003",
    "chapter": 2,
    "question": "다음은 인간의 본성에 대한 설명이다. 바르게 설명하고 있는 것은?",
    "options": [
      "홉스는 인간이 본래 이타적이라고 생각했다.",
      "봉건제는 이기적인 인간을 구하기 위해 신을 불신했다.",
      "아담 스미스는 인간이 이기적이기 때문에 우리가 다 잘 될 수 있다고 믿었다.",
      "부르주아지는 가장 이타적인 인간성을 타고 태어났다."
    ],
    "answer": 2,
    "occurrence": [
      "18기말2학년",
      "18기말3학년",
      "19기말1학년",
      "13대체",
      "14동계",
      "19동계"
    ],
    "frequencyCount": 6,
    "explanation": "①홉스는 인간이 본래 '이기적'이라고 보았다(만인의 만인에 대한 투쟁). ②봉건제는 신을 믿음으로써 인간의 이기심을 통제하려 했다. ③이 옳다: 스미스는 인간의 이기심이 시장에서 잘 발현되면 사회 전체가 부유해진다고 믿었다. ④자본주의는 부르주아지가 이기적이라는 관념에 기반한다."
  },
  {
    "id": "ch2_004",
    "chapter": 2,
    "question": "마르크스의 설명으로 옳은 것은?",
    "options": [
      "그는 자본가들이 왜 가난한지에 대해 관심을 가졌다.",
      "그의 저서 『자본론』은 주로 인간 존재론을 파헤친 철학책이다.",
      "노동자가 생산수단을 소유하면 이익이 더 적게 분배된다.",
      "생산수단의 소유여부가 노동자와 자본가를 구분하는 기준이다."
    ],
    "answer": 3,
    "occurrence": [
      "15기말2학년",
      "16기말1학년",
      "18기말1학년",
      "18기말3학년",
      "19기말2학년",
      "16대체",
      "14동계",
      "17동계",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 10,
    "explanation": "①마르크스는 '노동자'들이 왜 가난한지에 관심을 가졌다. ②『자본론』은 자본주의 경제구조를 분석한 정치경제학 책이다. ③노동자가 생산수단을 소유하면 이익이 '더 많이' 분배된다. ④가 옳다: 마르크스는 생산수단을 소유한 자(자본가)와 노동력만 판매하는 자(노동자)로 계급이 나뉜다고 보았다."
  },
  {
    "id": "ch2_005",
    "chapter": 2,
    "question": "다음의 A공장과 B공장의 비교 및 비유를 통해 마르크스가 말하고 싶었던 것은? [A공장: 노동자가 생산수단을 공동으로 소유함 / B공장: 사장이 생산수단을 소유하고 노동자는 노동력을 상품으로 판매]",
    "options": [
      "자본주의의 근본적인 문제는 생산수단의 사적 소유에 있다.",
      "세상에는 다양한 유형의 공장이 있다.",
      "B공장의 노동자들은 사장에게 잘 보여야 한다.",
      "A공장은 사장이 없으므로 비효율적이다."
    ],
    "answer": 0,
    "occurrence": [
      "13기말1학년",
      "14기말1학년",
      "18기말2학년",
      "19기말2학년",
      "14동계",
      "16동계",
      "19동계"
    ],
    "frequencyCount": 7,
    "explanation": "마르크스는 B공장처럼 생산수단을 사장(자본가)이 사적으로 소유할 때 노동자는 노동력을 팔 수밖에 없고 잉여가치를 착취당한다고 분석했다. 반면 A공장처럼 노동자가 생산수단을 공동 소유하면 일한 만큼 분배받는다. 즉, 자본주의의 근본 문제는 생산수단의 사적 소유에 있다는 것이 마르크스의 핵심 주장이다."
  },
  {
    "id": "ch2_006",
    "chapter": 2,
    "question": "다음 중 '죄수의 딜레마'와 관련이 없는 설명은?",
    "options": [
      "다른 집이 땅투기를 안하더라도 나는 한다.",
      "다른 집이 과외를 하면 나도 한다.",
      "결국 죄수들은 가장 좋은 선택을 하지 못하게 된다.",
      "죄수들과 검사의 게임은 복불복에 따라 결정된다."
    ],
    "answer": 3,
    "occurrence": [
      "18기말3학년",
      "19기말2학년",
      "14동계",
      "17동계",
      "19동계"
    ],
    "frequencyCount": 5,
    "explanation": "죄수의 딜레마는 개인이 합리적 이기심에 따라 행동할 때 집합적으로 가장 나쁜 결과를 초래하는 상황이다. ①②는 상대방의 행동과 무관하게 이기적으로 행동함을 보여준다. ③은 결국 최적 선택을 못한다는 딜레마의 결과를 설명한다. ④는 '복불복'이라고 했는데, 죄수의 딜레마는 복불복이 아니라 상호작용의 구조적 문제다."
  },
  {
    "id": "ch2_007",
    "chapter": 2,
    "question": "사회적 임금에 대한 설명으로 옳은 것은?",
    "options": [
      "의료, 교육, 주거 등에 대한 국가의 지원과 깊은 연관이 있다.",
      "회사가 주는 월급을 의미한다.",
      "탈상품화가 높으면 사회적 임금은 낮은 사회이다.",
      "한국은 스웨덴 보다 사회적 임금이 높다."
    ],
    "answer": 0,
    "occurrence": [
      "19기말3학년",
      "18기말1학년",
      "17대체",
      "16동계",
      "17동계",
      "18동계"
    ],
    "frequencyCount": 6,
    "explanation": "사회적 임금이란 개인이 시장에서 받는 임금(시장임금) 외에 국가가 제공하는 의료·교육·주거·교통 등의 서비스 총합이다. ①이 옳다. ②는 시장임금에 대한 설명이다. ③탈상품화가 높으면 사회적 임금도 높다. ④한국은 스웨덴보다 사회적 임금이 낮다."
  },
  {
    "id": "ch2_008",
    "chapter": 2,
    "question": "다음 중 연관성이 적은 것과 연결지어 놓은 것은?",
    "options": [
      "호모 에코노미쿠스 - 우열",
      "우열 - 기회의 평등",
      "기회의 평등 - 연대",
      "연대 - 국가에로의 자유"
    ],
    "answer": 2,
    "occurrence": [
      "18기말2학년",
      "18기말3학년",
      "19기말2학년",
      "13대체",
      "13동계",
      "18동계"
    ],
    "frequencyCount": 6,
    "explanation": "호모 에코노미쿠스(경제적 인간) → 우열(경쟁) → 기회의 평등 → 자유주의 이념 → 국가로부터의 자유로 연결된다. 반면 연대 → 조건의 평등 → 국가에로의 자유(적극적 자유)로 연결된다. 즉 '기회의 평등'은 '연대'가 아니라 '경쟁·자유주의'와 연결되므로 ③이 연관성이 가장 적다."
  },
  {
    "id": "ch2_009",
    "chapter": 2,
    "question": "복지국가에 대한 설명으로 가장 타당한 것은?",
    "options": [
      "사회복지의 역사에서 복지국가를 만든 것은 반드시 좌파정권이었다.",
      "복지국가를 만들었을 때 그 국가는 반드시 최고의 성장기는 아니었다.",
      "복지국가는 사회복지를 투자로 인식하는 경향도 있다.",
      "냉전기에 사회주의 국가들과 체제경쟁도 서유럽의 사회복지를 도입한 하나의 이유였다."
    ],
    "answer": 3,
    "occurrence": [
      "17대체",
      "16동계",
      "18동계"
    ],
    "frequencyCount": 3,
    "explanation": "①복지국가는 보수당(우파)이 집권한 상태에서도 만들어졌다(독일의 비스마르크). ②③도 부분적으로 사실이나 가장 핵심적인 답은 아니다. ④가 가장 타당하다: 냉전 체제에서 서유럽 자본주의 국가들이 사회주의와의 체제경쟁에서 이기기 위해 복지국가를 발전시켰다는 것이 역사적으로 잘 설명된다."
  },
  {
    "id": "ch3_001",
    "chapter": 3,
    "question": "아래에 있는 이념의 지형도에 대한 설명으로 옳은 것은? [그림 설명: 종 모양의 이념 스펙트럼 그래프. 좌파←①②③④→우파 순으로 배치. ①=혁명적 사회주의(극좌), ②=점진적 사회주의(민주사회주의), ③=복지국가 지향 자본주의(사회민주주의적 자유주의), ④=신자유주의(극우 자유주의).]",
    "options": [
      "①번과 ②번은 사회주의가 문제라고 본다.",
      "③, ④번의 차이는 시장에 정부의 개입을 어느 정도 찬성하는가에 따라 나뉜다.",
      "①번은 점진적으로 자본주의를 개혁해야 한다고 본다.",
      "③번은 시장을 보이지 않는 손으로 보고 시장의 보호에 힘쓴다."
    ],
    "answer": 1,
    "occurrence": [
      "16기말1학년",
      "18기말1학년",
      "18기말2학년",
      "19기말3학년",
      "15대체",
      "14동계",
      "18동계"
    ],
    "frequencyCount": 7,
    "explanation": "①과 ②는 자본주의가 문제라고 보으며, ①은 혁명적 사회주의(즉각 전복), ②는 점진적 사회주의(개혁을 통한 이행)다. ③과 ④는 자본주의를 지지하는데, ③은 복지국가 지향(정부 개입 찬성), ④는 신자유주의(정부 개입 최소화)다. 따라서 ③과 ④의 차이는 '시장에 대한 정부 개입 정도'이므로 ②가 옳다."
  },
  {
    "id": "ch3_002",
    "chapter": 3,
    "question": "탈상품화와 계층화 개념을 통해 복지국가를 설명한 것으로 옳은 것은?",
    "options": [
      "자유주의 복지국가유형은 탈상품화의 수준이 낮고 계층화의 수준은 높다.",
      "사회민주주의 복지국가유형은 탈상품화의 수준이 높고 계층화의 수준도 높다.",
      "조합주의 복지국가유형은 탈상품화와 계층화의 수준이 자유주의 유형보다 모두 높다.",
      "사회민주주의의 계층화의 수준은 자유주의 유형보다 높다."
    ],
    "answer": 0,
    "occurrence": [
      "14기말1학년",
      "19기말1학년",
      "13대체",
      "14대체",
      "14동계",
      "17대체",
      "19동계"
    ],
    "frequencyCount": 7,
    "explanation": "에스핑 앤더슨의 복지국가 유형별 특성: ①자유주의(미국형): 탈상품화 낮음, 계층화 높음 → 옳음. ②사회민주주의(스웨덴형): 탈상품화 높음, 계층화 낮음 → 틀림. ③조합주의(독일형): 탈상품화는 자유주의보다 높으나, 계층화는 자유주의보다 낮음(모두 높다는 것이 틀림). ④사회민주주의의 계층화는 자유주의보다 낮음."
  },
  {
    "id": "ch3_003",
    "chapter": 3,
    "question": "다음 중 잔여주의와 제도주의를 묘사한 것으로 옳은 것은?",
    "options": [
      "제도주의는 위험을 개인적인 것으로 보려는 경향이 있다.",
      "잔여주의는 문제의 원인을 구조와 당사자의 권력의 부족에서 찾는 경향이 있다.",
      "제도주의는 낙인감이 자립·자조·근면의 동기를 만들기 때문에 이를 적극적으로 활용하고자 한다.",
      "잔여주의는 자립·자조·근면을 통해 개인들의 경쟁력을 강화하고자 한다."
    ],
    "answer": 3,
    "occurrence": [
      "14기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "①제도주의는 위험을 사회적인 것으로 본다(①은 잔여주의의 특성). ②구조·권력 부족에서 원인을 찾는 것은 제도주의다(②는 잔여주의가 아님). ③낙인감을 활용하려는 것은 잔여주의다. ④가 옳다: 잔여주의는 개인의 자립·자조·근면을 강조하여 경쟁력을 높이려 한다."
  },
  {
    "id": "ch3_004",
    "chapter": 3,
    "question": "다음 중 탈상품화 개념을 가장 잘 설명하고 있는 것은?",
    "options": [
      "사회주의 사회에서만 나타나는 분배를 설명하는 개념이다.",
      "공공의료, 무상교육, 공공주택 등이 많아질수록 탈상품화의 수준은 높아진다.",
      "이 개념을 만든 사람은 아담 스미스이다.",
      "탈상품화는 노동자들의 소비패턴에 대한 설명과 깊은 연관이 있다."
    ],
    "answer": 1,
    "occurrence": [
      "16기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "탈상품화(decommodification)는 에스핑 앤더슨이 제시한 개념으로, 노동자가 시장에 노동력을 팔지 않아도 국가가 제공하는 의료·교육·주거 등을 통해 일정 수준의 생활을 유지할 수 있는 정도를 말한다. 공공의료, 무상교육, 공공주택이 많을수록 탈상품화 수준이 높아진다. 아담 스미스와는 무관하다."
  },
  {
    "id": "ch3_005",
    "chapter": 3,
    "question": "다음 중 탈상품화 개념을 가장 잘 설명하고 있는 것은?",
    "options": [
      "상품을 정부가 시장에서 구매해서 국민들에게 무료로 나눠주는 현상을 설명하는 개념이다.",
      "사회주의 사회에서만 나타나는 현상이다.",
      "이 개념을 만든 사람은 에스핑 앤더슨(또는 에스핑 안데르센)이다.",
      "탈상품화는 노동자들의 소비패턴에 대한 설명과 깊은 연관이 있다."
    ],
    "answer": 2,
    "occurrence": [
      "19기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "탈상품화 개념의 창시자는 에스핑 앤더슨(Gøsta Esping-Andersen)이다. ①은 탈상품화의 부분적 설명이나 정확하지 않다(정부가 직접 구매·배분하는 것만이 아님). ②사회주의에만 국한되지 않고 자본주의 복지국가에서도 탈상품화를 측정한다. ④소비패턴과는 직접 관련이 없다."
  },
  {
    "id": "ch3_006",
    "chapter": 3,
    "question": "다음 중 탈상품화 개념을 가장 잘 설명하고 있는 것은?",
    "options": [
      "상품을 정부가 시장에서 구매해서 국민들에게 유상으로 나눠주는 현상을 설명하는 개념이다.",
      "사회주의 사회에서만 나타나는 현상이다.",
      "이 개념을 만든 사람은 아담 스미스이다.",
      "탈상품화는 복지국가의 수준을 보여주는 지표이다."
    ],
    "answer": 3,
    "occurrence": [
      "19기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "탈상품화는 에스핑 앤더슨이 복지국가 유형을 분류하기 위해 사용한 지표로, 노동력을 상품으로 팔지 않아도 생활할 수 있는 정도를 나타낸다. ④가 옳다: 탈상품화 수준이 높을수록 사회민주주의 복지국가에 가깝고, 낮을수록 자유주의 복지국가에 가깝다. ①유상이 아니라 무상이어야 한다. ②③은 틀림."
  },
  {
    "id": "ch3_007",
    "chapter": 3,
    "question": "다음 중 하이예크와 촘스키의 언급이 잘 연결된 것은?",
    "options": [
      "촘스키: 자발적 교환을 통한 시장이야 말로 다양성과 자유의 실현이 가능한 장소이다.",
      "촘스키: 시장이 정치에 우선하고 정치를 이끌어야 한다.",
      "하이예크: 시장은 민주주의의 학습의 장소이고 민주주의의 원형을 담고 있다.",
      "하이예크: 신자유주의는 시민이 아니라 쇼핑몰이 존재하는 소비자를 만들어 낸다."
    ],
    "answer": 2,
    "occurrence": [
      "16기말1학년",
      "18기말2학년",
      "18기말3학년",
      "19기말1학년",
      "19기말2학년",
      "15대체",
      "14동계",
      "16동계",
      "17동계",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 11,
    "explanation": "하이예크(Hayek)는 시장이 자발적 교환의 공간으로 민주주의를 학습하는 장소라고 주장했다. 촘스키(Chomsky)는 신자유주의를 비판하며 신자유주의가 시민이 아닌 소비자(쇼핑몰 속 소비자)를 만든다고 비판했다. ①②는 하이예크의 주장, ④는 촘스키의 주장이다."
  },
  {
    "id": "ch3_008",
    "chapter": 3,
    "question": "다음 중 대처리즘의 설명으로 옳은 것은?",
    "options": [
      "대처리즘은 보편적 복지를 강화하였다.",
      "대처리즘은 민영화를 비판하고 보편적 복지를 강화했다.",
      "대처리즘은 복지를 위한 공공지출의 삭감, 노동시장유연화, 국영기업의 민영화 등의 정책을 주장했다.",
      "대처리즘은 국민의 집을 짓고자 했다."
    ],
    "answer": 2,
    "occurrence": [
      "17기말1학년",
      "18기말2학년",
      "15대체",
      "17동계",
      "18동계"
    ],
    "frequencyCount": 5,
    "explanation": "대처리즘(Thatcherism)은 영국의 마거릿 대처 총리가 추진한 신자유주의 경제·사회 정책이다. 핵심은 공공지출 삭감, 세금 인하, 국영기업 민영화, 노동시장 유연화, 규제 완화이다. 보편적 복지 강화나 국민의 집(스웨덴 모델)과는 반대 방향이다."
  },
  {
    "id": "ch3_009",
    "chapter": 3,
    "question": "영국 보수당 수상인 캐머론의 큰 사회론(big society)을 잘 설명하고 있는 것은?",
    "options": [
      "큰 사회는 시장에 대한 통제를 통해 실현된다.",
      "대처리즘과 결별하고 블레처리즘을 지지한다.",
      "정부의 지출을 늘리고 민간과 지역사회의 참여확대 방안을 제시한다.",
      "정부의 권력을 민간에게 이양하고 사회의 책임성을 높인다."
    ],
    "answer": 3,
    "occurrence": [
      "15기말2학년",
      "18기말3학년",
      "13대체"
    ],
    "frequencyCount": 3,
    "explanation": "캐머론의 큰 사회론은 정부의 역할을 축소하고 민간·지역사회·자원봉사 등이 스스로 사회 문제를 해결해야 한다는 보수주의적 주장이다. ①시장 통제는 반대 방향이다. ②대처리즘의 연장선에 있다. ③정부 지출을 줄이고 민간에 이양한다(늘리는 것이 아님). ④가 옳다."
  },
  {
    "id": "ch3_010",
    "chapter": 3,
    "question": "다음 중 큰 사회론의 주장과 거리가 먼 것은?",
    "options": [
      "사람들은 관료, 지방정부, 중앙정부에게가 아니라 그들 스스로에게 문제의 해결을 찾아야 한다.",
      "정부는 권위주의적이고 융통성이 적다.",
      "국가가 아니라 사회다.",
      "시장은 국가에 의해 통제되어야 한다."
    ],
    "answer": 3,
    "occurrence": [
      "19기말1학년",
      "19기말2학년",
      "14동계",
      "17동계"
    ],
    "frequencyCount": 4,
    "explanation": "큰 사회론은 국가 역할을 최소화하고 민간과 사회의 자율적 책임을 강조한다. ①②③은 큰 사회론의 핵심 주장이다. ④시장을 국가가 통제해야 한다는 것은 사회민주주의 내지 케인즈주의 입장으로, 큰 사회론과는 반대다."
  },
  {
    "id": "ch3_011",
    "chapter": 3,
    "question": "다음은 선별주의와 보편주의를 설명하고 있다. 옳은 것은?",
    "options": [
      "선별주의는 자선조직협회와 깊은 연관이 있다.",
      "보편주의는 시장자유주의의 철학에 기반하고 있다.",
      "선별주의는 조건의 평등을 기회의 평등보다 강조하는 경향이 있다.",
      "보편주의는 기회의 평등을 주요 가치로 추구한다."
    ],
    "answer": 0,
    "occurrence": [
      "16기말1학년",
      "18동계"
    ],
    "frequencyCount": 2,
    "explanation": "①이 옳다: 자선조직협회(COS)는 개인을 심사하여 '가치 있는 빈민'과 '가치 없는 빈민'을 구별했는데, 이는 선별주의의 원형이다. ②보편주의는 사회민주주의 철학에 기반한다. ③선별주의는 기회의 평등을 강조하고, 조건의 평등은 보편주의가 강조한다. ④보편주의는 조건의 평등을 추구한다."
  },
  {
    "id": "ch3_012",
    "chapter": 3,
    "question": "잔여주의에 대한 설명으로 옳은 것은?",
    "options": [
      "모든 국민들에게 생활의 최소한의 조건을 만족시키려 한다.",
      "취약계층을 중심으로 선별하여 복지를 제공한다.",
      "자조보다 연대의 가치를 강조한다.",
      "소득이전의 정치에 깊이 관여를 한다."
    ],
    "answer": 1,
    "occurrence": [
      "16기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "①모든 국민 대상의 최저한 보장은 제도주의(보편주의)의 특성이다. ②가 옳다: 잔여주의는 시장과 가족이 해결하지 못한 경우에 한해 취약계층에게만 선별적으로 복지를 제공한다. ③연대보다 자조·자립을 강조한다. ④소득이전 정치는 제도주의 관련이 크다."
  },
  {
    "id": "ch3_013",
    "chapter": 3,
    "question": "다음의 묘사 중 성격이 다른 하나는?",
    "options": [
      "가난은 나라도 책임지지 못한다.",
      "사회임금이 높아서 노인과 장애인 거지가 거의 없다.",
      "하늘은 스스로 돕는 자를 돕기 때문에 사회탓을 하면 안된다.",
      "구두닦이가 서울대를 가듯이 열심히 노력하면 안되는 것이 없다."
    ],
    "answer": 1,
    "occurrence": [
      "16기말1학년",
      "18기말2학년",
      "19기말1학년",
      "19기말2학년",
      "17대체",
      "14동계",
      "18동계"
    ],
    "frequencyCount": 7,
    "explanation": "①③④는 모두 가난을 개인의 책임으로 보거나, 국가·사회의 역할을 부정하는 잔여주의(자유주의) 관점이다. ②만 '사회임금이 높다'는 표현으로 국가가 복지를 통해 빈곤을 해결한다는 제도주의(보편주의) 관점을 나타내므로, 나머지와 성격이 다르다."
  },
  {
    "id": "ch3_014",
    "chapter": 3,
    "question": "토끼와 거북이 우화를 사회복지유형과 연관지어 설명할 때 틀린 것은?",
    "options": [
      "선별주의자들이 좋아한다.",
      "기회의 평등을 담고 있다.",
      "누구든 열심히 하면 된다는 주장과 연결된다.",
      "사회적 연대를 통해 적극적인 자유를 누려야 한다."
    ],
    "answer": 3,
    "occurrence": [
      "15기말1학년",
      "18기말2학년",
      "17동계",
      "16대체",
      "19대체",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 7,
    "explanation": "토끼와 거북이 우화는 '열심히 노력하면 성공할 수 있다'는 메시지를 담고 있어 기회의 평등, 개인의 노력, 경쟁을 강조하는 선별주의(잔여주의) 관점과 연결된다. ④사회적 연대를 통한 적극적 자유는 제도주의(보편주의)의 가치로, 토끼와 거북이 우화와 연관이 없다."
  },
  {
    "id": "ch3_015",
    "chapter": 3,
    "question": "세월호 사건을 제도주의 관점에서 평가한 것과 거리가 먼 것은?",
    "options": [
      "선장과 선원의 잘못으로 발생했다.",
      "정부의 탈규제 정책이 불러온 참극이다.",
      "정부가 안전책임을 민간에게 위탁한 결과이다.",
      "근본적인 원인은 성장만을 보고 달려온 정부의 정책 때문이다."
    ],
    "answer": 0,
    "occurrence": [
      "15기말2학년",
      "18기말1학년",
      "17동계"
    ],
    "frequencyCount": 3,
    "explanation": "제도주의 관점은 사회문제의 원인을 개인이 아닌 사회구조와 제도에서 찾는다. ②③④는 탈규제, 민간위탁, 성장제일주의 정책 등 구조적 문제를 지적하는 제도주의 관점이다. ①은 선장 개인의 잘못에 원인을 귀속시키는 잔여주의 관점이므로 제도주의와 거리가 멀다."
  },
  {
    "id": "ch3_016",
    "chapter": 3,
    "question": "다음 중 신자유주의를 지지하는 프리드먼과 이를 비판하는 촘스키에 관해 서술한 것이다. 적절하지 못한 설명은?",
    "options": [
      "프리드먼: 자유인은 국가가 자신을 위해, 자신이 국가를 위해 무엇을 할 수 있는지 묻지 않는다.",
      "촘스키: 신자유주의에는 국민이 없다.",
      "프리드먼: 시장은 민주주의 학습 장소이다.",
      "촘스키: 신자유주의는 보편적 복지를 도입할 가능성이 크다."
    ],
    "answer": 3,
    "occurrence": [
      "15기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "①프리드먼은 케네디의 '국가에 무엇을 해줄 수 있는가'를 비판하며 국가 역할을 최소화하자고 주장했다. ②③은 각각 프리드먼과 촘스키의 올바른 언급이다. ④가 틀렸다: 촘스키는 신자유주의가 보편적 복지를 '축소'하고 불평등을 심화시킨다고 비판했다. '시장은 민주주의 학습 장소'는 하이예크의 주장이다."
  },
  {
    "id": "ch3_017",
    "chapter": 3,
    "question": "다음 중 신자유주의의 이론가들의 이야기로 틀린 것은?",
    "options": [
      "하이예크는 국가는 야경국가에 머물러야 한다는 고전적 자유주의를 받아들였다.",
      "하이예크는 시장의 자유가 확보되지 않는 사회는 노예로의 길에 접어들었다고 보았다.",
      "프리드만은 자유인이 국가와 무관하게 존재할 때 가장 자유로울 수 있다고 주장했다.",
      "프리드만은 국가가 국민의 집이 되어야 한다고 보았다."
    ],
    "answer": 3,
    "occurrence": [
      "18기말1학년",
      "18동계"
    ],
    "frequencyCount": 2,
    "explanation": "①하이예크는 국가가 최소한의 역할(야경국가)에 머물러야 한다고 주장했다. ②하이예크의 『노예로의 길』에서 나온 주장이다. ③프리드만은 개인의 자유가 국가로부터 독립될 때 가장 보장된다고 보았다. ④'국민의 집'은 스웨덴 사민당의 한손 총리가 주창한 보편복지 개념이다. 프리드만은 이를 비판했다."
  },
  {
    "id": "ch3_018",
    "chapter": 3,
    "question": "잔여주의와 제도주의를 설명한 표이다. 각각에 들어갈 내용은? [잔여주의 기본가치=?, 평등=기회의평등 / 제도주의 기본가치=?, 평등=?]",
    "options": [
      "㉠ 조건의 평등, ㉡ 경쟁",
      "㉠ 조건의 평등, ㉡ 연대",
      "㉠ 기회의 평등, ㉡ 연대",
      "㉠ 기회의 평등, ㉡ 경쟁"
    ],
    "answer": 2,
    "occurrence": [
      "17대체"
    ],
    "frequencyCount": 1,
    "explanation": "잔여주의의 기본 가치는 자립·자조·근면이며 기회의 평등을 추구한다. 제도주의의 기본 가치는 사회적 연대이며 조건의 평등(결과의 평등)을 추구한다. 따라서 ㉠은 기회의 평등(잔여주의의 평등관), ㉡은 연대(제도주의의 기본가치)가 된다."
  },
  {
    "id": "ch3_019",
    "chapter": 3,
    "question": "제3의 길에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "사회주의를 추구한다.",
      "재상품화를 지향한다.",
      "제3의 길은 사회투자국가를 추구한다.",
      "영국 노동당 수상인 토니블레어의 캐치프레이즈다."
    ],
    "answer": 0,
    "occurrence": [
      "14대체"
    ],
    "frequencyCount": 1,
    "explanation": "제3의 길은 앤서니 기든스가 이론화하고 토니 블레어가 실천한 노선으로, 사회민주주의와 신자유주의의 사이에서 '일을 위한 복지(workfare)', 사회투자국가를 지향한다. 탈상품화보다는 재상품화(시장 참여 장려)를 추구한다. ①사회주의 추구는 틀렸으며, 오히려 자본주의 시장경제를 인정한다."
  },
  {
    "id": "ch4_001",
    "chapter": 4,
    "question": "다음 중 탈상품화와 연관성이 적은 것은?",
    "options": [
      "사회적 임금",
      "높은 복지비 지출",
      "생계비를 벌기위해 박스를 줍는 노인들",
      "무상교육과 무상의료"
    ],
    "answer": 2,
    "occurrence": [
      "13기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "탈상품화란 노동력을 시장에 팔지 않아도 생활할 수 있는 정도를 의미한다. ①사회적 임금, ②복지비 지출, ④무상교육·의료는 모두 탈상품화를 높이는 요소들이다. ③박스를 주워 생계를 버는 노인의 모습은 시장임금에 의존해야 하는 낮은 탈상품화 상태의 상징으로, 탈상품화와 '반대'로 연관된다."
  },
  {
    "id": "ch4_002",
    "chapter": 4,
    "question": "다음 중 사회복지 프레임 중에서 성격이 다른 하나는?",
    "options": [
      "가난은 나라도 구하지 못한다.",
      "위험은 개인의 책임이다.",
      "선성장 후분배",
      "사회복지는 투자다."
    ],
    "answer": 3,
    "occurrence": [
      "13기말1학년",
      "19기말1학년",
      "14동계"
    ],
    "frequencyCount": 3,
    "explanation": "①②③은 사회복지를 비용이나 개인 문제로 보는 잔여주의·자유주의 프레임이다. ④만 '사회복지는 투자'라는 관점으로, 복지 지출이 인적자원 개발과 사회통합을 통해 장기적으로 경제 성장에 기여한다는 제도주의·보편주의 프레임이어서 나머지와 성격이 다르다."
  },
  {
    "id": "ch4_004",
    "chapter": 4,
    "question": "'어떤 세력이 자신의 철학을 정책으로 관철하는 것이 정치'라고 주장하는 정치의 삼각형을 설명한 것 중에 틀린 것은?",
    "options": [
      "이념은 어떤 세력이 가야할 나침반과 같다.",
      "이상(이념)이 일상(현실, 정책)이 되는 것은 세력관계와 깊이 연관된다.",
      "정책은 세력관계와 무관하지 않다.",
      "정책은 중립적이기 때문에 이념으로부터 분리하여 이해해야 한다."
    ],
    "answer": 3,
    "occurrence": [
      "15기말2학년",
      "17기말1학년",
      "17기말2학년",
      "18기말2학년",
      "18기말3학년",
      "19기말3학년",
      "13대체",
      "15대체",
      "16대체",
      "17동계",
      "19동계"
    ],
    "frequencyCount": 11,
    "explanation": "정치의 삼각형은 이념-세력-정책이 상호 연관되어 있다는 것이다. ①②③은 옳다. ④가 틀렸다: 정책은 중립적이지 않으며, 어떤 세력의 이념이 반영된 결과물이다. 복지정책도 예외가 아니어서 이념·세력관계를 함께 이해해야 한다."
  },
  {
    "id": "ch4_005",
    "chapter": 4,
    "question": "다음 중 버츠켈리즘에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "복지정치가 갈등과 타협의 정치에 기반한다는 것을 보여준다.",
      "복지정치가 윤리와 도덕에 기반하고 있다는 것을 보여준다.",
      "버츠켈리즘은 전후합의로도 불린다.",
      "노동당과 보수당의 사회복지정책이 유사함을 보여준다."
    ],
    "answer": 1,
    "occurrence": [
      "17기말1학년",
      "18기말2학년",
      "15대체"
    ],
    "frequencyCount": 3,
    "explanation": "버츠켈리즘(Butskellism)은 영국 보수당 버틀러(Butler)와 노동당 게이츠켈(Gaitskell)의 이름을 합성한 용어로, 양당이 복지국가 정책에 대해 합의를 이룬 전후합의를 상징한다. ①③④는 옳다. ②는 틀렸다: 버츠켈리즘은 윤리·도덕이 아니라 갈등과 타협의 정치적 과정을 통해 형성된 것을 보여준다."
  },
  {
    "id": "ch4_006",
    "chapter": 4,
    "question": "다음 중 보편적 복지를 실현하고 있는 사회현상을 설명하는 것으로 옳은 것은?",
    "options": [
      "한 재벌 상속자는 40km/h 구간에서 80km/h로 주행하다 일반인들과 똑같이 벌금 5만원을 냈다.",
      "참치캔을 따다가 다치면 가족과 개인을 탓한다.",
      "상대적으로 빈곤층이 부유층보다 세금폭탄을 맞는다.",
      "한 재벌 상속자는 40km/h 구간에서 80km/h로 주행하다 약 2억 6천만원의 범칙금을 냈다."
    ],
    "answer": 3,
    "occurrence": [
      "15기말1학년",
      "18기말2학년",
      "19기말2학년",
      "17동계",
      "14동계",
      "19동계"
    ],
    "frequencyCount": 6,
    "explanation": "보편적 복지는 소득에 비례한 부담(누진 원칙)을 강조한다. ④는 핀란드식 소득비례 범칙금 사례로, 재산이 많을수록 더 많은 범칙금을 내는 누진적 원칙이 적용된 보편주의 사례다. ①은 소득과 무관하게 동일 금액 부과로 역진적이다. ②③은 잔여주의 현상이다."
  },
  {
    "id": "ch4_007",
    "chapter": 4,
    "question": "사회복지와 민주주의의 상관성을 가장 잘 보여주는 권리는?",
    "options": [
      "참정권",
      "정치권",
      "공민권",
      "사회권"
    ],
    "answer": 3,
    "occurrence": [
      "16기말2학년",
      "17기말2학년",
      "18기말1학년",
      "18기말3학년",
      "19기말1학년",
      "19기말3학년",
      "17대체",
      "14동계",
      "17동계",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 11,
    "explanation": "마셜(Marshall)의 시민권 3단계 이론에서 사회권(social rights)은 교육, 의료, 소득 보장 등 사회적 위험으로부터 시민을 보호하는 권리다. 사회복지는 바로 이 사회권의 실현을 목표로 하며, 민주주의의 심화와 함께 발전한다."
  },
  {
    "id": "ch4_008",
    "chapter": 4,
    "question": "사회임금과 시장임금에 대한 설명으로 옳은 것은?",
    "options": [
      "무상의료, 무상교육 등은 시장임금이다.",
      "월급은 사회임금이다.",
      "탈상품화 수준이 높아지면 사회임금은 낮아진다.",
      "소득 중 시장임금에 비해 사회임금이 차지하는 비중은 한국이 스웨덴 보다 낮다."
    ],
    "answer": 3,
    "occurrence": [
      "17기말1학년",
      "15대체"
    ],
    "frequencyCount": 2,
    "explanation": "시장임금은 회사·고용주가 지급하는 급여이고, 사회임금은 국가가 의료·교육·주거·교통 등으로 제공하는 서비스의 금전적 가치다. ①무상의료·무상교육은 사회임금이다. ②월급은 시장임금이다. ③탈상품화 수준이 높을수록 사회임금도 높아진다. ④가 옳다: 스웨덴은 사회임금 비중이 높고, 한국은 낮다."
  },
  {
    "id": "ch4_009",
    "chapter": 4,
    "question": "복지정치를 타협의 정치라고 볼 때 연관성이 적은 것은?",
    "options": [
      "버츠캘리즘",
      "민주적 계급투쟁과 전후합의",
      "정부의 결단을 통한 보편적 복지의 도입",
      "당사자들 간의 지속적인 토론과 협상"
    ],
    "answer": 2,
    "occurrence": [
      "15기말2학년",
      "17동계"
    ],
    "frequencyCount": 2,
    "explanation": "복지정치의 타협적 성격은 ①버츠켈리즘(양당 합의), ②계급 간 민주적 협상, ④지속적 토론과 합의 등으로 나타난다. ③'정부의 결단'은 일방적 하향식 결정으로, 갈등과 타협의 정치(민주적 복지정치)와 거리가 멀다."
  },
  {
    "id": "ch4_010",
    "chapter": 4,
    "question": "사회복지와 정치의 관계를 설명한 것으로 성격이 다른 것은?",
    "options": [
      "사회복지는 전문직이기 때문에 중립적인 태도를 가져야 한다.",
      "사회복지는 정치와 무관하게 행동해야 한다.",
      "사회복지는 지배이데올로기를 폭로할 수 있어야 한다.",
      "사회복지는 서비스 전달자 역할만 해야 한다."
    ],
    "answer": 2,
    "occurrence": [
      "15기말2학년",
      "18기말1학년",
      "17동계"
    ],
    "frequencyCount": 3,
    "explanation": "①②④는 사회복지가 정치와 무관해야 한다는 탈정치적·잔여주의 관점이다. ③만 사회복지가 지배이데올로기를 비판하고 구조적 불평등에 맞서야 한다는 제도주의·급진적 관점으로, 나머지와 성격이 다르다."
  },
  {
    "id": "ch5_001",
    "chapter": 5,
    "question": "다음 중 영국의 신구빈법에 대한 설명으로 옳은 것은?",
    "options": [
      "빈곤층에 매우 관대한 법이었다.",
      "신빈민법의 시행으로 빈곤층이 급격히 줄어들었다.",
      "열등처우의 원칙은 빈민들의 삶을 향상시켰다.",
      "원외구호금지의 원칙을 담고 있다."
    ],
    "answer": 3,
    "occurrence": [
      "16기말1학년",
      "16기말2학년",
      "19기말1학년",
      "19기말2학년",
      "19기말3학년",
      "14동계",
      "16동계"
    ],
    "frequencyCount": 7,
    "explanation": "1834년 영국 신구빈법(Poor Law Amendment Act)의 핵심 원칙은 ①원내구호(작업장에 들어와야만 구호) ②열등처우(빈민의 생활 수준을 최저임금 노동자보다 낮게 유지)이다. 원외구호를 금지했으므로 ④가 옳다. 빈민에게 가혹하였고, 오히려 재원이 절감되었으며, 빈민 생활을 악화시켰다."
  },
  {
    "id": "ch5_002",
    "chapter": 5,
    "question": "다음 중 영국의 신빈민법 또는(신구빈법)에 대한 설명으로 옳은 것은?",
    "options": [
      "이 법을 제정한 사람들은 빈곤의 원인을 저임금에서 찾았다.",
      "이 법의 시행으로 복지재원이 크게 늘었다.",
      "열등처우금지의 원칙으로 수급권자들의 삶은 더 힘들었다.",
      "원내구호금지의 원칙을 담고 있다."
    ],
    "answer": 2,
    "occurrence": [
      "17기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "①이 법 제정자들은 빈곤 원인을 개인의 나태함에서 찾았다(저임금이 아님). ②신구빈법 시행으로 재원이 '감소'했다. ③이 옳다: 열등처우의 원칙은 구호를 받는 빈민의 생활 수준을 최저 임금노동자보다 낮게 책정하여 수급권자의 삶을 더 힘들게 만들었다. ④원내구호금지가 아니라 원외구호금지가 원칙이다."
  },
  {
    "id": "ch5_003",
    "chapter": 5,
    "question": "신구빈법과 연관성이 큰 것만 모아 놓은 것은?",
    "options": [
      "㉠열등처우의 원칙, ㉡원외구호금지의 원칙, ㉢자선조직협회, ㉣소수파보고서 중 → ㉠㉡㉣",
      "㉠열등처우의 원칙, ㉡원외구호금지의 원칙, ㉢자선조직협회, ㉣소수파보고서 중 → ㉡㉢",
      "㉠열등처우의 원칙, ㉡원외구호금지의 원칙, ㉢자선조직협회, ㉣소수파보고서 중 → ㉠㉡㉢",
      "㉠열등처우의 원칙, ㉡원외구호금지의 원칙, ㉢자선조직협회, ㉣소수파보고서 중 → ㉡㉢㉣"
    ],
    "answer": 2,
    "occurrence": [
      "15기말2학년",
      "16대체",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 4,
    "explanation": "신구빈법(1834)과 연관성이 큰 것: ㉠열등처우의 원칙(빈민 생활을 최저 임금노동자보다 낮게 유지), ㉡원외구호금지의 원칙(작업장 입소 강제), ㉢자선조직협회(COS, 같은 시기 잔여주의 기반 조직). ㉣소수파보고서는 신구빈법에 '반대'하는 개혁적 보고서(베아트리스 웹 주도)로, 오히려 신구빈법과 대립되는 개념이다."
  },
  {
    "id": "ch5_004",
    "chapter": 5,
    "question": "신구빈법과 연관성이 적은 것은?",
    "options": [
      "열등처우의 원칙",
      "원외구호금지의 원칙",
      "페이비언 소사이어티",
      "다수파보고서"
    ],
    "answer": 2,
    "occurrence": [
      "19기말1학년",
      "14대체",
      "14동계",
      "19동계"
    ],
    "frequencyCount": 4,
    "explanation": "신구빈법과 직접 연관된 것은 열등처우의 원칙, 원외구호금지의 원칙, 자선조직협회(COS)다. 다수파보고서는 1909년 구빈법위원회에서 기존 구빈법을 유지·보완하자는 보고서(신구빈법과 어느 정도 연관). 페이비언 소사이어티(Fabian Society)는 점진적 사회주의를 추구한 단체로 소수파보고서(구빈법 폐지 주장)와 연관되며, 신구빈법과는 성격이 다르다."
  },
  {
    "id": "ch5_005",
    "chapter": 5,
    "question": "빈곤에 대한 설명 중 옳은 것은?",
    "options": [
      "자유주의는 빈곤을 사회의 탓으로 보는 경향이 강하다.",
      "가난은 나라도 구하지 못한다는 생각은 신자유주의의 입장과 일맥상통한다.",
      "가난은 죄악이라는 생각은 사회민주주의 국가유형에서 강하게 나타난다.",
      "상대적 빈곤은 복지국가의 등장으로 사라졌다."
    ],
    "answer": 1,
    "occurrence": [
      "14기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "①자유주의는 빈곤을 개인의 탓으로 본다. ②가 옳다: '가난은 나라도 구하지 못한다'는 국가의 복지 책임을 부정하는 관점으로 신자유주의와 맥락을 같이한다. ③'가난은 죄악'이라는 칼뱅주의적 생각은 자유주의 국가유형(미국 등)에서 강하다. ④상대적 빈곤은 복지국가가 등장해도 여전히 존재한다."
  },
  {
    "id": "ch5_006",
    "chapter": 5,
    "question": "빈곤에 대한 설명 중 틀린 것은?",
    "options": [
      "자유주의는 빈곤을 개인의 탓으로 보는 경향이 강하다.",
      "가난은 나라가 책임져야 한다는 생각은 중세봉건제때부터 존재했다.",
      "가난은 죄악이라는 생각은 자유주의 국가유형에서 강하게 나타난다.",
      "상대적 빈곤은 복지국가의 등장에도 불구하고 여전히 존재한다."
    ],
    "answer": 1,
    "occurrence": [
      "16기말1학년",
      "17기말2학년",
      "18기말3학년",
      "16동계",
      "18동계"
    ],
    "frequencyCount": 5,
    "explanation": "①③④는 옳다. ②가 틀렸다: '가난은 나라가 책임져야 한다'는 사회권적 복지 개념은 근대 이후(특히 20세기 복지국가 형성기)에 등장했다. 중세봉건제에서는 구호가 교회의 자선이나 영주의 온정에 의존했으며, 빈곤에 대한 국가 책임 개념은 존재하지 않았다."
  },
  {
    "id": "ch5_007",
    "chapter": 5,
    "question": "아래 역사적 제도주의 그림에 대한 설명으로 옳은 것은? [그림 설명: 역사적 제도주의 순환 다이어그램. 역사적 사건 발생 → 정치적 권력관계 형성 → 제도 탄생 → 그 제도가 다시 정치를 규정 → 새 역사적 사건 발생의 반복 순환 구조를 나타낸다.]",
    "options": [
      "탈상품화를 설명하고 있다.",
      "한번 만들어진 제도는 영원히 반복된다.",
      "제도는 정치적 관계의 산물이다.",
      "역사적 사건은 역사와 관련있지 정치와는 무관하다."
    ],
    "answer": 2,
    "occurrence": [
      "16기말1학년",
      "18기말1학년",
      "18동계"
    ],
    "frequencyCount": 3,
    "explanation": "역사적 제도주의(Historical Institutionalism)는 제도가 역사적 사건과 정치적 권력관계의 산물임을 강조한다. ①탈상품화와 무관하다. ②제도는 영원하지 않고 새로운 역사적 사건과 정치로 변한다. ③이 옳다: 제도는 특정 시기의 권력관계와 정치적 타협의 결과물이다. ④역사적 사건의 이면에는 항상 정치적 권력관계가 있다."
  },
  {
    "id": "ch5_008",
    "chapter": 5,
    "question": "아래 역사적 제도주의 그림에 대한 설명으로 틀린 것은? [그림 설명: 역사적 제도주의 순환 다이어그램. 역사적 사건 발생 → 정치적 권력관계 형성 → 제도 탄생 → 그 제도가 다시 정치를 규정 → 새 역사적 사건 발생의 반복 순환 구조를 나타낸다.]",
    "options": [
      "역사적 제도주의를 설명하고 있다.",
      "제도는 정치적 관계의 산물이다.",
      "한번 만들어진 제도는 정치를 규정한다.",
      "역사적 사건은 역사와 관련되어 있지만 정치와는 무관하다."
    ],
    "answer": 3,
    "occurrence": [
      "15기말1학년",
      "17기말1학년",
      "18기말1학년",
      "19기말3학년",
      "14동계",
      "17동계"
    ],
    "frequencyCount": 6,
    "explanation": "①②③은 모두 역사적 제도주의의 핵심 내용이다. ④가 틀렸다: 역사적 사건은 항상 정치적 권력관계와 연동되어 있으며, 사건을 계기로 권력관계가 재편되고 새로운 제도가 만들어진다. 역사적 사건을 정치와 분리해서 볼 수 없다."
  },
  {
    "id": "ch5_009",
    "chapter": 5,
    "question": "빈곤에 대한 설명 중 옳은 것은?",
    "options": [
      "진보주의자들은 빈곤을 운명으로 보는 경향이 강하다.",
      "가난은 나라가 책임져야 한다는 생각은 잔여적 복지를 지지하는 입장과 연관된다.",
      "가난은 죄악이라는 생각은 복지국가에서 강하게 나타난다.",
      "상대적 빈곤은 보편적 복지국가보다 잔여적 복지국가에서 강하게 나타난다."
    ],
    "answer": 3,
    "occurrence": [
      "19기말3학년"
    ],
    "frequencyCount": 1,
    "explanation": "①빈곤을 '운명'으로 보는 경향은 보수주의자들에게 강하다. ②'가난은 나라가 책임져야 한다'는 제도주의·보편주의 입장이다. ③'가난은 죄악'이라는 생각은 자유주의 국가유형에서 강하다. ④가 옳다: 사회적 불평등과 상대적 빈곤은 잔여적(선별적) 복지국가에서 더 심하게 나타나고, 보편적 복지국가에서는 소득이전 효과로 완화된다."
  },
  {
    "id": "ch5_010",
    "chapter": 5,
    "question": "다음 중 영국의 신구빈법에 대한 설명으로 옳은 것은?",
    "options": [
      "최고생활의 보장",
      "구조적인 문제에 관심",
      "열등처우의 원칙을 갖고 있음",
      "잔여적 복지보다 제도적 복지에 근접"
    ],
    "answer": 2,
    "occurrence": [
      "17기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "신구빈법은 최저생활 보장이 아니라 '열등처우의 원칙'(빈민의 생활을 최저 임금노동자보다 낮게 책정)을 핵심으로 하며, 구조적 문제보다는 개인의 나태함을 빈곤 원인으로 보았다. 이는 전형적인 잔여주의 복지이다. ③이 유일하게 옳다."
  },
  {
    "id": "ch6_001",
    "chapter": 6,
    "question": "다음 중 복지국가의 시민들의 모습을 묘사한 것으로 옳은 것은?",
    "options": [
      "베버리지 보고서를 읽고 토론한 영국의 시민들이 2차대전 이후 노동당정부를 선택했다.",
      "스웨덴의 독재정부가 시민들의 요구를 수용하여 복지국가를 만들었다.",
      "미국의 시민들은 높은 연대의식을 갖고 있다.",
      "신자유주의 이후 영국의 복지국가의 쇠퇴가 급격하게 진행되지 않은 이유는 정치인들 간 합의 때문이다."
    ],
    "answer": 0,
    "occurrence": [
      "15기말2학년",
      "16대체",
      "17동계",
      "18동계"
    ],
    "frequencyCount": 4,
    "explanation": "①이 옳다: 2차대전 중 베버리지 보고서가 영국 전역에 배포·토론되었고, 종전 후 영국 시민들은 복지국가 건설을 공약한 노동당을 선택했다. ②스웨덴 복지국가는 독재정부가 아니라 사민당·노동조합·시민의 민주적 타협으로 형성됐다. ③미국 시민들은 연대의식이 '낮다'고 알려져 있다. ④영국 복지국가가 쇠퇴하지 않은 이유는 정치인 합의보다 시민들의 저항 때문이다."
  },
  {
    "id": "ch6_002",
    "chapter": 6,
    "question": "다음 중 복지국가의 형성과 유지에서 시민들의 모습을 묘사한 것 중 틀린 것은?",
    "options": [
      "베버리지 보고서를 읽고 토론한 영국의 시민들이 2차대전 이후 노동당정부를 선택했다.",
      "스웨덴의 학습동아리에 모인 시민들의 토론과 자각이 스웨덴 사민당 정부의 집권에 영향을 미쳤다.",
      "미국의 시민들은 낮은 연대의식을 갖고 있다.",
      "신자유주의 이후 영국의 복지국가의 쇠퇴가 급격하게 진행되지 않은 이유는 정치인들 간 합의 때문이다."
    ],
    "answer": 3,
    "occurrence": [
      "17기말2학년",
      "18기말3학년",
      "19기말2학년",
      "16대체",
      "14동계",
      "19동계"
    ],
    "frequencyCount": 6,
    "explanation": "①②③은 모두 옳다. ④가 틀렸다: 신자유주의 공세 이후에도 영국 복지국가가 급격히 해체되지 않은 주된 이유는 복지 수급자인 시민들의 저항과 지지 때문이지, 정치인들 간의 합의 때문이 아니다. 복지국가는 위로부터의 선물이 아니라 아래로부터 시민들이 지켜낸 것이다."
  },
  {
    "id": "ch6_003",
    "chapter": 6,
    "question": "아래 그림(취업에 따라 달라지는 노동자의 상이한 상태)에 대한 설명으로 옳은 것은?",
    "options": [
      "노동자들이 A, B, C, D가 하나의 노조에 가입하는 것이 기업별 노조형태이다.",
      "삼자협의주의는 A, B, C, D 노동자들이 기업별 노조으로 단결할 때 가능성이 높아진다.",
      "비정규직 D는 연대임금제도를 통해 동일노동 동일임금을 받을 수 있다.",
      "기업별 노조하에서도 비정규직 D는 동일노동 동일임금을 받을 가능성이 매우 높다."
    ],
    "answer": 2,
    "occurrence": [
      "16기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "①A, B, C, D가 하나의 노조에 가입하는 것은 '기업별'이 아니라 '산업별' 노조 형태이다. ②삼자협의주의는 산업별 노조로 단결할 때 가능성이 높아진다. ③이 옳다: 렌마이드너 모델(연대임금제도)은 동일노동 동일임금을 실현함으로써 중소기업 비정규직 D도 대기업 정규직 수준의 임금을 받을 수 있게 한다. ④기업별 노조에서는 같은 중소기업 소속끼리만 교섭하므로 D가 동일 임금을 받기 어렵다."
  },
  {
    "id": "ch6_004",
    "chapter": 6,
    "question": "아래 그림(취업에 따라 달라지는 노동자의 상이한 상태)에 대한 설명으로 옳은 것은?",
    "options": [
      "노동자들이 A, B, C, D가 하나의 노조에 가입된 형태가 산업별 노조형태이다.",
      "삼자협의주의는 A, B, C, D 노동자들이 기업별 노조으로 단결할 때 가능성 높아진다.",
      "비정규직 D는 조직형태와 상관없이 언제나 근로빈곤층이 된다.",
      "정규직 A는 산별노조를 관료주의라고 보아 항상 반대하는 경향이 있다."
    ],
    "answer": 0,
    "occurrence": [
      "18기말1학년",
      "19기말3학년"
    ],
    "frequencyCount": 2,
    "explanation": "①이 옳다: A, B, C, D가 기업의 경계를 넘어 하나의 노조에 가입하는 것이 산업별 노조 형태이다. ②삼자협의주의는 산업별 노조 단결 시 가능성이 높아진다. ③연대임금제를 통해 D도 적정 임금을 받을 수 있다. ④산별노조에 대한 반대는 일반화할 수 없다."
  },
  {
    "id": "ch6_005",
    "chapter": 6,
    "question": "아래 그림(취업에 따라 달라지는 노동자의 상이한 상태)에 대한 설명으로 옳은 것은?",
    "options": [
      "노동자들이 A, B, C, D가 하나의 노조에 가입하는 것을 기업별 노조형태이다.",
      "삼자협의주의는 A, B, C, D 노동자들이 하나의 노조로 단결할 때 가능성이 높아진다.",
      "비정규직 D는 조직형태와 상관없이 언제나 근로빈곤층이 된다.",
      "정규직 A는 산별노조를 관료주의라고 보아 항상 반대하는 경향이 있다."
    ],
    "answer": 1,
    "occurrence": [
      "18동계"
    ],
    "frequencyCount": 1,
    "explanation": "①하나의 노조에 가입하는 것은 산업별 노조 형태이다. ②이 옳다: 모든 고용형태를 초월하여 하나의 산별노조로 단결할 때, 노동조합·사용자·정부가 참여하는 삼자협의주의가 가능해진다. ③조직 형태에 따라 달라질 수 있다. ④일반화할 수 없다."
  },
  {
    "id": "ch6_006",
    "chapter": 6,
    "question": "노동조합과 복지국가 유형과의 상관성에 대한 설명으로 옳은 것은?",
    "options": [
      "노동조합의 조직률은 미국보다 스웨덴이 높다.",
      "미국의 노동조합은 공화당의 집권과 복지국가의 형성에 큰 역할을 했다.",
      "미국의 노동조합은 정치에 깊이 관여해 왔다.",
      "미국 노동조합의 지도자 콤퍼스는 국가의 개입을 강력하게 원했다."
    ],
    "answer": 0,
    "occurrence": [
      "18기말3학년",
      "19기말1학년",
      "16기말2학년",
      "14동계",
      "16동계"
    ],
    "frequencyCount": 5,
    "explanation": "①이 옳다: 스웨덴의 노동조합 조직률은 세계 최고 수준이며, 미국은 매우 낮다. ②미국 노동조합은 민주당과 협력했으나 복지국가보다는 기업별 접근을 했다. ③미국 노동조합은 정치적 관여를 최소화했다. ④미국 노조 지도자 곰퍼스는 '순수하고 단순한 노동운동'을 주창하며 국가 개입을 불신했다."
  },
  {
    "id": "ch6_007",
    "chapter": 6,
    "question": "노동조합과 복지국가의 유형과의 상관성에 대한 설명으로 옳은 것은?",
    "options": [
      "노동조합의 조직률은 스웨덴 보다 미국이 높다.",
      "스웨덴 노동조합은 사민당의 집권과 복지국가의 형성에 큰 역할을 했다.",
      "미국의 노동조합은 정치에 깊이 관여해 왔다.",
      "미국 노동조합의 지도자 콤퍼스는 국가의 개입을 강력하게 원했다."
    ],
    "answer": 1,
    "occurrence": [
      "18기말1학년",
      "18동계"
    ],
    "frequencyCount": 2,
    "explanation": "①스웨덴이 미국보다 노조 조직률이 훨씬 높다. ②이 옳다: 스웨덴 노동조합(LO)은 사민당과 긴밀히 협력하여 복지국가 형성의 핵심 세력이 되었다. ③④미국 노조는 정치적 관어루 최소화하고 국가 개입을 불신했다."
  },
  {
    "id": "ch6_008",
    "chapter": 6,
    "question": "노동조합과 복지국가의 유형과의 상관성에 대한 설명으로 거리가 먼 것은?",
    "options": [
      "노동조합의 조직률은 미국보다 스웨덴이 높다.",
      "미국의 노동조합은 공화당의 집권과 복지국가의 형성에 큰 역할을 했다.",
      "미국의 노동조합은 정치에 깊이 관여하지 않았다.",
      "미국 노동조합의 지도자 콤퍼스는 국가의 개입을 불신했다."
    ],
    "answer": 1,
    "occurrence": [
      "19기말2학년",
      "19동계"
    ],
    "frequencyCount": 2,
    "explanation": "①③④는 옳다. ②가 거리가 멀다: 미국 노동조합은 공화당이 아니라 민주당과 협력했으나 복지국가 형성에 주도적인 역할을 하지는 못했다. 미국 노조는 기업별·경제적 이익 중심의 노동운동을 전개했다."
  },
  {
    "id": "ch6_009",
    "chapter": 6,
    "question": "렌마이드너 모델은 연대임금제도를 실현했다. 이것은 동일노동 동일임금을 의미하는데, 이것으로 인해 각 주체들 간의 손익계산으로 틀린 것은?",
    "options": [
      "중소기업 비정규직 노동자들은 임금이 오른다.",
      "모든 기업에게는 비용측면에서 손해이다.",
      "정부는 사회통합의 차원에서 이익을 본다.",
      "중소기업의 정규직 노동자들은 임금에서 이익을 볼 개연성이 높다."
    ],
    "answer": 1,
    "occurrence": [
      "17기말1학년",
      "18기말3학년",
      "13대체",
      "17동계",
      "18동계"
    ],
    "frequencyCount": 5,
    "explanation": "②가 틀렸다: 모든 기업이 손해가 아니다. 대기업은 기존에 정규직에게 많이 주던 임금이 하향 평준화되어 오히려 비용이 절감된다(이익). 손해를 보는 것은 주로 중소기업이다."
  },
  {
    "id": "ch6_010",
    "chapter": 6,
    "question": "동일노동 동일임금이 실현되었을 때 손익계산으로 틀린 것은?",
    "options": [
      "중소기업의 비정규직 노동자들은 임금이 오른다.",
      "대기업 노동자들의 임금이 오른다.",
      "정부는 사회통합의 차원에서 이익을 본다.",
      "중소기업의 정규직 노동자들은 임금에서 이익을 볼 개연성이 높다."
    ],
    "answer": 1,
    "occurrence": [
      "18기말2학년",
      "14동계",
      "19동계"
    ],
    "frequencyCount": 3,
    "explanation": "②가 틀렸다: 대기업 정규직 노동자들은 오히려 임금이 내려가거나 동결된다. 대기업은 이전에 시장임금보다 높게 정규직에게 임금을 주었지만, 동일임금 적용 후 이 프리미엄이 사라지기 때문이다."
  },
  {
    "id": "ch6_011",
    "chapter": 6,
    "question": "동일노동 동일임금이 실현되었을 때 손익계산으로 틀린 것은?",
    "options": [
      "중소기업의 비정규직 노동자들은 임금이 오른다.",
      "대기업 노동자들의 임금이 내린다.",
      "정부는 사회통합의 차원에서 손해를 본다.",
      "대기업 사장은 정규직에게 임금을 적게 줄 수 있다."
    ],
    "answer": 2,
    "occurrence": [
      "19기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "③이 틀렸다: 정부는 동일노동 동일임금 제도를 통해 소득 불평등이 줄어들고 사회통합이 이루어지므로 '이익'을 본다. '손해'라는 것이 틀렸다."
  },
  {
    "id": "ch6_012",
    "chapter": 6,
    "question": "복지국가를 학습조직의 맥락에서 설명한 것과 거리가 먼 것은?",
    "options": [
      "지배의 정치문화를 해방의 대화를 통해 극복하려 한다.",
      "스웨덴의 학습동아리 민주주의는 복지국가형성과 깊은 연관이 있다.",
      "생각의 조직화를 통한 사람의 조직화 방법이다.",
      "국가의 이념을 학습함으로써 순응하는 국민을 형성한다."
    ],
    "answer": 3,
    "occurrence": [
      "16동계"
    ],
    "frequencyCount": 1,
    "explanation": "④'국가의 이념을 학습하여 순응하는 국민을 형성'하는 것은 오히려 지배 이데올로기 재생산으로, 복지국가의 학습조직 맥락(해방적 학습)과 정반대이다."
  },
  {
    "id": "ch7_001",
    "chapter": 7,
    "question": "연민의 집에 대한 설명으로 옳은 것은?",
    "options": [
      "레이건과 대처의 정책에 기반하고 있고 빈자와 부자의 두 국민전략이라는 비판을 받는다.",
      "양극화를 완전하게 해결하는데 기여해 왔다.",
      "정부의 적극적 시장 개입과 노사타협을 통해 노동시장유연화를 추구한다.",
      "어느 집에 태어났든지 간에 출발선을 같게 해야 한다는 철학을 기반으로 한다."
    ],
    "answer": 0,
    "occurrence": [
      "13기말1학년",
      "15기말1학년",
      "17기말1학년",
      "18기말1학년",
      "18기말2학년",
      "16대체",
      "17대체",
      "16동계",
      "17동계"
    ],
    "frequencyCount": 9,
    "explanation": "연민의 집은 자유주의 복지국가 유형을 상징한다. 레이건·대처의 신자유주의 정책에 기반하며, 빈자를 연민의 시선으로 바라보되 시장 경쟁과 개인 책임을 강조한다. ②양극화를 해결하지 못했다. ③④는 국민의 집에 해당한다."
  },
  {
    "id": "ch7_002",
    "chapter": 7,
    "question": "연민의 집에 대한 설명으로 거리가 가장 먼 것은?",
    "options": [
      "레이건과 대처의 정책에 기반하고 있으며 두 국민전략이라는 비판을 받는다.",
      "양극화 문제를 해결하지 못했다.",
      "정부의 적극적 시장 개입과 노사타협을 통해 노동시장유연화를 추구한다.",
      "조건의 평등이 아니라 기회의 평등에 기반하고 있다."
    ],
    "answer": 2,
    "occurrence": [
      "19기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "③이 거리가 가장 멀다: 연민의 집은 정부의 '최소한' 개입을 지향하고 시장 자율에 맡긴다. 노사타협이나 정부의 적극적 시장 개입은 사회민주주의 복지국가의 특성이다."
  },
  {
    "id": "ch7_003",
    "chapter": 7,
    "question": "스웨덴의 국민의 집을 설명한 것 중에서 틀린 것은?",
    "options": [
      "빈곤의 원인이 게으름 때문이라고 보고 전국민을 대상으로 하는 적극적 노동시장정책을 실시한다.",
      "계급적대가 아니라 타협을 통해 사회적 임금을 확대하는 전략을 선택했다.",
      "복지와 성장을 동시에 추구했다.",
      "남성의 여성화와 탈가족화를 통한 성평등의 실현하려고 노력한다."
    ],
    "answer": 0,
    "occurrence": [
      "19기말1학년",
      "19기말2학년",
      "13대체",
      "14대체"
    ],
    "frequencyCount": 4,
    "explanation": "①이 틀렸다: 국민의 집은 빈곤의 원인을 '게으름'(개인)에서 찾지 않는다. 오히려 구조적 문제를 인식하고 전국민을 대상으로 적극적 노동시장 정책을 펼쳤다."
  },
  {
    "id": "ch7_004",
    "chapter": 7,
    "question": "국민의 집에 대한 설명으로 옳은 것은?",
    "options": [
      "1:99 사회로 양극화 되어 두 국민전략이라는 비판을 받는다.",
      "양극화를 해결하는데 실패했다.",
      "정부의 적극적 시장 개입과 노사타협을 통해 노동시장유연화를 추구한다.",
      "어느 집에 태어났든지 간에 출발선을 같게 해야 한다는 철학을 기반으로 한다."
    ],
    "answer": 3,
    "occurrence": [
      "15대체"
    ],
    "frequencyCount": 1,
    "explanation": "국민의 집은 스웨덴 사민당의 한손 총리가 제창한 개념이다. ①②는 연민의 집에 해당한다. ③노동시장 유연화가 아니라 안정화다. ④이 옳다: 조건의 평등, 출발선의 평등이 핵심 철학이다."
  },
  {
    "id": "ch7_005",
    "chapter": 7,
    "question": "에스핑-앤더슨의 복지국가유형에 대한 설명으로 타당하지 않은 것은?",
    "options": [
      "유형화 기준은 탈상품화 또는 계층화이다.",
      "사회민주주의 복지국가는 탈상품화가 가장 낮은 유형이다.",
      "자유주의 복지국가는 복지의 재분배효과가 미약한 편이다.",
      "자유주의 복지국가는 공공부조프로그램을 강조한다."
    ],
    "answer": 1,
    "occurrence": [
      "16기말1학년",
      "17기말1학년",
      "17기말2학년",
      "18기말2학년",
      "15대체",
      "17대체",
      "16동계",
      "17동계",
      "18동계"
    ],
    "frequencyCount": 9,
    "explanation": "②가 틀렸다: 사회민주주의 복지국가는 탈상품화가 '가장 높은' 유형이다. ③자유주의 복지국가는 선별주의에 기반하므로 재분배 효과가 미약하다. ④공공부조 강조가 자유주의의 특성이다."
  },
  {
    "id": "ch7_006",
    "chapter": 7,
    "question": "사회민주주의 복지국가에 대한 설명으로 옳은 것은?",
    "options": [
      "사회임금에 관심이 많다.",
      "시장질서를 우선에 놓고 노동자들의 근면과 성실을 강조한다.",
      "소득이전은 시민들의 의존성을 증가시킬 것으로 본다.",
      "계층화가 불가피하다고 보고 개인의 책임으로 돌린다."
    ],
    "answer": 0,
    "occurrence": [
      "16기말2학년",
      "17동계"
    ],
    "frequencyCount": 2,
    "explanation": "①이 옳다: 사회민주주의 복지국가는 무상의료·무상교육·공공주거 등 사회적 임금을 중시한다. ②③④는 자유주의(잔여주의) 복지국가의 설명이다."
  },
  {
    "id": "ch7_007",
    "chapter": 7,
    "question": "다음의 표 중에서 괄호 안에 들어갈 단어로 옳은 것은? [표: 잔여주의 문제의 원인=㉠ / 제도주의 문제의 원인=㉡]",
    "options": [
      "㉠ 국가 ㉡ 시장",
      "㉠ 개인 ㉡ 가족",
      "㉠ 개인과 가족 ㉡ 국가",
      "㉠ 국가 ㉡ 개인과 가족"
    ],
    "answer": 2,
    "occurrence": [
      "18기말1학년",
      "19기말3학년",
      "18동계"
    ],
    "frequencyCount": 3,
    "explanation": "㉠=개인과 가족, ㉡=국가(와 사회)이다. 잔여주의는 개인의 나태에서 문제 원인을 찾고, 제도주의는 사회 구조에서 원인을 찾는다."
  },
  {
    "id": "ch7_008",
    "chapter": 7,
    "question": "다음의 표 중에서 괄호 안에 들어갈 단어로 옳은 것은? [표: 잔여주의 문제의 원인=㉠ / 제도주의 소득의 핵심원천=㉡]",
    "options": [
      "㉠ 시장 ㉡ 사회와 국가",
      "㉠ 개인 ㉡ 가족",
      "㉠ 국가 ㉡ 국가",
      "㉠ 국가 ㉡ 개인과 가족"
    ],
    "answer": 0,
    "occurrence": [
      "18기말3학년",
      "14동계",
      "17동계"
    ],
    "frequencyCount": 3,
    "explanation": "㉠=시장, ㉡=사회와 국가이다. 잔여주의에서 소득 원천은 시장이며 문제의 핵심 원인도 시장 실패(개인 책임)로 본다. 제도주의에서는 국가가 제공하는 사회적 임금이 주요 소득 원천이다."
  },
  {
    "id": "ch7_009",
    "chapter": 7,
    "question": "다음의 표 중에서 괄호 안에 들어갈 단어로 옳은 것은? [표: 잔여주의 문제의 원인=㉠ / 제도주의 사회임금수준=㉡]",
    "options": [
      "㉠ 국가 ㉡ 높다",
      "㉠ 국가 ㉡ 낮다",
      "㉠ 개인과 가족 ㉡ 높다",
      "㉠ 개인과 가족 ㉡ 낮다"
    ],
    "answer": 2,
    "occurrence": [
      "19동계"
    ],
    "frequencyCount": 1,
    "explanation": "㉠=개인과 가족, ㉡=높다. 잔여주의는 원인을 개인에게서 찾고 사회임금이 낮다. 제도주의는 원인을 구조에서 찾고 사회임금이 높다."
  },
  {
    "id": "ch7_010",
    "chapter": 7,
    "question": "에스핑 앤더슨의 탈상품화에 대한 설명으로 옳은 것은?",
    "options": [
      "사회민주주의 국가는 탈상품화의 효과가 낮다.",
      "자유주의 국가는 사회보험 등으로 탈상품화의 효과를 낮추려 한다.",
      "자유주의 국가는 탈상품화 효과가 최대화 된다.",
      "사회민주주의 국가는 탈상품화의 효과가 높다."
    ],
    "answer": 3,
    "occurrence": [
      "18기말3학년"
    ],
    "frequencyCount": 1,
    "explanation": "사회민주주의 국가는 보편적 복지로 탈상품화 효과가 높다(④). 자유주의는 탈상품화 효과가 가장 낮은 유형이다."
  },
  {
    "id": "ch8_001",
    "chapter": 8,
    "question": "공공부조에 대한 설명으로 틀린 것은?",
    "options": [
      "빈곤에 대한 최후의 국가적 대응이다.",
      "자산조사가 필수적이다.",
      "모든 국민을 대상으로 하여 실시한다.",
      "소득의 재분배적 기능을 한다."
    ],
    "answer": 2,
    "occurrence": [
      "13기말1학년",
      "16동계"
    ],
    "frequencyCount": 2,
    "explanation": "③이 틀렸다: 공공부조는 자산조사를 통해 일정 소득 이하의 '취약계층'에게만 선별적으로 급여를 제공한다. 모든 국민 대상은 보편적 복지의 특성이다."
  },
  {
    "id": "ch8_002",
    "chapter": 8,
    "question": "사회복지할당과 관련한 내용으로 틀린 것은?",
    "options": [
      "보편주의는 사람들의 욕구를 기준으로 할당을 결정한다.",
      "잔여적 복지의 할당은 권리의 관점에서 시도된다.",
      "잔여주의는 경제적 수준에 따라 자산조사 할당을 결정한다.",
      "보편주의는 시민일반을, 선별주의는 취약계층을 할당의 대상으로 하는 경향이 있다."
    ],
    "answer": 1,
    "occurrence": [
      "13기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "②가 틀렸다: 잔여적 복지의 할당은 '자선·시혜'의 관점이지 '권리'의 관점이 아니다. 권리 관점은 제도주의(보편주의)에 해당한다."
  },
  {
    "id": "ch8_003",
    "chapter": 8,
    "question": "다음 중 사회복지 급여에 대한 설명으로 옳은 것은?",
    "options": [
      "기회와 권력은 정치적 영역이기 때문에 사회복지 급여로 볼 수 없다.",
      "현물급여는 행정비용을 줄일 수 있다.",
      "아동수당은 현금급여의 한 형태이다.",
      "바우처(증서)는 서비스의 시장경쟁과 전혀 관련이 없다."
    ],
    "answer": 2,
    "occurrence": [
      "13기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "③이 옳다: 아동수당은 현금을 직접 지급하는 현금급여의 대표적 형태이다. 현물급여는 관리 비용이 더 들며, 바우처는 시장 경쟁을 유도한다."
  },
  {
    "id": "ch8_004",
    "chapter": 8,
    "question": "다음 중 사회복지의 권력분배와 관련성이 적은 것은?",
    "options": [
      "이용자대표의 사회복지기관 운영위원회 참여",
      "주민참여예산제",
      "노사민정협의회",
      "장애인 고용할당제"
    ],
    "answer": 3,
    "occurrence": [
      "13기말1학년",
      "15기말2학년"
    ],
    "frequencyCount": 2,
    "explanation": "④장애인 고용할당제는 '고용 기회'의 보장이지, 의사결정 권력의 분배와는 직접적 연관성이 낮다. 나머지는 모두 권력 분배를 지향하는 거버넌스 사례이다."
  },
  {
    "id": "ch8_005",
    "chapter": 8,
    "question": "사회복지 전달체계와 관련하여 틀린 설명은?",
    "options": [
      "사회복지사와 사회복지기관만이 전달체계의 주체이다.",
      "사회복지전달체계는 민영화 논의로부터 자유롭지 않다.",
      "미국에서 사회복지사를 '믿을 수 없는 천사'로 인식하게 된 이유는 전달체계의 시장화와 밀접한 연관이 있다.",
      "복지다원주의는 사회복지전달체계의 민영화와 연관이 있다."
    ],
    "answer": 0,
    "occurrence": [
      "17기말1학년",
      "19기말3학년",
      "16동계",
      "19동계"
    ],
    "frequencyCount": 4,
    "explanation": "①이 틀렸다: 전달체계의 주체는 정부, 비영리단체, 기업 등 매우 다양하다. 사회복지사나 특정 기관에 국한되지 않는다."
  },
  {
    "id": "ch8_006",
    "chapter": 8,
    "question": "다음 중 현물급여의 특징으로 볼 수 있는 것은?",
    "options": [
      "효용을 극대화한다.",
      "수급자의 선택의 자유를 보장하는 측면이 있다.",
      "현금급여에 비해 운반·관리·저장 등에 비용이 많이 든다.",
      "낙인감이 유발되지 않는다."
    ],
    "answer": 2,
    "occurrence": [
      "15기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "③이 옳다: 현물급여는 재화를 직접 다루어야 하므로 보관 및 유통 비용이 발생한다. 효용 극대화와 선택의 자유는 현금급여의 장점이다."
  },
  {
    "id": "ch8_007",
    "chapter": 8,
    "question": "사회복지 할당에 대한 설명으로 가장 거리가 먼 것은?",
    "options": [
      "사회복지할당에는 현물급여와 현금급여만이 있다.",
      "취약계층을 중심으로 할당을 하려는 태도가 잔여주의이다.",
      "일반시민에게 할당하는 것을 원칙으로 하는 것이 제도주의이다.",
      "할당의 방식은 잔여주의와 제도주의를 구분하는 것과 관련이 있다."
    ],
    "answer": 0,
    "occurrence": [
      "15기말2학년",
      "19기말1학년",
      "14동계"
    ],
    "frequencyCount": 3,
    "explanation": "①이 가장 멀다: 급여에는 서비스, 바우처, 기회, 권력 등 다양한 형태가 존재한다. 단순히 현금·현물로만 국한되지 않는다."
  },
  {
    "id": "ch8_008",
    "chapter": 8,
    "question": "사회복지 할당에 대한 설명으로 타당한 것은?",
    "options": [
      "사회복지할당이란 급여를 누구에게 줄 것인가와 연관이 있다.",
      "취약계층을 중심으로 할당을 하려는 태도가 제도주의이다.",
      "일반시민에게 할당하는 것을 원칙으로 하는 것이 잔여주의이다.",
      "할당은 잔여주의와 제도주의와 관련이 없다."
    ],
    "answer": 0,
    "occurrence": [
      "19기말3학년"
    ],
    "frequencyCount": 1,
    "explanation": "①이 옳다: 할당(allocation)은 복지 자원을 '누구에게' 배분할지의 문제다. 취약계층 중심은 잔여주의이며, 할당 방식은 복지 유형 구분의 핵심이다."
  },
  {
    "id": "ch9_001",
    "chapter": 9,
    "question": "사회보장제도에 대한 설명으로 틀린 것은?",
    "options": [
      "베버리지는 실업, 질병, 재해로 인해 소득이 줄어들었을 때 국가가 공적 대응해야 한다고 주장했다.",
      "전국민에게 최저한의 소득을 보장해 주려는 제도이다.",
      "사회보장의 기준은 어느 나라에서나 동일하다.",
      "국제노동기구의 사회보장은 베버리지 보고서 보다 노동자에게 유리하다."
    ],
    "answer": 2,
    "occurrence": [
      "18기말1학년",
      "18동계"
    ],
    "frequencyCount": 2,
    "explanation": "③이 틀렸다: 사회보장의 기준과 수준은 각국의 정치, 경제적 상황에 따라 국가마다 모두 상이하다."
  },
  {
    "id": "ch9_002",
    "chapter": 9,
    "question": "사회보장제도에 대한 설명으로 틀린 것은?",
    "options": [
      "베버리지는 실업, 질병, 재해로 인해 소득이 줄어들었을 때 가족이 중심이 되어 문제를 해결해야 한다고 주장했다.",
      "전국민에게 최저한의 소득을 보장해 주려는 제도이다.",
      "사회보장의 기준은 나라와 학자마다 동일하지 않을 수도 있다.",
      "국제노동기구의 사회보장은 베버리지 보고서보다 노동자에게 유리하다."
    ],
    "answer": 0,
    "occurrence": [
      "18기말3학년",
      "19기말1학년",
      "19기말2학년",
      "19기말3학년",
      "14동계",
      "17동계",
      "18동계"
    ],
    "frequencyCount": 7,
    "explanation": "①이 틀렸다: 베버리지는 국가의 공적 책임을 강조했다. 가족 해결을 강조하는 것은 잔여주의 관점이다."
  },
  {
    "id": "ch9_003",
    "chapter": 9,
    "question": "연금제도와 관련한 내용 중 옳은 것은?",
    "options": [
      "국민연금은 자율적으로 가입하는 것을 원칙으로 한다.",
      "국민연금은 일종의 사회적 저축이다.",
      "사회민주주의 유형일수록 연금가입과 탈퇴가 자유롭다.",
      "공적연금제도는 미국에서 시작되었다."
    ],
    "answer": 1,
    "occurrence": [
      "13기말1학년",
      "16동계"
    ],
    "frequencyCount": 2,
    "explanation": "②이 옳다: 국민연금은 소득 활동을 할 때 기여하고 노후에 보상받는 사회적 저축 성격이 강하다. 공적 연금은 강제 가입 원칙이며 독일에서 시작되었다."
  },
  {
    "id": "ch9_004",
    "chapter": 9,
    "question": "쿠바와 미국의 의료에 대한 설명으로 옳은 것은?",
    "options": [
      "쿠바는 의료에 대한 책임이 가족에 있다고 보았다.",
      "쿠바의료의 기틀은 민간보험이다.",
      "미국인들은 공공보험에서 의료보장을 아무도 받지 못하고 있다.",
      "미국의 의료보험은 기본적으로 민간보험에 기반하고 있다."
    ],
    "answer": 3,
    "occurrence": [
      "18기말2학년",
      "19기말1학년",
      "14동계",
      "16동계",
      "18동계"
    ],
    "frequencyCount": 5,
    "explanation": "④이 옳다: 미국 의료 시스템은 기본적으로 민간 보험 시장에 기반한다. 쿠바는 국가 책임의 무상의료가 기틀이다."
  },
  {
    "id": "ch9_005",
    "chapter": 9,
    "question": "쿠바와 미국의 의료에 대한 설명으로 옳은 것은?",
    "options": [
      "쿠바는 의료에 대한 책임이 가족에 있다고 보았다.",
      "쿠바의료의 기틀은 공공의료이다.",
      "미국인들은 공공보험에서 의료보장을 아무도 받지 못하고 있다.",
      "미국의 의료보험은 기본적으로 공공의료에 기반하고 있다."
    ],
    "answer": 1,
    "occurrence": [
      "19기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "②이 옳다: 쿠바 의료체계의 근간은 국가가 운영하는 공공의료이다. 미국은 민간보험 기반이다."
  },
  {
    "id": "ch9_006",
    "chapter": 9,
    "question": "산재보험제도에 대한 설명으로 틀린 것은?",
    "options": [
      "사회보험 중 가장 늦게 도입되었다.",
      "산재보험의 도입과 운영에 노동조합의 역할이 중요하다.",
      "도입초기 재해발생의 원인을 노동자가 입증했다.",
      "산재보험은 무과실책임주의이다."
    ],
    "answer": 0,
    "occurrence": [
      "16동계"
    ],
    "frequencyCount": 1,
    "explanation": "①이 틀렸다: 산재보험은 1884년 독일에서 가장 먼저 도입된 사회보험이다."
  },
  {
    "id": "ch9_007",
    "chapter": 9,
    "question": "사회보장제도와 관련된 설명이다. 거리가 먼 것은?",
    "options": [
      "사회보장제도에는 사회보험과 공공부조가 포함된다.",
      "사회보장제도의 형성에 큰 영향을 준 보고서 중의 하나가 베버리지 보고서이다.",
      "서유럽 사회보장제도는 주로 사회보험을 민간회사에 위탁하여 운영한다.",
      "사회보장제도의 보장성은 정해진 것이 아니라 사회에 따라 다소 차이가 날 수 있다."
    ],
    "answer": 2,
    "occurrence": [
      "17기말1학년",
      "18기말2학년",
      "15대체"
    ],
    "frequencyCount": 3,
    "explanation": "③이 멀다: 서유럽의 사회보장은 주로 국가가 운영하는 공적 시스템이다. 민간 위탁은 미국식 모델에 더 가깝다."
  },
  {
    "id": "ch9_008",
    "chapter": 9,
    "question": "보편적 복지의 공공의료와 관련된 설명으로 옳은 것은?",
    "options": [
      "질병에 대한 치료를 국가가 책임지려는 경향이 강하다.",
      "민간보험에 기반해서 접근한다.",
      "공공의료는 민간의료보다 항상 낭비를 초래하는 경향이 있다.",
      "미국의 의료보험은 무상의료를 지향한다."
    ],
    "answer": 0,
    "occurrence": [
      "16기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "①이 옳다: 보편적 복지는 모든 시민이 부담 없이 치료받을 수 있도록 국가 책임을 강조한다. 미국은 민간보험 중심이다."
  },
  {
    "id": "ch10_001",
    "chapter": 10,
    "question": "다음 중 장애에 대한 의료적 모델과 사회적 모델을 설명한 것이다. 옳은 것은?",
    "options": [
      "사회적 모델은 손상과 장애를 구분한다.",
      "의료적 모델은 장애의 원인을 사회적 편견과 차별적 태도에서 찾는다.",
      "사회적 모델은 장애의 해결을 치료와 재활로 국한해서 본다.",
      "의료적 모델은 사회적 구조의 변화를 목표로 한다."
    ],
    "answer": 0,
    "occurrence": [
      "13기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "①이 옳다: 사회적 모델은 신체적 기능 손실(손상)과 사회 참여 제약(장애)을 구분하여, 장애를 사회 구조적 문제로 본다."
  },
  {
    "id": "ch10_002",
    "chapter": 10,
    "question": "장애모델은 개인적(의료적) 모델과 사회적 장애모델로 대별될 수 있다. 다음 중 사회적 장애모델을 설명하고 있는 것은?",
    "options": [
      "장애문제의 원인은 개인의 장애 때문이다.",
      "손상(impairment)과 장애(disability)를 구분한다.",
      "장애문제의 해결의 핵심은 치료와 재활이다.",
      "전문가의 역할을 강조한다."
    ],
    "answer": 1,
    "occurrence": [
      "15기말1학년",
      "18기말1학년",
      "16기말1학년",
      "17동계",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 6,
    "explanation": "②가 옳다: 손상과 장애를 구별하여 장애의 사회적 성격을 규정하는 것이 사회적 모델의 핵심이다. 나머지는 의료적 모델 설명이다."
  },
  {
    "id": "ch10_003",
    "chapter": 10,
    "question": "장애모델은 의료적 모델과 사회적 장애모델로 대별될 수 있다. 다음 중 사회적 장애모델을 설명하고 있는 것은?",
    "options": [
      "장애문제의 원인은 개인의 장애 때문이다.",
      "손상(impairment)과 장애(disability)를 구분하지 않는다.",
      "장애문제의 해결의 핵심은 치료와 재활이다.",
      "질병의 원인으로 사회적 환경과 구조를 제기한다."
    ],
    "answer": 3,
    "occurrence": [
      "16기말1학년",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 3,
    "explanation": "④가 옳다: 사회적 장애 모델은 질병·장애의 환경적, 구조적 원인을 중시한다. 치료나 개인 탓은 의료적 모델이다."
  },
  {
    "id": "ch10_004",
    "chapter": 10,
    "question": "자원봉사를 보는 두 가지 관점, 즉 자선의 관점과 권리의 관점이 있다. 지문 중에서 다른 관점을 나타내는 것은?",
    "options": [
      "자원봉사는 자선과 봉사이다.",
      "자원봉사는 자선조직협회(COS)의 전통에 따라야 한다.",
      "자원봉사자는 사회의 구조적 위험에 맞서 싸우는 용사들이다.",
      "자원봉사자는 선한 사람들로서 약수터 청소, 박물관 안내 등을 담당해야 한다."
    ],
    "answer": 2,
    "occurrence": [
      "14기말1학년",
      "15기말1학년",
      "17기말1학년",
      "18기말2학년",
      "18기말3학년",
      "19기말3학년",
      "16동계",
      "17동계",
      "19동계"
    ],
    "frequencyCount": 9,
    "explanation": "③만 자원봉사자가 사회 구조적 문제에 개입하여 변화를 추구해야 한다는 권리 관점이다. 나머지는 시혜적 봉사에 가까운 자선 관점이다."
  },
  {
    "id": "ch10_005",
    "chapter": 10,
    "question": "노인을 '늙은이'와 '선배시민'으로 볼 수 있다. 이에 대한 설명으로 가장 타당한 것은?",
    "options": [
      "늙은이는 공동체의 일에 참여하는 민주적인 노인의 모습을 표현한다.",
      "늙은이는 돌봄의 주체로 인식된다.",
      "선배시민은 처세에 능한 노련한 노인들의 모습을 표현한 것이다.",
      "선배시민은 시니어 시티즌(senior citizen)의 번역어이다."
    ],
    "answer": 3,
    "occurrence": [
      "15기말1학년",
      "18기말2학년"
    ],
    "frequencyCount": 2,
    "explanation": "④가 옳다: '선배시민'은 시니어 시티즌을 번역한 용어로, 노인을 능동적 권리 주체로 재정의한 개념이다. 민주적 활동을 강조한다."
  },
  {
    "id": "ch10_006",
    "chapter": 10,
    "question": "선배시민에 대한 설명으로 옳은 것은?",
    "options": [
      "군대용어에서 나왔다.",
      "노인과 늙은이의 이미지 중에 늙은이에 가까운 표현이다.",
      "처세에 능한 노련한 노인들의 모습을 보여준다.",
      "보편적 복지를 통해 후배시민들을 돌보려는 태도를 취한다."
    ],
    "answer": 3,
    "occurrence": [
      "19기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "④가 옳다: 선배시민은 공동체를 가꾸고 다음 세대(후배시민)를 위해 권리를 옹호하는 적극적 시민상을 의미한다."
  },
  {
    "id": "ch10_007",
    "chapter": 10,
    "question": "선배시민에 대한 설명으로 옳은 것은?",
    "options": [
      "늙은이 보다 노인들의 적극적인 사회참여를 표현한다.",
      "노인과 늙은이의 이미지 중에 늙은이에 가까운 표현이다.",
      "처세에 능한 노련한 노인들의 모습을 보여준다.",
      "후배시민들과 무관하게 행동하는 이기적인 모습을 표현한다."
    ],
    "answer": 0,
    "occurrence": [
      "19기말3학년"
    ],
    "frequencyCount": 1,
    "explanation": "①이 옳다: 선배시민은 단순히 돌봄받는 '늙은이'가 아닌, 능동적으로 사회에 참여하는 시민적 노인상을 의미한다."
  },
  {
    "id": "ch10_008",
    "chapter": 10,
    "question": "선배시민에 대한 설명으로 틀린 것은?",
    "options": [
      "시니어 시티즌(senior citizen)의 번역어이다.",
      "늙은이 보다 노인들의 적극적인 사회참여를 표현한다.",
      "처세에 능한 노련한 노인들의 이기적인 모습을 보여준다.",
      "후배시민들과 함께 공동체 일에 참여하는 모습을 표현한다."
    ],
    "answer": 2,
    "occurrence": [
      "18기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "③이 틀렸다: 선배시민은 처세나 이기심이 아닌, 공동체 공익과 세대 간 연대를 지향하는 긍정적 역할 모델이다."
  },
  {
    "id": "ch10_009",
    "chapter": 10,
    "question": "노인에 대한 관점으로 나머지 것과 다른 태도는?",
    "options": [
      "노인은 정치참여가 아닌 자선과 봉사활동을 해야 한다.",
      "소득 수준의 차이는 노인의 근면성과 연관이 있다.",
      "노인은 선배시민으로서 정치와 지역문제에 적극적으로 개입해야 한다.",
      "노인은 돌봄의 대상이다."
    ],
    "answer": 2,
    "occurrence": [
      "14기말1학년",
      "17기말1학년",
      "19기말2학년",
      "19기말3학년",
      "14동계",
      "16동계",
      "17동계"
    ],
    "frequencyCount": 7,
    "explanation": "③만 노인을 능동적·정치적 주체인 '선배시민'으로 보는 제도주의·권리 관점이다. 나머지는 노인을 수동적 대상으로 보는 잔여주의 관점이다."
  },
  {
    "id": "ch10_010",
    "chapter": 10,
    "question": "어떤 청소년이 가출했을 때 이에 대응하는 태도와 실천 중에 성격이 다른 것은?",
    "options": [
      "청소년의 가출은 개인의 학교 부적응에서 발생한 것이다.",
      "아버지의 실직으로 인한 빈곤과 입시경쟁이 만든 사회구조적인 문제이다.",
      "가족의 의사소통이 제대로 이루어지지 않아서 발생한 문제이다.",
      "담임선생님의 적절한 상담을 하지 못한 결과이다."
    ],
    "answer": 1,
    "occurrence": [
      "15기말1학년",
      "17기말1학년",
      "19기말3학년",
      "16동계",
      "17동계"
    ],
    "frequencyCount": 5,
    "explanation": "②만 사회 구조적 원인을 지적하는 구조주의(제도주의) 관점이다. 나머지는 개인·가족의 미시적 원인에서 문제를 찾는 잔여주의 관점이다."
  },
  {
    "id": "ch10_011",
    "chapter": 10,
    "question": "다음의 진술 중 성격이 다른 하나는?",
    "options": [
      "여성과 남성은 원래부터 타고난 특성이 있다.",
      "여성은 태어나는 것이 아니라 만들어지는 것이다.",
      "남성성은 공적, 객관, 자신, 이성, 자율성과 관련이 있다.",
      "여성성의 영역은 수중발레, 보모, 간호사 등이다."
    ],
    "answer": 0,
    "occurrence": [
      "15기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "①만 생물학적 성을 강조하는 본질주의이며, 나머지는 성 역할이 사회적으로 구성된다는 젠더 관점이다."
  },
  {
    "id": "ch10_012",
    "chapter": 10,
    "question": "사회적 성(gender)의 관점이라고 볼 수 없는 것은?",
    "options": [
      "여성은 여성으로 태어나는 것이 아니라 만들어지는 것이다.",
      "남성성은 공공성, 객관성, 이성, 자율성과 깊은 연관이 있다.",
      "유전적·신체적 특징에 기반하여 남녀를 구분한다.",
      "여성에 대한 차별은 남성우위의 사회적 필요성으로 인한 것이다."
    ],
    "answer": 2,
    "occurrence": [
      "17기말2학년",
      "18기말2학년"
    ],
    "frequencyCount": 2,
    "explanation": "③은 생물학적 성(sex)에 따른 구분이며, 젠더 관점은 성 차이가 사회 문화적으로 만들어진다는 것에 주목한다."
  },
  {
    "id": "ch10_013",
    "chapter": 10,
    "question": "선생님이 어려운 문제를 냈더니 각자가 풀지 않고 함께 모여서 상의했던 인디언 아이들의 태도를 설명하는 것으로 틀린 것은?",
    "options": [
      "협동하는 아이들의 모습을 보여주는 장면이다.",
      "서로 의존적인 모습을 보여주는 것으로써 자립과 자조 정신이 결여되었다는 것을 보여준다.",
      "어른들이 어떤 문화와 태도를 가지고 있는가에 따라 아이들이 영향을 받는다는 것을 보여준다.",
      "아이들의 태도는 고정된 것이 아니라 교육을 통해 바뀔 수 있다는 것을 암시한다."
    ],
    "answer": 1,
    "occurrence": [
      "15기말2학년",
      "16기말1학년",
      "18기말1학년",
      "18기말3학년",
      "19기말3학년",
      "14동계",
      "17동계",
      "18동계"
    ],
    "frequencyCount": 8,
    "explanation": "②가 틀렸다: 이 사례는 자립 정신 결여가 아니라 경쟁보다 협동을 중시하는 문화를 보여준다. '자립 결여'는 경쟁 중심 사회의 편향된 시각이다."
  },
  {
    "id": "ch10_014",
    "chapter": 10,
    "question": "다음 중 서유럽의 노인들과 비교하여 한국의 노인들의 특성으로 볼 수 있는 것은?",
    "options": [
      "정치참여가 활발하다.",
      "소득 수준이 높다.",
      "지역사회 참여에 소극적이다.",
      "자원봉사의 비율이 높다."
    ],
    "answer": 2,
    "occurrence": [
      "15기말2학년",
      "18기말1학년",
      "17동계"
    ],
    "frequencyCount": 3,
    "explanation": "③이 옳다: 한국 노인들은 역사적 배경으로 인해 탈정치화되고 지역사회 참여에 비교적 소극적인 경향을 보여왔다. 서유럽은 학습과 참여가 활발하다."
  },
  {
    "id": "ch10_015",
    "chapter": 10,
    "question": "제도적 복지국가와 잔여적 복지국가의 교육을 옳게 설명한 것은?",
    "options": [
      "제도적 복지국가의 출발선은 잔여적 복지국가에 비해 차등적이다.",
      "제도적 복지국가의 사회적 이동성은 잔여적 복지국가에 비해 높다.",
      "제도적 복지국가의 교육형태는 잔여적 복지국가에 비해 경쟁적이다.",
      "제도적 복지국가의 개인 교육비 부담은 잔여적 복지국가에 비해 높다."
    ],
    "answer": 1,
    "occurrence": [
      "18기말2학년",
      "19기말1학년",
      "13대체",
      "14동계"
    ],
    "frequencyCount": 4,
    "explanation": "②가 옳다: 보편적 교육 지원이 이루어지는 제도주의 복지국가에서는 공평한 기회 덕분에 계층 이동성이 잔여주의에 비해 높다."
  },
  {
    "id": "ch10_016",
    "chapter": 10,
    "question": "제도적 복지국가와 잔여적 복지국가의 교육을 설명한 것으로 거리가 먼 것은?",
    "options": [
      "제도적 복지국가의 출발선은 잔여적 복지국가에 비해 차등적이다.",
      "제도적 복지국가의 사회적 이동성은 잔여적 복지국가에 비해 높다.",
      "제도적 복지국가는 잔여적 복지국가에 비해 연대의 정신을 강조한다.",
      "제도적 복지국가의 개인의 교육비 부담은 잔여적 복지국가에 비해 낮다."
    ],
    "answer": 0,
    "occurrence": [
      "19동계"
    ],
    "frequencyCount": 1,
    "explanation": "①이 멀다: 제도적 복지국가는 무상 교육 등을 통해 평등한 출발선을 지향한다. 차등적 출발선은 잔여주의의 특징이다."
  },
  {
    "id": "ch10_017",
    "chapter": 10,
    "question": "장애를 극복한 대표적인 인물로 닉부이치치가 거론된다. 다음의 설명으로 거리가 먼 것은?",
    "options": [
      "선별주의자들이 좋아할만한 사례이다.",
      "이 사례는 기회의 평등을 설명하는 사례로 거론될 가능성이 높다.",
      "누구나 열심히 하면 된다.",
      "이것은 사회적 연대가 있었기에 가능했다."
    ],
    "answer": 3,
    "occurrence": [
      "17기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "③닉부이치치 사례는 주로 기회의 평등과 개인의 노력으로 해석된다. 하지만 구조적 차별과 배제의 측면을 간과할 위험이 있으므로 ④는 거리가 멀다."
  },
  {
    "id": "ch10_018",
    "chapter": 10,
    "question": "다음 중 선배시민들의 활동과 성격이 다른 것은?",
    "options": [
      "참여예산제",
      "의회모니터링",
      "교통정리",
      "정당활동."
    ],
    "answer": 2,
    "occurrence": [
      "15기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "③교통정리는 봉사활동이며, 나머지는 제도 개선과 민주주의 질적 확장을 위한 '정치적/시민적' 참여 활동이다."
  },
  {
    "id": "ch11_001",
    "chapter": 11,
    "question": "다음 중 제도주의의 관점과 다른 진술은?",
    "options": [
      "입시지옥으로 인해 벌어지는 청소년의 자살은 사회적 타살로 봐야 한다.",
      "실직자의 우울증은 사회적 낙인과 깊은 연관이 있다.",
      "학교폭력은 CCTV를 설치하기보다 사회구조를 개선하려는 노력에 초점을 맞추어야 한다.",
      "저출산은 젊은 여성들이 몸매를 관리하려는 욕구와 밀접하게 연관되어 있다."
    ],
    "answer": 3,
    "occurrence": [
      "13기말1학년",
      "17기말1학년",
      "18기말2학년",
      "15대체",
      "17동계"
    ],
    "frequencyCount": 5,
    "explanation": "④만 개인 욕구에서 원인을 찾는 잔여주의 관점이다. 제도주의는 저출산을 사회 구조적 문제(보육, 주거 등)로 분석한다."
  },
  {
    "id": "ch11_002",
    "chapter": 11,
    "question": "다음 중 제도주의 관점의 진술은?",
    "options": [
      "입시지옥으로 인해 벌어지는 청소년의 자살은 의지부족 때문이다.",
      "실직자의 우울증은 심리정서적 문제이다.",
      "학교폭력은 CCTV를 설치하려는 노력에 초점을 맞추어야 한다.",
      "저출산은 사회구조와 밀접하게 연관되어 있다."
    ],
    "answer": 3,
    "occurrence": [
      "18기말3학년"
    ],
    "frequencyCount": 1,
    "explanation": "④가 제도주의다. 나머지는 개인 심리나 기술적 해결에서 원인을 찾는 잔여주의 시각이다."
  },
  {
    "id": "ch11_003",
    "chapter": 11,
    "question": "다음 중 제도주의의 관점과 다른 진술은?",
    "options": [
      "입시지옥으로 인해 벌어지는 청소년의 자살은 학생들의 의지력이 약하기 때문이다.",
      "실직자의 우울증은 사회적 낙인과 깊은 연관이 있다.",
      "학교폭력은 CCTV를 설치하기보다 사회구조를 개선하려는 노력에 초점을 맞추어야 한다.",
      "저출산은 아이키우기 힘든 구조 때문이다."
    ],
    "answer": 0,
    "occurrence": [
      "16대체",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 3,
    "explanation": "①만 개인 탓으로 돌리는 잔여주의다. 제도주의는 청소년 자살을 경쟁 위주 교육 구조의 피해로 이해한다."
  },
  {
    "id": "ch11_004",
    "chapter": 11,
    "question": "잔여주의 사회복지 실천에 대한 비판과 거리가 먼 것은?",
    "options": [
      "구조결정론이다.",
      "희생자 비난으로 귀결된다.",
      "착취와 억압을 지속시킨다.",
      "사회문제를 개인의 심리적 문제로 축소하여 설명한다."
    ],
    "answer": 0,
    "occurrence": [
      "13기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "①은 오히려 제도주의(급진주의)에 대한 비판이다. ②③④는 제도주의가 잔여주의를 비판할 때 쓰는 근거들이다."
  },
  {
    "id": "ch11_005",
    "chapter": 11,
    "question": "잔여주의 사회복지 실천에 대한 비판과 연관이 있는 것은?",
    "options": [
      "구조결정론이다.",
      "희생자 비난으로 귀결된다.",
      "착취와 억압을 철폐한다.",
      "사회문제를 구조와 권력관계에서 설명한다."
    ],
    "answer": 1,
    "occurrence": [
      "17기말1학년",
      "18기말3학년",
      "19기말3학년"
    ],
    "frequencyCount": 3,
    "explanation": "②가 옳다: 잔여주의는 개인에게 책임을 묻기 때문에 사회적 피해자를 게으름 뱅이로 모는 '희생자 비난'의 결과를 낳는다."
  },
  {
    "id": "ch11_006",
    "chapter": 11,
    "question": "다음 중 잔여적 실천과 제도적 실천에 대한 설명으로 옳은 것은?",
    "options": [
      "잔여적 실천의 이념이 자유주의에 기반한다면 제도적 실천은 사회민주주의에 기반한다.",
      "문제의 원인으로 잔여적 실천은 구조와 권력을 꼽는다.",
      "실천이론으로 제도적 실천은 정신역동이론과 강점모델에 기반한다.",
      "실천기술로 제도적 복지는 심리치료를 선호한다."
    ],
    "answer": 0,
    "occurrence": [
      "17기말1학년",
      "18기말2학년",
      "18기말1학년",
      "19기말1학년",
      "15대체",
      "16동계",
      "17동계",
      "18동계"
    ],
    "frequencyCount": 8,
    "explanation": "①이 옳다: 잔여=자유, 제도=사민으로 연결된다. ②③④는 설명이 반대로 되어 있다."
  },
  {
    "id": "ch11_007",
    "chapter": 11,
    "question": "다음 중 잔여적 실천과 제도적 실천에 대한 설명으로 옳은 것은?",
    "options": [
      "잔여적 실천이 경쟁을 강조한다면 제도적 실천은 연대를 지지한다.",
      "문제의 원인으로 잔여적 실천은 구조와 권력을 꼽는다.",
      "실천이론으로 제도적 실천은 정신역동이론과 강점모델에 기반한다.",
      "실천기술로 제도적 복지는 심리치료를 선호한다."
    ],
    "answer": 0,
    "occurrence": [
      "16기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "①이 옳다: 잔여주의는 경쟁을 통한 자립을, 제도주의는 연대를 통한 공존을 중시한다."
  },
  {
    "id": "ch11_008",
    "chapter": 11,
    "question": "다음 중 잔여적 실천과 제도적 실천에 대한 설명으로 옳은 것은?",
    "options": [
      "잔여적 실천의 이념이 사회민주주의라면 제도적 실천은 자유주의이다.",
      "문제의 원인으로 제도적 실천은 구조와 권력을 꼽는다.",
      "실천이론으로 제도적 실천은 정신역동이론과 강점모델에 기반한다.",
      "실천기술로 제도적 복지는 심리치료를 선호한다."
    ],
    "answer": 1,
    "occurrence": [
      "19기말3학년"
    ],
    "frequencyCount": 1,
    "explanation": "②가 옳다: 제도주의는 사회 문제의 근본 원인을 불평등한 구조와 권력관계에서 찾는다. 나머지는 반대로 설명되었다."
  },
  {
    "id": "ch11_009",
    "chapter": 11,
    "question": "잔여적 복지와 제도적 복지를 설명한 것으로 옳은 것은?",
    "options": [
      "잔여적 복지는 스티그마(낙인감)이 발생할 확률이 높다.",
      "잔여적 복지는 제도와 구조의 변화를 추구하는 경향이 있다.",
      "제도적 복지는 자산조사를 통해 취약계층 중심의 복지를 제공한다.",
      "제도적 복지는 개인의 자립과 자조를 강조하는 경향이 있다."
    ],
    "answer": 0,
    "occurrence": [
      "17기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "①이 옳다: 잔여적 복지는 선별을 위한 조사가 수반되므로 낙인감이 생길 가능성이 크다."
  },
  {
    "id": "ch11_010",
    "chapter": 11,
    "question": "잔여적 사회복지의 실천에 대한 설명으로 적절하지 않은 것은?",
    "options": [
      "어려운 사람들에게 온정적인 마음으로 돕는 것이다.",
      "사회복지에 대해 헌신과 봉사의 마음으로 접근한다.",
      "중복된 서비스와 누락된 서비스를 잘 조정해서 취약계층 중심으로 공급한다.",
      "사회복지 실천을 통해 사회적 위험에 맞서 구조와 권력관계를 바꾸고자 한다."
    ],
    "answer": 3,
    "occurrence": [
      "14대체"
    ],
    "frequencyCount": 1,
    "explanation": "④는 구조 변화를 목표로 하는 제도주의 실천 설명이다. 잔여주의는 온정적 봉사와 서비스 조정에 집중한다."
  },
  {
    "id": "ch11_011",
    "chapter": 11,
    "question": "다음 중 잔여적 실천과 제도적 실천에 대한 설명으로 틀린 것은?",
    "options": [
      "잔여적 실천의 이념이 자유주의라면 제도적 실천은 사회민주주의이다.",
      "문제의 원인으로 제도적 실천은 구조와 권력을 꼽는다.",
      "실천이론으로 제도적 실천은 정신역동이론과 강점모델에 기반한다.",
      "실천기술로 제도적 복지는 권력관계의 변화를 잔여적 복지보다 선호한다."
    ],
    "answer": 2,
    "occurrence": [
      "14동계"
    ],
    "frequencyCount": 1,
    "explanation": "③이 틀렸다: 정신역동이론과 강점모델은 개인에게 초점을 맞추는 잔여적 실천 기반 이론이다."
  },
  {
    "id": "ch12_001",
    "chapter": 12,
    "question": "한국의 복지국가의 유형을 설명한 것으로 거리가 먼 것은?",
    "options": [
      "기본이념은 반공주의와 발전주의였다.",
      "발전국가와 재벌이 사회의 중심적인 권력으로 존재해 왔다.",
      "잔여적 복지에 머물렀다.",
      "박정희 정부의 한국적 민주주의는 서구의 자유권과 정치권의 도입을 지지했다."
    ],
    "answer": 3,
    "occurrence": [
      "13기말1학년",
      "15기말2학년",
      "17동계"
    ],
    "frequencyCount": 3,
    "explanation": "④가 멀다: 당시 한국적 민주주의는 국가 발전을 위해 서구식 자유권과 정치권을 오히려 제한하거나 억압했던 권위주의 체제였다."
  },
  {
    "id": "ch12_002",
    "chapter": 12,
    "question": "한국의 복지국가의 유형을 설명한 것으로 가장 타당한 것은?",
    "options": [
      "기본이념이 사회민주주의이다.",
      "발전국가는 복지보다는 성장제일주의를 우선적인 가치로 추구했다.",
      "초기부터 제도주의 복지를 구상했다.",
      "박정희 정부의 한국적 민주주의는 서구의 자유권과 정치권의 도입을 지지했다."
    ],
    "answer": 1,
    "occurrence": [
      "14기말1학년",
      "19기말1학년",
      "19기말2학년",
      "14동계"
    ],
    "frequencyCount": 4,
    "explanation": "②가 옳다: 한국은 오랜 기간 '선성장 후분배' 원칙 하에 성장을 최우선으로 삼고 복지는 부차적으로 여겼다."
  },
  {
    "id": "ch12_003",
    "chapter": 12,
    "question": "한국의 복지국가의 유형을 설명한 것으로 거리가 먼 것은?",
    "options": [
      "기본이념 중에 핵심적인 것이 반공주의와 발전주의였다.",
      "발전국가와 재벌이 사회의 중심적인 권력으로 존재해 왔다.",
      "민주노조운동에 대해 우호적이었다.",
      "박정희 정부의 한국적 민주주의는 잔여적 복지의 이념을 담고 있다."
    ],
    "answer": 2,
    "occurrence": [
      "18기말2학년",
      "19기말1학년"
    ],
    "frequencyCount": 2,
    "explanation": "③이 멀다: 한국 발전국가는 노조를 통제 대상으로 보았으며, 민주노조운동을 억압하거나 적대시했다."
  },
  {
    "id": "ch12_004",
    "chapter": 12,
    "question": "한국의 복지국가의 유형을 설명한 것으로 거리가 먼 것은?",
    "options": [
      "기본이념 중에 핵심적인 것이 반공주의와 발전주의였다.",
      "발전국가와 재벌이 사회의 중심적인 권력으로 존재해 왔다.",
      "민주노조운동에 대해 우호적이지 않았다.",
      "박정희 정부의 한국적 민주주의는 보편적 복지의 이념을 담고 있다."
    ],
    "answer": 3,
    "occurrence": [
      "18기말1학년",
      "19기말3학년",
      "14동계",
      "18동계"
    ],
    "frequencyCount": 4,
    "explanation": "④가 멀다: 한국적 민주주의 시대의 복지는 자선 수혜와 사후 구호에 그치는 잔여적 성격이 강했다."
  },
  {
    "id": "ch12_005",
    "chapter": 12,
    "question": "그동안 한국은 잔여적 사회복지라는 평가를 받아 왔다. 다음 중 이와 같은 현상에 해당하지 않은 것은?",
    "options": [
      "분배보다는 성장에 치중해 왔다.",
      "가난은 나라도 구하지 못한다는 인식이 일반적으로 받아들여졌다.",
      "사회권의 확대를 위한 노력을 지속해 왔다.",
      "예방적인 서비스보다는 사후구호적인 시스템을 구축해 왔다."
    ],
    "answer": 2,
    "occurrence": [
      "17기말1학년",
      "18기말1학년",
      "18동계"
    ],
    "frequencyCount": 3,
    "explanation": "③은 제도주의 복지국가 특징이다. 한국은 잔여복지에 머물러 사회권 확대 노력이 상대적으로 미흡했다."
  },
  {
    "id": "ch12_006",
    "chapter": 12,
    "question": "한국의 사회복지의 현황(선별주의에 가까움)에 대한 대안으로 보편주의를 제시한다고 할 때, 적절하지 못한 것은?",
    "options": [
      "취약계층 중심 → 일반시민중심",
      "관주도 → 거버넌스",
      "예방서비스 → 사후 구호",
      "단기적 사업 → 중장기적 사업"
    ],
    "answer": 2,
    "occurrence": [
      "17기말2학년",
      "18기말1학년"
    ],
    "frequencyCount": 2,
    "explanation": "③이 반대다. 보편주의는 사후 구호에서 '예방 서비스'로 전환하는 것을 강조한다."
  },
  {
    "id": "ch12_007",
    "chapter": 12,
    "question": "한국의 사회복지의 현황(선별주의에 가까움)에 대한 대안으로 보편주의를 제시한다고 할 때, 적절하지 못한 것은?",
    "options": [
      "취약계층 중심 → 일반시민중심",
      "관주도 → 민간주도",
      "사후 구호 → 예방서비스",
      "단기적 사업 → 중장기적 사업"
    ],
    "answer": 1,
    "occurrence": [
      "18기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "②가 부적절하다: '민간주도'는 보편주의 대안이 아닌 시장화·차별화 우려가 있는 방향이다. 보편주의는 민주적 거버넌스를 추구한다."
  },
  {
    "id": "ch12_008",
    "chapter": 12,
    "question": "한국의 자본주의를 서유럽의 자본주의와 비교하여 설명한 것으로 틀린 것은?",
    "options": [
      "한국은 압축성장을 했다.",
      "한국에서는 자본주의 형성에 있어 국가의 역할은 적었다.",
      "한국에서는 노동의 정치적 영향력이 적었다.",
      "한국의 민주주의형성에서 자본가들의 정치적 역할은 적었다."
    ],
    "answer": 1,
    "occurrence": [
      "13기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "②가 틀렸다: 한국 자본주의는 국가가 재벌을 육성하고 경제 정책을 주도한 '발전국가' 모델이었다. 국가 역할이 매우 컸다."
  },
  {
    "id": "ch12_009",
    "chapter": 12,
    "question": "다음의 한국의 사회복지 특징으로 올바른 것은?",
    "options": [
      "한국의 사회복지 철학은 사회민주주의에 기반하고 있다.",
      "한국의 노동조합은 보편적 복지의 가장 신뢰할 만한 세력으로 성장해 왔다.",
      "한국의 사회복지 정책은 경제정책보다 후순위에 있다.",
      "한국의 사회복지는 잔여주의적 복지와 여전히 거리가 멀다."
    ],
    "answer": 2,
    "occurrence": [
      "18기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "③이 옳다. 한국에서는 복지가 경제 보조적 수단이었으며, 여전히 잔여주의적 성격이 강하다."
  },
  {
    "id": "ch13_001",
    "chapter": 13,
    "question": "진폐증을 둘러싼 직업병의 정치에서 영국과 한국의 차이를 설명한 것으로 틀린 것은?",
    "options": [
      "영국은 이익집단이 주도하여 진폐증과 관련하여 의료적인 문제를 전문적으로 제기해 왔다.",
      "한국은 진폐재해자들이 스스로를 조직하여 진폐문제에 적극적으로 대응해 왔다.",
      "영국은 노동조합이 진보정당과 함께 적극적으로 진폐문제를 대응해 왔다.",
      "한국은 이익집단이 미시적인 차원에서 자신들의 이익을 추구해 왔다."
    ],
    "answer": 0,
    "occurrence": [
      "15기말2학년",
      "16기말1학년",
      "17기말2학년",
      "18기말1학년",
      "16동계",
      "17동계",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 8,
    "explanation": "①이 틀렸다: 영국은 노조가 진보정당과 힘을 합쳐 정책적으로 대응한 거시적 모델이다. 의료적·개별적 해결은 한국의 특징이었다."
  },
  {
    "id": "ch13_002",
    "chapter": 13,
    "question": "진폐증을 둘러싼 직업병의 정치에서 영국과 한국의 차이를 설명한 것으로 옳은 것은?",
    "options": [
      "영국은 환자들이 조직한 이익집단 중심으로 의료적인 문제를 해결했다.",
      "한국은 노동조합이 진폐재해자를 조직하여 진폐문제에 적극적으로 대응해 왔다.",
      "영국은 노동조합이 진보정당과 함께 적극적으로 진폐문제를 대응해 왔다.",
      "한국은 이익집단이 노동조합과 진보정당과 연계하여 진폐문제를 거시적인 정책의 차원에서 대응해 왔다."
    ],
    "answer": 2,
    "occurrence": [
      "13기말1학년",
      "19기말2학년",
      "14동계"
    ],
    "frequencyCount": 3,
    "explanation": "③이 옳다: 영국은 노동계급 정치가 활발하여 진폐증 문제를 복지국가 정책으로 수렴시켰다. 한국은 이익집단적 요구에 그쳤다."
  },
  {
    "id": "ch13_003",
    "chapter": 13,
    "question": "한국의 노동운동은 복지국가의 형성에 깊이 관여해 오지 못했다. 그 원인을 서술한 것과 거리가 먼 것은?",
    "options": [
      "노동조합이 기업별 노조로 조직되어 제한적 권력을 가졌기 때문에 복지국가의 파트너로 인정받지 못했다.",
      "경제위기 주범, 빨갱이, 이기주의자라는 비판에 효과적으로 대응하지 못했기 때문이다.",
      "민주화 이후 만들어진 민주노총이 선근대화 후사회복지라는 신념을 갖고 근대화에 적극적으로 협력해 왔기 때문이다.",
      "노동조합이 양대 노총으로 분열되고 조직률도 매우 낮은 상태에서 효과적으로 사회정책에 개입하지 못해 왔기 때문이다."
    ],
    "answer": 2,
    "occurrence": [
      "13기말1학년",
      "15기말1학년",
      "18기말1학년",
      "19기말3학년",
      "16기말2학년",
      "17동계",
      "18동계"
    ],
    "frequencyCount": 7,
    "explanation": "③이 멀다: 민주노총은 노동권 강화를 목표로 했으며 국영화 협력과는 거리가 있었다. '선근대화'는 관변 노조의 논리였다."
  },
  {
    "id": "ch13_004",
    "chapter": 13,
    "question": "한국의 노동운동은 복지국가의 형성에 깊이 관여해 오지 못했다. 그 원인을 서술한 것 중에 옳은 것은?",
    "options": [
      "노동조합이 산업별 노조로 조직되어 노사자치주의에 빠졌기 때문이다.",
      "통일문제에만 매몰되어 사회정책에 효과적으로 대응하지 못했기 때문이다.",
      "노동조합이 양대 노총으로 분열되고 조직률도 매우 낮은 상태에서 효과적으로 사회정책에 개입하지 못해 왔기 때문이다.",
      "민주화 이후 만들어진 민주노총이 선근대화 후사회복지라는 신념을 갖고 근대화에 적극적으로 협력해 왔기 때문이다."
    ],
    "answer": 2,
    "occurrence": [
      "19기말2학년",
      "14동계",
      "19동계"
    ],
    "frequencyCount": 3,
    "explanation": "③이 실제 원인이다. 낮은 조직률과 기업별 노조 중심 구조가 복지권 확장에 제약이 되었다."
  },
  {
    "id": "ch13_005",
    "chapter": 13,
    "question": "한국의 노동운동에 대한 설명으로 거리가 가장 먼 것은?",
    "options": [
      "한국은 노동운동의 경우 대기업정규직 노동조합으로 조직화하였다.",
      "한국의 조직노동은 진보정당의 형성에도 크게 기여하지 못했고, 그 결과 서유럽의 복지국가처럼 권력의 한 축이 되지 못했다.",
      "한국의 노동운동은 초기부터 산업별 노조를 건설하여 동일노동 동일임금을 추구해 왔다.",
      "현재 조직노동은 경제위기의 주범, 빨갱이, 이기주의자라는 정치적 낙인이 찍혀 있다."
    ],
    "answer": 2,
    "occurrence": [
      "16동계"
    ],
    "frequencyCount": 1,
    "explanation": "③이 멀다: 한국은 초기부터 기업별 노조가 주류였으며 산별 노조를 통한 연대 임금 추구는 최근의 과제였다."
  },
  {
    "id": "ch14_001",
    "chapter": 14,
    "question": "다음 중 사회복지사에 대한 설명으로 가장 거리가 먼 것은?",
    "options": [
      "사회복지사는 사회적 위험에 맞서 싸우는 용사들로 볼 수 있다.",
      "사회복지사는 노동자가 아니기 때문에 항상 자선과 봉사의 자세로 임해야 한다.",
      "사회복지사는 전문적인 지식을 갖는 과학자이자 현장에서 갈등과 모순의 문제를 잘 해결하는 예술가적 자질을 갖도록 노력해야 한다.",
      "사회복지사가 반드시 정치적으로 중립적일 필요는 없다."
    ],
    "answer": 1,
    "occurrence": [
      "16기말1학년",
      "17기말2학년",
      "18기말1학년",
      "19기말1학년",
      "19기말2학년",
      "18동계"
    ],
    "frequencyCount": 6,
    "explanation": "②가 멀다: 사회복지사는 명백한 전문 '노동자'이다. 자선·봉사 강조는 복지노동의 가치를 폄하할 우려가 있다."
  },
  {
    "id": "ch14_002",
    "chapter": 14,
    "question": "제도적 사회복지의 관점에서 볼 때, 사회복지사에 대한 묘사로 거리가 가장 먼 것은?",
    "options": [
      "사회복지사는 전문적인 노동자이다.",
      "사회복지사는 봉사와 자선의 마음을 가져야 한다.",
      "사회복지사는 사회적 위험에 맞서 구조와 권력관계를 바꾸려는 용사들이다.",
      "사회복지사는 서비스 전달자 이상의 역할을 해야 한다."
    ],
    "answer": 1,
    "occurrence": [
      "17기말1학년",
      "18기말3학년",
      "16동계",
      "17동계"
    ],
    "frequencyCount": 4,
    "explanation": "②가 멀다: 제도적 관점에서는 사회 구조 변화를 위한 실천가(용사)적 자질을 더 중시한다. 봉사·자선은 잔여적 관점이다."
  },
  {
    "id": "ch14_003",
    "chapter": 14,
    "question": "다음 중 사회복지사에 대한 설명으로 옳은 것은?",
    "options": [
      "사회복지사는 사회적 위험에 맞서 싸우는 용사들로 볼 수 있다.",
      "사회복지사는 노동자가 아니기 때문에 항상 자선과 봉사의 자세로 임해야 한다.",
      "사회복지사는 전문적인 지식을 갖는 과학자지만 현장에서 갈등과 모순의 문제를 해결하는 예술가적 자질을 갖지 않도록 노력해야 한다.",
      "사회복지사는 반드시 정치적으로 중립적이어야 한다."
    ],
    "answer": 0,
    "occurrence": [
      "18기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "①이 옳다. 복지사는 위험에 맞서는 권리 옹호자다. 과학자적 지식과 예술적 창조성이 모두 필요하다."
  },
  {
    "id": "ch14_004",
    "chapter": 14,
    "question": "다음은 사회복지사에 대한 이미지를 묘사한 것이다. 다른 하나를 고르시오.",
    "options": [
      "천사",
      "봉사자",
      "헌신",
      "정치가"
    ],
    "answer": 3,
    "occurrence": [
      "16동계"
    ],
    "frequencyCount": 1,
    "explanation": "④만 사회 변화를 추구하는 제도주의 주역으로서의 이미지이며, 나머지는 순응적인 봉사자 이미지다."
  },
  {
    "id": "ch14_005",
    "chapter": 14,
    "question": "제도적 사회복지의 관점에서 볼 때, 사회복지사에 대한 묘사로 가장 틀린 것은?",
    "options": [
      "사회복지사는 전문직 노동자이다.",
      "사회복지사는 노동자이므로 노동조합을 조직하여 사회문제에 대처해야 한다.",
      "사회복지사는 사회적 위험에 맞서 구조와 권력관계를 바꾸려는 용사들이다.",
      "사회복지사는 봉사와 자선의 직업이므로 정치와 무관하다."
    ],
    "answer": 3,
    "occurrence": [
      "15기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "④가 틀렸다: 사회복지의 이상은 정책과 정치를 통해 실현되며, 복지사는 정치와 무관할 수 없다."
  },
  {
    "id": "ch15_001",
    "chapter": 15,
    "question": "다음 중 필링(peeling)의 태도와 연관이 없는 것은?",
    "options": [
      "인디언이 말을 타고 가다가 지친 영혼을 기다리기 위해 뒤를 돌아본다.",
      "힐링(healing)이 체제를 유지할 수 있다고 비판한다.",
      "문제의 원인이 있다면 권력관계와 구조에 있다.",
      "자신의 말에 눈가리개를 한 자를 찾아내려고 한다."
    ],
    "answer": 0,
    "occurrence": [
      "16기말1학년",
      "17기말1학년",
      "18기말2학년",
      "14동계",
      "16동계",
      "17동계",
      "18동계",
      "19동계"
    ],
    "frequencyCount": 8,
    "explanation": "①은 개인적 내면 회복인 '힐링(healing)' 사례다. 필링은 나를 지치게 만든 구조적 껍질을 벗겨내는 것이다."
  },
  {
    "id": "ch15_002",
    "chapter": 15,
    "question": "다음 중 필링(peeling)의 태도로 타당한 것은?",
    "options": [
      "인디언이 말을 타고 가다가 지친 영혼을 기다리기 위해 뒤를 돌아본다.",
      "힐링(healing)이 체제를 유지할 수 있다고 지지한다.",
      "문제의 원인이 있다면 권력관계와 구조에 있다.",
      "자신의 말에 눈가리개를 한 자를 두려워한다."
    ],
    "answer": 2,
    "occurrence": [
      "18기말3학년",
      "19기말1학년",
      "19기말3학년"
    ],
    "frequencyCount": 3,
    "explanation": "③이 핵심이다. 필링은 문제의 본질을 외부 권력 구조에서 찾고 성찰하는 태도다."
  },
  {
    "id": "ch15_003",
    "chapter": 15,
    "question": "힐링과 깊이 연관되어 있는 것은?",
    "options": [
      "인디언이 말을 타고 가다가 지친 자기 영혼을 기다린다.",
      "힐링(healing)을 한 다음에 반드시 필링을 해야 한다.",
      "문제의 원인을 찾는다면 그것은 권력관계에 있다.",
      "자신의 말에 눈가리개를 한 자를 찾아내려고 한다."
    ],
    "answer": 0,
    "occurrence": [
      "14기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "①이 힐링의 은유다. 나머지는 구조를 분석하는 필링에 해당한다."
  },
  {
    "id": "ch15_004",
    "chapter": 15,
    "question": "다음 중 필링(peeling)의 태도와 깊이 연관되어 있는 것은?",
    "options": [
      "인디언이 말을 타고 가다가 지친 영혼을 기다리기 위해 뒤를 돌아본다.",
      "힐링(healing)을 한 다음에 그 다음에 필링을 해야 한다.",
      "문제가 있다면 그 원인은 나 자신에게 있다.",
      "자신의 말에 눈가리개를 씌운 자를 찾아내려고 한다."
    ],
    "answer": 3,
    "occurrence": [
      "13기말1학년"
    ],
    "frequencyCount": 1,
    "explanation": "④가 필링이다. 내 시야를 가린 구조적 장본인(권력)을 찾아내는 것이다."
  },
  {
    "id": "ch15_005",
    "chapter": 15,
    "question": "다음 중 필링(peeling)의 태도와 연관이 깊은 것은?",
    "options": [
      "인디언이 말을 타고 가다가 지친 영혼을 기다리기 위해 뒤를 돌아본다.",
      "문제의 원인을 정신없이 달린 자신에게 있다고 생각한다.",
      "문제의 원인을 권력관계와 구조에서 찾는다.",
      "빨리 달린 자신의 말을 탓한다."
    ],
    "answer": 2,
    "occurrence": [
      "16기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "③이 필링이다. 자기 탓이 아닌 외부 구조 탓을 하는 것이 본질적 해결의 시작이다."
  },
  {
    "id": "ch15_006",
    "chapter": 15,
    "question": "다음 중 인디언이 말을 타고 가다가 보인 태도 중 다른 것은?",
    "options": [
      "말에 누가 눈가리개를 씌웠는지를 문제삼는다.",
      "말의 귀에 누가 귀마개를 넣었는지를 문제삼는다.",
      "지친 원인이 내가 너무 앞만 보고 달려서 그랬다고 자책한다.",
      "지친 나를 힐링하기 보다 지치게 만든 구조를 비판한다."
    ],
    "answer": 2,
    "occurrence": [
      "17기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "③은 자책(개인 탓)이며, 나머지는 억압의 실체를 규명하려는 필링적 노력이다."
  },
  {
    "id": "ch15_007",
    "chapter": 15,
    "question": "다음 중 필링(peeling)의 태도와 연관된 것은?",
    "options": [
      "인디언이 말을 타고 가다가 지친 영혼을 기다리기 위해 뒤를 돌아본다.",
      "힐링(healing)이 체제를 전복할 수 있다고 비판한다.",
      "문제의 원인이 있다면 권력관계와 구조에 있다.",
      "자신의 말에 눈가리개를 한 자를 외면한다."
    ],
    "answer": 2,
    "occurrence": [
      "18기말3학년"
    ],
    "frequencyCount": 1,
    "explanation": "③이 핵심이다. 본질적인 억압 구조를 고찰하는 것이 필링이다."
  },
  {
    "id": "ch15_008",
    "chapter": 15,
    "question": "힐링의 태도와 거리가 가장 먼 것은?",
    "options": [
      "인디언이 말을 타고 가다가 지친 영혼을 기다리기 위해 뒤를 돌아본다.",
      "힐링(healing)을 통해 쉬고 자기계발에 힘쓴다.",
      "문제의 원인은 나의 무기력에 있기 때문에 긍정적인 마음을 가려고 노력한다.",
      "자신의 말에 눈가리개를 한 자를 찾아내려고 한다."
    ],
    "answer": 3,
    "occurrence": [
      "15기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "④는 구조를 문제 삼는 필링이다. 힐링은 주로 내면의 평화와 개인적 적응을 돕는다."
  },
  {
    "id": "ch15_009",
    "chapter": 15,
    "question": "다음 중 필링(peeling)의 태도와 연관된 것은?",
    "options": [
      "인디언이 말을 타고 가다가 지친 영혼을 기다리기 위해 뒤를 돌아본다.",
      "힐링(healing)이 체제를 유지하는데 기여할 수 있다고 비판한다.",
      "문제의 원인이 있다면 권력관계와 구조에 있다.",
      "자신의 말에 눈가리개를 한 자를 두려워한다."
    ],
    "answer": 1,
    "occurrence": [
      "19기말2학년"
    ],
    "frequencyCount": 1,
    "explanation": "①은 힐링, ②는 필링의 비판적 시각이다. 힐링이 지배 구조를 정당화하는 도구가 될 수 있음을 경계한다."
  },
  {
    "id": "ch15_010",
    "chapter": 15,
    "question": "'이상이 일상이 되도록 상상하라'는 주장과 연관성이 가장 먼 것은?",
    "options": [
      "이상이 일상이 되는 것은 불가능하기 때문에 상상만 해야 한다.",
      "이상은 철학에 해당한다.",
      "이상이 일상이 되는 상상에 가장 큰 걸림돌 중에 하나는 체념과 냉소이다.",
      "이상이 일상이 되는 상상은 설계도면의 상상과 가능한 실천의 상상 등과 깊은 연관이 있다."
    ],
    "answer": 0,
    "occurrence": [
      "16동계"
    ],
    "frequencyCount": 1,
    "explanation": "①이 멀다: 이 주장은 이상이 실현 가능하다는 낙관과 실천의 결합을 강조한다."
  },
  {
    "id": "ch15_011",
    "chapter": 15,
    "question": "낙관의 은유들에 대한 적절한 설명으로 거리가 먼 것은?",
    "options": [
      "다람쥐가 도토리를 가을에 묻어 놓고 어디다 묻었는지 잊어버리는데, 이는 정신을 똑바로 차려야 한다는 교훈을 준다.",
      "모소대나무는 당장 성과가 나지 않더라도 실망하지 말라는 교훈을 준다.",
      "모소대나무 현상은 끊임없이 기다리면서 준비하면 언젠가는 변화할 것이라는 상징이다.",
      "과학혁명의 구조는 조그마한 노력들이 어느 순간에 변화를 만들 수 있다는 은유로 사용된다."
    ],
    "answer": 0,
    "occurrence": [
      "16동계"
    ],
    "frequencyCount": 1,
    "explanation": "①이 멀다: 다람쥐 은유는 잊힌 노력이 결국 숲을 이루는 '보이지 않는 성과'의 상징이다."
  },
  {
    "id": "ch15_012",
    "chapter": 15,
    "question": "다음은 마중물의 의미를 은유적으로 설명한 것이다. 거리가 먼 것은?",
    "options": [
      "누구나 주체가 될 수 있다.",
      "모든 시민의 참여보다도 엘리트의 참여가 중요하다.",
      "권력으로부터는 떨어지되 공동체에는 긴박되어야 한다.",
      "유연하고 개방적이어야 한다."
    ],
    "answer": 1,
    "occurrence": [
      "17동계"
    ],
    "frequencyCount": 1,
    "explanation": "②가 멀다: 마중물은 시민 일반의 작은 참여가 큰 변화를 이끌어낸다는 민주주의적 메시지다."
  },
  {
    "id": "ch15_013",
    "chapter": 15,
    "question": "다음 중 필링(peeling)의 태도와 연관된 것은?",
    "options": [
      "인디언이 말을 타고 가다가 지친 영혼을 기다리기 위해 뒤를 돌아본다.",
      "힐링(healing)이 문제해결의 핵심이라고 옹호한다.",
      "문제의 원인이 있다면 개인의 노력부재에 있다.",
      "자신의 말에 눈가리개를 한 자를 찾아내려고 한다."
    ],
    "answer": 3,
    "occurrence": [
      "16대체"
    ],
    "frequencyCount": 1,
    "explanation": "④가 필링이다. 문제 원인을 외부 권력자나 억압 구조에서 찾아내려는 성찰적 태도다."
  }
]
);
