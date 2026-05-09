/**
 * 과목 6: 사회복지윤리와 철학 — 1~15강
 * registerSubject(id, summaryData, quizData)를 호출해 앱에 등록합니다.
 * 이 파일만 수정하면 해당 과목 전체가 업데이트됩니다.
 */
registerSubject(6,

/* ════ SUMMARY DATA ════ */
{
    title: '사회복지윤리와 철학',
    subtitle: '1강 ~ 15강',
    icon: '💭',
    chapters: [
  { num: "1강", name: "사회복지와 철학", icon: "🧠",
  cards: [

    // ───────────────────────────────────────────
    // 📂 1. 철학이 뭘까?
    // ───────────────────────────────────────────
    {
      icon: "📂", title: "1. 철학이 뭘까?",
      html: `
        <div class="hbox hbox-blue">
          이 섹션에서는 철학의 어원·정의·영역, 그리고 사회복지와 철학의 관계를 다룹니다.
        </div>`
    },

    {
      icon: "📖", title: "철학(Philosophy)의 어원과 정의",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <div class="hbox hbox-yellow" style="margin:8px 0 12px;">
          철학 = <b>지혜(Sophia)에 대한 사랑(philos)</b>
        </div>
        <div class="badge-row">
          <span class="badge badge-blue">Philos = 사랑</span>
          <span class="badge badge-purple">Sophia = 지혜</span>
        </div>
        <ul class="pts" style="margin-top:10px;">
          <li>철학 = 인간과 밀접한 주제들에 관한 <b>논리적이고 체계적인 고찰</b></li>
        </ul>
        <div class="sub" style="margin-top:10px;">철학하기 = 세 가지 행위</div>
        <div class="flow">
          <span class="flow-item">깊게 생각하기</span>
          <span class="flow-arrow">+</span>
          <span class="flow-item">둘러보기</span>
          <span class="flow-arrow">+</span>
          <span class="flow-item">근본적 질문하기</span>
        </div>`
    },

    {
      icon: "🗂️", title: "철학의 다양한 영역",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <table class="comp-table">
          <tr><th>영역</th><th class="th-blue">영어</th><th class="th-green">핵심 질문</th></tr>
          <tr><td>존재론</td><td>Ontology</td><td>인간은 어떤 존재인가?</td></tr>
          <tr><td>인식론</td><td>Epistemology</td><td>우리는 어떻게 알 수 있는가?</td></tr>
          <tr><td>논리학</td><td>Logic</td><td>어떻게 논리적으로 추론하는가?</td></tr>
          <tr><td>윤리학</td><td>Ethics</td><td>인간은 어떻게 살아야 하는가?</td></tr>
          <tr><td>미학</td><td>Aesthetics</td><td>아름다움이란 무엇인가?</td></tr>
        </table>
        <div class="sub" style="margin-top:12px;">윤리학의 구분</div>
        <table class="comp-table">
          <tr><th>구분</th><th class="th-blue">내용</th><th class="th-green">예시</th></tr>
          <tr><td>규범 윤리학</td><td>어떻게 행동해야 하는가</td><td>좋은 선생님은 어떤 선생님인가</td></tr>
          <tr><td>메타 윤리학</td><td>윤리·도덕·좋음 자체의 의미</td><td>"좋다"는 것이 무엇을 의미하는가</td></tr>
        </table>`
    },

    {
      icon: "🔗", title: "사회복지와 철학의 관계",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <div class="badge-row">
          <span class="badge badge-green">복지(Welfare) = 잘 있는 상태 = 안녕(well-being)</span>
        </div>
        <div class="badge-row" style="margin-top:6px;">
          <span class="badge badge-blue">사회복지 = 사회적 위험에 대한 공적인 대응</span>
        </div>
        <div class="sub" style="margin-top:12px;">철학하기가 사회복지에 필요한 이유</div>
        <ul class="pts purple">
          <li>인간은 어떤 존재인가? → 어떤 정책·제도·법이 필요한가?</li>
          <li>행복이란 무엇인가? → 어떤 상태가 복지인가?</li>
          <li>사회적 위험이란 무엇인가? → 어떻게 공적으로 대응할 것인가?</li>
        </ul>
        <div class="sub" style="margin-top:12px;">사회복지는 과학이자 예술이다</div>
        <table class="comp-table">
          <tr><th>구분</th><th class="th-red">결여 시 문제</th></tr>
          <tr><td>과학(전문성) 없는 사회복지</td><td>임의적·자의적 활동에 불과</td></tr>
          <tr><td>예술(공감·창의성) 없는 사회복지</td><td>차갑고 무미건조한 기계적 기능인</td></tr>
        </table>`
    },

    {
      icon: "💡", title: "철학하기의 세 가지 의미",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <div style="display:flex;flex-direction:column;gap:7px;">
         <div style="background:#eff6ff;border-radius:10px;padding:11px 14px;font-size:.86em;line-height:1.65;color:#1e3a8a;"><b>1. 깊게 생각하기</b><br/>나 자신, 타인과의 관계, 내가 속한 세계에 대해 깊이 사유</div>
         <div style="background:#f0fdf4;border-radius:10px;padding:11px 14px;font-size:.86em;line-height:1.65;color:#166534;"><b>2. 들여다보기</b><br/>겉으로 쳐다보는 것이 아니라, 이면과 원인의 원인을 보는 것<br>        <div class="hbox hbox-yellow" style="margin:8px 0;">
          📌 참치캔 사례<br>
          <span style="color:var(--muted);font-size:0.92em;">쳐다보기: "부주의했네, 반창고 붙여줘"</span><br>
          <b>들여다보기: "이렇게 날카롭게 만든 구조가 문제 아닌가?"</b><br>
          원인(부주의) → 원인의 원인(위험한 제품 설계 + 규제 미흡)
        </div>
        <ul class="pts purple" style="margin-top:4px;">
          <li><b>테리아(Θεωρία)</b>: 그리스어 '학문', 어원은 '보다' → 본다는 것이 곧 학문하기</li>
        </ul>
</div>
         <div style="background:#fef3c7;border-radius:10px;padding:11px 14px;font-size:.86em;line-height:1.65;color:#92400e;"><b>3. 근본적으로 질문하기</b><br/>들여다본 뒤 근본적인 질문을 던지는 것</div><div style="background:#fdf4ff;border-radius:10px;padding:11px 14px;font-size:.86em;line-height:1.65;color:#7c2d12;\"><b>4. 대화하기</b><br/>나의 생각·보기·질문의 한계를 인정하고 타인의 관점을 받아들이는 것</div></div><div class="hbox hbox-blue" style="margin-top:8px"><b>대화하기</b>가 철학하기의 최종 완성</div><div class="sub"></div>
        <div class="flow" style="margin-top:8px;">
          <span class="flow-item">깊게 생각하기</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">세상 읽기</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">세상 만들기</span>
        </div>`
    },


    {
      icon: "⏸️", title: "에포케(Epoché) — 판단 중지",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <div class="hbox hbox-blue" style="margin-bottom:10px;">
          피론(회의주의 창시자): "벌꿀이 누군가에게는 달지만 황달에 걸린 사람에게는 쓰다"
        </div>
        <ul class="pts">
          <li><b>에포케</b> = 고대 그리스어 '에페케인(멈추다)'에서 유래 → <b>판단 중지</b></li>
          <li>철학하기의 출발점: 기존의 편견·선입견을 <b>일시 중지</b>하고 새롭게 보기</li>
          <li>대화 시 상대의 지위·성별·배경으로 미리 판단하지 않는 태도</li>
        </ul>`
    },

    {
      icon: "🤔", title: "데카르트의 방법론적 회의",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <div class="hbox hbox-purple" style="margin-bottom:10px;">
          "나는 생각한다, 고로 존재한다 (Cogito Ergo Sum)"
        </div>
        <div class="flow">
          <span class="flow-item">두비토(의심한다)</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">코기토(생각한다)</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">숨(존재한다)</span>
        </div>
        <ul class="pts" style="margin-top:10px;">
          <li>아무리 의심해도 <b>의심하고 있는 나 자체는 의심할 수 없다</b> → 진리의 토대</li>
          <li><b>인간은 의심하기를 멈추는 순간 존재하기를 멈춘다</b></li>
        </ul>`
    },

    // ───────────────────────────────────────────
    // 📂 2. 생각하는가? 생각당하는가?
    // ───────────────────────────────────────────
    {
      icon: "📂", title: "2. 생각하는가? 생각당하는가?",
      html: `
        <div class="hbox hbox-red">
          우리는 정말 생각하고 있는가? 아니면 <b>생각 당하고</b> 있는가?
        </div>`
    },

    {
      icon: "🚧", title: "깊게 생각하기를 방해하는 것",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <table class="comp-table">
          <tr><th>태도</th><th class="th-red">설명</th></tr>
          <tr><td>귀찮음</td><td>피곤한 일상 → 깊게 생각하기를 멈춤</td></tr>
          <tr><td>확신</td><td>"나는 이미 다 알아" → 질문하기를 멈춤</td></tr>
        </table>
        <div class="hbox hbox-yellow" style="margin-top:10px;">
          두 태도의 공통점: <b>질문하기를 멈춘 것</b>
        </div>`
    },

    {
      icon: "🧚", title: "선녀와 나무꾼 — 당연한 것은 당연한가?",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <table class="comp-table">
          <tr><th>행위</th><th class="th-red">현대적 관점</th></tr>
          <tr><td>선녀의 날개옷 숨김</td><td>절도죄 / 재물은닉죄</td></tr>
          <tr><td>동의 없는 결혼</td><td>강제 결혼 / 납치·협박</td></tr>
          <tr><td>하늘로 따라 올라감</td><td>스토킹 범죄</td></tr>
        </table>
        <div class="hbox hbox-red" style="margin-top:10px;">
          가장 나쁜 존재 = <b>이 이야기에 대해 철학하지 않은 독자들</b><br>
          <span style="font-size:0.92em;">당연하다고 생각한 것을 그냥 수용 = 생각이 아닌 <b>생각 당함</b></span>
        </div>`
    },

    {
      icon: "🦟", title: "벼룩의 학습된 무기력",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <ul class="pts">
          <li>벼룩: 자기 몸의 <b>200배</b> 높이를 뛸 수 있는 능력</li>
          <li>20cm 통에 가두고 뚜껑 → 머리를 부딪히다가 낮게 뛰는 것을 <b>학습</b></li>
          <li>뚜껑을 치워도 → 평생 그 높이 이상 못 뜀 = <b>학습된 무기력</b></li>
        </ul>
        <div class="hbox hbox-yellow" style="margin-top:10px;">
          핵심: 생각하지 않고 수동적으로 듣기만 하면 <b>생각하는 능력 자체를 상실</b>하게 됨
        </div>`
    },

    // ───────────────────────────────────────────
    // 📂 3. 생각이 만드는 세상
    // ───────────────────────────────────────────
    {
      icon: "📂", title: "3. 생각이 만드는 세상",
      html: `
        <div class="hbox hbox-green">
          생각하지 않으면 생각 당하고, 생각하면 세상을 만든다.
        </div>`
    },

    {
      icon: "🧓", title: "폼젤 여사 — 남의 철학으로 산 삶",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <ul class="pts">
          <li>배경: 1933년 히틀러 정권 전, 프로이센 중산층 가정 출신</li>
          <li>교육: <b>성실 + 복종</b>을 강조하는 프로이센식 엄격한 교육</li>
          <li>역할: 나치 선전부 장관 게벨스의 <b>타이피스트(비서)</b></li>
          <li>전쟁 후: 체포 → 유죄 → 100세가 넘어 다큐멘터리 출연</li>
          <li>주장: "나는 잘못한 게 없다, 내 일을 충실히 했을 뿐이다"</li>
        </ul>
        <div class="hbox hbox-red" style="margin-top:10px;">
          폼젤 여사 = <b>남(히틀러·나치)의 철학으로 살았던 사람</b><br>
          = 생각하지 않고 생각 당한 사람
        </div>`
    },

    {
      icon: "📚", title: "고의적 태만함 — 프리모 레비",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <div class="badge-row">
          <span class="badge badge-gray">프리모 레비 『이것이 인간인가』 — 아우슈비츠 10개월 수기</span>
        </div>
        <div class="hbox hbox-red" style="margin:10px 0;">
          <b>고의적 태만함</b><br>
          아는 사람은 말하지 않고<br>
          모르는 사람은 질문하지 않으며<br>
          질문한 사람에게 대답을 하지 않는다
        </div>
        <ul class="pts red">
          <li>→ 모두가 <b>생각하기(철학하기)를 멈춘 상태</b></li>
        </ul>`
    },

    {
      icon: "⚖️", title: "악의 평범성 — 한나 아렌트",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <div class="badge-row">
          <span class="badge badge-gray">한나 아렌트(1906~1975) 『예루살렘의 아이히만』</span>
        </div>
        <ul class="pts" style="margin-top:10px;">
          <li><b>아이히만</b>: 유럽 전역의 유대인을 수용소로 이송하는 역할 담당</li>
          <li>꼬박꼬박 정시 출근, 최저 비용·최고 효율로 유대인 이송에 헌신</li>
          <li>가정에서는 좋은 아빠·할아버지, 이웃에게 친절하고 예의 바른 사람</li>
          <li>전후 재판에서: "나는 맡은 일을 성실히 수행했을 뿐"</li>
        </ul>
        <div class="hbox hbox-red" style="margin:10px 0;">
          <b>사유 불능과 악의 평범성</b><br>
          악은 악마적 존재만 만드는 것이 아님<br>
          <b>평범한 사람들이 생각하기를 멈출 때</b> 악이 탄생함
        </div>
        <table class="comp-table">
          <tr><th>인물</th><th class="th-blue">공통점</th><th class="th-red">결과</th></tr>
          <tr><td>폼젤 여사</td><td>개인 직업 윤리에만 충실, 사유 중단</td><td>나치 범죄에 부역</td></tr>
          <tr><td>아이히만</td><td>직무에 성실, 결과를 생각하지 않음</td><td>홀로코스트 조력</td></tr>
        </table>`
    },

    {
      icon: "🤫", title: "침묵의 문화 — 파울로 프레이리",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <div class="sub">생각 당하는 구조의 흐름</div>
        <div class="flow" style="flex-wrap:wrap;">
          <span class="flow-item">부당한 질서</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">자신을 드러내는 것에 대한 두려움</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">지배 이데올로기 내면화</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">침묵의 문화</span>
        </div>
        <ul class="pts red" style="margin-top:10px;">
          <li>처음: 두려움 때문에 침묵</li>
          <li>중간: 지배 이데올로기를 <b>자신의 것으로 내면화</b></li>
          <li>최종: 누구도 목소리를 내지 않는 <b>침묵의 문화 만연</b></li>
        </ul>`
    },

    {
      icon: "👁️", title: "판옵티콘(Panopticon)",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <div class="badge-row">
          <span class="badge badge-gray">제레미 벤담 설계 / 미셸 푸코 재조명</span>
        </div>
        <div class="badge-row" style="margin-top:6px;">
          <span class="badge badge-blue">pan = 모든 곳</span>
          <span class="badge badge-purple">opticon = 본다</span>
        </div>
        <ul class="pts" style="margin-top:10px;">
          <li>구조: 가운데 감시 타워 + 원형으로 배열된 수용 공간</li>
          <li>효과: 최소 인원으로 최대 다수를 감시하는 경제적 구조</li>
        </ul>
        <div class="sub" style="margin-top:10px;">감시 내면화의 단계</div>
        <table class="comp-table">
          <tr><th>단계</th><th class="th-red">심리</th></tr>
          <tr><td>1단계</td><td>처벌이 무서워 교도관 지시에 따름</td></tr>
          <tr><td>2단계</td><td>감시자 존재 여부와 무관하게 '있다'고 가정하고 행동</td></tr>
          <tr><td>3단계</td><td>감시 없이도 스스로 복종 → <b>지배 이데올로기 내면화 완성</b></td></tr>
        </table>`
    },

    {
      icon: "🌀", title: "세상만들기의 순환",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <div class="flow" style="flex-wrap:wrap;">
          <span class="flow-item">깊게 생각하기</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">질문하기</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">분노하기</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">대화하기</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">변화하기</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">다시 질문하기…</span>
        </div>
        <div class="hbox hbox-green" style="margin-top:10px;">
          이 나선형의 끊임없는 반복이 <b>세상만들기</b><br>
          데카르트: 의심하기(질문하기)를 멈추는 순간 인간은 인간으로 존재하기를 멈춤
        </div>`
    },

    // ───────────────────────────────────────────
    // ✅ 1강 핵심 요약
    // ───────────────────────────────────────────
    {
      icon: "✅", title: "1강 핵심 요약",
      html: `
        <span class="kichul">⭐ 연습문제</span>
        <ul class="star-list">
          <li>철학 = <b>지혜에 대한 사랑</b> = 깊게 생각하기 + 둘러보기 + 근본적 질문하기 + 대화하기</li>
          <li>사회복지 = <b>사회적 위험에 대한 공적 대응</b> → 철학이 필요한 이유</li>
          <li><b>에포케</b>: 기존의 판단을 잠시 중지하는 태도 → 철학하기의 출발점</li>
          <li>데카르트: <b>"나는 의심한다, 고로 존재한다"</b> → 질문·의심을 멈추면 인간이기를 멈춤</li>
          <li><b>선녀와 나무꾼</b>: 당연하다고 생각한 것에 철학하지 않은 독자들이 가장 문제</li>
          <li><b>벼룩의 학습된 무기력</b>: 생각하기를 멈추면 생각 능력 자체를 잃음</li>
          <li><b>폼젤 여사·아이히만</b>: 평범한 사람들이 사유를 멈출 때 → 악의 평범성 탄생</li>
          <li><b>침묵의 문화</b>: 부당한 질서 → 두려움 → 지배 이데올로기 내면화 → 침묵</li>
          <li><b>판옵티콘</b>: 감시 구조가 내면화되면 감시 없이도 스스로 복종하게 됨</li>
          <li>철학하기 → <b>세상읽기</b> → <b>세상만들기</b>: 질문·분노·대화·변화의 끊임없는 순환</li>
        </ul>`
    },

  ]
},
{ num: "2강", name: "인간과 인간다운 삶", icon: "🧬",
  cards: [

    /* ───────────── 섹션 1 ───────────── */
    { icon: "📂", title: "1. 인간의 조건", html: `
      <div class="hbox hbox-blue">역사적으로 '인간'의 범주는 시대마다 달랐다 — <b>인간이지만 인간으로 취급받지 못한 존재들이 항상 존재했다</b></div>
    `},

    { icon: "⚖️", title: "인간과 비인간", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>시대</th><th class="th-blue">인간</th><th class="th-red">비인간</th></tr>
        <tr><td>고대</td><td>자유민</td><td>노예</td></tr>
        <tr><td>봉건제</td><td>귀족 / 영주</td><td>농노</td></tr>
        <tr><td>산업화</td><td>노동력을 가진 자</td><td>노동력이 없는 자</td></tr>
      </table>
      <div class="hbox hbox-red" style="margin-top:10px">
        <b>빈민법(구빈법)</b>: 노동하지 않거나 노동할 수 없는 자를 작업장에 가두고 징계·처벌<br>
        → 인간과 비인간을 구분한 <b>대표적 제도</b>
      </div>
    `},

    { icon: "👤", title: "호모 사케르 (Homo Sacer)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="sub">조르조 아감벤(1942~ ) 제시 개념</div>
      <ul class="pts red">
        <li>신성한 생명 / 동시에 <b>벌거벗은 생명</b> — 이중적 의미</li>
        <li>공동체(정치 공동체)로부터 <b>박탈·추방당한 존재</b></li>
        <li>죽여도 죄가 성립되지 않고, 제사의 희생물로도 쓸 수 없는 존재</li>
      </ul>
      <div class="divider"></div>
      <table class="comp-table">
        <tr><th>개념</th><th class="th-blue">의미</th></tr>
        <tr><td><b>조에 (Zoé)</b></td><td>단지 생명을 가진 모든 존재 (인간·동물·식물)</td></tr>
        <tr><td><b>비오스 (Bios)</b></td><td>정치 공동체에 참여하는 완전한 의미의 인간</td></tr>
      </table>
      <div class="hbox hbox-yellow" style="margin-top:10px">
        💬 아감벤: "희생자는 죽기 전에 인간 이하의 존재라고 비하되어야 한다. 죽이는 자가 자신의 죄악의 무게를 덜 느끼게 말이다."
      </div>
      <div class="sub" style="margin-top:10px">역사 속 호모 사케르의 예시</div>
      <div class="badge-row">
        <span class="badge badge-gray">노예</span>
        <span class="badge badge-gray">농노</span>
        <span class="badge badge-gray">아우슈비츠 유대인</span>
        <span class="badge badge-gray">장애인</span>
        <span class="badge badge-gray">실업자</span>
        <span class="badge badge-gray">노숙자</span>
        <span class="badge badge-gray">난민</span>
        <span class="badge badge-gray">소수자</span>
        <span class="badge badge-gray">노인</span>
      </div>
    `},

    { icon: "🤝", title: "경쟁인가? 협동인가?", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="sub">유발 하라리 (『사피엔스』 저자)</div>
      <ul class="pts green">
        <li>인간은 태어난 후 오랜 기간 가족·부족의 <b>보호·돌봄·교육</b>을 필요로 함</li>
        <li>동물: 태어나자마자 곧 독립 가능 / 인간: 혼자 생존 불가</li>
        <li>진화에서 선호된 것 = <b>강한 사회적 결속을 이룰 능력</b></li>
      </ul>
      <div class="hbox hbox-green">⭐ 인간의 본질은 <b>경쟁보다 협동</b>에 가깝다</div>
    `},

    { icon: "💡", title: "이기적인가? 이타적인가?", html: `
      <table class="comp-table">
        <tr><th>학자</th><th class="th-blue">주장</th><th class="th-green">근거</th></tr>
        <tr><td><b>홉스</b></td><td>인간은 이기적</td><td>죽음의 공포 → 자기 생존만 추구 → 자연 상태 = 만인의 만인에 대한 투쟁</td></tr>
        <tr><td><b>루소</b></td><td>인간은 이타적</td><td>타고나기를 선하고 컴패션(동료의 고통을 참지 못함) → 이기적으로 보이는 건 사회 제도 때문</td></tr>
        <tr><td><b>라캉</b></td><td>관계에 따라 다름</td><td>인간은 관계 속에 존재한다 → 어떤 관계에 있느냐에 따라 이기적·이타적 모두 가능</td></tr>
      </table>
    `},

    { icon: "🌐", title: "관계의 존재망과 세상읽기", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">인간은 <b>관계 속에 놓여 있는 존재</b>이며, 이 관계의 층위를 이해하는 것이 사회복지 철학의 핵심</div>
      <div class="sub">존재망 구조 (나를 중심으로)</div>
      <div class="flow" style="flex-wrap:wrap">
        <span class="flow-item">나</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">욕구·가족<br>(인접 환경)</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">이웃·공동체</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">인접 제도</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">국가·법·정책</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">구조</span>
      </div>
      <ul class="pts purple" style="margin-top:10px">
        <li><b>패턴화</b>: 인접 환경에서의 반복된 행동이 관행·관습으로 굳어짐</li>
        <li><b>규율</b>: 패턴화된 것이 제도가 되어 다시 인접 환경을 규율</li>
        <li>예시: 가사노동 역할 → 반복 → 패턴화 → "밥 해주는 사람"으로 정체성 구조화 → 규율 강화</li>
      </ul>
      <div class="divider"></div>
      <table class="comp-table">
        <tr><th>장(場)</th><th class="th-blue">범위</th><th class="th-green">사회복지 실천 영역</th></tr>
        <tr><td><b>개인윤리의 장</b></td><td>나 ↔ 인접 환경·인접 제도</td><td>자원 동원, 사례 관리, 개인 대 개인 윤리적 판단</td></tr>
        <tr><td><b>사회윤리의 장</b></td><td>관계 ↔ 국가·법·정책·구조</td><td>구조 변화, 사회 정의, 분배, 사회 관리</td></tr>
      </table>
      <div class="hbox hbox-yellow" style="margin-top:10px">
        ⭐ <b>핵심</b>: 개인 윤리의 문제를 근본적으로 해결하려면 <b>사회 윤리의 장(구조)</b>을 함께 보아야 한다<br>
        세상읽기의 윤리학 → 세상만들기의 윤리학으로 이어짐 / 관계의 저변에는 <b>권력 관계</b>가 깔려 있다
      </div>
    `},

    /* ───────────── 섹션 2 ───────────── */
    { icon: "📂", title: "2. 생존과 실존", html: `
      <div class="hbox hbox-green">인간은 동물과 달리 <b>생존(빵) + 실존(장미)</b> 두 가지를 모두 필요로 하는 존재</div>
    `},

    { icon: "🧠", title: "인간과 동물의 차이", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>항목</th><th class="th-green">동물</th><th class="th-blue">인간</th></tr>
        <tr><td>오늘과 내일</td><td>동일</td><td>다름 (역사를 가짐)</td></tr>
        <tr><td>자아와 비아</td><td>동일 (객관화 불가)</td><td>다름 (자기 성찰 가능)</td></tr>
        <tr><td>위험에 대한 반응</td><td>신호로만 처리</td><td>의미와 원인을 성찰</td></tr>
        <tr><td>한계 행동</td><td>없음 (환경에 순응)</td><td>있음 (부정·돌파·극복 가능)</td></tr>
        <tr><td>행위의 목적</td><td>필요 충족에서 멈춤</td><td>새로운 필요·의미를 재창조</td></tr>
      </table>
    `},

    { icon: "🌹", title: "빵과 장미", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-yellow">💬 "빵이 권리로 보장될 때 장미가 가능하다"</div>
      <table class="comp-table" style="margin-top:10px">
        <tr><th class="th-blue">🍞 빵 (생존)</th><th class="th-red">🌹 장미 (실존)</th></tr>
        <tr><td>의식주, 소득, 교육, 의료, 주거, 고용</td><td>빵을 <b>권리로</b> 요구하는 것</td></tr>
        <tr><td>생존에 필수적인 물질적 조건</td><td>빵 분배에 <b>참여</b>하는 것</td></tr>
        <tr><td></td><td>인간의 <b>존엄, 품위, 인정, 존중</b></td></tr>
        <tr><td></td><td>공동체 구성원으로 <b>인정</b>받는 것</td></tr>
      </table>
      <div class="hbox hbox-blue" style="margin-top:10px">
        💬 J.S. 밀: "만족한 바보보다 불만족스러운 소크라테스가 낫고, 만족한 돼지보다 불만족스러운 인간이 더 낫다."
      </div>
      <div class="hbox hbox-green" style="margin-top:8px">
        ⭐ <b>결론</b>: 배부른 돼지 vs 배고픈 소크라테스 중 하나가 아닌 → <b>배부른 소크라테스</b>, 빵과 장미를 모두 보장받는 삶
      </div>
    `},

    { icon: "📖", title: "인간과 이야기", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="sub">네안데르탈인 vs 호모 사피엔스</div>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-green">네안데르탈인</th><th class="th-blue">호모 사피엔스</th></tr>
        <tr><td>사자 출현 시</td><td>"강변에 사자가 나타났다!" (현실 정보)</td><td>"사자는 우리 선조들의 영혼이다" (이야기 창조)</td></tr>
        <tr><td>협동 방식</td><td>눈앞의 위험·정보 수준</td><td>이야기를 통해 <b>모르는 사람과도 협동</b> 가능</td></tr>
      </table>
      <div class="flow" style="margin-top:10px">
        <span class="flow-item">이야기</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">공동체 형성</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">정체성 공유</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">협동의 토대</span>
      </div>
      <div class="divider"></div>
      <div class="sub">이중의 실재</div>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">예시</th></tr>
        <tr><td><b>객관적 실재</b></td><td>강, 나무, 사자 (관찰 가능, 물리적 존재)</td></tr>
        <tr><td><b>가상의 실재</b></td><td>신, 국가, 법인 (이야기로 만들어진 것 → 그러나 실제로 강력한 영향력 행사)</td></tr>
      </table>
      <div class="hbox hbox-yellow" style="margin-top:10px">
        💬 유발 하라리: "오직 호모 사피엔스만이 실제로 존재하지 않는 것에 대해 말할 수 있고, 아침을 먹기도 전에 불가능한 일을 여섯 가지나 믿어버릴 수 있다."
      </div>
      <ul class="pts purple" style="margin-top:8px">
        <li>현대 사회에서는 <b>가상의 실재(국가·법)가 객관적 실재보다 더 강력한 규율력</b>을 행사하기도 함</li>
      </ul>
    `},

    /* ───────────── 섹션 3 ───────────── */
    { icon: "📂", title: "3. 의미를 묻는 삶", html: `
      <div class="hbox hbox-purple">실존주의·역사 철학을 통해 <b>인간이 의미를 만드는 존재</b>임을 탐구하는 섹션</div>
    `},

    { icon: "🧭", title: "사르트르 — 존재가 본질에 앞선다", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="sub">장 폴 사르트르 (1905~1980), 실존주의 철학자</div>
      <div class="hbox hbox-purple">핵심 명제: <b>"존재가 본질에 앞선다"</b></div>
      <ul class="pts purple" style="margin-top:10px">
        <li>인간은 어떤 본질(이성, 목적)을 가지고 태어나는 것이 아님</li>
        <li>먼저 <b>존재</b>하고, 그 다음에 스스로 만들어가는 것이 본질</li>
      </ul>
      <table class="comp-table" style="margin-top:10px">
        <tr><th>비교</th><th class="th-blue">데카르트·칸트</th><th class="th-purple">사르트르</th></tr>
        <tr><td>인간의 본질</td><td>이성 → 태어날 때부터 주어짐</td><td>없음 → 존재 이후 스스로 만들어 감</td></tr>
        <tr><td>순서</td><td>본질 → 존재</td><td>존재 → 본질</td></tr>
      </table>
      <div class="hbox hbox-yellow" style="margin-top:10px">
        💬 사르트르: "사람은 다만 그가 스스로를 생각하는 그대로일 뿐 아니라, 또한 그가 원하는 그대로다. 그리고 사람은 존재 이후에 스스로 원하는 것이기 때문에 스스로가 만들어가는 것 외엔 아무것도 아니다. 이것이 실존주의의 제1원칙이다."
      </div>
    `},

    { icon: "🎯", title: "기투(被投)와 투기(投企)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>개념</th><th class="th-blue">원어</th><th class="th-green">의미</th></tr>
        <tr><td><b>기투 (Geworfenheit)</b></td><td>던져짐 / 피투</td><td>이미 구조를 가진 세상에 <b>내던져진</b> 존재</td></tr>
        <tr><td><b>투기 (Entwurf)</b></td><td>프로젝트 / 기획</td><td>지향을 가지고 세계 속에 <b>자기 자신을 던지는</b> 존재</td></tr>
      </table>
      <div class="hbox hbox-blue" style="margin-top:10px">
        인간 = <b>내던져진 존재(기투)</b> + <b>내던지는 존재(투기)</b>
      </div>
      <div class="sub" style="margin-top:10px">의식의 지향 구조</div>
      <div class="flow">
        <span class="flow-item">나의 의식</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">지향</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">현상(세계)</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">돌파 or 순응</span>
      </div>
      <ul class="pts green" style="margin-top:10px">
        <li><b>돌파</b>: 한계를 인식하고 질문·대화·변화를 통해 극복</li>
        <li><b>순응</b>: 세상에 내던져진 존재로서 그냥 수용</li>
      </ul>
      <div class="hbox hbox-yellow" style="margin-top:8px">
        ⭐ 인간의 지향이 모여 → <b>이야기(의미)</b> → <b>역사</b>
      </div>
    `},

    { icon: "📜", title: "무엇이 역사일까?", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="sub">역사의 세 가지 관점</div>
      <ul class="pts blue">
        <li>
          <b>① 역사는 의미의 다발이다</b> <span class="tag tag-blue">E. H. Carr</span><br>
          모든 사건이 역사가 되는 것은 아님 — 현재와 과거의 대화 과정에서 <b>호명되고 해석된 것</b>만이 역사적 사실로 기록됨
        </li>
        <li>
          <b>② 역사는 정치가 빚은 그릇이다</b> <span class="tag tag-red">M. Parenti</span><br>
          역사가와 지식인을 동원한 현재의 권력, 즉 <b>승자가 역사를 결정</b> — 역사 = 승자의 철저한 검열을 거친 특정한 해석
        </li>
        <li>
          <b>③ 역사는 비판으로 완성된다</b><br>
          약자, 피억압자, 인권의 관점에 의한 <b>비판</b>을 통해 완성됨 — 강자의 기록만으로는 역사라 할 수 없음
        </li>
      </ul>
      <div class="hbox hbox-green" style="margin-top:8px">
        ⭐ <b>결론</b>: 인간은 이야기를 만드는 존재 → 의미가 쌓여 역사가 됨 → 역사는 비판으로 완성됨
      </div>
    `},

    /* ───────────── 섹션 4 ───────────── */
    { icon: "📂", title: "4. 인간다운 삶의 철학", html: `
      <div class="hbox hbox-blue">철학 = <b>사물과 자기 자신에 대한 끊임없는 재발견</b> + <b>우리의 이야기를 창조하기</b></div>
    `},

    { icon: "🏠", title: "언어는 존재의 집이다", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="sub">하이데거 (1889~1976)</div>
      <div class="hbox hbox-purple"><b>"언어는 존재의 집이다"</b></div>
      <ul class="pts purple" style="margin-top:10px">
        <li>인간(존재)은 언어(이야기)라는 집 속에서 산다</li>
        <li>천부인권·시민권은 객관적으로 관찰 가능한 실재가 아님 → <b>이야기(역사)가 있기 때문에</b> 정당화되고 실재함</li>
        <li>인간/비인간, 시민/비시민의 구분도 <b>특정한 이야기라는 집</b> 속에서만 가능</li>
      </ul>
      <table class="comp-table" style="margin-top:10px">
        <tr><th>개념</th><th class="th-blue">실재 방식</th></tr>
        <tr><td>천부인권·시민권</td><td>가상의 실재, 이야기를 통해 정당화됨</td></tr>
        <tr><td>인간/비인간 구분</td><td>특정 이야기 속에서만 의미를 가짐</td></tr>
      </table>
    `},

    { icon: "🏛️", title: "인간이 인간이기 위해서는?", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">인간은 공동체 속에서만 행복을 추구할 수 있음</div>
    <div style="display:flex; align-items:center; justify-content:center; gap:2%; margin-top:8px;">

      <div style="width:22%; aspect-ratio:1; border-radius:50%; background:var(--c1l); border:2px solid var(--c1); display:flex; align-items:center; justify-content:center; text-align:center; font-weight:700; color:var(--c1); font-size:0.9em; flex-shrink:0;">인간</div>
      <span class="flow-arrow">▶</span>
      <div style="width:22%; aspect-ratio:1; border-radius:50%; background:var(--c2l); border:2px solid var(--c2); display:flex; align-items:center; justify-content:center; text-align:center; font-weight:700; color:var(--c2); font-size:0.9em; flex-shrink:0;">공동체</div>
      <span class="flow-arrow">▶</span>
      <div style="width:22%; aspect-ratio:1; border-radius:50%; background:var(--c5l); border:2px solid var(--c5); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; font-weight:700; color:var(--c5); font-size:0.85em; flex-shrink:0;">
        <div>조직된 시민</div>
        <div style="font-size:0.80em; color:var(--muted); font-weight:500; margin-top:2px;">권리·권력</div>
      </div>
  </div>

      <div class="sub" style="margin-top:12px">조직의 두 가지 방식</div>
      <table class="comp-table">
        <tr><th>방식</th><th class="th-blue">의미</th></tr>
        <tr><td><b>의식의 조직화</b></td><td>깊게 생각하고 대화할 수 있는 시민 → 철학하기</td></tr>
        <tr><td><b>사람의 조직화</b></td><td>권력을 가지고 권리를 주장할 수 있도록 사람들이 모이는 것</td></tr>
      </table>
      <div class="hbox hbox-green" style="margin-top:10px">
        ⭐ <b>핵심 결론</b>: 빵이 권리로 보장될 때 장미가 가능하며, 인간다운 삶은 <b>조직된 시민</b>으로서 권리와 권력을 갖출 때 실현된다
      </div>
    `},

    /* ───────────── 핵심 요약 ───────────── */
    { icon: "✅", title: "2강 핵심 요약", html: `
      <span class="kichul">⭐ 연습문제</span>
      <ul class="star-list">
        <li>인간의 역사는 <b>인간과 비인간을 구분</b>해 온 역사 (노예 → 농노 → 노동력 없는 자)</li>
        <li><b>호모 사케르</b>: 정치 공동체에서 박탈·추방된 존재. 조에(생명만 있음) vs 비오스(정치 참여하는 인간)</li>
        <li>인간은 <b>관계 속에 존재</b>한다 (라캉) — 관계에 따라 이기적·이타적 모두 가능</li>
        <li><b>개인윤리의 장</b>: 자원 동원, 사례 관리 / <b>사회윤리의 장</b>: 구조 변화, 분배 정의</li>
        <li>인간은 <b>빵(생존) + 장미(실존)</b> 모두를 필요로 하는 존재 — 빵이 권리로 보장될 때 장미가 가능</li>
        <li>인간과 동물의 차이: 역사·자아 성찰·한계 행동·의미 재창조 능력</li>
        <li><b>이중의 실재</b>: 객관적 실재(강·나무·사자) + 가상의 실재(신·국가·법인)</li>
        <li>사르트르: <b>"존재가 본질에 앞선다"</b> — 기투(내던져진 존재) + 투기(방향을 가지고 자신을 던지는 존재)</li>
        <li>역사 = ①의미의 다발(Carr) ②승자의 해석(Parenti) ③비판으로 완성됨</li>
        <li>하이데거: <b>"언어는 존재의 집이다"</b> — 이야기(언어)가 인간의 존재를 정당화</li>
        <li>인간이 인간답게 살기 위해서는 <b>조직된 시민</b>(의식의 조직화 + 사람의 조직화)이어야 한다</li>
      </ul>
    `},
    
        { icon: "📝", title: "2강 핵심 키워드", html: `
    <table class="comp-table">
    <tr><th>키워드</th><th>내용 요약</th></tr>
    <tr><td><b>호모 사케르</b></td><td>신성한 생명 = 벌거벗은 생명 — 정치 공동체에서 추방된 존재 (아감벤)</td></tr>
    <tr><td><b>조에 / 비오스</b></td><td>단순 생명 / 정치적 인간</td></tr>
    <tr><td><b>빵과 장미</b></td><td>생존 조건(빵) / 권리·존엄·참여의 실존 조건(장미)</td></tr>
    <tr><td><b>피투 / 투기</b></td><td>내던져진 존재(수동) / 지향하며 내던지는 존재(능동)</td></tr>
    <tr><td><b>존재가 본질에 앞선다</b></td><td>사르트르 실존주의의 핵심 명제</td></tr>
    <tr><td><b>객관적 실재 / 가상의 실재</b></td><td>감각적 실재 / 이야기로 만들어진 실재(국가·신·법인)</td></tr>
    <tr><td><b>역사는 비판으로 완성된다</b></td><td>약자·피억압자·인권의 관점이 역사를 완성</td></tr>
    <tr><td><b>언어는 존재의 집이다</b></td><td>하이데거 — 인간은 이야기 속에 산다</td></tr>
    <tr><td><b>조직된 시민</b></td><td>의식의 조직화 + 사람의 조직화</td></tr>
    <tr><td><b>개인윤리 / 사회윤리</b></td><td>자원동원·사례관리 / 구조변화·사회관리</td></tr>
    </table>` },

        { icon: "🎯", title: "연습문제 핵심 정리", html: `
    <ul class="star-list">
    <li>호모 사케르가 <b>아닌</b> 것 → <b>자본가</b></li>
    <li>개인윤리의 장 → <b>자원동원, 사례관리</b></li>
    <li>사회윤리의 장 → <b>구조변화</b></li>
    <li>"인간은 한계행동이 없다" → <b>X (틀림)</b> — 인간에게는 한계행동이 있음</li>
    <li>감시 없이도 스스로 검열하게 만드는 장치 → <b>파놉티콘(panopticon)</b></li>
    <li>"애를 키우려면 가족·이웃의 지속적 도움이 필요하다" → 인간의 특징: <b>의존성</b></li>
    <li>진화에서 선호된 인간의 능력 → <b>강한 사회적 결속을 이룰 능력</b></li>
    <li>조에 = <b>단순 생명</b> / 비오스 = <b>정치 공동체에 참여하는 삶</b></li>
    </ul>` }
    ]
  },
  { num: "3강", name: "인간과 공동체",
  cards: [
{ icon: "🏛️", title: "1. 오래된 공동체 — 공동체의 어원 (코이노니아)", html: `

<div class="sub">핵심 질문</div>
    <div class="hbox hbox-blue">개인과 공동체(사회) 중 무엇이 우선인가?<br>
    → 법과 제도를 만들 때도 항상 쟁점이 되는 철학적 논쟁</div>
     <div class="sub" style="margin-top:12px">어원의 흐름</div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px">

      <div style="background:var(--c1l);border-left:4px solid var(--c1);border-radius:10px;padding:12px 14px">
        <div style="font-size:.78em;color:var(--c1);font-weight:700;margin-bottom:4px">① 동사 (어원)</div>
        <div style="font-weight:900;font-size:1em">코이노네인 <span style="font-weight:400;font-size:.85em;color:var(--muted)">(koinonein)</span></div>
        <div style="font-size:.88em;margin-top:4px;color:var(--text)">공동의 사물·관심사를 공유하거나, 공동의 일에 함께 참여한다</div>
      </div>

      <div style="text-align:center;font-size:1.3em;color:var(--c1)">▼ 파생</div>

      <div style="background:var(--c5l);border-left:4px solid var(--c5);border-radius:10px;padding:12px 14px">
        <div style="font-size:.78em;color:var(--c5);font-weight:700;margin-bottom:4px">② 명사 (공동체)</div>
        <div style="font-weight:900;font-size:1em">코이노니아 <span style="font-weight:400;font-size:.85em;color:var(--muted)">(koinonia)</span></div>
        <div style="font-size:.88em;margin-top:4px;color:var(--text)">하나의 목적을 향한 동기들이 모여 상호작용·집단적 활동이 이루어지는 터전</div>
      </div>

    </div>

    <div class="hbox hbox-yellow" style="margin-top:10px">
    ★ 공동체의 본질 = <b>함께 가지거나, 함께 무언가를 한다</b>
    </div>
    <div class="flow" style="margin-top:10px">
    <span class="flow-item">가족·마을<br><small>생존</small></span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">폴리스(Polis)<br>정치공동체(국가)</span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">최고의<br>좋음 추구</span>
    </div>
` },

{ icon: "🏛️", title: "아리스토텔레스의 공동체론", html: `
    <div class="hbox hbox-blue">
    "모든 폴리스는 어떤 종류의 공동체(koinonia)이고, 모든 공동체는 어떤 <b>좋음</b>을 위해 구성된다."<br>
    <small style="color:var(--muted)">— 아리스토텔레스 (BC 384-322)</small>
    </div>
    <div class="sub" style="margin-top:12px">폴리스(Polis)란?</div>
    <ul class="pts">
    <li>독립적인 정치 체제와 경제적 자급자족이 가능한 <b>도시 규모의 국가</b></li>
    <li>예: <b>아테네</b>(민주정), <b>스파르타</b>(왕정), 테베, 코린트 등</li>
    <li>'국가'로 번역 않고 현재는 <b>폴리스</b>로 음역하는 것이 추세</li>
    </ul>
    <div class="sub" style="margin-top:12px">공동체의 위계</div>
    <table class="comp-table">
    <tr><th>공동체 단위</th><th>추구하는 목적과 좋음</th></tr>
    <tr><td>개인</td><td>생존·행복 추구</td></tr>
    <tr><td>가족</td><td>생존 + 후손</td></tr>
    <tr><td>마을</td><td>경제적·문화적 윤택함</td></tr>
    <tr><td>부족·더 큰 공동체</td><td>더 다양하고 풍성한 문화·영광</td></tr>
    <tr><td><b>폴리스(국가)</b></td><td><b>최고의 좋음 → 공동선(common good)</b></td></tr>
    </table>
    <div class="hbox hbox-yellow" style="margin-top:10px">
    ★ 폴리스는 다른 모든 공동체를 <b>포괄하는 최상위 공동체</b>
    </div>
` },

{ icon: "🧑‍🤝‍🧑", title: "인간은 정치적 존재다 (Zoon Politikon)", html: `
    <div class="hbox hbox-blue">
    "공동의 일을 함께 나눌 수 없는 사람이나, 자족 때문에 나눌(koinonein) 필요가 없는 사람은 폴리스의 부분이 아니다.
    그러므로 그 사람은 <b>짐승이거나 신이다.</b>"
    </div>
    <div class="badge-row" style="margin-top:12px">
    <span class="badge badge-blue">Zoon Politikon : 폴리스적 동물 = 정치적 동물</span>
     </div>
    <div class="badge-row">
    <span class="badge badge-purple">Homo Politicus : 정치적 인간</span>
    </div>
    <div class="hbox hbox-green" style="margin-top:10px">
    <b>인간은 의존적 존재</b>: 혼자 자족할 수 없으므로 타인과 협력·공유해야 함<br>
    독립과 자립을 위해서도 먼저 의존적 자원이 필요함
    </div>
` },

{ icon: "⚙️", title: "2. 근대사회의 등장", html: `
    <div class="sub">중세 → 근대의 전환</div>
    <table class="comp-table">
    <tr><th>전환</th><th class="th-blue">이전 (중세)</th><th class="th-green">이후 (근대)</th></tr>
    <tr><td><b>사유 주체</b></td><td>신(神)</td><td>인간</td></tr>
    <tr><td><b>권력 주체</b></td><td>황제·교황</td><td>시민</td></tr>
    <tr><td><b>소유 주체</b></td><td>하나님(신)</td><td>인간(개인)</td></tr>
    </table>
    <div class="sub" style="color:var(--c1);margin:14px 0 6px;">① 사유 주체 전환 (신 → 인간)</div>
    <ul class="pts">
    <li>중세: 신이 존재하기 때문에 내가 존재한다</li>
    <li>데카르트: <b>"코기토 에르고 숨(Cogito ergo sum)"</b> — 나는 생각한다, 고로 나는 존재한다</li>
    <li>내가 먼저 존재 → <b>주체의 역전</b></li>
    </ul>
    <div class="sub" style="color:var(--c1);margin:14px 0 6px;">② 권력 주체 전환 (황제·교황 → 시민)</div>
    <ul class="pts green">
    <li>프랑스 대혁명: <br/><span class="flow-item">1·2,3 신분제 붕괴</span> ▶ <span class="flow-item">3신분(상공업자) 성장</span> ▶ <span class="flow-item">혁명</span><br/></li>
    <li><b>인간과 시민의 권리에 관한 선언</b> → 권력이 시민에게</li>
    </ul>
    <div class="sub" style="color:var(--c1);margin:14px 0 6px;">③ 소유 주체 전환 (하나님 → 인간)</div>
    <ul class="pts purple">
    <li>중세: 모든 땅의 주인은 신 → 점유권만 부여</li>
    <li>로크(Locke): 내 신체는 나의 것 → 노동 결과물 = <b>배타적 재산(소유권)</b></li>
    <li>아담 스미스가 계승 → 근대 경제학의 출발</li>
    </ul>
` },

{ icon: "⚛️", title: "사회라는 개념의 등장", html: `
    <div class="hbox hbox-yellow">
    <b>원자론적 개인</b>: 스스로 생각하고, 절대적 주권자이며, 배타적 소유권을 가진 존재<br>
    <small>비유: 당구공처럼 독립되어 굴러다니는 개인들의 집합 = 사회</small>
    </div>
    <div class="hbox hbox-blue">
    <b>근대적 사고 방식 :</b> 사회는 독립적인 의미와 가치를 지니고 있는것이 아닌 원자론적인 개인들의 총합에 불가하다.
    </div>

    <div class="sub" style="margin-top:12px">공동체 vs 사회 <small style="font-weight:400">(페르디난트 퇴니스, 『공동사회와 이익사회』)</small></div>
    <table class="comp-table">
    <tr><th>구분</th><th class="th-blue">공동체</th><th class="th-green">사회</th></tr>
    <tr><td>시대</td><td>전통</td><td>근대</td></tr>
    <tr><td>성격</td><td>본질적</td><td>도구적</td></tr>
    <tr><td>형성 방식</td><td>자발적·자연적</td><td>인위적·역사적</td></tr>
    <tr><td>예시</td><td>가족, 친족, 부족, 마을</td><td>기업, 도시, 조합, 국가</td></tr>
    <tr><td>핵심 가치</td><td>애정, 취향, 관습, 신념, 종교</td><td>이익, 계약</td></tr>
    <tr><td>규율 방식</td><td>관습·도덕</td><td>법적 강제력</td></tr>
    </table>
` },

{ icon: "🤝", title: "연대 사회로의 전환", html: `
    <div class="flow">
    <span class="flow-item">산업화·<br>자본주의</span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">무한경쟁·<br>세계대전</span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">사회적 합의</span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item"><b>복지 국가</b></span>
    </div>
    <div class="sub" style="margin-top:12px">복지 국가 형성 인물</div>
    <table class="comp-table">
    <tr><th>인물</th><th>역할</th></tr>
    <tr><td><b>베버리지</b></td><td>5대 사회악 제시(결핍, 무지, 질병, 불결, 나태)</td></tr>
    <tr><td><b>키어 하디</b></td><td>영국 노동당 당수, 노동조합의 힘</td></tr>
    <tr><td><b>케인즈</b></td><td>케인즈주의 경제 원리 제공</td></tr>
    </table>
    <div class="sub" style="margin-top:12px">베버리지의 5대 사회악</div>
    <table class="comp-table">
    <tr><th>사회악</th><th>의미</th><th>대응</th></tr>
    <tr><td><b>Want</b></td><td>구조적 빈곤</td><td>소득 보장</td></tr>
    <tr><td><b>Ignorance</b></td><td>교육 기회 부재</td><td>교육</td></tr>
    <tr><td><b>Disease</b></td><td>의료 접근 불가</td><td>의료·복지</td></tr>
    <tr><td><b>Squalor</b></td><td>열악한 주거 환경</td><td>주거</td></tr>
    <tr><td><b>Idleness</b></td><td>의미 있는 활동 불가</td><td>고용</td></tr>
    </table>
    <div class="hbox hbox-red" style="margin-top:10px">
    ★ 5대 사회악 = 개인의 책임이 아닌 <b>사회의 구조적·환경적 원인</b> → 사회·국가의 책임
    </div>
    <div class="divider"></div>
    <div class="hbox hbox-blue">
    <b>끈끈한(Sticky) 사회</b>: 정치적·경제적 권력을 두고 이루어지는 이해관계의 갈등을 무마할 수 있을 정도의 충분한 '점성'을 가지고 있는 사회(sticky society) <br>
    <b style="color:var(--c1)">독립된 개인들의 무한 경쟁</span> ⇒ 사회적 시민권에 바탕을 둔 연대로서의 사회 등장</b>
    </div>
` },

{ icon: "🏭", title: "TINA! — 마거릿 대처와 사회의 소멸", html: `
    <div class="hbox hbox-red">
    "사회 같은 것은 없습니다. 오직 개개인의 남녀와 가족이 있을 뿐입니다."<br>
    <b>TINA = There Is No Alternative!</b><br>
    <small style="color:var(--muted)">— 마거릿 대처 (영국 수상, 1979-1990)</small>
    </div>
    <div class="sub" style="margin-top:12px">대처주의(Thatcherism)의 정책</div>
    <ul class="pts red">
    <li><b>경제 정책:</b> 국영기업 민영화, 복지 예산 및 공공 지출 대폭 축소 (작은 정부)</li>
    <li><b>문화교육 개혁:</b> <b>'영혼의 개조'</b>를 통해 질서·품위·용기·자립이라는 빅토리아 시대 가치로 복귀</li>
    <li><b>철학적 기조:</b> "사회 같은 것은 없다. 개별 남녀와 가족이 있을 뿐!" (철저한 개인주의와 시장 원리)</li>
    </ul>
    <div class="sub" style="margin-top:10px">공동체의 위기 (신자유주의 확산, 1980년대~)</div>
    <div class="badge-row">
    <span class="badge badge-red">불평등 심화</span>
    <span class="badge badge-red">경쟁 과열</span>
    <span class="badge badge-red">이기주의 팽배</span>
    <span class="badge badge-red">환경 파괴</span>
    </div>
    <div class="hbox hbox-yellow" style="margin-top:8px">
    → <b>공공선(公共善)과 덕(德)의 상실</b> → 민주주의 토대 훼손
    </div>
` },

{ icon: "📚", title: "공동체주의의 반격 — 맥킨타이어 (Narrative-self)", html: `
    <div class="hbox hbox-purple">
    <b>Narrative-self (서사적 자아)</b><br>
    인간은 이야기(서사·설화·신화) 속에서 규정되고 성장하는 존재<br>
    <b>나는 어떤 큰 이야기의 한 부분</b>일 뿐이다
    </div>
    <div class="sub" style="margin-top:12px">맥킨타이어의 핵심 <small style="font-weight:400">(『덕 이후, After Virtue』)</small></div>
    <ul class="pts purple">
    <li>"나는 누군가의 아들·딸이고, 이 도시의 시민이며, 이 씨족·민족에 속한다"</li>
    <li>이러한 역할의 담지자로서 <b>부채·유산·기대·책무</b>를 물려받는다</li>
    <li>그것들이 나의 삶의 주어진 사실과 <b>도덕적 출발점</b>을 구성한다</li>
    </ul>
    <div class="divider"></div>
    <div class="sub">자유주의 vs 공동체주의</div>
    <table class="comp-table">
    <tr><th>구분</th><th class="th-blue">자유주의</th><th class="th-green">공동체주의</th></tr>
    <tr><td>출발점</td><td><b>원자론적 개인</b>이 먼저 존재</td><td><b>공동체</b>가 먼저 존재</td></tr>
    <tr><td>사회계약</td><td>개인 이익 추구</td><td>공동체 미덕(Virtue) 유지 발전</td></tr>
    <tr><td>개인 정체성</td><td>공동체와 무관하게 형성</td><td>사회적 맥락 속에서 형성</td></tr>
    <tr><td>대표 학자</td><td>로크, 아담 스미스</td><td>맥킨타이어, 샌델, 왈저</td></tr>
    </table>
` },

{ icon: "⚖️", title: "샌델의 정의론 & 공동체주의의 위험성", html: `
    <div class="hbox hbox-green">
    <b>마이클 샌델(Michael Sandel, 1953-)</b><br>
    "정의란 공동체 속에서 좋은 삶에 대해 함께 고민하고,<br>
    공동체의 미덕을 키우며 <b>공동선을 추구하는 것</b>이다."<br>
    <small style="color:var(--muted)">저서: 『정의란 무엇인가(Justice)』</small>
    </div>
    <ul class="pts green" style="margin-top:10px">
    <li>연결 프로그램: <b>클레멘트 코스(Clement Course)</b></li>
    <li>얼 쇼리스(Earl Shorris)가 설계한 빈곤·소외층을 위한 인문학 교육 프로그램</li>
    </ul>
    <div class="divider"></div>
    <div class="sub">위험한 힘</div>
    <div class="hbox hbox-red">
    공동체적 가치(미덕·시민적 태도)는 결국 <b>주류·중산층(부르주아)의 관점</b>일 수 있음<br>
    → 빈곤층·소외층에게는 <b>적응과 순응의 강요</b>로 작용할 위험성
    </div>
` },

{ icon: "🔁", title: "인간의 삶과 공동체", html: `
    <div class="hbox hbox-blue">
    현실의 삶에서 공동체와 사회는 명확히 구분되지 않음<br>
    우리는 두 가지가 <b>중첩된 어딘가</b>에 살고 있음
    </div>
    <table class="comp-table" style="margin-top:10px">
    <tr><th>공동체가 제공하는 것</th><th>사회가 제공하는 것</th></tr>
    <tr><td>자긍심·존중·인정</td><td>경쟁·협력</td></tr>
    <tr><td>애착·정체성</td><td>법·제도</td></tr>
    <tr><td>충성심</td><td>권리·의무</td></tr>
    </table>
    <div class="hbox hbox-yellow" style="margin-top:10px">
    <b>관계의 응축(공동체) ↔ 나 ↔ 제도의 응축(사회)</b> 사이에 존재
    </div>
      ` },
{ icon: "🏘️", title: "인간의 삶 속에서 공동체", html: `
    <ul class="pts" style="margin-top:4px">
    <li><b>지리적 영역을 기본으로, 사회·경제·문화의 영역을 공유하는 집단</b><br>
    <small style="color:var(--muted)">물리적 공간 기반 (온라인 등 비물질적 공간도 포함)</small></li>
    <li><b>사회적 행위와 관계를 담아내는 그릇</b><br>
    <small style="color:var(--muted)">다양한 관계들이 얽혀 담겨 있음 → 관계의 응축 = 공동체</small></li>
    </ul>
    ` },
{ icon: "🎯", title: "★ 3강 핵심 키워드 총정리", html: `
    <ul class="star-list">
    <li>공동체 어원: <b>코이노니아(koinonia)</b> = 함께 공유·참여</li>
    <li>아리스토텔레스: 인간은 <b>정치적 존재(Zoon Politikon)</b></li>
    <li>근대 3대 전환: 사유·권력·소유의 주체 <b>신→인간</b></li>
    <li>퇴니스: 공동체(전통·본질) vs 사회(근대·도구)</li>
    <li>복지 국가: <b>끈끈한(sticky) 사회</b> = 연대·시민권</li>
    <li>대처 TINA: <b>"사회 같은 것은 없다"</b> → 신자유주의</li>
    <li>맥킨타이어: <b>서사적 자아(Narrative-self)</b></li>
    <li>샌델: 정의 = <b>공동선 추구</b></li>
    <li>공동체주의 위험: <b>부르주아적 이상주의</b>로 전락 가능</li>
    </ul>
  ` },
  ]
},
{ num: "4강", name: "인간과 정치", icon: "🏛️",
  cards: [

    // ── 섹션 구분 ──
    { icon: "📂", title: "1. 사회복지와 정치", html: `
      <div class="badge-row">
        <span class="badge badge-blue">사회복지 정책</span>
        <span class="badge badge-purple">개인윤리</span>
        <span class="badge badge-green">사회윤리</span>
        <span class="badge badge-red">정치의 삼각형</span>
      </div>` },

      { icon: "📌", title: "사회복지 정책이란?", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-yellow">
        <b>정의</b>: 사회복지적 행위방침을 정하는 것과 관련된 <b>결정과 선택</b>
      </div>
      <div class="sub">예시</div>
      <div class="badge-row">
        <span class="badge badge-blue">선별주의 vs 보편주의</span>
        <span class="badge badge-green">아동복지 vs 노인복지</span>
        <span class="badge badge-purple">서비스 종류·대상·전달방식</span>
      </div>
      <div class="sub">구성 요소</div>
      <table class="comp-table">
        <tr><th>요소</th><th class="th-blue">내용</th></tr>
        <tr><td><b>재정</b></td><td>사회복지에 필요한 예산</td></tr>
        <tr><td><b>급여(Provision)</b></td><td>현금 / 현물 / 이용권(바우처)</td></tr>
        <tr><td><b>대상</b></td><td>서비스 수혜자</td></tr>
        <tr><td><b>전달체계</b></td><td>전문가가 대상에게 급여를 전달하는 체계</td></tr>
      </table>` },

    { icon: "👤", title: "사회복지 정책의 개인윤리 (전달체계 내부의 윤리)", html: `
      <div class="hbox hbox-blue">
        전문가(사회복지사) <b>개인</b>의 윤리적 자질·선택의 문제
      </div>
      <ul class="pts purple">
        <li>어떻게 하면 <b>잘 전달</b>할 수 있을까? (효율성)</li>
        <li>어떻게 하면 <b>국가·지역 자원</b>을 잘 동원할 수 있을까? (자원봉사 모집·운영)</li>
        <li>어떻게 하면 <b>대상의 욕구와 필요</b>를 잘 파악하고 만족시킬 수 있을까?
          <ul class="pts">
            <li>생물학적 욕구뿐 아니라 <b>도덕적·종교적 욕구</b>까지 포함</li>
          </ul>
        </li>
        <li>어떻게 하면 <b>성공적인 사례관리</b>가 이루어질까?</li>
        <li>대상의 <b>권리(고유성·자율성·행복)</b>를 침해하지 않으면서 나의 윤리적 신념을 지키며 수행할 수 있을까?</li>
      </ul>
      <div class="hbox hbox-red">⚠️ 윤리적 딜레마 상황 해결이 핵심 과제</div>` },

    { icon: "⚡", title: "사회복지 정책은 정치의 결과물", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-purple">
        <b>"사회복지는 정치다"</b><br>
        사회복지 정책은 특정 <b>이념(생각)</b>에 바탕하며,<br>
        그 이념은 <b>권력(세력)관계</b>에 의해 결정되기 때문
      </div>
      <table class="comp-table">
        <tr><th>이념(관점)</th><th class="th-blue">복지 정책 방향</th></tr>
        <tr><td>가난은 <b>개인의 책임</b></td><td>예산 축소, 선별적 대상, 대가성 급여<br><span style="color:var(--muted);font-size:0.9em">(예: 근로연계복지)</span></td></tr>
        <tr><td>가난은 <b>사회·구조의 책임</b></td><td>예산 확대, 보편적 대상, 현금·현물 급여</td></tr>
      </table>
      <ul class="pts green">
        <li>한국 사회복지에 선별주의·보편주의가 혼재하는 이유 → <b>다양한 권력관계의 총합</b>이 반영된 결과</li>
      </ul>` },

    { icon: "🔺", title: "정치의 삼각형", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="sub">정치의 삼각형</div>
      <div class="flow">
      <span class="flow-item" style="background:var(--c5l);color:var(--c5)">이념(철학)</span>
      <span class="flow-arrow">⟷</span>
      <span class="flow-item">정책</span>
      <span class="flow-arrow">⟷</span>
      <span class="flow-item" style="background:var(--c2l);color:var(--c2)">세력</span>
      </div>
      <ul class="pts purple" style="margin-top:10px">
      <li><b>이념</b>: 인간과 세계의 '좋음'과 '옳음' → 철저히 윤리적 판단의 영역</li>
      <li><b>세력</b>: 이념을 현실 정책으로 뒷받침하는 힘 (정당·기업·노조 등)</li>
      <li><b>정책</b>: 이념이 세력을 통해 현실에 실현된 결과물</li>
      <li><b>praxis</b>: 이념·세력·정책 사이를 잇는 <b>실천</b></li>
      </ul>` },

    { icon: "🌐", title: "사회복지 정책의 사회윤리 (시민정치의 윤리)", html: `
      <div class="hbox hbox-green">
        개인 윤리와 달리, <b>구조와 맥락을 바꾸는 데</b> 집중하는 윤리
      </div>
      <ul class="pts green">
        <li>어떻게 하면 <b>제도(법과 정책)</b>를 바꿀 수 있을까?</li>
        <li>어떻게 하면 <b>구조</b>를 바꿀 수 있을까?</li>
        <li>어떻게 하면 <b>관계</b>를 바꿀 수 있을까? (복지사 ↔ 클라이언트)
          <ul class="pts">
            <li>일방적·수직적 관계 → <b>동등한 시민 관계</b>로</li>
          </ul>
        </li>
        <li>이것들을 수행하기 위한 <b>실천 전략</b>은 무엇일까?</li>
      </ul>
      <div class="hbox hbox-yellow">
        사회윤리 = <b>구조의 윤리 + 맥락의 윤리</b> = <b>시민정치의 윤리</b>
      </div>` },

    // ── 섹션 구분 ──
    { icon: "📂", title: "2. 정치와 복지 배분", html: `
      <div class="badge-row">
        <span class="badge badge-blue">정치의 기본 의미</span>
        <span class="badge badge-red">데이비드 이스턴</span>
        <span class="badge badge-purple">헤이우드의 세 가지 의미</span>
        <span class="badge badge-green">복지의 권위적 배분</span>
      </div>` },

    { icon: "🏝️", title: "정치의 기본 의미", html: `
      <div class="hbox hbox-blue">
        로빈슨 크루소가 표류한 섬 — <b>혼자일 때는 정치 없음</b><br>
        두 명이 되는 순간 <b>정치 시작</b>
      </div>
      <ul class="pts">
        <li><b>정치</b> = 사람들 사이에서 일어나는 상호작용 = <b>사회적 활동</b></li>
        <li>달리 말하면: <b>권력(세력)관계</b>, <b>힘의 관계</b></li>
      </ul>
      <div class="sub">정치의 과정</div>
      <div class="flow" style="flex-wrap:wrap">
        <span class="flow-item" style="background:var(--c4l);color:var(--c4)">결핍·필요·이익·신념의 차이</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">이견 발생</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">갈등 발생</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item" style="background:var(--c1l);color:var(--c1)">집단적 결정 (정치의 과정)</span>
      </div>` },

    { icon: "🏛️", title: "데이비드 이스턴의 정치 정의", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-purple">
        <b>"정치는 가치의 권위적 배분이다"</b><br>
        <span style="color:var(--muted);font-size:0.9em">— David Easton, <em>The Political System</em>, 1953</span>
      </div>
      <ul class="pts purple">
        <li><b>가치</b>: 물질적 가치 + 사회적 가치(인정·존중·사회적 위치 등) 모두 포함</li>
      </ul>
      <div class="sub">핵심 구분 <span class="kichul">⭐ 연습문제</span></div>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">권위적 (authoritative)</th><th class="th-red">권위주의적 (authoritarian)</th></tr>
        <tr><td><b>의미</b></td><td>모든 사람이 따라야 한다고 <b>인식</b>하는 배분</td><td>직위·힘을 이용한 <b>일방적 강제</b></td></tr>
        <tr><td><b>예시</b></td><td>합당하다고 받아들이는 배분</td><td>직위 남용·강압적 문화</td></tr>
      </table>
      <div class="hbox hbox-yellow">이스턴이 말하는 정치 배분 = <b>권위적 배분</b> (합당성을 인식하는 배분)</div>` },

    { icon: "📊", title: "정치의 세 가지 의미 (앤드류 헤이우드)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>수준</th><th class="th-blue">정치의 의미</th></tr>
        <tr><td><b>좁은 의미</b></td><td>국가(정부) 정책 = 공동체를 위한 행동 계획을 수립하는 <b>공식적이고 권위 있는 결정</b></td></tr>
        <tr><td><b>중간 의미</b></td><td>정당·기업·지식인·전문가·노조·사회단체 등 다양한 세력의 <b>경합</b>을 통해 정책 결정</td></tr>
        <tr><td><b>넓은 의미</b></td><td>인간 존재의 모든 부분에 퍼져 있는 <b>일상적 활동</b> 전부</td></tr>
      </table>` },

    { icon: "💰", title: "복지의 권위적 배분", html: `
      <div class="flow">
        <span class="flow-item" style="background:var(--c5l);color:var(--c5)">가치의 권위적 배분</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">국가(정부) 정책</span>
      </div>
      <div class="flow" style="margin-top:8px">
        <span class="flow-item" style="background:var(--c2l);color:var(--c2)">복지의 권위적 배분</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item"><b>세금정책 + 복지정책</b></span>
      </div>
      <div class="hbox hbox-yellow" style="margin-top:12px">
        결론: 정치의 기본 의미·과정 = <b>사회복지의 기본 의미·과정</b>
      </div>` },

    // ── 섹션 구분 ──
    { icon: "📂", title: "3. 의미를 묻는 삶", html: `
      <div class="badge-row">
        <span class="badge badge-blue">실행 vs 실천</span>
        <span class="badge badge-purple">한나 아렌트</span>
        <span class="badge badge-green">활동적 삶(Vita Activa)</span>
        <span class="badge badge-red">행위(Action)</span>
      </div>` },

    { icon: "⚖️", title: "실행(Practice) vs 실천(Praxis)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">실행 (Practice)</th><th class="th-green">실천 (Praxis)</th></tr>
        <tr><td><b>의미</b></td><td>서비스 대상자의 사회적 안녕을 위해 <b>필요한 서비스를 제공하는 행위</b> (Input→Output 기계적 전달)</td><td>사회 환경과 구조, 관계를 바꾸기 위해 행하는 <b>모든 의식적 활동</b></td></tr>
        <tr><td><b>윤리 영역</b></td><td>개인 윤리 (전달체계 내)</td><td>사회 윤리 (정치적 행위)</td></tr>
      </table>` },

    { icon: "🧠", title: "한나 아렌트의 활동적 삶(Vita Activa)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-purple">
        한나 아렌트 (Hannah Arendt, 1906~1975)<br>
        인간의 삶을 구성하는 <b>세 가지 활동</b>
      </div>
      <table class="comp-table">
        <tr><th>활동</th><th class="th-blue">영어</th><th class="th-green">의미</th><th class="th-red">예시</th></tr>
        <tr><td><b>노동</b></td><td>Labor</td><td>생명 자체를 유지하기 위한 활동</td><td>수렵·채집, 임금노동</td></tr>
        <tr><td><b>작업</b></td><td>Work</td><td>도구·예술·제도를 만드는 창의적 활동</td><td>예술 창작, 제도 설계</td></tr>
        <tr><td><b>행위</b></td><td>Action</td><td>공유하는 세계를 짓는 활동</td><td>공적 참여, 시민적 행동</td></tr>
      </table>
      <div class="sub">눈 쓰는 행위로 이해하기</div>
      <div class="flow" style="flex-wrap:wrap">
        <span class="flow-item" style="background:var(--c4l);color:var(--c4)">돈 받고 쓴다 → 노동</span>
        <span class="flow-item" style="background:var(--c2l);color:var(--c2)">아름답고 보람 있게 → 작업</span>
        <span class="flow-item" style="background:var(--c5l);color:var(--c5)">이웃과의 관계 속 의미 → 행위</span>
      </div>
      <div class="hbox hbox-yellow">아렌트: 세 가지 중 <b>행위(Action)</b>야말로 인간다운 삶의 가장 본연의 활동</div>` },

    { icon: "🎯", title: "행위(Action)의 철학적 의미", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">
        복잡하게 얽히고설켜 있는 인간관계망 안에<br>
        <b>책임 있게 자신을 내던지는</b> 인간의 행위
      </div>
      <ul class="star-list">
        <li>= <b>Praxis (실천)</b></li>
        <li>= 실존주의의 <b>투기(project)</b> — 자신을 세계에 던지는 것</li>
        <li>= <b>사적 영역에서 공적 영역으로</b> 나아가는 것</li>
        <li>= <b>Homo Politicus</b> (인간은 기본적으로 정치적 존재)</li>
      </ul>
      <div class="sub">사적 → 공적의 의미</div>
      <table class="comp-table">
        <tr><th class="th-blue">사적</th><th class="th-green">공적</th></tr>
        <tr><td>내 방</td><td>광장</td></tr>
        <tr><td>개인 - 개인의 관계</td><td>학생(시민) - 교사(공인)의 관계</td></tr>
      </table>
      <ul class="pts green">
        <li>공적인 일에 관심을 갖고, 동료 시민들과 <b>공유·의논·토론·대화</b>하는 것</li>
      </ul>` },

    // ── 섹션 구분 ──
    { icon: "📂", title: "4. 인간다운 삶의 철학", html: `
      <div class="badge-row">
        <span class="badge badge-purple">탁월성</span>
        <span class="badge badge-green">공동체</span>
        <span class="badge badge-blue">사회복지관 역할 전환</span>
        <span class="badge badge-red">실천의 삼각형</span>
      </div>` },

    { icon: "🌟", title: "인간 → 공동체 → 실천의 연결", html: `
    <div class="flow" style="flex-direction:column;align-items:flex-center;gap:4px">
    <span class="flow-item" style="background:var(--c1l);color:var(--c1)">가능태 — 인간은 무한한 가능성을 지닌 존재</span>
    <span class="flow-arrow" style="align-self:center">▼</span>
    <span class="flow-item" style="background:var(--c2l);color:var(--c2)">사회적 우정</span>
    <span class="flow-arrow" style="align-self:center">▼</span>
    <span class="flow-item" style="background:var(--c4l);color:var(--c4)">공동체</span>
    <span class="flow-arrow" style="align-self:center">▼</span>
    <span class="flow-item" style="background:var(--c5l);color:var(--c5)">탁월성 — '인간다움'을 능숙하게 드러내는 것</span>
    <span class="flow-arrow" style="align-self:center">▼</span>
    <span class="flow-item" style="background:var(--c3l);color:var(--c3)">행복 (목적)</span>
    </div>
      <ul class="pts yellow">
        <li>인간은 <b>가능성(가능태)</b>을 가진 존재</li>
        <li>인간이 추구하는 목적 = <b>행복</b></li>
        <li>행복의 조건 = <b>인간다움(탁월성)을 능숙하게 드러낼 수 있는 기회</b></li>
      </ul>` },

    { icon: "💎", title: "탁월성과 공동체", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-yellow">
        <b>탁월성</b>: '인간다움'을 능숙하게 드러내는 것
      </div>
      <ul class="pts purple">
        <li>탁월성을 발휘하려면 → <b>공동체가 반드시 필요</b>
          <ul class="pts">
            <li>아무리 능력이 있어도 보여줄 동료가 없으면 행복 불가능</li>
          </ul>
        </li>
        <li><b>어떤 공동체냐</b>에 따라 가능성 발휘 여부가 달라짐
          <ul class="pts">
            <li>음악 재능이 있는 아이 → <span style="color:var(--c2)">공적 교육시스템 있는 공동체</span> vs <span style="color:var(--c3)">없는 공동체</span></li>
          </ul>
        </li>
        <li>좋은 공동체를 만들기 위해 필요한 것 = <b>사회적 우정</b></li>
      </ul>` },

    { icon: "🏢", title: "공동체와 실천 — 사회복지관의 역할 전환", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>관점</th><th class="th-blue">기존 (Care Center)</th><th class="th-green">철학적 (Community Center)</th></tr>
        <tr><td><b>사회복지관</b></td><td>돌봄 센터</td><td>공동체 센터</td></tr>
        <tr><td><b>대상</b></td><td>취약계층</td><td>시민</td></tr>
        <tr><td><b>사회복지사 역할</b></td><td>Carer (돌봄이)</td><td>Mediator (중계자)</td></tr>
        <tr><td><b>행위</b></td><td>돌봄</td><td>자각과 실천</td></tr>
      </table>
      <div class="sub">Mediator(중계자)의 두 가지 역할</div>
      <ul class="star-list">
        <li>시민들 사이의 <b>동등하고 평등한 관계</b>를 중계 → 구조·맥락에 대한 이야기, 삶의 의미 공유</li>
        <li>시민들이 <b>권리와 권력을 가진 존재</b>임을 자각할 수 있도록 중계</li>
      </ul>
      <div class="flow">
        <span class="flow-item">시민들의 <b>시민력</b> 형성</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item" style="background:var(--c2l);color:var(--c2)">사회적 위험으로부터 보호하는 <b>공동체</b> 형성</span>
      </div>
      <div class="hbox hbox-blue">Community Center에서 이루어지는 <b>시민문해교육</b>이 핵심 실천</div>` },

    { icon: "🔺", title: "실천의 삼각형", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div style="text-align:center;margin:12px 0">
        <span class="badge badge-purple" style="font-size:1em;padding:6px 14px">철학</span><br>
        <span style="color:var(--muted)">↙ 상상1 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 상상2 ↘</span><br>
        <div class="flow" style="justify-content:center;margin-top:8px">
          <span class="flow-item" style="background:var(--c1l);color:var(--c1)">정책</span>
          <span class="flow-arrow">← praxis →</span>
          <span class="flow-item" style="background:var(--c2l);color:var(--c2)">세력</span>
        </div>
      </div>
      <div class="sub">두 가지 상상 = 두 가지 실천</div>
      <table class="comp-table">
        <tr><th>상상</th><th class="th-blue">내용</th></tr>
        <tr><td><b>상상 1</b><br><span style="color:var(--muted);font-size:0.88em">정책의 설계도면</span></td><td>지금 일상과 다른, 더 나은 <b>정책을 상상</b>하기<br><span style="color:var(--muted);font-size:0.9em">(예: 아동보육정책, 노인복지 개선안)</span></td></tr>
        <tr><td><b>상상 2</b><br><span style="color:var(--muted);font-size:0.88em">세력의 설계도면</span></td><td>좋은 정책을 현실화할 <b>세력을 만드는 방법</b>을 상상하기<br><span style="color:var(--muted);font-size:0.9em">(조직화된 사람들 = 세력)</span></td></tr>
      </table>
      <div class="hbox hbox-green">
        <b>Praxis(실천)</b> = 세력의 힘을 바탕으로 이상적인 정책을 현실로 실현시키는 과정
      </div>` },

    // ── 핵심 정리 ──
    { icon: "📝", title: "핵심 개념 총정리", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>개념</th><th class="th-blue">내용</th></tr>
        <tr><td><b>사회복지 정책</b></td><td>사회복지적 행위방침을 정하는 결정과 선택</td></tr>
        <tr><td><b>개인윤리</b></td><td>전달체계 내에서의 효율성, 욕구파악, 권리 존중</td></tr>
        <tr><td><b>사회윤리</b></td><td>제도·구조·관계 변화, 시민정치의 윤리</td></tr>
        <tr><td><b>데이비드 이스턴</b></td><td>"정치는 가치의 권위적 배분이다"</td></tr>
        <tr><td><b>권위적 vs 권위주의적</b></td><td>authoritative vs authoritarian</td></tr>
        <tr><td><b>실행(Practice)</b></td><td>서비스 제공 행위 (기계적 전달)</td></tr>
        <tr><td><b>실천(Praxis)</b></td><td>환경·구조·관계를 바꾸는 의식적 활동</td></tr>
        <tr><td><b>한나 아렌트</b></td><td>활동적 삶: 노동(Labor)·작업(Work)·행위(Action)</td></tr>
        <tr><td><b>Homo Politicus</b></td><td>인간은 기본적으로 정치적 존재</td></tr>
        <tr><td><b>탁월성</b></td><td>'인간다움'을 능숙하게 드러내는 것</td></tr>
        <tr><td><b>시민력</b></td><td>권리와 권력을 가진 시민으로서의 역량</td></tr>
      </table>` },

  ]
},
  { num: "5강", name: "개인윤리와 사회윤리",
  cards: [

    { icon: "📂", title: "1. 개인윤리가 머무는 곳", html: `
    <div class="hbox hbox-blue">
    개인윤리는 <b>어디서 발생하는가?</b> — 전문가와 대상 개인 사이의 관계(전달체계) 속에 머문다.
    </div>` },

    { icon: "📌", title: "개인윤리 vs 사회윤리 — 발생 장소의 차이", html: `
    <table class="comp-table">
    <tr><th>구분</th><th class="th-blue">개인윤리</th><th class="th-green">사회윤리</th></tr>
    <tr><td>발생 장소</td><td>개인과 개인(대상) 사이의 관계</td><td>구조(제도·법·전체 관계의 응축) 속</td></tr>
    <tr><td>단위</td><td>개인 ~ 가족</td><td>사회 전체 구조</td></tr>
    </table>
    <ul class="pts" style="margin-top:8px">
    <li><b>개인윤리</b>: 서비스 제공자(전문가)와 수혜자(대상) 개인 간 관계에서 발생</li>
    <li><b>사회윤리</b>: 관계망이 응축된 제도·법·구조 속에서 발생</li>
    </ul>` },

    { icon: "🏛️", title: "사례관리의 시작 — 자선조직협회(COS)", html: `
    <div class="hbox hbox-blue">
    <b>Charity Organization Society</b> — 줄여서 <b>COS</b>
    </div>
    <ul class="pts" style="margin-top:8px">
    <li><b>시기</b>: 1800년대 중반 영국 런던에서 시작 → 이후 미국으로 확산</li>
    <li><b>배경</b>: 산업화 + 자본주의 자유방임 경쟁 → 도시 빈민 급증</li>
    <li><b>목표</b>: 빈민의 교정을 통한 <b>자립 자족</b>
      <ul class="pts" style="margin-top:4px;margin-left:8px">
      <li>빈민을 다시 시장에 적응하고 근면 성실하게 노동할 수 있는 존재로 만들기</li>
      </ul>
    </li>
    <li><b>방법</b>: 과학적 사례 분석 → 구호 대상 선별
      <ul class="pts" style="margin-top:4px;margin-left:8px">
      <li>꼼꼼한 상담·조사로 구호받을 <b>자격 여부</b>를 엄격히 검증</li>
      <li>기존 빈민 구제의 중복·누락 문제를 개선하려는 시도</li>
      </ul>
    </li>
    </ul>` },

    { icon: "🔎", title: "빈곤의 원인에 대한 자선조직협회의 시각", html: `
    <div class="flow">
    <span class="flow-item">개인·가족의 성격적 결함과 나태</span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">빈곤</span>
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>빈곤 원인 = 개인·가족의 문제</li>
    <li>해결 방법 = <b>개인과 가족을 관리·교정</b>
      <ul class="pts" style="margin-top:4px;margin-left:8px">
      <li>가정생활 조언 / 아동교육 조언 / 가정경제 조언</li>
      <li>음식 중심의 구호품 제공</li>
      </ul>
    </li>
    </ul>` },

    { icon: "🤝", title: "우애방문원 (Friendly Visitor)", html: `
    <ul class="pts">
    <li><b>소속</b>: 자선조직협회 소속 활동가</li>
    <li><b>구성</b>: 중산층 이상의 <b>무보수 자원봉사자</b> (주로 여성)
      <ul class="pts" style="margin-top:4px;margin-left:8px">
      <li>19세기 여성의 사회 참여가 제한된 시대 — 자선활동이 허용된 사회적 공간이었음</li>
      </ul>
    </li>
    <li><b>정신</b>:
      <ul class="pts green" style="margin-top:4px;margin-left:8px">
      <li><b>박애(博愛)의 정신</b> — 빈민도 인간으로서 사랑받아야 할 존재</li>
      <li><b>노블리스 오블리제(Noblesse Oblige)</b> — 특권을 가진 자는 공동체에 더 많은 의무를 짐</li>
      </ul>
    </li>
    </ul>` },

    { icon: "📈", title: "사례관리의 진화 — 우애방문원 → 사회복지사", html: `
    <table class="comp-table">
    <tr><th>시기</th><th>전문가</th><th>대상</th><th>성격</th></tr>
    <tr><td>초기 (COS)</td><td>우애방문원</td><td>빈민·빈곤가정</td><td>개인이 개인에게 전달</td></tr>
    <tr><td>현대</td><td>사회복지사</td><td>보호대상자·수급자·수혜자·클라이언트</td><td>전문가가 대상에게 전달체계 운영</td></tr>
    </table>
    <div class="hbox hbox-yellow" style="margin-top:8px">
    ★ 본질은 동일: <b>전문가 개인이 → 대상 개인에게 → 무언가를 전달</b>하는 구조<br>
    개인윤리는 바로 이 <b>개인(전문가)과 개인(대상)의 관계 속</b>에 머문다
    </div>` },

    { icon: "⚖️", title: "클라이언트의 권리", html: `
    <p>자유주의 확산(20세기 중반) → 대상도 <b>자유권을 지닌 자율적 존재, 독립된 인격체</b>로 인식</p>
    <table class="comp-table" style="margin-top:8px">
    <tr><th>권리</th><th class="th-blue">내용</th></tr>
    <tr><td><b>자기결정권</b></td><td>어떠한 외부 강요 없이 스스로 선택·결정할 권리</td></tr>
    <tr><td><b>알 권리</b></td><td>자신을 둘러싼 현실에 대한 정보를 자유롭게 알 권리</td></tr>
    <tr><td><b>프라이버시권(비밀보장)</b></td><td>개인 정보와 상담 내역의 비밀을 보장받을 권리</td></tr>
    </table>
    <ul class="pts" style="margin-top:8px">
    <li>비밀보장의 권리 ↔ 사회복지사의 <b>비밀보장 의무</b> (권리와 의무는 짝꿍)</li>
    </ul>` },

    { icon: "📂", title: "2. 개인윤리의 갈등과 문제점", html: `
    <div class="hbox hbox-red">
    개인윤리 내부의 핵심 갈등 구조: <b>자기결정권 vs 온정주의(온정적 개입주의)</b>
    </div>` },

    { icon: "🙋", title: "자기결정권의 의미", html: `
    <div class="hbox hbox-blue">
    <b>자기결정권</b>: 어떠한 외부적 강요 없이 스스로 선택하고 결정할 권리
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>근거: 클라이언트의 <b>자율성 보장</b>
      <ul class="pts" style="margin-top:4px;margin-left:8px">
      <li>자율성 = 모든 인간 각자에게 무엇이 좋은지 최종적으로는 <b>각자의 판단에 맡기는 것이 최선</b>이라는 원칙</li>
      <li>스스로 판단하지 못한 것은 결과가 좋더라도 도덕적으로 최선이 아님</li>
      </ul>
    </li>
    </ul>` },

    { icon: "🫂", title: "온정주의의 의미", html: `
    <div class="hbox hbox-green">
    <b>온정주의(Paternalism)</b>: 도움이 필요하다고 판단되는 사람의 삶에 개입하는 것
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>근거: 사회복지사의 <b>조력(助力)의 의무</b>
      <ul class="pts" style="margin-top:4px;margin-left:8px">
      <li>도움이 필요한 사람에게 큰 대가 없이 도울 수 있다면 도울 의무가 있음</li>
      </ul>
    </li>
    <li>문제: 개입은 곧 대상의 <b>자율성 침해</b>로 이어짐</li>
    </ul>` },

    { icon: "📜", title: "윤리강령 속의 긴장 관계", html: `
    <div class="hbox hbox-blue">
    "사회복지사는 클라이언트가 자기결정권을 최대한 행사할 수 있도록 도와야 하며,<br>
    저들의 이익을 최대한 대변해야 한다."<br>
    <small>— 한국사회복지사 윤리강령, 사회복지사의 클라이언트에 대한 윤리기준 中</small>
    </div>
    <ul class="pts" style="margin-top:8px">
    <li><b>자기결정권 존중</b> ↔ <b>이익 대변을 위한 개입</b> 사이의 긴장이 내포됨</li>
    </ul>` },

    { icon: "🔍", title: "개인윤리의 갈등 사례", html: `
    <p style="margin-bottom:8px"><small>출처: 김기덕·최소연·권자영(2017), 『사회복지윤리와 철학』, pp.216-223</small></p>
    <table class="comp-table">
    <tr><th>사례</th><th class="th-red">갈등 내용</th></tr>
    <tr><td>어머니의 정신건강이 불안정한 한부모 가정</td><td>온정주의적 개입 vs 어머니의 자기결정권</td></tr>
    <tr><td>복지관 후원금을 담배 구입에 사용하는 어르신</td><td>개입(자기결정 제한) vs 자기결정권 존중</td></tr>
    <tr><td>가정폭력 재발 위험이 높은데 귀가를 결정한 가정폭력 피해 여성</td><td>보호를 위한 강제 개입 vs 귀가 결정 존중</td></tr>
    <tr><td>자녀의 후원금을 다른 곳에 유용하는 부모</td><td>개입 vs 부모의 자기결정권</td></tr>
    </table>
    <ul class="pts" style="margin-top:8px">
    <li>★ 핵심 질문: <b>어떠한 경우에 클라이언트의 자기결정권을 제한하면서 온정주의적 개입을 할 수 있는가?</b></li>
    <li>보편적이고 절대적인 원칙은 존재하기 어려움</li>
    <li>각 맥락과 사례 속에서 <b>균형점을 찾는 노력</b>이 필요</li>
    </ul>` },

    { icon: "✍️", title: "알 권리와 고지된 동의(Informed Consent)", html: `
    <ul class="pts">
    <li><b>알 권리</b>: 개인이 자신을 둘러싼 현실에 대한 정보를 자유롭게 알 수 있는 권리</li>
    <li>알 권리 → <b>고지된 동의(Informed Consent)의 원칙</b>으로 이어짐</li>
    </ul>
    <div class="hbox hbox-green" style="margin-top:8px">
    <b>고지된 동의</b>: 자신이 받는 서비스의 내용과 선택에 대한 사실과 정보에 대해,<br><b>사전에 설명을 듣고 이해한 상태에서 동의</b>하는 것
    </div>
    <div class="sub">고지해야 할 내용 (개인윤리 관점)</div>
    <table class="comp-table">
    <tr><th>항목</th><th class="th-blue">내용</th></tr>
    <tr><td>①</td><td>서비스의 목적·내용·기간</td></tr>
    <tr><td>②</td><td>전달 과정에서 발생 가능한 일들</td></tr>
    <tr><td>③</td><td>질문할 권리</td></tr>
    <tr><td>④</td><td>거부할 권리</td></tr>
    </table>
    <ul class="pts" style="margin-top:8px">
    <li><b>방식</b>: 전달의 방식 (전문가 → 대상으로 일방적 전달)</li>
    </ul>` },
{ icon: "⚠️", title: "개인윤리의 문제점 — 진공 상태의 착각", html: `
    <div class="hbox hbox-red">
    <b>개인윤리의 착각</b>: 전문가와 대상 사이가 마치 진공 상태인 것처럼 다룬다
    </div>
    <div style="width:70%; border:2px dashed #e5e0d8;border-radius:12px;padding:20px 16px 14px;margin:12px auto;background:var(--white)">
      <div style="display:flex;align-items:center;justify-content:center;gap:16px">
        <div style="width:80px;height:80px;border-radius:50%;background:#c0444a;display:flex;align-items:center;justify-content:center;box-shadow:4px 4px 0 #a03338">
          <span style="color:#fff;font-weight:900;font-size:15px">전문가</span>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:2px">
          <span style="color:#c0444a;font-size:20px;letter-spacing:-2px">»»</span>
        </div>
        <div style="width:80px;height:80px;border-radius:50%;border:3px solid #c0444a;display:flex;align-items:center;justify-content:center;background:var(--white)">
          <span style="color:#c0444a;font-weight:900;font-size:15px">대상</span>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:12px;padding:0 8px">
        <span style="font-size:12px;color:var(--muted);background:var(--bg);border-radius:20px;padding:3px 10px">진공상태?</span>
        <span style="font-size:12px;color:var(--muted);background:var(--bg);border-radius:20px;padding:3px 10px">관계의 응축/구조</span>
      </div>
    </div>
    <ul class="pts">
    <li>개인윤리는 전문가와 대상 <b>둘 사이의 관계만</b> 다루는 경향이 있음</li>
    <li>실제로는 두 사람 모두 <b>촘촘한 관계망·제도·구조</b> 속에 놓여 있음
      <ul class="pts" style="margin-top:4px;margin-left:8px">
      <li>전문가: 동료 전문가 → 기관·시설 → 지역사회 → 사회 전체</li>
      <li>대상: 가족 → 친지 → 마을·직장 → 지역사회 → 공동체</li>
      </ul>
    </li>
    <li>이 맥락을 떼버리고 둘 사이의 문제로만 좁히면:
      <ul class="pts red" style="margin-top:4px;margin-left:8px">
      <li>윤리가 <b>"전문가가 어떤 선택을 해야 하는가"</b>라는 협소한 문제로 축소됨</li>
      <li>대상이 <b>일방적으로 돌봄을 필요로 하는 존재</b>로 전락함</li>
      </ul>
    </li>
    </ul>` },
    { icon: "📂", title: "3. 돌봄의 대상에서 돌봄의 주체로", html: `
    <div class="hbox hbox-green">
    구조를 보는 시각으로 전환하고, <b>대화·참여</b>를 통해 클라이언트가 돌봄의 주체인 <b>시민</b>이 된다.
    </div>` },

    { icon: "🔗", title: "개인윤리의 전달체계", html: `
    <div class="flow">
    <span class="flow-item">재정</span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">급여<br><small>(현금·현물·바우처·상담·치료 등)</small></span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">전달체계 → 대상</span>
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>개인 전문가가 개인 대상에게 <b>전달</b>하는 방식</li>
    <li>이 전달이 마치 <b>진공 상태</b>에서 이루어지는 것처럼 다루어지는 것이 문제</li>
    </ul>` },

{ icon: "🔭", title: "구조를 보는 시각의 확장", html: `
    <table class="comp-table">
    <tr><th>구분</th><th class="th-blue">인접환경 시선 (개인윤리)</th><th class="th-green">구조 시선 (사회윤리)</th></tr>
    <tr><td>주목 대상</td><td>눈에 보이는 문제·상처</td><td>그 문제를 만들어낸 구조</td></tr>
    <tr><td>예시</td><td>반지하 곰팡이 벽지 뜯고 새 도배</td><td>왜 반지하에 사람이 살아야 하는가</td></tr>
    <tr><td>한계</td><td>매년 반복, 근본 해결 없음</td><td>구조 변화를 통한 근본 해결</td></tr>
    </table>
    <div class="hbox hbox-yellow" style="margin-top:8px">
    ★ 비유: 매년 홍수로 침수되는 반지하에 도배봉사를 반복하는 것 vs 반지하 주거 자체가 적합한가를 묻는 것
    </div>` },

    { icon: "👁️", title: "구조를 보는 방법 — 또 다른 나", html: `
    <ul class="pts">
    <li>관계 속에 <b>함몰</b>되어 있으면 구조가 보이지 않음</li>
    <li>의식적으로 관계 밖으로 나와 <b>"또 다른 나"</b>를 만들어야 함
      <ul class="pts green" style="margin-top:4px;margin-left:8px">
      <li><b>대화를 통한 세상읽기</b> → 구조를 파악</li>
      <li><b>참여를 통한 세상만들기</b> → 구조를 변화</li>
      </ul>
    </li>
    </ul>` },

    { icon: "📢", title: "사회적 알 권리 — 개인윤리 vs 사회윤리 비교", html: `
    <table class="comp-table">
    <tr><th>구분</th><th class="th-blue">개인윤리의 관점</th><th class="th-green">사회윤리의 관점</th></tr>
    <tr><td><b>무엇을 알아야 하나</b></td><td>서비스의 목적·내용·기간 / 발생 가능한 일 / 질문할 권리 / 거부할 권리</td><td>구조에 대한 비판적 정보 / 복지의 권리 / 인정의 권리 / 참여의 권리</td></tr>
    <tr><td><b>어떻게 알려야 하나</b></td><td><b>전달의 방식</b> (일방적 전달)</td><td><b>대화의 방식</b> (함께 공유)</td></tr>
    </table>` },

    { icon: "🌱", title: "대상에서 주체로 — 클라이언트에서 시민으로", html: `
    <div class="flow">
    <span class="flow-item">돌봄의 대상<br><small>(클라이언트)</small></span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">대화 + 참여</span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">돌봄의 주체<br><small>(시민)</small></span>
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>대화와 참여를 통해 클라이언트는 <b>시민</b>이 됨</li>
    <li>전문가와 대상이 <b>우열 관계</b>가 아닌 <b>동등한 시민</b>으로서 함께 공동체를 만들어감</li>
    <li>★ <b>복지관에서 마을로!</b> — 협소한 복지관 공간을 벗어나 마을(공동체)로 나가야 함</li>
    </ul>` },

    { icon: "📂", title: "4. 사례관리와 사회관리", html: `
    <div class="hbox hbox-purple">
    <b>사례관리(클라이언트·homo economicus)</b> vs <b>사회관리(시민·homo politicus)</b> — 사회복지사의 역할 전환
    </div>` },

    { icon: "📊", title: "사례관리 vs 사회관리 비교표", html: `
    <table class="comp-table">
    <tr><th>구분</th><th class="th-blue">사례관리</th><th class="th-green">사회관리</th></tr>
    <tr><td><b>시선</b></td><td>인접환경</td><td>구조</td></tr>
    <tr><td><b>인간</b></td><td>시장 내 개인<br>(homo economicus)</td><td>공동체 내 개인<br>(homo politicus)</td></tr>
    <tr><td><b>주민 성격</b></td><td>클라이언트</td><td>시민</td></tr>
    <tr><td><b>목표</b></td><td>환경과 시장에 적응</td><td>시민의 관계와 국가를 관리</td></tr>
    <tr><td><b>기술</b></td><td>전문적 서비스 제공 / 치료와 상담</td><td>세상읽기의 대화 / 세상만들기의 참여</td></tr>
    </table>` },

    { icon: "👤", title: "사례관리 vs 사회관리 — 사회복지사의 역할 비교", html: `
    <table class="comp-table">
    <tr><th>구분</th><th class="th-blue">사례관리의 영역</th><th class="th-green">사회관리의 영역</th></tr>
    <tr><td><b>이미지</b></td><td>봉사자·해결사</td><td>활동가·동료</td></tr>
    <tr><td><b>역량</b></td><td>주민의 욕구를 알고, 보살피고, 해소한다</td><td>주민과 의식을 공유하고, 권력을 증진한다</td></tr>
    <tr><td><b>정체성</b></td><td>서비스 전달자</td><td>교육가·조직가</td></tr>
    <tr><td><b>장소</b></td><td>케어센터(보건소)</td><td>커뮤니티센터(사회과학실험실)</td></tr>
    </table>` },

    { icon: "🧭", title: "사회관리에서 사회복지사의 윤리", html: `
    <ul class="pts">
    <li><b>교육가</b>로서: 주입식 교육이 아닌 <b>대화의 방식</b>으로 교육해야 함</li>
    <li><b>조직가</b>로서: "나를 따르라"가 아닌 <b>동등한 시민의 관점</b>에서 조직해야 함</li>
    <li>목적: 주민이 <b>권리 의식</b>을 갖고 <b>권력(힘)</b>을 실질적으로 행사할 수 있도록 지원</li>
    </ul>` },

    { icon: "🧪", title: "사회관리의 실험 사례", html: `
    <div class="sub">실버 바리스타 → 후배 시민 커피 나눔</div>
    <ul class="pts">
    <li>복지관에서 배운 커피 기술을 시험 기간 지역 학교에서 학생들에게 나눔</li>
    <li>단순한 취미·여가를 넘어 <b>마을·공동체와의 관계</b>로 확장</li>
    <li>세상만들기의 작은 실험</li>
    </ul>
    <div class="sub">고립된 어르신의 단계별 변화</div>
    <div class="flow">
    <span class="flow-item">고립된 공간</span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">1단계<br><small>복지관으로 나오기<br>혈압 체크·건강 확인</small></span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">2단계<br><small>마을로 나가기<br>동네 건강 둘러보기</small></span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">3단계<br><small>의미 있는 참여<br>마을 개선 토론</small></span>
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>★ 사례관리는 언제 끝나는가? "이사 가시거나 돌아가시면 끝난다" (자조 섞인 말)</li>
    <li>고립된 공간에서 머무는 한 사례관리는 끝이 없음</li>
    <li><b>의미 있는 행위(한나 아렌트)를 통해 인간다운 삶으로 복귀</b>가 진정한 목표</li>
    </ul>` },

    { icon: "✅", title: "5강 핵심 요약", html: `
    <ul class="star-list">
    <li><b>개인윤리</b>는 전문가와 대상 개인 사이 관계(전달체계 속)에 머뭄</li>
    <li><b>사회윤리</b>는 구조(관계의 응축 = 제도·법·국가) 속에서 발생</li>
    <li>자선조직협회(COS): 빈곤 원인 = 개인·가족의 결함 → 개인·가족 관리·교정</li>
    <li>우애방문원: 중산층 이상 무보수 자원봉사자, 박애 정신 + 노블리스 오블리제</li>
    <li>개인윤리의 핵심 권리: <b>자기결정권·알 권리·프라이버시권(비밀보장)</b></li>
    <li>개인윤리의 핵심 갈등: <b>자기결정권 vs 온정주의(조력의 의무)</b></li>
    <li>고지된 동의: 충분한 정보를 알고 이해한 상태에서의 동의</li>
    <li>개인윤리의 문제: 전문가-대상 관계를 <b>진공 상태</b>처럼 다루어 구조를 놓침</li>
    <li>사회윤리 전환: <b>대화를 통한 세상읽기 + 참여를 통한 세상만들기</b></li>
    <li>클라이언트 → <b>시민</b>: 돌봄의 대상에서 돌봄의 주체로</li>
    <li>사례관리(homo economicus·클라이언트) vs <b>사회관리(homo politicus·시민)</b></li>
    <li>사회복지사: 사례관리(봉사자·해결사) vs 사회관리(<b>활동가·동료·교육가·조직가</b>)</li>
    </ul>` },

  ]
},
{ num: "6강", name: "윤리학의 두 전통",
  cards: [

    { icon: "📂", title: "1. 윤리와 윤리학", html: `
    <div class="hbox hbox-blue">
    윤리학은 <b>"옳음(rightness)"</b>에 대한 학문 — 올바른 행동과 좋은 삶을 탐구한다.
    </div>` },

    { icon: "📖", title: "윤리의 어원 — 에토스(ethos)", html: `
    <div class="flow">
    <span class="flow-item">에토스<br><small>(ethos)</small></span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">윤리학<br><small>(ethics)</small></span>
    </div>
    <table class="comp-table" style="margin-top:8px">
    <tr><th>의미</th><th class="th-blue">내용</th></tr>
    <tr><td>①</td><td>사람들이 가지고 있는 <b>습관이나 관습</b> (공동체가 오랫동안 반복해 온 것)</td></tr>
    <tr><td>②</td><td>인간의 <b>정신 상태·마음가짐·품성</b> (사람이라면 마땅히 가져야 할 덕목)</td></tr>
    </table>
    <ul class="pts" style="margin-top:8px">
    <li>윤리학(ethics)은 그리스어 <b>에토스(ethos)</b>에서 유래</li>
    <li>아리스토텔레스의 책 <b>『에티카(Ethika)』</b> — 국내 번역: 『니코마코스 윤리학』</li>
    </ul>` },

    { icon: "❓", title: "윤리학의 질문", html: `
    <table class="comp-table">
    <tr><th>질문</th><th class="th-blue">의미</th><th class="th-green">관련 영역</th></tr>
    <tr><td><b>우리는 어떻게 행동해야 하는가?</b></td><td>행위와 의무에 대한 도덕적 판단</td><td>올바른 행동</td></tr>
    <tr><td><b>우리는 어떻게 살아가야만 하는가?</b></td><td>가치와 미덕에 대한 도덕적 판단</td><td>올바른 삶·좋은 삶</td></tr>
    </table>
    <div class="hbox hbox-yellow" style="margin-top:8px">
    ★ <b>윤리학 = "옳음(rightness)"에 대한 학문</b><br>
    올바른 행위란 무엇인가 / 올바른 삶·가치 있는 삶·의미 있는 삶이란 무엇인가
    </div>` },

    { icon: "🔬", title: "윤리학의 종류", html: `
    <table class="comp-table">
    <tr><th>구분</th><th class="th-blue">내용</th></tr>
    <tr><td><b>메타 윤리학</b></td><td>'옳음'이라는 것 자체가 무엇을 의미하는지를 다루는 학문</td></tr>
    <tr><td><b>실천·응용 윤리학</b></td><td>옳음에 대한 이해를 바탕으로 올바른 행위·삶이 무엇인지 다루는 학문</td></tr>
    </table>` },

    { icon: "⚖️", title: "윤리학의 두 전통", html: `
    <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin:10px 0;flex-wrap:wrap">
      <span class="badge badge-blue" style="padding:8px 16px;font-size:14px">목적론<br><small>결과·목적</small></span>
      <span style="font-size:18px;color:var(--muted)">←</span>
      <span class="badge badge-purple" style="padding:8px 16px;font-size:14px">윤리<br><small>올바른 행동<br>좋은 삶</small></span>
      <span style="font-size:18px;color:var(--muted)">→</span>
      <span class="badge badge-green" style="padding:8px 16px;font-size:14px">의무론<br><small>동기·의무</small></span>
    </div>
    <table class="comp-table" style="margin-top:8px">
    <tr><th>전통</th><th class="th-blue">판단 기준</th><th>대표 학자</th></tr>
    <tr><td><b>목적론적 윤리관</b></td><td>목적 (행복·쾌락 등의 <b>결과</b>)</td><td>아리스토텔레스, 벤담, J.S. 밀</td></tr>
    <tr><td><b>의무론적 윤리관</b></td><td>의무 (도덕 법칙에 따른 <b>동기</b>)</td><td>칸트</td></tr>
    </table>` },

    { icon: "📂", title: "2. 목적론적 윤리관", html: `
    <div class="hbox hbox-blue">
    모든 존재는 목적을 가진다 — 인간의 최고 목적은 <b>행복(eudaimonia)</b>이다.
    </div>` },

    { icon: "🌰", title: "아리스토텔레스의 목적론 — 도토리의 비유", html: `
    <div class="hbox hbox-blue">
    "도토리의 목적은 무엇일까? 너는 도대체 무엇을 위해 존재하니?"
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>도토리 → 울창한 떡갈나무(오크나무)로 성장하는 것이 목적</li>
    <li>이 세상에 존재하는 <b>모든 것은 각자의 목적을 가진 존재</b></li>
    </ul>
    <div class="sub">인간의 목적은 무엇인가?</div>
    <div class="hbox hbox-yellow">
    "모든 행위와 선택은 어떤 좋음(선)을 <b>목적(telos)</b>으로 한다.<br>
    그런데 인간에게 최고의 좋음(선)은 <b>행복(eudaimonia)</b>이다."<br>
    <small>— 아리스토텔레스</small>
    </div>
    <div class="sub">행위의 목적 연쇄 구조</div>
    <div class="flow">
    <span class="flow-item">강의 듣기<br><small>(수단)</small></span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">시험·성적·졸업<br><small>(수단)</small></span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">취업·성장<br><small>(수단)</small></span>
    <span class="flow-arrow">▶</span>
    <span class="flow-item">행복<br><small>(그 자체로 목적)</small></span>
    </div>
    <ul class="pts" style="margin-top:8px">
    <li><b>에우다이모니아(eudaimonia)</b>: 행복, 그 자체로 좋은 삶</li>
    <li>더 이상 다른 것의 수단이 아닌, 그 자체로 목적인 것</li>
    </ul>` },

    { icon: "⚖️", title: "공리주의의 등장 — 벤담(Bentham)", html: `
    <div class="hbox hbox-blue">
    "자연은 인류를 고통과 쾌락이라는 두 주인에게서 지배받도록 만들었다."
    </div>
    <table class="comp-table" style="margin-top:8px">
    <tr><th>구분</th><th class="th-blue">정의</th></tr>
    <tr><td><b>선(善)</b></td><td>쾌락이나 행복을 가져다 주는 것</td></tr>
    <tr><td><b>악(惡)</b></td><td>행복을 감소시키거나 고통을 가져오는 것</td></tr>
    </table>
    <div class="hbox hbox-yellow" style="margin-top:8px">
    ★ <b>도덕의 최고 법칙: 쾌락의 총량이 고통의 총량보다 많게 하는 것</b>
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>"쾌락의 양이 같다면, 뽁뽁이를 터뜨리는 행위는 시를 읽는 행위만큼이나 좋은 것이다."</li>
    <li>쾌락의 <b>양(量)</b>이 기준 — 그 사람에게 더 큰 쾌락을 준다면 어떤 행위든 윤리적으로 정당함</li>
    </ul>` },

    { icon: "🧠", title: "J.S. 밀의 질적 공리주의", html: `
    <div class="hbox hbox-red">
    벤담 비판: "인간이 무조건 쾌락이면 좋다고 하면 그건 짐승의 윤리야!"
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>J.S 밀: 쾌락의 양만 중요한 게 아니라 <b>쾌락의 질(質)도 중요</b>하다</li>
    </ul>
    <div class="hbox hbox-blue" style="margin-top:8px">
    "배부른 돼지가 되기보다는 배고픈 인간이 되는 편이 낫고,<br>
    만족스러운 바보가 되기보다는 불만족스러운 소크라테스가 되는 편이 낫다."<br>
    <small>— J.S. 밀</small>
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>수준 높은 질의 쾌락(지적·도덕적)이 단순한 쾌락보다 더 가치 있음</li>
    <li>이를 <b>질적 공리주의</b>라고 함</li>
    </ul>` },

    { icon: "🔗", title: "벤담과 밀의 공통점 — 결과주의", html: `
    <div style="display:flex;align-items:center;justify-content:center;gap:1.2em;margin:1em 0;flex-wrap:wrap">
      <div style="display:flex;flex-direction:column;gap:0.6em">
        <div style="position:relative;padding:0.5em 1.4em;font-size:1em;font-weight:900;color:var(--c1);display:flex;align-items:center;justify-content:center">
          <span style="position:absolute;top:0;left:0;bottom:0;display:flex;align-items:center;font-size:2em;line-height:1;color:var(--c1);font-weight:300">[</span>
          <span style="position:absolute;top:0;right:0;bottom:0;display:flex;align-items:center;font-size:2em;line-height:1;color:var(--c1);font-weight:300">]</span>
          행위
        </div>
        <div style="position:relative;padding:0.5em 1.4em;font-size:1em;font-weight:900;color:var(--c1);display:flex;align-items:center;justify-content:center">
          <span style="position:absolute;top:0;left:0;bottom:0;display:flex;align-items:center;font-size:2em;line-height:1;color:var(--c1);font-weight:300">[</span>
          <span style="position:absolute;top:0;right:0;bottom:0;display:flex;align-items:center;font-size:2em;line-height:1;color:var(--c1);font-weight:300">]</span>
          규칙
        </div>
      </div>
      <div style="font-size:1.6em;color:var(--muted);font-weight:900;letter-spacing:-0.1em">»</div>
      <div style="width:5em;height:5em;border-radius:50%;background:var(--c1l);border:2px solid var(--c1);display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <span style="color:var(--c1);font-size:1.1em;font-weight:900">쾌락</span>
      </div>
    </div>
    <div class="hbox hbox-yellow" style="margin-top:8px">
    <b>결과주의</b>: 행위나 규칙의 <b>동기보다 결과</b>에 따라 옳고 그름을 평가한다
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>공리주의 = 목적론적 윤리관의 현대적 발전 = <b>결과주의</b></li>
    </ul>` },

    { icon: "🚃", title: "공리주의, 괜찮은가? — 트롤리 문제", html: `
    <p style="margin-bottom:8px"><small>필리파 풋, 1960년대 트롤리 딜레마</small></p>
    <div class="hbox hbox-red">
    브레이크 고장 기차가 달려오는 상황에서 선로 변경 스위치 앞에 선 나
    </div>
    <div class="flow" style="margin-top:8px;">
    <span class="flow-item" style="border-color:var(--c3)">직진<br><small>5명 희생</small></span>
    <span class="flow-arrow" style="color:var(--c3)">VS</span>
    <span class="flow-item" style="border-color:var(--c2)">선로 변경<br><small>1명 희생</small></span>
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>공리주의자라면: 결과만 보고 → 스위치를 당겨 1명 희생으로 5명 구출</li>
    </ul>
    <div class="sub">변형 문제</div>
    <ul class="pts red">
    <li>다리 위에서 옆 사람을 밀어서 기차를 멈춰 5명을 구할 수 있다면?</li>
    <li>→ 대부분의 사람들은 선뜻 선택하지 못함</li>
    <li>→ 인간의 윤리적 판단은 <b>단지 숫자의 결과 말고 다른 무언가</b>를 고려한다</li>
    <li>→ 공리주의(결과만)로는 설명되지 않는 윤리적 판단 영역이 있음</li>
    </ul>` },

    { icon: "📂", title: "3. 의무론적 윤리관", html: `
    <div class="hbox hbox-green">
    <b>절대적이고 보편적인 도덕 법칙</b>이 존재한다 — 행위의 결과보다 <b>동기</b>가 중요하다.
    </div>` },

    { icon: "📋", title: "의무론적 윤리관의 핵심", html: `
    <ul class="pts">
    <li><b>우리가 반드시 지켜야 할 절대적이고 보편적인 도덕 법칙이 있다</b></li>
    <li>이 법칙에 의해 옳고 그름이 결정된다</li>
    <li><b>행위의 결과보다 행위의 동기</b>가 중요하다</li>
    <li><b>목적이 수단을 정당화할 수 없다</b></li>
    </ul>
    <table class="comp-table" style="margin-top:8px">
    <tr><th>구분</th><th class="th-blue">기준</th><th>대표 학자</th></tr>
    <tr><td><b>의무론</b></td><td>의무·당위 등의 <b>동기</b></td><td>칸트</td></tr>
    <tr><td><b>목적론</b></td><td>행복·쾌락 등의 <b>결과</b></td><td>벤담·밀</td></tr>
    </table>` },
{ icon: "📚", title: "칸트(Kant)의 출발점 — 3대 비판서", html: `
    <div class="hbox hbox-blue">
    <b>인간은 이성적 존재다</b> — 그렇다면 인간의 지식·행위·희망의 근거와 범위는 무엇일까?
    </div>
    <div style="margin:1em 0;padding:0 0.5em">
      <div style="text-align:center;font-size:1em;font-weight:900;border:2px solid var(--text);display:block;padding:0.4em 1.3em;margin:0 auto 1.6em">
        칸트의 3대 비판서
      </div>
      <div style="position:relative;height:14.5em;max-width:22em;margin:0 auto">
        <svg style="position:absolute;top:0;left:0;width:100%;height:100%" viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <line x1="160" y1="55" x2="55" y2="170" stroke="#1a1a2e" stroke-width="2.5"/>
          <line x1="160" y1="55" x2="265" y2="170" stroke="#1a1a2e" stroke-width="2.5"/>
          <line x1="55" y1="170" x2="265" y2="170" stroke="#1a1a2e" stroke-width="2.5"/>
        </svg>
        <div style="position:absolute;top:0;left:50%;transform:translateX(-50%);text-align:center">
          <div style="width:4.8em;height:4.8em;border-radius:50%;background:#1a1a2e;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:0.85em;line-height:1.3;margin:0 auto">순수<br>이성</div>
          <div style="position:absolute;left:5.2em;top:0.6em;font-size:0.78em;font-weight:700;white-space:nowrap;color:var(--text)">인간은 무엇을<br>알 수 있는가?</div>
        </div>
        <div style="position:absolute;bottom:0;left:0;text-align:center">
          <div style="width:4.8em;height:4.8em;border-radius:50%;background:#1a1a2e;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:0.85em;line-height:1.3;margin:0 auto">실천<br>이성</div>
          <div style="font-size:0.78em;font-weight:700;margin-top:0.4em;color:var(--text)">인간은 무엇을<br>해야 하는가?</div>
        </div>
        <div style="position:absolute;bottom:0;right:0;text-align:center">
          <div style="width:4.8em;height:4.8em;border-radius:50%;background:#fff;border:3px solid #1a1a2e;color:var(--text);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:0.85em;line-height:1.3;margin:0 auto">판단력</div>
          <div style="font-size:0.78em;font-weight:700;margin-top:0.4em;color:var(--text)">인간은 무엇을<br>바랄 수 있는가?</div>
        </div>
      </div>
    </div>
    <table class="comp-table" style="margin-top:8px">
    <tr><th>책</th><th class="th-blue">이성</th><th>질문</th></tr>
    <tr><td>『순수이성 비판』</td><td>순수이성</td><td>인간은 무엇을 <b>알</b> 수 있는가? (인식론)</td></tr>
    <tr><td><b>『실천이성 비판』 ★</b></td><td>실천이성</td><td>인간은 무엇을 <b>해야</b> 하는가? (윤리학)</td></tr>
    <tr><td>『판단력 비판』</td><td>판단력</td><td>인간은 무엇을 <b>바랄</b> 수 있는가? (미학)</td></tr>
    </table>` },
    { icon: "📚", title: "칸트(Kant)의 출발점 — 3대 비판서", html: `
    <div class="hbox hbox-blue">
    <b>인간은 이성적 존재다</b> — 그렇다면 인간의 지식·행위·희망의 근거와 범위는 무엇일까?
    </div>
    <table class="comp-table" style="margin-top:8px">
    <tr><th>책</th><th class="th-blue">이성</th><th>질문</th></tr>
    <tr><td>『순수이성 비판』</td><td>순수이성</td><td>인간은 무엇을 <b>알</b> 수 있는가? (인식론)</td></tr>
    <tr><td>『실천이성 비판』 ★</td><td>실천이성</td><td>인간은 무엇을 <b>해야</b> 하는가? (윤리학)</td></tr>
    <tr><td>『판단력 비판』</td><td>판단력</td><td>인간은 무엇을 <b>바랄</b> 수 있는가? (미학)</td></tr>
    </table>` },

  { icon: "💬", title: "정언명령 vs 가언명령", html: `
    <div class="hbox hbox-blue">
    칸트 윤리학의 핵심 개념: <b>정언 명령(Categorical Imperative)</b>
    </div>
    <table class="comp-table" style="margin-top:8px">
    <tr><th>구분</th><th class="th-blue">정언 명령</th><th class="th-green">가언 명령</th></tr>
    <tr><td><b>형식</b></td><td>"~해라" (조건 없음)</td><td>"~하고 싶다면, ~해라"</td></tr>
    <tr><td><b>초점</b></td><td>선한 의지·동기</td><td>목적·결과</td></tr>
    <tr><td><b>예시</b></td><td>"거짓말하지 말라"<br>"살인하지 말라"</td><td>"성공하고 싶다면<br>열심히 공부해라"</td></tr>
    <tr><td><b>특징</b></td><td>절대적·보편적 의무</td><td>조건부 명령</td></tr>
    </table>
    <ul class="pts" style="margin-top:8px">
    <li>강의를 공부 자체가 좋아서 듣는다 → <b>정언 명령</b>에 따른 행동</li>
    <li>기말고사 잘 보려고 듣는다 → <b>가언 명령</b>에 따른 행동</li>
    </ul>` },

    { icon: "👆", title: "칸트의 두 가지 정언명령", html: `
    <div class="hbox hbox-blue">
    <b>첫 번째 정언명령</b><br>
    "내 행동 원칙이 보편적인 준칙에 따라,즉 보편적으로 모든 사람들이 동의할 수 있는 방식으로 행위하라."
    </div>
    <div class="hbox hbox-green" style="margin-top:8px">
    <b>두 번째 정언명령</b><br>
    "인간을 항상 목적으로 대하고,결코 한낱 수단으로 대하지 말아라."
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>친구를 이용하여 이득을 취하려는 마음으로 잘 대해주는 것 → <b>수단</b>으로 대하는 것</li>
    <li>친구 자체가 좋아서 잘 대하는 것 → <b>목적</b>으로 대하는 것</li>
    </ul>` },

    { icon: "⚠️", title: "의무론, 괜찮은가? — 칸트의 딜레마", html: `
    <div class="hbox hbox-red">
    친구가 살인자를 피해 내 집에 숨어 있다<br>
    흉기를 든 살인자가 <b>"그 자식 어디 있어?"</b>라고 묻는다
    </div>
    <ul class="pts" style="margin-top:8px">
    <li>칸트의 정언명령("거짓말하지 말아라")을 따르면 → 친구의 <b>죽음</b></li>
    <li>칸트는 결과를 고려하지 말고 <b>"거짓말을 하지 말라"</b>와 같은 <b>정언명령</b>을 따라야 한다고 말한다</li>
    </ul>
    <ul class="pts red" style="margin-top:4px">
    <li>→ <b>결과를 고려하지 않고 행위하는 것이 정말 괜찮은가?</b></li>
    <li>→ 사회복지 현장에서 내 선택의 결과가 대상에게 미치는 영향을 무시할 수 있는가?</li>
    <li>→ 의무론만으로도 현장의 윤리적 판단에 한계가 있음</li>
    </ul>` },

    { icon: "📂", title: "4. 윤리학과 사회윤리의 가치", html: `
    <div class="hbox hbox-purple">
    목적론과 의무론 각각의 한계 → <b>자유·평등·정의</b>라는 사회윤리의 핵심 가치가 토대가 된다.
    </div>` },

    { icon: "🔄", title: "목적론 + 의무론 — 각각의 한계", html: `
    <table class="comp-table">
    <tr><th>윤리관</th><th class="th-red">한계</th></tr>
    <tr><td><b>목적론(공리주의)</b></td><td>결과만으로 판단할 때 발생하는 문제 (트롤리 딜레마)</td></tr>
    <tr><td><b>의무론(칸트)</b></td><td>결과를 고려하지 않을 때 발생하는 문제 (살인자 딜레마)</td></tr>
    </table>
    <div class="hbox hbox-yellow" style="margin-top:8px">
    ★ <b>두 관점을 각각의 구체적인 사례와 상황 속에서 적당한 접점을 찾아나가는 과정 자체가 윤리적 행위의 본질</b>
    </div>` },

    { icon: "🏛️", title: "사회복지 실천의 3대 핵심 사회윤리 가치", html: `
    <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin:10px 0;flex-wrap:wrap">
      <span class="badge badge-gray" style="padding:6px 12px">결과</span>
      <span class="badge badge-blue" style="padding:6px 12px">개인윤리</span>
      <span class="badge badge-gray" style="padding:6px 12px">동기</span>
    </div>
    <div style="text-align:center;font-size:12px;color:var(--muted);margin-bottom:8px">↓ 토대</div>
    <div class="hbox hbox-purple" style="text-align:center; width:50%; margin:0 auto;">
    <b>[사회윤리]</b><br>자유 · 평등 · 정의
    </div>
    <table class="comp-table" style="margin-top:8px">
    <tr><th>핵심가치</th><th class="th-blue">사회복지실천</th><th>관련 강</th></tr>
    <tr><td><b>자유</b></td><td>인간의 자유로운 삶 — 억압받지 않는 삶이란 무엇인가</td><td>7강</td></tr>
    <tr><td><b>평등</b></td><td>시민의 평등한 관계 — 전문가와 대상이 동등한 시민으로 만남</td><td>8강</td></tr>
    <tr><td><b>정의</b></td><td>정의로운 분배의 공동체 — 한정된 자원을 어떻게 나눌 것인가</td><td>9강</td></tr>
    </table>` },

    { icon: "📝", title: "개인윤리 의무들 (복습)", html: `
    <table class="comp-table">
    <tr><th>의무</th><th class="th-blue">내용</th></tr>
    <tr><td><b>자기결정권 존중</b></td><td>클라이언트의 자율성을 보장해야 할 의무</td></tr>
    <tr><td><b>정보 제공 의무</b></td><td>알 권리에 따라 충분한 정보를 제공해야 할 의무</td></tr>
    <tr><td><b>비밀보장 의무</b></td><td>상담 내용·개인 신상에 대한 비밀을 보장해야 할 의무</td></tr>
    </table>
    <div class="hbox hbox-yellow" style="margin-top:8px">
    ★ 개인 차원의 윤리적 의무 + <b>자유·평등·정의의 사회 윤리 핵심 가치</b>를 함께 고려할 때 사회복지 실천이 이루어질 수 있다
    </div>` },

    { icon: "✅", title: "6강 핵심 요약", html: `
    <ul class="star-list">
    <li><b>윤리(ethos)</b>: 공동체의 습관·관습 + 인간의 품성·마음가짐</li>
    <li><b>윤리학</b>: "옳음"에 대한 학문 — 올바른 행동·좋은 삶을 탐구</li>
    <li>윤리학의 두 전통: <b>목적론(결과·목적)</b> vs <b>의무론(동기·의무)</b></li>
    <li><b>아리스토텔레스</b>: 인간의 최고 목적 = 행복(eudaimonia), 모든 존재는 목적을 가짐</li>
    <li><b>벤담(공리주의)</b>: 선 = 쾌락·행복, 도덕의 최고 법칙 = 쾌락 총량 > 고통 총량</li>
    <li><b>J.S. 밀</b>: 쾌락의 양뿐 아니라 <b>질</b>도 중요 — 질적 공리주의</li>
    <li>공리주의 = <b>결과주의</b> — 동기보다 결과로 옳고 그름 평가</li>
    <li><b>트롤리 딜레마</b>: 결과만으로 판단하는 공리주의의 한계를 보여줌</li>
    <li><b>칸트(의무론)</b>: 절대적·보편적 도덕 법칙 존재, 행위의 동기가 중요, 목적이 수단을 정당화할 수 없음</li>
    <li>칸트의 3대 비판서: <b>순수이성</b>(알기) / <b>실천이성</b>(행하기, 윤리학) / <b>판단력</b>(바라기)</li>
    <li><b>정언명령</b>: 무조건 따라야 할 도덕 법칙 (보편적 준칙에 따라 행위하라 / 인간을 목적으로 대하라)</li>
    <li><b>가언명령</b>: 특정 목적 달성을 위한 조건부 명령 (~하고 싶다면 ~해라)</li>
    <li>의무론의 한계: 결과를 전혀 고려하지 않는 것의 문제 (살인자 딜레마)</li>
    <li>사회복지 실천의 3대 핵심 사회윤리 가치: <b>자유(7강) · 평등(8강) · 정의(9강)</b></li>
    </ul>` },

  ]
},

{ num: "7강", name: "사회복지와 자유",
  icon: "🗽",
  cards: [

    { icon: "📂", title: "1. 자유의 기본 의미", html: `
    <div class="hbox hbox-blue">핵심 질문: <b>나는 언제 자유롭다고 느끼는가?</b></div>
    <ul class="pts">
      <li>하고 싶은 것을 할 때</li>
      <li>하고 싶은 말을 할 때</li>
      <li>가고 싶은 곳을 갈 때</li>
      <li>아무것도 하고 있지 않을 때 (일하고 있지 않을 때)</li>
      <li>혼자 있을 때 — 누구의 간섭도 받지 않을 때</li>
    </ul>
    <div class="hbox hbox-yellow">💡 같은 상황을 뒤집으면 <b>비자유의 상태</b>가 됨</div>` },

{ icon: "⛓️", title: "비자유 → 자유의 의미 (한 쌍으로 이해)", html: `
    <div class="hbox hbox-yellow">💡 <b>비자유를 뒤집으면 자유가 된다</b> — 노예를 예시로 한 쌍으로 이해할 것</div>
    <table class="comp-table">
      <tr><th style="white-space:nowrap">비자유</th><th class="th-red">내용</th><th style="width:20px">↔</th><th style="white-space:nowrap" class="th-blue">자유</th><th class="th-green">핵심 의미</th><th>내용</th></tr>
      <tr><td style="white-space:nowrap"><b>강제</b></td><td>억지로 일한다<br>(하기 싫은 것을 해야 함)</td><td>→</td><td style="white-space:nowrap"><b>소극적 자유</b><br>(Freedom from)</td><td><b>무언가로부터의 자유</b></td><td>외부적 제약·구속의 부재 / 개인적 선택의 자유</td></tr>
      <tr><td style="white-space:nowrap"><b>억압</b></td><td>하고 싶은 것을<br>하지 못한다</td><td>→</td><td style="white-space:nowrap"><b>적극적 자유</b><br>(Freedom to)</td><td><b>무언가를 할 수 있는 자유</b></td><td>자율적 지배와 자아실현 / 인간으로서의 가능성 계발</td></tr>
    </table>
    <div class="hbox hbox-red">"흑인은 그냥 흑인일 뿐인데, 특정한 <b>관계</b> 속에서 노예가 된다."<br>⭐ 노예는 소극적 자유도, 적극적 자유도 <b>모두</b> 갖지 못한 상태</div>
    <div class="hbox hbox-blue">⚠️ 소극적·적극적 자유 모두 <b>노예 개인의 자유에 국한된</b> 이야기<br>→ "자유가 이런 개인의 문제에만 국한되는 것인가?" 라는 질문이 생김<br>→ 이 질문이 <b>개인적 자유에서 사회적 자유로 확장</b>되는 전환점</div>` },

    { icon: "⚖️", title: "개인적 자유 vs 사회적 자유 비교", html: `
    <div class="hbox hbox-yellow">💡 <b>노예제가 사라져도 강제·억압의 관계가 남아있다면?</b><br>→ 노예가 해방되어 악덕 사장이 되어도, 착취·억압의 관계 자체가 사라지지 않으면 진정한 자유가 아님</div>
    <table class="comp-table">
      <tr><th>구분</th><th class="th-blue">개인적 자유</th><th class="th-green">사회적 자유</th></tr>
      <tr><td><b>정의</b></td><td>개인 외부의 강제·억압이 없는 상태</td><td>강제·억압의 사회적 관계가 없는 상태</td></tr>
      <tr><td><b>인간</b></td><td>원자적 개인</td><td>관계 속 개인</td></tr>
      <tr><td><b>원리</b></td><td>자기결정 / 자율성</td><td>연대 / 상호의존</td></tr>
      <tr><td><b>장해물</b></td><td>타자 / 국가(정부)</td><td>부당한 질서 (주로 시장)</td></tr>
      <tr><td><b>침해방식</b></td><td>행위와 발언에 간섭</td><td>착취와 소외</td></tr>
      <tr><td><b>권리</b></td><td>자유권, (약한) 정치권</td><td>자유권, (강한) 정치권, 사회권</td></tr>
    </table>` },

  { icon: "📂", title: "2. 개인적 자유 — 근대적 개인의 등장", html: `
      <div class="hbox hbox-blue">개인적 자유는 인간을 <b>원자적 개인</b>으로 보는 데서 출발</div>
      <div class="sub">근대적 개인을 형성한 세 가지 사상적 기반</div>
      <table class="comp-table">
        <tr><th>학자</th><th class="th-blue">핵심 개념</th><th class="th-green">내용</th></tr>
        <tr><td><b>데카르트</b></td><td>Cogito Ergo Sum</td><td>"나는 생각한다, 고로 나는 존재한다" — 사유의 주체가 신에서 인간으로</td></tr>
        <tr><td><b>칸트</b></td><td>도덕적 자율성</td><td>이성적 존재로서 스스로 도덕 법칙을 세우는 인간</td></tr>
        <tr><td><b>아담 스미스</b></td><td>이기심</td><td>이기적 개인들의 상호작용(협동과 경쟁)이 사회 질서·경제 성장·사회복지를 이끔</td></tr>
      </table>
      <div class="hbox hbox-yellow">💡 근대적 개인 = <b>데카르트</b>(사고의 주체) + <b>칸트</b>(도덕적 주체) + <b>아담 스미스</b>(경제적 주체) 세 가지가 합쳐진 존재 → 생각을 자유롭게 하고, 스스로 법칙을 세우고, 시장에서 자유롭게 경쟁할 수 있을 때 자유롭다</div>` },
   
{ icon: "🏛️", title: "국가의 역할 — 개인적 자유체계(최소한의 역할)", html: `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0">
      <div style="background:var(--c1l);border:1.5px solid var(--c1);border-radius:10px;padding:12px 8px;text-align:center">
        <div style="font-weight:700;color:var(--c1);font-size:14px">계약 강제</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">개인 간 계약이<br>지켜지도록 강제</div>
      </div>
      <div style="background:var(--c2l);border:1.5px solid var(--c2);border-radius:10px;padding:12px 8px;text-align:center">
        <div style="font-weight:700;color:var(--c2);font-size:14px">질서(법) 유지</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">법 집행으로 사회 평화 유지</div>
      </div>
      <div style="background:var(--c4l);border:1.5px solid var(--c4);border-radius:10px;padding:12px 8px;text-align:center">
        <div style="font-weight:700;color:var(--c4);font-size:14px">야경꾼 역할</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">국가 간섭을 줄이고 최소 기능만 수행</div>
      </div>
      <div style="background:var(--c5l);border:1.5px solid var(--c5);border-radius:10px;padding:12px 8px;text-align:center">
        <div style="font-weight:700;color:var(--c5);font-size:14px">외적 방어</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">외부 침략으로부터 시장과 경쟁 체제를 보호</div>
      </div>
    </div>
    <div class="hbox hbox-yellow"><b>"국가는 필요악이다"</b> — 토마스 페인 (Thomas Paine)</div>
    <div class="sub">개인적 자유의 권리 구성</div>
    <table class="comp-table">
      <tr><th>권리</th><th>내용</th></tr>
      <tr><td><b>자유권</b></td><td>국가 간섭 없이 개인의 자유를 보장받는 권리</td></tr>
      <tr><td><b>(제도적) 정치권</b></td><td>선거·투표·정당 참여 등</td></tr>
    </table>
    <div class="hbox hbox-purple">※ 개인적 자유만으로는 부족 → <b>사회적 자유</b>의 필요성으로 이어짐</div>` },

    { icon: "📂", title: "3. 사회적 자유 — 근대의 자유의 역설", html: `
    <div class="flow">
      <span class="flow-item">프랑스 대혁명</span>
      <span class="flow-arrow">▶</span>
      <span class="flow-item">신분제 철폐</span>
      <span class="flow-arrow">▶</span>
      <span class="flow-item">형식적 자유 획득</span>
    </div>
    <div class="hbox hbox-red"><b>정말 모두가 자유로워졌는가?</b><br>
      • <b>계약의 자유?</b> → 그만두면 굶어 죽을 처지 = <b>굶어 죽을 자유</b>에 불과<br>
      • <b>직업선택의 자유?</b> → 글자도 못 배우고 아동노동에 내몰렸다면 의미 없음
    </div>
    <div class="hbox hbox-yellow"><b>카를 마르크스</b>〈유대인 문제에 관하여〉<br>
      "인간은 종교로부터 해방된 것이 아니라 종교의 자유를 갖게 되었다.<br>
      인간은 소유로부터 해방되지 않았다. 그는 소유의 자유를 가지게 되었다."<br>
      인간은 상업의 이기주의로부터 해방되지 않았다. 그는 상업의 자유를 가지게 되었다.<br>
      → <b>형식적 자유는 있지만 진정한 해방은 아님</b>
    </div>` },

    { icon: "⚙️", title: "자본주의와 사회적 반자유", html: `
    <table class="comp-table">
      <tr><th>개념</th><th class="th-red">정의</th></tr>
      <tr><td><b>착취</b></td><td>노동의 결실을 타인이 소유 — <b>노동시간과 노동강도</b>를 올리는 방식</td></tr>
      <tr><td><b>사물화</b></td><td>인간을 노동력이라는 상품으로 여김 — <b>인간 = 노동력 = 상품</b></td></tr>
      <tr><td><b>소외</b></td><td>인간이 자신의 노동생산물·노동과정·동료인간·인간본성으로부터 소외 되는것</td></tr>
    </table>
        <div class="sub">소외의 유형</div>
    <table class="comp-table">
      <tr><th>소외 유형</th><th class="th-red">구체적 내용</th></tr>
      <tr><td><b>노동 생산물</b>으로부터의 소외</td><td>내가 지은 아파트인데 거기서 살 수 없음</td></tr>
      <tr><td><b>노동 과정</b>으로부터의 소외</td><td>무엇을, 어떻게, 얼마나 만들지 노동자가 결정하지 못함</td></tr>
      <tr><td><b>동료 인간</b>으로부터의 소외</td><td>동료는 함께하는 사람이 아니라 경쟁자</td></tr>
      <tr><td><b>인간 본성</b>으로부터의 소외</td><td>회사에서 삶의 의미를 찾지 못하고 퇴근 이후에만 의미를 찾음</td></tr>
    </table>
    <div class="hbox hbox-yellow">🎬 <b>찰리 채플린 〈모던타임즈〉(1936):</b> "공장에서는 기계가 인간을 이용한다."<br>
      →기계의 속도를 조종하는 것은 사장의 지시를 받은 중간 관리자 → 노동자가 자유롭게 살수 있느냐 없느냐는 자본가이 관계에 놓여 있는 문제</b><br><br>
    🏭 <b>한국의 UPH 시스템</b>: 시간당 처리 단위 실시간 측정 → 수치 하락 시 즉각 통제 → <b>현대판 모던타임즈</b></div>` },

    { icon: "💰", title: "돈과 자유의 관계", html: `
    <div class="sub">1) 돈이 많다고 자유로워질 수 있을까?</div>
    <ul class="pts red">
      <li><b>많이 소비하려면 많이 노동해야 함</b> → 오히려 더 부자유</li>
    </ul>
    <div class="sub">2) 노동할 필요가 없으면 자유로워질까?</div>
    <ul class="pts red">
      <li>의미 있는 인간적 관계가 사라짐</li>
      <li><b>활동적 삶(vita activa)의 중지</b> → 진정한 자유가 아님</li>
    </ul>
    <div class="hbox hbox-blue">💡 노동·작업·행위 : 내가 무언갈 해야지만 인간과 인간 사이의 관계가 형성된다.</div>` },

    { icon: "💀", title: "네크로필리아(necrophilia)", html: `
    <div style="display:flex;flex-direction:column;align-items:center;gap:4px;margin:12px 0">
      <div style="width:20%;background:#1d4ed8;border-radius:6px;padding:8px 0;text-align:center;font-weight:900;color:#fff;position:relative">
        物神
        <span style="position:absolute;left:105%;top:50%;transform:translateY(-50%);white-space:nowrap;color:#1d4ed8;font-weight:700;font-size:0.85em">- - 돈</span>
      </div>
      <div style="width:30%;background:#93c5fd;border-radius:6px;padding:10px 0;text-align:center;font-weight:700;color:#1e40af">자본가</div>
      <div style="width:50%;background:#bfdbfe;border-radius:6px;padding:10px 0;text-align:center;font-weight:700;color:#1e40af">정치가</div>
      <div style="width:70%;background:#dbeafe;border-radius:6px;padding:12px 0;text-align:center;font-weight:700;color:#1e40af">노동자</div>
    </div>
    <div class="hbox hbox-blue">
      자본가나 노동자나 인간적 소외는 동일하게 느낀다.<br>
      모두가 죽어 있는 것(돈)을 사랑하는 네크로필리아(necrophilia, 시체애호가)가 된다.<br>
      이러한 사회관계가 계속되는 한 인간은 진정으로 자유로울 수 없다.<br><br>
      <b>• 네크로필리아:</b> (생명이 없는 돈을 사랑하는 인간)
    </div>` },

    { icon: "📂", title: "4. 사회복지실천과 자유", html: `
    <table class="comp-table">
      <tr><th>구분</th><th class="th-blue">개인적 자유를 위한 실천</th><th class="th-green">사회적 자유를 위한 실천</th></tr>
      <tr><td><b>핵심 질문</b></td><td>어떻게 대상을 자유롭게 할까?</td><td>어떻게 함께 자유로워질 수 있을까?</td></tr>
      <tr><td><b>목표</b></td><td>개인의 자원·능력·역량 증진</td><td>관계와 구조의 변화</td></tr>
      <tr><td><b>핵심</b></td><td>자기결정과 자율성</td><td>권리와 권력</td></tr>
      <tr><td><b>방식</b></td><td>효율적인 전달 및 배분</td><td>동등한 대화와 참여</td></tr>
    </table>` },

    { icon: "🔍", title: "자유를 위한 사회복지실천 1: 비판적 세상읽기", html: `
    <div class="hbox hbox-yellow">"자신이 자유롭다고 오해하는 사람보다 더 절망적으로 노예 상태에 있는 사람은 없다."<br>— <b>괴테</b> (Goethe, 1749-1832)</div>
    <div class="sub">우리가 사는 세상의 부당한 질서의 특징</div>
    <table class="comp-table">
      <tr><th>문제</th><th class="th-red">내용</th></tr>
      <tr><td>① <b>자유의 공포</b></td><td>지배 질서에 저항하거나 스스로 윤리 법칙을 세우는 것이 두렵고 부담됨</td></tr>
      <tr><td>② <b>침묵의 문화</b></td><td>자유의 공포로 인해 공동체 전체에 침묵이 확산됨</td></tr>
      <tr><td>③ <b>수평적 폭력</b></td><td>구조를 바꾸는 대신, 옆의 동료·약자에게 폭력을 행사하는 방식으로 분출</td></tr>
    </table>
    <div class="hbox hbox-blue">→ 끊임없이 세상의 부당한 질서에 대해 <b>질문하고 성찰</b>해야 함</div>` },

    { icon: "🌹", title: "자유를 위한 사회복지실천 2: 함께 세상만들기", html: `
    <div class="hbox hbox-green"><b>인간다움 = 자유</b></div>
    <table class="comp-table">
      <tr><th>요소</th><th class="th-blue">내용</th></tr>
      <tr><td>🍞 <b>빵</b></td><td>생존을 위한 물질적 필요 — 소득, 교육, 의료, 주거, 고용</td></tr>
      <tr><td>🌹 <b>장미</b></td><td>의미와 실존을 위한 필요 — 존엄, 존중, 인정</td></tr>
      <tr><td>✊ <b>권력</b></td><td>빵과 장미는 그냥 주어지는 것이 아니라 <b>권력을 통해 쟁취</b>해야 함</td></tr>
    </table>
    <div class="flow">
      <span class="flow-item">🍞 빵 (생존·물질)</span>
      <span class="flow-arrow">+</span>
      <span class="flow-item">🌹 장미 (의미·존엄)</span>
      <span class="flow-arrow">▶</span>
      <span class="flow-item">✊ 권력으로 쟁취</span>
      <span class="flow-arrow">▶</span>
      <span class="flow-item">인간다움 = 자유</span>
    </div>` },

    { icon: "✅", title: "7강 핵심 요약", html: `
    <ul class="star-list">
      <li>비자유의 두 상태: <b>강제</b>(하기 싫은 것 강요) + <b>억압</b>(하고 싶은 것 못 함)</li>
      <li>소극적 자유: <b>무언가로부터의 자유</b> (외부 제약·구속의 부재)</li>
      <li>적극적 자유: <b>무언가를 할 수 있는 자유</b> (자율적 지배·자아실현)</li>
      <li>개인적 자유: 원자적 개인, 자기결정·자율성, 장해물=타자·국가, 자유권+(약한)정치권</li>
      <li>사회적 자유: 관계 속 개인, 연대·상호의존, 장해물=부당한 질서(시장), 사회권 포함</li>
      <li>계약의 자유·직업선택의 자유 = <b>형식적 자유</b>일 뿐. 진정한 해방이 아님 (마르크스 비판)</li>
      <li>자본주의 반자유 3가지: <b>착취·사물화·소외</b></li>
      <li>소외의 4가지: 노동생산물 / 노동과정 / 동료인간 / 인간본성으로부터의 소외</li>
      <li>네크로필리아: 죽은 것(돈)을 사랑하는 인간 — 자본가도 노동자도 동일하게 소외됨</li>
      <li>자유를 위한 사회복지실천 1: <b>비판적 세상읽기</b> (자유의 공포·침묵의 문화·수평적 폭력 극복)</li>
      <li>자유를 위한 사회복지실천 2: <b>함께 세상만들기</b> (빵+장미를 권력으로 쟁취)</li>
    </ul>` },

  ]
},
{ num: "8강", name: "사회복지와 평등", icon: "⚖️",
  cards: [

    /* ── 섹션 구분 ── */
    { icon: "📂", title: "1. 평등의 기본 의미", html: `` },

    { icon: "🌐", title: "모든 인간은 평등한가?", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">평등은 관점에 따라 의미가 달라지는 <b>사회적·정치적 구성물</b>이다.</div>
      <table class="comp-table">
        <tr><th>관점</th><th class="th-blue">내용</th></tr>
        <tr><td>규범적 주장</td><td>모든 인간은 평등<b>해야만 한다</b></td></tr>
        <tr><td>자연적 사실</td><td>신체·정신적으로 서로 다르게 태어남 → 자연적 불평등</td></tr>
        <tr><td>사회적 현실</td><td>부유한 집 vs 가난한 집 → 태어날 때부터 다른 조건</td></tr>
        <tr><td>사회적 지향</td><td>시민을 다루는 방식에 있어서는 평등해야 한다</td></tr>
      </table>
      <div class="hbox hbox-yellow">⚠️ 여성 참정권 부정 근거 사례: <br>
        "여성의 뇌가 남성보다 10% 작다"(자연적 사실) / "역사의 위인은 다 남자"(사회적 현실)<br>
        → <b>자연적 사실도 해석의 문제</b>임을 보여주는 연습문제 사례
      </div>
      <ul class="star-list">
        <li>인간의 (불)평등 판단은 그 시대 사회 구성원들의 <b>해석과 창조의 결과물</b></li>
      </ul>
    ` },

    { icon: "🏗️", title: "사회적 구성물로서의 평등", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-purple">
        인간은 특정한 자연과 역사적 현실의 규율 속에 살아가지만,<br>
        동시에 자연을 <b>새롭게 해석</b>하고 역사를 <b>창조</b>하는 능력도 가지고 있다.
      </div>
      <ul class="pts">
        <li>인간은 세상 질서에 <b>순응</b>하는 존재이자 세상을 <b>바꾸는</b> 존재</li>
        <li>문화를 만들고, 자연을 변화시키고, 새로운 역사를 창조함</li>
        <li>→ 평등의 의미도 <b>시대마다 달라지는</b> 이유</li>
      </ul>
    ` },

    { icon: "📋", title: "평등의 4가지 형태", html: `
      <table class="comp-table">
        <tr><th>유형</th><th class="th-blue">내용</th></tr>
        <tr><td>법적 평등</td><td>동일한 사건에 동일한 처분 / 법 앞에 평등</td></tr>
        <tr><td>정치적 평등</td><td>통치에 참여할 수 있는 평등한 권리 (선거권·투표권)</td></tr>
        <tr><td>경제적 평등</td><td>완전한 평등은 아니어도 <b>불평등 완화</b>를 지향</td></tr>
        <tr><td>사회적 평등</td><td>어떠한 지위든 <b>시민으로서 평등한 관계</b> 보장 (관계의 평등)</td></tr>
      </table>
      <ul class="pts green">
        <li>사회적 평등: 인종·종교·직업이 달라도 시민의 지위에서 평등 → 고유성을 이유로 <b>차별받아서는 안 된다</b></li>
      </ul>
    ` },

    { icon: "⚖️", title: "무엇을 평등하게 분배할 것인가?", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">내용</th><th>성격</th></tr>
        <tr><td>형식의 평등</td><td>법적 조력·1인 1표 등 형식적 권리</td><td>가장 기본</td></tr>
        <tr><td>기회의 평등</td><td>똑같은 출발선에서 출발할 권리</td><td>자유주의적</td></tr>
        <tr><td>조건의 평등</td><td>출발 조건(운동화·체력 등)까지 맞춰주는 평등</td><td>기회 이상</td></tr>
        <tr><td>결과의 평등</td><td>구조적 이유의 나쁜 결과 시 최소한의 선 보장</td><td>복지국가 지향</td></tr>
        <tr><td><b>권력의 평등</b></td><td>무엇을 어떻게 나눌지 <b>결정하는 권한</b>의 평등</td><td>⭐ 가장 핵심</td></tr>
      </table>
      <div class="hbox hbox-red"><b>권력의 평등이 가장 핵심</b>: 무엇을 나눌지보다, <b>어떻게 나눌지를 결정하는 결정권</b>을 평등하게 나누는 것이 진정한 평등</div>
      <div class="flow">
        <span class="flow-item">기회·형식 평등 우세</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">자유주의·신자유주의 경쟁 사회</span>
      </div>
      <div class="flow">
        <span class="flow-item">조건·결과 평등 우세</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">복지국가 형태</span>
      </div>
    ` },

    /* ── 섹션 구분 ── */
    { icon: "📂", title: "2. 평등의 간략한 역사", html: `` },

    { icon: "🏛️", title: "고대 — 자연적 불평등", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">"인간은 서로 다른 덕성과 능력을 가지고 태어난다" → 자연적 불평등 → 자연적 권위</div>
      <ul class="pts">
        <li>플라톤·아리스토텔레스: 태어나면서부터 능력이 다름</li>
        <li>더 탁월한 덕성을 가진 사람이 그렇지 못한 사람을 <b>지배·통치하는 것이 당연</b></li>
      </ul>
      <div class="sub">플라톤의 이상국가</div>
      <table class="comp-table">
        <tr><th>계급</th><th class="th-purple">덕성</th><th class="th-blue">역할</th></tr>
        <tr><td>철학자</td><td>지혜</td><td>통치</td></tr>
        <tr><td>전사 (수호자)</td><td>용기</td><td>수호</td></tr>
        <tr><td>생산자</td><td>절제</td><td>생산</td></tr>
      </table>
      <ul class="pts yellow">
        <li>각자 자기 일을 하며 조화를 이룰 때 → <b>정의로운 이상 국가</b></li>
        <li>불평등을 억지로 평등하게 만드는 것 = 자연 법칙에 어긋남</li>
      </ul>
    ` },

    { icon: "✝️", title: "중세 — 자연적 평등의 시작", html: `
      <div class="hbox hbox-green">"모든 인간은 신의 형상대로 창조되었다" / "모두가 동등한 하나님의 자녀"</div>
      <ul class="pts green">
        <li>기독교 문화: 왕이든 가난한 자든 신의 형상으로 <b>동등하게 창조됨</b></li>
        <li>돌아온 탕자 비유: 방탕한 막내도 성실한 큰아들도 <b>모두 다 똑같은 아버지의 아들</b> → 자연적 평등의 씨앗</li>
        <li>그러나 현실: 중세 봉건 신분 질서 속에서 <b>현실적 불평등은 지속</b></li>
      </ul>
    ` },

    { icon: "🗽", title: "근대 — 인간은 평등하게 태어난다", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">"인간은 평등하게 태어난다" → 자연적 평등 + 정치적 평등</div>
      <table class="comp-table">
        <tr><th>학자</th><th class="th-blue">핵심 주장</th></tr>
        <tr><td>홉스 (1588–1679)</td><td>"모든 인간은 죽음을 혐오한다" → 생존에 있어 평등</td></tr>
        <tr><td>로크 (1632–1704)</td><td>"모든 인간은 자연권을 <b>평등하게</b> 지닌다"</td></tr>
        <tr><td>루소 (1712–1778)</td><td>"인간은 자유롭게 태어났으나 모든 곳에서 사슬에 매여 있다"</td></tr>
      </table>
      <div class="flow">
        <span class="flow-item">자연적 평등</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">평등한 인간</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">정치적 평등</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">평등한 시민</span>
      </div>
    ` },

    { icon: "📜", title: "근대 이후 — 시민권의 단계적 확장", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-yellow">프랑스 혁명(1789): 바스티유 감옥 습격 / <b>인간과 시민의 권리 선언</b><br>
        부르주아 남성 → 노동자·여성·흑인으로 점차 확장
      </div>
      <table class="comp-table">
        <tr><th>시기</th><th class="th-blue">권리</th><th>내용</th></tr>
        <tr><td>18세기</td><td>Civil rights (공민권·자유권)</td><td>법 앞의 평등, 신체의 자유</td></tr>
        <tr><td>19세기</td><td>Political rights (정치권)</td><td>선거권, 피선거권</td></tr>
        <tr><td>20세기</td><td>Social rights (사회권)</td><td>교육·의료·주거·소득 등</td></tr>
      </table>
      <div class="flow">
        <span class="flow-item">자유권</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">정치권</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item badge badge-blue">사회권 ★</span>
      </div>
    ` },

    /* ── 섹션 구분 ── */
    { icon: "📂", title: "3. 평등과 복지국가", html: `` },

    { icon: "📊", title: "소수파 보고서와 비어트리스 웹 (1858–1943)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-green">
        "남녀 모두와 모든 계급에게 동일하게 개방된 문명화된 삶을 위한<br>
        <b>국민 최저선(national minimum)</b>을 확보해야 한다."
      </div>
      <ul class="star-list">
        <li>모두에게·모든 계급에게 → <b>평등 사상</b>이 복지국가의 출발점</li>
        <li>국민 최저선: 인간다운 삶을 위한 <b>최소한의 것을 모두에게 평등하게 보장</b></li>
      </ul>
    ` },

    { icon: "🏥", title: "베버리지 리포트 — 5대 사회악과 대응", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">비어트리스 웹의 사상을 <b>더 구체적·체계적으로 발전</b>시킨 보고서</div>
      <table class="comp-table">
        <tr><th>사회악</th><th class="th-red">영어</th><th class="th-blue">대응 정책</th></tr>
        <tr><td>결핍</td><td>WANT</td><td>소득 보장</td></tr>
        <tr><td>질병</td><td>DISEASE</td><td>의료</td></tr>
        <tr><td>무지</td><td>IGNORANCE</td><td>교육</td></tr>
        <tr><td>불결</td><td>SQUALOR</td><td>주거</td></tr>
        <tr><td>나태</td><td>IDLENESS</td><td>고용</td></tr>
      </table>
      <ul class="pts purple">
        <li>5가지 사회적 위험 = <b>사회적 책임</b> → 국가가 나서서 보장</li>
        <li>공동체에 속한 <b>누구나</b> 이러한 위험으로부터 보호받을 권리 있음</li>
      </ul>
    ` },

    { icon: "📈", title: "피케티의 소유 분배 통계 분석 (1780–2020)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>시기</th><th class="th-red">상위 10%</th><th class="th-blue">중위 40%</th><th class="th-green">하위 50%</th></tr>
        <tr><td>1780년대 (혁명 이전)</td><td>~80%</td><td>~15%</td><td>거의 0%</td></tr>
        <tr><td>1940–1980년대 (복지국가 전성기)</td><td>감소</td><td>~40% 증가</td><td>소폭 증가</td></tr>
        <tr><td>1980년대 이후 (신자유주의)</td><td>다시 증가</td><td>감소</td><td>다시 감소</td></tr>
      </table>
      <ul class="pts red">
        <li>복지국가 전성기: 영국 대처·미국 레이건 이전까지 <b>불평등 완화</b></li>
        <li>1980년대 이후 신자유주의 → 공기업 매각·복지 예산 삭감 → <b>다시 불평등 심화</b></li>
      </ul>
      <div class="sub">복지국가의 두 가지 불평등 완화 효과</div>
      <div class="badge-row">
        <span class="badge badge-blue">① 조세 정책 효과: 누진세 → 직접 분배 조정</span>
        <span class="badge badge-green">② 사회 정책 효과: 무상교육·의료보험 → 계층 이동 가능성 확대</span>
      </div>
    ` },

    { icon: "🔄", title: "복지국가와 불평등 완화 메커니즘", html: `
  <div style="display:grid;grid-template-columns:1fr 1fr auto;margin:10px 0 4px;gap:0">

      <div style="grid-area:1/1/4/2;background:var(--c1l);border:2.5px solid var(--c1);border-radius:20px;padding:14px 10px;display:flex;flex-direction:column;align-items:center;gap:5px">
        <div style="background:#fff;border-radius:30px;padding:8px 8px;font-weight:700;color:var(--c1);font-size:.86em;width:100%;text-align:center">시장에 따른 분배</div>
        <div style="width:28px;height:28px;background:var(--c1);border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:1em;flex-shrink:0">▼</div>
        <div style="background:#fff;border-radius:30px;padding:8px 8px;font-weight:700;color:var(--c1);font-size:.86em;width:100%;text-align:center">불평등한 분배</div>
      </div>

      <div style="grid-area:1/2/2/3;min-height:38px"></div>

      <div style="grid-area:2/2/3/3;display:flex;align-items:center;padding:0 0 0 6px">
        <span style="color:var(--c1);font-size:.9em;flex-shrink:0">◂</span>
        <span style="display:block;flex:1;height:0;border-top:1.5px dashed var(--c1)"></span>
        <span style="font-size:.73em;line-height:1.3;padding-left:5px;flex-shrink:0">조세정책을<br>통한 개입</span>
      </div>

      <div style="grid-area:3/2/4/3;min-height:38px"></div>

      <div style="grid-area:2/3/5/4;border-top:2px dashed var(--c1);border-right:2px dashed var(--c1);border-bottom:2px dashed var(--c1);border-radius:0 8px 8px 0;padding:4px 7px;display:flex;align-items:center;justify-content:center;margin-left:5px;min-width:46px">
        <span style="font-size:.7em;font-weight:700;color:var(--c1);line-height:1.4;text-align:center">정부에<br>의한<br>(재)분배</span>
      </div>

      <div style="grid-area:4/1/5/2;text-align:center;font-size:1.5em;color:var(--c1);opacity:.3;line-height:1.6">↓</div>

      <div style="grid-area:4/2/5/3;display:flex;align-items:center;padding:0 0 0 6px">
        <span style="color:var(--c1);font-size:.9em;flex-shrink:0">◂</span>
        <span style="display:block;flex:1;height:0;border-top:1.5px dashed var(--c1)"></span>
        <span style="font-size:.73em;line-height:1.3;padding-left:5px;flex-shrink:0">복지정책을<br>통한 개입</span>
      </div>

      <div style="grid-area:5/1/6/2;padding-top:6px;text-align:center">
        <span style="border:2.5px solid var(--c1);border-radius:8px;padding:6px 14px;font-weight:900;color:var(--c1);font-size:.9em;display:inline-block">｢ 불평등 완화 ｣</span>
      </div>

    </div>
      <ul class="pts">
        <li>시장에만 맡기면: 노동 능력에 따라 소득 결정 → 자연스러운 불평등 발생</li>
        <li>정부 1차 개입: <b>누진세</b> 등 조세 정책</li>
        <li>정부 2차 개입: <b>복지 정책</b>으로 재분배</li>
      </ul>
    ` },

    { icon: "💬", title: "피케티의 핵심 주장", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-purple">
        "불평등은 무엇보다 사회적·역사적·정치적 구성물이라는 점이다. 똑같은 경제적·기술적 발전 단계일지라도 소유 체계와 경계의 체계, 사회 제도와 정치 제도, 조세 제도와 교육 제도를 만드는 방식은 크게 달라질 수 있다는 뜻이다. 이것은 정치적 선택들이기 때문이다. 여러 사회 집단 간의 권력 관계와 다양한 체계관 간의 권력관계에 의해 좌우되는 이 선택들은 사회와 시대에 따라 극도로 다른 양상을 보이는 불평등의 수준과 구조를 만들어낸다."
        <br>— 토마 피케티 (1971~ ), 『평등의 짧은 역사』
      </div>
      <ul class="star-list">
        <li>불평등의 수준과 구조는 <b>권력 관계와 사회적 선택의 결과</b> → 바꿀 수 있다</li>
      </ul>
    ` },

    { icon: "🏛️", title: "윤리관에 따른 복지국가 모델 비교", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>윤리관</th><th class="th-blue">지향 평등</th><th class="th-green">복지국가 모델</th><th>성격</th></tr>
        <tr><td>경쟁·근면·자립·자조</td><td>기회의 평등 + 형식의 평등</td><td>잔여적 복지국가</td><td>시혜와 자선</td></tr>
        <tr><td>연대·협동·권리</td><td>조건의 평등 + 결과의 평등</td><td>제도적 복지국가</td><td>평등한 권리</td></tr>
      </table>
      <div class="hbox hbox-yellow">
        <b>잔여적</b>: 기회를 줬는데도 가난하면 → 개인 책임 → "그래도 불쌍하니까" 최소한만 지원<br>
        <b>제도적</b>: 가난은 사회 구조의 결과 → 사회적 책임 → 조건·결과까지 평등 보장
      </div>
    ` },

    /* ── 섹션 구분 ── */
    { icon: "📂", title: "4. 사회복지실천과 평등", html: `` },

    { icon: "🌹", title: "권리와 권력의 평등 — 빵과 장미", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-green">
        기회의 평등이냐 결과의 평등이냐 논쟁보다 더 근본적인 것:<br>
        <b>권리를 평등하게 나누고, 권력을 평등하게 나누는 것</b>
      </div>
      <table class="comp-table">
        <tr><th>상징</th><th class="th-blue">내용</th></tr>
        <tr><td>🍞 빵</td><td>소득·교육·의료·주거·고용 = 먹고사는 문제</td></tr>
        <tr><td>🌹 장미</td><td>존엄·존중·인정 = 인간으로서의 품위</td></tr>
      </table>
      <ul class="star-list">
        <li>사회복지 실천에서 평등의 가치: <b>빵(생존) + 장미(존엄)</b> 모두 <b>권리</b>로 보장</li>
        <li>자선이 아닌 <b>권리</b>로 요구하고 분배에 참여</li>
      </ul>
    ` },

    { icon: "🏘️", title: "평등한 대화와 커뮤니티 센터", html: `
      <div class="hbox hbox-blue">권리와 권력의 평등은 <b>평등한 대화를 통한 공동 성찰</b>로 얻을 수 있다</div>
      <ul class="pts purple">
        <li>평등하게 대화하며 세상을 읽고, 더 나은 세상을 함께 상상하는 과정 자체가 <b>권리·권력을 나누는 출발</b></li>
        <li>케어(Care) 센터가 아닌 → <b>커뮤니티(Community) 센터</b>에서 평등한 대화 실현</li>
      </ul>
      <div class="sub">차·편·광 — 커뮤니티 센터의 성격</div>
      <div class="hbox hbox-yellow"><b>차이가 편안하게 드러나는 광장</b></div>
      <table class="comp-table">
        <tr><th>기능</th><th class="th-blue">내용</th></tr>
        <tr><td>배고프지 않은 공동체에 대한 상상</td><td>빵의 평등한 분배</td></tr>
        <tr><td>누구나 당당할 수 있는 공동체를 위한 참여</td><td>장미의 권리</td></tr>
      </table>
    ` },

    { icon: "🤝", title: "사회적 우정의 윤리", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-purple">사회복지 실천의 핵심 윤리: <b>사회적 우정(Social Friendship)</b></div>
      <table class="comp-table">
        <tr><th>우정의 요소</th><th class="th-blue">설명</th><th class="th-red">반대 개념</th></tr>
        <tr><td>호의</td><td>상대방에 대한 좋은 마음</td><td>—</td></tr>
        <tr><td>평등</td><td>위아래 없는 동등한 관계</td><td>허구적 관용 (우월자의 자선)</td></tr>
        <tr><td>소금 한 가마니</td><td>충분한 시간 동안 쌓이는 대화</td><td>반(反)대화</td></tr>
        <tr><td>공동체</td><td>더 나은 공동체를 향한 공동의 상상과 참여</td><td>부당한 질서</td></tr>
      </table>
      <div class="hbox hbox-red"><b>허구적 관용</b>: 자신이 우월하다고 여기며 베푸는 자선 = 진정한 우정이 아님</div>
      <ul class="star-list">
        <li>사회적 우정: 평등한 동료들이 <b>배고프지 않은 공동체를 향해</b> 함께 대화하고 실천할 때 형성</li>
        <li>부당한 질서에 맞서는 공동체적 대화 → <b>사회복지 실천의 핵심 방향</b></li>
      </ul>
    ` },

    /* ── 핵심 요약 ── */
    { icon: "✅", title: "8강 핵심 요약", html: `
      <span class="kichul">⭐ 연습문제</span>
      <ul class="star-list">
        <li>평등은 자연적 사실이 아닌 <b>사회적·정치적 구성물</b> — 시대마다 다르게 해석됨</li>
        <li>평등의 형태: 법적·정치적·경제적·사회적 평등</li>
        <li>분배의 평등: 형식 → 기회 → 조건 → 결과 → <b>권력(가장 핵심)</b></li>
        <li>평등의 역사: 고대(자연적 불평등) → 중세(자연적 평등의 씨앗) → 근대(인간·시민의 평등) → 현대(사회권까지 확장)</li>
        <li>복지국가의 출발: 비어트리스 웹의 <b>국민 최저선</b> + 베버리지 5대 사회악 대응</li>
        <li>복지국가: 조세정책·복지정책으로 <b>불평등 완화</b> (1980년대 신자유주의 이후 다시 심화)</li>
        <li>윤리관 차이: 경쟁·자립 → <b>잔여적 복지(시혜)</b> / 연대·권리 → <b>제도적 복지(평등한 권리)</b></li>
        <li>사회복지 실천의 평등: <b>빵(생존) + 장미(존엄)</b> 모두 권리로 요구하고 참여하는 것</li>
        <li>사회적 우정의 윤리: 호의 + 평등 + 충분한 대화 + 공동체 상상 → <b>평등한 사회복지 실천의 핵심</b></li>
      </ul>
    ` },

  ]
},
{ num: "9강", name: "사회복지와 정의", icon: "⚖️",
  cards: [
    { icon: "📂", title: "1. 정의의 기본 의미", html: `
      <div class="hbox hbox-blue"><b>정의(justice) = "옳음(올바름)"</b><br>특히 <b>보상과 처벌의 배분</b>에 관한 도덕적 판단</div>
    ` },
    { icon: "⚖️", title: "정의(Justice)란 무엇인가?", html: `
      <ul class="pts">
        <li>무언가를 잘했으면 합당한 보상을, 잘못했으면 합당한 처벌을</li>
        <li>정의로운 사람 = 올바른 사람</li>
        <li>정의로운 행위 = 올바른 행위</li>
        <li>정의로운 사회 = 올바른 사회</li>
        <li>영장류 실험 — 원숭이도 같은 작업에 다른 보상이 오면 분노 → 올바름에 대한 인식은 인류 역사의 시작부터 존재</li>
      </ul>
    ` },
    { icon: "🗡️", title: "정의의 여신 — Iustitia", html: `
      <table class="comp-table">
        <tr><th>상징</th><th class="th-blue">의미</th></tr>
        <tr><td>칼</td><td>엄격함</td></tr>
        <tr><td>저울</td><td>형평·공평·공정</td></tr>
        <tr><td>안대</td><td>편견 없이 공정하게 판단 (친소 관계에 흔들리지 않음)</td></tr>
      </table>
      <ul class="pts" style="margin-top:8px">
        <li>라틴어 Iustitia → 영어 Justice로 변형</li>
        <li>유스티아누스 1세(527~565): "정의란, 각자에게 마땅히 받아야 할 것을 주는 것이다."</li>
        <li>정의는 <b>법(jus = law)</b>과 <b>권리(jus = right)</b> 두 가지 의미 모두 포함</li>
      </ul>
    ` },
    { icon: "❓", title: "★ 정의의 핵심 질문", html: `
      <div class="hbox hbox-yellow"><b>누가, 무엇을, 어떤 기준에 따라 가질 것인가?</b></div>
    ` },
    { icon: "🔍", title: "★ Concept(개념) vs. Conception(관점)", html: `
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">내용</th><th>예시</th></tr>
        <tr><td><b>Concept (개념)</b></td><td>정의 그 자체의 의미</td><td>정의 = "옳음" → 누구나 동의</td></tr>
        <tr><td><b>Conception (관점)</b></td><td>정의에 대한 견해</td><td>"무엇이 옳은가?" → 사람마다 다름</td></tr>
      </table>
      <ul class="pts" style="margin-top:8px">
        <li>개념: "사회복지는 위험에 대응하는 것"</li>
        <li>관점: "불쌍한 사람 도와주는 것" vs. "불쌍한 사람이 생기지 않는 공동체를 만드는 것"</li>
      </ul>
      <div class="hbox hbox-yellow" style="margin-top:8px">정의의 관점(정의관) 두 가지 대표적 견해<br>① <b>자격(merit)에 따라</b> 나누는 것이 올바르다<br>② <b>필요(needs)에 따라</b> 나누는 것이 올바르다<br>→ 둘 중 뭐가 옳은지는 <b>맥락</b>을 봐야 판단 가능</div>
    ` },
    { icon: "📂", title: "2. 자격에 따라 나누자", html: `
      <div class="hbox hbox-blue">나의 <b>능력</b>과 <b>노력</b>에 따라 무언가를 가질 자격이 생긴다</div>
      <ul class="pts" style="margin-top:8px">
        <li>열심히 일한 사람이 가져야 한다</li>
        <li>기여한 사람이 가져야 한다</li>
        <li>뛰어난 사람이 가져야 한다</li>
      </ul>
      <div class="sub">자격의 논리 구조</div>
      <div class="flow">
        <span class="flow-item">나의 신체</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">나의 노동 투입</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">나의 능력 + 노력</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">자격(merit) 발생</span>
      </div>
    ` },
    { icon: "🔑", title: "★ 존 로크(John Locke, 1632~1704)의 소유권론", html: `
      <ul class="pts">
        <li>인간은 태어날 때 아무것도 가지고 태어나지 않음</li>
        <li><b>자기소유(신체)</b> → 노동 투입 → <b>사물에 대한 소유 발생</b></li>
        <li>내 신체는 오로지 나의 것 → 내 신체를 통한 노동의 결과도 내 것</li>
        <li>이 논리가 자격에 따라 나누는 것이 올바르다는 주장의 철학적 기반</li>
      </ul>
    ` },
    { icon: "🏛️", title: "★ 로버트 노직(Robert Nozick, 1938~2002)의 자격 이론", html: `
      <div class="hbox hbox-blue">"어떤 분배가 정의로운가는 이 분배가 <b>어떻게 이루어졌는가</b>에 달려 있다."</div>
      <ul class="pts" style="margin-top:8px">
        <li><b>취득에서의 정의</b>: 처음 어떻게 가지게 되었는가</li>
        <li><b>이전에서의 정의</b>: 어떻게 주고받았는가</li>
        <li><b>역사적 부정의의 교정</b>: 잘못된 취득·이전은 교정되어야 함</li>
      </ul>
      <div class="hbox hbox-yellow" style="margin-top:8px">→ 과정이 공정했다면 결과의 불평등도 정당하다</div>
    ` },
    { icon: "📏", title: "★ 로크적 단서 (Lockean Proviso) — \"enough and as good\"", html: `
      <table class="comp-table">
        <tr><th>조건</th><th class="th-blue">내용</th></tr>
        <tr><td><b>enough</b> (충분히)</td><td>내가 가져가고도 다른 사람이 가질 수 있는 것이 충분히 남아 있어야 한다</td></tr>
        <tr><td><b>as good</b> (그만큼 좋은)</td><td>내가 가져감으로써 다른 사람의 처지가 더 나빠지지 않아야 한다</td></tr>
      </table>
      <ul class="pts" style="margin-top:8px">
        <li>로크·노직 모두 다른 사람을 해치면서 마구잡이로 부를 축적하는 것에는 찬성하지 않음</li>
        <li>단, 이 기준을 충족해서 얻은 것은 <b>절대적으로 나의 것</b></li>
      </ul>
      <ul class="pts red" style="margin-top:8px">
        <li>정부가 세금으로 떼가는 것 → <b>올바르지 않다</b></li>
        <li>어려운 처지의 사람을 도우라고 법적으로 강제하는 것 → <b>올바르지 않다</b></li>
      </ul>
    ` },
    { icon: "🏆", title: "★ 능력주의(meritocracy)와 정의", html: `
      <div class="flow" style="flex-wrap:wrap">
        <span class="flow-item">기회의 평등</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">자격(merit)에 따라</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">불평등한 결과</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">능력주의(meritocracy)</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">공정한 절차 ≒ 정의</span>
      </div>
      <ul class="pts" style="margin-top:8px">
        <li>규칙만 지킨다면 불평등한 결과도 <b>정의로운 것</b></li>
        <li>결과가 아닌 <b>과정·절차의 공정함</b>이 핵심</li>
        <li>자격에 따라 나누는 것 = <b>기회의 평등</b>과 항상 연결됨</li>
        <li>한국 사회에서 '공정'이 중요한 가치로 부상 → 그 안에는 <b>기회의 평등 + 자격에 따른 분배</b>라는 특정 정의관이 담겨 있음</li>
      </ul>
      <div class="sub" style="margin-top:8px">능력주의의 맹점</div>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">내용</th></tr>
        <tr><td>장점</td><td>불평등한 결과를 정당화할 수 있음 (절차가 공정했으니까)</td></tr>
        <tr><td>단점</td><td>올바르지 않은 불평등까지 정당화할 위험</td></tr>
      </table>
      <ul class="pts red" style="margin-top:8px">
        <li>타고난 신체·정신적 차이</li>
        <li>성장 환경의 차이</li>
        <li>태어날 때 어떤 가정(수저)인가의 차이</li>
      </ul>
      <div class="hbox hbox-yellow" style="margin-top:8px">★ 공정한 기회의 평등이 진짜 공정하려면 <b>경기장 자체의 조건</b>부터 따져봐야 한다</div>
    ` },
    { icon: "🛡️", title: "자격 관점에서 본 복지", html: `
      <div class="flow" style="flex-wrap:wrap">
        <span class="flow-item">위험</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">개인 → 능력에 따라 대처</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">정의의 요구 ✕</span>
      </div>
      <ul class="pts" style="margin-top:8px">
        <li>위험이 닥쳤을 때 개인·가족의 능력에 따라 결과가 달라짐</li>
        <li>개인의 선택에 따른 위험 → 정의의 요구에 따라 도와줄 의무가 없을 수도 있음</li>
        <li>도움의 성격: <b>동정과 연민, 자선과 시혜</b> — 이것은 <b>정의의 요구가 아님</b> → 즉 권리가 아님</li>
        <li>도움의 주체: 개인 / 단체 / 국가 모두 가능하나 <b>선별적·일방적</b></li>
      </ul>
      <div class="hbox hbox-yellow" style="margin-top:8px">★ 사회복지 제도로는 → <b>선별적·잔여적 복지</b>로 나타남</div>
      <div class="sub" style="margin-top:8px">자격 관점의 두 가지 허들 (비판적 질문)</div>
      <table class="comp-table">
        <tr><th>질문</th><th class="th-blue">내용</th></tr>
        <tr><td>① 위험이 정말 개인의 문제인가?</td><td>사실은 사회적 위험이 아닌가?</td></tr>
        <tr><td>② 능력이 정말 개인·가족만의 것인가?</td><td>사회적 관계와 구조 속에서 만들어진 능력은 아닌가?</td></tr>
      </table>
      <ul class="pts" style="margin-top:8px">
        <li>위험과 능력 모두 <b>큰 구조 속에서만</b> 판단 가능</li>
        <li>→ <b>개인 윤리를 넘어 사회 윤리</b>의 관점이 필요한 이유</li>
      </ul>
    ` },
    { icon: "📂", title: "3. 필요에 따라 나누자", html: `
      <div class="hbox hbox-green">필요(needs) = 인간이라면 누구나 마땅히 가져야 할 <b>기본적인 것</b></div>
    ` },
    { icon: "🔴", title: "★ 마르크스의 필요 원칙 — 《고타강령비판(1875)》", html: `
      <table class="comp-table">
        <tr><th>사회 단계</th><th class="th-blue">원칙</th></tr>
        <tr><td>사회주의 (낮은 단계)</td><td>능력에 따라 일하고, <b>기여에 따라 받는다</b></td></tr>
        <tr><td>공산주의 (높은 단계)</td><td>능력에 따라 일하고, <b>필요에 따라 받는다</b></td></tr>
      </table>
      <ul class="pts" style="margin-top:8px">
        <li>마르크스: 생산력이 충분히 발전하면 필요에 따라 받는 세상이 가능하다고 낙관</li>
      </ul>
    ` },
    { icon: "💡", title: "★ 필요(needs) vs. 선호(preference)·취향(taste)", html: `
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">내용</th></tr>
        <tr><td><b>필요(needs)</b></td><td>인간이라면 누구나 마땅히 가져야 할 기본적인 것</td></tr>
        <tr><td><b>선호·취향</b></td><td>개인의 가치관에 따른 비싼 욕구 (예: 타워팰리스, 고급 레스토랑)</td></tr>
      </table>
      <div class="hbox hbox-yellow" style="margin-top:8px">필요에 따라 나눈다 = 비싼 선호·취향을 다 충족시키는 것이 아님<br>→ 기본적이고 보편적인 필요<b>(national minimum)</b>를 보장하는 것</div>
    ` },
    { icon: "🖼️", title: "돌아온 탕자와 국민 최저선", html: `
      <ul class="pts">
        <li>렘브란트 〈The Return of the Prodigal Son〉</li>
        <li>방탕하다 거지꼴로 돌아온 둘째 아들에게 아버지가 좋은 옷, 가락지, 신발, 송아지 잔치를 베풂</li>
        <li>핵심 메시지: <b>가족 구성원이라면 누구나 최소한의 대우를 받아야 한다</b></li>
        <li>→ 이것이 사회 제도로 자리 잡은 것이 <b>국민 최저선(national minimum)</b></li>
      </ul>
    ` },
    { icon: "🏠", title: "모든 인간이 마땅히 받아야 할 것은?", html: `
      <ul class="pts">
        <li>음식·물</li>
        <li>머리 위의 지붕</li>
        <li>적절한 의료</li>
        <li>육체적·정서적 안정</li>
      </ul>
    ` },
    { icon: "🗽", title: "★ 루즈벨트 대통령의 연두교서(1941) — 4대 자유", html: `
      <table class="comp-table">
        <tr><th>자유</th><th class="th-blue">내용</th></tr>
        <tr><td>언론과 의사표현의 자유</td><td>표현의 자유</td></tr>
        <tr><td>신앙의 자유</td><td>양심의 자유</td></tr>
        <tr><td><b>결핍으로부터의 자유</b></td><td>기본 생활의 보장</td></tr>
        <tr><td><b>공포로부터의 자유</b></td><td>전쟁·범죄로부터의 안전</td></tr>
      </table>
      <ul class="pts" style="margin-top:8px">
        <li>→ 자유주의 관점에서의 기본적 필요</li>
      </ul>
    ` },
    { icon: "📋", title: "★ 베버리지 리포트(1942)와 5대 거악 — 사회권으로서의 필요", html: `
      <table class="comp-table">
        <tr><th>5대 사회악</th><th class="th-red">영어</th><th class="th-green">기본적 필요</th></tr>
        <tr><td><b>결핍</b></td><td>WANT</td><td>소득</td></tr>
        <tr><td><b>무지</b></td><td>IGNORANCE</td><td>교육</td></tr>
        <tr><td><b>질병</b></td><td>DISEASE</td><td>의료</td></tr>
        <tr><td><b>불결</b></td><td>SQUALOR</td><td>주거</td></tr>
        <tr><td><b>나태(실업)</b></td><td>IDLENESS</td><td>고용</td></tr>
      </table>
      <ul class="pts" style="margin-top:8px">
        <li>이 5가지는 <b>개인이 아닌 사회에서 오는 위험</b> → 사회적 책임</li>
        <li><b>기본적 필요 = 권리</b> → 정의의 요구</li>
      </ul>
    ` },
    { icon: "🏗️", title: "필요 관점에서 본 복지", html: `
      <ul class="pts green">
        <li>기본적 필요(소득·의료·교육·주거·고용)를 위협하는 위험 = <b>사회적 댐(복지국가)</b>을 세워 차단</li>
        <li><b>보편적·제도적 사회복지</b></li>
        <li><b>정의의 요구 = 개인의 권리</b>에 기초</li>
      </ul>
    ` },
    { icon: "📂", title: "4. 자본주의 윤리와 정의", html: `
      <div class="hbox hbox-blue"><b>시장에서의 경쟁에 따른 분배</b> → 경제적 불평등 발생<br>능력·자격, 공정한 기회의 평등, 공정한 절차에 의한 결과 → 그 결과로 발생하는 경제적 불평등은 정당화됨</div>
    ` },
    { icon: "🏛️", title: "★ 자본주의 윤리의 4가지 토대", html: `
      <table class="comp-table">
        <tr><th>#</th><th class="th-blue">내용</th><th>배경</th></tr>
        <tr><td>①</td><td><b>나는 생각의 주체</b></td><td>데카르트 "코기토 에르고 숨" — 인간이 신을 대신해 사유</td></tr>
        <tr><td>②</td><td><b>나는 소유의 주체</b></td><td>로크의 소유권론 — 내 노동의 결과는 내 것</td></tr>
        <tr><td>③</td><td><b>이기적이어도 괜찮아</b></td><td>중세의 이타적 윤리에서 이기심의 긍정으로 전환</td></tr>
        <tr><td>④</td><td><b>부자가 천국도 간다</b></td><td>칼뱅의 종교개혁 — 부의 축적이 신의 은총의 증거</td></tr>
      </table>
    ` },
    { icon: "👁️", title: "★ 자본주의와 비인간화 — 두 가지 신화", html: `
      <table class="comp-table">
        <tr><th>신화</th><th class="th-red">상징하는 것</th></tr>
        <tr><td><b>키클롭스</b> (눈이 하나인 거인)</td><td>자본주의는 오로지 <b>돈(이윤)만</b> 본다</td></tr>
        <tr><td><b>프로크루스테스의 침대</b></td><td>인간이 시장의 규칙에 <b>맞춰야</b> 하는 비인간화 — 기계가 사람을 다루는 세상</td></tr>
      </table>
      <ul class="pts" style="margin-top:8px">
        <li>프로크루스테스: 나그네를 침대에 묶고 키가 크면 다리를 자르고, 키가 작으면 잡아당겨 죽인 연쇄살인범 신화</li>
        <li>→ 자본주의는 사람을 시장의 규칙(침대)에 억지로 끼워맞춤</li>
      </ul>
    ` },
    { icon: "🔀", title: "★ 자본주의 속 세 가지 선택지", html: `
      <table class="comp-table">
        <tr><th>선택</th><th class="th-blue">내용</th><th class="th-green">배분 원칙</th></tr>
        <tr><td><b>유지</b></td><td>경쟁·적응 → 체제 유지</td><td>자격에 따라</td></tr>
        <tr><td><b>혁명</b></td><td>자본주의 철폐 (마르크스 공산주의)</td><td>필요에 따라</td></tr>
        <tr><td><b>개혁</b></td><td>인간의 얼굴을 한 자본주의 + 보편적 복지국가</td><td>필요에 따라</td></tr>
      </table>
      <div class="hbox hbox-yellow" style="margin-top:8px"><b>인간의 얼굴을 한 자본주의</b> = 자본주의를 유지하되 보편적 복지국가와 함께 가는 방식 = 필요에 따라 나누는 정의관에 기반</div>
    ` },
    { icon: "⚖️", title: "★ 자격 vs. 필요 — 정의관 종합 비교", html: `
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">자격에 따라 (merit)</th><th class="th-green">필요에 따라 (needs)</th></tr>
        <tr><td>핵심 원리</td><td>내 능력·노력의 결과는 내 것</td><td>인간이라면 기본적 필요가 있다</td></tr>
        <tr><td>이론적 기반</td><td>로크의 소유권론, 노직의 자격 이론</td><td>마르크스, 비어트리스 웹, 베버리지</td></tr>
        <tr><td>불평등 인식</td><td>공정한 절차의 결과 → 정당</td><td>구조적 문제 → 사회적 책임</td></tr>
        <tr><td>복지 성격</td><td>동정·연민·자선·시혜</td><td><b>권리 = 정의의 요구</b></td></tr>
        <tr><td>복지 유형</td><td>잔여적·선별적 복지</td><td><b>보편적·제도적 복지</b></td></tr>
        <tr><td>자본주의 관계</td><td>시장 경쟁 유지</td><td>인간의 얼굴을 한 자본주의</td></tr>
      </table>
    ` },
    { icon: "⭐", title: "9강 핵심 요약", html: `
      <ul class="star-list">
        <li>정의(justice) = <b>옳음</b> — 특히 보상과 처벌의 배분에 관한 도덕적 판단</li>
        <li>유스티아누스: "정의란 <b>각자에게 마땅히 받아야 할 것을 주는 것</b>"</li>
        <li>Concept(개념): 정의 = 옳음 (누구나 동의) / Conception(관점): 무엇이 옳은가 (사람마다 다름)</li>
        <li>자격(merit): 나의 능력·노력에서 소유의 자격이 나옴 — 로크, 노직</li>
        <li>능력주의(meritocracy): 기회의 평등 + 공정한 절차 → 결과의 불평등도 정당</li>
        <li>자격 관점: 복지 = 동정·자선·시혜 (정의의 요구 아님) → 잔여적 복지</li>
        <li>마르크스 《고타강령비판》: 사회주의 "기여에 따라" → 공산주의 "<b>필요에 따라</b>"</li>
        <li>필요 ≠ 선호·취향 — 필요 = 인간이라면 마땅히 가져야 할 기본적인 것</li>
        <li>루즈벨트 4대 자유(1941): 언론의 자유 / 신앙의 자유 / 결핍으로부터의 자유 / 공포로부터의 자유</li>
        <li>베버리지 5대 거악: 결핍·무지·질병·불결·나태 → 소득·교육·의료·주거·고용 = <b>기본적 필요(권리)</b></li>
        <li>필요 관점: 복지 = <b>정의의 요구(권리)</b> → 보편적·제도적 복지</li>
        <li>자본주의 윤리 4토대: 나는 생각의 주체 / 소유의 주체 / 이기심 허용 / 부의 축적 긍정</li>
        <li>키클롭스 = 돈만 보는 자본주의 / 프로크루스테스의 침대 = 인간을 시장에 맞추는 비인간화</li>
        <li>자본주의 속 선택: <b>유지</b>(자격 원칙) / <b>혁명</b>(자본주의 철폐) / <b>개혁</b>(인간의 얼굴을 한 자본주의 + 보편적 복지국가)</li>
      </ul>
    ` },
  ]
},
{ num: "10강", name: "사회복지역사와 윤리", icon: "📜",
  cards: [
    { icon: "📂", title: "1. 인간과 역사 비판", html: `
      <div class="hbox hbox-blue">10강의 방향: 사회복지 발달사 이면의 <b>인간·공동체 해석 방식</b>을 역사 비판의 관점에서 다시 본다</div>
    ` },
    { icon: "⚖️", title: "역사 속의 인간 vs 비인간", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">핵심: 역사는 <b>인간과 비인간의 구분의 역사</b> — 인간 범위를 확장하려는 노력과 억압하려는 권력이 함께 작동</div>
      <table class="comp-table">
        <tr><th>시대</th><th class="th-blue">인간</th><th class="th-red">비인간</th></tr>
        <tr><td>고대</td><td>자유민</td><td>노예</td></tr>
        <tr><td>봉건제</td><td>귀족·영주·성직자</td><td>농노·농민</td></tr>
        <tr><td>근대</td><td>부르주아지</td><td>나머지(노동자 등)</td></tr>
        <tr><td>현대</td><td colspan="2"><b>모두가 동등한 인간?</b> (질문)</td></tr>
      </table>
      <ul class="pts">
        <li><b>고대 아테네</b>: 소수 시민의 정치·문화 참여 ← 수십만 노예의 노동이 바탕</li>
        <li><b>농노</b>: 자유민 신분 + 토지 예속 → 사유재산은 있으나 영주에게 노동·전쟁 의무 (노예와 농민의 중간)</li>
        <li><b>근대 부르주아지</b>: 신분제 붕괴, 그러나 재산 가진 자만 정치 공동체 참여</li>
        <li><b>현대</b>: 보통선거권 일반화 — 그러나 진짜 모두가 동등한가?</li>
      </ul>
    ` },
    { icon: "📖", title: "역사의 의미 — 세 가지 이해", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>번호</th><th class="th-blue">핵심 명제</th><th class="th-green">학자</th></tr>
        <tr><td>①</td><td>역사는 <b>의미의 다발</b>이다</td><td>E. H. Carr</td></tr>
        <tr><td>②</td><td>역사는 <b>정치가 빚은 그릇</b>이다</td><td>M. Parenti</td></tr>
        <tr><td>③</td><td>역사는 <b>비판으로 완성</b>된다</td><td>—</td></tr>
      </table>
    ` },
    { icon: "💬", title: "① E. H. Carr — 역사는 의미의 다발", html: `
      <div class="hbox hbox-blue">"모든 사건이 역사인 것은 아니다. <b>현재와 과거의 대화 속에서 호명·해석된 것만</b>이 역사적 사실로 기록된다."</div>
      <div class="flow">
        <span class="flow-item">사건들</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">현재의 해석·의미부여</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">역사적 사실</span>
      </div>
      <ul class="pts">
        <li>역사는 <b>고정불변이 아니라</b> 현재의 해석에 따라 계속 변화</li>
        <li>예: 1980년 광주 → "사태 / 사건 / 항쟁 / 민주화운동" — 어떻게 부르느냐에 따라 의미가 달라짐</li>
      </ul>
    ` },
    { icon: "⚔️", title: "② M. Parenti — 역사는 정치가 빚은 그릇", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-red">"역사가와 지식인을 동원한 현재의 권력, 즉 <b>승자가 역사를 결정</b>한다. 역사는 승자의 철저한 검열을 거친 특정한 해석이다."</div>
      <div class="flow">
        <span class="flow-item">권력관계</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">승자의 의미부여</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">역사적 사실</span>
      </div>
      <ul class="pts red">
        <li>패자의 역사는 기억할 수 없을 정도로 파괴되기도 함</li>
        <li><b>트라시마코스(소피스트)</b>: "정의란 강자의 이익에 불과하다"</li>
        <li><b>마키아벨리</b>: 도덕과 정치를 구분 — 역사는 승자의 해석이자 강제</li>
      </ul>
    ` },
    { icon: "✊", title: "③ 역사는 비판으로 완성된다", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-green">역사는 <b>약자·피억압자·인권의 관점</b>에 의한 비판을 통해 완성된다 → 단지 강자의 기록이 아니다</div>
     
      <div class="flow">
        <span class="flow-item">개인의 정의</span>
        <span class="flow-arrow">+</span>
        <span class="flow-item">권력의 정의</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">사회 비판<br>시민의 토론·대화</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">역사<br>시민정치</span>
        </div>
        <ul class="pts green">
        <li>상대주의(개인의 정의가 다 맞아)  / 회의주의(힘 있는 자가 옳다) </li>
        <li>무작정 비판 → <b>기준 있는 비판</b></li>
        <li>예: 경쟁의 불가피성 → 비판 → <b>연대와 협동의 우선성</b></li>
        </ul>
    ` },
    { icon: "🔄", title: "역사·인간·정치의 관계", html: `
      <div class="hbox hbox-blue">인간은 역사 조건 속에서 <b>정치적 과정을 통해 영향받는 존재</b>이자 동시에 <b>정치적 과정을 통해 역사를 만드는 존재</b></div>
      <div class="badge-row">
        <span class="badge badge-blue">역사 → 인간에 영향</span>
        <span class="badge badge-green">인간 → 역사를 창조</span>
        <span class="badge badge-purple">정치 = 매개</span>
      </div>
    ` },
    { icon: "📂", title: "2. 두 인간의 탄생과 자본주의 윤리", html: `
      <div class="hbox hbox-yellow">자본주의 성숙 → <b>두 종류의 인간</b>으로 양극화</div>
      <table class="comp-table">
        <tr><th>부르주아지 (가진 자)</th><th class="th-blue">쌍퀼로트 (노동자)</th></tr>
        <tr><td>여유롭고 태스러운 삶</td><td>끊임없는 경쟁과 생존 노력</td></tr>
        <tr><td>경제적 여유 + 정치 참여권</td><td>정치 참여 박탈, 열악한 노동조건</td></tr>
      </table>
      <ul class="pts red">
        <li><b>쌍퀼로트(Sans-culottes)</b>: 프랑스 혁명에 함께한 노동자 계급 → 혁명 이후 정치 참여권 박탈</li>
      </ul>
    ` },
    { icon: "🏪", title: "시장의 변화", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>구분</th><th>과거 (전근대)</th><th class="th-green">근대 이후</th></tr>
        <tr><td>위상</td><td>경제생활의 <b>일부</b></td><td>경제생활의 <b>핵심</b></td></tr>
        <tr><td>성격</td><td><b>보조적</b></td><td><b>일상적·필수적</b></td></tr>
        <tr><td>거래 대상</td><td>사치품·추가 물품</td><td><b>모든 것 (노동력 포함)</b></td></tr>
        <tr><td>행위</td><td>사기 위해 판다</td><td><b>팔기 위해 산다</b></td></tr>
      </table>
      <div class="hbox hbox-red">노동력도 상품 → 인간이 시장에서 상품이 됨 → 시장은 <b>자본주의의 비인간성</b>을 가장 잘 보여주는 곳</div>
    ` },
    { icon: "🏛️", title: "자본주의 윤리의 4가지 핵심", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="flow">
        <span class="flow-item">데카르트<br><small>생각하는 주체</small></span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">로크<br><small>소유권</small></span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">스미스<br><small>이기심 허용</small></span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">칼뱅<br><small>부의 윤리</small></span>
      </div>
      <table class="comp-table">
        <tr><th>순서</th><th class="th-blue">학자</th><th class="th-green">핵심 주장</th></tr>
        <tr><td>①</td><td><b>데카르트</b></td><td>"나는 생각한다, 고로 존재한다" — 생각하는 주체로서의 인간</td></tr>
        <tr><td>②</td><td><b>로크</b></td><td>소유 관념의 시작 — 신체·노동 → 배타적 소유물</td></tr>
        <tr><td>③</td><td><b>아담 스미스</b></td><td>이기심도 괜찮다 — 보이지 않는 손</td></tr>
        <tr><td>④</td><td><b>칼뱅</b></td><td>부자도 천국에 간다 — 예정설</td></tr>
      </table>
    ` },
    { icon: "🔑", title: "② 로크의 소유권론 — 오로지 내 것이다!", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue"><b>내 신체 = 나의 것 → 나의 노동 = 나의 것</b><br>공유물 + 개인의 노동 = <b>배타적 소유물</b></div>
      <div class="sub">로크의 자연권 — 생명,자유, 재산 정부도 박탈할 수 없는 권리</div>
      <table class="comp-table">
        <tr><th class="th-blue">자연권</th><th class="th-green">의미</th></tr>
        <tr><td><b>생명(신체)</b></td><td>신체에 대한 권리</td></tr>
        <tr><td><b>자유</b></td><td>자기 결정권</td></tr>
        <tr><td><b>재산</b></td><td>노동의 결과물에 대한 배타적 소유</td></tr>
      </table>
    ` },
    { icon: "💰", title: "③ 아담 스미스 — 이기심도 괜찮다!", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">"우리가 식사를 할 수 있는 것은 푸줏간·술집·빵집 주인의 <b>이타심 덕택이 아니라 이기심</b> 때문이다." — 『국부론』(1776)</div>
      <div class="flow">
        <span class="flow-item">파는 사람<br>사는 사람</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">자기 이익 추구</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">시장<br>(보이지 않는 손)</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">사회 전체의 이익</span>
      </div>
      <ul class="pts green">
        <li>시장 = <b>신이 부여한 질서이자 법칙</b></li>
        <li><b>보이지 않는 손</b>: 시장이 알아서 자기 조정 → 사회 전체 이익으로 이어짐</li>
      </ul>
    ` },
    { icon: "✝️", title: "④ 칼뱅 — 부자가 천국 간다!", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th class="th-blue">카톨릭 (구교)</th><th class="th-green">칼뱅 (개신교)</th></tr>
        <tr><td>죽음 → 연옥 → 천국/지옥 (사후 심판)</td><td><b>예정설</b>: 전능하신 신은 미리 다 결정</td></tr>
        <tr><td>부자가 천국 가기 어렵다 (낙타와 바늘구멍)</td><td><b>"정당하게 번 돈은 천국행의 증표"</b></td></tr>
      </table>
      <ul class="pts purple">
        <li><b>장 칼뱅(1509~1564)</b> — 종교개혁자</li>
        <li>부유함 = 천국행의 증거 → 더 많은 부의 축적이 윤리적으로 허용·권장</li>
        <li><b>자본주의 윤리의 마지막 완성</b></li>
      </ul>
    ` },
    { icon: "🔢", title: "1:99의 윤리 — 자본주의가 만든 두 인간", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th class="th-red">못 가진 자 (99%)</th><th class="th-blue">가진 자 (1%)</th></tr>
        <tr><td>게으름·낭비·부도덕·무책임 → <b>불의한 자</b></td><td>노력·근면·성실 → <b>정의로운 자</b></td></tr>
      </table>
      <div class="hbox hbox-red"><b>"가난은 죄다"</b></div>
      <ul class="pts red">
        <li>99%는 다시 1:99로 분화 → 인턴 → 계약직 → 정규직 → 승진… 끊임없는 내부 분화</li>
        <li>99끼리 단결하지 못하는 구조</li>
        <li><b>토마 피케티</b>: 1700년 이후 변함없는 사회·경제적 구조</li>
      </ul>
    ` },
    { icon: "📂", title: "3. 빈민법의 윤리", html: `
      <div class="hbox hbox-yellow"><b>The Poor Law</b> = 직역 "빈민법" / 한국 번역 "구빈법"<br>목적만 보면 구빈법, 운영 실태·윤리적 관점에서 보면 <b>빈민 처벌법</b></div>
    ` },
    { icon: "📅", title: "빈민법 체제의 역사", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="flow">
        <span class="flow-item">1601<br>빈민법</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">1662<br>정주법</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">1782<br>길버트법</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">1795<br>스핀햄랜드법</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">1832~34<br>왕립조사</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">1834<br>신빈민법</span>
      </div>
    ` },
    { icon: "🏚️", title: "빈민법의 시작 — 부랑자 문제", html: `
      <div class="flow">
        <span class="flow-item">인클로저 운동</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">농민 대량 추방<br>→ 부랑자 집단</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">도시빈민화</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">빈민법의 시작</span>
      </div>
    ` },
    { icon: "⚖️", title: "빈민법의 윤리 (1601, 엘리자베스 Ⅰ)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">빈민(부랑자)을 <b>두 가지로 구분</b> → 인간/비인간 구분의 대표적 제도</div>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">처우</th><th class="th-green">수단</th></tr>
        <tr><td>노동할 수 <b>없는</b> 신체</td><td><b>지원</b></td><td>구빈세를 통한 구호</td></tr>
        <tr><td>노동할 수 <b>있는</b> 신체</td><td><b>처벌</b></td><td>노동교화소(작업장) 강제수용</td></tr>
      </table>
      <div class="hbox hbox-red">빈민법의 핵심: <b>빈민을 처벌함으로써 사회에 순응·적응할 수 있는 신체로 만드는 과정</b> → "구빈법"이 아니라 <b>"빈민 처벌법"</b></div>
    ` },
    { icon: "🔍", title: "왕립빈민법 관리조사 위원회 (1832~1834)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <ul class="pts green">
        <li>빈민은 다시 부지런해졌다</li>
        <li>빈민은 검소한 습관을 발전시켰다</li>
        <li>빈민의 노동에 대한 요구가 증가하였다</li>
        <li>빈민의 도덕적/사회적 조건이 모든 면에서 향상되었다</li>
      </ul>
    ` },
    { icon: "📋", title: "신빈민법(1834)의 3대 원칙", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th>원칙</th><th class="th-blue">내용</th></tr>
        <tr><td>① <b>균일처우</b></td><td>전국 단위로 빈민 구호 방식 통일</td></tr>
        <tr><td>② <b>원외구호 금지</b></td><td>작업장 밖에서의 구호 금지 → 작업장 or 일자리 둘 중 하나만 선택</td></tr>
        <tr><td>③ <b>열등처우</b></td><td>구호 대상자의 처우를 <b>최저 노동자보다 항상 더 못한 수준</b>으로 유지 → 노동 유인</td></tr>
      </table>
    ` },
    { icon: "🏭", title: "신빈민법의 징벌적 선의", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="flow">
        <span class="flow-item">작업장의<br>비인간적 처우<br>(구타·독방 감금)</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">작업장 피하기 위해<br>노동 선택</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">자립심 강제</span>
      </div>
      <ul class="pts purple">
        <li>찰스 디킨스, 『올리버 트위스트』: "나으리, 조금만 더 주세요." → 경악스러운 사건</li>
        <li><b>징벌적 선의의 제도</b> = 징벌을 통해 '자립심'이라는 선한 목적을 달성하려 한 제도</li>
      </ul>
    ` },
    { icon: "📂", title: "4. 사회복지윤리관의 역사적 변화", html: `
      <div class="hbox hbox-blue">빈민법 체제에 저항하면서 사회복지 윤리관이 변화</div>
      <table class="comp-table">
        <tr><th>단계</th><th class="th-blue">무엇이 문제인가?</th><th class="th-green">운동</th></tr>
        <tr><td>①</td><td><b>기계가 문제다</b></td><td>러다이트 운동</td></tr>
        <tr><td>②</td><td><b>정치가 문제다</b></td><td>차티스트 운동</td></tr>
        <tr><td>③</td><td><b>관계(구조)가 문제다</b></td><td>사회조사 → 베버리지 보고서</td></tr>
      </table>
    ` },
    { icon: "⚙️", title: "① 러다이트 운동 (Luddite Movement)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="flow">
        <span class="flow-item">가내 수공업</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">공장제 수공업</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">기계제 대공업</span>
        <span class="flow-arrow">▶</span>
        
        <span class="flow-item">실업<br>기계 파괴</span>
      </div>
      <ul class="pts red">
        <li>기계는 사라지지 않음 / 기계 파괴 노동자 = 실직자 + 범법자</li>
        <li>경찰·정부도 공장주 편 → <b>기계가 문제의 본질이 아님</b>을 깨달음</li>
      </ul>
    ` },
    { icon: "🗳️", title: "② 차티스트 운동 (Chartist Movement, 1837)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-blue">런던노동자협회의 <b>인민헌장(People's Charter)</b> — 6개 요구사항</div>
      <table class="comp-table">
        <tr><th class="th-blue">요구사항</th></tr>
        <tr><td>① <b>21세 이상 남성의 보통선거권</b></td></tr>
        <tr><td>② 비밀투표 보장</td></tr>
        <tr><td>③ 의원 출마자의 재산자격 제한 폐지</td></tr>
        <tr><td>④ 의원의 보수 지급 / 인구비례 평등한 선거구 설정</td></tr>
        <tr><td>⑤ 매년 선거 실시</td></tr>
      </table>
      <div class="hbox hbox-red">결과: 참정권 확대 → 그러나 노동자 여건은 극적으로 변하지 않음 → <b>정치 참여만으로는 부족</b></div>
    ` },
    { icon: "🔬", title: "③ 관계(구조)의 변화 — 사회조사와 베버리지", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th class="th-blue">인물</th><th class="th-green">업적</th></tr>
        <tr><td>부스·라운트리</td><td><b>사회조사</b> — 런던·요크시 빈민 조사</td></tr>
        <tr><td>비어트리스 웹</td><td><b>소수파 보고서</b></td></tr>
        <tr><td>윌리엄 베버리지</td><td><b>베버리지 리포트</b></td></tr>
      </table>
      <div class="badge-row">
        <span class="badge badge-blue">부스·라운트리 사회조사</span> → 
        <span class="badge badge-green">비어트리스웹 소수파 보고서</span> → 
        <span class="badge badge-yellow">베버리지 리포트</span>
        </div>
      <div class="hbox hbox-green"><b>결론</b>: 사회 구조가 일정 인구를 빈곤선 아래로 강제한다 → 빈곤의 책임이 <b>사회 윤리로 전환</b></div>
    ` },
    { icon: "📄", title: "베버리지 보고서의 윤리 (3가지 원칙)", html: `
      <span class="kichul">⭐ 연습문제</span>
      <table class="comp-table">
        <tr><th class="th-blue">원칙</th><th class="th-green">내용</th></tr>
        <tr><td>① 분파 이익 추구 ❌</td><td>자본가·노동자 계급 모두 특정 개인·계급의 이익 추구 X</td></tr>
        <tr><td>② 5대 악 반대 ❌</td><td><b>결핍·질병·무지·불결·나태</b> (Want·Disease·Ignorance·Squalor·Idleness)</td></tr>
        <tr><td>③ 국가와 개인의 협력 추구</td><td>최소한의 삶 = 국가 책임 / 그 이상 = 개인 책임</td></tr>
      </table>
      <div class="hbox hbox-green"><b>"최소한 배고프지 않는 삶은 국가의 책임, 배부른 삶은 개인의 책임"</b> — 협력의 윤리 = 복지국가의 핵심 윤리</div>
    ` },
    { icon: "🏛️", title: "마거릿 대처 — 다시 개인 윤리로", html: `
      <span class="kichul">⭐ 연습문제</span>
      <div class="hbox hbox-red">"사회 같은 것은 없습니다. 오직 개개인의 남녀와 가족이 있을 뿐입니다." — Margaret Thatcher</div>
      <ul class="pts red">
        <li>1980년 영국 — <b>신자유주의적 윤리</b>로 전환</li>
        <li>가난 = 사회 구조 문제 ❌ → <b>개인 능력·덕성의 문제</b></li>
      </ul>
      <div class="badge-row">
        <b>영국다운 것</b>
        <span class="badge badge-blue">국민+국가</span> 
        <b>VS 비도덕적인것</b>
        <span class="badge badge-green">계급+노조</span>
      </div>
      <div class="sub">빅토리아 시대의 윤리로 돌아가자!</div>
      <div class="badge-row">
        <span class="badge badge-blue">질서</span>
        <span class="badge badge-green">품위</span>
        <span class="badge badge-yellow">용기</span>
        <span class="badge badge-purple">자립(독립심)</span>
      </div>
    ` },
    { icon: "⭐", title: "10강 전체 핵심 요약", html: `
      <ul class="star-list">
        <li>역사 = 인간과 비인간의 구분의 역사 + 인간 범위 확장의 노력과 억압의 갈등</li>
        <li>역사 3가지 의미: ① <b>의미의 다발</b>(Carr) ② <b>정치가 빚은 그릇</b>(Parenti) ③ <b>비판으로 완성</b></li>
        <li>자본주의 윤리 4대 핵심: 데카르트(생각) → 로크(소유) → 스미스(이기심) → 칼뱅(부)</li>
        <li>로크의 자연권 = <b>생명·자유·재산</b> (자아실현 ❌)</li>
        <li>시장: 과거 보조적 → 근대 이후 <b>핵심·일상적·필수적</b></li>
        <li>1:99의 윤리: 가난은 도덕적 죄 → 99%는 다시 1:99로 분화하여 단결 못 함</li>
        <li>빈민법(1601): 노동가능자=처벌(작업장), 노동불가능자=구호(구빈세) → <b>빈민 처벌법</b></li>
        <li>왕립조사(1832~34) 결론 = 빈민의 개선 ← "구조 탓"</li>
        <li>신빈민법(1834) 3원칙: <b>균일처우 / 원외구호금지 / 열등처우</b> (교정 ❌)</li>
        <li>신빈민법 = <b>징벌적 선의의 제도</b> (징벌 → 자립심 강제)</li>
        <li>윤리관 변화: ① <b>기계</b>(러다이트) → ② <b>정치</b>(차티스트) → ③ <b>관계·구조</b>(사회조사·베버리지)</li>
        <li>베버리지 윤리 3원칙: <b>분파이익 ❌, 5대악 ❌, 국가-개인 협력</b> (능력 분배 ❌)</li>
        <li>베버리지 협력의 윤리: <b>배고프지 않은 삶 = 국가, 배부른 삶 = 개인</b></li>
        <li>대처: "사회 같은 것은 없다" → 빅토리아 시대 윤리(<b>질서·품위·용기·자립</b>)로 회귀 (연대 ❌)</li>
      </ul>
    ` },
  ]
},
{ num: "11강", name: "여성과 철학", icon: "♀️",
  cards: [

    // ── 섹션 1 ──────────────────────────────────────────────
    { icon: "📂", title: "1. 너 요즘 집에서 논다며?", html: `
      <div class="hbox hbox-blue">
        11~14강은 앞서 배운 <b>자유·평등·정의</b> 등 핵심 가치를 바탕으로
        <b>여성 / 장애 / 노년 / 노동</b> 주제에 적용해 <em>철학하기</em>를 실천하는 강의입니다.
      </div>
    `},

    { icon: "🏠", title: "\"집에서 논다\"는 표현의 문제", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="sub">📖 정아은, 『당신이 집에서 논다는 거짓말』</div>
      <div class="sub">집안일의 정의</div>
      <ul class="pts">
        <li>사람의 몸을 살아 숨 쉬는 상태로 유지하게 만드는 여러 종류의 행동</li>
        <li>음식 만들기 — 살과 피가 될 음식</li>
        <li>의복 세탁 — 몸을 보호하기 위한 행위</li>
        <li>청소 — 몸이 머무는 공간 쓸고 닦기</li>
      </ul>
      <div class="hbox hbox-red">
        집안일 = 노는 것이 아닌 <b>필수 노동</b><br>
        "집에서 놀아"라는 표현 자체가 <b>거짓말</b>이자 <b>가치 평가 절하</b>
      </div>
    `},

    { icon: "💬", title: "페미니즘이 불편한 이유", html: `
      <ul class="pts purple">
        <li>여성 문제는 <b>도처에 있어 비가시적</b>이고, <b>가장 오래된 억압</b> 중 하나</li>
        <li>남녀 갈등이 심화된 사회 속에서 이야기 꺼내기 어려운 주제</li>
        <li>그러나 바로 그 오래됨과 만연함 때문에 <b>철학적으로 깊이 다루어야 할 문제</b></li>
      </ul>
    `},

    { icon: "⚧", title: "Sex vs Gender", html: `
      <span class="kichul">⭐ 기출</span>
      <table class="comp-table">
        <tr><th>개념</th><th class="th-blue">내용</th></tr>
        <tr><td><b>성(Sex)</b></td><td>태어나면서 지니는 <b>생물학적</b> 성별</td></tr>
        <tr><td><b>젠더(Gender)</b></td><td>사회·문화적으로 형성된 <b>사회적</b> 성별</td></tr>
      </table>
      <ul class="pts green">
        <li>장난감, 색깔, 언어("여자애가 그러면 안 돼"), 장래 희망까지 → 사회가 젠더를 <b>내면화</b>시킴</li>
      </ul>
      <div class="hbox hbox-yellow">
        ★ 시몬 드 보부아르 (『제2의 성』)<br>
        <b>"여성은 태어나는 것이 아니라, 만들어지는 것이다."</b>
      </div>
    `},

    { icon: "🔩", title: "유리천장 — 논리와 한계", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-blue">
        <b>유리천장(Glass Ceiling)</b><br>
        법적·제도적 장벽은 사라졌으나 → 고위직 진출·임금 상승을 막는 <b>보이지 않는 장벽</b>
      </div>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">내용</th></tr>
        <tr><td>여성 억압의 원인</td><td>기회의 불평등</td></tr>
        <tr><td>쟁점</td><td>법적·제도적 불평등</td></tr>
        <tr><td>대안과 해결</td><td>사회 인식 변화 + 법과 제도 개선</td></tr>
        <tr><td>결론</td><td>여성도 가정과 직장을 병행하며 성공할 수 있다</td></tr>
      </table>
      <div class="hbox hbox-red">
        ★ 비판적 질문: 유리천장이 사라지면 <b>모든 차별과 억압이 사라지는가?</b><br>
        경쟁에서 탈락하는 다수는 어떻게 되는가?
      </div>
    `},

    // ── 섹션 2 ──────────────────────────────────────────────
    { icon: "📂", title: "2. 가부장제와 자본주의", html: `
      <div class="badge-row">
        <span class="badge badge-purple">가부장제</span>
        <span class="badge badge-red">자본주의</span>
        <span class="badge badge-blue">공적/사적 영역</span>
        <span class="badge badge-green">무상 재생산</span>
      </div>
    `},

    { icon: "🏛️", title: "공적 영역 vs 사적 영역", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-yellow">
        📜 1865년 영국 제지공장 사장 공고문:<br>
        "미망인, 남편에게 버림받은 여성들…을 제외하고 <b>가정주부는 고용하지 않겠다.</b>"
      </div>
      <table class="comp-table">
        <tr><th>영역</th><th class="th-blue">담당</th><th class="th-green">장소</th></tr>
        <tr><td><b>공적 영역</b></td><td>남성</td><td>직장, 국가, 정부</td></tr>
        <tr><td><b>사적 영역</b></td><td>여성</td><td>가정, 가족</td></tr>
      </table>
      <ul class="pts red">
        <li>가부장제는 공적=남성, 사적=여성으로 <b>이분화</b></li>
        <li>과거 가정 내 폭력에도 공권력이 개입하지 않음 → "사적 영역"이라는 이유로</li>
      </ul>
    `},

    { icon: "🏭", title: "산업화가 바꾼 풍경", html: `
      <ul class="pts">
        <li>산업화 이후 여성도 공장 노동 참여 시작 → <b>1888년 여성 성냥 제조인 연합</b> 등</li>
        <li>그러나 여성의 노동은 <b>저임금·주변화된 형태</b>로 제한됨</li>
        <li>예: 삼척시 경동탄광 선탄부(選炭婦) — 탄광 안은 금기, <b>분리된 역할만</b> 허용</li>
      </ul>
      <div class="hbox hbox-purple">
        마리아 리즈: "이 '문명화 과정'이 마무리되는 시기에, 여성은 한 남성을 위한 <b>가정주부</b>이거나
        자본가를 위한 <b>임금노동자</b>로, 혹은 <b>둘 다</b>로 훈련되었다."
      </div>
    `},

    { icon: "📘", title: "마리아 미즈 — 〈가부장제와 자본주의〉", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-red">
        <b>"자본주의 착취의 원천은 여성, 자연, 식민지"</b>
      </div>
      <div class="badge-row">
        <span class="badge badge-red">여성</span>
        <span class="badge badge-green">자연</span>
        <span class="badge badge-blue">식민지</span>
      </div>
      <ul class="pts purple">
        <li>자본주의는 위 세 가지를 먹잇감으로 착취하며 성장</li>
        <li>특히 <b>아동·청소년·여성 노동</b>에 심하게 의존</li>
      </ul>
      <div class="sub">무상 재생산 구조</div>
      <div class="flow">
        <span class="flow-item">여성 (가정 내부)<br>밥·빨래·청소·육아</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">남성 노동자<br>노동력 충전</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">공장 출근</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">귀가 후<br>다시 충전</span>
      </div>
      <div class="hbox hbox-yellow">
        공장주 입장: 임금 노동자 1명 고용 → <b>무상 주부 1명 딸려오는 효과 (1+1)</b><br>
        임금 노동 착취(공장) + 무임 노동 착취(가정) = <b>자본주의적 생산양식의 토대</b>
      </div>
    `},

    { icon: "✊", title: "실비아 페데리치의 비판", html: `
      <span class="kichul">⭐ 기출</span>
      <ul class="pts red">
        <li>자본은 <b>가사 노동을 "사랑의 행위"</b>로 전환시켜 착취를 은폐</li>
        <li>가사 노동에 임금 지불 거부 → 엄청난 노동을 거의 공짜로 획득</li>
        <li>여성이 남성 노동자의 임금에 의존하게 만들어 → <b>남성 노동자도 동시에 통제</b></li>
      </ul>
    `},

    { icon: "💡", title: "아담 스미스의 노동가치설 비판", html: `
      <div class="hbox hbox-yellow">
        📖 『아담 스미스 씨 저녁은 누가 차려줬어요?』<br>
        "잠깐, 애덤 스미스 씨, 저녁은 누가 차려줬어요?"
      </div>
      <ul class="pts">
        <li>아담 스미스의 노동가치설은 <b>공장에서의 임금 노동만 노동으로 인정</b></li>
        <li><b>보이지 않는 가사 노동</b>의 가치를 평가 절하</li>
        <li>→ 젠더 관점의 경제학 비판 필요</li>
      </ul>
    `},

    { icon: "🔗", title: "국가 틀 속의 여성", html: `
      <div class="flow">
        <span class="flow-item">여성</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">가정</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">가부장제</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">사회</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">국가</span>
      </div>
      <ul class="pts purple">
        <li>여성은 사회적 규율과 가부장제 속에서 <b>가정에 갇힌 존재</b></li>
        <li>자본주의 성장 과정에서도 여성의 지위 변화는 <b>미미</b></li>
      </ul>
    `},

    // ── 섹션 3 ──────────────────────────────────────────────
    { icon: "📂", title: "3. 복지국가와 여성", html: `
      <div class="badge-row">
        <span class="badge badge-blue">자유주의</span>
        <span class="badge badge-yellow">보수주의</span>
        <span class="badge badge-green">사민주의</span>
        <span class="badge badge-purple">교차성</span>
      </div>
    `},

    { icon: "🏗️", title: "3가지 복지국가 유형과 여성", html: `
      <span class="kichul">⭐ 기출</span>
      <table class="comp-table">
        <tr>
          <th>유형</th>
          <th class="th-blue">여성 관련 특징</th>
          <th class="th-green">평가</th>
        </tr>
        <tr>
          <td><b>자유주의적</b></td>
          <td>공정한 경쟁 기회, 유리천장 타파 추구</td>
          <td>경쟁시장 + 잔여적 복지</td>
        </tr>
        <tr>
          <td><b>보수주의적</b></td>
          <td>가장(아버지) 중심 사회보장제도. 표준화된 가족 기준 복지. 소극적 노동시장 정책</td>
          <td><span style="color:var(--c3);font-weight:700">반여성적</span> 복지국가 비판</td>
        </tr>
        <tr>
          <td><b>사민주의적</b></td>
          <td>성평등한 다양한 가족 형태 인정. 돌봄에 대한 <b>국가책임제</b>. 적극적 노동시장 정책</td>
          <td>여전히 <b>남성 중심 노동시장</b> 문제 존재</td>
        </tr>
      </table>
    `},

    { icon: "📊", title: "2022년 성별 주요 고용 지표", html: `
      <table class="comp-table">
        <tr><th>지표</th><th  class="th-blue">여성</th><th>남성</th></tr>
        <tr><td>15~64세 고용률</td><td>60.0%</td><td>76.9%</td></tr>
        <tr><td>평균 시간당 임금</td><td>18,113원</td><td>25,866원</td></tr>
        <tr><td><b>비정규직 비율</b></td><td><strong style="color:var(--c3)">46.0%</b></td><td>30.6%</td></tr>
        <tr><td>저임금 근로자 비율</td><td>22.8%</td><td>11.8%</td></tr>
        <tr><td>육아휴직자 수</td><td>93,245명</td><td>37,884명</td></tr>
      </table>
      <div class="hbox hbox-red">
        여성은 여전히 <b>비정규직·저임금 노동으로 주변화</b>되어 있음
      </div>
    `},

    { icon: "🔀", title: "교차성 (Intersectionality)", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-purple">
        계급, 젠더, 장애, 연령 등 <b>다양한 사회적 위치가 결합</b>되어 복합적 억압 발생
      </div>
      <ul class="pts purple">
        <li>여성–빈곤층–장애인–노인 등 <b>가장 취약한 고리</b>에 있는 사람들에 대한 관심 촉구</li>
      </ul>
      <div class="badge-row">
        <span class="badge badge-red">계급</span>
        <span class="badge badge-purple">젠더</span>
        <span class="badge badge-blue">장애</span>
        <span class="badge badge-yellow">연령</span>
      </div>
    `},

    { icon: "🤝", title: "무시와 부정의 해소를 위한 실천", html: `
      <div class="flow">
        <span class="flow-item">의식화</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">권력 획득</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">조직화</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">공동 지향점 모색</span>
      </div>
      <ul class="pts green">
        <li>여성, 장애인, 노인 소수자의 <b>연대</b>를 통한 조직화</li>
        <li>여성만의 이익이 아닌 <b>시민으로서의 권리 획득</b>을 위한 조직화</li>
        <li>문화적 무시 + 경제적 부정의 극복 → <b>동등한 시민으로 공동체 참여</b></li>
        <li>권리 → 권력 획득으로 나아가는 것이 핵심</li>
      </ul>
    `},

    { icon: "🌐", title: "여성 관점의 복지국가", html: `
      <ul class="pts blue">
        <li>기존 복지국가 모델의 <b>젠더 불평등 문제점 인식</b> 및 개선 방향 모색이 중요</li>
        <li>어떤 복지국가도 완전히 여성 친화적이지 않음</li>
        <li>→ <b>지속적 비판과 개혁</b> 필요</li>
      </ul>
    `},

    // ── 핵심 요약 ─────────────────────────────────────────────
    { icon: "✅", title: "11강 핵심 요약", html: `
      <ul class="star-list">
        <li><b>"집에서 논다"</b> = 가사 노동의 가치가 인정받지 못하는 현실을 드러내는 표현</li>
        <li><b>Sex(생물학적 성) vs Gender(사회적 성)</b> — 보부아르: "여성은 만들어지는 것"</li>
        <li><b>유리천장</b> = 법적 장벽은 사라졌으나 보이지 않는 차별 구조는 여전히 존재</li>
        <li><b>마리아 미즈</b>: 자본주의 착취의 원천 = 여성·자연·식민지 / 가부장제와 자본주의의 결탁</li>
        <li><b>무상 재생산</b>: 여성의 가사 노동은 자본주의 유지의 숨은 토대 (1+1 효과)</li>
        <li><b>실비아 페데리치</b>: 가사 노동을 "사랑의 행위"로 전환시켜 착취 은폐</li>
        <li>자유주의(경쟁·기회) / 보수주의(<span style="color:var(--c3)">가장 중심·반여성적</span>) / 사민주의(국가책임·돌봄) 복지국가 비교</li>
        <li><b>교차성</b>: 계급+젠더+장애+연령의 복합적 억압 → 가장 취약한 고리에 주목</li>
        <li>실천 방향: 의식화 → 권력 획득 → 조직화 → <b>동등한 시민으로 공동체 참여</b></li>
      </ul>
    `},

  ]
},
{
  num: '12강', name: '장애와 철학',
  cards: [

    { icon: '📂', title: '1. 장애와 벌거벗은 생명',
      html: `<div class="hbox hbox-red">
<b>핵심 문제 제기</b><br/>
지적장애 일가족 숨진 채 발견 — 이것은 <b>사회적 타살</b>인가, 아니면 죽도록 <b>방치</b>한 것인가?
</div>
<ul class="pts red">
<li>근대적 권력 행사의 변화 속에서 <b>"누가, 어떻게 벌거벗은 생명으로 놓이는가"</b> 를 질문</li>
</ul>` },

    { icon: '⚡', title: '권력 행사 방식의 역사적 변화',
      html: `<table class="comp-table">
<tr><th>시대</th><th class="th-red">근대 이전</th><th class="th-blue">자본주의 등장</th></tr>
<tr><td>생산 방식</td><td>농민 + 토지 → 식량 (자급자족)</td><td>인클로저·산업혁명 → 생산자와 생산수단 <b>분리</b></td></tr>
<tr><td>권력 행사</td><td><b>"죽게 만들고, 그냥 살게 내버려두는"</b> 방식<br/>국왕·영주가 생사여탈권 행사</td><td><b>"살게 만들고, 그냥 죽게 내버려두는"</b> 방식<br/>고용되지 않은 인민에 생사여탈권 행사</td></tr>
</table>
<div class="hbox hbox-yellow" style="margin-top:10px">
<span class="kichul">⭐ 기출</span> <b>핵심 전환</b>: 근대 이전 = <b>죽게 만드는</b> 권력 → 자본주의 = <b>살게 만드는</b> 권력<br/>
단, 쓸모없다고 판단되면 죽게 내버려 둠
</div>` },

    { icon: '👤', title: '호모 사케르 (Homo Sacer)',
      html: `<span class="tag tag-purple">아감벤 (1942~)</span> <span class="kichul">⭐ 기출</span>
<div class="sub">조에(Zoé) vs 비오스(Bios)</div>
<table class="comp-table">
<tr><th>개념</th><th class="th-blue">조에 (Zoé)</th><th class="th-green">비오스 (Bios)</th></tr>
<tr><td>의미</td><td><b>생물학적 생명</b><br/>인간·동물·식물 모두 가진 단순한 생명</td><td><b>정치적 생명</b><br/>정치 공동체에 참여하는 완전한 인간으로서의 삶</td></tr>
</table>
<div class="hbox hbox-purple" style="margin-top:10px">
<b>호모 사케르</b> = 비오스(정치적 삶)를 박탈당하고 <b>조에(생물학적 생명)만 남은 존재</b><br/>
공동체에서 추방 → <b>법적 보호를 받지 못함</b> → 죽여도 살인죄로 처벌받지 않음
</div>
<div class="hbox hbox-blue" style="margin-top:8px">
이중적 의미: <b>신성한 생명</b>(신에게 속함) + <b>벌거벗은 생명</b>(인간 공동체에서 추방)
</div>
<ul class="pts purple" style="margin-top:10px">
<li>"희생자는 죽기 전에 인간 이하의 존재라고 비하되어야 한다. 죽이는 자가 자신의 죄악의 무게를 덜 느끼게 말이다." — 아감벤</li>
</ul>` },

    { icon: '📜', title: '역사 속 호모 사케르',
      html: `<span class="kichul">⭐ 기출</span>
<div class="badge-row" style="margin-top:8px">
<span class="badge badge-gray">고대 노예</span>
<span class="badge badge-gray">봉건 농노</span>
<span class="badge badge-red">아우슈비츠의 유대인</span>
<span class="badge badge-yellow">실업자</span>
<span class="badge badge-yellow">노숙자</span>
<span class="badge badge-blue">난민</span>
<span class="badge badge-blue">소수자</span>
<span class="badge badge-gray">노인</span>
</div>
<div class="hbox hbox-red" style="margin-top:10px">
<b>현대 사회의 장애인</b> → 사회적 편견과 부정적 낙인(부정 수급자 등)으로<br/>
호모 사케르처럼 인식될 수 있음
</div>` },

    { icon: '📂', title: '2. 손상은 어떻게 장애가 되는가',
      html: `<div class="hbox hbox-blue">
손상(Impairment)이 곧 장애(Disability)가 아니다.<br/>
<b>어떤 사회적 조건·환경 속에 놓이느냐</b>에 따라 장애 여부가 결정된다.
</div>` },

    { icon: '⚖️', title: '장애를 바라보는 두 관점',
      html: `<span class="kichul">⭐ 기출</span>
<table class="comp-table">
<tr><th>구분</th><th class="th-red">개별적(의료적) 모델</th><th class="th-green">사회적 모델</th></tr>
<tr><td>문제의 원인</td><td>개인적 비극 (결함·질병)</td><td>사회 억압</td></tr>
<tr><td>접근 방식</td><td>개별적 치료</td><td>사회적 행동</td></tr>
<tr><td>개입</td><td>의료행위</td><td>자조</td></tr>
<tr><td>책임 주체</td><td>전문적 권위</td><td>집단적 책임</td></tr>
<tr><td>지식 기반</td><td>전문지식</td><td>장애인 당사자 경험</td></tr>
<tr><td>장애인 위치</td><td>보호·통제의 대상</td><td>권리의 주체</td></tr>
<tr><td>목표</td><td>개인의 적응</td><td>사회의 변화</td></tr>
<tr><td>영역</td><td>정책</td><td>정치</td></tr>
</table>` },

    { icon: '🔑', title: '손상과 장애의 구분 — UPIAS',
      html: `<span class="tag tag-green">분리에 반대하는 신체장애인연합 (UPIAS)</span> <span class="kichul">⭐ 기출</span>
<table class="comp-table" style="margin-top:8px">
<tr><th>개념</th><th>정의</th></tr>
<tr><td><b>손상<br/>(Impairment)</b></td><td>팔다리의 일부나 전부가 부재한 것, 또는 팔다리·몸의 기관이나 작동 방식에 <b>결함이 있는 것</b></td></tr>
<tr><td><b>장애<br/>(Disability)</b></td><td>신체적 손상을 지닌 사람들에 대해 거의 또는 아무런 고려도 하지 않음으로써, 주류 사회활동의 참여에서 배제하는 <b>당대의 사회 조직에 의해 야기된 불리함이나 활동의 제한</b></td></tr>
</table>
<div class="hbox hbox-yellow" style="margin-top:10px">
우리의 관점에서 <b>손상(impairment)이 있는 사람들을 장애인으로 만드는것은 바로 사회다.</b> 장애(disability)는 사회의 완전한 참여에서 불필요하게 고립되고 배제됨으로써 우리의 신체적 손상에 덧붙여 부과되는 것이다. 즉 장애인은 사회 내에서 억압받는 집단인 것이다. 이것을 이해하기 위해 서는 신체적 손상과 장애라고 불리는 사회적 상태 사이의 차이를 이해하는 것이 필요하다. 우리는 <b>손상</b>을 팔다리의 일부나 전부가 부재한 것, 또는 팔다리, 몸의 기관 이나 작동방식에 결함을 지니고 있는 것으로 정의한다. 그리고 <b>장애</b>는 신체적 손상을 지닌 사람들에 대해 거의 또는 아무런 고려도 하지 않음 으로써, 그들을 주류 사회활동의 참여에서 배제하는 당대의 사회 조직에 의해 야기된 불리함이나 활동의 제한을 말한다.
</div>
` },

    { icon: '🔄', title: '마이클 올리버의 질문 재구성',
      html: `<span class="kichul">⭐ 기출</span>
<table class="comp-table">
<tr><th>질문 주제</th><th class="th-red">영국 인구조사국 (개별적 모델)<br/>👉 나에게 문제</th><th class="th-green">마이클 올리버 (사회적 모델)<br/>👉 사회에 문제</th></tr>
<tr><td>물건 다루기</td><td>당신 신체의 <b>어떤 결함</b>이 어려움을 발생시킵니까?</td><td>일상적인 물건들이 지니는 <b>어떤 디자인상의 결함</b>이 어려움을 발생시킵니까?</td></tr>
<tr><td>의사소통</td><td><b>청각상의 문제</b> 때문에 의사소통에 어려움이 있습니까?</td><td><b>사람들이 당신과 대화하는 능력을 지니지 못해</b> 의사소통에 어려움이 있습니까?</td></tr>
<tr><td>외출</td><td><b>당신의 건강문제나 장애</b>가 원하는 만큼의 외출을 방해하나요?</td><td><b>교통수단이나 재정적 문제</b>가 당신의 외출을 방해하나요?</td></tr>
<tr><td>버스 이용</td><td><b>당신의 건강문제나 장애</b>가 버스 이동을 어렵게 하나요?</td><td><b>부적절하게 설계된 버스</b>가 이용에 어려움을 발생시키나요?</td></tr>
</table>` },

    { icon: '🌍', title: '손상은 특정한 관계 속에서 장애가 된다',
      html: `<span class="kichul">⭐ 기출</span>
<div class="hbox hbox-blue">
"흑인은 흑인일 뿐인데, 특정한 관계 속에서 흑인은 노예가 된다."<br/>
마찬가지로, <b>손상은 손상일 뿐인데, 특정한 관계 속에서 손상은 장애가 된다.</b>
</div>
<div class="sub" style="margin-top:10px">환경에 따른 장애 여부</div>
<table class="comp-table">
<tr><th>대상</th><th class="th-red">장애가 되는 환경</th><th class="th-green">장애가 아닌 환경</th></tr>
<tr><td>휠체어 사용자</td><td>계단·턱이 있는 환경</td><td>경사로·엘리베이터가 있는 환경</td></tr>
</table>
<div class="sub" style="margin-top:10px">심지어 손상도 사회적으로 구성된다</div> <span class="kichul">⭐ 기출</span>
<table class="comp-table">
<tr><th>사례</th><th>내용</th><th>시사점</th></tr>
<tr><td><b>마서즈 비니어드 섬</b></td><td>섬 주민 다수가 선천성 청각 손상 → 섬 전체가 수화를 공용어처럼 사용 → 청각 손상자가 장애를 경험하지 않음. 오히려 수화를 못하는 사람이 불편</td><td>손상의 "정상성" 기준은 <b>사회적으로 구성</b>됨</td></tr>
<tr><td><b>나바조 인디언</b></td><td>다리를 저는 현상이 유전적으로 많았지만 사회 내에서 장애로 인식되지 않음</td><td>특정 신체 상태가 장애가 되는지는 <b>사회·문화적 맥락에 따라 달라짐</b></td></tr>
</table>` },

    { icon: '📂', title: '3. 장애와 사회복지 정치',
      html: `<div class="hbox hbox-green">
<b>닉 부이치치 (Nick Vujicic)</b> — 사지 없이 태어난 인물, 서핑·강연으로 유명<br/>
장애를 <b>"극복"해야 할 대상</b>으로 바라보는 사회적 경향 → 하지만 그의 독립적 삶 이면에는 <b>수많은 의존 자원</b>이 있음
</div>
<div class="hbox hbox-red" style="margin-top:8px">
★ 비판: "장애 극복의 영웅담" 뒤에 가려진 의존 자원의 필요성<br/>
개인의 노력만으로는 한계 → <b>구조적 지원이 전제</b>되어야 한다
</div>` },

    { icon: '🤝', title: '인간은 본질적으로 의존적 존재',
      html: `<span class="tag tag-blue">유발 하라리, 『사피엔스』</span> <span class="kichul">⭐ 기출</span>
<ul class="pts" style="margin-top:8px">
<li>"혼자 사는 엄마는 줄줄이 딸린 자녀와 자신을 위한 식량을 충분히 조달하기가 어렵다."</li>
<li>"인간을 키우려면 부족이 필요했고, 따라서 진화에서 선호된 것은 <b>강한 사회적 결속을 이룰 능력이 있는 존재</b>였다."</li>
</ul>
<div class="hbox hbox-blue" style="margin-top:8px">
인간의 본질 = <b>경쟁이 아닌 협동</b><br/>
독립 = 혼자서 모든 것을 해결하는 것이 아니라, <b>의존 자원이 풍부할 때 가능</b>
</div>
<div class="hbox hbox-yellow" style="margin-top:8px">
★ <b>"의존 자원이 많을수록 독립적 삶을 살 수 있다."</b>
</div>` },

    { icon: '🧑‍🦽', title: '스웨덴 콘라드 사례 & 총체적 의존 체계',
      html: `<span class="kichul">⭐ 기출</span>
<div class="hbox hbox-green">
<b>스웨덴 콘라드</b> — 스톡홀름의 17세 소년, 3층에서 추락해 목 부상·휠체어 사용<br/>
스웨덴의 지원: 충분한 간병 인력 + 접근 가능한 주거 + 의료 보장<br/>
<b>"장애가 삶의 방향은 바꿔도 삶의 질을 떨어뜨리지는 않는다."</b>
</div>
<div class="sub" style="margin-top:12px">총체적 의존 체계 (복지국가의 역할)</div>
<div class="badge-row">
<span class="badge badge-blue">소득</span>
<span class="badge badge-green">고용</span>
<span class="badge badge-purple">주거</span>
<span class="badge badge-yellow">교육</span>
<span class="badge badge-red">의료</span>
</div>
<div class="flow" style="margin-top:10px">
<span class="flow-item">복지국가 (지붕)</span>
<span class="flow-arrow">▶</span>
<span class="flow-item">5가지 의존 자원</span>
<span class="flow-arrow">▶</span>
<span class="flow-item">삶의 질 유지</span>
<span class="flow-arrow">▶</span>
<span class="flow-item">독립적 삶</span>
</div>
<div class="hbox hbox-blue" style="margin-top:10px">
이 5가지는 단순한 급여가 아니라 <b>장애인이 독립적 삶을 살기 위한 의존 자원</b><br/>
의존 자원이 충분할수록 → 실질적 독립 가능
</div>` },

    { icon: '🏛️', title: '사회복지 전달체계 vs 사회복지정치',
      html: `<span class="kichul">⭐ 기출</span>
<table class="comp-table">
<tr><th>구분</th><th class="th-blue">사회복지 전달체계 (정책 영역)</th><th class="th-purple">사회복지정치 (정치 영역)</th></tr>
<tr><td>범위</td><td>재정 → 급여 → 대상 (전달 과정)</td><td>이념 + 세력 + 정책을 모두 고려</td></tr>
<tr><td>접근</td><td>효율적 전달, 전문가주의</td><td>집단적 책임 기반 사회적 행동</td></tr>
<tr><td>한계/강점</td><td>온정적 개입 vs 자기결정권의 개인 윤리적 딜레마</td><td>자유·정의·평등의 사회 윤리 실현</td></tr>
</table>
<div class="hbox hbox-yellow" style="margin-top:10px">
★ 사회복지 <b>전달체계</b>만으로는 부족<br/>
→ <b>정치적 맥락(이념·세력)</b>까지 고려하는 <b>사회복지정치</b> 필요
</div>
<div class="sub" style="margin-top:10px">장애인복지 정치의 영역</div>
<div class="badge-row">
<span class="badge badge-blue">대상</span>
<span class="badge badge-green">급여</span>
<span class="badge badge-yellow">재정</span>
</div>
<ul class="pts purple" style="margin-top:8px">
<li>집단적 책임에 기반한 사회적 행동</li>
<li>자유, 정의, 평등의 사회적 핵심 가치 vs 억압과 차별, 경쟁적 사회질서</li>
</ul>` },

    { icon: '✊', title: '동등한 시민으로 공동체에 참여',
      html: `<div class="hbox hbox-red">
여성, 장애인, 노인, 소수자 → <b>문화적 무시 + 경제적 부정의</b>의 이중 억압
</div>
<div class="hbox hbox-blue" style="margin-top:8px">
목표: <b>동등한 시민으로 공동체에 참여</b> → 권리 → 권력
</div>
<div class="sub" style="margin-top:10px">변화의 흐름</div>
<div class="flow">
<span class="flow-item">의식화</span>
<span class="flow-arrow">▶</span>
<span class="flow-item">권력 획득</span>
<span class="flow-arrow">▶</span>
<span class="flow-item">조직화</span>
<span class="flow-arrow">▶</span>
<span class="flow-item">연대</span>
<span class="flow-arrow">▶</span>
<span class="flow-item">사회 변화</span>
</div>
<div class="hbox hbox-green" style="margin-top:10px">
장애인의 이익만이 아닌 <b>시민으로서의 권리 획득</b>을 위한 조직화
</div>` },

    { icon: '✅', title: '12강 핵심 요약',
      html: `<span class="tag tag-yellow">시험 포인트 총정리</span>
<ul class="star-list">
<li>근대 이전 권력 = <b>"죽게 만들고"</b>, 자본주의 권력 = <b>"살게 만들되 쓸모없으면 방치"</b></li>
<li><b>호모 사케르</b> = 조에(생물학적 생명)만 남고 비오스(정치적 삶)를 박탈당한 존재 (아감벤)</li>
<li>조에(생물학적 생명) vs 비오스(정치적 생명) — 반드시 구분</li>
<li><b>손상(impairment)</b> = 신체적 결함 / <b>장애(disability)</b> = 사회가 만들어내는 불리함·배제</li>
<li><b>"손상을 장애로 만드는 것은 사회다"</b> (UPIAS)</li>
<li>마이클 올리버 = 질문의 주어를 <b>개인 → 사회 환경</b>으로 전환</li>
<li>마서즈 비니어드 섬 / 나바조 인디언 → 손상도 <b>사회적으로 구성됨</b></li>
<li><b>"의존 자원이 많을수록 독립적 삶을 살 수 있다"</b> — 스웨덴 콘라드 사례</li>
<li>사회복지 <b>전달체계</b>(정책) ≠ 사회복지 <b>정치</b>(이념+세력+정책)</li>
<li>장애인도 <b>동등한 시민으로 공동체에 참여</b> — 의식화 → 권력 → 조직화 → 연대</li>
</ul>` },

  ]
},
{ num: "13강", name: "노년과 철학", icon: "👴",
  cards: [

    /* ───────── 1. 노인의 첫 번째 이미지 ───────── */
    { icon: "📂", title: "1. 노인의 첫 번째 이미지 — No人", html: `
      <div class="hbox hbox-yellow">강의 흐름: 노인 이미지 해체 → 나이 든 보통 사람으로 살기 위한 조건 탐색 → <b>선배 시민</b>이라는 실천적 관점으로 마무리</div>
    `},

    { icon: "🚫", title: "No人 — 부정적 이미지", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="sub">사람들이 떠올리는 노인 이미지</div>
      <div class="badge-row">
        <span class="badge badge-red">허약하다</span>
        <span class="badge badge-red">힘이 없다</span>
        <span class="badge badge-red">할 일이 없다</span>
        <span class="badge badge-red">도움이 필요하다</span>
        <span class="badge badge-red">고집불통</span>
        <span class="badge badge-red">자기중심적</span>
        <span class="badge badge-red">쓸모없는 존재</span>
        <span class="badge badge-red">사회적 짐</span>
      </div>
      <div class="divider"></div>
      <table class="comp-table">
        <tr><th>이미지 유형</th><th class="th-blue">내용</th></tr>
        <tr><td>돌봄의 대상</td><td>허약하고 의존적인 존재</td></tr>
        <tr><td>불통의 존재</td><td>고집스럽고 소통하기 어려운 존재</td></tr>
        <tr><td>쓸모없는 존재</td><td>고용 시장에서 생산력·상품 가치가 현저히 떨어지는 존재</td></tr>
      </table>
    `},

    { icon: "📊", title: "분리 이론 (Disengagement Theory)", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-blue">노인이 되면 <b>경제적·사회적·심리적</b>으로 사회에서 분리된다고 설명하는 관점</div>
      <div class="flow" style="flex-direction:column;gap:6px;margin:10px 0">
        <span class="flow-item" style="background:var(--c3l);color:var(--c3)">경제적 분리 → 노인 빈곤으로 드러남</span>
        <span class="flow-arrow">▼</span>
        <span class="flow-item" style="background:var(--c4l);color:var(--c4)">사회적 분리 → 친구·가족과 만남·여행·취미 불가 → 고립</span>
        <span class="flow-arrow">▼</span>
        <span class="flow-item" style="background:var(--c5l);color:var(--c5)">심리적 분리 → 빈곤+고립 결합 → 고독·외로움</span>
      </div>
      <div class="sub">한국 통계 (분리이론을 뒷받침)</div>
      <table class="comp-table">
        <tr><th>지표</th><th class="th-red">수치</th></tr>
        <tr><td>노인 빈곤율</td><td><b>40.4%</b> (2020) (OECD 1위)</td></tr>
        <tr><td>노인 취업률</td><td>36.2% (2022) (단, 대부분 질 나쁜 일자리)</td></tr>
        <tr><td>노인 자살률</td><td>인구 10만 명당 <b>39.9명</b></td></tr>
      </table>
      <div class="hbox hbox-red">취업률이 높아 보여도 <b>사회로부터 분리된 채 홀로 하는 질 나쁜 일자리</b>라는 점이 핵심</div>
    `},

    { icon: "⚠️", title: "연령 차별주의 (Ageism)", html: `
      <div class="hbox hbox-blue">나이 때문에 받는 <b>부정적 태도·부당한 대우</b></div>
      <div class="sub">어르신 언어 (Elderspeak) 사례</div>
      <ul class="pts red">
        <li>"어르신 여기 보세요. 들리세요?"</li>
        <li>"밖에 나가지 마시고요, 위험해요."</li>
        <li>"약은 꼭 정해진 시간에 드시고요. 아셨죠? 아셨죠?"</li>
        <li>또박또박·천천히 말하기 — 유아·어린이를 대하듯 반복·확인</li>
      </ul>
      <div class="sub">왜 차별인가?</div>
      <ul class="pts">
        <li>노인을 육체·정신이 쇠퇴한 상태로 <b>전제</b>하고</li>
        <li>그렇지 않을 수 있음에도 불구하고 <b>일반화·범주화</b>하기 때문</li>
      </ul>
      <div class="hbox hbox-purple">
        <b>마거리 크루생크(Margery Cruikshank)</b>: "연령 차별주의의 더 심각한 문제는 <b>노인의 비인간화</b>다."<br>
        <span style="font-size:0.9em;color:var(--muted)">→ 어린이·청소년은 '성장 후 독립할 존재'로 보지만, 노인은 '인간의 능력이 점점 축소되어 결국 인간으로서의 기본 능력을 잃게 될 존재'로 전제하기 때문</span>
      </div>
    `},

    { icon: "🔗", title: "No人의 완성 — 내면화 과정", html: `
      <div class="flow" style="flex-direction:column;gap:6px">
        <div style="text-align: center;">
        <span class="flow-item" display=>분리 이론 (구조)</span>
        <span class="flow-arrow">＋</span>
        <span class="flow-item">연령 차별주의 (시선)</span>
        </div>
        <span class="flow-arrow">▼</span>
        <span class="flow-item" style="background:var(--c4l)">노인 스스로 내면화<br>"아, 늙으면 죽어야 돼…" </span>
        <span class="flow-arrow">▼</span>
        <span class="flow-item" style="background:var(--c3l);color:var(--c3)">노인 (No人)</span>
      </div>
      <div class="sub" style="margin-top:12px">짤짤이 순례길 사례</div>
      <ul class="pts red">
        <li>새벽부터 성당·교회를 돌며 500~1,000원을 받는 노인들</li>
        <li>"살다 못 살면 그냥 죽지" → <b>숙명론적 태도</b></li>
        <li>"후손들이 세금이라도 많이 낼까 봐 두렵다" → 분리 이론이 만들어낸 <b>자기 인식의 내면화</b></li>
      </ul>
    `},

    /* ───────── 2. 노인의 두 번째 이미지 ───────── */
    { icon: "📂", title: "2. 노인의 두 번째 이미지 — Know人", html: `
    <span class="kichul">⭐ 기출</span>
      <div class="badge-row">
        <span class="badge badge-green">지혜</span>
        <span class="badge badge-green">칭송</span>
        <span class="badge badge-green">도서관 이미지</span>
        <span class="badge badge-green">현자(賢者)</span>
      </div>
    `},

    { icon: "📚", title: "Know人 — 지혜의 이미지", html: `
      <div class="hbox hbox-green">
        "노인 한 명이 죽는 것은 <b>도서관 하나가 사라지는 것</b>과 같다"<br>
        "집에 노인이 없다면 옆집에 가서 빌려서라도 알아라"
      </div>
      <ul class="pts green">
        <li>전통(농경) 사회에서 노인의 경험·지식이 매우 중요했던 시대의 관점</li>
        <li>농사, 날씨 변화, 가족·이웃 관계 등에서 해박한 경험 보유</li>
      </ul>
      <div class="divider"></div>
      <div class="sub">노마지지 (老馬之智) <span class="kichul">⭐ 기출</span></div>
      <div class="flow">
        <span class="flow-item">춘추전국 시대 왕, 귀환 중 길을 잃음</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">가장 나이 많은 말을 앞장세움</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">늙은 말이 고향길을 앎</span>
      </div>
      <div class="hbox hbox-blue" style="margin-top:10px">오랜 경험과 연륜으로 <b>공동체가 나아갈 길을 알려주는 존재</b> = Know人</div>
    `},

    { icon: "🎭", title: "Know人 이미지의 이면 — '어르신다움'의 압박", html: `
      <table class="comp-table">
        <tr><th>요구되는 이미지</th><th class="th-red">내용</th></tr>
        <tr><td>지혜로워야 함</td><td>현명한 판단을 항상 해야 함</td></tr>
        <tr><td>욕망이 없어야 함</td><td>사랑·연애조차 허용 안 됨</td></tr>
        <tr><td>참아야 함</td><td>선호·선택을 표현하면 안 됨</td></tr>
        <tr><td>양보해야 함</td><td>주어진 대로 살아야 함</td></tr>
        <tr><td>멋진 외모 유지</td><td>백발이 성성한 어른의 모습</td></tr>
      </table>
      <ul class="pts red">
        <li>은퇴 후 춤을 배우면 → "나이 들어 노망이야"</li>
        <li>지혜롭지 않으면 → "나잇값도 못한다"</li>
      </ul>
      <div class="hbox hbox-red">No人은 <b>비하</b>하고, Know人은 <b>칭송</b>하지만 — 둘 다 노인의 실제 삶을 <b>억압</b>한다</div>
    `},

    { icon: "🌟", title: "액티브 시니어 (Active Senior)", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-blue">은퇴 후에도 활동적으로 여행·취미·여가·소비를 즐기며 개성을 표현하는 노인 (대표: '꽃보다 할배')</div>
      <div class="sub">세 가지 하위 개념</div>
      <table class="comp-table">
        <tr><th>개념</th><th class="th-green">내용</th></tr>
        <tr><td><b>활동적 노화</b></td><td>활기찬 노년, 행복한 노년</td></tr>
        <tr><td><b>생산적 노화</b></td><td>경제적 능력, 경제적 참여, 경제적 기여</td></tr>
        <tr><td><b>성공적 노화</b></td><td>질병과 장애의 낮은 가능성, 높은 인지적, 물리적 기능 유지, 삶에 적극적인 참여</td></tr>
      </table>
      <div class="sub">액티브 시니어의 조건 (한계)</div>
      <ul class="pts red">
        <li>① 스스로 충분한 노후 대비를 해놓은 경우</li>
        <li>② 자녀들이 잘 돼서 효성껏 부양해주는 경우</li>
      </ul>
      <div class="hbox hbox-red"><b>경제적 기반이 있는 소수에게만 가능한 이미지</b></div>
    `},

    { icon: "🗂️", title: "세 가지 노인 이미지 종합 정리", html: `
      <table class="comp-table">
        <tr><th>이미지</th><th class="th-blue">특징</th><th class="th-red">문제점</th></tr>
        <tr><td><b>No人</b></td><td>체념·빈곤·숙명론</td><td>비인간화·차별</td></tr>
        <tr><td><b>Know人</b></td><td>지혜·현자·칭송</td><td>'어르신다움'이라는 부담·억압</td></tr>
        <tr><td><b>액티브 시니어</b></td><td>성공·개성·활동적</td><td>소수에게만 가능한 이상</td></tr>
      </table>
      <div class="hbox hbox-yellow">세 이미지 모두 노인을 <b>단순화·획일화·일반화</b>한다는 공통적 문제가 있다</div>
    `},

    /* ───────── 3. 나이든 보통사람 ───────── */
    { icon: "📂", title: "3. 나이든 보통사람", html: `
      <div class="hbox hbox-green">No人(X), Know人(X), 액티브 시니어도 소수만 가능 → <b>그냥 "나이 든 보통 사람"으로 살기를 원한다</b></div>
    `},

    { icon: "👁️", title: "총체성의 눈", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-blue"><b>"노인들은 그 수만큼이나 다양하다"</b></div>
      <ul class="pts">
        <li>NO人·Know人·액티브 시니어 모두 노인을 <b>단순화·획일화·일반화</b>하는 시선</li>
        <li><b>총체성의 눈</b>: 각각의 노인은 모두 다른 개성·능력·개인적 상황·사회적 상황을 가진 존재</li>
        <li>신체적 능력은 저하됐어도 정신적 능력이 더 왕성할 수 있음</li>
        <li>신체 기능도 부위마다 능력의 차이가 다름</li>
      </ul>
      <div class="hbox hbox-green"><b>차이와 다양성을 인정하는 것</b>이 총체성의 눈</div>
    `},

    { icon: "🌀", title: "세상에 던져진 존재 — 실존주의적 이해", html: `
      <span class="kichul">⭐ 기출</span>
      <table class="comp-table">
        <tr><th>개념</th><th class="th-blue">의미</th></tr>
        <tr><td><b>기투(企投)</b></td><td>세상에 그냥 던져진 존재 (수동적)</td></tr>
        <tr><td><b>투기(投企)</b></td><td>스스로 의식을 갖고 능동적으로 세상에 나를 던지는 것 (영어: Project)</td></tr>
      </table>
      <div class="flow" style="flex-direction:column;gap:6px;margin-top:10px">
        <span class="flow-item">세상에 던져진 노인</span>
        <span class="flow-arrow">     ▼ (선택)</span>
        <div style="display:flex;gap:8px">
          <span class="flow-item" style="flex:1;background:var(--c3l);color:var(--c3);font-size:0.85em">순응<br>No·Know<br> 틀 속에서<br>체념·숙명론</span>
          <span class="flow-item" style="flex:1;background:var(--c2l);color:var(--c2);font-size:0.85em">돌파<br>나이 든<br>보통 사람의<br>삶을 살아감</span>
        </div>
      </div>
    `},

    { icon: "🌹", title: "빵과 장미 — 나이 든 보통 사람의 조건", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="sub">장애와의 비교 (동일한 논리 구조)</div>
      <table class="comp-table">
        <tr><th>대상</th><th class="th-red">이분법적 선택지</th><th class="th-green">진짜 답</th></tr>
        <tr><td>장애인</td><td>장애 극복 OR 절망에 빠진 존재</td><td>그냥 <b>보통 사람</b></td></tr>
        <tr><td>노인</td><td>No人 OR 액티브 시니어</td><td>그냥 <b>나이 든 보통 사람</b></td></tr>
      </table>
      <div class="divider"></div>
      <div class="sub">보통 사람으로 살기 위한 조건</div>
      <div class="flow">
        <span class="flow-item" style="background:var(--c4l)">🍞 빵 (생존)<br><small>물질적 생존 조건<br>권리로 요구 가능</small></span>
        <span class="flow-arrow">＋</span>
        <span class="flow-item" style="background:var(--c7l)">🌹 장미 (의미)<br><small>삶의 의미·존엄·개성</small></span>
        <span class="flow-arrow">→</span>
        <span class="flow-item" style="background:var(--c2l)">🏠 시민의 집<br><small>안에서만 가능</small></span>
      </div>
      <div class="hbox hbox-blue" style="margin-top:10px"><b>시민의 집</b>: 빵을 권리로 요구하고, 개성과 고유성을 가진 구성원들로 이루어지며, 독립적 삶을 위한 의존 체계가 만들어진 공동체</div>
    `},

    /* ───────── 4. 노인은 선배시민이다 ───────── */
    { icon: "📂", title: "4. 노인은 선배시민이다", html: `
      <div class="badge-row">
        <span class="badge badge-purple">시민권 자각</span>
        <span class="badge badge-purple">공동체 참여</span>
        <span class="badge badge-purple">후배 시민과 연대</span>
      </div>
    `},

    { icon: "🏛️", title: "선배 시민 (Social Senior Citizen) 의 정의", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-purple">
        "<b>시민권이 당연한 권리임을 자각</b>하고, 시민권을 실현하기 위해 <b>공동체에 참여</b>하며, <b>후배 시민과 함께</b> 인간이자 시민으로서 목소리를 내는 노인"
      </div>
      <div class="sub">노인도 시민이다 — 세 가지 의미</div>
      <table class="comp-table">
        <tr><th>시민의 속성</th><th class="th-purple">노인에 적용</th></tr>
        <tr><td>자기 목소리를 가진 존재</td><td>자기 목소리를 가진 <b>나이 든 보통 존재</b></td></tr>
        <tr><td>권리와 권력을 가진 존재</td><td>권리와 권력을 가진 <b>나이 든 존재</b></td></tr>
        <tr><td>공동체에 참여하는 존재</td><td>공동체에 참여하는 <b>나이 든 존재</b></td></tr>
      </table>
    `},

    { icon: "🤝", title: "소셜 시니어 시티즌 (Social Senior Citizen)", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-blue"><b>소셜(Social)</b>을 앞에 붙이는 이유: 노인도 다른 모든 인간과 마찬가지로 <b>사회적 관계 속에 있는 개인</b>임을 강조</div>
      <div class="sub">인간의 정체성 = 관계가 만들어내는 것</div>
      <div class="flow">
        <span class="flow-item">가족 관계</span>
        <span class="flow-arrow">→</span>
        <span class="flow-item">학교 친구</span>
        <span class="flow-arrow">→</span>
        <span class="flow-item">지역 관계</span>
        <span class="flow-arrow">→</span>
        <span class="flow-item">직장 관계</span>
        <span class="flow-arrow">→</span>
        <span class="flow-item">수많은 관계의 의미망</span>
      </div>
      <div class="hbox hbox-yellow" style="margin-top:10px">노인을 <b>사회적 관계 속에 있는 개인</b>으로 볼 때에만 NO·Know의 차별적 시선에서 벗어날 수 있다</div>
    `},

    { icon: "🔤", title: "선배는 명사가 아니라 동사다", html: `
      <span class="kichul">⭐ 기출</span>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-red">명사로서의 선배 ✗</th><th class="th-green">동사로서의 선배 ✓</th></tr>
        <tr><td>의미</td><td>직장·군대·학교 선배처럼 단순히 먼저 태어난 사람</td><td><b>먼저 한다, 마중한다</b><br>시민의 삶을 먼저 살아가며 후배 시민과 함께 공동체의 길을 걷는 것</td></tr>
      </table>
      <div class="hbox hbox-purple" style="margin-top:10px">선배 시민에서 핵심은 <b>선배</b>가 아니라 <b>시민</b> — 선배 시민·후배 시민 모두 <b>같은 시민</b> (상대적 개념)</div>
    `},

    { icon: "✅", title: "선배 시민의 실천 내용", html: `
      <span class="kichul">⭐ 기출</span>
      <table class="comp-table">
        <tr><th>실천</th><th class="th-blue">내용</th></tr>
        <tr><td><b>학습 (세상읽기)</b></td><td>왜 노인은 No·Know人으로 불리는지, 어떤 구조가 강제하는지를 읽어나가기</td></tr>
        <tr><td><b>소통과 연대</b></td><td>주변 동료와 토론, 후배 시민들과 소통·연대</td></tr>
        <tr><td><b>변화 참여 (세상만들기)</b></td><td>마을·지역·공동체 전체의 변화에 참여</td></tr>
      </table>
      <div class="hbox hbox-green">이를 통해: <b>빵을 권리로 요구</b> + <b>공동체 참여로 장미(의미)를 얻음</b> + <b>돌봄의 대상 → 돌봄의 주체</b>로 전환</div>
    `},

    /* ───────── 5. 노년과 사회복지정치 ───────── */
    { icon: "📂", title: "5. 노년과 사회복지정치", html: `
      <div class="badge-row">
        <span class="badge badge-blue">산업화 시대</span>
        <span class="badge badge-red">신자유주의 시대</span>
        <span class="badge badge-green">자식 농사 → 국가 농사</span>
      </div>
    `},

    { icon: "⚖️", title: "산업화 시대 vs 신자유주의 시대", html: `
      <table class="comp-table">
        <tr><th>구분</th><th>산업화 시대</th><th class="th-blue">신자유주의 시대 (현재)</th></tr>
        <tr><td>경제 성장</td><td>고성장·일자리 풍부</td><td>저성장·좋은 일자리 부족</td></tr>
        <tr><td>물가</td><td>낮음</td><td>높음 (특히 주거·교육비)</td></tr>
        <tr><td>자녀 수</td><td>많음</td><td>적음</td></tr>
        <tr><td>자녀 부양 능력</td><td>가능</td><td>본인 생계도 빠듯</td></tr>
        <tr><td>수명</td><td>짧음</td><td>대폭 연장</td></tr>
        <tr><td><b>노후 전략</b></td><td><b>자식 농사</b></td><td><b>국가 농사</b></td></tr>
      </table>
    `},

    { icon: "🌾", title: "자식 농사 → 국가 농사로의 전환", html: `
      <div class="sub">산업화 시대의 논리</div>
      <div class="hbox hbox-blue">"애를 잘 키워놓으면 내 노후가 대비됐다"<br><small>→ 빈곤한 노년 = 자식들의 불효 탓</small></div>
      <div class="sub">현재의 논리</div>
      <div class="hbox hbox-red">자녀들이 부모를 부양하기는커녕 본인 먹고살기도 힘들다<br>→ <b>가족은 더 이상 안전한 피난처가 될 수 없다</b></div>
      <div class="hbox hbox-purple"><b>빈곤한 노년을 만든 책임</b> = 국가의 행정 책임자들에게 요구하고 비판해야 할 시대<br>"캐나다 총리가 우리 집 장남이에요" (캐나다 복지국가 다큐멘터리)</div>
    `},

    { icon: "🏠", title: "시민의 집 — 한 손(Hansson) 총리의 비유", html: `
      <div class="hbox hbox-blue" style="font-size:0.9em">"훌륭한 가족은 그 어떤 구성원도 특별 대우하거나 천대하지 않습니다. 형제들 간에 평등, 배려, 협력, 도움이 존재합니다. 이를 국민과 시민의 위대한 가족 개념에 적용할 경우, 이는 <b>특권을 가진 자와 천대받는 자, 지배자와 종속자, 부자와 빈자, 약탈자와 약탈당한 자로 갈라놓는 모든 사회적·경제적 장벽의 철폐</b>를 의미합니다."</div>
      <div class="sub">시민의 집의 특징</div>
      <table class="comp-table">
        <tr><th>요소</th><th class="th-green">내용</th></tr>
        <tr><td>평등</td><td>모든 구성원을 동등하게 대우</td></tr>
        <tr><td>배려와 협력</td><td>편애·홀대 없음</td></tr>
        <tr><td>사회·경제적 장벽 철폐</td><td>불평등한 구조 제거</td></tr>
        <tr><td>독립을 위한 의존 체계</td><td>빵과 장미가 보장되는 공동체</td></tr>
      </table>
      <div class="hbox hbox-yellow">핵심 과제: <b>가족의 집 → 시민의 집</b>으로의 전환</div>
    `},

    { icon: "🔄", title: "선배 시민의 실천 = 시민의 집 만들기", html: `
    <span class="kichul">⭐ 기출</span>
      <div class="flow" style="flex-direction:column;gap:6px">
        <div style="display:flex;gap:8px">
          <span class="flow-item" style="flex:1;background:var(--c1l)">📖<br>학습<br>(세상읽기)</span>
          <span class="flow-arrow" style="align-self:center">＋</span>
          <span class="flow-item" style="flex:1;background:var(--c2l)">🤝<br>소통·연대<br>(후배 시민과)</span>
          <span class="flow-arrow" style="align-self:center">＋</span>
          <span class="flow-item" style="flex:1;background:var(--c4l)">🌍<br>변화 참여<br>(세상만들기)</span>
        </div>
        <span class="flow-arrow">▼</span>
        <span class="flow-item" style="background:var(--c5l);color:var(--c5)">🏠 시민의 집</span>
        <span class="flow-arrow">▼</span>
        <span class="flow-item" style="background:var(--c2l);color:var(--c2)">나이 든 보통 사람으로 살 수 있는 공동체</span>
      </div>
    `},

    /* ───────── 핵심 요약 ───────── */
    { icon: "📋", title: "13강 핵심 요약 — 시험 포인트", html: `
      <ul class="star-list">
        <li><b>No人</b>: 분리 이론 + 연령 차별주의가 만들어낸 부정적 이미지 — 스스로 내면화되면 숙명론으로 이어짐</li>
        <li><b>분리 이론</b>: 경제적·사회적·심리적 분리 — 한국 노인 빈곤율 <b>40.4%</b>(OECD 1위), 자살률 10만 명당 39.9명</li>
        <li><b>연령 차별주의(Ageism)</b>: 어르신 언어(Elderspeak)가 대표 사례 — 크루생크: "더 심각한 것은 <b>노인의 비인간화</b>"</li>
        <li><b>Know人</b>: 지혜·도서관 이미지 / 노마지지 — '어르신다움'의 압박이라는 또 다른 억압 존재</li>
        <li><b>액티브 시니어</b>: 활동적·생산적·성공적 노화 — <b>경제적 기반 있는 소수에게만 가능</b></li>
        <li><b>총체성의 눈</b>: 노인을 단순화·획일화하지 않고, 그 수만큼이나 다양한 존재로 바라보는 것</li>
        <li><b>빵(생존) + 장미(의미)</b> = 나이 든 보통 사람으로 살기 위한 조건 → <b>시민의 집</b> 안에서만 가능</li>
        <li><b>기투 vs 투기</b>: 수동적으로 던져진 존재(기투) vs 능동적으로 세상에 자신을 던지는 것(투기)</li>
        <li><b>선배 시민의 정의</b>: 시민권을 자각하고, 공동체에 참여하며, 후배 시민과 함께 목소리를 내는 노인</li>
        <li><b>선배는 동사</b>: 먼저 시민의 삶을 살며 후배를 마중하는 것 — 핵심은 <b>시민</b></li>
        <li><b>소셜 시니어 시티즌</b>: 노인도 사회적 관계 속에 있는 개인 — 관계가 인간의 정체성을 구성함</li>
        <li><b>자식 농사 → 국가 농사</b>: 저성장·핵가족화·수명 연장 시대 → 시민의 집 만들기가 핵심 과제</li>
        <li><b>시민의 집</b>: 한 손 총리의 비유 — 사회·경제적 장벽이 없는 평등·배려·협력의 공동체</li>
        <li><b>선배 시민의 실천</b>: 학습(세상읽기) → 소통·연대 → 변화 참여(세상만들기)</li>
      </ul>
    `},

  ]
},
{ num: "14강", name: "노동과 철학", icon: "⚙️",
  cards: [

    /* ── 섹션 구분 ── */
    { icon: "📂", title: "1. 노동의 새로운 윤리", html: `
      <div class="hbox hbox-blue">
        11강(여성) → 12강(장애) → 13강(노년) → <b>14강(노동)</b>: 모든 강의를 관통하는 핵심 주제
      </div>
      <ul class="pts">
        <li>자본주의 시장경제 속 <b>생존이 보장된 사람 vs 그렇지 못한 사람</b>의 차이가 가장 근본적</li>
        <li>노동의 의미는 <b>역사적으로 달랐다</b> → 어떤 과정을 거쳐 지금과 같이 이해하게 되었는지 파악이 출발점</li>
      </ul>
    ` },

    { icon: "🏛️", title: "종교개혁 이전의 노동 인식", html: `
      <ul class="pts red">
        <li>고대(플라톤·아리스토텔레스): 지배 계급은 <b>생계를 위한 노동을 하지 않음</b></li>
        <li>노동 = <b>여성과 노예</b>의 일 → 도덕적으로 <b>덜 가치 있는</b> 활동</li>
        <li>도덕적으로 가치 있는 일: 학문·예술·문화·종교(성직자)</li>
        <li>중세까지도 동일: <b>노동 = 도덕적 가치 낮음</b></li>
      </ul>
    ` },

    { icon: "✝️", title: "루터의 종교개혁 — 소명(Beruf)", html: `
      <span class="kichul">⭐ 기출</span>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">내용</th></tr>
        <tr><td>학자</td><td>마르틴 루터</td></tr>
        <tr><td>계기</td><td>중세 교회 부패 → 면죄부 판매 비판 → 95개조 반박문</td></tr>
        <tr><td>핵심 개념</td><td><b>소명(Beruf, 베루프)</b></td></tr>
        <tr><td>의미 ①</td><td>신의 부름 (성직자의 길)</td></tr>
        <tr><td>의미 ②</td><td>천직으로서의 직업 — 내 직업이 곧 신의 부름</td></tr>
        <tr><td>결론</td><td>노동 = 종교적·도덕적으로 <b>가치 있는 것</b></td></tr>
      </table>
      <div class="hbox hbox-yellow" style="margin-top:10px">
        루터 이전: 노동 = 도덕적으로 낮은 것 → 루터 이후: <b>노동 = 종교적·도덕적으로 가치 있는 것</b>으로 역전
      </div>
    ` },

    { icon: "🙏", title: "칼뱅의 예정설 — 근면·검약·부의 축적", html: `
      <span class="kichul">⭐ 기출</span>
      <ul class="pts purple">
        <li><b>장 칼뱅(1509~1564)</b>: 예정설로 유명</li>
        <li>예정설: 신이 태어날 때부터 천국/지옥 여부를 <b>미리 결정</b></li>
        <li>핵심 질문: "나는 천국에 가는 걸까?"</li>
      </ul>
      <div class="hbox hbox-purple">
        칼뱅의 답: <b>"정당하게 번 돈은 하나님 나라에 예정된 증표다"</b><br>
        사업 번창·부의 축적 = 천국 예정의 증거
      </div>
      <table class="comp-table" style="margin-top:10px">
        <tr><th>덕목</th><th class="th-blue">내용</th></tr>
        <tr><td>근면성실</td><td>열심히 일하는 것</td></tr>
        <tr><td>근검절약</td><td>사치·낭비하지 않는 것</td></tr>
        <tr><td>부의 축적</td><td>근면·검약의 결과 → 천국 예정의 증표</td></tr>
      </table>
    ` },

    { icon: "⚠️", title: "종교개혁 이후: 노동하지 않는 자 = 부도덕한 자", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="flow" style="flex-wrap:wrap;gap:6px">
        <span class="flow-item">일하지 않는 자</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">신에게 반항</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">사회 비공헌</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">죄악에 물든 자</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item badge-red">부도덕한 자</span>
      </div>
      <ul class="pts red" style="margin-top:10px">
        <li>노동하지 않고 가난한 삶 = <b>도덕적으로 열등한 삶</b>이라는 인식 형성</li>
      </ul>
    ` },

    { icon: "🔒", title: "17세기 '대감금'의 시대", html: `
      <ul class="pts">
        <li>배경: 인클로저 운동으로 토지를 잃은 농민, 면직 병사, 실직 직인, 가난한 학생, 병자</li>
        <li>공통점: <b>노동하지 않는 자들</b></li>
        <li>대응: 수용시설(Hospital의 어원)에 <b>강제 감금</b></li>
      </ul>
      <div class="badge-row">
        <span class="badge badge-blue">암스테르담 교도소 건립(1662)</span>
        <span class="badge badge-gray">전 유럽으로 확산</span>
      </div>
      <div class="hbox hbox-red" style="margin-top:10px">
        <b>칼뱅주의 영향: "노동하지 않음 = 부도덕"</b> → 감금 시설이 먼저 세워짐
      </div>
    ` },

    { icon: "📖", title: "스마일즈 《자조론》(1859)", html: `
      <div class="hbox hbox-yellow">
        "일할 수 있는 신체를 가지고도 일하지 않는 것은 <b>개인의 도덕적 무책임</b>이다"
      </div>
      <ul class="pts green">
        <li>19세기: 노동과 도덕의 연결 관점이 <b>완전히 뿌리내림</b></li>
        <li>노동 = 개인의 <b>도덕적 의무</b>라는 인식 사회 전반에 정착</li>
      </ul>
    ` },

    /* ── 섹션 구분 ── */
    { icon: "📂", title: "2. 자본주의의 노동 철학", html: `
      <div class="hbox hbox-blue">
        <b>노동은 개인의 윤리가 아니라, 관계의 윤리에 대한 문제이다</b>
      </div>
      <ul class="pts">
        <li>노동 = 인간과 인간 사이에서 벌어지는 일</li>
        <li>따라서 노동 문제는 <b>관계의 윤리적 관점</b>으로 바라보아야 함</li>
      </ul>
    ` },

    { icon: "🔄", title: "과거 vs 새로운 생산 양식", html: `
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">과거의 생산 양식</th><th class="th-green">새로운 생산 양식(산업혁명 이후)</th></tr>
        <tr><td>동력</td><td>자연적 힘(바람·물·동물·인체)</td><td>인공적 힘(기계)</td></tr>
        <tr><td>관계</td><td>지배-종속(노예·농노)</td><td>계약적 관계(원칙적 자유)</td></tr>
        <tr><td>착취</td><td>가시적(뺏기는 것이 보임)</td><td><b>비가시적</b>(보이지 않음)</td></tr>
      </table>
      <div class="sub" style="margin-top:10px">두 가지 핵심 차이</div>
      <ul class="pts red">
        <li><b>자유롭다</b>: 원칙적으로 자유로운 계약 관계 → 실질적 자유는 아님 (그만두면 생계 위협)</li>
        <li><b>보이지 않는다</b>: 착취가 임금 구조 안에 숨겨짐</li>
      </ul>
    ` },

    { icon: "💰", title: "노동가치론 — 애덤 스미스", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-blue">
        <b>Adam Smith(1723~1790)</b><br>
        "재화나 서비스의 경제적 가치는 필요한 <b>노동시간</b>에 의해 결정된다"
      </div>
      <div class="flow">
        <span class="flow-item">5시간 노동가치의 성</span>
        <span class="flow-arrow">+</span>
        <span class="flow-item">20시간 노동</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">25시간 가치</span>
      </div>
      <ul class="pts green" style="margin-top:8px">
        <li>노동이 <b>가치를 만들어낸다</b></li>
      </ul>
    ` },

    { icon: "🏡", title: "노동이 소유권의 기초다 — 존 로크", html: `
      <ul class="pts">
        <li><b>존 로크(1632~1704)</b>: 자연권 = 생명 + 자유 + 재산</li>
      </ul>
      <div class="flow">
        <span class="flow-item">공유물</span>
        <span class="flow-arrow">+</span>
        <span class="flow-item">개인의 노동</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item badge-blue">배타적 소유물(오로지 나의 것)</span>
      </div>
      <ul class="pts green" style="margin-top:8px">
        <li>노동을 통해 자연에서 취득한 것은 개인의 <b>정당한 재산</b></li>
      </ul>
    ` },

    { icon: "🔴", title: "자본 축적과 노동 착취 — 마르크스", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="sub">자본 순환 공식</div>
      <div class="flow" style="flex-wrap:wrap;gap:6px">
        <span class="flow-item">M(화폐)</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">C(LP노동력+MP생산수단)</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">P(생산과정)</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">C'(잉여상품)</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item badge-red">M'(M+α 잉여가치)</span>
      </div>
      <table class="comp-table" style="margin-top:10px">
        <tr><th>공식</th><th class="th-blue">설명</th></tr>
        <tr><td>C→M→C'</td><td>사기 위해 파는 것 (일반 교환)</td></tr>
        <tr><td><b>M→C→M'</b></td><td>팔기 위해 사는 것 (<b>자본주의적 축적</b>)</td></tr>
      </table>
      <div class="hbox hbox-red" style="margin-top:10px">
        자본가는 M→M' 순환으로 <b>잉여가치(α)를 축적</b> → 이것이 착취의 본질
      </div>
    ` },

    { icon: "⛓️", title: "착취와 소외", html: `
      <span class="kichul">⭐ 기출</span>
      <table class="comp-table">
        <tr><th>개념</th><th class="th-red">내용</th></tr>
        <tr><td>착취</td><td>노동시간·강도 조정을 통해 잉여가치 추출</td></tr>
        <tr><td>사물화</td><td>인간 = 노동력 = 상품으로 취급됨</td></tr>
        <tr><td>소외</td><td>노동생산물·노동과정·동료·인간본성으로부터 멀어짐</td></tr>
      </table>
      <div class="sub" style="margin-top:10px">소외의 4가지 측면</div>
      <ul class="star-list">
        <li>노동 <b>생산물</b>로부터의 소외 — 내가 무엇을 만드는지 모름</li>
        <li>노동 <b>과정</b>으로부터의 소외 — 노동 과정을 통제하지 못함</li>
        <li><b>동료 인간</b>과의 소외 — 경쟁·감시·관리 관계로 변질</li>
        <li><b>인간 본성</b>으로부터의 소외 — 인간이 기계 부품, 톱니바퀴로 전락</li>
      </ul>
      <div class="hbox hbox-yellow" style="margin-top:10px">
        📽️ 찰리 채플린 〈모던 타임즈〉(1936): 컨베이어 벨트에 몸을 종속시키는 노동자 묘사
      </div>
    ` },

    /* ── 섹션 구분 ── */
    { icon: "📂", title: "3. 노동과 인간적 삶", html: `
      <div class="sub">일(work)의 세 가지 의미</div>
      <div class="badge-row">
        <span class="badge badge-blue">💵 돈 — 생계를 위한 임금</span>
        <span class="badge badge-green">🤝 참여 — 공동체·관계 참여</span>
        <span class="badge badge-purple">💬 관계 — 새로운 인간관계 형성</span>
      </div>
    ` },

    { icon: "🧠", title: "한나 아렌트 — 인간의 활동적 삶(vita activa)", html: `
      <span class="kichul">⭐ 기출</span>
      <table class="comp-table">
        <tr><th>구분</th><th class="th-blue">노동(Labor)</th><th class="th-green">작업(Work)</th><th class="th-purple">행위(Action)</th></tr>
        <tr><td>영역</td><td>사적</td><td>사적</td><td><b>공적</b></td></tr>
        <tr><td>성격</td><td>도구적</td><td>도구적</td><td><b>본질적</b></td></tr>
        <tr><td>내용</td><td>자연의 요구에 종속</td><td>인공적 세계 제작</td><td><b>새로운 관계 창조</b></td></tr>
        <tr><td>목적</td><td>생존(빵)</td><td>학문·예술</td><td>공동체 참여</td></tr>
      </table>
      <ul class="pts purple" style="margin-top:10px">
        <li><b>노동(Labor)</b>: 먹고살기 위한 활동 → 자연의 요구에 종속</li>
        <li><b>작업(Work)</b>: 자연물에 인공 개입으로 영속적인 것 창조 (예술·건축·학문)</li>
        <li><b>행위(Action)</b>: 공동체 참여로 새로운 관계 변화 → <b>가장 인간적인 활동</b></li>
      </ul>
      <div class="hbox hbox-purple">
        "노동을 넘어 행위로" → "노동으로부터의 자유를 넘어 <b>행위를 통한 삶의 자유로</b>"
      </div>
    ` },

    { icon: "🍞", title: "생존 문제 해결 방식 (빵의 문제)", html: `
      <div class="hbox hbox-yellow">
        인간은 생존 문제(빵)가 해결되어야 <b>의미 있는 작업과 행위</b>가 가능하다
      </div>
      <table class="comp-table" style="margin-top:10px">
        <tr><th>방식</th><th class="th-blue">설명</th></tr>
        <tr><td>시장임금</td><td>고용시장에 노동력 판매 → 임금 수령 (한국 90% 이상 의존)</td></tr>
        <tr><td>참여임금</td><td>공동체 참여 활동에 대한 보상</td></tr>
        <tr><td>사회임금</td><td>공동체에 필요한 일에 대한 보상</td></tr>
        <tr><td>연대임금</td><td>동일노동 동일임금 원칙 등 연대적 방식</td></tr>
        <tr><td>탈상품화</td><td>교육·주거·의료를 상품이 아닌 <b>권리</b>로 보장</td></tr>
        <tr><td>기본소득</td><td>모든 시민에게 동등하게 기본 소득 제공</td></tr>
      </table>
      <div class="hbox hbox-green" style="margin-top:10px">
        시장임금만이 유일한 해결책이 아님 → <b>다양한 방식으로 생존 문제 해결 가능</b>
      </div>
    ` },

    /* ── 섹션 구분 ── */
    { icon: "📂", title: "4. 새로운 형태, 변함없는 본질", html: `
      <div class="hbox hbox-blue">
        AI·4차 산업혁명 시대에도 노동의 형태는 변하지만, <b>착취·주변화·박탈의 본질은 변하지 않는다</b>
      </div>
    ` },

    { icon: "🤖", title: "프레카리아트(precariat)", html: `
      <span class="kichul">⭐ 기출</span>
      <div class="hbox hbox-red">
        <b>프레카리아트</b> = 불안정한(precarious) + 노동계급(proletariat)<br>
        <b>가이 스탠딩(1948~)</b> 《프레카리아트: 새로운 위험한 계급》
      </div>
      <table class="comp-table" style="margin-top:10px">
        <tr><th>특징</th><th class="th-red">내용</th></tr>
        <tr><td>정의</td><td>4차 산업혁명에 적응 못해 밀려나는 불안정 노동 계급</td></tr>
        <tr><td>직업 정체성</td><td>가지지 못함 (당당하게 직업을 말하지 못하는 상태)</td></tr>
        <tr><td>위치</td><td>실업자와 직장인의 <b>중간</b>에 속한 계급</td></tr>
        <tr><td>특성</td><td>저숙련·저임금·정리해고 위험·질병·재해에 취약</td></tr>
      </table>
    ` },

    { icon: "📊", title: "가이 스탠딩의 계급 구조", html: `
    <div style="display:flex;flex-direction:column;align-items:center;gap:3px;padding:0.5rem 0;width:100%">
      <div style="width:18%;min-width:110px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:#FAEEDA;color:#633806;border:1.5px solid #EF9F27;font-size:13px;font-weight:500;text-align:center">극소수 부호 계급</div>
      <div style="width:28%;min-width:140px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:#FAEEDA;color:#633806;border:1.5px solid #EF9F27;font-size:13px;font-weight:500;text-align:center">엘리트 계급</div>
      <div style="width:45%;min-width:180px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:#E6F1FB;color:#0C447C;border:1.5px solid #378ADD;font-size:13px;font-weight:500;text-align:center">샐러리아트 (안정된 봉급생활자)</div>
      <div style="width:52%;min-width:210px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:#EAF3DE;color:#27500A;border:1.5px solid #639922;font-size:13px;font-weight:500;text-align:center">프로피시언 (프리랜서 전문가)</div>
      <div style="width:64%;min-width:240px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:#E6F1FB;color:#0C447C;border:1.5px solid #378ADD;font-size:13px;font-weight:500;text-align:center">프롤레타리아 (핵심 노동 계급)</div>
      <div style="border-top:2px dashed #E24B4A;width:80%;margin:4px 0"></div>
      <div style="width:78%;min-width:280px;height:42px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:#FCEBEB;color:#791F1F;border:2px solid #E24B4A;font-size:13px;font-weight:500;text-align:center">
        <b>프레카리아트 (비정규직)</b>&nbsp;<span style="font-size:10px;background:#E24B4A;color:#fff;padding:2px 6px;border-radius:3px">← 점점 증가</span>
      </div>
  <div style="width:88%;min-width:300px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:#FCEBEB;color:#791F1F;border:1.5px solid #E24B4A;font-size:13px;font-weight:500;text-align:center">룸펜 프레카리아트 (노숙자·극빈층)</div>

</div>
    ` },

    { icon: "⚖️", title: "변하지 않는 본질 — 경제적 부정의 3가지", html: `
      <div class="sub">출처: 낸시 프레이저 외(2016). 《불평등과 모욕을 넘어》</div>
      <table class="comp-table">
        <tr><th>개념</th><th class="th-red">내용</th></tr>
        <tr><td><b>착취</b></td><td>노동의 결실·성과를 <b>타인이 소유</b> (잉여가치 탈취)</td></tr>
        <tr><td><b>주변화</b></td><td>저임금에 구속되거나 <b>노동 자체에 접근할 수 없게</b> 됨</td></tr>
        <tr><td><b>박탈</b></td><td>인간적 삶에 필요한 <b>물질적 생활 수준을 거부당함</b></td></tr>
      </table>
      <div class="hbox hbox-red" style="margin-top:10px">
        노동 <b>형태</b>는 변하지만, <b>착취·주변화·박탈</b>이라는 본질은 변하지 않는다
      </div>
    ` },

    { icon: "🌍", title: "공동체 참여를 통한 정의", html: `
      <ul class="pts purple">
        <li>여성·장애인·노인·프레카리아트 모두 공통 문제: <b>문화적 무시 + 경제적 부정의</b></li>
      </ul>
      <div class="flow">
        <span class="flow-item">동등한 시민으로 참여</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">문화적 지위 인정</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item">경제적 부정의 극복</span>
        <span class="flow-arrow">▶</span>
        <span class="flow-item badge-blue">정의의 길</span>
      </div>
    ` },

    /* ── 핵심 요약 ── */
    { icon: "✅", title: "14강 핵심 요약", html: `
      <ul class="star-list">
        <li>루터의 종교개혁 → <b>소명(Beruf)</b>: 노동 = 신의 부름, 종교적·도덕적으로 가치 있는 것</li>
        <li>칼뱅의 예정설 → <b>근면·검약·부의 축적</b> = 천국 예정의 증표</li>
        <li>17세기 <b>대감금</b>: 노동하지 않는 자를 부도덕한 자로 간주 → 강제 수용</li>
        <li>자본주의 노동 철학: <b>노동은 관계의 윤리 문제</b> / 착취·사물화·소외 발생</li>
        <li>한나 아렌트: <b>노동(생존) + 작업(창조) + 행위(공동체 참여)</b> = 인간의 활동적 삶</li>
        <li>생존 해결 방식: 시장임금 외 참여임금·사회임금·연대임금·탈상품화·기본소득 가능</li>
        <li>프레카리아트: AI·4차 산업혁명 시대의 <b>새로운 불안정 노동 계급</b> (가이 스탠딩)</li>
        <li>변하지 않는 본질: <b>착취·주변화·박탈</b> — 형태가 바뀌어도 경제적 부정의는 지속</li>
      </ul>
    ` },
  ]
},
{
  num: "15강", name: "사회복지사의 정체성과 윤리", icon: "🧭",
  cards: [

    /* ── 섹션 1 ── */
    {
      icon: "📂", title: "1. 사회복지사의 두 가지 윤리",
      html: `
        <div class="hbox hbox-blue">사회복지사는 <b>개인 윤리</b>와 <b>사회 윤리</b> 두 경계에 동시에 서 있다.</div>
      `
    },
    {
      icon: "⚖️", title: "이중적 초점 — 개인 윤리 vs 사회 윤리",
      html: `
        <span class="kichul">⭐ 기출</span>
        <table class="comp-table">
          <tr><th>구분</th><th class="th-blue">개인 윤리</th><th class="th-green">사회 윤리</th></tr>
          <tr><td>초점</td><td>개인</td><td>사회 구조</td></tr>
          <tr><td>관심</td><td>인접 환경</td><td>사회 구조·법·정책</td></tr>
          <tr><td>실천 방식</td><td>사례 관리</td><td>사회 관리</td></tr>
          <tr><td>실천 기술</td><td>상담·치료·안내·정보 제공</td><td>대화·소통·비판</td></tr>
          <tr><td>주요 갈등</td><td>자기결정권 vs 온정주의, 알 권리 vs 비밀 유지</td><td>구조적 불평등·억압·착취</td></tr>
        </table>
        <div class="hbox hbox-yellow" style="margin-top:10px">
          ★ <b>사례 관리 vs 사회 관리</b>: 둘 다 중요하다.<br>
          "사회 관리의 맥락 속에서 사례 관리를 한다" — 급한 문제에 즉시 대응하되, 그것이 구조적 문제임을 인식하고 사회 관리 실천을 병행한다.
        </div>
      `
    },
    {
      icon: "📋", title: "윤리강령의 구조",
      html: `
        <span class="kichul">⭐ 기출</span>
        <div class="flow" style="flex-wrap:wrap;gap:6px;margin-bottom:10px">
          <span class="flow-item">전문(前文)</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">윤리강령의 목적</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">가치와 원칙</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">윤리기준</span>
          <span class="flow-arrow">▶</span>
          <span class="flow-item">선서</span>
        </div>
        <table class="comp-table">
          <tr><th>구분</th><th class="th-blue">내용</th></tr>
          <tr><td>전문(前文)</td><td>사회복지사의 사명과 철학 선언</td></tr>
          <tr><td>목적</td><td>윤리적 실천 기준 안내, 딜레마 상황 판단 기준 제공</td></tr>
          <tr><td>핵심 가치·원칙</td><td><b>인간 존엄성 + 사회정의</b></td></tr>
          <tr><td>윤리기준</td><td>구체적 행위 원칙 (Ⅰ~Ⅴ)</td></tr>
        </table>
      `
    },
    { icon: "📜", title: "사회복지사 윤리강령(전문)", html: `
  <div class="hbox hbox-blue">
    <strong>핵심 사상:</strong>
    <div class="badge-row" style="margin-top:8px">
      <span class="badge badge-blue">인본주의</span>
      <span class="badge badge-blue">평등주의</span>
      <span class="badge badge-green">인간 존엄성</span>
      <span class="badge badge-purple">사회정의</span>
      <span class="badge badge-yellow">자기결정권</span>
    </div>
  </div>

  <div class="sub" style="margin-top:14px">핵심 요약</div>
  <ul class="pts">
    <li>모든 인간의 <strong>존엄성·가치 존중</strong> — 천부의 자유권·생존권 보장 활동 헌신 <span class="kichul">⭐ 기출</span></li>
    <li>사회적·경제적 <strong>약자 편에 서서</strong> 사회정의·평등·자유·민주주의 가치 실현</li>
    <li>도움 필요한 사람의 <strong>사회적 지위와 기능 향상</strong>을 위해 함께 일함</li>
    <li><strong>사회제도 개선</strong> 관련 제반 활동에 주도적 참여</li>
    <li><strong>개인의 주체성·자기결정권</strong> 보장에 최선 <span class="kichul">⭐ 기출</span></li>
    <li>어떠한 여건에서도 <strong>개인이 부당하게 희생되는 일 없도록</strong> 함</li>
    <li>전문적 지식·기술 개발, <strong>능력과 품위 유지</strong></li>
  </ul>

  <div class="divider"></div>

  <!-- 접기/펼치기 전문 -->
  <button
    onclick="(function(btn){
      const box = btn.nextElementSibling;
      const isOpen = box.style.display === 'block';
      box.style.display = isOpen ? 'none' : 'block';
      btn.innerHTML = isOpen ? '📄 전문 펼쳐보기 ▾' : '📄 전문 접기 ▴';
    })(this)"
    style="width:100%;padding:10px 14px;background:var(--c1l);border:1.5px solid var(--c1);
           border-radius:8px;color:var(--c1);font-weight:700;font-size:14px;
           cursor:pointer;text-align:left;margin-top:2px;font-family:inherit">
    📄 전문 펼쳐보기 ▾
  </button>
  <div style="display:none;margin-top:8px;padding:16px;background:#f9f7f4;
              border:1.5px solid var(--border);border-radius:10px;
              font-size:14px;line-height:1.9;color:var(--text);white-space:pre-wrap">
사회복지사는 인본주의·평등주의 사상에 기초하여, 모든 <b>인간의 존엄성</b>과 가치를 존중하고 천부의 자유권과 생존권의 보장 활동에 헌신한다. 특히 사회적·경제적 약자들의 <b>편에 서서 사회정의</b>와 평등·자유와 민주주의 가치를 실현하는 데 앞장선다. 또한, 도움을 필요로 하는 사람들의 사회적 지위와 기능을 향상시키기 위해 저들과 <b>함께</b> 일하며, 사회제도 개선과 관련된 제반 활동에 주도적으로 <b>참여</b>한다. 사회복지사는 개인의 주체성과 자기 결정권을 보장하는 데 최선을 다하고, 어떠한 여건에서도 개인이 부당하게 희생되는 일이 없도록 한다.

이러한 사명을 실천하기 위하여 전문적 지식과 기술을 개발하고, 사회적 가치를 실현하는 전문가로서의 능력과 품위를 유지하기 위해 노력한다. 이에 우리는 클라이언트·동료·기관 그리고, 지역사회 및 전체사회와 관련된 <b>사회복지사의 행위와 활동을 판단·평가하며 인도하는 윤리기준</b>을 다음과 같이 선언하고 이를 준수할 것을 다짐한다.
  </div>
` },
    {
      icon: "📜", title: "윤리강령 전문 핵심 — '편에 선다'의 해석",
      html: `
        <div class="hbox hbox-blue" style="font-style:italic;margin-bottom:10px">
          "사회적·경제적 약자들의 <b>편에 서서</b> 사회정의와 평등·자유와 민주주의 가치를 실현하는 데 앞장선다. 저들과 <b>함께</b> 일하며, 사회제도 개선에 주도적으로 <b>참여</b>한다."
        </div>
        <table class="comp-table">
          <tr><th>해석</th><th class="th-blue">내용</th></tr>
          <tr><td>For 클라이언트</td><td>클라이언트를 <em>위해</em> 사회정의 추구 → 수혜 대상으로 바라봄</td></tr>
          <tr><td><b>With 시민 (적합)</b></td><td>동등한 시민으로서 <em>함께</em> 참여 → 전문에서 "저들과 함께", "참여"로 확인</td></tr>
        </table>
        <div class="hbox hbox-yellow" style="margin-top:8px">★ 전문의 표현("함께", "참여")으로 보아 <b>With 해석</b>이 더 적합</div>
      `
    },
    {
      icon: "🎯", title: "윤리강령의 목적 6가지",
      html: `
        <ul class="pts purple">
          <li>사회복지 전문직 사명과 실천의 기반이 되는 <b>핵심 가치</b> 제시</li>
          <li>핵심 가치 실현을 위한 <b>윤리적 원칙과 윤리기준</b> 제시</li>
          <li>윤리적 갈등 상황에서 <b>의사결정</b>에 필요한 기준 제시</li>
          <li>전문가로서 <b>품위와 자질 유지</b>, 클라이언트 보호 안내</li>
          <li>전문성 확보 및 <b>외부 통제로부터 전문직 보호</b></li>
          <li>시민에게 사회복지사의 <b>역할과 태도</b> 알리는 수단</li>
        </ul>
      `
    },
    {
      icon: "🏅", title: "핵심가치 1 — 인간 존엄성",
      html: `
        <span class="kichul">⭐ 기출</span>
        <div class="hbox hbox-blue" style="margin-bottom:8px"><b>윤리 원칙:</b> 사회복지사는 인간의 존엄성과 가치를 인정하고 존중한다.</div>
        <ul class="pts">
          <li>개인적·사회적·문화적·정치적·종교적 <b>다양성을 고려</b>하며 인권 보호·존중</li>
          <li>클라이언트의 <b>자율성과 자기결정권</b> 존중·지원</li>
          <li>클라이언트가 <b>역량을 강화</b>하고 자신과 환경을 변화시킬 수 있도록 지원</li>
          <li>실천 과정에서 클라이언트의 <b>개입과 참여</b> 보장</li>
        </ul>
      `
    },
    {
      icon: "⚖️", title: "핵심가치 2 — 사회정의",
      html: `
        <span class="kichul">⭐ 기출</span>
        <div class="hbox hbox-green" style="margin-bottom:8px"><b>윤리 원칙:</b> 사회복지사는 사회정의 실현을 위해 앞장선다.</div>
        <ul class="pts green">
          <li><b>차별에 도전</b>하여 사회정의 촉진 (개인적·집단적·사회적·문화적·정치적·종교적)</li>
          <li>다양성을 존중하는 <b>포용적 지역사회</b> 형성 노력(개인,가족,집단,지역사회</li>
          <li>부적절, 억압적, 불공정한 사회제도와 관행 변화를 위해 <b>협력</b></li>
          <li><b>포용적이고 책임 있는 사회</b>를 만들기 위한 연대 활동</li>
        </ul>
      `
    },
    {
      icon: "📑", title: "사회복지사 윤리기준 체계 (Ⅰ~Ⅴ)",
      html: `
        <table class="comp-table">
          <tr><th>구분</th><th class="th-blue">세부 내용</th></tr>
          <tr><td>Ⅰ. 기본적 윤리기준</td><td>①전문가로서의 자세, ②전문성 개발, ③전문가로서의 실천</td></tr>
          <tr><td>Ⅱ. 클라이언트</td><td>①권익 옹호 ②자기결정권 ③사생활·비밀 보장 ④정보에 입각한 동의 ⑤기록·정보 관리 ⑥직업적 경계(이중관계) ⑦서비스 종결</td></tr>
          <tr><td>Ⅲ. 동료</td><td>①동료, ②슈퍼바이저</td></tr>
          <tr><td>Ⅳ. 기관</td><td>—</td></tr>
          <tr><td>Ⅴ. 사회</td><td>사회정책 수립·법령 제·개정 지원, 사회재난 대응, 생태적 실천</td></tr>
        </table>
        <div class="divider"></div>
        <div class="sub">클라이언트 vs 고객</div>
        <table class="comp-table">
          <tr><th>구분</th><th class="th-blue">클라이언트(client)</th><th class="th-green">고객(customer)</th></tr>
          <tr><td>상태</td><td>취약한 상태, 신체·정신·사회적 어려움</td><td>일반적 소비자</td></tr>
          <tr><td>관계</td><td>전문가가 전문 지식으로 서비스·자원 배분 결정</td><td>시장 선택 관계</td></tr>
        </table>
        <div class="divider"></div>
        <div class="sub">Ⅴ. 사회에 대한 윤리기준</div>
        <ul class="pts cyan">
          <li>일하는 지역사회를 이해하고, 클라이언트가 지역사회에서 서로 도우며 살아가도록 지원</li>
          <li><b>정치적 영역</b>이 클라이언트의 권익과 사회복지 실천에 미치는 영향을 인식하여 사회정의를 위한 <b>사회정책 수립과 법령 제·개정 지원·옹호</b></li>
          <li>사회재난·국가 위급 상황에서 <b>문제 해결을 위해 적극적으로 활동</b></li>
          <li>지역사회·국가·전 세계 구성원의 복지 증진, 삶의 질 향상을 위해 <b>적극 노력</b></li>
          <li>인간과 자연이 떨어져 살수 없음을 깨닫고, 인간과 자연환경, 생명 등 <b>생태에 미칠 영향을 생각하며 실천</b></li>
        </ul>
      `
    },

    /* ── 섹션 2 ── */
    {
      icon: "📂", title: "2. 사회복지사의 윤리와 정치",
      html: `
        <div class="hbox hbox-purple">정치적 영역은 정책을 통해 클라이언트의 권익과 사회복지 실천 방식에 영향을 준다.</div>
      `
    },
    {
      icon: "🔺", title: "정치의 삼각형 — 빠진 것은 세력",
      html: `
        <div style="text-align:center;margin:12px 0">
          <div style="display:inline-block;padding:8px 20px;background:var(--c5l);border-radius:8px;font-weight:700;color:var(--c5)">철학<br><small style="font-weight:400">(인간 존엄성·사회정의)</small></div>
          <div style="margin:6px 0">▼</div>
          <div style="display:flex;justify-content:center;gap:12px">
            <div style="padding:8px 16px;background:var(--c1l);border-radius:8px;font-weight:700;color:var(--c1)">정책</div>
            <div style="padding:8px 16px;background:var(--c3l);border-radius:8px;font-weight:700;color:var(--c3)">세력 ❓</div>
          </div>
        </div>
        <div class="hbox hbox-red">
          ★ 사회복지 실천이 '자선·시혜·봉사·희생'에서 벗어나지 못하는 이유<br>
          → <b>세력</b>이 빠져 있기 때문 — 동등한 시민들이 조직되어 세력을 이루지 못했기 때문
        </div>
      `
    },
    {
      icon: "🗳️", title: "수당의 정치 vs 권리의 정치",
      html: `
        <table class="comp-table">
          <tr><th>구분</th><th class="th-blue">수당의 정치</th><th class="th-green">권리의 정치</th></tr>
          <tr><td>주체</td><td>정부 (중앙·지방)</td><td><b>조직된 시민</b></td></tr>
          <tr><td>목표</td><td>더 많은 사회적 급여</td><td><b>더 많은 권력과 수당</b></td></tr>
          <tr><td>대상</td><td>취약계층</td><td><b>일반 시민 (동등한 시민)</b></td></tr>
          <tr><td>철학</td><td>자선, 시혜, 봉사</td><td><b>참여, 권리, 연대</b></td></tr>
        </table>
        <div class="hbox hbox-yellow" style="margin-top:8px">
          ★ 지향 방향: <b>수당의 정치 → 권리의 정치</b><br>
          클라이언트·취약계층을 동등한 시민으로 바라보고, 조직된 세력으로 만들어야 함
        </div>
      `
    },

    /* ── 섹션 3 ── */
    {
      icon: "📂", title: "3. 철학하는 사회복지사",
      html: `
        <div class="hbox hbox-blue">사회복지사는 기능인·기술인이 아니라 <b>철학을 가진 전문가</b>여야 한다.</div>
      `
    },
    {
      icon: "🎭", title: "정치적 중립주의 vs 전략적 중립주의",
      html: `
        <span class="kichul">⭐ 기출</span>
        <div class="sub">보이텔스바흐 협약 (독일, 1976)</div>
        <ul class="pts yellow">
          <li>배경: 2차 세계대전 후 히틀러·홀로코스트를 반성하며 좌·우파가 교육 원칙 합의</li>
          <li>장소: 독일 보이텔스바흐(Beutelsbach)</li>
        </ul>
        <div class="sub" style="margin-top:8px">3원칙</div>
        <div class="badge-row">
          <span class="badge badge-red">① 주입식 교육 금지</span>
          <span class="badge badge-blue">② 논쟁성 재현</span>
          <span class="badge badge-green">③ 자기 목소리로 참여</span>
        </div>
        <div class="divider"></div>
        <table class="comp-table">
          <tr><th>구분</th><th class="th-blue">정치적 중립주의</th><th class="th-green">전략적 중립주의</th></tr>
          <tr><td>강제(주입식)</td><td>금지</td><td>금지</td></tr>
          <tr><td>논쟁</td><td><b>회피</b></td><td><b>재현</b></td></tr>
          <tr><td>행위 능력</td><td><b>유보</b></td><td><b>배양</b></td></tr>
          <tr><td>목적</td><td>중립성 자체</td><td>정치적으로 중립적이지 않은 시민 형성</td></tr>
        </table>
        <div class="hbox hbox-yellow" style="margin-top:8px">
          ★ <b>전략적 중립주의의 목적</b>: 시민 각자가 자신의 정치적 관점으로 대화·토론할 수 있도록 함<br>
          → <b>방법론적 중립주의</b>: 중립적 방법 사용, 결과는 참여하는 능동적 시민<br>
          → 길러내는 시민: <b>권리와 권력을 가지고 참여하는 시민</b>
        </div>
      `
    },
    {
      icon: "🌟", title: "사회복지사의 정체성 — 4가지 역할",
      html: `
        <table class="comp-table">
          <tr><th>역할</th><th class="th-blue">의미</th></tr>
          <tr><td>인권의 옹호자 <span class="badge badge-blue">advocate</span></td><td>개인이 가진 인권을 옹호</td></tr>
          <tr><td>관계를 창조하는 중재자 <span class="badge badge-green">mediator</span></td><td>인간관계를 창조하거나 재창조</td></tr>
          <tr><td>권리를 알게 하는 교육자 <span class="badge badge-yellow">educator</span></td><td>시민 스스로 권리와 권력이 있음을 알게 함</td></tr>
          <tr><td>구조 변화를 추구하는 활동가 <span class="badge badge-red">activist</span></td><td>사회 구조 변화를 위해 실천</td></tr>
        </table>
        <div class="divider"></div>
        <div class="sub">철학을 가진다 = 두 가지 능력과 태도</div>
        <div class="badge-row">
          <span class="badge badge-purple">🔍 비판하는 능력과 태도</span>
          <span class="badge badge-cyan">🪞 성찰하는 능력과 태도</span>
        </div>
      `
    },

    /* ── 섹션 4 ── */
    {
      icon: "📂", title: "4. 이상이 일상이 되도록 상상하라!",
      html: `
        <div class="hbox hbox-green">한 학기 전체 내용을 함축한 핵심 메시지</div>
      `
    },
    {
      icon: "🎵", title: "호모 폴리티쿠스 (Homo Politicus)",
      html: `
        <table class="comp-table">
          <tr><th>절</th><th class="th-blue">핵심 메시지</th><th class="th-green">연결 내용</th></tr>
          <tr><td>1절</td><td>생각하는가 vs 생각 당하는가 / 세상을 읽는다 / 토론하는 동료와 함께</td><td>1강: 철학하기 = 깊게 생각하기</td></tr>
          <tr><td>2절</td><td>변화하는가 vs 안주하는가 / 세상을 만든다 / 나의 공간에서 나답게</td><td>실존주의: 세상에 적응이 아닌 돌파</td></tr>
          <tr><td>3절</td><td>창조할 것인가 vs 따라갈 것인가 / 역사를 만든다 / 모두의 자유를 위해</td><td>인간 고유의 활동: 행위(action)</td></tr>
          <tr><td>4절</td><td>이상이 일상이 되도록 상상하라 / 마을에서 실천하라</td><td>사회복지의 지향: 이상·일상·상상</td></tr>
        </table>
        <div class="hbox hbox-blue" style="margin-top:10px;font-style:italic">
          "우리가 걸어가면 새로운 길이 될 것이다" — 철학하는 사회복지사의 실천
        </div>
      `
    },
    {
      icon: "📚", title: "한 학기 전체 정리",
      html: `
        <table class="comp-table">
          <tr><th>강</th><th class="th-blue">주제</th><th class="th-green">핵심 메시지</th></tr>
          <tr><td>1강</td><td>사회복지와 철학</td><td>철학하기 = 생각하기·보기·질문하기 / 생각하는가 vs 생각 당하는가</td></tr>
          <tr><td>2~4강</td><td>인간·공동체·실천</td><td>인간은 관계 속 존재 / 빵과 장미 / 의미를 묻는 삶</td></tr>
          <tr><td>5강</td><td>개인 윤리와 사회 윤리</td><td>사회복지는 개인 윤리와 사회 윤리의 이중적 초점</td></tr>
          <tr><td>6~8강</td><td>윤리학의 전통</td><td>덕 윤리, 의무 윤리, 공리주의</td></tr>
          <tr><td>9~10강</td><td>정의·분배</td><td>사회복지의 사회 윤리 = 정의</td></tr>
          <tr><td>11강</td><td>여성과 철학</td><td>젠더와 구조적 불평등</td></tr>
          <tr><td>12강</td><td>장애와 철학</td><td>사회적 모델: 손상이 아닌 환경이 장애를 만든다</td></tr>
          <tr><td>13강</td><td>노년과 철학</td><td>노인을 동등한 시민으로</td></tr>
          <tr><td>14강</td><td>노동과 철학</td><td>착취·주변화·박탈 / 프레카리아트 / 변하지 않는 본질</td></tr>
          <tr><td>15강</td><td>사회복지사의 정체성과 윤리</td><td>철학을 가진 전문가 / 이상이 일상이 되도록 상상하라</td></tr>
        </table>
      `
    },

    /* ── 핵심 요약 ── */
    {
      icon: "✅", title: "15강 핵심 요약",
      html: `
        <ul class="star-list">
          <li>사회복지사는 <b>개인 윤리(사례 관리)와 사회 윤리(사회 관리)의 이중적 초점</b> — 사회 관리의 맥락 속에서 사례 관리를 한다 <span class="kichul">⭐ 기출</span></li>
          <li>윤리강령의 두 핵심 가치: <b>인간 존엄성</b>(개인 윤리) + <b>사회정의</b>(사회 윤리) <span class="kichul">⭐ 기출</span></li>
          <li>윤리기준 체계: Ⅰ기본적 / Ⅱ클라이언트 / Ⅲ동료 / Ⅳ기관 / Ⅴ사회</li>
          <li>정치의 삼각형에서 빠진 것: <b>세력</b> — 동등한 시민들이 조직되어야 권리의 정치가 가능 <span class="kichul">⭐ 기출</span></li>
          <li><b>수당의 정치</b>(정부 주도·취약계층·자선) vs <b>권리의 정치</b>(조직된 시민·참여·연대) <span class="kichul">⭐ 기출</span></li>
          <li><b>전략적 중립주의</b> (보이텔스바흐 협약, 독일 1976): 논쟁 재현 + 자기 목소리로 참여 → 정치적으로 중립적이지 않은 능동적 시민 형성 <span class="kichul">⭐ 기출</span></li>
          <li>사회복지사의 정체성: <b>철학을 가진 전문가</b> = 옹호자 + 중재자 + 교육자 + 활동가 <span class="kichul">⭐ 기출</span></li>
          <li>철학을 가진다 = <b>비판</b> + <b>성찰</b>하는 능력과 태도</li>
          <li><b>이상이 일상이 되도록 상상하라</b> — 생각하고, 읽고, 토론하고, 실천하는 호모 폴리티쿠스</li>
        </ul>
      `
    },

  ]
}
]
},

/* ════ QUIZ BANK ════ */
[
          {
    "id": "hr_ch1_q1",
    "chapter": 1,
    "question": "다음은 무엇에 대한 설명인가?\n\n이것은 일차적으로 \"지혜(sophia)에 대한 사랑(philos)\"을 의미하며, 인간과 매우 밀접하게 관련된 주제들에 관한 논리적이고 체계적인 고찰을 뜻한다.",
    "options": ["철학", "과학", "예술", "문화"],
    "answer": 0,
    "occurrence": ["2025 연습문제", "25년 강의록 연습문제"],
    "frequencyCount": 2,
    "explanation": "【정답: 1번 철학】 철학(philosophy)은 '지혜(sophia)에 대한 사랑(philos)'을 어원으로 하며, 인간과 밀접하게 관련된 주제들을 논리적이고 체계적으로 탐구하는 학문이다."
  },
  {
    "id": "hr_ch1_q2",
    "chapter": 1,
    "question": "다음 중 철학하기와 관련이 없는 것은?",
    "options": ["생각하기", "보기", "질문하기", "침묵하기"],
    "answer": 3,
    "occurrence": ["2025 연습문제", "25년 강의록 연습문제"],
    "frequencyCount": 2,
    "explanation": "【정답: 4번 침묵하기】 철학하기의 핵심은 깊게 생각하기, 둘러보기(보기), 근본적인 질문하기, 대화하기이다. '침묵하기'는 철학하기와 관련이 없다."
  },
  {
    "id": "hr_ch1_q3",
    "chapter": 1,
    "question": "다음은 무엇에 대한 설명인가?\n\n이것은 원래 희랍어에서 '멈추다'는 뜻이었다. 철학에서 이것은 선입견과 편견을 배제하기 위한 '판단중지'를 의미한다.",
    "options": ["프락시스", "에포케", "에토스", "파토스"],
    "answer": 1,
    "occurrence": ["2025 연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 에포케】 에포케(epochē)는 그리스어로 '멈추다'를 뜻하며, 철학에서는 선입견과 편견을 배제하기 위해 판단을 잠시 중지하는 태도를 의미한다. 그리스 철학자 피론이 제시한 개념이다."
  },
  {
    "id": "hr_ch1_q4",
    "chapter": 1,
    "question": "\"나는 생각한다, 고로 존재한다\"는 표현은 인간의 어떤 면을 강조하고 있는가?",
    "options": ["이기심", "이성", "감정", "공감능력"],
    "answer": 1,
    "occurrence": ["2025 연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 이성】 데카르트의 '나는 생각한다, 고로 존재한다(Cogito ergo sum)'는 인간의 이성(理性)을 강조하는 표현이다. 데카르트는 방법론적 회의를 통해 의심하는 자신의 존재, 즉 이성을 흔들리지 않는 진리의 토대로 삼았다."
  },
  {
    "id": "hr_ch1_q5",
    "chapter": 1,
    "question": "인류의 거대한 악은 평범한 사람들이 생각하기를 멈출 때 발생한다는 것을 설명하기 위한 개념은 다음 중 무엇인가?",
    "options": ["능력주의", "악의 평범성", "지배이데올로기", "홀로코스트"],
    "answer": 1,
    "occurrence": ["2025 연습문제", "25년 강의록 연습문제"],
    "frequencyCount": 2,
    "explanation": "【정답: 2번 악의 평범성】 한나 아렌트가 제시한 개념으로, 홀로코스트와 같은 반인륜적 범죄는 악한 의도를 가진 특별한 사람이 아니라, 평범한 사람들이 스스로 생각하기를 멈추고 주어진 역할에만 충실했을 때 발생한다고 설명한다."
  },
  {
    "id": "hr_ch1_q6",
    "chapter": 1,
    "question": "다음 중 감시하지 않아도 자신의 행동을 스스로 검열하도록 만드는 장치는 무엇인가?",
    "options": ["시놉티콘(synopticon)", "시놉시스(synopsis)", "파놉티콘(panopticon)", "판도라(pandora)"],
    "answer": 2,
    "occurrence": ["2025 연습문제"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 파놉티콘(panopticon)】 파놉티콘은 영국 철학자 벤담이 설계한 감옥 구조로, 죄수들이 항상 감시받는다는 느낌을 갖게 하여 스스로 행동을 검열하도록 만드는 효과적인 감시 체계다. 미셸 푸코는 이를 현대 권력의 작동 방식으로 분석하였다."
  },
  {
    "id": "hr_ch1_q7",
    "chapter": 1,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n인간다움에 대한 관점은 공동체다움에 대한 관점과 아무런 관련이 없다.",
    "options": ["○", "×"],
    "answer": 1,
    "occurrence": ["2025 연습문제", "25년 강의록 연습문제"],
    "frequencyCount": 2,
    "explanation": "【정답: ×】 인간다움에 대한 관점과 공동체다움에 대한 관점은 밀접하게 연관되어 있다. 인간은 공동체 속에서 살아가는 존재이며, 인간다움의 의미는 공동체 내 관계와 역할을 통해 형성된다."
  },  {
    "id": "hr_ch2_q1",
    "chapter": 2,
    "question": "다음은 무엇에 대한 설명인가?\n\"희생자는 죽기 전에 인간 이하의 존재라고 비하되어야 한다. 죽이는 자가 자신의 죄악의 무게를 덜 느끼게 말이다.\"",
    "options": ["호모 사피엔스", "호모 파베르", "호모 사케르", "호모 데우스"],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③호모 사케르】 호모 사케르(Homo Sacer)는 공동체에서 추방되어 법의 보호를 받지 못하고, 죽여도 죄가 되지 않는 '벌거벗은 생명'이다. 이중적 의미(신성한 생명 & 벌거벗은 생명)를 가지며, 역사 속 노예·아우슈비츠 유대인·난민·노숙자 등이 이에 해당한다."
  },
  {
    "id": "hr_ch2_q2",
    "chapter": 2,
    "question": "다음 중 역사 속 호모 사케르가 아닌 것은?",
    "options": ["노예", "아우슈비츠의 유대인", "농노", "자본가"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④자본가】 호모 사케르는 공동체에서 배제·추방되어 법적 보호 밖에 놓인 존재다. 역사 속 호모 사케르의 예로는 노예, 아우슈비츠의 유대인, 농노, 실업자, 난민, 노숙자, 노인 등이 있으며, 자본가는 이에 해당하지 않는다."
  },
  {
    "id": "hr_ch2_q3",
    "chapter": 2,
    "question": "다음 중 인접환경의 자원을 동원하고 사례를 관리하는 것에 관련된 윤리적 영역은 무엇인가?",
    "options": ["개인윤리", "공동체윤리", "사회윤리", "국가윤리"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①개인윤리】 개인윤리는 인접 관계 및 제도 내에서의 윤리로, 자원 동원과 사례 관리 등 직접적인 실천 활동과 관련된다. 사회윤리는 국가·법·정책 등 거시 구조 윤리(사회 정의, 구조 변화)를 다룬다."
  },
  {
    "id": "hr_ch2_q4",
    "chapter": 2,
    "question": "다음 이야기가 옳으면 O, 틀리면 X를 하시오.\n인간은 한계행동이 없다. (    )",
    "options": ["O", "X"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: X】 인간은 한계행동이 있다. 인간의 특징은 자아 성찰, 한계 행동, 의미 재창조이다. 한계행동이란 자신의 한계를 인식하고 그것을 넘어서려는 인간 고유의 행동이다."
  },
  {
    "id": "hr_ch3_q1",
    "chapter": 3,
    "question": "다음은 무엇에 대한 설명인가?\n\"그들이 나의 이야기의 부분인 것 같이 나는 그들의 이야기의 부분이다. 어떤 사람의 서사는 전체적으로 연결되는 서사의 한 부분이다.\"",
    "options": ["원자론적 개인", "이기적 개인", "수동적 자아", "서사적 자아"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 서사적 자아】 매킨타이어(MacIntyre)가 제시한 개념으로, 인간은 이야기(서사) 속에서 존재하며 어떤 사람의 서사는 전체적으로 연결되는 서사의 한 부분임을 강조한다. 개인의 정체성과 도덕성은 공동체로부터 물려받은 역할, 부채, 유산 등을 통해 형성된다고 보았다. 공동체주의의 핵심 개념이다."
  },
  {
    "id": "hr_ch3_q2",
    "chapter": 3,
    "question": "다음 중 \"인간은 공동체 속에서 살 수밖에 없다\"는 생각을 반영하고 있는 것은?",
    "options": ["인간은 정치적 존재다.", "인간은 도구적 존재다.", "인간은 유희적 존재다.", "인간은 이성적 존재다."],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 1번 인간은 정치적 존재다】 아리스토텔레스는 인간을 '존 폴리티콘(Zoon Politikon)', 즉 폴리스(정치 공동체) 안에서 살아가야 하는 존재로 정의했다. 공동의 일을 함께 나눌 수 없는 사람은 폴리스의 온전한 구성원이 될 수 없으며, 인간은 본질적으로 공동체 속에서 협력과 공유를 통해 살아가는 정치적 존재임을 의미한다."
  },
  {
    "id": "hr_ch3_q3",
    "chapter": 3,
    "question": "다음 중 개인과 근대적 사회에 관해 올바르게 설명하고 있는 것은?",
    "options": ["사유의 주체가 인간에서 신으로 바뀌었다.", "권력의 주체가 시민에서 황제로 바뀌었다.", "소유의 주체가 하나님에서 인간으로 바뀌었다.", "노동의 주체가 시민에서 자본가로 바뀌었다."],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 소유의 주체가 하나님에서 인간으로 바뀌었다】 근대 사회는 사유·권력·소유의 주체 전환으로 설명된다. ① 사유의 주체: 신→인간(데카르트의 '나는 생각한다, 고로 존재한다'), ② 권력의 주체: 왕·교황→시민(프랑스 대혁명), ③ 소유의 주체: 신→개인(로크의 노동 소유론). 1번·2번은 방향이 반대로 서술되어 오답이며, 4번은 강의 자료에서 언급되지 않은 내용이다."
  },
  {
    "id": "hr_ch3_q4",
    "chapter": 3,
    "question": "다음 중 전통적 공동체의 특징이 아닌 것은?",
    "options": ["본질적", "자연적", "자발적", "도구적"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 도구적】 퇴니스(Tönnies)는 전통적 공동체인 '공동사회(Gemeinschaft)'와 근대적 '이익사회(Gesellschaft)'를 구분했다. 공동사회의 특징은 본질적·자연적·자발적이며 애정, 관습, 신념을 기반으로 한다. 반면 이익사회는 도구적·인위적이며 이익과 계약을 바탕으로 한다. 따라서 '도구적'은 전통적 공동체가 아닌 근대 이익사회의 특징이다."
  },
  {
    "id": "hr_ch3_q5",
    "chapter": 3,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n공동체주의는 \"사회 같은 것은 없다\"고 선언하였다. (       )",
    "options": ["○", "X"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: X】 \"사회 같은 것은 없다(There is no such thing as society)\"고 선언한 것은 공동체주의가 아니라 신자유주의자 마거릿 대처(Margaret Thatcher)이다. 1979년 대처의 등장과 함께 신자유주의가 부상하면서 개인의 자율성과 시장 경쟁을 강조하는 정책이 추진되었다. 공동체주의는 오히려 이에 대한 반격으로, 공동체의 미덕과 공동선을 강조하는 입장이다."
  },
  {
    "id": "hr_ch4_q1",
    "chapter": 4,
    "question": "다음 중 \"사회복지적 행위방침을 정하는 것과 관련된 결정과 선택\"을 의미하는 것은?",
    "options": [
      "사회복지재정",
      "사회복지정책",
      "사회복지세력",
      "사회복지급여"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 사회복지정책】 사회복지 정책은 사회복지적 행위 방침에 대한 결정과 선택의 결과물이며, 재정 마련, 급여 형태 결정, 대상 선정 등 다양한 측면에서 이루어진다. 단순히 기술적인 문제가 아니라, 사회 구성원들의 다양한 생각과 가치관, 그리고 사회 내의 권력 관계에 의해 영향을 받는다."
  },
  {
    "id": "hr_ch4_q2",
    "chapter": 4,
    "question": "다음은 무엇에 대한 설명인가?\n\"이것은 복잡하게 얽히고설켜 있는 인간관계망 안에 책임 있게 자신을 내던지는 인간의 실천이자, 공유하는 세계를 짓는 활동이다.\"",
    "options": [
      "노동",
      "작업",
      "행위",
      "실행"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 행위】 한나 아렌트는 인간의 삶을 노동(생명 유지 활동), 작업(창의적 활동), 행위(공유하는 세계를 짓는 활동)로 구분했다. 행위는 복잡하게 얽힌 인간 관계망 속에서 자신을 던져 공유하는 세계를 만들어가는 활동으로, 사적 영역에서 공적 영역으로 나아가 시민들과 함께 사회 문제에 대해 논의하고 참여하는 것을 의미한다."
  },
  {
    "id": "hr_ch4_q3",
    "chapter": 4,
    "question": "다음 중 사회복지 정책의 개인윤리에 해당하지 않는 것은 무엇인가?",
    "options": [
      "어떻게 하면 잘 전달할 수 있을까?",
      "어떻게 하면 구조를 바꿀 수 있을까?",
      "어떻게 하면 자원을 잘 동원할 수 있을까?",
      "어떻게 하면 성공적인 사례관리를 할 수 있을까?"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 어떻게 하면 구조를 바꿀 수 있을까?】 사회복지 정책의 개인윤리는 전달 체계 내에서 효율성, 자원 동원, 욕구 파악, 권리 존중 등 사회복지사 개인의 윤리적 실행에 관한 것이다. 반면 '구조를 바꾸는 것'은 사회 윤리(사회복지실천, 프락시스)의 영역으로, 사회 환경과 구조 변화를 모색하는 것이다."
  },
  {
    "id": "hr_ch4_q4",
    "chapter": 4,
    "question": "다음 중 사회복지 정책의 사회윤리에 해당하는 것은 무엇인가?",
    "options": [
      "어떻게 하면 잘 전달할 수 있을까?",
      "어떻게 하면 자원을 잘 동원할 수 있을까?",
      "어떻게 하면 대상의 권리와 나의 윤리적 신념 사이의 충돌을 해결할 수 있을까?",
      "어떻게 하면 구조를 바꿀 수 있을까?"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 어떻게 하면 구조를 바꿀 수 있을까?】 사회복지의 사회윤리는 개인 윤리의 차원을 넘어 제도와 구조 변화를 모색하는 사회 윤리의 영역으로 확장되어야 한다. '구조를 바꾸는 것'은 사회복지실천(praxis)의 사회 윤리에 해당한다."
  },
  {
    "id": "hr_ch4_q5",
    "chapter": 4,
    "question": "다음 중 사회복지의 사회윤리와 가장 거리가 먼 것은 무엇인가?",
    "options": [
      "시민정치의 윤리",
      "전달체계의 윤리",
      "구조의 윤리",
      "맥락의 윤리"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 전달체계의 윤리】 사회복지의 사회윤리는 시민정치의 윤리, 구조의 윤리, 맥락의 윤리 등 사회 구조와 정치적 실천에 관한 것이다. 전달체계의 윤리는 개인 윤리(효율적 서비스 전달)의 영역에 가깝다."
  },
  {
    "id": "hr_ch4_q6",
    "chapter": 4,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n사회복지정책의 개인윤리는 구조와 맥락을 중요하게 고려한다. (      )",
    "options": [
      "○ (옳다)",
      "× (틀리다)"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: × (틀리다)】 사회복지정책의 개인윤리는 전달 체계 내에서의 효율성, 자원 동원, 욕구 파악 등 개인 차원의 윤리적 실행에 초점을 둔다. 구조와 맥락을 중요하게 고려하는 것은 사회 윤리(사회복지실천, 프락시스)의 영역이다."
  },
  {
    "id": "hr_ch4_q7",
    "chapter": 4,
    "question": "다음 빈칸에 들어갈 알맞은 단어는 무엇인가?\n\"(      )는(은) 가치의 권위적 배분이다.\" - 데이비드 이스턴",
    "options": [
      "경제",
      "문화",
      "정치",
      "전쟁"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 정치】 데이비드 이스턴은 '정치는 가치의 권위적 배분'이라고 정의했다. 여기서 가치는 물질적 가치뿐만 아니라 사회적 인정, 존중 같은 사회적 가치를 포함하며, 권위적이라는 것은 모든 사람이 따라야 한다고 인식할 때의 정당성을 의미한다."
  },
  {
    "id": "hr_ch4_q8",
    "chapter": 4,
    "question": "다음 중 사회복지실천(praxis)의 주된 목표가 아닌 것은 무엇인가?",
    "options": [
      "사회 환경의 변화",
      "사회 구조의 변화",
      "사회 관계의 변화",
      "전달 체계의 변화"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 전달 체계의 변화】 사회복지실천(praxis)은 사회복지사가 환경과 구조, 관계를 바꾸기 위해 행하는 모든 의식적 활동을 의미한다. 환경·구조·관계의 변화가 주된 목표이며, 전달 체계의 변화는 개인 윤리(실행, 프랙티스) 영역에 더 가깝다."
  },
  {
    "id": "hr_ch4_q9",
    "chapter": 4,
    "question": "다음 중 '사회복지사가 환경과 구조, 관계를 바꾸기 위해 행하는 모든 의식적 활동'을 의미하는 말은 무엇인가?",
    "options": [
      "실천",
      "실행",
      "실시",
      "추진"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 1번 실천】 실천(프락시스, praxis)은 사회복지사가 사회 환경과 구조 관계를 바꾸기 위해 행하는 모든 의식적 활동을 말한다. 이는 실행(프랙티스, practice)과 구분되며, 실행은 서비스를 효율적으로 전달하는 개인 윤리 영역의 활동이다."
  },
  {
    "id": "hr_ch4_q10",
    "chapter": 4,
    "question": "다음 중 \"가능성을 가진 인간이 자신의 '인간다움'을 능숙하게 드러내는 것\"을 무엇이라고 부르는가?",
    "options": [
      "자율성",
      "우월성",
      "전문성",
      "탁월성"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 탁월성】 인간은 무한한 가능성을 가진 존재이며, 자신의 가능성을 능숙하게 드러낼 수 있는 기회를 가질 때 행복을 느낀다. 이를 탁월성(아레테)이라 하며, 탁월성을 발휘하고 주변 사람들과 나눌 때 가능하다. 좋은 공동체는 인간의 탁월성을 최대한 발휘할 수 있는 환경을 제공한다."
  },
  {
    "id": "hr_ch4_q11",
    "chapter": 4,
    "question": "다음 중 \"돌봄센터(care center)\"와 \"커뮤니티센터(community center)\"에 대한 비교이다. 잘못 서술된 것은 무엇인가?",
    "options": [
      "Care Center는 취약계층을 대상으로 한다.",
      "Care Center의 사회복지사는 중재자(mediator)이다.",
      "Community Center는 시민과 함께 한다.",
      "Community Center는 자각과 실천이 이루어지는 공간이다."
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 Care Center의 사회복지사는 중재자(mediator)이다.】 Care Center(돌봄센터)의 사회복지사는 서비스 대상자의 필요를 채워주는 전달자(provider) 또는 중개자 역할을 한다. 반면 Community Center(커뮤니티센터)의 사회복지사는 시민들의 역량 강화를 돕는 중계자(미디에이터, mediator) 역할을 수행한다."
  },
  {
    "id": "hr_ch4_q12",
    "chapter": 4,
    "question": "다음 중 \"정치의 삼각형\"에 속하지 않는 것은 무엇인가?",
    "options": [
      "철학",
      "시장",
      "세력",
      "정책"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 시장】 정치의 삼각형은 철학(이념·가치관), 세력(정치적 힘·조직), 정책(구체적 실현)으로 구성된다. 정치는 특정 세력이 자신의 이념을 정책으로 실현시키는 과정이며, 사회복지 역시 특정 세력의 복지에 대한 생각을 사회복지 정책으로 구현하는 정치적인 행위이다. 시장은 정치의 삼각형에 속하지 않는다."
  },
  {
    "id": "hr_ch5_q1",
    "chapter": 5,
    "question": "다음은 무엇에 대한 설명인가?\n\"빈민의 교정을 통한 자립 자족을 목표로 하였으며, 과학적 사례 분석의 시작으로 평가받는다.\"",
    "options": ["자선조직협회(COS)", "세틀먼트운동(SHM)", "페이비언협회", "차티스트 운동"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 1번 자선조직협회(COS)】 자선조직협회(COS)는 1800년대 영국에서 빈민의 교정을 통한 자립 자족을 목표로 설립된 민간단체로, 중산층 이상의 무보수 자원봉사자(우애방문원)가 빈곤 가정을 방문하여 과학적 사례 분석을 통해 구호 대상을 선별하였다. 이는 현대 사례관리의 시작으로 평가받는다."
  },
  {
    "id": "hr_ch5_q2",
    "chapter": 5,
    "question": "다음 중 자선조직협회에 대한 설명으로 틀린 것은?",
    "options": [
      "구호 대상을 선별하였다.",
      "우애방문원이 빈곤가정을 방문하였다.",
      "박애의 정신과 노블리스 오블레제의 윤리를 기초로 한다.",
      "빈곤의 원인을 사회에서 찾았다."
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 빈곤의 원인을 사회에서 찾았다.】 자선조직협회(COS)는 빈곤의 원인을 개인이나 가족의 성격적 결함에서 찾았다. 빈곤의 원인을 사회구조에서 찾은 것은 세틀먼트운동(SHM)의 관점이다."
  },
  {
    "id": "hr_ch5_q3",
    "chapter": 5,
    "question": "다음 중 자선조직협회의 사례관리가 아닌 것은 무엇인가?",
    "options": [
      "빈곤의 원인이 개인이나 가족에게 있다고 본다.",
      "가정생활, 아동교육, 가정경제에 대해 조언한다.",
      "사회구조의 변화를 추구한다.",
      "박애와 노블리스 오블리제의 정신에 기초한다."
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 사회구조의 변화를 추구한다.】 자선조직협회의 사례관리는 개인 윤리 영역에 해당하며, 빈곤을 개인 문제로 보고 개인의 교정과 자립을 목표로 하였다. 사회구조의 변화 추구는 사회관리(사회 윤리)의 영역이다."
  },
  {
    "id": "hr_ch5_q4",
    "chapter": 5,
    "question": "다음 중 사례관리의 대상에 대한 관점이 아닌 것은 무엇인가?",
    "options": ["보호대상자", "시민", "수혜자", "클라이언트"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 시민】 사례관리에서 대상을 바라보는 관점은 보호대상자, 수혜자, 클라이언트이다. '시민'은 사례관리가 아닌 사회관리(사회 윤리) 영역에서 대상을 바라보는 관점이다."
  },
  {
    "id": "hr_ch5_q5",
    "chapter": 5,
    "question": "다음 중 외부적 강요 없이 스스로 선택하고 결정할 권리는 무엇인가?",
    "options": ["알권리", "비밀보장의 권리", "자기결정권", "참여권"],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 자기결정권】 자기결정권은 어떤 외부적 강요 없이 스스로 선택하고 결정할 권리로, 개인윤리의 핵심 가치 중 하나이다. 개인윤리의 핵심 가치로는 자기결정권, 알권리, 비밀보장의 권리 등이 있다."
  },
  {
    "id": "hr_ch5_q6",
    "chapter": 5,
    "question": "다음 중 개인이 자신과 관련된 정보를 자유롭게 알 수 있는 권리는 무엇인가?",
    "options": ["알권리", "비밀보장의 권리", "자기결정권", "소유권"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 1번 알권리】 알권리는 자신을 둘러싼 현실에 대한 정보를 자유롭게 알 수 있으며, 정보에 자유롭게 접근할 수 있는 권리이다. 개인윤리 영역의 핵심 권리 중 하나이다."
  },
  {
    "id": "hr_ch5_q7",
    "chapter": 5,
    "question": "다음 중 개인의 자유권과 가장 거리가 먼 것은 무엇인가?",
    "options": ["자기결정권", "알권리", "프라이버시권", "참여권"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 참여권】 자기결정권, 알권리, 프라이버시권은 개인의 자유권에 해당한다. 참여권은 사회적 권리(사회권)에 해당하며, 개인 자유권과 거리가 멀다."
  },
  {
    "id": "hr_ch5_q8",
    "chapter": 5,
    "question": "다음 중 개인윤리의 영역에서 자기결정권과 주로 갈등하는 것은 무엇인가?",
    "options": ["알권리", "프라이버시권", "온정주의", "자율성 보장"],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 온정주의】 온정주의(paternalism)는 도움이 필요한 사람의 삶에 개입하는 것을 의미한다. 전문가가 클라이언트에게 최선이라고 판단하는 방향으로 개입하려는 온정주의는 클라이언트의 자기결정권과 충돌하는 개인윤리의 핵심 딜레마이다."
  },
  {
    "id": "hr_ch5_q9",
    "chapter": 5,
    "question": "다음 중 올바르게 서술된 것은 무엇인가?",
    "options": [
      "개인윤리는 구조에 관심을 가진다.",
      "개인윤리는 전문적 서비스를 제공하는 과정에서 발생한다.",
      "사회윤리의 개인은 자유권을 가진 자율적 존재다.",
      "사회윤리는 전문가와 대상을 이분법적으로 구분한다."
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 개인윤리는 전문적 서비스를 제공하는 과정에서 발생한다.】 개인윤리는 전문가(사회복지사)와 개인 클라이언트 간의 전문적 서비스 제공 과정에서 발생하는 윤리적 기준을 다룬다. 구조에 관심을 갖는 것은 사회윤리이며, 사회윤리의 개인은 자유권과 사회권을 모두 가진 공동체 속 시민이다."
  },
  {
    "id": "hr_ch5_q10",
    "chapter": 5,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n개인윤리의 관점은 대화의 방식을 통해 정보를 제공한다. ( )",
    "options": ["○", "✕"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ✕】 개인윤리의 관점은 전문가가 클라이언트에게 전문적 서비스를 통해 정보를 제공하는 방식이다. '대화의 방식을 통한 정보 제공'은 사회윤리(사회관리)의 관점에 해당한다."
  },
  {
    "id": "hr_ch5_q11",
    "chapter": 5,
    "question": "다음 중 돌봄의 대상에서 돌봄의 주체가 되기 위해 필요한 것은 무엇인가?",
    "options": ["전문적 서비스", "치료", "상담", "대화"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 대화】 사회윤리는 클라이언트가 단순한 돌봄의 대상이 아니라, 스스로 문제를 인식하고 해결에 참여하는 돌봄의 주체가 되도록 한다. 이를 위해 필요한 것은 전문적 서비스나 치료가 아닌 '대화'이다."
  },
  {
    "id": "hr_ch5_q12",
    "chapter": 5,
    "question": "다음 중 '사회적' 알권리에 속하는 것은 무엇인가?",
    "options": [
      "구조에 대한 비판적 정보",
      "서비스의 목적, 내용, 기간",
      "전달과정에서 발생 가능한 일들",
      "거부할 권리를 가지고 있음"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 1번 구조에 대한 비판적 정보】 사회적 알권리는 사회 구조에 대한 비판적 정보, 복지의 권리성, 공동체 일원으로서의 권리, 세상 변화를 위한 참여의 권리 등을 포함한다. 나머지 선택지(서비스 목적·내용·기간, 전달과정, 거부할 권리)는 개인윤리 영역의 알권리에 해당한다."
  },
  {
    "id": "hr_ch5_q13",
    "chapter": 5,
    "question": "다음 중 올바르게 서술된 것은 무엇인가?",
    "options": [
      "사례관리의 시선은 구조를 향한다.",
      "사례관리의 인간은 공동체 내 개인이다.",
      "사회관리의 주민은 시민이다.",
      "사회관리는 치료와 상담 기술을 활용한다."
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 사회관리의 주민은 시민이다.】 사회관리는 시민과 함께 시민의 관계와 국가를 관리하는 것으로, 그 주민은 시민이다. 사례관리의 시선은 개인(인접 환경)을 향하고, 사례관리의 인간은 시장 속의 개인(Homo Economicus)이며, 치료와 상담 기술은 사례관리의 기술이다."
  },
  {
    "id": "hr_ch5_q14",
    "chapter": 5,
    "question": "다음 중 올바르게 서술된 것은 무엇인가?",
    "options": [
      "사례관리에서 사회복지사는 활동가이자 동료의 이미지를 가진다.",
      "사례관리에서 사회복지사는 주민의 욕구를 아는 역량을 갖춰야 한다.",
      "사회관리에서 사회복지사는 교육가면서 조직가의 정체성을 지닌다.",
      "사회관리에서 사회복지사는 케어센터에서 일한다."
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 사회관리에서 사회복지사는 교육가면서 조직가의 정체성을 지닌다.】 사회관리에서 사회복지사는 교육가이자 조직가(사회 윤리적 측면)의 정체성을 지닌다. 활동가·동료의 이미지와 주민 욕구 파악·해소 역량은 사례관리의 특징이며, 사회관리는 케어센터가 아닌 커뮤니티센터에서 이루어진다."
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
    "question": "다음은 에 들어갈 적당한 표현은 무엇인가?\n\"흑인은 그냥 흑인일 뿐인데 특정한 ____ 속에서 노예가 된다.\"",
    "options": [
      "① 선택",
      "② 관계",
      "③ 사랑",
      "④ 목적"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②관계】 흑인은 그 자체로 노예가 아니라, 특정한 사회적 '관계' 속에서 노예가 된다. 이는 자유와 억압이 개인의 속성이 아니라 사회적 관계와 구조에 의해 규정된다는 사회적 자유 관점을 보여준다. 개인적 자유의 한계를 설명하는 사례로, 진정한 자유는 사회적 관계와 구조 변화 없이는 달성되기 어렵다는 점을 강조한다."
  },
  {
    "id": "hr_ch7_q2",
    "chapter": 7,
    "question": "다음 중 소극적 자유에 속하지 않는 것은 무엇인가?",
    "options": [
      "① 무언가로부터의 자유",
      "② 외부적 제약이나 구속의 부재",
      "③ 개인적 선택의 자유",
      "④ 자아실현"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④자아실현】 소극적 자유(Freedom from)는 외부적 제약이나 구속으로부터의 자유, 즉 '무엇으로부터의 자유'를 의미하며 선택의 자유를 포함한다. 반면 '자아실현'은 스스로를 자율적으로 지배하고 인간으로서의 가능성을 개발·향상시키는 적극적 자유(Freedom to)의 개념이다."
  },
  {
    "id": "hr_ch7_q3",
    "chapter": 7,
    "question": "다음 중 사회적 자유를 방해하는 것은 무엇인가?",
    "options": [
      "① 다른 사람(타자)",
      "② 국가",
      "③ 부당한 질서",
      "④ 정부"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ③부당한 질서】 개인적 자유를 방해하는 것이 타인이나 국가의 간섭이라면, 사회적 자유를 방해하는 것은 '부당한 질서와 구조', 특히 자본주의적 시장 구조다. 사회적 자유는 관계적 개인을 전제로 하며, 착취·사물화·소외 등 부당한 사회 구조가 제거되어야 실현된다."
  },
  {
    "id": "hr_ch7_q4",
    "chapter": 7,
    "question": "다음 중 개인적 자유에 대한 설명이 아닌 것은 무엇인가?",
    "options": [
      "① 원자적 개인을 전제로 한다.",
      "② 연대와 상호의존의 원리를 가지고 있다.",
      "③ 행위와 발언에 간섭할 때 침해받는다.",
      "④ 자유권과 약한 정치권을 권리로 주장한다."
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ②연대와 상호의존의 원리를 가지고 있다.】 개인적 자유는 독립된 원자적 개인을 전제로 하며 자기 결정과 자율성을 핵심 원리로 삼는다. '연대와 상호의존의 원리'는 개인적 자유가 아닌 사회적 자유의 핵심 원리에 해당한다."
  },
  {
    "id": "hr_ch7_q5",
    "chapter": 7,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n\"사회적 자유는 자유권만으로 보장될 수 있다.\"",
    "options": [
      "○ (옳다)",
      "X (틀리다)"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: X(틀리다)】 사회적 자유는 자유권만으로는 보장될 수 없다. 사회적 자유를 위해서는 자유권뿐만 아니라 사회권, 그리고 강한 정치권(일상적 정치 참여)이 함께 필요하다. 개인적 자유는 자유권과 약한 정치권으로 보장을 주장하는 반면, 사회적 자유는 부당한 질서와 구조의 변화를 위한 더 광범위한 권리를 요구한다."
  },
  {
    "id": "hr_ch7_q6",
    "chapter": 7,
    "question": "다음 중 '개인적 자유'를 보장하기 위해 국가가 하는 일이 아닌 것은?",
    "options": [
      "① 보편적 복지",
      "② 계약강제",
      "③ 외적 방어",
      "④ 법을 통한 질서유지"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ①보편적 복지】 개인적 자유를 전제로 한 국가(야경꾼 국가)의 역할은 계약 강제, 외적 방어, 법을 통한 질서 유지(치안) 등 최소한의 역할에 그친다. '보편적 복지'는 사회적 자유 실현을 위한 사회복지 실천 목표에 해당하며, 최소 국가론에서의 개인적 자유 보장 역할이 아니다."
  },
  {
    "id": "hr_ch7_q7",
    "chapter": 7,
    "question": "다음 중 '사회적 자유'를 위해 필요한 것은 무엇인가?",
    "options": [
      "① 자원 확보",
      "② 역량 강화",
      "③ 개인의 자율성 보장",
      "④ 관계와 구조의 변화"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: ④관계와 구조의 변화】 사회적 자유를 위한 사회복지 실천의 목표는 '관계와 구조의 변화'다. 개인적 자유를 위한 실천의 목표가 개인의 자원·능력·역량 증진이라면, 사회적 자유를 위한 실천은 부당한 질서와 구조를 변화시키고 권리와 권력을 획득하는 데 있다."
  },
  {
    "id": "hr_ch8_q1",
    "chapter": 8,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n'인간은 평등한가'에 대한 답변은 사회적·정치적으로 구성된다. ( )",
    "options": ["○ (옳다)", "X (틀리다)"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: ○】 평등과 불평등에 대한 인식은 시대와 사회에 따라 정치적·사회적으로 구성된 결과물이다. 인간은 세상에 구속되기도 하지만 세상을 만들어가는 존재이므로, 평등에 대한 질문 역시 인간의 해석과 창조의 결과다. 따라서 '인간은 평등한가'에 대한 답변은 사회적·정치적으로 구성된다."
  },
  {
    "id": "hr_ch8_q2",
    "chapter": 8,
    "question": "다음 중 동등한 정치참여를 의미하며 선거권과 피선거권, 투표권 등으로 이루어지는 평등은 무엇인가?",
    "options": ["법적 평등", "정치적 평등", "경제적 평등", "사회적 평등"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 2번 정치적 평등】 정치적 평등이란 법을 제정하는 과정에 평등하게 참여하는 것으로, '통치의 대상은 반드시 통치 방식을 결정하는 데 참여할 권리가 있다'는 생각이 토대이다. 구체적으로 선거권, 피선거권, 투표권, 집회와 결사의 자유 등으로 구성된다."
  },
  {
    "id": "hr_ch8_q3",
    "chapter": 8,
    "question": "다음은 무엇에 대한 설명인가?\n\"개인이나 집단의 고유성이 차별의 근거가 되어서는 안된다\"는 생각으로 지위에 있어서의 평등을 의미한다. 다른 형태의 평등들을 전제로 하는 가장 포괄적인 형태의 평등이다.",
    "options": ["사회적 평등", "법적 평등", "정치적 평등", "경제적 평등"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 1번 사회적 평등】 사회적 평등은 누구나 무시당하지 않고 존중받는 것으로, 사회적 지위의 평등을 의미한다. 고유성에도 불구하고 시민으로서 평등한 관계를 보장하며 차별을 금지하는 가장 포괄적인 형태의 평등이다."
  },
  {
    "id": "hr_ch8_q4",
    "chapter": 8,
    "question": "다음 중 \"인간은 서로 다른 덕성과 능력을 가지고 태어난다\"는 주장은 무엇인가?",
    "options": ["자연적 평등", "자연적 불평등", "사회적 평등", "사회적 불평등"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 2번 자연적 불평등】 자연적 불평등이란 인간은 서로 다른 덕성 혹은 능력으로 태어난다는 생각을 의미한다. 플라톤의 이상국가에서 대표적으로 나타나며, 고대의 지배적 평등관이다."
  },
  {
    "id": "hr_ch8_q5",
    "chapter": 8,
    "question": "다음 중 플라톤의 이상국가에서 '지혜'가 필요한 계급은 무엇인가?",
    "options": ["철학자", "전사", "생산자", "위에 언급된 모든 계급들"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 1번 철학자】 플라톤의 이상국가에서 각 계급에 필요한 덕성은 다음과 같다. 철학자(통치자)는 지혜, 전사(수호자)는 용기, 생산자는 절제가 필요하며, 각자 자기 일을 하면서 조화되는 것이 정의이다."
  },
  {
    "id": "hr_ch8_q6",
    "chapter": 8,
    "question": "다음 중 플라톤의 이상국가에서 '각자 자기 일을 하면서 조화되는 것'을 의미하는 것은 무엇인가?",
    "options": ["지혜", "용기", "절제", "정의"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 정의】 플라톤의 이상국가에서 정의란 각 계급(철학자, 전사, 생산자)이 자기 고유의 일을 하면서 조화를 이루는 것을 의미한다. 철학자는 지혜로 통치하고, 전사는 용기로 수호하며, 생산자는 절제로 생산하는 것이 정의로운 국가의 모습이다."
  },
  {
    "id": "hr_ch8_q7",
    "chapter": 8,
    "question": "다음은 무엇에 대한 설명인가?\n\"모든 인간은 신의 형상대로 창조되었다.\"\n\"모두가 동등한 하나님의 자녀다.\"",
    "options": ["자연적 평등", "자연적 불평등", "사회적 평등", "사회적 불평등"],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 1번 자연적 평등】 자연적 평등이란 인간은 태어나면서 평등한 존재로 태어난다는 생각을 의미한다. 중세에는 '모든 인간은 신의 형상대로 창조되었다'는 성경적 사상에서 자연적 평등의 맹아가 나타났다. 단, 실제 사회는 엄격한 신분제 사회였다."
  },
  {
    "id": "hr_ch8_q8",
    "chapter": 8,
    "question": "다음 중 자연적 평등에 관한 생각이 아닌 것은?",
    "options": ["모든 인간은 죽음을 혐오한다.", "모든 인간은 자연권을 지닌다.", "모든 인간은 자유롭게 태어났으나 모든 곳에서 사슬에 매여 있다.", "모든 인간은 서로 다른 덕성을 가지고 태어난다."],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 모든 인간은 서로 다른 덕성을 가지고 태어난다.】 ①죽음의 혐오에서의 평등(홉스), ②자연권의 평등(로크), ③자유롭게 태어났으나 사슬에 매여 있다(루소)는 모두 자연적 평등 사상이다. ④'인간은 서로 다른 덕성을 가지고 태어난다'는 플라톤의 자연적 불평등 사상이므로 자연적 평등과 거리가 멀다."
  },
  {
    "id": "hr_ch8_q9",
    "chapter": 8,
    "question": "다음 중 T.H. 마샬이 말한 평등한 시민권의 발전 순서로 맞는 것은?",
    "options": ["정치권→사회권→공민권", "사회권→정치권→공민권", "공민권→정치권→사회권", "사회권→공민권→정치권"],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 공민권→정치권→사회권】 T.H. 마샬은 시민권의 역사적 발전을 세 단계로 설명하였다. 18세기 공민권(civil rights, 자유권), 19세기 정치권(political rights, 참정권), 20세기 사회권(social rights, 복지권) 순으로 발전하였으며, 이것이 복지국가 등장의 역사적 배경이 된다."
  },
  {
    "id": "hr_ch8_q10",
    "chapter": 8,
    "question": "다음 중 잔여적 복지국가의 윤리가 아닌 것은?",
    "options": ["경쟁", "근면", "자립", "연대"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 4번 연대】 잔여적 복지국가는 경쟁, 근면, 자립, 자조의 윤리를 기초로 기회의 평등(형식적 평등)을 보장하며, 낙오자나 불운한 사람들을 선별하여 시혜와 자선을 베푼다. 반면 '연대'는 제도적 복지국가의 윤리(연대, 협동, 권리)에 해당한다."
  },
  {
    "id": "hr_ch8_q11",
    "chapter": 8,
    "question": "다음은 무엇에 대한 설명인가?\n\"차이와 다양성이 편안하게 드러나는 광장의 줄임말로, 배고프지 않는 공동체에 대한 상상과 누구나 당당한 공동체를 위한 대화와 참여가 이루어지는 공간이다.\"",
    "options": ["우걸길", "상상상", "상상마실", "차편광"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 4번 차편광】 차·편·광은 '차이가 드러나는 편안한 광장'의 줄임말로, 배고프지 않는 공동체에 대한 상상과 누구나 당당한 공동체를 위한 참여가 이루어지는 공간이다. 권리와 권력의 평등은 평등한 대화를 통해 세상을 함께 읽고 만들어가는 과정에서 획득 가능하며, 차편광이 그 실천 공간이다."
  },
  {
    "id": "hr_ch8_q12",
    "chapter": 8,
    "question": "다음 중 사회적 우정의 윤리적 구성 요소가 아닌 것은 무엇인가?",
    "options": ["호의", "허구적 관용", "소금 한 가마니", "공동체"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 허구적 관용】 사회적 우정의 윤리적 구성 요소는 ①호의(상대방에 대한 좋은 마음), ②평등(위아래 없는 수평적 관계), ③소금 한 가마니(충분한 대화 시간), ④공동체에 대한 고민과 상상(부당한 질서를 함께 읽고 맞서는 대화)이다. '허구적 관용'은 오히려 사회적 우정에서 경계해야 할 태도로 제시된다."
  },
  {
    "id": "hr_ch9_q1",
    "chapter": 9,
    "question": "다음은 무엇에 대한 묘사인가?\n\"각자에게 마땅히 받아야 할 것을 주는 것.\"",
    "options": ["자유", "평등", "정의", "평화"],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 정의】 정의(Justice)는 옳음·올바름을 의미하며, 특히 보상과 처벌의 합당한 분배 기준에 대한 도덕적 판단을 포괄한다. '각자에게 마땅히 받아야 할 것을 주는 것'은 정의의 핵심 정의로, 정의의 여신상(유스티티아)이 상징하는 칼(엄격함)·저울(형평·공정)·안대(객관성)와 연결된다."
  },
  {
    "id": "hr_ch9_q2",
    "chapter": 9,
    "question": "다음 중 '자격'에 따라 나누자는 주장과 관련이 없는 것은?",
    "options": [
      "열심히 일한 사람이 가져가야 한다.",
      "많이 기여한 사람이 가져가야 한다.",
      "더욱 뛰어난 사람이 가져가야 한다.",
      "많이 필요한 사람이 가져가야 한다."
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 많이 필요한 사람이 가져가야 한다.】 자격에 따른 분배(Merit)는 능력·노력·성과·업적 등에 따라 보상받아야 한다는 관점이다. '많이 필요한 사람이 가져가야 한다'는 자격이 아닌 '필요에 따른 분배' 원칙에 해당한다. 마르크스의 고타 강령 비판에서 높은 단계 공산주의 원리('능력에 따라 일하고 필요에 따라 받음')가 이에 해당한다."
  },
  {
    "id": "hr_ch9_q3",
    "chapter": 9,
    "question": "다음 중 로버트 노직이 자격을 만드는 원칙으로 언급하지 않은 것은?",
    "options": [
      "재분배의 정의",
      "취득에서의 정의",
      "이전에서의 정의",
      "역사적 부정의의 교정"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 1번 재분배의 정의】 로버트 노직의 정의로운 소유 이론은 ①취득에서의 정의, ②이전에서의 정의, ③역사적 부정의의 교정 세 가지 원칙으로 구성된다. '재분배의 정의'는 노직이 언급한 원칙이 아니며, 오히려 노직은 강제적 재분배에 반대하는 자유지상주의적 입장을 취한다."
  },
  {
    "id": "hr_ch9_q4",
    "chapter": 9,
    "question": "다음 중 자격에 따라 나누는 것에 관련된 체제는 무엇인가?",
    "options": ["평등주의", "능력주의", "민주주의", "공산주의"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 능력주의】 능력주의(Meritocracy)는 개인의 능력·노력·성과에 따라 보상과 지위가 결정되어야 한다는 체제로, 자격에 따른 분배 원칙과 직결된다. 사회복지 맥락에서 능력주의는 기회의 평등과 연결되며, 선별 복지·자녀적 복지 모델과 연관된다."
  },
  {
    "id": "hr_ch9_q5",
    "chapter": 9,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n필요는 선호나 취향과 의미가 같다.",
    "options": ["O", "X"],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: X】 필요(Need)와 선호(Preference)·취향은 구분된다. 필요는 기본적인 생존 및 인간다운 삶에 필수적인 것(음식·물·주거·의료·보건·안정·교육·고용 등)을 의미하며, 선호나 취향은 개인의 욕구나 기호에 따른 주관적 선택이다. 베버리지 보고서는 결핍·질병·무지·불결·나태 등 사회적 위험에 대응하는 필요를 사회 권리적 관점에서 규정하였다."
  },
  {
    "id": "hr_ch9_q6",
    "chapter": 9,
    "question": "다음 중 베버리지가 언급한 기본적 필요에 해당하지 않는 것은?",
    "options": ["소득", "의료", "주거", "교통"],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 교통】 베버리지(Beveridge) 보고서는 5가지 사회적 위험(결핍·질병·무지·불결·나태)에 대응하는 기본적 필요로 소득·의료·교육·주거·고용 보장을 제시하였다. 교통은 베버리지가 언급한 기본적 필요 목록에 포함되지 않는다."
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
    "id": "hr_ch11_q1",
    "chapter": 11,
    "question": "다음 내용은 무엇에 대한 설명인가?\n\"여성은 태어나는 것이 아니라, 만들어지는 것이다.\"",
    "options": ["성별(sex)", "젠더(gender)", "성소수자", "장애"],
    "answer": 1,
    "occurrence": ["워크북", "2025년도"],
    "frequencyCount": 2,
    "explanation": "【정답: 2번 젠더(gender)】 시몬 드 보부아르의 말로, 생물학적 성(sex)과 달리 젠더(gender)는 사회·문화적으로 형성된 남성성·여성성을 의미한다. 양육 방식, 장난감, 사회적 기대 등을 통해 내면화되는 사회적 성이다."
  },
  {
    "id": "hr_ch11_q2",
    "chapter": 11,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n집안일은 사람의 몸을 살아 숨 쉬는 상태로 유지하게 만드는 여러 종류의 행동을 말한다. ( )",
    "options": ["○ (옳다)", "✕ (틀리다)"],
    "answer": 0,
    "occurrence": ["워크북", "2025년도"],
    "frequencyCount": 2,
    "explanation": "【정답: ○】 집안일(가사노동)은 사람의 몸을 살아 숨 쉬는 상태로 유지하게 만드는 여러 종류의 행동으로, 노동력 재생산에 핵심적 역할을 한다. 강의에서는 이를 '노는 것'이 아닌 필수적 노동으로 강조한다."
  },
  {
    "id": "hr_ch11_q3",
    "chapter": 11,
    "question": "다음 중 \"유리천장을 깨자\"는 주장은 억압의 원인을 무엇이라고 생각하는가?",
    "options": ["기회의 불평등", "자본주의의 착취", "공적영역과 사적영역의 구분", "소비문화"],
    "answer": 0,
    "occurrence": ["워크북", "2025년도"],
    "frequencyCount": 2,
    "explanation": "【정답: 1번 기회의 불평등】 유리천장(Glass Ceiling)은 법적·제도적 장벽은 사라졌으나 여성의 고위직 진출과 임금 상승을 가로막는 보이지 않는 장벽을 의미한다. '유리천장을 깨자'는 주장은 여성도 남성과 동등한 조건에서 경쟁할 기회를 보장받아야 한다는 입장으로, 억압의 원인을 기회의 불평등에서 찾는다."
  },
  {
    "id": "hr_ch11_q4",
    "chapter": 11,
    "question": "다음 중 사적영역에 속하는 것은?",
    "options": ["회사", "국가", "가정", "학교"],
    "answer": 2,
    "occurrence": ["워크북", "2025년도"],
    "frequencyCount": 2,
    "explanation": "【정답: 3번 가정】 공적 영역은 남성의 영역(회사, 국가, 학교 등)으로, 사적 영역은 여성의 영역(가정)으로 구분하는 것이 가부장제의 전통적 이분법이다. 강의에서 1865년 영국 공장 사장의 공고문 사례를 통해 이 구분이 여성 억압의 구조임을 설명한다."
  },
  {
    "id": "hr_ch11_q5",
    "chapter": 11,
    "question": "다음 중 자유주의적 복지국가에 해당하는 내용은 무엇인가?",
    "options": ["가장 중심의 사회보장제도", "남성 중심의 노동시장", "돌봄에 대한 국가책임제", "공정한 경쟁의 기회"],
    "answer": 3,
    "occurrence": ["워크북", "2025년도"],
    "frequencyCount": 2,
    "explanation": "【정답: 4번 공정한 경쟁의 기회】 자유주의적 복지국가는 경쟁·시장 원리를 중시하며 선별적(잔여주의) 복지를 제공한다. 여성에게는 '공정한 경쟁 기회'를 요구한다. ①가장 중심의 사회보장·②남성 중심 노동시장은 보수주의, ③돌봄의 국가책임제는 사민주의적 복지국가에 해당한다."
  },
  {
    "id": "hr_ch11_q6",
    "chapter": 11,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n아담 스미스는 집안일도 노동가치가 있다고 주장했다. ( )",
    "options": ["○ (옳다)", "✕ (틀리다)"],
    "answer": 1,
    "occurrence": ["2025년도"],
    "frequencyCount": 1,
    "explanation": "【정답: ✕】 아담 스미스의 노동가치설은 가사노동의 가치를 평가 절하하였다. 강의에서는 보이지 않는 가사노동의 가치가 인정받지 못한다는 젠더 관점의 경제학 비판과 함께, 『아담 스미스 씨 저녁은 누가 차려줬어요?』를 소개하며 이를 지적한다."
  },
  {
    "id": "hr_ch11_q7",
    "chapter": 11,
    "question": "다음 중 보수주의적 복지국가에 대한 설명으로 맞는 것은 무엇인가?",
    "options": ["민주적 계급투쟁", "가장 중심의 사회보장제도", "잔여적 복지", "경쟁적 시장"],
    "answer": 1,
    "occurrence": ["2025년도"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 가장 중심의 사회보장제도】 보수주의적 복지국가는 표준화된 가족(남성 가장 중심)을 기준으로 복지를 제공하며, 사회보험 중심의 노동시장 비개입 방식을 취한다. 이는 반여성적 복지국가로 비판받는다. ③잔여적 복지·④경쟁적 시장은 자유주의, ①민주적 계급투쟁은 사민주의에 해당한다."
  },
  {
    "id": "hr_ch11_q8",
    "chapter": 11,
    "question": "다음 중 사민주의적 복지국가에 대한 설명이 아닌 것은 무엇인가?",
    "options": ["적극적 노동시장 정책", "보편적 복지", "성평등의 다양한 가족", "여성 중심의 노동시장"],
    "answer": 3,
    "occurrence": ["2025년도"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 여성 중심의 노동시장】 사민주의적 복지국가는 ①적극적 노동시장 정책, ②보편주의(보편적 복지), ③성평등한 다양한 가족 형태 인정, 돌봄의 국가책임 등을 특징으로 한다. 다만 강의에서는 남성 중심 노동시장으로 인해 여성에게 여전히 불충분한 측면이 있다고 지적하므로, '여성 중심의 노동시장'은 사민주의 복지국가의 설명이 아니다."
  },
  {
    "id": "hr_ch12_q1",
    "chapter": 12,
    "question": "다음 중 '벌거벗은 생명'이라는 뜻으로, 공동체로부터 정치적 삶을 박탈당한 존재들을 지칭하는 단어는 무엇인가?",
    "options": [
      "호모 폴리티쿠스",
      "호모 이코노미쿠스",
      "호모 사케르",
      "호모 파베르"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 3번 호모 사케르】 호모 사케르(Homo Sacer)는 아감벤의 개념으로, 공동체에서 추방되어 법적 보호를 박탈당한 '벌거벗은 생명'을 의미한다. 조에(생물학적 생명)만 남은 존재로, 살해해도 처벌받지 않는 존재다. 아감벤은 희생자가 죽기 전에 인간 이하로 비하되어야 죽이는 자가 자신의 죄악의 무게를 덜 느끼게 된다고 설명한다."
  },
  {
    "id": "hr_ch12_q2",
    "chapter": 12,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n자본주의는 \"살게 만들고, 그냥 죽게 내버려두는 권력\"을 행사한다. (　　)",
    "options": [
      "○",
      "X"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: ○】 자본주의(근대 권력)는 '살게 만들고 죽게 내버려 두는' 생사여탈권을 행사한다. 근대 이전의 권력이 '죽게 만들거나 살게 내버려 두는' 방식이었던 것과 대비된다. 자본주의 사회에서는 고용된 인민에 대해서는 살게 만들고, 고용되지 않은 인민(장애인 포함)에 대해서는 죽게 내버려 두는 생사여탈권이 행사된다."
  },
  {
    "id": "hr_ch12_q3",
    "chapter": 12,
    "question": "다음 중 근대 이후 생산양식의 특징으로 올바른 것은 무엇인가?",
    "options": [
      "토지에 밀착되어 있는 농민이 주된 생산자이다.",
      "자급자족 경제를 기본으로 한다.",
      "대다수 생산자와 생산수단이 결합되어 있다.",
      "생산자인 노동자와 생산수단인 기계가 분리되어 있다."
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 4번 생산자인 노동자와 생산수단인 기계가 분리되어 있다.】 근대(산업혁명) 이후 생산양식의 특징은 생산자(노동자)와 생산수단(기계)의 분리다. 인클로저 운동과 산업혁명으로 농민이 토지(생산수단)에서 분리되어 임금노동자가 되었다. 이에 따라 노동력을 팔 수 없는 장애인 등은 사회의 호모 사케르로 비춰질 수 있다."
  },
  {
    "id": "hr_ch12_q4",
    "chapter": 12,
    "question": "다음 중 장애에 대한 사회적 모델에 해당하는 내용은 무엇인가?",
    "options": [
      "장애는 개인적 비극이다.",
      "장애인은 권리를 가진 존재다.",
      "장애인은 통제의 대상이다.",
      "개인의 적응을 목표로 한다."
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 2번 장애인은 권리를 가진 존재다.】 장애의 사회적 모델은 장애를 사회적 억압의 결과로 보고, 장애인을 권리의 주체로 인식하며 사회 구조 변화를 지향한다. 반면 개별적/의료적 모델은 장애를 개인의 결함이나 질병으로 보고(①), 통제의 대상(③)으로 인식하며 개인의 적응(④)을 목표로 한다."
  },
  {
    "id": "hr_ch12_q5",
    "chapter": 12,
    "question": "다음 중 장애에 대한 개별적 모델에 해당하는 내용은 무엇인가?",
    "options": [
      "전문가의 지식보다 장애인 고유의 경험을 중요하게 여긴다.",
      "장애는 전문적 권위가 아니라 집단적 책임의 문제다.",
      "장애인의 삶은 개인의 적응을 통해 개선될 수 있다.",
      "장애인은 보호의 대상이 아니라 권리를 가진 존재다."
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 장애인의 삶은 개인의 적응을 통해 개선될 수 있다.】 개별적/의료적 모델은 장애를 개인의 결함·질병으로 보고 전문가 판단에 의존하며, 개인의 적응과 치료를 목표로 한다. 나머지 선택지(①②④)는 모두 사회적 모델의 관점에 해당한다."
  },
  {
    "id": "hr_ch12_q6",
    "chapter": 12,
    "question": "다음 빈칸에 들어갈 알맞은 단어는 무엇인가?\n\"손상이 있는 사람들을 장애인으로 만드는 것은 바로 (　　) (이)다.\"",
    "options": [
      "예술",
      "장애인 본인",
      "장애인 가족",
      "사회"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 4번 사회】 사회적 모델에 따르면 손상(Impairment) 자체가 장애를 만드는 것이 아니라, 사회의 무관심과 배제로 인해 장애(Disability)가 발생한다. 즉, 손상이 있는 사람들을 장애인으로 만드는 것은 '사회'다. 손상은 손상일 뿐이며, 특정 사회적 맥락 속에서 손상이 장애가 된다."
  },
  {
    "id": "hr_ch12_q7",
    "chapter": 12,
    "question": "다음 중 나머지 셋과 다른 관점을 가진 질문은 무엇인가?",
    "options": [
      "당신 신체의 어떤 결함이 물건을 다루는 데 어려움을 발생시킵니까?",
      "사람들이 당신과 의사소통하는 능력을 가지지 못해 어려움이 있습니까?",
      "교통수단이나 재정적 문제가 당신의 외출을 방해하나요?",
      "부적절하게 설계된 버스가 당신의 버스 이용을 어렵게 하나요?"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 1번 당신 신체의 어떤 결함이 물건을 다루는 데 어려움을 발생시킵니까?】 ①번은 개인의 신체적 결함에 초점을 맞추는 개별적/의료적 모델의 관점이다. 반면 ②③④는 사회 환경(의사소통 환경, 교통·재정 제도, 버스 설계)의 문제를 지적하는 사회적 모델의 관점이다. 마이클 올리버는 이처럼 개인 중심 질문에서 사회 환경 중심 질문으로의 전환을 강조했다."
  },
  {
    "id": "hr_ch12_q8",
    "chapter": 12,
    "question": "다음은 인간의 어떤 특징을 묘사하고 있는가?\n\"애를 키우려면 가족의 다른 구성원 및 이웃의 지속적인 도움이 필요하다.\"",
    "options": [
      "독립성",
      "자립성",
      "자율성",
      "의존성"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 4번 의존성】 인간은 본질적으로 의존적인 존재다. 아이를 키우는 일처럼 인간의 삶은 가족과 이웃의 도움 없이는 불가능하다. 유발 하라리의 인간 진화론에서도 인간의 생존과 번영은 독립성이 아닌 사회적 의존과 협력 능력 덕분임을 강조한다. 스웨덴 콘라드 사례는 사회적 지원을 통해 장애인도 독립적인 삶이 가능함을 보여준다."
  },
  {
    "id": "hr_ch12_q9",
    "chapter": 12,
    "question": "다음 빈칸에 들어갈 단어로 가장 적절한 것은 무엇인가?\n\"손상은 손상일 뿐인데 특정 (　　) 속에서 손상은 장애가 된다.\"",
    "options": [
      "성격",
      "관계",
      "의지",
      "협동"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 관계】 사회적 모델에 따르면 손상(Impairment)은 그 자체로 장애가 되는 것이 아니라, 사회적 환경과의 상호작용 속에서 장애가 되거나 비장애가 될 수 있다. 즉, 특정 '관계(사회적 관계·환경)' 속에서 손상은 장애가 된다. 계단 vs 경사로 예시처럼 사회적 맥락에 따라 동일한 손상도 장애가 되기도, 되지 않기도 한다."
  },
  {
    "id": "hr_ch12_q10",
    "chapter": 12,
    "question": "다음 중 장애복지정책을 넘어 장애복지정치의 영역에서 고려해야 하는 것은 무엇인가?",
    "options": [
      "급여",
      "재정",
      "철학",
      "전달"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 철학】 장애복지정치는 단순히 급여·재정·전달 등 정책 집행 차원을 넘어 '철학'(이념, 가치, 세력 관계 등 사회복지정치적 맥락)을 고려해야 한다. 집단적 책임 기반의 사회적 행동, 자유·정의·평등 등 사회 윤리적 가치 실현을 위한 고민이 장애복지정치의 핵심이다. 장애인의 동등한 시민권 실현을 위해 권리 의식화, 권력 획득, 조직화, 연대를 통한 사회 변화를 지향한다."
  },
  {
    "id": "hr_ch13_q1",
    "chapter": 13,
    "question": "다음 중 No人의 이미지와 관련이 없는 것은 무엇인가?",
    "options": [
      "돌봄의 대상",
      "불통의 존재",
      "쓸모없는 존재",
      "자기 목소리를 가진 존재"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 4번 자기 목소리를 가진 존재】 No人은 노인을 돌봄의 대상, 쓸모없는 존재, 불통의 존재와 같이 부정적으로 보는 시선을 의미한다. '자기 목소리를 가진 존재'는 No人의 이미지가 아니라, 노인을 주체적 시민으로 바라보는 긍정적 관점에 해당한다."
  },
  {
    "id": "hr_ch13_q2",
    "chapter": 13,
    "question": "다음 중 \"노인이 나이가 들면서 인간 관계와 사회로부터 물러난다\"고 설명하는 관점은 무엇인가?",
    "options": [
      "착취이론",
      "욕망이론",
      "분리이론",
      "성공적 노화론"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 3번 분리이론】 분리이론은 사람은 나이가 들면서 기존의 관계들로부터 경제적, 사회적, 심리적으로 분리된다고 보는 관점이다. 노인이 인간 관계와 사회로부터 자연스럽게 물러난다고 설명한다."
  },
  {
    "id": "hr_ch13_q3",
    "chapter": 13,
    "question": "다음 중 Know人의 이미지와 거리가 먼 것은 무엇인가?",
    "options": [
      "도서관",
      "사회적 짐",
      "노마지지(老馬之智)",
      "어르신"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 2번 사회적 짐】 Know人은 노인을 지혜와 지식을 가진 존재로 칭송하는 이미지이다. 도서관(지식의 보고), 노마지지(老馬之智, 경험에서 우러나는 지혜), 어르신(존경받는 존재)은 Know人의 이미지에 해당한다. '사회적 짐'은 노인을 부정적으로 바라보는 시선으로 Know人과 거리가 멀다."
  },
  {
    "id": "hr_ch13_q4",
    "chapter": 13,
    "question": "다음 중 '어르신다움'에 해당하지 않는 것은 무엇인가?",
    "options": [
      "자신의 욕망을 억눌러야 한다.",
      "자신의 선호를 표현하면 안된다.",
      "무언가를 선택하기보다는 양보해야 한다.",
      "현명한 판단을 할 필요가 없다."
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 현명한 판단을 할 필요가 없다.】 '어르신다움'은 노인이 욕망·선호·선택 없이 침묵하고 인내하는 존재로 그려지는 Know人 이미지의 그늘이다. 욕망을 억누르고, 선호를 표현하지 않으며, 양보하는 것은 어르신다움의 압박으로 제시되는 내용이다. '현명한 판단을 할 필요가 없다'는 어르신다움에 포함된 내용이 아니다."
  },
  {
    "id": "hr_ch13_q5",
    "chapter": 13,
    "question": "다음 중 액티브 시니어와 관련이 없는 것은 무엇인가?",
    "options": [
      "고립",
      "성공",
      "개성",
      "취향"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 1번 고립】 액티브 시니어는 은퇴 이후에도 활발하게 사회 활동, 여가, 취미, 소비를 하면서 삶을 능동적으로 사는 노인을 의미한다. 성공, 개성, 취향(의견과 취향)은 액티브 시니어의 특징에 해당하지만, '고립'은 액티브 시니어의 개념과 정반대이다."
  },
  {
    "id": "hr_ch13_q6",
    "chapter": 13,
    "question": "다음 중 \"노인들은 그 수만큼이나 다양하다\"는 생각과 관련된 것은 무엇인가?",
    "options": [
      "단순화의 눈",
      "총체성의 눈",
      "획일화의 눈",
      "일반화의 눈"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 총체성의 눈】 총체성의 눈은 노인은 개성, 능력, 개인적·사회적 상황이 모두 다르기 때문에, 노인을 이해하기 위해서는 이러한 차이와 다양성을 모두 봐야만 한다는 관점이다. 노인들이 그 수만큼 다양하다는 생각은 총체성의 눈과 연결된다."
  },
  {
    "id": "hr_ch13_q7",
    "chapter": 13,
    "question": "다음 중 선배시민에 대한 설명으로 잘못된 것은 무엇인가?",
    "options": [
      "시민의 삶을 먼저 사는 존재다.",
      "앞장서서 권리를 요구하는 존재다.",
      "돌봄이 필요한 존재다.",
      "공동체에 참여하는 존재다."
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 2,
    "explanation": "【정답: 3번 돌봄이 필요한 존재다.】 선배시민은 시민권이 당연한 권리임을 자각하고, 시민권을 실현하기 위해 공동체에 참여하며, 후배시민과 함께 인간이자 시민으로서 목소리를 내는 노인이다. '돌봄이 필요한 존재'는 No人 이미지에 해당하며 선배시민의 정의에 어긋난다."
  },
  {
    "id": "hr_ch13_q8",
    "chapter": 13,
    "question": "다음 중 선배시민의 실천이 아닌 것은 무엇인가?",
    "options": [
      "세상읽기를 통한 학습",
      "동료와의 소통(대화)",
      "세상만들기를 통한 변화",
      "적응을 위한 역량강화"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 적응을 위한 역량강화】 선배시민의 실천은 세상읽기를 통한 학습, 동료와의 소통(대화), 세상만들기를 통한 변화로 구성된다. '적응을 위한 역량강화'는 선배시민이 지향하는 능동적·변혁적 실천이 아니라 수동적 적응에 초점을 맞춘 것으로, 선배시민의 실천에 해당하지 않는다."
  },
  {
    "id": "hr_ch14_q1",
    "chapter": 14,
    "question": "다음 중 루터의 '소명(천직으로서의 직업)'과 칼뱅의 '예정설'이 초래한 결과가 아닌 것은 무엇인가?",
    "options": [
      "일하지 않는 자는 신에게 반항하는 자가 되었다.",
      "일하지 않는 자는 죄악에 물든 자가 되었다.",
      "일하지 않는 자는 부도덕한 자가 되었다.",
      "일하지 않는 자는 천국행이 예정된 자가 되었다."
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번】 루터는 소명(천직으로서의 직업) 개념을 통해 일하지 않는 자는 신에게 반항하거나 죄악에 물든, 부도덕한 자가 된다고 보았다. 칼뱅의 예정설은 '신이 천국에 갈 사람을 미리 결정해 두었다'는 주장으로, 성실한 노동을 구원의 징표로 여기게 만들었다. 따라서 일하지 않는 자가 '천국행이 예정된 자'가 된다는 것은 두 이론의 결과와 정반대되는 내용이다."
  },
  {
    "id": "hr_ch14_q2",
    "chapter": 14,
    "question": "다음 빈칸에 들어갈 말로 가장 적당한 것은 무엇인가?\n재화나 서비스의 경제적 가치는 ( )에 의해 결정된다. - 아담 스미스",
    "options": [
      "희소성",
      "소비자의 선호",
      "노동시간",
      "선택"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번】 이는 노동가치론에 대한 설명이다. 아담 스미스는 재화나 서비스의 경제적 가치는 그것을 만드는 데 필요한 '노동시간'에 의해 결정된다고 주장하였다."
  },
  {
    "id": "hr_ch14_q3",
    "chapter": 14,
    "question": "다음 중 인간을 노동력이라는 상품으로 여기는 현상을 뜻하는 것은 무엇인가?",
    "options": [
      "착취",
      "사물화",
      "인간화",
      "사회화"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번】 사물화란 절대 사물이 될 수 없는 인간이 노동력이라는 상품으로 간주되면서 마치 사물처럼 여겨지는 현상을 뜻한다. 참고로 착취는 노동의 결실이나 성과를 타인이 부당하게 가져가는 것, 소외는 노동자가 만든 물건으로부터 노동자 자신이 멀어지고 낯설어지는 현상을 의미한다."
  },
  {
    "id": "hr_ch14_q4",
    "chapter": 14,
    "question": "다음 중 인간의 활동적 삶에 대한 설명으로 틀린 것은 무엇인가?",
    "options": [
      "노동이나 작업과 달리 행위는 공적인 활동이다.",
      "노동과 작업은 도구적 활동이지만 행위는 본질적 활동이다.",
      "작업은 자연의 요구에 종속된다.",
      "행위는 새로운 관계를 창조한다."
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번】 한나 아렌트는 인간의 활동적 삶을 노동, 작업, 행위로 구분하였다. 자연의 요구(생명 유지의 필요)에 종속되는 것은 '노동'이다. 작업은 도구, 예술, 제도를 만드는 활동으로, 자연의 요구에 종속되는 것이 아니라 인공물 세계를 창조하는 활동이다."
  },
  {
    "id": "hr_ch14_q5",
    "chapter": 14,
    "question": "다음 중 4차 산업혁명으로 등장한 '불안정한 노동계급'을 가리키는 말은 무엇인가?",
    "options": [
      "프롤레타리아트",
      "부르주아지",
      "프레카리아트",
      "상퀼로트"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번】 프레카리아트(precariat)는 '불안정한(precarious)'과 '노동계급(proletariat)'의 합성어로, 4차 산업혁명에 적응하지 못해 밀려나는 불안정한 시간제 노동자들을 뜻한다."
  },
  {
    "id": "hr_ch15_q1",
    "chapter": 15,
    "question": "다음 중 사회복지윤리의 이중적 초점으로 잘못 짝지어진 것은 무엇인가?\n\n① 영역 - 개인:인접환경 / 사회:사회구조\n② 목표 - 개인:사례관리 / 사회:사회관리\n③ 기술 - 개인:대화와참여 / 사회:상담과치료\n④ 정체성 - 개인:서비스전달자 / 사회:교육가및조직가",
    "options": [
      "영역 - 개인:인접환경 / 사회:사회구조",
      "목표 - 개인:사례관리 / 사회:사회관리",
      "기술 - 개인:대화와참여 / 사회:상담과치료",
      "정체성 - 개인:서비스전달자 / 사회:교육가및조직가"
    ],
    "answer": 2,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 3번 기술 - 개인:대화와참여 / 사회:상담과치료】 사회복지윤리의 이중적 초점에서 기술(skill)은 개인 차원에서는 '상담과치료', 사회 차원에서는 '대화와참여'로 짝지어진다. 선택지 ③은 개인과 사회의 위치가 서로 뒤바뀌어 있으므로 잘못 짝지어진 것이다."
  },
  {
    "id": "hr_ch15_q2",
    "chapter": 15,
    "question": "다음 이야기가 옳으면 ○, 틀리면 X를 하시오.\n사회 관리가 우선되기 때문에, 사례 관리는 중요하지 않다. (      )",
    "options": [
      "○ (옳다)",
      "× (틀리다)"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: × (틀리다)】 사회복지윤리의 이중적 초점에서 개인 차원의 사례 관리와 사회 차원의 사회 관리는 어느 하나가 우선되는 것이 아니라 함께 중요하다. 사회복지는 개인과 사회 양 차원 모두에 초점을 두므로, 사례 관리 역시 핵심적인 실천 영역이다."
  },
  {
    "id": "hr_ch15_q3",
    "chapter": 15,
    "question": "다음 빈칸에 들어갈 말로 알맞게 짝지어진 것은 무엇인가?\n한국의 사회복지사 윤리강령(2023년)은 핵심가치로 ( A )와(과)( B )을(를) 제시하고있다.",
    "options": [
      "A - 인간의 존엄성,  B - 사회정의",
      "A - 자선과 시혜,  B - 공정한 기회",
      "A - 전문적 자세,  B - 기술과 능력",
      "A - 인권의 보호,  B - 자율성"
    ],
    "answer": 0,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 1번 A - 인간의 존엄성, B - 사회정의】 한국 사회복지사 윤리강령(2023년 4월 10일 5차 개정)은 핵심가치로 '인간의 존엄성'과 '사회정의'를 제시하고 있다. 윤리강령은 전문-목적-가치와 원칙-윤리기준-선서의 구성을 갖추고 있다."
  },
  {
    "id": "hr_ch15_q4",
    "chapter": 15,
    "question": "다음중 한국 사회복지사 윤리강령의 '사회정의'에 해당하는 내용이 아닌것은무엇인가?",
    "options": [
      "사회복지사는 개인, 가족, 집단, 지역사회의 다양성을 존중하는 포용적 지역사회를 만들기 위해 노력한다.",
      "사회복지사는 클라이언트의 자율성을 존중하고, 자기 결정을 지원한다.",
      "사회복지사는 부적절하고 억압적이며 불공정한 사회제도와 관행을 변화시키기 위해 사회의 다양한 구성원들과 협력한다.",
      "사회복지사는 포용적이고 책임 있는 사회를 만들어 가기 위해 연대 활동을 한다."
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 사회복지사는 클라이언트의 자율성을 존중하고, 자기 결정을 지원한다.】 '클라이언트의 자율성 존중과 자기 결정 지원'은 사회정의가 아니라 '인간의 존엄성'에 해당하는 내용이다. 사회정의는 포용적 지역사회 구축, 불공정한 제도·관행의 변화, 연대 활동 등 사회구조적 변화와 관련된 가치이다."
  },
  {
    "id": "hr_ch15_q5",
    "chapter": 15,
    "question": "다음은 무엇에 대한 설명인가?\n이것은 사회복지사가 대상자와 전문적인 관계 이외의 또 다른 역할을 할 때 발생한다. 사회복지사가 자신의 이익이나 욕구를 충족시키기 위해 자신의 지위를 이용하는 행위는 비윤리적인 행위로 엄격히 금지된다.",
    "options": [
      "알권리",
      "정보에 입각한 동의",
      "권익 옹호",
      "이중관계"
    ],
    "answer": 3,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 이중관계】 이중관계(dual relationship)란 사회복지사가 대상자(당사자)와 전문적 관계 이외에 또 다른 관계(성적 관계, 금전적 이해관계 등)를 이중적으로 맺는 것을 의미한다. 사회복지실천에서 전문적 관계와 사적인 관계가 중첩되거나 경계가 애매한 경우가 많아 엄격히 금지된다."
  },
  {
    "id": "hr_ch15_q6",
    "chapter": 15,
    "question": "다음 중 자신의 이념을 타인에게 강제하지 않으면서 다양한 논쟁이 드러나도록 만드는 실천 기술을 무엇이라 부르는가?",
    "options": [
      "정치적 중립주의",
      "전략적 중립주의",
      "윤리적 중립주의",
      "철학적 중립주의"
    ],
    "answer": 1,
    "occurrence": ["워크북"],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 전략적 중립주의】 전략적 중립주의(strategic neutralism)는 자신의 이념을 타인에게 강제하지 않는다는 점에서는 중립적이지만, 다양한 논쟁이 드러나고 시민이 자기 목소리로 공동체에 참여하게 한다. 시민 각자가 자신의 정치적 관점과 입장에 의거해 대화하고 토론하는 것을 고무한다는 점에서 결국 정치적으로 중립적이지 않은 시민을 교육하는 실천 방식이다. 즉, 전략적 중립주의는 중립성 그 자체가 목적이 아니다."
  }
]
);
