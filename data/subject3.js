/**
 * 과목 3: 사회복지와 인권 — 0~15강
 * registerSubject(id, summaryData, quizData)를 호출해 앱에 등록합니다.
 * 이 파일만 수정하면 해당 과목 전체가 업데이트됩니다.
 */
registerSubject(3,

/* ════ SUMMARY DATA ════ */
{
    title: '사회복지와 인권',
    subtitle: '0강 ~ 15강',
    icon: '🤝',
    chapters: [
      {
        num: '0강', name: '세계인권선언 한눈에 보기',
        cards: [
          {
            icon: '📜', title: '세계인권선언 개요',
            html: `
              <div class="hbox hbox-blue">
                <b>세계인권선언(UDHR)</b>: 1948년 12월 10일 유엔총회에서 채택된 인권의 보편적 기준
              </div>
              <ul class="pts" style="margin-top:8px">
                <li>제2차 세계대전 이후 인간의 존엄을 국제사회가 함께 확인한 문서</li>
                <li>법적 조약은 아니지만, 이후 국제인권규약과 각국 헌법·법률·정책의 기준이 됨</li>
                <li>핵심 출발점: 모든 사람은 <b>태어날 때부터 자유롭고 존엄과 권리에 있어 평등</b></li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>학습 포인트</b>: 세계인권선언은 사회복지 실천에서 클라이언트를 시혜의 대상이 아니라 <b>권리의 주체</b>로 보게 하는 기준이다.
              </div>
            `
          },
          {
            icon: '🧭', title: '30개 조문 구조',
            html: `
              <div class="sub">세계인권선언의 큰 흐름</div>
              <table class="comp-table">
                <tr><th>구분</th><th>주요 조항</th><th>핵심 내용</th></tr>
                <tr><td><b>기본 원칙</b></td><td>제1~2조</td><td>존엄·평등·차별금지</td></tr>
                <tr><td><b>시민적 자유</b></td><td>제3~11조</td><td>생명·자유·안전, 노예·고문 금지, 법 앞의 평등, 공정한 재판</td></tr>
                <tr><td><b>사생활·이동·국적</b></td><td>제12~15조</td><td>사생활 보호, 거주·이동의 자유, 국적을 가질 권리</td></tr>
                <tr><td><b>가족·재산·사상</b></td><td>제16~18조</td><td>혼인과 가족, 재산권, 사상·양심·종교의 자유</td></tr>
                <tr><td><b>표현·참여</b></td><td>제19~21조</td><td>의견·표현의 자유, 집회·결사의 자유, 정치 참여</td></tr>
                <tr><td><b>사회권</b></td><td>제22~27조</td><td>사회보장, 노동, 휴식, 적정 생활수준, 교육, 문화생활</td></tr>
                <tr><td><b>공동체와 한계</b></td><td>제28~30조</td><td>권리가 실현될 사회질서, 공동체에 대한 의무, 권리남용 금지</td></tr>
              </table>
            `
          },
          {
            icon: '⭐', title: '사회복지와 연결되는 핵심 조항',
            html: `
              <div class="sub">사회복지 실천과 특히 연결되는 조항</div>
              <ul class="star-list">
                <li><b>제1조</b>: 인간의 존엄과 평등 — 인권 관점의 출발점</li>
                <li><b>제2조</b>: 차별금지 — 대상자 선정·서비스 제공에서 차별 배제</li>
                <li><b>제22조</b>: 사회보장권 — 복지를 권리로 이해하는 근거</li>
                <li><b>제23조</b>: 노동권 — 일할 권리, 공정한 노동조건, 동등한 임금</li>
                <li><b>제25조</b>: 적정 생활수준 — 의식주·의료·필요한 사회서비스</li>
                <li><b>제26조</b>: 교육권 — 인간의 완전한 발달과 인권 존중 강화</li>
              </ul>
              <div class="hbox hbox-green" style="margin-top:8px">
                <b>암기 흐름</b>: 존엄·평등 → 차별금지 → 자유권 → 사회권 → 공동체 책임
              </div>
              <div class="hbox hbox-red" style="margin-top:8px">
                <b>주의</b>: 세계인권선언은 선언 그 자체가 국내 법률처럼 직접 강제되는 조약은 아니지만, 국제인권 기준의 출발점으로 매우 중요하다.
              </div>
            `
          },
          {
            icon: '📚', title: '세계인권선언 전체 조문',
            html: `
              <div class="hbox hbox-blue">
                <b>세계인권선언 30개 조항</b>을 한 번에 확인할 수 있는 전체 문장입니다. 각 조항 제목을 눌러 펼쳐보세요.
              </div>
              <details style="margin-top:10px" open>
                <summary><b>제1조</b> 존엄과 평등</summary>
                <p>모든 사람은 자유로운 존재로 태어났고, 똑같은 존엄과 권리를 가진다. 사람은 이성과 양심을 타고 났으므로 서로를 형제애의 정신으로 대해야 한다.</p>
              </details>
              <details>
                <summary><b>제2조</b> 차별금지</summary>
                <p>모든 사람은 인종, 피부색, 성, 언어, 종교, 정치적 견해 또는 그 밖의 견해, 출신 민족 또는 사회적 신분, 재산의 많고 적음, 출생 또는 그 밖의 지위에 따른 그 어떤 구분도 없이, 이 선언에 나와 있는 모든 권리와 자유를 누릴 자격이 있다.</p>
                <p>더 나아가, 어떤 사람이 속한 곳이 독립국이든, 신탁통치령이든, 비자치령이든, 그 밖의 어떤 주권상의 제약을 받는 지역이든 상관없이, 그 곳의 정치적 지위나 사법관할권 상의 지위 혹은 국제적 지위를 근거로 사람을 구분해서는 절대로 안 된다.</p>
              </details>
              <details>
                <summary><b>제3조</b> 생명·자유·안전</summary>
                <p>모든 사람은 생명을 가질 권리, 자유를 누릴 권리, 그리고 자기 몸의 안전을 지킬 권리가 있다.</p>
              </details>
              <details>
                <summary><b>제4조</b> 노예제 금지</summary>
                <p>어느 누구도 노예가 되거나 타인에게 예속된 상태에 놓여서는 안 된다. 노예제도와 노예매매는 어떤 형태로든 일절 금지된다.</p>
              </details>
              <details>
                <summary><b>제5조</b> 고문 금지</summary>
                <p>어느 누구도 고문, 또는 잔인하고 비인도적이거나 모욕적인 처우 또는 처벌을 받아서는 안 된다.</p>
              </details>
              <details>
                <summary><b>제6조</b> 법 앞의 인간 인정</summary>
                <p>모든 사람은 그 어디에서건 법 앞에서 다른 사람과 똑같이 한 인간으로 인정받을 권리가 있다.</p>
              </details>
              <details>
                <summary><b>제7조</b> 법 앞의 평등</summary>
                <p>모든 사람은 법 앞에서 평등하며, 어떤 차별도 없이 똑같이 법의 보호를 받을 자격이 있다. 모든 사람은 이 선언에 위배되는 그 어떤 차별에 대해서도, 그리고 그러한 차별에 대한 그 어떤 선동 행위에 대해서도 똑 같은 보호를 받을 자격이 있다.</p>
              </details>
              <details>
                <summary><b>제8조</b> 권리구제</summary>
                <p>모든 사람은 헌법 또는 법률이 보장하는 기본권을 침해당했을 때 해당국가의 법정에서 적절하게 구제받을 권리가 있다.</p>
              </details>
              <details>
                <summary><b>제9조</b> 자의적 체포·구금·추방 금지</summary>
                <p>어느 누구도 함부로 체포 또는 구금되거나 해외로 추방되어서는 안 된다.</p>
              </details>
              <details>
                <summary><b>제10조</b> 공정한 재판</summary>
                <p>모든 사람은 자신의 권리와 의무가 무엇인지를 가려내고, 자신에게 가해진 범죄혐의에 대해 심판 받을 때에, 독립적이고 불편부당한 법정에서 다른 사람과 똑 같이 공정하고 공개적인 재판을 받을 자격이 있다.</p>
              </details>
              <details>
                <summary><b>제11조</b> 무죄추정과 소급처벌 금지</summary>
                <p>1. 형사상 범죄 혐의로 기소당한 사람은 누구나 자신의 변호를 위해 필요한 모든 법적 보장이 되어 있는 공개재판에서 법에 따라 정식으로 유죄 판결이 나기 전까지 무죄로 추정받을 권리가 있다.</p>
                <p>2. 어떤 사람이 이전에 국내법 또는 국제법 상 범죄가 아니었던 일을 행하거나 행하지 않았던 것을 두고 그 후에 유죄로 판결해서는 안 된다. 또한 범죄를 저지른 당시에 부과할 수 있었던 처벌보다 더 무거운 처벌을 그 후에 부과해서도 안 된다.</p>
              </details>
              <details>
                <summary><b>제12조</b> 사생활 보호</summary>
                <p>어느 누구도 자신의 사생활, 가족관계, 가정, 또는 타인과의 연락에 대해 외부의 자의적인 간섭을 받지 않으며, 자신의 명예와 평판에 대해 침해를 받지 않는다. 모든 사람은 그러한 간섭과 침해에 대해 법의 보호를 받을 권리가 있다.</p>
              </details>
              <details>
                <summary><b>제13조</b> 이동과 거주의 자유</summary>
                <p>1. 모든 사람은 자기 나라 내에서 어디든 갈 수 있고, 어디에서나 살 수 있는 자유를 누릴 권리가 있다.</p>
                <p>2. 모든 사람은 자기나라를 포함한 어떤 나라로부터도 출국할 권리가 있으며, 또한 자기나라로 다시 돌아올 권리가 있다.</p>
              </details>
              <details>
                <summary><b>제14조</b> 망명권</summary>
                <p>1. 모든 사람은 박해를 피해 다른 나라에서 피난처를 구할 권리와 그것을 누릴 권리를 가진다.</p>
                <p>2. 그러나 이 권리는 순수하게 비정치적인 범죄로 제기된 법적 소추, 또는 유엔의 목적과 원칙에 위배되는 행위로 제기된 법적 소추의 경우에는 적용되지 않는다.</p>
              </details>
              <details>
                <summary><b>제15조</b> 국적권</summary>
                <p>1. 모든 사람은 국적을 가질 권리가 있다.</p>
                <p>2. 어느 누구도 함부로 자신의 국적을 빼앗기지 않으며, 또한 자신의 국적을 바꿀 권리를 부정당하지 않는다.</p>
              </details>
              <details>
                <summary><b>제16조</b> 혼인과 가정</summary>
                <p>1. 성인이 된 남녀는 인종이나 국적, 종교에 따른 어떠한 제약도 받지 않고, 결혼할 수 있는 권리 그리고 가정을 이룰 권리가 있다. 남성과 여성은 결혼 시, 결혼 중, 그리고 이혼 시에 서로 똑 같은 권리를 가진다.</p>
                <p>2. 결혼은 오직 배우자가 되려는 당사자 간의 자유롭고 완전한 합의에 의해서만 유효하다.</p>
                <p>3. 가정은 사회의 자연적이고 기초적인 구성단위이므로 사회와 국가의 보호를 받을 자격이 있다.</p>
              </details>
              <details>
                <summary><b>제17조</b> 재산권</summary>
                <p>1. 모든 사람은 다른 사람들과 공동으로 그리고 단독으로 재산을 소유할 권리가 있다.</p>
                <p>2. 어느 누구도 자기 재산을 함부로 빼앗기지 않는다.</p>
              </details>
              <details>
                <summary><b>제18조</b> 사상·양심·종교의 자유</summary>
                <p>모든 사람은 사상의 자유, 양심의 자유, 그리고 종교의 자유를 누릴 권리가 있다. 이러한 권리에는 자신의 종교 또는 신앙을 바꿀 자유도 포함된다. 또한 이러한 권리에는 혼자 또는 다른 사람들과 함께, 공개적으로 또는 사적으로, 자신의 종교나 신앙을 가르치고 실천하고 예배드리고 엄수할 자유가 포함된다.</p>
              </details>
              <details>
                <summary><b>제19조</b> 의견과 표현의 자유</summary>
                <p>모든 사람은 의사표현의 자유를 누릴 권리가 있다. 이 권리에는 간섭받지 않고 자기 의견을 지닐 수 있는 자유와, 모든 매체를 통하여 국경과 상관없이 정보와 사상을 구하고 받아들이고 전파할 수 있는 자유가 포함된다.</p>
              </details>
              <details>
                <summary><b>제20조</b> 집회와 결사의 자유</summary>
                <p>1. 모든 사람은 평화적 집회와 결사의 자유를 누릴 권리가 있다.</p>
                <p>2. 어느 누구도 어떤 모임에 소속될 것을 강요당해서는 안 된다.</p>
              </details>
              <details>
                <summary><b>제21조</b> 정치 참여</summary>
                <p>1. 모든 사람은 자기가 직접 참여하든 또는 자유롭게 선출된 대표를 통해서 간접적으로 참여하든 간에, 자기나라의 국정에 참여할 권리가 있다.</p>
                <p>2. 모든 사람은 자기나라의 공직을 맡을 평등한 권리가 있다.</p>
                <p>3. 인민의 의지가 정부 권위의 토대를 이룬다. 인민의 의지는, 주기적으로 시행되는 진정한 선거를 통해 표출된다. 이러한 선거는 보통선거와 평등선거로 이루어지고, 비밀투표 또는 비밀투표에 해당하는 자유로운 투표 절차에 따라 시행된다.</p>
              </details>
              <details>
                <summary><b>제22조</b> 사회보장권</summary>
                <p>모든 사람은 사회의 구성원으로서 사회보장을 받을 권리가 있다. 또한 모든 사람은, 국가의 자체적인 노력과 국제적인 협력을 통해, 그리고 각국이 조직된 방식과 보유한 자원의 형편에 맞춰 자신의 존엄성과 인격의 자유로운 발전에 반드시 필요한 경제적·사회적·문화적 권리를 실현할 자격이 있다.</p>
              </details>
              <details>
                <summary><b>제23조</b> 노동권</summary>
                <p>1. 모든 사람은 노동할 권리, 자유롭게 직업을 선택할 권리, 공정하고 유리한 조건으로 일할 권리, 그리고 실업상태에 놓였을 때 보호받을 권리가 있다.</p>
                <p>2. 모든 사람은 어떠한 차별도 받지 않고 동일한 노동에 대해서 동일한 보수를 받을 권리가 있다.</p>
                <p>3. 모든 노동자는 자신과 그 가족이 인간적으로 존엄을 지키고 살아갈 수 있도록 정당하고 유리한 보수를 받을 권리가 있다. 또한 이러한 보수가 부족할 때에는 필요하다면 여타 사회보호 수단을 통한 부조를 제공받을 권리가 있다.</p>
                <p>4. 모든 사람은 자신의 이익을 지키기 위해 노동조합을 결성하고 그것에 가입할 권리가 있다.</p>
              </details>
              <details>
                <summary><b>제24조</b> 휴식과 여가</summary>
                <p>모든 사람은 휴식을 취하고 여가를 누릴 권리가 있다. 이러한 권리에는 노동시간을 적절한 수준으로 단축할 수 있는 권리 그리고 정기적인 유급 휴가를 받을 권리가 포함된다.</p>
              </details>
              <details>
                <summary><b>제25조</b> 적정 생활수준</summary>
                <p>1. 모든 사람은 자신과 가족의 건강과 안녕에 적합한 생활수준을 누릴 권리가 있다. 이러한 권리에는 음식, 입을 옷, 주거, 의료, 그리고 생활에 필요한 사회서비스 등을 누릴 권리가 포함된다. 또한 실업상태에 놓였거나, 질병에 걸렸거나, 장애가 있거나, 배우자와 사별했거나, 나이가 많이 들었거나, 그 밖에 자신의 힘으로 어찌할 수 없는 형편이 되어 생계가 곤란해진 모든 사람은 사회나 국가로부터 보호를 받을 권리가 있다.</p>
                <p>2. 자식이 딸린 어머니 그리고 어린이·청소년은 사회로부터 특별한 보살핌과 도움을 받을 자격이 있다. 모든 어린이·청소년은 그 부모가 결혼한 상태에서 태어났건 아니건 간에 똑같은 보호를 받는다.</p>
              </details>
              <details>
                <summary><b>제26조</b> 교육권</summary>
                <p>1. 모든 사람은 교육 받을 권리가 있다. 적어도 초등교육과 기본교육 단계에서는 무상교육을 실시해야 한다. 초등교육은 의무적으로 실시해야 한다. 보통 사람들이 큰 어려움 없이 기술교육과 직업교육을 받을 수 있어야 하며, 고등교육은 오직 학업능력으로만 판단하여 모든 사람에게 똑 같이 개방되어야 한다.</p>
                <p>2. 교육은 인격을 온전하게 발달시키고, 인권과 기본적 자유를 더욱 존중할 수 있도록 그 방향을 맞춰야 한다. 교육은 모든 국가, 모든 인종집단 또는 모든 종교집단이 서로 이해하고 서로 관용하며 친선을 도모할 수 있게 해야 하고, 평화를 유지하기 위한 유엔의 활동을 촉진해야 한다.</p>
                <p>3. 부모는 자녀가 어떤 교육을 받을지를 우선적으로 선택할 권리가 있다.</p>
              </details>
              <details>
                <summary><b>제27조</b> 문화생활과 저작 이익</summary>
                <p>1. 모든 사람은 자기가 속한 공동체의 문화생활에 자유롭게 참여할 권리, 예술을 즐길 권리, 학문적 진보와 그 혜택을 함께 누릴 권리가 있다.</p>
                <p>2. 모든 사람은 자신이 만들어낸 모든 학문, 문예, 예술의 창작물에서 생기는 정신적·물질적 이익을 보호받을 권리가 있다.</p>
              </details>
              <details>
                <summary><b>제28조</b> 권리가 실현될 사회·국제 질서</summary>
                <p>모든 사람은 이 선언에 나와 있는 권리와 자유가 온전히 실현될 수 있는 사회체제 및 국제체제에서 살아갈 자격이 있다.</p>
              </details>
              <details>
                <summary><b>제29조</b> 공동체에 대한 의무와 권리 제한</summary>
                <p>1. 모든 사람은 자신이 속한 공동체에 대하여 의무를 진다. 어떤 사람이든 그러한 공동체를 통해서만 자신의 인격을 자유롭고 온전하게 발전시킬 수 있기 때문이다.</p>
                <p>2. 모든 사람이 자신의 권리와 자유를 온전하게 행사할 수 있지만, 다음과 같은 경우에는 예외적으로 그러한 권리와 자유가 제한될 수 있다. 즉, 타인에게도 나와 똑같은 권리와 자유가 있다는 사실을 인정하고 존중해 주기 위해 제정된 법률에 의해서, 그리고 민주사회의 도덕률과 공중질서, 사회전체의 복리를 위해 정당하게 요구되는 사안을 충족시키기 위해 제정된 법률에 의해서는 제한될 수 있다.</p>
                <p>3. 그 어떤 경우에도 이러한 권리와 자유를 유엔의 목적과 원칙에 어긋나게 행사해서는 안 된다.</p>
              </details>
              <details>
                <summary><b>제30조</b> 권리남용 금지</summary>
                <p>이 선언에 나와 있는 어떤 내용도 다음과 같이 해석해서는 안 된다. 즉, 어떤 국가, 집단 또는 개인이 이 선언에 나와 있는 그 어떤 권리와 자유라도 파괴하기 위한 활동에 가담할 권리가 있다고 암시하거나, 그러한 행동을 할 권리가 있다는 식으로 해석해서는 절대로 안 된다.</p>
              </details>
            `
          }
        ]
      },
      {
        num: '1강', name: '인간과 권리',
        cards: [
          {
            icon: '🌍', title: '사회복지와 인권 · 인권의 정의',
            html: `
              <div class="hbox hbox-blue">
                <b>사회복지</b> = 사람이 <b>행복(Welfare)</b>하게 살 수 있게 하는 학문<br>
                <span style="font-size:.88em">실천 현장의 방향성 = <b>People First</b> (사람 중심)</span>
              </div>
              <ul class="pts" style="margin-top:8px">
                <li>사회복지 ↔ 인권 : 인간의 <b>존엄과 행복</b>이라는 공통 목적 공유</li>
              </ul>
              <div class="sub">인권(Human Rights)의 정의 <span class="kichul">⭐ 기출</span></div>
              <div class="hbox hbox-blue">
                인간이라는 <b>단 한 가지 이유만으로</b> 누구나 차별 없이 누려야 할 필수적인 권리
              </div>
              <ul class="pts" style="margin-top:8px">
                <li>인간이기에 <b>당연히</b> 갖게 되는 권리 — 어떤 <b>자격이나 능력도 요구하지 않음</b></li>
                <li>국가도 어떤 권력도 <b>빼앗을 수 없음</b></li>
                <li>인권 = <b>자연권(Natural Rights)</b> = <b>천부인권</b></li>
              </ul>
            `
          },
          {
            icon: '📖', title: '용어의 역사',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>인물</th><th>저서·배경</th><th>기여</th></tr>
                <tr>
                  <td><b>토머스 페인</b></td>
                  <td>「Rights of Man」<br><span style="font-size:.82em;color:#6b7280">프랑스 혁명 「인간과 시민의 권리 선언」 보고 저술</span></td>
                  <td><b>'Rights of Man'</b> 용어 최초 사용</td>
                </tr>
                <tr>
                  <td><b>데이비드 소로</b></td>
                  <td>「시민 불복종」</td>
                  <td><b>'Human Rights'</b>로 대체 → <b>성별 중립적</b> 용어 정착</td>
                </tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                ⚠️ <b>혼동 주의</b><br>
                토머스 페인 → 최초 사용 / 데이비드 소로 → Human 중립어 <b>정착</b><br>
                'Human rights' 성별 중립어 정착시킨 인물 = <b>데이비드 소로</b>
              </div>
            `
          },
          {
            icon: '⚖️', title: '권리(Right)의 의미',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                <b>권리</b> = <b>옳고 정의로운 것</b> + <b>마땅히 요구할 수 있는 자격</b>
              </div>
              <div class="sub">시대별 권리 개념</div>
              <table class="comp-table">
                <tr><th>시대</th><th>인물</th><th>개념</th></tr>
                <tr>
                  <td>고대</td>
                  <td><b>아리스토텔레스</b></td>
                  <td><b>디카이온(Dikaion)</b> : 옳은 질서, 악이 단죄되는 상태<br>옳은 것 = <b>공동의 이익</b>에 도움이 되는 것</td>
                </tr>
                <tr>
                  <td>중세 이후</td>
                  <td><b>토머스 홉스 · 존 로크</b></td>
                  <td>인간이 마땅히 <b>행사하고 요구</b>할 수 있다고 인정되는 특별한 자격</td>
                </tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⚠️ <b>오답 선지 주의</b><br>
                "권리는 <b>특정 이익</b>을 말한다" → 권리의 의미가 <b>아닌 것</b><br>
                "권리는 <b>개인의 이권</b>을 말한다" → 권리의 의미가 <b>아닌 것</b>
              </div>
            `
          },
          {
            icon: '🌿', title: '자연법 사상과 인권',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                <b>인권 = 자연권 = 천부인권</b><br>
                자연이 규정하고 보편적으로 적용 → "옳다"는 의미에서 출발<br>
                국가나 권력에 의해 <b>불가침</b>되는 권리
              </div>
              <div class="sub">근대 이전 주요 학자</div>
              <table class="comp-table">
                <tr><th>학자·학파</th><th>저서</th><th>핵심 주장</th></tr>
                <tr>
                  <td><b>소포클레스</b> <span class="kichul">⭐</span></td>
                  <td>비극 「안티고네」</td>
                  <td><b>자연법 &gt; 실정법</b> — "정의롭지 않은 실정법은 지키지 않겠다"</td>
                </tr>
                <tr>
                  <td><b>아리스토텔레스</b></td>
                  <td>자연법 철학</td>
                  <td>자연적 정의 &gt; 법적 정의 / 양자가 항상 일치하지 않는다</td>
                </tr>
                <tr>
                  <td><b>크리시포스</b> (스토아)</td>
                  <td>「법률에 관하여」</td>
                  <td>모든 인간의 평등 주장 / "법은 모든 행동을 판가름하는 척도"</td>
                </tr>
                <tr>
                  <td><b>키케로</b></td>
                  <td>「만민법」 제정</td>
                  <td>자연법의 실정법 적용 / 외국인도 로마 시민 권리 주장</td>
                </tr>
              </table>
              <div class="sub">발전 흐름</div>
              <div class="flow">
                <span class="flow-item">소포클레스<br><span style="font-size:.78em">자연법&gt;실정법</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">아리스토텔레스<br><span style="font-size:.78em">철학적 발전</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">스토아 학파<br><span style="font-size:.78em">평등 주장</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">키케로<br><span style="font-size:.78em">실정법 적용</span></span>
              </div>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⚠️ 「안티고네」 오답 선지<br>
                "실정법은 자연법에 우선한다" → ✕<br>
                "자연법과 실정법은 항상 일치한다" → ✕<br>
                <b>"자연법은 실정법에 우선한다"</b> → ✅ 정답
              </div>
            `
          },
          {
            icon: '🔺', title: '인권의 3대 특성',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px;font-size:.88em">
                <b>1993년 비엔나 세계인권회의</b> 선언<br>
                "인권은 <b>보편적</b>이며, <b>불가분</b>하며, <b>상호의존적</b>이며, <b>상호연관적</b>이다"
              </div>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>특성</th><th>핵심 내용</th><th>키워드</th></tr>
                <tr>
                  <td><b>보편성</b> <span class="kichul">⭐</span></td>
                  <td>국적·신분에 상관없이 <b>모든 인간</b>이 누릴 수 있는 권리 / 태어날 때부터 동등한 존엄 보장</td>
                  <td>모든 인간, 신분 무관</td>
                </tr>
                <tr>
                  <td><b>상호불가분성</b></td>
                  <td>자유권·사회권·개인·집단 권리로 인위적으로 <b>나눌 수 없음</b></td>
                  <td>분리 불가, 전체로서의 인권</td>
                </tr>
                <tr>
                  <td><b>상호의존·연관성</b> <span class="kichul">⭐</span></td>
                  <td>하나의 권리 실현이 다른 권리 실현에 <b>영향</b>을 미침 → 자유권 + 사회권 동시 보장 필요</td>
                  <td>연쇄적 영향, 동시 보장</td>
                </tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                ⚠️ <b>혼동 주의</b><br>
                <b>보편성</b> = 국적·신분 상관없이 모든 인간<br>
                <b>상호의존성</b> = "하나의 권리 실현이 전체적 또는 부분적으로 다른 권리의 실현에 영향을 받음"<br>
                → 이 문장이 나오면 <b>상호의존성</b> 선택!
              </div>
            `
          },
          {
            icon: '📜', title: '인권이 명시된 핵심 문서',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">① 세계인권선언 전문</div>
              <div class="hbox hbox-blue">
                "모든 인류 구성원의 <b>천부의 존엄</b>과 동등하고 <b>양도할 수 없는 권리</b>를 인정하는 것이 세계의 자유, 정의, 평화의 기초…"<br>
                <span style="font-size:.85em">→ 인권의 <b>보편성</b> 의미 내포</span>
              </div>
              <div class="sub">② 세계인권선언 제1조</div>
              <div class="hbox hbox-blue">
                "모든 사람은 태어날 때부터 자유롭고, <b>존엄성과 권리에 있어서 평등</b>하다. 사람은 이성과 양심을 부여받았으며 서로에게 <b>형제자매의 정신</b>으로 대하여야 한다."
              </div>
              <div class="sub">③ 대한민국 헌법 제10조</div>
              <div class="hbox hbox-blue">
                "모든 국민은 <b>인간으로서의 존엄과 가치</b>를 가지며 <b>행복을 추구할 권리</b>를 가진다. 국가는 개인이 가지는 <b>불가침의 인권</b>을 확인하고 이를 보장할 의무를 진다."
              </div>
            `
          },
          {
            icon: '✅', title: '1강 핵심 요약',
            html: `
              <ul class="star-list">
                <li>인권 = 자연권 = 천부인권 → 어떤 자격도 불필요, 국가도 빼앗을 수 없음</li>
                <li><b>토머스 페인</b> : 'Rights of Man' 최초 사용 / <b>데이비드 소로</b> : 'Human Rights' 성별 중립어 정착</li>
                <li>권리(Right) = 옳음 + 마땅히 요구할 자격 → "특정 이익" · "개인의 이권"은 오답 선지</li>
                <li><b>소포클레스 「안티고네」</b> : 자연법이 실정법에 <b>우선</b>한다는 최초 문학적 표현</li>
                <li>인권의 3대 특성 : 보편성 / 상호불가분성 / 상호의존·연관성 (1993 비엔나 세계인권회의)</li>
                <li>"하나의 권리가 다른 권리 실현에 영향" → <b>상호의존성</b> (보편성과 혼동 금지)</li>
                <li>인권 명시 문서 3가지 : 세계인권선언 전문 / 세계인권선언 제1조 / 대한민국 헌법 제10조</li>
                <li>'Human Rights' 중립어 정착 인물 → <b>데이비드 소로</b> (토머스 페인 아님 주의)</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '2강', name: '인권의 역사적 조건',
        cards: [
          {
            icon: '🏛️', title: '중세 봉건사회와 카노사의 굴욕',
            html: `
              <div class="hbox hbox-blue">
                중세 = <b>신 중심의 사회</b> (5~15세기) / 봉건제 → 십자군 전쟁으로 몰락
              </div>
              <div class="sub">중세 계급 구조</div>
              <div class="flow">
                <span class="flow-item">성직자</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">군주</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">귀족·기사</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">농노</span>
              </div>
              <div class="sub">중세 유럽의 붕괴 요인</div>
              <table class="comp-table">
                <tr><th>영역</th><th>내용</th></tr>
                <tr><td>봉건 사회 붕괴</td><td>도시 발달, 농업 발달, 흑사병</td></tr>
                <tr><td>로마 가톨릭 약화</td><td>십자군 전쟁 실패, 아비뇽 유수, 교회의 대분열</td></tr>
              </table>
              <div class="sub">카노사의 굴욕 <span class="kichul">⭐ 기출</span></div>
              <div class="hbox hbox-blue">
                <b>1077년 1월 28일</b> — 신성로마제국 <b>하인리히 4세</b>가 자신을 파문한 교황 <b>그레고리오 7세</b>에게 용서를 구한 사건<br>
                → 세속 권력이 교회 권력에 <b>굴복</b>한 상징적 사건 (교황권 &gt; 황제권)
              </div>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⚠️ 오답 선지 주의<br>
                카노사의 <b>유수</b> → ✕ (존재하지 않는 사건)<br>
                카이사르의 굴욕 → ✕ / 바빌론 유수 → ✕<br>
                <b>카노사의 굴욕</b> → ✅ 교황권 &gt; 왕권 상징
              </div>
            `
          },
          {
            icon: '⚔️', title: '십자군 전쟁의 4대 영향',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">십자군 전쟁의 계기 (1096~1291)</div>
              <ul class="pts">
                <li>이슬람에 의해 예루살렘 점령 → <b>성지순례 방해</b></li>
                <li>콘스탄티노플 점령 위협 → 동로마 황제가 교황에 구조 요청</li>
                <li>기사·농노·상인 등 여러 계층이 참여한 십자군 결성</li>
              </ul>
              <div class="sub">각 계층의 참여 이유</div>
              <table class="comp-table">
                <tr><th>계층</th><th>참여 이유</th></tr>
                <tr><td><b>교황</b></td><td>교황권 확대 (동·서 교회 통합)</td></tr>
                <tr><td><b>왕·영주</b></td><td>영지 확대</td></tr>
                <tr><td><b>상인</b></td><td>지중해 무역권 장악</td></tr>
                <tr><td><b>농노</b></td><td>신분 해방</td></tr>
              </table>
              <div class="sub">4대 영향</div>
              <div class="badge-row">
                <span class="badge badge-blue">정치적</span>
                <span class="badge badge-purple">종교적</span>
                <span class="badge badge-green">문화적</span>
                <span class="badge badge-yellow">경제적</span>
              </div>
              <ul class="pts" style="margin-top:8px">
                <li><b>정치</b> : 교황권 약화, <b>왕권 신장</b>, 중앙집권화 → 근대 국가 탄생<br>
                  <b>아비뇽 유수</b> = 교황권 쇠퇴의 대표 사건 (프랑스 국왕이 교황청을 70년간 아비뇽에 둠)</li>
                <li><b>종교</b> : 교황권 쇠퇴, 기독교적 통합성 약화</li>
                <li><b>문화</b> : 신 중심 → 인간 중심 / 이슬람·비잔틴 문화 유입 → <b>르네상스(문예부흥)</b></li>
                <li><b>경제</b> : 지중해 무역·동방 무역 발달 → <b>상업혁명</b></li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⚠️ 정치적 영향이 <b>아닌</b> 것<br>
                "교황권이 <b>강화</b>되었다" → ✕ / "<b>지방분권화</b>가 발전했다" → ✕<br>
                "영주와 기사 세력이 <b>득세</b>했다" → ✕<br>
                <b>"왕권이 신장하였다"</b> → ✅ 정답
              </div>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                ⭐ 기출 — 십자군 전쟁 이후 그리스·로마 학문·예술 수용해 신 중심 세계관 붕괴 = <b>르네상스 문화</b><br>
                (바로크 / 낭만주의 / 비잔틴 → 오답)
              </div>
            `
          },
          {
            icon: '🏙️', title: '도시 발달과 중세 가치관의 붕괴',
            html: `
              <table class="comp-table">
                <tr><th>변화</th><th>내용</th></tr>
                <tr><td>항로·화폐 발달</td><td>무역·상업 발달 → 도시 인구 증가, 시민 계급 성장</td></tr>
                <tr><td>영주 지대 변화</td><td><b>현물 → 화폐</b></td></tr>
                <tr><td>봉건제 해체</td><td>자유 농민 탄생</td></tr>
                <tr><td>농민반란</td><td>흑사병(14세기 중엽) → 유럽 인구 <b>1/3 감소</b> → 계급 갈등<br>· 1358년 <b>자크리의 반란</b> / 1381년 <b>와트 타일러의 반란</b></td></tr>
              </table>
              <div class="sub">부르주아지 등장 <span class="kichul">⭐ 기출</span></div>
              <div class="hbox hbox-blue">
                프랑스어 <b>부르(bourg, 마을)</b>에서 파생<br>
                성곽 안에서 <b>상행위를 하는 사람들</b> → 도시 상공업 계층, 시민 계급 핵심
              </div>
              <div class="sub">근대 이행 흐름</div>
              <div class="flow">
                <span class="flow-item">도시 발달<br>부르주아지</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">르네상스<br>인간 중심</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">종교개혁<br>개인 자유·평등</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">근대 사회</span>
              </div>
              <ul class="pts" style="margin-top:8px">
                <li><b>마틴 루터</b> : "모든 개인이 성서를 통해 직접 신과 접촉할 수 있다" → <b>프로테스탄트</b> 탄생</li>
              </ul>
              <div class="sub">길드의 변질</div>
              <ul class="pts">
                <li><b>길드</b> : 도제·직인·장인 체계로 이루어진 봉건 수공업자의 조합</li>
                <li>상업 자본가들이 길드 외부 수공업 조직 지원 → 외부 수공업 급속 발전</li>
                <li>장인들이 서로 경쟁하면서 시장에 종속 → 길드의 봉건적·신분적 성격 상실</li>
              </ul>
            `
          },
          {
            icon: '📜', title: '사회계약설 3인 비교',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px;font-size:.8em">
                <tr><th>구분</th><th>홉스</th><th>로크</th><th>루소</th></tr>
                <tr><td><b>자연 상태</b></td><td>만인에 대한 만인의 <b>투쟁</b></td><td>자연법 지배의 <b>평화</b></td><td><b>자유롭고 평등</b></td></tr>
                <tr><td><b>인간 본성</b></td><td>이기적</td><td>백지(백지설)</td><td>선함</td></tr>
                <tr><td><b>정치 형태</b></td><td>군주제·군주 주권론</td><td>간접 민주주의</td><td>직접 민주주의</td></tr>
                <tr><td><b>계약 내용</b></td><td>자연권 <b>전면 양도</b></td><td>자연권 <b>일부 신탁</b></td><td>일반의지 실현</td></tr>
                <tr><td><b>피통치자</b></td><td>절대 복종</td><td><b>저항권</b></td><td><b>혁명 가능</b></td></tr>
              </table>
              <div class="sub">루소의 핵심 개념</div>
              <ul class="pts">
                <li><b>일반의지</b> : 시민이 자유롭게 계약해 국가를 만들고, 공동의 숙고로 결정된 의지에 따라 개인의 생존·자유·평등을 실현</li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⚠️ 사회계약설 철학자가 <b>아닌</b> 것 → <b>아우구스티누스</b> (4세기 신학자)
              </div>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                근대적 인간관의 토대 = <b>"인간은 누구나 자유롭고 평등하며 자율적"</b>
              </div>
            `
          },
          {
            icon: '✅', title: '2강 핵심 요약',
            html: `
              <ul class="star-list">
                <li><b>카노사의 굴욕</b> : 하인리히 4세 ↔ 그레고리오 7세, 교황권 &gt; 왕권 상징 (1077)</li>
                <li>십자군 전쟁 정치적 영향 = <b>교황권 약화, 왕권 신장, 중앙집권화</b> (강화·득세·지방분권 → 오답)</li>
                <li><b>카노사의 굴욕</b> = 교황권 <em>우위</em> / <b>아비뇽 유수</b> = 교황권 <em>쇠퇴</em> → 방향이 반대!</li>
                <li>십자군 문화적 영향 → <b>르네상스</b> : 그리스·로마 학문·예술 수용, 신 중심 세계관 붕괴</li>
                <li>흑사병 → 유럽 인구 <b>1/3 감소</b> → 농민반란 (봉건제 약화 증거)</li>
                <li><b>부르주아지</b> = 부르(bourg, 마을) + 성곽 안 상인 → 도시 상공업 계층</li>
                <li>자연 상태를 <b>만인에 대한 만인의 투쟁</b>으로 본 사람 → <b>홉스</b></li>
                <li>사회계약설 해당 아닌 철학자 → <b>아우구스티누스</b> (신학자)</li>
                <li>홉스(투쟁·군주제·전면양도) / 로크(평화·간접민주·신탁·저항권) / 루소(평등·직접민주·일반의지·혁명)</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '3강', name: '인권사상 1 — 시민혁명과 인권',
        cards: [
          {
            icon: '💡', title: '계몽주의',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                인간의 행복, 이성과 감각의 증거를 통한 지식 추구, 자연법·자유·진보·관용·박애·헌법, 정부와 국가·교회의 분리를 촉구했던 사조<br>
                중세(신 중심) → 근대 계몽주의(<b>인간 중심</b>)
              </div>
              <div class="sub">탄생 배경 — 5가지 변화 요인</div>
              <div class="badge-row">
                <span class="badge badge-blue">과학의 발전</span>
                <span class="badge badge-green">중상주의 출현</span>
                <span class="badge badge-yellow">국민국가 공고화</span>
                <span class="badge badge-purple">유럽 대항해 시대</span>
                <span class="badge badge-gray"><b>중산층의 등장</b></span>
              </div>
              <div class="sub">계몽주의 → 4대 역사적 사건</div>
              <div class="flow">
                <span class="flow-item">종교개혁</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">영국혁명</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">아메리카 혁명</span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">프랑스 대혁명</span>
              </div>
              <div class="sub">이성 중심 계몽주의의 탄생 요인</div>
              <ul class="pts">
                <li><b>과학 혁명(16~17세기)</b> : 갈릴레오·데카르트·뉴턴 — 자연과학 비약적 발전, 보편적·세속적 법칙 확립</li>
                <li><b>종교 개혁</b> : 마틴 루터·프로테스탄트 — 성경 번역(라틴어→독일어), <b>인쇄술 발전</b>이 종교개혁에 영향</li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⚠️ 계몽주의와 관련 <b>없는</b> 것 = <b>"신 중심의 사회 출현"</b> → ✕<br>
                근대 인권 기여 혁명 <b>아닌</b> 것 = <b>산업혁명</b> → ✕<br>
                ⭐ 기출 — 18세기 유럽의 철학적 운동, 인간의 이성과 합리적 사고를 강조한 것 = <b>계몽주의</b><br>
                (르네상스 / 바로크 / 봉건주의 → 오답)
              </div>
            `
          },
          {
            icon: '🕊️', title: '종교의 자유와 의사 표현의 자유',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">30년 전쟁과 베스트팔렌 조약</div>
              <div class="hbox hbox-blue">
                <b>30년 전쟁(1618~1648)</b> : 신교 vs 구교<br>
                <b>베스트팔렌 조약(1648)</b> → <b>개인의 신앙 자유</b> 최초 인정<br>
                <span style="font-size:.85em">종교에 따른 이주 특권 허용</span>
              </div>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⚠️ 종교에 따른 이주 특권 허용한 조약 = <b>베스트팔렌 조약</b><br>
                (평화조약 / 루커조약 / 버지니아조약 → 오답)
              </div>
              <div class="sub">의사 표현의 자유</div>
              <table class="comp-table">
                <tr><th>인물</th><th>저서</th><th>의의</th></tr>
                <tr><td><b>밀턴</b></td><td>「아레오파지티카」</td><td><b>언론·출판의 자유</b> 선언</td></tr>
                <tr><td><b>로크</b></td><td>「관용에 대한 편지」</td><td>국가가 아닌 <b>개인이 종교를 선택할 권리</b></td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                ⭐ 기출 — 「아레오파지티카」에서 언론·출판 자유를 선언한 사람 = <b>존 밀턴</b><br>
                (존 마이어 / 존 로크 / 존 러셀 → 오답)
              </div>
              <ul class="pts" style="margin-top:8px">
                <li><b>1689년 관용법 제정</b> : 비국교도에게 자기 종교를 예배할 자유 허용</li>
              </ul>
            `
          },
          {
            icon: '📋', title: '세계를 뒤흔든 인권 문서들',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px;font-size:.88em">
                스시하라 야스오 「인권의 역사」 : "어떤 권리를 보장하기 위해서는 <b>문서로 명시</b>해야 한다"
              </div>
              <div class="sub">영국의 인권 문서 (명예혁명)</div>
              <table class="comp-table">
                <tr><th>연도</th><th>문서</th><th>내용</th></tr>
                <tr><td><b>1215</b></td><td><b>대헌장 (마그나 카르타)</b></td><td>민주주의의 초석, <b>신체의 자유</b> 명시, 미국 독립혁명에 영향</td></tr>
                <tr><td><b>1628</b></td><td>권리청원</td><td>찰스 1세 권력남용 방지, 개인 보호</td></tr>
                <tr><td><b>1689</b></td><td>권리장전</td><td>윌리엄 3세 권리선언 승인</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                ⭐ 기출 — 1215년 국왕 권한 제한·인권 최초 명시 영국 문서 = <b>마그나 카르타</b>
              </div>
              <div class="sub">아메리카 혁명 흐름</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">보스턴 차 사건<br><span style="font-size:.78em">1773</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">미국 독립선언문<br><span style="font-size:.78em">1776</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">파리조약<br><span style="font-size:.78em">1783</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item" style="background:#dbeafe;color:#1d4ed8">미국 권리장전<br><span style="font-size:.78em">1787 세계 최초 성문헌법</span></span>
              </div>
            `
          },
          {
            icon: '🇫🇷', title: '프랑스 인간과 시민의 권리선언',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">프랑스 헌법에 담긴 사상 — 4인의 기여</div>
              <table class="comp-table">
                <tr><th>사상가</th><th>기여 내용</th></tr>
                <tr><td><b>로크</b></td><td>인간의 태생적 자유와 평등이라는 시민권적 대전제 제공</td></tr>
                <tr><td><b>몽테스키외</b></td><td><b>삼권분리</b> 사상 — 시민권 보호 위한 권력 분산·상호 견제</td></tr>
                <tr><td><b>볼테르</b></td><td>자의적 공권력 사용 제한, 사유재산권 보호</td></tr>
                <tr><td><b>루소</b></td><td>일반의지 참조 — 공권력이 시민을 적극 보호할 때 시민권 보장</td></tr>
              </table>
              <div class="sub">인간의 권리 vs 시민의 권리</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>인간의 권리</b></td><td>본래부터 가지는 자연권 = 자유권·재산권·압제에 대한 저항권</td></tr>
                <tr><td><b>시민의 권리</b></td><td>국가의 의사 결정에 <b>참여할 수 있는</b> 권리</td></tr>
              </table>
              <div class="sub">프랑스 혁명의 성과</div>
              <ul class="pts">
                <li>추상적 인권을 <b>국민적 시민권</b>이라는 형태로 현실화</li>
                <li><b>보편주의 시민권</b> 형성 / 평등한 인간을 찬양하는 <b>개인주의</b> 확산</li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⚠️ 프랑스 혁명의 한계<br>
                선거권 = <b>남성 납세자(재산 소유자)</b>에게만 → 부르주아지만의 인권 선언<br>
                <b>시에예스</b> 「제3신분이란 무엇인가」: 남성 납세자·재산 소유자만 '능동적' 유자격 유권자<br>
                <b>로베스피에르</b> : 재산·선거권에 대한 비판<br>
                사유재산 보호 조항 = <b>제17조</b>
              </div>
            `
          },
          {
            icon: '✅', title: '3강 핵심 요약',
            html: `
              <ul class="star-list">
                <li>계몽주의 탄생 요인 5가지 : 과학 / 중상주의 / 국민국가 / 대항해 / <b>중산층 등장</b></li>
                <li>계몽주의와 관련 <b>없는</b> 것 = <b>"신 중심의 사회 출현"</b></li>
                <li>근대 인권 3대 시민혁명 : 영국 명예혁명 / 미국 독립혁명 / 프랑스 대혁명 (<b>산업혁명 ✕</b>)</li>
                <li><b>베스트팔렌 조약(1648)</b> = 30년 전쟁 종식 + 개인 신앙 자유 최초 인정</li>
                <li><b>존 밀턴</b> 「아레오파지티카」 = 언론·출판 자유 선언</li>
                <li><b>마그나 카르타(1215)</b> = 민주주의 초석, 신체의 자유 명시</li>
                <li>프랑스 헌법 사상가 : 로크(자유·평등) / 몽테스키외(<b>삼권분리</b>) / 볼테르(공권력 제한) / 루소(일반의지)</li>
                <li>인간의 권리(자연권) ≠ 시민의 권리(국가 참여권) — 구분 필수</li>
                <li>프랑스 혁명의 한계 = 선거권이 <b>남성 납세자</b>에게만 / 사유재산 보호 = <b>제17조</b></li>
              </ul>
            `
          }
        ]
      },
      {
        num: '4강', name: '인권사상 2 — 산업혁명과 인권',
        cards: [
          {
            icon: '⚖️', title: '분배냐 소유냐',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">로베스피에르 — 소유는 사회적 제도</div>
              <div class="hbox hbox-blue">
                "소유는 자연권이 아닌 <b>사회적 제도</b>이다" → <b>누진제</b> 주장<br>
                <span style="font-size:.85em">소유의 한계는 인민의 의사를 표명한 <b>법률</b>에 의해 정해야 함</span>
              </div>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — 소유가 자연권이 아닌 사회적 제도라 주장한 사람 = <b>로베스피에르</b><br>
                (칸트 / 데카르트 / 벤담 → 오답)
              </div>
              <div class="sub">그라쿠스 바뵈프 — 불평등한 분배는 예속의 원천</div>
              <div class="hbox hbox-blue">
                "불평등한 분배는 <b>예속과 불행의 원천</b>이다"<br>
                사유재산제 부정 / 최후변론 : "땅은 그 누구의 것도 아니며 그 열매는 모든 사람의 것이다"
              </div>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — "불평등한 분배는 예속과 불행의 원천" → <b>그라쿠스 바뵈프</b><br>
                (프리드리히 하이예크 / JS 밀 / 밀턴 프리드먼 → 오답)
              </div>
            `
          },
          {
            icon: '🏭', title: '산업혁명 시대',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                <b>산업혁명(1760~1840)</b> : 기계·과학기술 변화로 일어난 산업·사회·경제의 변화<br>
                핵심 = <b>분업과 생산</b>
              </div>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>변화</b></td><td>생산 발전, 혁신·발명 성장, 노동자 임금 상승, 교통망 개선</td></tr>
                <tr><td><b>문제점</b></td><td>비참한 노동조건·아동 노동, 비위생 환경·오염, 식량 부족</td></tr>
              </table>
              <div class="sub">애덤 스미스 「국부론」(1776) <span class="kichul">⭐</span></div>
              <div class="hbox hbox-blue">
                "경쟁과 이기심으로 자신의 이익을 추구할 때 공동체 전체가 혜택을 얻는다"<br>
                → <b>이기적인 착한 사람</b>의 탄생
              </div>
              <div class="sub">자본주의 전후 생산 양식 비교 (마르크스)</div>
              <table class="comp-table">
                <tr><th>구분</th><th>화폐의 의미</th><th>흐름</th></tr>
                <tr><td>자본주의 이전</td><td>교환의 수단</td><td>상품 → 화폐 → 다른 상품</td></tr>
                <tr><td><b>자본주의</b></td><td>이윤 발생의 수단</td><td>자본 → 상품 → 이윤 → 자본</td></tr>
              </table>
              <ul class="pts" style="margin-top:8px">
                <li><b>러다이트 운동(1779, 맨체스터)</b> : 노동자들이 일자리 빼앗긴 것이 기계 때문이라 생각하고 기계를 파괴</li>
              </ul>
            `
          },
          {
            icon: '🗳️', title: '보통 선거권과 올랭프 구즈',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">올랭프 구즈 — 여성 권리 선언</div>
              <div class="hbox hbox-blue">
                <b>1791년</b> 「여성과 여성 시민의 권리 선언」 발표<br>
                "여성은 단두대에 세워질 권리만이 아니라 <b>연단에 설 권리</b>가 있다"<br>
                → 1793년 단두대에서 처형
              </div>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — "연단에 설 권리" 주장 인물 = <b>올랭프 구즈</b><br>
                (헬렌 켈러 / 울스턴크래프트 → 혼동 주의)
              </div>
              <div class="sub">차티스트 운동 <span class="kichul">⭐</span></div>
              <div class="hbox hbox-blue">
                <b>영국 최초의 노동자 운동</b><br>
                윌리엄 로벳과 런던 노동자연합회, <b>차티스트 헌장 발표(1838)</b><br>
                <b>남성의 보통선거</b>를 바탕으로 한 의회 민주주의 실시 요구
              </div>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — 보통선거권 요구, 영국 최초 노동자 운동 = <b>차티스트 운동</b><br>
                (시민혁명 / 명예혁명 / 독립운동 → 오답)
              </div>
            `
          },
          {
            icon: '📜', title: '노동 기본권과 구빈법',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">빈곤에 대한 대응 — 구빈법</div>
              <table class="comp-table">
                <tr><th>구분</th><th>연도</th><th>내용</th></tr>
                <tr>
                  <td><b>구빈법 (엘리자베스 빈곤법)</b></td>
                  <td><b>1601</b></td>
                  <td>"빈곤은 죄악이다"<br>노동 능력 없음 → 구빈원 / 노동 능력 있음 → 작업장</td>
                </tr>
                <tr>
                  <td><b>신구빈법</b></td>
                  <td><b>1834</b></td>
                  <td>구빈법보다 <b>강한 처벌</b> — <b>열등 처우의 원칙</b> 적용</td>
                </tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⭐ 기출 — 「신구빈법」을 비판한 문학 작품 = <b>「올리버 트위스트」</b> (찰스 디킨스)<br>
                (죄와 벌 / 오만과 편견 / 헨젤과 그레텔 → 오답)
              </div>
              <div class="sub">아동 노동 문제</div>
              <ul class="pts">
                <li><b>윌리엄 블레이크</b> 시 「굴뚝 청소부」(1789) : 어린 아동 노동 비판</li>
                <li>미성년 아동 노동에 관한 <b>영국 의회 조사 보고서(1830)</b> : 아동 노동 실태 조사</li>
                <li><b>1833년</b> 노동법 제정 — 아동 나이에 따른 노동 금지 시간 규정</li>
                <li><b>1836년 공장 검사관 보고서</b> : 노동법 제정에도 아동 착취 여전함 확인</li>
                <li>1833~1910년 : 지속적 노동법 개정</li>
              </ul>
            `
          },
          {
            icon: '🔴', title: '사회주의와 파리 코뮌',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">마르크스의 인권 이중성 비판 (1844)</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>시민 사회</b></td><td>자본주의 하위 사회 → 자본주의 인권 = <b>부르주아지의 권리</b> (모든 사람의 권리 ✕)</td></tr>
                <tr><td><b>정치 사회</b></td><td>국가 = 공민의 영역 → 정치 사회가 될 때 모든 시민의 평등·권리 보호 가능</td></tr>
              </table>
              <div class="sub" style="margin-top:8px">파리 코뮌(1871)</div>
              <div class="hbox hbox-blue">
                <b>세계 최초의 노동자 계급 중심의 민중 운동</b><br>
                1871년 3월 18일 ~ 5월 28일 (70일간) 프랑스 파리<br>
                "사회권은 시민의 권리로서 근본적으로 보장되어야 할 인권"이라 주장
              </div>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — 세계 최초 노동자계급 중심 민중운동(1871) = <b>파리 코뮌</b><br>
                (자선조직화 운동 / 인보관운동 / 주권운동 → 오답)
              </div>
              <div class="sub">노동 피착취 인민의 권리선언 (1918)</div>
              <ul class="pts">
                <li>토지의 사적 소유 폐지</li>
                <li>생산·운송 수단의 국유화, 모든 은행의 국유화</li>
                <li>보편적 노동의 의무</li>
              </ul>
              <div class="sub">사회권적 인권 vs 사회주의 인권</div>
              <table class="comp-table">
                <tr><th>구분</th><th>사회권적 인권</th><th>사회주의 인권</th></tr>
                <tr><td><b>자본주의</b></td><td>인정</td><td>부정 — 인권 보장 불가</td></tr>
                <tr><td><b>자유</b></td><td>소극적 자유<br>(국가로부터의 자유)</td><td>적극적 자유<br>(국가에로의 자유)</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>소극적 자유</b> = 국가로부터의 자유 (시장에 맡기는 자유)<br>
                <b>적극적 자유</b> = 국가에로의 자유 (국가가 생존권 보장함으로써 누리는 자유)
              </div>
            `
          },
          {
            icon: '✅', title: '4강 핵심 요약',
            html: `
              <ul class="star-list">
                <li><b>로베스피에르</b> : "소유는 자연권이 아닌 사회적 제도" → 누진제 주장</li>
                <li><b>그라쿠스 바뵈프</b> : "불평등한 분배는 예속과 불행의 원천" → 사유재산제 부정</li>
                <li>산업혁명(1760~1840) 핵심 = <b>분업과 생산</b> / 애덤 스미스 「국부론」 = <b>이기적인 착한 사람</b></li>
                <li>자본주의 = 모든 것을 <b>상품화</b>시키는 사회 (노동력도 상품)</li>
                <li><b>러다이트 운동</b> = 기계파괴 운동 (1779, 맨체스터)</li>
                <li><b>올랭프 구즈</b>(1791) : 「여성과 여성 시민의 권리 선언」 — "연단에 설 권리"</li>
                <li><b>차티스트 운동(1838)</b> : 영국 최초 노동자 운동, 보통선거권 요구</li>
                <li><b>구빈법(1601)</b> : 빈곤은 죄악 / <b>신구빈법(1834)</b> : 열등 처우 원칙 (더 강한 처벌)</li>
                <li><b>찰스 디킨스</b> 「올리버 트위스트」 = 신구빈법 비판 문학</li>
                <li><b>파리 코뮌(1871)</b> = 세계 최초 노동자계급 민중운동</li>
                <li>소극적 자유(국가로부터) vs <b>적극적 자유</b>(국가에로 — 생존권 보장)</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '5강', name: '인권사상 3 — 세계대전과 인권',
        cards: [
          {
            icon: '🌍', title: '1차 세계대전과 국제연맹',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">사라예보 사건(1914. 6. 28)</div>
              <div class="hbox hbox-blue">
                오스트리아-헝가리 황태자 <b>프란츠 페르디난트 대공</b>이 세르비아 민족주의 청년 <b>가브릴로 프린치프</b>에게 암살<br>
                → 오스트리아의 최후통첩 → 세르비아 거부 → <b>1차 세계대전 발발</b>
              </div>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>구분</th><th>국가</th></tr>
                <tr><td><b>연합국</b></td><td>영국, 프랑스, 러시아</td></tr>
                <tr><td><b>동맹국</b></td><td>오스트리아·헝가리, 독일, 터키</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:6px;font-size:.88em">
                독일 <b>3B 정책</b> vs 영국 <b>3C 정책</b> — 아프리카 식민지 쟁탈전이 전쟁의 배경
              </div>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — 1차 세계대전 발발 계기 = <b>사라예보 사건</b><br>
                (사하라 사건 / 제네바 분쟁 / 바르샤바 사건 → 오답)
              </div>
              <div class="sub">1차 세계대전 결과</div>
              <ul class="pts">
                <li><b>베르사유 조약</b> : 패전국 독일 징병제 폐지·영토 반납 → 독일 국민 배상금 + 인플레 + 실업 → <b>히틀러 집권 배경</b></li>
                <li><b>국제연맹 창설(1920)</b> : 미국 윌슨 대통령 주장, 역사상 최초의 국제기구<br>
                  국제노동기구(ILO), 상설국제사법재판소(PCIJ) 설치 / <b>그러나 실효적 힘을 갖지 못함</b></li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — 1차 세계대전 결과 국제기구 = <b>국제연맹</b> / 국제조약 = <b>베르사유 조약</b><br>
                (국제연합 → 2차 세계대전 이후 / 혼동 금지!)
              </div>
            `
          },
          {
            icon: '💣', title: '2차 세계대전과 국제연합',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">2차 세계대전의 원인</div>
              <ul class="pts">
                <li>미국발 <b>경제 대공황</b> 발생</li>
                <li>독일 국민의 전쟁 보상금으로 인한 궁핍함</li>
                <li><b>파시즘 정권</b> 등장</li>
              </ul>
              <div class="sub">민간인 피해 비교</div>
              <table class="comp-table">
                <tr><th>구분</th><th>군인 vs 민간인</th></tr>
                <tr><td><b>1차 세계대전</b></td><td>군인 : 민간인 = <b>10 : 1</b></td></tr>
                <tr><td><b>2차 세계대전</b></td><td>전체 사망자 중 <b>민간인 60%</b></td></tr>
              </table>
              <div class="sub">독일 민족 우월주의를 비판한 3대 저서</div>
              <table class="comp-table">
                <tr><th>저자</th><th>저서</th><th>핵심 개념</th></tr>
                <tr><td><b>밀턴 마이어</b></td><td>「그들은 자신들이 자유롭다고 생각했다」</td><td>나치즘 = 대중의 동의와 협력의 산물</td></tr>
                <tr><td><b>프리모 레비</b></td><td>「이것이 인간인가」</td><td><b>고의적 태만함</b></td></tr>
                <tr><td><b>한나 아렌트</b></td><td>「예루살렘의 아이히만」</td><td><b>사유불능과 악의 평범성</b></td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⭐ 기출 — 한나 아렌트, 아이히만 재판을 보고 주장한 것 = <b>사유불능과 악의 평범성</b><br>
                (고의적 태만함 / 코기토 에르고 숨 / 선의 평범성 → 오답)
              </div>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                <b>악의 평범성</b> : 평범한 사람들이 <b>사유(생각)하지 않았을 때</b> 악이 탄생<br>
                → 남의 처지를 생각 못하는 생각의 무능 → 말하기의 무능 → 행동의 무능
              </div>
            `
          },
          {
            icon: '⚖️', title: '국제연맹 vs 국제연합 비교',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>구분</th><th>국제연맹</th><th>국제연합</th></tr>
                <tr><td><b>가입</b></td><td>총회 결정<br>(국가·식민지·속령 가능)</td><td>안보리 권고 후 총회 결정<br>(<b>독립 국가만</b> 가입 가능)</td></tr>
                <tr><td><b>탈퇴</b></td><td>명문 규정 <b>있음</b></td><td>명문 규정 <b>없음</b></td></tr>
                <tr><td><b>표결</b></td><td><b>만장일치</b></td><td><b>다수결</b></td></tr>
                <tr><td><b>이사회 결의</b></td><td><b>권고</b></td><td><b>법적 구속력</b></td></tr>
                <tr><td><b>실효성</b></td><td>실효적 힘 없음</td><td>강력한 구속력</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                ⚠️ <b>혼동 금지</b><br>
                국제연맹 → 1차 세계대전 이후(1920) / 국제연합 → 2차 세계대전 이후(1945)
              </div>
            `
          },
          {
            icon: '🕊️', title: '전쟁과 인권 제도화',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub">임마누엘 칸트 — 영구평화론</div>
              <div class="hbox hbox-blue">
                전쟁의 원인 : <b>잘못된 제도나 오해</b><br>
                해법 : <b>국제 기구, 국제법, 국제 규범</b>
              </div>
              <div class="sub" style="margin-top:8px">루즈벨트의 4가지 필수적 자유</div>
              <div class="badge-row">
                <span class="badge badge-blue">① 표현의 자유</span>
                <span class="badge badge-green">② 종교의 자유</span>
                <span class="badge badge-yellow">③ 결핍으로부터의 자유</span>
                <span class="badge badge-red">④ 공포로부터의 자유</span>
              </div>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — 루즈벨트 4가지 자유에 <b>해당하지 않는</b> 것 = <b>"집회의 자유"</b>
              </div>
              <div class="sub">전쟁 이후 인권의 제도화 흐름</div>
              <ul class="pts">
                <li><b>1942년 베버리지 보고서</b> : 복지국가의 토대</li>
                <li>전쟁 이후 여성 <b>참정권</b> 획득</li>
                <li><b>국제연합 헌장(1945)</b> : 인권의 보편성 공식화</li>
                <li><b>세계 인권 선언(1948. 12. 10)</b> : 인권의 공동 기준선 마련</li>
                <li><b>제노사이드 협약</b> : 1948년 채택, <b>1951년 발효</b></li>
                <li><b>민족 자결주의</b> : 각 민족이 스스로 정치적 운명 결정할 권리</li>
                <li><b>유엔 어린이·청소년 권리선언(1959)</b> : 아동·청소년 권리의 제도화</li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                ⭐ 기출 — 모든 국민·국가가 성취해야 할 인권의 공동 기준선 마련 선언 = <b>세계 인권 선언</b><br>
                (인권과 시민의 권리선언 / 마그나 카르타 / 권리장전 → 오답)
              </div>
              <div class="sub">국제 평화 기구 창설이 가져온 인권 보장 효과</div>
              <div class="badge-row">
                <span class="badge badge-blue">민족자결권</span>
                <span class="badge badge-green">사회권적 인권의 제도화</span>
                <span class="badge badge-yellow">여성 권리의 제도화</span>
                <span class="badge badge-purple">어린이·청소년 권리의 제도화</span>
              </div>
            `
          },
          {
            icon: '✅', title: '5강 핵심 요약',
            html: `
              <ul class="star-list">
                <li><b>사라예보 사건(1914. 6. 28)</b> = 1차 세계대전 발발 계기 (프란츠 페르디난트 대공 암살)</li>
                <li><b>베르사유 조약</b> = 1차 세계대전 결과 / <b>국제연맹(1920)</b> = 1차 세계대전 이후 창설</li>
                <li><b>국제연합</b> = 2차 세계대전 이후 창설 (국제연맹과 혼동 금지!)</li>
                <li>민간인 사망 : 1차(10:1) → 2차(<b>민간인 60%</b>)</li>
                <li><b>한나 아렌트</b> 「예루살렘의 아이히만」 = <b>사유불능과 악의 평범성</b> (고의적 태만함 ✕)</li>
                <li>국제연맹(권고·만장일치·탈퇴규정 있음) vs 국제연합(<b>법적 구속력·다수결·탈퇴규정 없음</b>)</li>
                <li><b>루즈벨트 4가지 자유</b> : 표현·종교·결핍·공포 (<b>집회의 자유 → 오답</b>)</li>
                <li><b>베버리지 보고서(1942)</b> = 복지국가 토대</li>
                <li><b>세계 인권 선언(1948. 12. 10)</b> = 인권의 공동 기준선 마련</li>
                <li><b>제노사이드 협약</b> : 1948년 채택, <b>1951년 발효</b></li>
              </ul>
            `
          }
        ]
      },
      {
        num: '6강', name: '세계인권선언 1 — 인권의 토대',
        cards: [
          {
            icon: '🌐', title: '세계인권선언의 의의와 배경',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                전문 : "모든 인민과 국가가 다 함께 달성해야 할 하나의 <b>공통적인 기준</b>"
              </div>
              <div class="sub">3대 의의</div>
              <ul class="pts">
                <li>인류 <b>최초의 국제적 인권합의문</b></li>
                <li><b>인권의 목록화</b>와 <b>최소한</b>의 인권 기준 제시</li>
                <li>국제 인권발전사 <b>제2혁명의 시발점</b> (제1혁명 = 프랑스 대혁명)</li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⚠️ 의의에 해당하지 <b>않는</b> 것 = <b>"인권의 최대기준 마련"</b> → ✕ (<b>최소한</b>의 기준)
              </div>
              <div class="sub">채택 과정 <span class="kichul">⭐</span></div>
              <table class="comp-table">
                <tr><th>항목</th><th>내용</th></tr>
                <tr><td>참여 국가</td><td><b>58개국</b> 유엔 회원국, 2여 년 작성</td></tr>
                <tr><td>채택일</td><td><b>1948년 12월 10일</b> 파리 유엔 총회</td></tr>
                <tr><td>표결 결과</td><td>찬성 <b>48</b> / 반대 <b>0</b> / 기권 <b>8</b> / 불참 <b>2</b></td></tr>
              </table>
              <div class="sub">용어적 의미</div>
              <table class="comp-table">
                <tr><th>용어</th><th>의미</th></tr>
                <tr><td><b>Universal</b></td><td>세계 = <b>보편적</b></td></tr>
                <tr><td><b>Declaration</b></td><td>선언</td></tr>
                <tr><td><b>Human Rights</b></td><td>인간 권리들의 총합</td></tr>
              </table>
              <div class="sub">초안위원회 5인방</div>
              <table class="comp-table">
                <tr><th>인물</th><th>국적</th><th>역할</th></tr>
                <tr><td><b>엘리너 루즈벨트</b></td><td>미국</td><td>정치적 역량 발휘 (위원장)</td></tr>
                <tr><td><b>피씨 창</b></td><td>중국</td><td>교육학, 미국 유학파</td></tr>
                <tr><td><b>찰스 말리크</b></td><td>레바논</td><td>그리스 정교, 철학</td></tr>
                <tr><td><b>르네 카쌍</b></td><td>프랑스</td><td>법률가, 초안 작성가</td></tr>
                <tr><td><b>존 햄프리</b></td><td>캐나다</td><td>국제변호사, 유엔 인권국장</td></tr>
              </table>
            `
          },
          {
            icon: '📄', title: '세계인권선언 전문 8개 문단',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>문단</th><th>핵심 내용</th></tr>
                <tr><td><b>문단1</b></td><td>보편성·천부인권·양도불가성·자유·정의·평화</td></tr>
                <tr><td><b>문단2</b></td><td>과거청산(제노사이드 방지) / 미래 비전 : <b>루즈벨트의 4가지 자유</b></td></tr>
                <tr><td><b>문단3</b></td><td><b>저항권</b> 인정 (존 로크) — "권한 없는 힘의 사용에 대한 치유책은 힘으로 대항하는 것"</td></tr>
                <tr><td><b>문단4</b></td><td>인권의 국제적 보장 — 인권=지구촌, 인권=전쟁반대, 인권=우애</td></tr>
                <tr><td><b>문단5</b></td><td>회원국의 의무 — 기본적 인권·인간 존엄·<b>남녀 평등</b> 재확인</td></tr>
                <tr><td><b>문단6</b></td><td>파시즘에 대한 대응</td></tr>
                <tr><td><b>문단7</b></td><td>세계인권선언을 적극 활용·자주 인용·실천에 옮기라는 것</td></tr>
                <tr><td><b>문단8</b></td><td>세계인권선언 = <b>보편인권선언</b> 선포</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                ⚠️ 문단별 키워드 암기<br>
                문단3 = <b>저항권</b> (존 로크) / 문단5 = <b>남녀 평등</b> / 문단8 = <b>보편인권선언</b> 선포
              </div>
            `
          },
          {
            icon: '🏗️', title: '세계인권선언의 구조 (30개 조항)',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>구분</th><th>조항</th><th>내용</th></tr>
                <tr><td><b>토대</b></td><td>제1~2조</td><td>인간 존엄·평등·자유·형제애 / 모든 차별 금지</td></tr>
                <tr><td><b>기둥1</b> 기본적 권리</td><td>제3~11조</td><td>생명권·고문금지·법 앞의 평등·무죄추정 등</td></tr>
                <tr><td><b>기둥2</b> 시민적 권리</td><td>제12~17조</td><td>사생활·이동·망명·국적·결혼·재산 권리</td></tr>
                <tr><td><b>기둥3</b> 정치적 권리</td><td>제18~21조</td><td>사상·표현·집회·민주주의 원칙</td></tr>
                <tr><td><b>기둥4</b> 경제·사회·문화적 권리</td><td>제22~27조</td><td>사회보장·노동·휴식·교육·문화 권리</td></tr>
                <tr><td><b>지붕</b></td><td>제28~30조</td><td>사회·국제 체제 / 의무와 제한 / 악용 금지</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                국가가 <b>하지 말아야</b> 할 것 = 제3~21조 (자유권 — 소극적 자유)<br>
                국가가 <b>해주어야</b> 할 것 = 제22~27조 (사회권 — 적극적 자유)
              </div>
              <div class="sub">인권의 세대별 발전</div>
              <table class="comp-table">
                <tr><th>세대</th><th>시기</th><th>핵심 가치</th><th>내용</th></tr>
                <tr><td><b>1세대</b></td><td>17~18세기</td><td><b>자유</b></td><td>자유권</td></tr>
                <tr><td><b>2세대</b></td><td>19세기</td><td><b>평등</b></td><td>참정권·사회권</td></tr>
                <tr><td><b>3세대</b></td><td>20세기</td><td><b>연대</b> (형제애)</td><td>사회권·집단적 권리</td></tr>
              </table>
            `
          },
          {
            icon: '🏛️', title: '인권의 토대 — 제1·2조',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">제1조 — 인간 존엄·평등·자유·형제애</div>
              <div class="hbox hbox-blue">
                "모든 사람은 자유로운 존재로 태어났고, 똑같은 존엄과 권리를 가진다. 사람은 <b>이성</b>과 <b>양심</b>을 타고났으므로 서로를 형제애의 정신으로 대해야 한다."
              </div>
              <ul class="pts" style="margin-top:8px">
                <li><b>이성</b> = 지성적 능력</li>
                <li><b>양심</b> = 내적 동기와 외적 행위를 판별하는 도덕적 자질 (중국 대표 장평춘 주장)</li>
                <li>루소 : "인간은 자유로운 존재로 태어났지만 어디에서나 사슬에 묶여있다"</li>
              </ul>
              <div class="sub">제2조 — 모든 차별 금지</div>
              <div class="hbox hbox-blue">
                "차이를 인정하면서도 <b>차별을 금지</b>해야 한다"
              </div>
            `
          },
          {
            icon: '🔏', title: '기본적 권리 — 제3~11조 (소극적 자유)',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">제3조 — 생명권·자유권·인신의 안전</div>
              <div class="hbox hbox-blue">
                <b>2차 세계대전의 직접적 산물</b> — 만장일치 합의<br>
                나치즘의 유기체적 인간관을 반인권으로 보고 <b>생명권을 가장 앞에 배치</b>
              </div>
              <div class="sub">도미니움 레룸(Dominium Rerum) — 소유권</div>
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:4px">
                <div style="background:#dbeafe;border-radius:8px;padding:8px;font-size:.82em;text-align:center">
                  <div style="font-weight:800;color:#1d4ed8">몸에 대한 소유권</div>
                  <div style="color:#1e40af;margin-top:2px">→ <b>생명권</b></div>
                </div>
                <div style="background:#d1fae5;border-radius:8px;padding:8px;font-size:.82em;text-align:center">
                  <div style="font-weight:800;color:#065f46">행위에 대한 소유권</div>
                  <div style="color:#047857;margin-top:2px">→ <b>자유권</b></div>
                </div>
                <div style="background:#fef3c7;border-radius:8px;padding:8px;font-size:.82em;text-align:center">
                  <div style="font-weight:800;color:#92400e">사물에 대한 소유권</div>
                  <div style="color:#b45309;margin-top:2px">→ <b>재산권</b></div>
                </div>
              </div>
              <ul class="pts" style="margin-top:8px">
                <li><b>하베아스 코르푸스</b> : "당신의 몸을 가질 수 있다" — 영국 <b>1679년 인신보호령</b> ("또 하나의 마그나카르타")</li>
              </ul>
              <div class="sub">주요 조항 요약</div>
              <table class="comp-table">
                <tr><th>조항</th><th>권리</th><th>키워드</th></tr>
                <tr><td>제7조</td><td>법 앞에 <b>평등</b>할 권리</td><td>무차별 평등</td></tr>
                <tr><td>제9조</td><td>자의적 체포·구금 <b>금지</b></td><td>인신구속 자유</td></tr>
                <tr><td>제10조</td><td>공정한 <b>재판</b>을 받을 권리</td><td>국선변호사</td></tr>
                <tr><td>제11조</td><td><b>무죄 추정</b>의 권리</td><td>소급적용 금지</td></tr>
              </table>
            `
          },
          {
            icon: '🏠', title: '시민적 권리 — 제12~17조',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>조항</th><th>권리</th><th>핵심 내용</th></tr>
                <tr><td>제12조</td><td>사생활보호 (프라이버시)</td><td>자의적 간섭 금지</td></tr>
                <tr><td>제13조</td><td>이동과 거주의 자유</td><td>자국 내 이동 + 귀국 권리</td></tr>
                <tr><td>제14조</td><td>망명의 권리</td><td>난민 개념</td></tr>
                <tr><td>제15조</td><td><b>국적</b>을 가질 권리</td><td>자의적 국적 박탈 금지</td></tr>
                <tr><td>제16조</td><td>결혼과 가정의 권리</td><td>자유의사에 의한 혼인</td></tr>
                <tr><td>제17조</td><td>재산의 권리</td><td>사유재산→재산으로 절충</td></tr>
              </table>
              <div class="sub">인물 연결 <span class="kichul">⭐</span></div>
              <div class="hbox hbox-yellow">
                <b>한나 아렌트</b> (제15조) : "무국적자 = 무권리자 = 지구의 쓰레기"<br>
                → 국적 없이 권리 보장이 어려운 현실 반영
              </div>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                <b>바뵈프</b> (제13조) : "시민적·정치적 자유는 음식이 담기지 않은 <b>은쟁반</b>"<br>
                → 경제적으로 소외되면 거주이전의 자유도 그림의 떡
              </div>
              <div class="hbox hbox-blue" style="margin-top:6px">
                <b>제17조 소유권 논쟁</b><br>
                미국 : '사유재산' 명시 주장 → 소련 : 반대 → 영국 클레멘트 애틀리 : 삭제 주장<br>
                최종 : <b>'재산'</b>으로 표기 + "다른 사람과 공동으로" 추가 → 사회주의 집단 소유도 인정
              </div>
            `
          },
          {
            icon: '⚡', title: '정치적 권리 — 제18~21조',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>조항</th><th>권리</th><th>핵심</th></tr>
                <tr><td>제18조</td><td>사상·양심·종교의 자유</td><td>종교 변경의 자유 포함</td></tr>
                <tr><td>제19조</td><td>의사표현의 자유</td><td>존 밀턴 → 마르크스 → 알 권리</td></tr>
                <tr><td>제20조</td><td>집회와 결사의 자유</td><td>정치권 행사에 <b>필수불가결</b></td></tr>
                <tr><td>제21조</td><td>국정 참여·인민주권·민주주의</td><td><b>"혁명 속 작은 혁명"</b></td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                ⭐ 기출 — "혁명 속 작은 혁명"이라 불리는 조항 = <b>제21조</b><br>
                민주주의라는 말 없이 민주주의를 규정한 조항 / 인민주권 원칙 천명
              </div>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                ⭐ 기출 — 정치적 권리 행사에 필수불가결한 자유 = <b>집회와 결사의 자유(제20조)</b>
              </div>
            `
          },
          {
            icon: '✅', title: '6강 핵심 요약',
            html: `
              <ul class="star-list">
                <li>세계인권선언 3대 의의 : 최초 국제 인권합의문 / 인권 목록화·<b>최소</b>기준 / 제2혁명 시발점</li>
                <li>채택 : <b>1948년 12월 10일</b> / <b>58개국</b> 참여 / 찬성 48·반대 0·기권 8</li>
                <li>초안위원회 5인방 : 엘리너 루즈벨트·피씨 창·찰스 말리크·<b>르네 카쌍</b>·존 햄프리</li>
                <li>전문 문단3 = <b>저항권</b>(존 로크) / 문단5 = <b>남녀 평등</b> / 문단8 = <b>보편인권선언 선포</b></li>
                <li>인권의 구조 : 토대(1~2조) / 기둥1~4(3~27조) / 지붕(28~30조)</li>
                <li>국가가 하지 <b>말아야</b> 할 것 = 3~21조 / 국가가 <b>해주어야</b> 할 것 = 22~27조</li>
                <li>제3조 생명권 = <b>2차 세계대전의 직접적 산물</b> — 나치즘 유기체적 인간관 반인권</li>
                <li><b>도미니움 레룸</b> : 몸→생명권 / 행위→자유권 / 사물→재산권</li>
                <li>제7조 = 법 앞에 <b>평등</b> / 제15조 = <b>국적</b>을 가질 권리</li>
                <li>제20조 = <b>집회와 결사의 자유</b> (정치권 행사에 필수불가결)</li>
                <li>제21조 = <b>"혁명 속의 작은 혁명"</b> (인민주권·민주주의 원칙)</li>
                <li><b>한나 아렌트</b> : 제15조 — "무국적자 = 무권리자 = 지구의 쓰레기"</li>
                <li><b>바뵈프</b> : 제13조 — "자유는 음식 없는 은쟁반" (경제적 소외 시 무의미)</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '7강', name: '세계인권선언 2 — 기본적 권리와 시민적 권리',
        cards: [
          {
            icon: '❤️', title: '제3~5조 — 생명·신체의 자유',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">제3조 — 생명권·자유권·인신의 안전</div>
              <div class="hbox hbox-blue">
                <b>만장일치</b> 합의 / 2차 세계대전의 <b>직접적 산물</b><br>
                나치즘 비판 : 루돌프 헤스 "나치즘은 응용 생물학이다" → 홀로코스트로 이어짐
              </div>
              <div class="sub">도미니움 레룸(Dominium Rerum)</div>
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:4px">
                <div style="background:#dbeafe;border-radius:8px;padding:8px;font-size:.82em;text-align:center">
                  <div style="font-weight:800;color:#1d4ed8">몸에 대한 소유권</div>
                  <div style="color:#1e40af;margin-top:2px">→ <b>생명권</b></div>
                </div>
                <div style="background:#d1fae5;border-radius:8px;padding:8px;font-size:.82em;text-align:center">
                  <div style="font-weight:800;color:#065f46">행위에 대한 소유권</div>
                  <div style="color:#047857;margin-top:2px">→ <b>자유권</b></div>
                </div>
                <div style="background:#fef3c7;border-radius:8px;padding:8px;font-size:.82em;text-align:center">
                  <div style="font-weight:800;color:#92400e">사물에 대한 소유권</div>
                  <div style="color:#b45309;margin-top:2px">→ <b>재산권</b></div>
                </div>
              </div>
              <div class="sub" style="margin-top:8px">인신의 안전 — 하베아스 코르푸스</div>
              <ul class="pts">
                <li>"당신은 당신의 몸을 가질 수 있다" — 영국 <b>1679년 인신보호령</b><br>
                  → <b>"또 하나의 마그나카르타"</b>로 표현</li>
              </ul>
              <div class="sub">제4조·제5조</div>
              <ul class="pts">
                <li><b>제4조</b> : 어떤 형태의 노예제도와 노예매매도 <b>일절 금지</b></li>
                <li><b>제5조</b> : 고문, 잔인하고 비인도적 모욕, 형벌 <b>금지</b></li>
              </ul>
            `
          },
          {
            icon: '⚖️', title: '제6~11조 — 법 앞의 권리',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>조항</th><th>권리</th><th>키워드</th></tr>
                <tr><td><b>제6조</b></td><td>법 앞에 인간으로 인정받을 권리</td><td>한나 아렌트 — 법 앞에 설 때 평등</td></tr>
                <tr><td><b>제7조</b></td><td>법 앞에 <b>평등</b>할 권리</td><td>어떠한 차별도 없는 법의 보호</td></tr>
                <tr><td><b>제8조</b></td><td>법적 구제를 받을 권리</td><td>권한 있는 국내 법정 구제</td></tr>
                <tr><td><b>제9조</b></td><td>자의적 체포·구금 <b>금지</b></td><td>인신구속으로부터의 자유</td></tr>
                <tr><td><b>제10조</b></td><td>공정한 재판을 받을 권리</td><td>국선변호사 제도</td></tr>
                <tr><td><b>제11조</b></td><td>무죄 추정의 권리</td><td>소급 적용 금지</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                ⚠️ <b>한나 아렌트</b> (제6조) :<br>
                "난민이 범죄를 저질러 <b>법 앞에 설 때</b> 비로소 동등한 평등성을 보장받는다"<br>
                → 국적 없는 사람에게 법 앞의 평등이 역설적으로 나타남
              </div>
            `
          },
          {
            icon: '🏙️', title: '제12~17조 — 시민적 권리',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>조항</th><th>권리</th><th>핵심 내용</th></tr>
                <tr><td><b>제12조</b></td><td>사생활보호 (프라이버시)</td><td>사생활·가정·주거·통신 자의적 간섭 금지</td></tr>
                <tr><td><b>제13조</b></td><td>이동과 거주의 자유</td><td>자국 내 이동 + <b>귀국할 권리</b></td></tr>
                <tr><td><b>제14조</b></td><td>망명의 권리</td><td>박해 피해 비호를 구할 권리 (난민)<br><span style="color:#dc2626;font-size:.88em">단, <b>비정치적 범죄</b> 또는 유엔 원칙에 위배된 행위로 기소된 경우 주장 불가</span></td></tr>
                <tr><td><b>제15조</b></td><td><b>국적</b>을 가질 권리</td><td>자의적 국적 박탈 금지</td></tr>
                <tr><td><b>제16조</b></td><td>결혼과 가정의 권리</td><td>인종·국적·종교 무관 / <b>자유의사</b>에 의한 혼인<br>가정 = <b>사회의 자연적·기초적 단위</b> → 사회와 국가의 보호</td></tr>
                <tr><td><b>제17조</b></td><td>재산의 권리</td><td>"사유재산→재산" 절충 / 집단 소유 인정</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                ⚠️ <b>제17조 소유권 논쟁</b><br>
                미국 : 사유재산 명시 주장 / 소련 : 반대 / 영국 <b>클레멘트 애틀리</b> : 삭제 주장<br>
                최종 → <b>'재산'</b>으로 표기 + "다른 사람과 공동으로" 추가 → 집단 소유 형태도 인정
              </div>
              <div class="hbox hbox-blue" style="margin-top:6px">
                <b>한나 아렌트</b> (제15조) : "무국적자 = 무권리자 = 지구의 쓰레기"<br>
                <b>바뵈프</b> (제13조) : "시민적 자유는 음식 없는 <b>은쟁반</b>" → 경제적 소외 시 그림의 떡
              </div>
            `
          },
          {
            icon: '✅', title: '7강 핵심 요약',
            html: `
              <div class="sub">조항별 핵심 정리</div>
              <ul class="star-list">
                <li>제3조 생명권 = <b>2차 세계대전 직접적 산물</b> / 만장일치 / 도미니움 레룸 / 하베아스 코르푸스</li>
                <li>도미니움 레룸 : 몸→<b>생명권</b> / 행위→<b>자유권</b> / 사물→<b>재산권</b> (구분 필수!)</li>
                <li>제9조 = 자의적 체포·구금 금지 (인신구속으로부터의 자유)</li>
                <li>제11조 = <b>무죄 추정</b>의 권리 + <b>소급 적용 금지</b></li>
                <li>제13조 바뵈프 "은쟁반" → 경제적 소외 시 거주이전 자유는 그림의 떡</li>
                <li>제15조 한나 아렌트 → "무국적자 = 무권리자 = 지구의 쓰레기"</li>
                <li>제17조 : <b>클레멘트 애틀리</b>(영국) = 해당 조항 삭제 주장 인물</li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⚠️ 오답 선지 주의<br>
                한나 아렌트 → 제6조·제15조 <b>두 곳</b>에서 등장<br>
                바뵈프 "은쟁반" → <b>제13조</b> 거주이전의 자유<br>
                클레멘트 애틀리 → <b>제17조</b> 재산권 삭제 주장
              </div>
            `
          }
        ]
      },
      {
        num: '8강', name: '세계인권선언 3 — 정치적·경제·사회·문화적 권리',
        cards: [
          {
            icon: '🗳️', title: '정치적 권리 — 제18~21조',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>조항</th><th>권리</th><th>핵심 내용</th></tr>
                <tr><td><b>제18조</b></td><td>사상·양심·종교의 자유</td><td>종교 변경의 자유 포함<br>단독 또는 공동으로 <b>선교·행사·예배·의식</b>을 통해 신념을 표명하는 자유 포함</td></tr>
                <tr><td><b>제19조</b></td><td>의사표현의 자유</td><td>존 밀턴(1644) → 마르크스 → 알 권리</td></tr>
                <tr><td><b>제20조</b></td><td>집회와 결사의 자유</td><td>정치권 행사에 <b>필수불가결</b></td></tr>
                <tr><td><b>제21조</b></td><td>국정 참여·인민주권·민주주의</td><td><b>"혁명 속 작은 혁명"</b></td></tr>
              </table>
              <div class="sub">제19조 표현의 자유 — 역사적 발전 흐름</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">존 밀턴(1644)<br><span style="font-size:.75em">「아레오파지티카」</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">영국 권리장전(1688)<br><span style="font-size:.75em">의원 면책특권</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">마르크스<br><span style="font-size:.75em">언론의 자유</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item" style="background:#dbeafe;color:#1d4ed8"><b>정보의 자유·알 권리</b></span>
              </div>
              <div class="sub">제20조 집회의 자유 범위</div>
              <div class="badge-row">
                <span class="badge badge-blue">시위</span>
                <span class="badge badge-blue">거리모임</span>
                <span class="badge badge-blue">농성</span>
                <span class="badge badge-blue">행진</span>
                <span class="badge badge-blue">피케팅</span>
                <span class="badge badge-blue">1인시위</span>
                <span class="badge badge-blue">카니발</span>
                <span class="badge badge-blue">페스티벌</span>
              </div>
            `
          },
          {
            icon: '🏛️', title: '제21조 — 인민주권·민주주의 원칙',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                <b>"혁명 속 작은 혁명"</b><br>
                민주주의라는 말을 언급하지 않고도 민주주의를 규정한 조항<br>
                개인 권리가 아닌 <b>정치공동체에 속한 모든 집단</b>에 해당하는 권리
              </div>
              <div class="sub">제21조에서 규정한 선거의 요건 6가지 <span class="kichul">⭐</span></div>
              <div class="badge-row" style="flex-direction:column;gap:4px">
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <span class="badge badge-blue">① 주기적 선거</span>
                  <span class="badge badge-green">② 진정한 선택 가능</span>
                  <span class="badge badge-yellow">③ 보통선거</span>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <span class="badge badge-purple">④ 평등선거 (1인 1표)</span>
                  <span class="badge badge-red">⑤ 비밀선거</span>
                  <span class="badge badge-gray">⑥ 자유의사에 의한 선택</span>
                </div>
              </div>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                제21조의 위치<br>
                제3~20조 (소극적 자유) ←→ <b>제21조 연결고리</b> ←→ 제22~27조 (적극적 자유)
              </div>
            `
          },
          {
            icon: '🤲', title: '경제·사회·문화적 권리 — 제22~27조',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                <b>핵심 논쟁</b> : 복지 = 시혜(국가가 주는 것) VS <b>권리(청구해 받아낸 것)</b>
              </div>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>조항</th><th>권리</th><th>핵심 내용</th></tr>
                <tr><td><b>제22조</b></td><td>사회보장권</td><td>베버리지 <b>5대 거대악</b> : 결핍·질병·불결·무위·무지</td></tr>
                <tr><td><b>제23조</b></td><td>노동할 권리</td><td>노동 3권 : <b>단결권·단체교섭권·단체행동권</b></td></tr>
                <tr><td><b>제24조</b></td><td>휴식과 여가의 권리</td><td>노동시간 합리적 제한 / <b>유급휴가</b></td></tr>
                <tr><td><b>제25조</b></td><td>적절한 생활수준 권리</td><td>의식주·의료·사회복지 / 스웨덴 = 이상적 모델</td></tr>
                <tr><td><b>제26조</b></td><td>교육받을 권리</td><td>초등 <b>무상·의무</b> / 고등교육은 <b>실력에 근거</b>하여 동등하게 접근 가능 / 부모 교육 선택권</td></tr>
                <tr><td><b>제27조</b></td><td>문화생활 참여 권리</td><td>예술 향유 / 창작물 이익 보호</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>제25조</b> : 베버리지 — <b>자산조사 반대</b><br>
                → 모든 사람에게 동일한 비율의 <b>일률적이고 보편적인 서비스 제공</b>이 복지의 절대적 조건<br>
                → 가장 이상적 모델 : <b>스웨덴</b>
              </div>
            `
          },
          {
            icon: '🔄', title: '소극적 자유 vs 적극적 자유 총정리',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>구분</th><th>조항</th><th>성격</th><th>의미</th></tr>
                <tr>
                  <td><b>소극적 자유</b><br>(자유권)</td>
                  <td>제3~21조</td>
                  <td>국가가 <b>하지 말아야</b> 할 것</td>
                  <td>국가의 간섭·침해로부터 자유</td>
                </tr>
                <tr>
                  <td><b>적극적 자유</b><br>(사회권)</td>
                  <td>제22~27조</td>
                  <td>국가가 <b>해주어야</b> 할 것</td>
                  <td>국가가 조건을 적극적으로 만들어 줌</td>
                </tr>
              </table>
              <div class="hbox hbox-blue" style="margin-top:8px">
                <b>제21조</b>는 소극적 자유와 적극적 자유의 <b>경계이자 연결고리</b><br>
                "국민의 의사가 정부 권능의 기반이다"
              </div>
              <div class="sub">지붕 — 제28~30조</div>
              <ul class="pts">
                <li>제28조 : 인권을 위한 사회·국제 체제 (반지구화 운동의 정당성)</li>
                <li>제29조 : 의무와 제한 — 인간의 의무와 책임</li>
                <li>제30조 : 해석상의 악용 금지 — 타인의 권리를 침해하면서 자신의 권리 주장 금지</li>
              </ul>
            `
          },
          {
            icon: '✅', title: '8강 핵심 요약',
            html: `
              <ul class="star-list">
                <li><b>제19조</b> 표현의 자유 : 존 밀턴(1644 아레오파지티카) → 마르크스(언론자유) → 정보의 자유·알 권리</li>
                <li><b>제20조</b> 집회의 자유 : 시위뿐 아니라 카니발·페스티벌·1인시위 등 포함 / 자발적 결사체만 인권 보호</li>
                <li><b>제21조</b> 선거 요건 6가지 : 주기적·진정한 선택·보통선거·평등선거·비밀선거·자유의사</li>
                <li>제21조 = "혁명 속 작은 혁명" / 인민주권 원칙 / 소극적·적극적 자유의 <b>연결고리</b></li>
                <li><b>제22조</b> 사회보장권 : 베버리지 5대 거대악 (<b>결핍·질병·불결·무위·무지</b>)</li>
                <li><b>제23조</b> 노동할 권리 : 노동 3권 = 단결권·단체교섭권·단체행동권</li>
                <li><b>제25조</b> 생활수준 권리 : 스웨덴 = 이상적 모델 / 베버리지 자산조사 반대 → 보편적 서비스</li>
                <li>소극적 자유(제3~21조) vs 적극적 자유(제22~27조) 구분 필수</li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:8px">
                ⚠️ 오답 선지 주의<br>
                존 밀턴 → 「아레오파지티카」(1644) / <b>표현의 자유</b> 인물<br>
                마르크스 → <b>언론의 자유</b> 지지 / 정보의 자유·알 권리로 확대<br>
                베버리지 5대 거대악 → <b>결핍·질병·불결·무위·무지</b> (순서 암기!)
              </div>
            `
          }
        ]
      },
      {
        num: '9강', name: '세계인권선언 4 — 인권의 지붕',
        cards: [
          {
            icon: '🏛️', title: '제28조 — 인권을 위한 사회·국제 체제',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                "모든 사람은 이 선언에 규정된 권리와 자유가 완전히 실현될 수 있도록 사회적·국제적 질서에 대한 권리를 가진다."
              </div>
              <div class="sub">핵심 의미 3가지</div>
              <ul class="pts">
                <li>① <b>반지구화 운동의 정당성</b> : 세계화로 인한 불평등 구조에 저항하는 운동의 근거</li>
                <li>② <b>신생 독립국의 국제질서 비판의 정당성</b> : 기존 국제질서가 인권 실현에 부적합함을 비판할 수 있음</li>
                <li>③ <b>정치적 측면 강조</b> : 권리와 자유가 온전히 실현될 수 있는 체제는 정치를 통해 주어짐</li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                인권은 누리는 것일 뿐 아니라 <b>지켜내고 쟁취해야 할 것</b><br>
                세계인권선언 실현을 위해 → <b>국제평화의 유지</b>를 강조
              </div>
            `
          },
          {
            icon: '⚖️', title: '제29조 — 의무와 제한',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">개인과 공동체의 의무 4가지</div>
              <ul class="pts">
                <li>① 자신의 인격이 자유롭고 완전히 발전이 이뤄지는 <b>사회를 만들어 나갈 의무</b></li>
                <li>② 자신의 권리·자유를 행사할 때 <b>타인의 권리와 자유를 정당하게 승인·존중</b>할 의무</li>
                <li>③ <b>인권적 기반에 근거한 법률에 의한 권리제한에 대한 복종 의무</b></li>
                <li>④ <b>국제연합의 목적과 원칙에 반하는 권리와 자유 행사 제한</b> 의무</li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                제29조 핵심 : 권리와 자유가 온전히 실현되기 위해서는 <b>의무를 지키고</b>, 권리 행사에 <b>일정한 제한</b>을 받으며, <b>민주사회</b>여야 한다
              </div>
            `
          },
          {
            icon: '🚫', title: '제30조 — 해석상의 악용금지',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                자기 권리를 이용해 <b>타인의 권리를 침해</b>하지 않는다<br>
                나치 사례 : 미디어 독점 + 극단주의 증오 메시지 → 제한할 필요성 강조
              </div>
              <div class="sub">인권 제약의 범위와 한계</div>
              <ul class="pts">
                <li>① <b>진정한 의미에서 위기 상황</b>이 존재한다는 판단이 내려져야 함</li>
                <li>② 어떤 경우에도 <b>절대 제한하지 못하는 권리</b>가 있음</li>
              </ul>
              <div class="sub">절대 위반할 수 없는 권리 (비훼손 권리)</div>
              <div class="badge-row">
                <span class="badge badge-red">생명권</span>
                <span class="badge badge-red">노예상황에 놓이지 않을 권리</span>
                <span class="badge badge-red">고문·비인도적 처우를 받지 않을 권리</span>
              </div>
            `
          },
          {
            icon: '📊', title: '세계인권선언문의 평가',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">부정적 입장 (비판)</div>
              <ul class="pts red">
                <li>① 기껏해야 <b>정부들에 대한 훈계 내지 권고</b>에 지나지 않는다</li>
                <li>② 개인주의적 자유주의와 집단적 사회주의를 끼워 맞춘 <b>이질적인 소망의 목록</b></li>
                <li>③ "짖기만 하지 물지 않는" <b>종이호랑이</b>에 지나지 않는다</li>
                <li>④ 인권을 <b>외교정책의 도구 또는 새로운 지배·개입의 도구</b>로 써먹으려는 의도</li>
                <li>⑤ 국제관계에서 인권은 <b>장식용이거나 눈속임 장치</b></li>
              </ul>
              <div class="sub">긍정적 입장 (지지)</div>
              <ul class="pts">
                <li>① 인권 규범의 정교화</li>
                <li>② 유엔의 역할 강화</li>
                <li>③ 시민 결사와 NGO의 역할</li>
                <li>④ 인권의 정치적 영향력</li>
                <li>⑤ 억압에 맞선 투쟁의 상징화</li>
                <li>⑥ 인도주의법과 반인류범죄 규범 포함</li>
                <li>⑦ 국제기준과 국가의 관계 재조명</li>
                <li>⑧ 지구적 관점의 위기대응 (난민·기후 문제)</li>
                <li>⑨ 경제·사회·문화적 권리의 포섭</li>
                <li>⑩ 공동체적 속성 강조</li>
              </ul>
            `
          },
          {
            icon: '✅', title: '9강 핵심 요약',
            html: `
              <ul class="star-list">
                <li><b>인권의 지붕</b> = 28~30조 = 이행 사항 관련 조항</li>
                <li><b>28조의 의미 3가지</b> : 반지구화 정당성 / 신생독립국 비판 정당성 / 정치적 측면 강조</li>
                <li><b>29조 의무 4가지</b> : 사회 만들 의무 / 타인 권리 존중 / 법률 복종 / 유엔 원칙 준수</li>
                <li><b>30조 절대 위반 불가 권리</b> : 생명권 · 노예금지 · 고문금지</li>
                <li>평가 - 부정적 : 종이호랑이, 이질적 목록, 외교 도구, 눈속임 장치</li>
                <li>평가 - 긍정적 : 인권 규범 정교화 / NGO 역할 / 공동체적 속성 강조 등 10가지</li>
              </ul>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>조항</th><th>명칭</th><th>핵심 키워드</th></tr>
                <tr><td><b>28조</b></td><td>인권을 위한 사회·국제 체제</td><td>반지구화, 정치적 체제, 국제평화</td></tr>
                <tr><td><b>29조</b></td><td>의무와 제한</td><td>공동체 의무, 민주사회, 법에 의한 제한</td></tr>
                <tr><td><b>30조</b></td><td>해석상의 악용금지</td><td>나치 사례, 비훼손 권리, 권리 남용 금지</td></tr>
              </table>
            `
          }
        ]
      },
      {
        num: '10강', name: '사회복지 실천과 인권',
        cards: [
          {
            icon: '🌏', title: '인권의 3세대 발전과 국가의 의무',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px;font-size:.82em">
                <tr><th>구분</th><th>1세대 (자유권)</th><th>2세대 (사회권)</th><th>3세대 (연대권)</th></tr>
                <tr><td><b>기원</b></td><td>자유주의</td><td>사회주의·사회민주주의</td><td>녹색이념·개발학</td></tr>
                <tr><td><b>권리 예시</b></td><td>투표, 언론의 자유, 고문 금지, 공정한 재판</td><td>교육권, 주거권, 건강권, 직업권, 사회보장권</td><td>건강한 환경, 깨끗한 공기, 경제개발권</td></tr>
              </table>
              <div class="sub" style="margin-top:8px">비엔나 세계인권회의(1993)</div>
              <div class="hbox hbox-blue">
                "정치·경제·문화적 체제의 차이에도 불구하고 <b>모든 인권과 기본적 자유를 증진하고 보호하는 것은 국가의 의무</b>이다." — 비엔나 선언문 제5조
              </div>
              <div class="hbox hbox-blue" style="margin-top:6px">
                대한민국 헌법 제10조 : "국가는 개인이 가지는 <b>불가침의 기본적 인권을 확인하고 이를 보장할 의무</b>를 진다."
              </div>
            `
          },
          {
            icon: '🔺', title: '국가의 삼중의무 — 존중·보호·실현',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>의무</th><th>내용</th><th>예시</th></tr>
                <tr>
                  <td><b>존중의 의무</b></td>
                  <td>국가가 개인의 권리·자유를 <b>침해하지 않을 의무</b><br>(불간섭·부작위)</td>
                  <td>적법 절차 없는 구금·고문 금지 / 대안 없이 강제 퇴거 금지</td>
                </tr>
                <tr>
                  <td><b>보호의 의무</b></td>
                  <td><b>제3자</b>가 개인 권리를 침해하지 못하도록 입법·조치</td>
                  <td>기업의 부당노동행위, 아동학대, 가정폭력으로부터 보호</td>
                </tr>
                <tr>
                  <td><b>실현의 의무</b></td>
                  <td>권리가 효과적으로 실현될 수 있는 <b>조건을 적극적으로 조성</b></td>
                  <td>실업·장애·노령에 대한 사회보장제도 수립</td>
                </tr>
              </table>
              <div class="sub" style="margin-top:8px">주거권에 대한 삼중의무 적용</div>
              <table class="comp-table">
                <tr><th>의무</th><th>내용</th></tr>
                <tr><td><b>존중</b></td><td>강제 철거·퇴거를 시행하지 않을 의무</td></tr>
                <tr><td><b>보호</b></td><td>지주·집주인·부동산 개발업자의 전횡으로부터 주거권 보호</td></tr>
                <tr><td><b>실현</b></td><td>공공지출, 토지·부동산시장 규제, 공공주택 공급, 전세·임대료 감독</td></tr>
              </table>
            `
          },
          {
            icon: '⚖️', title: '잔여주의 vs 제도주의',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>구분</th><th>잔여주의</th><th>제도주의</th></tr>
                <tr><td><b>사정</b></td><td>환경에 대처하지 못하는 <b>개인</b></td><td>부적절한 <b>사회경제구조</b></td></tr>
                <tr><td><b>목표</b></td><td>개인적 지지 : 사회 상황 대처 원조</td><td>사회적 지지 : 구조를 변화·통제할 수 있도록 원조</td></tr>
                <tr><td><b>개입기술</b></td><td>정서적 지지, 상담, 가족치료</td><td>시민교육, 사회적 지지, 사회적 옹호</td></tr>
              </table>
              <div class="sub" style="margin-top:8px">대한민국 헌법의 사회권적 기본권</div>
              <table class="comp-table">
                <tr><th>사회권</th><th>헌법 조항</th></tr>
                <tr><td>인간다운 생활권</td><td>제34조</td></tr>
                <tr><td>노동권</td><td>제32조</td></tr>
                <tr><td>노동3권</td><td>제33조</td></tr>
                <tr><td>교육권</td><td>제31조</td></tr>
                <tr><td>환경권과 주거권</td><td>제35조</td></tr>
                <tr><td>성평등</td><td>제11조, 제32조, 제34조, 제36조</td></tr>
                <tr><td>건강권</td><td>제36조</td></tr>
              </table>
              <div class="sub">사회복지 현장의 새로운 대응</div>
              <table class="comp-table">
                <tr><th>구분</th><th>케어 센터</th><th>커뮤니티 센터</th></tr>
                <tr><td><b>대상</b></td><td>취약 계층</td><td><b>시민</b></td></tr>
                <tr><td><b>역할</b></td><td>돌봄</td><td>토론과 권리의 자각과 실천</td></tr>
                <tr><td><b>사회복지사</b></td><td>돌봄자</td><td><b>매개자</b></td></tr>
              </table>
              <div class="sub">사회복지사의 정체성 변화</div>
              <table class="comp-table">
                <tr><th>변화 전</th><th>변화 후</th></tr>
                <tr><td>서비스를 전달하는</td><td><b>의미를 묻는</b></td></tr>
                <tr><td>원조 기술을 사용하는</td><td><b>대화와 토론을 바탕으로</b></td></tr>
                <tr><td>클라이언트를 위하는</td><td><b>시민과 함께하는</b></td></tr>
                <tr><td>사람을 변화시키는</td><td><b>사회를 변화시키는</b></td></tr>
              </table>
            `
          },
          {
            icon: '🌹', title: '빵과 장미 · 윤리강령',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">빵과 장미 — 제임스 오펜하임(1911)</div>
              <table class="comp-table">
                <tr><th>빵</th><th>장미</th></tr>
                <tr><td><b>생존권</b> — 의식주·소득·의료·교육·주거·돌봄·근로</td><td><b>인간의 품위와 인간다움</b> — 인권, 시민</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                <b>"빵을 권리로"</b> : 빵 분배에 참여 → 인권·권리·희망<br>
                ⭐ 사회권으로서 '빵'을 요구하는 개념을 최초 제시한 것 = <b>베버리지 보고서</b><br>
                (사회권이 자선이나 시혜가 아니라 <b>권리</b>로 보장되어야 한다)
              </div>
              <div class="sub">사회복지사 윤리강령의 역할 3가지</div>
              <ul class="pts">
                <li>① 윤리적 의사결정을 위한 <b>방향과 지침 제공</b></li>
                <li>② <b>클라이언트 보호</b></li>
                <li>③ <b>자율성 제고 및 전문가 보호</b></li>
              </ul>
              <div class="sub">윤리강령의 핵심 가치</div>
              <div class="badge-row">
                <span class="badge badge-blue">인간의 존엄성</span>
                <span class="badge badge-green">사회정의</span>
                <span class="badge badge-yellow">품위</span>
              </div>
            `
          },
          {
            icon: '✅', title: '10강 핵심 요약',
            html: `
              <ul class="star-list">
                <li>인권 3세대 : 자유권(1세대) → 사회권(2세대) → 연대권(3세대)</li>
                <li><b>비엔나 선언(1993)</b> : 모든 인권 보호는 <b>국가의 의무</b></li>
                <li><b>국가의 삼중의무</b> : 존중(불간섭) · 보호(제3자로부터) · 실현(조건 조성)</li>
                <li>잔여주의(개인 문제·개별 개입) vs 제도주의(구조 문제·사회적 개입)</li>
                <li><b>빵과 장미</b> : 빵=생존권 / 장미=인간의 품위·인권</li>
                <li>사회권으로서 '빵'을 권리로 최초 제시 = <b>베버리지 보고서</b></li>
                <li>윤리강령 역할 : 방향 제공 · 클라이언트 보호 · 자율성 제고</li>
                <li>윤리강령 핵심 가치 : <b>인간의 존엄성 · 사회정의 · 품위</b></li>
              </ul>
            `
          }
        ]
      },
      {
        num: '11강', name: '취약계층의 인권 — 아동·노인·장애인',
        cards: [
          {
            icon: '👶', title: '아동 인권 — 권리선언의 역사',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">애글렌타인 젭의 아동권리선언문(1923)</div>
              <ul class="pts" style="font-size:.88em">
                <li>① 아동은 정상적인 발달을 위해 필요한 물리적·도덕적·정서적 지원을 받아야 한다</li>
                <li>② 굶주린 아동은 먹어야 하고, 아픈 아동은 치료해야 하며, 고아와 부랑아에게는 주거와 원조를 제공해야 한다</li>
                <li>③ 재난이 닥칠 경우 아동은 <b>우선적으로</b> 보호받아야 한다</li>
                <li>④ 아동은 생존이 보장되는 환경에 있어야 하며 모든 형태의 <b>착취로부터 보호</b>받아야 한다</li>
                <li>⑤ 아동은 자신의 재능이 인류 발전을 위해 사용되어야 한다는 사실을 이해하도록 양육되어야 한다</li>
              </ul>
              <div class="sub">아동권리협약 발전 과정</div>
              <div class="flow">
                <span class="flow-item">1924년<br><span style="font-size:.78em">5개 조항 선언</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">1959년<br><span style="font-size:.78em">10개 조항 보완</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item" style="background:#dbeafe;color:#1d4ed8"><b>1989년</b><br><span style="font-size:.78em">아동권리협약 채택</span></span>
              </div>
            `
          },
          {
            icon: '📋', title: '아동권리협약',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                법적 구속력 있는 <b>국제 조약</b> / 가장 많은 국가가 비준<br>
                <b>18세 미만</b> 모든 아동·청소년 보호 / 아동을 <b>권리의 주체</b>로 인식<br>
                <b>아동의 최상의 이익</b>을 최우선 고려
              </div>
              <div class="sub">4대 기본 원칙</div>
              <div class="badge-row">
                <span class="badge badge-blue">① 무차별의 원칙</span>
                <span class="badge badge-green">② 아동이익 최우선 원칙</span>
                <span class="badge badge-yellow">③ 생존과 발달의 권리 원칙</span>
                <span class="badge badge-purple">④ 아동 의견 존중 원칙</span>
              </div>
              <div class="sub">한국 비준 현황 (1991년 비준, 3개 조항 유보)</div>
              <table class="comp-table">
                <tr><th>유보 조항</th><th>내용</th></tr>
                <tr><td><b>제9조 3항</b></td><td>이혼가정 자녀의 부모 면접권</td></tr>
                <tr><td><b>제21조 a목</b></td><td>정부 당국의 입양 허가</td></tr>
                <tr><td><b>제40조 b목 5호</b></td><td>상소권 보장 → <b>2023년 법 개정으로 이 조항만 유보</b></td></tr>
              </table>
              <div class="sub">한국 선택의정서 비준 (2건)</div>
              <ul class="pts">
                <li>아동의 <b>무력 충돌 참여</b>에 관한 아동권리협약 선택의정서</li>
                <li>아동의 <b>매매·성매매 및 아동 음란물</b>에 관한 아동권리협약 선택의정서</li>
              </ul>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>아동 : 보호의 대상인가, 인권의 주체인가</b><br>
                아동은 인권의 주체인 동시에 <b>양육받고 보호받을 권리</b>를 인정받아야 함<br>
                2002년 '아이들끼리의 총회'에서 세계적 인권 문제로 논의
              </div>
            `
          },
          {
            icon: '👴', title: '노인 인권',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                1991년 UN '노인을 위한 원칙' 제정<br>
                나이·성별·인종·장애에 상관없이 <b>공정하게 대우</b>받아야 하며 경제적 기여와 관계없이 <b>존중</b>되어야 함
              </div>
              <div class="sub">유엔 노인 5대 핵심 원칙</div>
              <div class="badge-row">
                <span class="badge badge-blue">독립</span>
                <span class="badge badge-green">참여</span>
                <span class="badge badge-yellow">돌봄</span>
                <span class="badge badge-purple">자아실현</span>
                <span class="badge badge-red">존엄</span>
              </div>
              <div class="sub">고령화 주요 회의</div>
              <table class="comp-table">
                <tr><th>회의</th><th>주요 내용</th></tr>
                <tr><td><b>비엔나 회의(1982)</b></td><td>선진국 중심 고령화 → 사회보장·경제정책 중심 논의</td></tr>
                <tr><td><b>마드리드 회의(2002)</b></td><td>전 지구적 고령화 → 사회적 대응 필요성 공감 → 마드리드 정치 선언</td></tr>
              </table>
              <div class="sub">노인 돌봄과 인권 <span class="kichul">⭐</span></div>
              <ul class="pts">
                <li><b>Aging in place</b> (자신이 살던 곳에서 나이 들기)</li>
                <li>서비스 표준 : <b>1인실</b>(스웨덴식) vs 다인실</li>
                <li><b>당사자 중심 케어</b> vs 전문가 중심 케어</li>
              </ul>
            `
          },
          {
            icon: '♿', title: '장애인 인권',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">의료적 장애모델 vs 사회적 장애모델</div>
              <table class="comp-table">
                <tr><th>구분</th><th>의료적(개인적) 장애모델</th><th>사회적 장애모델</th></tr>
                <tr><td><b>시각</b></td><td>신체적·정신적 문제 / 결핍·부족</td><td>손상을 장애로 인식하는 <b>사회 비판</b></td></tr>
                <tr><td><b>문제 원인</b></td><td>개인의 장애</td><td>사회의 <b>편견과 차별적 태도</b></td></tr>
                <tr><td><b>해결</b></td><td>치료, 재활</td><td>차별·억압의 사회적 편견·구조적 요인 개선</td></tr>
                <tr><td><b>실천 형태</b></td><td>전문가주의</td><td>당사자주의, 인권과 연대</td></tr>
              </table>
              <div class="sub" style="margin-top:8px">UN 장애인 권리협약</div>
              <div class="hbox hbox-blue">
                <b>2006년</b> 192개국 만장일치 지지 / <b>2008년</b> 총 50개 조문으로 완성 / <b>한국 2009년 발효</b><br>
                제2조 : <b>보편적 디자인</b> — 모든 사람이 사용할 수 있는 제품
              </div>
            `
          },
          {
            icon: '🤝', title: '인권적 실천 — 자선형 vs 권리형',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>구분</th><th>자선형 실천</th><th>권리형 실천</th></tr>
                <tr><td><b>대상</b></td><td>자선이나 시혜의 대상</td><td><b>시민</b></td></tr>
                <tr><td><b>문제</b></td><td>욕구의 미충족</td><td><b>권리보장의 부족</b></td></tr>
                <tr><td><b>원인</b></td><td>적응하지 못한 개인</td><td><b>권리침해의 사회</b></td></tr>
              </table>
              <div class="sub" style="margin-top:8px">임파워먼트(역량강화) <span class="kichul">⭐</span></div>
              <table class="comp-table">
                <tr><th>구분</th><th>개인적 임파워먼트</th><th>사회적 임파워먼트</th></tr>
                <tr><td><b>내용</b></td><td>자기결정권·선택권 강조 / 내재적 능력 향상</td><td>시민의 정치적 <b>세력화</b> 강조 / 더 많은 권력 부여</td></tr>
                <tr><td><b>결과</b></td><td><b>역량 강화</b></td><td><b>권한 강화</b></td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                권리에 기반한 실천 사례 : <b>선배시민</b> (과정과 결과 모두 인권이 존중됨)
              </div>
            `
          },
          {
            icon: '✅', title: '11강 핵심 요약',
            html: `
              <ul class="star-list">
                <li>아동권리협약 4대 원칙 : <b>무차별 / 아동이익 최우선 / 생존과 발달의 권리 / 아동 의견 존중</b></li>
                <li>한국 1991년 비준, 2023년 법 개정 → <b>제40조 b목 5호만 유보</b></li>
                <li>유엔 노인 5대 원칙 : <b>독립 · 참여 · 돌봄 · 자아실현 · 존엄</b></li>
                <li>Aging in place = <b>자신이 살던 곳에서 나이 들기</b> / 당사자 중심 케어</li>
                <li>UN 장애인 권리협약 : 2006년 만장일치 / 2008년 50개 조문 / <b>한국 2009년 발효</b></li>
                <li>보편적 디자인 = 장애인 권리협약 <b>제2조</b></li>
                <li>사회적 장애모델 : 장애를 <b>사회의 편견·차별적 구조의 문제</b>로 봄</li>
                <li>권리형 실천 : 복지 대상 = <b>시민</b> / 문제 원인 = <b>권리보장 부족</b></li>
                <li>개인적 임파워먼트(역량 강화) vs 사회적 임파워먼트(<b>권한·세력화</b>)</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '12강', name: '여성 인권 · 노동 인권 · 노숙인 인권',
        cards: [
          {
            icon: '👩', title: '여성운동의 흐름 3단계',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>시기</th><th>특징</th></tr>
                <tr><td><b>제1기</b><br>19세기</td><td><b>참정권 운동</b> 중심 / 자유주의적 여성운동 / 형식적 평등권 요구 / 여성 정치 참여·법률 개선 요구</td></tr>
                <tr><td><b>제2기</b><br>1960~70년대</td><td>신사회 운동 영향 / <b>사적 문제를 정치적 문제로</b> 인식 / 가부장적 문화 변화 요구 / 급진주의적 여성운동 / 실질적 평등권</td></tr>
                <tr><td><b>제3기</b></td><td>국제 여성의 등장 / <b>여성 내부의 다양성</b> 강조 / 제3세계 여성들의 서구 페미니즘 비판 / 차이의 인정과 연대</td></tr>
              </table>
              <div class="sub" style="margin-top:8px">제1기·제2기 여성운동 비교 <span class="kichul">⭐</span></div>
              <table class="comp-table">
                <tr><th>구분</th><th>제1기</th><th>제2기</th></tr>
                <tr><td><b>목표</b></td><td><b>형식적 평등권</b> / 남녀 동등한 권리</td><td><b>실질적 평등권</b> / 남녀 차이성 강조</td></tr>
                <tr><td><b>특징</b></td><td>참정권 운동 중심</td><td>사적 문제를 정치적 문제로 인식</td></tr>
              </table>
              <div class="sub">주요 역사적 사건</div>
              <ul class="pts">
                <li><b>1848년 미국 여성 권리 대회</b> : '감정의 선언' 선포 — 독립선언서 참고, 12개 결의안, 여성 참정권 주장</li>
                <li><b>1908년</b> 미국 뉴욕 루트거스 광장 — 1만 5천 명 여성 집회 → <b>전국 여성의 날(3월 8일)</b> 선포</li>
                <li><b>클라라 제트킨</b> : 1910년 덴마크 코펜하겐 국제 여성 노동자 회의에서 '여성의 날' 제안</li>
              </ul>
              <div class="sub">세계인권선언 여성 관련 조항</div>
              <ul class="pts">
                <li><b>제2조</b> : 젠더에 대한 이해 반영 (차별 금지)</li>
                <li><b>제16조</b> : 혼인과 가정을 만들 권리</li>
                <li><b>제25조</b> : 어머니와 어린이의 보호와 지원에 대한 권리</li>
              </ul>
            `
          },
          {
            icon: '📜', title: '여성차별철폐협약 (CEDAW)',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">성립 과정</div>
              <div class="flow" style="flex-wrap:wrap">
                <span class="flow-item">1967년<br><span style="font-size:.75em">차별철폐선언</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">1979년<br><span style="font-size:.75em">협약 <b>채택</b></span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item">1981년<br><span style="font-size:.75em">20개국 비준→발효</span></span>
                <span class="flow-arrow">▶</span>
                <span class="flow-item" style="background:#dbeafe;color:#1d4ed8"><b>1984년 한국 비준</b><br><span style="font-size:.75em">1985년 조약 공포</span></span>
              </div>
              <div class="sub">구성 — 6부 30조</div>
              <table class="comp-table">
                <tr><th>부</th><th>조항</th><th>내용</th></tr>
                <tr><td>제1부</td><td>제1~6조</td><td>차별 철폐 일반</td></tr>
                <tr><td>제2부</td><td>제7~9조</td><td>시민적·정치적 권리</td></tr>
                <tr><td>제3부</td><td>제10~14조</td><td>경제적·사회적·문화적 권리</td></tr>
                <tr><td>제4부</td><td>제15~16조</td><td>법적 능력, 혼인 및 가정생활</td></tr>
                <tr><td>제5부</td><td>제17~22조</td><td>여성차별철폐위원회 설치·구성</td></tr>
                <tr><td>제6부</td><td>제23~30조</td><td>발효 요건, 협약 개정 절차</td></tr>
              </table>
              <ul class="pts" style="margin-top:8px">
                <li><b>여성폭력철폐선언</b> : <b>1993년</b> 유엔총회 제정</li>
                <li><b>선택의정서</b> : 1999년 제정 → 2000년 발효 → <b>2006년 한국 가입</b></li>
              </ul>
            `
          },
          {
            icon: '🏭', title: '노동 인권 — ILO와 노동권',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">자본주의 vs 사회주의 노동 시각</div>
              <table class="comp-table">
                <tr><th>구분</th><th>자본주의</th><th>사회주의</th></tr>
                <tr><td><b>생산수단</b></td><td><b>사유화</b> (노동의 주체 ≠ 소유의 주체)</td><td><b>사회화</b> (노동의 주체 = 소유의 주체)</td></tr>
                <tr><td><b>평등</b></td><td>정치적 평등 / 경제적 불평등</td><td>정치적 평등 + 경제적 평등</td></tr>
              </table>
              <div class="sub">국제노동기구(ILO)</div>
              <div class="hbox hbox-blue">
                <b>1919년 4월 11일</b> 베르사유 평화조약에 따라 설립<br>
                설립 당시 42개국 → 현재 <b>187개국</b>
              </div>
              <div class="sub">필라델피아 선언(1944) <span class="kichul">⭐</span></div>
              <div class="hbox hbox-blue">
                "<b>노동은 상품이 아니다. 일부의 빈곤은 전체의 번영을 위험하게 한다</b>"<br>
                → 부의 재분배, 연대의 원칙 천명
              </div>
              <div class="sub">ILO 핵심 협약 한국 비준 현황 <span class="kichul">⭐</span></div>
              <table class="comp-table" style="font-size:.8em">
                <tr><th>분야</th><th>협약</th><th>비준</th></tr>
                <tr><td>결사의 자유</td><td>제87호 결사의 자유와 단결권 보장</td><td>○ (2021.4.)</td></tr>
                <tr><td>결사의 자유</td><td>제98호 단결권과 단체교섭권</td><td>○ (2021.4.)</td></tr>
                <tr><td>강제노동 금지</td><td>제29호 강제노동 협약</td><td>○ (2021.4.)</td></tr>
                <tr><td>강제노동 금지</td><td>제105호 강제노동철폐 협약</td><td style="color:#dc2626"><b>× (미비준)</b></td></tr>
                <tr><td>차별금지</td><td>제100호 동등보수 협약</td><td>○ (1997.12.)</td></tr>
                <tr><td>차별금지</td><td>제111호 차별(고용과 직업) 협약</td><td>○ (1998.12.)</td></tr>
                <tr><td>아동노동 금지</td><td>제138호 최저연령 협약</td><td>○ (1999.1.)</td></tr>
                <tr><td>아동노동 금지</td><td>제182호 가혹한 형태의 아동노동</td><td>○ (2021.3.)</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                한국 총 <b>7개</b> 핵심 협약 비준 (<b>제105호</b> 강제노동철폐 협약 미비준)
              </div>
              <div class="sub">세계인권선언 속 노동권 9가지 (제23·24조)</div>
              <ul class="pts" style="font-size:.86em">
                <li>① 노동할 권리 / ② 자유로운 직업 선택 / ③ 공정하고 유리한 노동조건</li>
                <li>④ 실업에 대한 보호 / ⑤ 동일 노동·동일 임금 / ⑥ 자기와 가족에게 유리한 보수</li>
                <li>⑦ <b>노동조합</b>을 결성하고 가입할 권리 / ⑧ 여가시간과 합리적 노동시간 / ⑨ 유급 휴가</li>
              </ul>
            `
          },
          {
            icon: '🏠', title: '노숙인 인권 · 인권의 집짓기',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">노숙인 인권</div>
              <div class="hbox hbox-blue">
                <b>세계주거의 날</b> = 10월 첫째 주 월요일 / "<b>집은 인권</b>"<br>
                세계인권선언 제25조 : 적절한 생활수준을 누릴 권리 (주거 포함)
              </div>
              <div class="sub">2021년 노숙인 실태조사 현황</div>
              <ul class="pts">
                <li>거리 노숙인 : <b>1만 명 초과</b> / <b>수도권</b>에 집중</li>
                <li><b>여성 노숙인 증가</b> 추세</li>
                <li>거리 노숙의 계기 : <b>실직(42.5%)</b> &gt; 사업 실패 &gt; 가족 해체 &gt; 알코올·질병</li>
                <li>서울시 홈리스 인권 실태조사 : <b>88.9%</b>가 주거지원이 필요하다고 응답</li>
              </ul>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⚠️ <b>거리 노숙은 범죄가 아님</b> → 불필요한 단속과 집중 관리는 인권 침해
              </div>
              <div class="sub">인권의 집짓기 — 스웨덴 국민의 집</div>
              <ul class="pts">
                <li><b>페르 알빈 한손 총리</b> : "국가가 훌륭한 가족과 같이 모든 구성원을 차별하지 않는 <b>집</b>이 되어야 한다"</li>
                <li><b>렌-마이드너 모델</b> : 노사협상을 통한 타협 / <b>동일 노동 동일 임금</b> 원칙</li>
                <li><b>스터디 서클</b> : 토론과 타협 문화 형성 → 국민의 집 형성에 역할</li>
              </ul>
            `
          },
          {
            icon: '✅', title: '12강 핵심 요약',
            html: `
              <ul class="star-list">
                <li>여성운동 3단계 : 제1기(참정권·형식적 평등) / 제2기(<b>사적→정치적·실질적 평등</b>) / 제3기(다양성·연대)</li>
                <li><b>올랭프 드 구주</b> : '여성과 여성 시민의 권리 선언' 17개 조항 / "연단에 설 권리" / 1793년 처형</li>
                <li><b>여성차별철폐협약(CEDAW)</b> : 1979년 채택 / 6부 30조 / 한국 <b>1984년 비준</b></li>
                <li><b>ILO</b> : 1919년 베르사유 평화조약으로 설립 / 현재 187개국</li>
                <li><b>필라델피아 선언(1944)</b> : "노동은 상품이 아니다" / 부의 재분배·연대 원칙</li>
                <li>세계인권선언 노동권 9가지 : 제23조·제24조 기반</li>
                <li>ILO 핵심 협약 한국 <b>7개</b> 비준 (제105호 미비준)</li>
                <li><b>세계주거의 날</b> = 10월 첫째 주 월요일 / "집은 인권"</li>
                <li>노숙 거리 원인 1위 : <b>실직(42.5%)</b> / 주거지원 필요 응답 : <b>88.9%</b></li>
                <li><b>국민의 집</b>(한손 총리) / <b>렌-마이드너 모델</b>(동일 노동 동일 임금) / <b>스터디 서클</b></li>
                <li>빵(생존권)과 장미(참정권) : 12강에서는 <b>장미=참정권</b>으로 해석 (10강 장미=품위와 구분)</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '13강', name: '교정복지와 인권 · 시설복지와 인권',
        cards: [
          {
            icon: '⛓️', title: '신체의 자유 — 역사적 흐름',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>시대</th><th>몸의 소유</th></tr>
                <tr><td>중세 봉건제</td><td>군주나 신에게 속함</td></tr>
                <tr><td>자본주의</td><td><b>자신의 소유</b></td></tr>
              </table>
              <div class="sub">신체 자유 관련 주요 역사 문서</div>
              <ul class="pts">
                <li><b>대헌장(마그나카르타, 1215)</b> : 인간의 자연권적 인권 옹호 / 신체를 천부적으로 가짐 주장</li>
                <li><b>인신보호법(1679, 영국)</b> — 헤이비어스 코퍼스(Habeas Corpus)<br>
                  "당신은 신체를 가진다" / 21개 조항 / 부당 구금 시 석방 요구 영장 발부 규정</li>
                <li><b>대한민국 헌법 제12조</b> : 모든 국민은 신체의 자유를 가진다</li>
              </ul>
              <div class="sub">범죄인 처우에 대한 관점</div>
              <table class="comp-table">
                <tr><th>관점</th><th>핵심 내용</th></tr>
                <tr><td><b>복수주의</b></td><td>동해보복 원리 — 범죄자에 대한 보복과 벌 강조</td></tr>
                <tr><td><b>위화주의</b></td><td>처형·화형으로 두려움 유발하여 범죄 예방</td></tr>
                <tr><td><b>교육 개선주의</b></td><td>개선·재사회화 위한 교육·개발 활동 강조 / 인권 존중</td></tr>
                <tr><td><b>과학적 처우</b></td><td>범죄자 특성에 따른 개별적 처우 / 보호관찰제 도입</td></tr>
              </table>
            `
          },
          {
            icon: '🏛️', title: '함무라비 법전 · 판옵티콘 · 푸코',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">함무라비 법전</div>
              <div class="hbox hbox-blue">
                동해보복의 가장 상징적인 법 — <b>"눈에는 눈, 이에는 이"</b><br>
                <b>과잉 보복을 금지</b>하고 폭력과 보복의 악순환을 방지하려는 목적
              </div>
              <div class="sub">미셸 푸코 「감시와 처벌」</div>
              <ul class="pts">
                <li>중세 : <b>신체형</b> 발달 → 군주의 권력 강화·사회 질서 유지 목적</li>
                <li>인식 변화 → 감옥 등장 / 자본주의 발전 → 노동력 활용 + 재사회화 수단으로 감옥 채택</li>
              </ul>
              <div class="sub">교정주의</div>
              <div class="hbox hbox-blue">
                범죄자가 자신의 행위로 인해 자유를 제약받아야 한다고 봄<br>
                <b>레미제라블의 자베르 경감</b> : 범죄자들은 끝까지 추적해서 기필코 감옥에 보내야 한다
              </div>
              <div class="sub">판옵티콘 — 제러미 벤담</div>
              <div class="hbox hbox-blue">
                공리주의 원칙 / 최소 자원으로 최대 이익<br>
                원형 감옥 + 감시탑 + 큰 창문 → 죄인들이 규율을 <b>내면화</b>하여 스스로를 통제
              </div>
              <div class="sub">베카리아 「범죄와 형벌」</div>
              <div class="hbox hbox-blue">
                "<b>형벌의 무게</b>가 범죄를 지속함으로써 얻는 쾌락보다 더 커야 한다"<br>
                → 범죄 재발 예방을 위한 <b>공리주의적</b> 입장
              </div>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                <b>억제이론</b> : 엄격한 처벌이 범죄 예방에 효과적<br>
                BUT 지나치게 가혹한 처벌 → 절망감 → 자포자기 → 범죄의 배움터 → <b>재범률 증가</b>
              </div>
            `
          },
          {
            icon: '🔄', title: '교정복지의 개념과 4가지 모델',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">교정복지 개념</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>협의적</b></td><td>교정 시설 내에서 범죄자의 처우와 적절한 조치를 협의·적용</td></tr>
                <tr><td><b>광의적</b></td><td>범죄자의 사회적 이탈을 개선하고 사회 복귀시키기 위한 법적·사회적 제도 및 프로그램 전반</td></tr>
              </table>
              <div class="sub">교정복지의 4가지 방향 모델</div>
              <table class="comp-table">
                <tr><th>모델</th><th>핵심 내용</th></tr>
                <tr><td><b>개선 모델</b></td><td>종교적·심리적 상담, 직업 훈련으로 사회 복귀 촉진</td></tr>
                <tr><td><b>의료 모델</b></td><td>범죄를 인격 구조·사회화 과정의 결함으로 보고 치료·교화 강조</td></tr>
                <tr><td><b>정의 모델</b></td><td>범죄자를 공정하게 대우 / 교정 제도 자체의 개선에 주목</td></tr>
                <tr><td><b>재통합 모델</b></td><td>상호 신뢰 기반 / 자발적 규율 준수 / 사회 복귀와 지역사회 연계</td></tr>
              </table>
              <div class="badge-row" style="margin-top:8px">
                <span class="badge badge-blue">1971년 미국 아티카 교도소 폭동 — 샤워 1회·휴지 양 증가 요구</span>
              </div>
              <ul class="pts" style="margin-top:6px">
                <li><b>노르웨이 바스토이 교도소</b> : 섬에 위치 / 철장·감시 체계 없음 / 개별 집 생활 / 교화·사회 복귀 중점</li>
              </ul>
              <div class="sub">교정시설의 종류</div>
              <table class="comp-table">
                <tr><th>수용시설</th><th>보호시설</th><th>민간시설</th></tr>
                <tr>
                  <td>교도소(구치소)<br>보호감호소<br>특수교도소</td>
                  <td>보호관찰소<br>소년원<br>소년분류심사원<br>치료감호소</td>
                  <td>갱생보호기관<br>소년보호시설<br>지역사회복지관 및 복지시설</td>
                </tr>
              </table>
              <div class="sub">한국의 교정 현황</div>
              <ul class="pts">
                <li>수감자 수용률 <b>106.9%</b> (2021년 말) — OECD 회원국 중 상위권, 교정 공간 내 밀집</li>
                <li>2016년 8월 부산교도소 : 폭염으로 인한 열사병으로 수용자 <b>2명</b> 사망</li>
              </ul>
            `
          },
          {
            icon: '🏢', title: '시설복지와 인권',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">사회복지시설 법적 정의 (사회복지사업법 제2조)</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>사회복지생활시설</b></td><td>입소하여 거주하는 곳</td></tr>
                <tr><td><b>사회복지이용시설</b></td><td>프로그램을 활용하는 곳</td></tr>
              </table>
              <div class="sub">입소자 인권 보호 — 국가인권위원회법</div>
              <ul class="pts">
                <li><b>제24조</b> : 시설 방문 조사를 통해 인권을 적절히 보호하는지 조사</li>
                <li><b>제31조</b> : 진정권 보장을 통해 입소자들의 인권 침해 방지</li>
              </ul>
              <div class="sub">평가제도 <span class="kichul">⭐</span></div>
              <div class="hbox hbox-blue">
                <b>1998년 도입</b> (사회복지사업법 개정) → 1999년 지표 개발 → 2000년 본격 평가<br>
                <b>최소 3년마다 1회 이상</b> 진행
              </div>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                전체 평균 87.4점 / 가장 열악 = <b>노숙인시설</b> / 가장 우수 = <b>장애인복지관</b>
              </div>
              <div class="sub">사회복지 생활시설의 기능</div>
              <table class="comp-table" style="font-size:.8em">
                <tr><th>기능 구분</th><th>세부 기능</th><th>내용</th></tr>
                <tr><td rowspan="3"><b>기초적 기능</b></td><td>보호적 기능</td><td>일상적 보호, 생활환경 정비</td></tr>
                <tr><td>교육적 기능</td><td>예절지도, 학습지도, 진로지도</td></tr>
                <tr><td>전문적 기능</td><td>치료, 교육, 훈련, 자립지원</td></tr>
                <tr><td rowspan="2"><b>고유 기능</b></td><td>문화적 기능</td><td>문화활동, 사회참가, 지역교류</td></tr>
                <tr><td>변호적 기능</td><td>의사전달, 친권대행, 후견</td></tr>
                <tr><td rowspan="2"><b>파생적 기능</b></td><td>조정개발 기능</td><td>계발활동, 연락조정, 네트워크화</td></tr>
                <tr><td>긴급단기지원</td><td>일시보호, 단기입소</td></tr>
              </table>
              <div class="sub">사회복지시설 운영 부처</div>
              <ul class="pts">
                <li><b>보건복지부</b> : 노인복지시설, 아동복지시설, 장애인복지시설, 정신건강증진시설, 노숙인시설, 사회복지관, 지역자활센터</li>
                <li><b>질병관리청</b> : 결핵 및 한센 시설</li>
                <li><b>여성가족부</b> : 여성, 청소년, 아동, 다문화가족, 건강가정지원센터</li>
              </ul>
            `
          },
          {
            icon: '🛡️', title: '시설 내 7대 인권',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>권리</th><th>핵심 내용</th></tr>
                <tr><td><b>평등권</b></td><td>장애 유형·연령·성별에 따른 차별 없이 개인으로 존중</td></tr>
                <tr><td><b>생존권</b></td><td>응급 치료·구급품 준비 / 화재 대응 장비 / 신체적·정신적 학대 금지</td></tr>
                <tr><td><b>자유권</b></td><td>사생활 보호, 개인 결정권, 종교적 자유, 입·퇴소의 자유, 표현의 자유</td></tr>
                <tr><td><b>사회권</b></td><td>가족권, 교육권, 노동권·경제권, 사회보장권</td></tr>
                <tr><td><b>정치권</b></td><td>투표 환경 지원 (부재자 투표, 이동 지원)</td></tr>
                <tr><td><b>문화권</b></td><td>다양한 문화 프로그램·여가 활동 환경 제공</td></tr>
                <tr><td><b>법절차적 권리</b></td><td>부당한 대우 해결 방안 마련 / 진정함 설치·모니터링</td></tr>
              </table>
            `
          },
          {
            icon: '✅', title: '13강 핵심 요약',
            html: `
              <ul class="star-list">
                <li><b>헤이비어스 코퍼스</b> : 영국 1679년 인신보호법 / "당신은 신체를 가진다" / 21개 조항</li>
                <li><b>함무라비 법전</b> : "눈에는 눈, 이에는 이" → 동해보복 / 과잉 보복 금지 목적</li>
                <li><b>판옵티콘</b> : 벤담 / 원형 감옥 / 스스로를 통제하게 만드는 시스템</li>
                <li><b>푸코</b> 「감시와 처벌」 : 중세 신체형 → 자본주의와 함께 감옥으로 전환</li>
                <li><b>베카리아</b> 「범죄와 형벌」 : 형벌의 무게 &gt; 쾌락 / 공리주의적 억제</li>
                <li>교정복지 4모델 : <b>개선·의료·정의·재통합</b></li>
                <li><b>노르웨이 바스토이 교도소</b> : 철장 없음 / 교화·사회 복귀 중점 모델</li>
                <li>사회복지시설 평가제도 : <b>1998년 도입</b> / <b>최소 3년마다 1회</b> 이상</li>
                <li>가장 열악 = <b>노숙인시설</b> / 가장 우수 = <b>장애인복지관</b></li>
                <li>시설 내 7대 권리 : <b>평등권·생존권·자유권·사회권·정치권·문화권·법절차적 권리</b></li>
                <li>국가인권위원회법 <b>제24조</b>(방문 조사) / <b>제31조</b>(진정권 보장)</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '14강', name: '지구화와 인권',
        cards: [
          {
            icon: '🌐', title: '지구화와 인권 — 두 가지 관점',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">자본주의 생산 양식의 차이</div>
              <table class="comp-table">
                <tr><th>구분</th><th>화폐·상품의 역할</th></tr>
                <tr><td>자본주의 이전</td><td>상품 = 교환의 도구 / 필요에 따라 생산</td></tr>
                <tr><td><b>자본주의</b></td><td>상품 = 이윤 창출의 수단 / 이윤 추구 위해 <b>끊임없이</b> 생산</td></tr>
              </table>
              <div class="sub">세계화의 두 관점 <span class="kichul">⭐</span></div>
              <table class="comp-table">
                <tr><th>관점</th><th>이론</th><th>핵심 주장</th></tr>
                <tr>
                  <td><b>긍정</b></td>
                  <td><b>업그레이드 이론</b></td>
                  <td>세계화 → 노동력 경쟁력 향상 → 부 창출 → <b>낙수 효과</b> → 지구촌 경제 발전</td>
                </tr>
                <tr>
                  <td><b>부정</b></td>
                  <td><b>바닥을 향한 경주 이론</b></td>
                  <td>선진국이 저개발국 착취 → 불평등·양극화 → 환경 파괴·저임금·비정규직·노예 노동</td>
                </tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                <b>피터 고완</b> : "세계화란 한 나라의 정치경제를 중심부 나라의 상업·기업·금융·투자 기관에 개방하고,
                그 나라의 국가 정책을 워싱턴(IMF, 세계은행)의 결정에 <b>종속</b>시키는 것"
              </div>
              <div class="sub">세계화 vs 제국주의</div>
              <table class="comp-table">
                <tr><th>구분</th><th>핵심</th></tr>
                <tr><td><b>세계화</b></td><td>국가 간 상호 의존성, 유사한 경제 특성, 상호 교류를 통한 <b>공통 이익</b> 강조</td></tr>
                <tr><td><b>제국주의</b></td><td>제국주의 국가·다국적 기업·은행들이 저개발 국가와 노동자를 <b>지배하고 착취</b></td></tr>
              </table>
            `
          },
          {
            icon: '🌡️', title: '기후위기와 환경 인권',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>구분</th><th>내용</th></tr>
                <tr>
                  <td><b>기후변화</b></td>
                  <td><b>알렉산더 폰 훔볼트</b>가 최초 사용 / 19세기 초 인류 행위로 지구 황폐화 경고</td>
                </tr>
                <tr>
                  <td><b>기후위기</b></td>
                  <td>가디언 편집국장 <b>캐서린 바이너</b>가 2019년 사용 / 자연적+인간 활동에 의한 기후 변화 포함</td>
                </tr>
              </table>
              <div class="sub">기후 위기 사례</div>
              <ul class="pts">
                <li>2022년 파키스탄 홍수 → 국토 <b>1/3 침수</b></li>
                <li>2023년 아프리카의 뿔(소말리아·에티오피아·케냐) → <b>40년 만에 최악의 가뭄</b></li>
                <li>2022~2023년 유럽 폭염·산불 → 온도 <b>2도 상승</b></li>
                <li>기후 위기의 주요 원인 : <b>지구 온난화</b> (화학 연료 탄소 배출 + 자본주의의 무분별한 개발)</li>
              </ul>
              <div class="sub">환경 난민 · 난민 · 이주민 문제</div>
              <ul class="pts">
                <li><b>환경 난민</b> : 가뭄·홍수·해일 등 자연재해 및 환경 파괴로 발생 / <b>키리바시</b>(뉴질랜드 근처 섬나라) = 해수면 상승으로 기후 난민 문제 경험</li>
                <li><b>난민 문제</b> : 2011년 시리아 내전 / 2022년 우크라이나 전쟁 / 현재 <b>세계 인구 100명 중 1명은 난민</b></li>
                <li><b>이주민 문제</b> : 세계화 → 노동 이주 촉발 → 불법 체류자·외국인 범죄자로 인식 → 차별과 혐오 / <b>연민과 인권적 관점</b>으로 바라봐야 함</li>
              </ul>
              <div class="sub">환경권 <span class="kichul">⭐</span></div>
              <div class="hbox hbox-blue">
                <b>대한민국 헌법 제35조 제1항</b><br>
                "모든 국민은 <b>건강하고 쾌적한 환경</b>에서 생활할 권리를 가지며, 국가와 국민은 <b>환경보전</b>을 위해 노력하여야 한다"
              </div>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                국민의 4대 의무 + <b>환경보전의 의무</b> (교육·납세·근로·국방 + 환경보전)
              </div>
            `
          },
          {
            icon: '⚡', title: '적극적 평등 실현 조치 · 프리카리아트',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">적극적 평등 실현 조치</div>
              <div class="hbox hbox-blue">
                차별받는 소수자들의 인권 실현을 위한 <b>결과적 평등</b> 실현 정책<br>
                특정 집단 대상 / 해당 집단의 평등이 실현되면 <b>종료되는 잠정적 정책</b>
              </div>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>부정적 견해</th><th>반박</th></tr>
                <tr><td>기회의 균등 원칙에 반한다</td><td>조건부 평등이 실현되어야 진정한 기회의 평등 달성</td></tr>
                <tr><td>비소수 집단도 피해자 → 역차별</td><td>소수 집단의 차별은 개인이 아닌 '집단'으로 인한 것</td></tr>
                <tr><td>과거 차별 혜택으로 후세 다수 희생</td><td>다수 집단도 과거 차별로 직간접적 혜택을 받은 측면 있음</td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⚠️ 적극적 평등 실현 조치 = <b>역차별이 아니라</b> 인간 존엄의 지위 평등을 위한 <b>기본적인 인권 실현 조치</b>
              </div>
              <div class="sub">프리카리아트(Precariat) <span class="kichul">⭐</span></div>
              <div class="hbox hbox-blue">
                <b>프리카리오</b>(불안정한) + <b>프롤레타리아</b>(노동자)<br>
                양극화된 사회에서 착취된 <b>불안정한 노동자</b> / 돌진적 근대화에서 착취된 인간의 모습
              </div>
            `
          },
          {
            icon: '⚠️', title: '울리히 벡 · 자본주의의 상징들',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">울리히 벡 「위험사회」</div>
              <div class="hbox hbox-blue">
                위험은 모두가 평등하게 노출되는 <b>민주적 특성</b> → 그러나 대응은 <b>계급적</b><br>
                <b>조직화된 무책임성</b> : 책임 주체를 찾아내기 어려워 자본주의의 무한질주가 계속됨
              </div>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — 위험사회 저술 + 위험의 민주적 특성·계급적 대응 불평등 주장 = <b>울리히 벡</b>
              </div>
              <div class="sub">자본주의의 부정적 모습 — 3가지 상징</div>
              <table class="comp-table">
                <tr><th>상징</th><th>의미</th></tr>
                <tr><td><b>악마의 맷돌</b></td><td>자본주의는 모든 것을 갈아버리는 존재</td></tr>
                <tr><td><b>프로크루스테스의 침대</b></td><td>경쟁이 심화된 사회에서 인간은 끊임없이 사회 구조에 자신을 맞추어야 함</td></tr>
                <tr><td><b>키클롭스 괴물</b></td><td>GDP 등 경제 성장률만 추구하는 <b>돌진적 근대화</b>의 모습</td></tr>
              </table>
              <div class="sub">애벌레 경제학</div>
              <ul class="pts">
                <li>자본주의가 모든 것을 소모하는 것을 상징 — 자연·노동의 <b>상품화</b> → 환경 파괴 + 인간 노동 착취</li>
              </ul>
            `
          },
          {
            icon: '🤝', title: '아리스토텔레스의 우정 · 실천 방법',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">아리스토텔레스의 우정</div>
              <ul class="pts">
                <li>인간의 최고 목적 = <b>행복</b> → 행복 추구에 <b>우정</b>이 필요</li>
                <li>우정의 조건 : 서로 호의 + <b>상호 인정 + 평등한 관계</b></li>
                <li>인권이 존중받는 공동체를 위해 <b>사회권(먹고사니즘)</b>이 구축되어야 함</li>
                <li>사회권은 인간 지위를 평등하게 함 → <b>좋은 우정의 기반</b></li>
              </ul>
              <div class="sub">공동체를 위한 두 가지 사회복지 실천 방법 <span class="kichul">⭐</span></div>
              <table class="comp-table" style="font-size:.82em">
                <tr><th>구분</th><th>잔여적 실천</th><th>제도적 실천</th></tr>
                <tr><td><b>공감</b></td><td>정서적 공감</td><td><b>사회적 공감</b></td></tr>
                <tr><td><b>지지</b></td><td>정서적 지지</td><td><b>사회적 지지</b></td></tr>
                <tr><td><b>자각</b></td><td>자기자각 상담</td><td><b>비판적 자각, 역량 강화</b></td></tr>
                <tr><td><b>실천</b></td><td>가족치료, 관계</td><td><b>옹호</b></td></tr>
                <tr><td><b>방법</b></td><td>기술, 훈련, 직접적 원조</td><td>사회교육</td></tr>
              </table>
            `
          },
          {
            icon: '✅', title: '14강 핵심 요약',
            html: `
              <ul class="star-list">
                <li><b>업그레이드 이론</b> = 세계화 긍정 (낙수효과) / <b>바닥을 향한 경주 이론</b> = 세계화 부정 (착취·불평등)</li>
                <li><b>기후변화</b> = 알렉산더 폰 훔볼트 / <b>기후위기</b> = 2019년 가디언 캐서린 바이너</li>
                <li>파키스탄 홍수 → 국토 <b>1/3 침수</b> / 아프리카의 뿔 → <b>40년 만에 최악의 가뭄</b></li>
                <li><b>키리바시</b> = 해수면 상승으로 기후 난민 문제 경험한 섬나라</li>
                <li>헌법 제35조 1항 = <b>환경권</b> + 환경보전의 의무</li>
                <li>적극적 평등 실현 조치 = <b>역차별 ✕</b> → 인간 존엄 지위 평등을 위한 인권 실현 조치</li>
                <li><b>프리카리아트</b> = 불안정(프리카리오) + 노동자(프롤레타리아) → 불안정한 노동자</li>
                <li><b>울리히 벡</b> 「위험사회」 : 위험은 민주적(평등 노출) + 대응은 계급적 / <b>조직화된 무책임성</b></li>
                <li>자본주의 3대 상징 : <b>악마의 맷돌 / 프로크루스테스의 침대 / 키클롭스 괴물</b></li>
                <li><b>아리스토텔레스</b> : 행복 추구에 우정 필요 → 사회권 기반 좋은 공동체</li>
                <li>잔여적 실천(정서적 공감·개인 적응) vs 제도적 실천(<b>사회적 공감·비판적 자각·옹호</b>)</li>
              </ul>
            `
          }
        ]
      },
      {
        num: '15강', name: '인권의 미래와 실천',
        cards: [
          {
            icon: '🧬', title: '인권의 역사와 이념별 인권 인식',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">인간과 동물의 차이</div>
              <table class="comp-table">
                <tr><th>구분</th><th>동물</th><th>인간</th></tr>
                <tr><td><b>삶의 목표</b></td><td>생존</td><td><b>실존</b></td></tr>
                <tr><td><b>역사</b></td><td>탈역사적 (오늘=내일)</td><td>역사적 존재 (오늘≠내일)</td></tr>
                <tr><td><b>행위의 목표</b></td><td>적응과 물리적 필요 충족</td><td><b>창조와 재창조</b></td></tr>
              </table>
              <div class="sub">역사 속 '인간'과 '비인간' <span class="kichul">⭐</span></div>
              <table class="comp-table">
                <tr><th>시대</th><th>인간(권리 있음)</th><th>비인간(권리 없음)</th><th>인정된 권리</th></tr>
                <tr><td><b>봉건제</b></td><td>귀족과 영주</td><td>농노</td><td>신분과 점유권</td></tr>
                <tr><td><b>이행기·근대</b></td><td>부르주아지</td><td>나머지</td><td>자유권·재산권</td></tr>
                <tr><td><b>복지국가</b></td><td><b>시민</b></td><td>—</td><td>시민권 (사회권 포함)</td></tr>
              </table>
              <div class="hbox hbox-blue" style="margin-top:8px">
                인권의 역사 = <b>비인간으로 취급당했던 사람들이 인간의 지위를 얻기 위한 투쟁의 역사</b>
              </div>
              <div class="sub">이념별 인권 인식 비교 <span class="kichul">⭐</span></div>
              <table class="comp-table" style="font-size:.82em">
                <tr><th>구분</th><th>자유주의</th><th>사회주의</th><th>사회민주주의</th></tr>
                <tr><td><b>인간</b></td><td>이기적인 개인</td><td>계급 속의 개인</td><td>자유로운 개인</td></tr>
                <tr><td><b>권리</b></td><td>자유권</td><td>자유권·사회권</td><td>자유권·사회권</td></tr>
                <tr><td><b>자유</b></td><td>국가로부터의 자유</td><td>일하지 않을 권리</td><td><b>국가에로의 자유</b></td></tr>
                <tr><td><b>자본주의</b></td><td>기회의 평등·적응</td><td><b>철폐</b></td><td>조건의 평등·수정</td></tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — 자본주의를 <b>철폐</b>해야 한다고 보는 이념 = <b>사회주의</b><br>
                (자유주의·사회민주주의 → 자본주의 틀 안에서 수정 또는 적응)
              </div>
            `
          },
          {
            icon: '🌿', title: '인권의 미래 — 사회질서·국제질서·환경권',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">세계인권선언 제28조</div>
              <div class="hbox hbox-blue">
                "모든 사람은 이 선언에 규정된 권리와 자유가 완전히 실현될 수 있도록 <b>사회적·국제적 질서에 대한 권리</b>를 가진다"<br>
                <span style="font-size:.87em"><b>사회질서</b> = 민주주의와 복지 / <b>국제질서</b> = 평화</span>
              </div>
              <div class="sub">인류세와 환경권 <span class="kichul">⭐</span></div>
              <div class="hbox hbox-blue" style="font-size:.88em;margin-bottom:6px">
                <b>인류세</b> : 인간의 활동이 지구의 기후와 환경에 영향을 미치고 <b>지구를 변화시키는 시대</b>
              </div>
              <table class="comp-table">
                <tr><th>연도</th><th>사건</th><th>의의</th></tr>
                <tr>
                  <td><b>1972년</b></td>
                  <td>스톡홀름 유엔환경회의</td>
                  <td>환경 문제를 국제사회 <b>최우선 과제</b>로 내세운 <b>최초의 국제회의</b><br>→ 환경권의 발판 마련</td>
                </tr>
                <tr>
                  <td><b>2022년</b></td>
                  <td>유엔총회 결의안 채택</td>
                  <td>환경권이 <b>인간의 보편적 권리</b>로 공식 지위 인정<br>(찬성 161표, 기권 8표)</td>
                </tr>
              </table>
              <div class="hbox hbox-red" style="margin-top:6px">
                ⭐ 기출 — 환경 문제를 국제사회 최우선 과제로 내세운 최초의 국제회의<br>
                = <b>1972년 스톡홀름 유엔환경회의</b>
              </div>
              <div class="hbox hbox-blue" style="margin-top:6px">
                <b>대한민국 헌법 제35조 제1항</b><br>
                "모든 국민은 <b>건강하고 쾌적한 환경</b>에서 생활할 권리를 가지며, 국가와 국민은 <b>환경보전</b>을 위하여 노력하여야 한다"
              </div>
            `
          },
          {
            icon: '🌱', title: '파울로 프레이리 — 인간화와 비인간화',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="hbox hbox-blue" style="margin-top:6px">
                <b>파울로 프레이리</b> : 인간화의 길 = <b>의사소통</b>에 중점<br>
                인간은 재배와 사육의 대상이 아닌 <b>창조와 재창조</b>의 존재
              </div>
              <table class="comp-table" style="margin-top:8px">
                <tr><th>구분</th><th>비인간화</th><th>인간화</th></tr>
                <tr><td><b>교육 방식</b></td><td>설명식 교육 (은행저축식)</td><td><b>의사소통식 교육</b> (문제제기식)</td></tr>
                <tr><td><b>관계</b></td><td>지시와 명령 (권위주의)</td><td><b>사랑의 대화</b> (연대)</td></tr>
                <tr><td><b>주체</b></td><td>교사의 학생들 (of, for)</td><td><b>교육자들과 학생들</b> (with)</td></tr>
                <tr><td><b>사랑의 형태</b></td><td><b>네크로필리</b> (죽음·사물 지향)</td><td><b>바이오필리</b> (생명 지향)</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:8px">
                ⚠️ 혼동 주의<br>
                <b>네크로필리</b> = 사디즘적 사랑, 죽음·사물 지향 → <b>비인간화</b><br>
                <b>바이오필리</b> = 생명체적 사랑, 생명 지향 → <b>인간화</b>
              </div>
            `
          },
          {
            icon: '💬', title: '공감 능력과 인권 실천',
            html: `
              <span class="kichul">⭐ 기출</span>
              <div class="sub" style="margin-top:6px">린 헌트 — 공감과 인권</div>
              <div class="hbox hbox-blue">
                인권은 <b>감정과 공감으로 가득한 상상</b> 속에서 자라남<br>
                영화·드라마·소설을 통해 인물들과 자신을 동일시함으로써 <b>평등을 배울 수 있다</b>
              </div>
              <div class="sub">랑시에르 — 치안과 정치 <span class="kichul">⭐</span></div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>치안</b></td><td>지배자들에 의한 질서와 규범 행위</td></tr>
                <tr><td><b>정치</b></td><td>치안의 세계에서 자기 몫이 없는 자들이 <b>평등을 주장</b>하며 체제를 변화시키려는 행위</td></tr>
              </table>
              <div class="hbox hbox-yellow" style="margin-top:6px">
                타인의 정서에 공감하는 것은 <b>정치적인 것</b><br>
                정치적 접근이 발전하지 못한 이유 = <b>신자유주의적 사고와 구조의 영향</b><br>
                → 신자유주의 : 개인을 <b>기업가적 주체</b>로 인식 → 비용 최소화·효율성 극대화 → 타인을 경쟁 대상으로 바라봄
              </div>
              <div class="sub">호모 폴리티쿠스 <span class="kichul">⭐</span></div>
              <div class="hbox hbox-blue">
                정치적 관점에서 <b>인권을 실현하는 존재</b><br>
                인권 실현 = <b>집합적인 활동</b>을 통해 이루어짐<br>
                <b>호모 폴리티쿠스적 정체성</b> = 인간화의 길
              </div>
              <div class="sub">세상 읽기 vs 세상의 이름 짓기</div>
              <table class="comp-table">
                <tr><th>구분</th><th>내용</th></tr>
                <tr><td><b>세상 읽기</b></td><td>다양한 사회적 억압과 권력 구조를 인식하고 분석</td></tr>
                <tr><td><b>세상의 이름 짓기</b></td><td>토론·토의·공동의견 형성 → 억압과 불평등을 사회적 이슈로 제기 → <b>정치적 행동</b>으로 전환</td></tr>
              </table>
            `
          },
          {
            icon: '📚', title: '설명식 교육 vs 의사소통식 교육',
            html: `
              <span class="kichul">⭐ 기출</span>
              <table class="comp-table" style="margin-top:6px">
                <tr><th>범주</th><th>설명식 교육</th><th>의사소통식 교육</th></tr>
                <tr><td><b>현실 인식</b></td><td>숙명적으로 인식</td><td><b>하나의 문제로서 인식</b></td></tr>
                <tr><td><b>인간 이해</b></td><td>대상·물체·네크로필리·소유</td><td><b>주체·바이오필리·관계·소통</b></td></tr>
                <tr><td><b>목적</b></td><td>침묵의 문화 지속, 지배의 영속</td><td>인간 존재 자각, 자유 실천, 비판적 개입</td></tr>
                <tr><td><b>잘 교육받은 인간</b></td><td><b>순응하는 적응된 인간</b></td><td><b>비판적 사고자</b></td></tr>
                <tr><td><b>교육자의 역할</b></td><td>설교, 정보 주입</td><td><b>대화, 의사소통</b></td></tr>
                <tr><td><b>교사-학생 관계</b></td><td>교육자(주체) ↔ 피교육자(대상)</td><td><b>교사들-학생들 (공동탐구자)</b></td></tr>
              </table>
              <div class="badge-row" style="margin-top:8px">
                <span class="badge badge-red">설명식 = 은행저축식 교육 = 비인간화</span>
                <span class="badge badge-green">의사소통식 = 문제제기식 교육 = 인간화</span>
              </div>
            `
          },
          {
            icon: '✅', title: '15강 핵심 요약',
            html: `
              <ul class="star-list">
                <li>인권의 역사 = <b>비인간으로 취급당한 사람들이 인간 지위를 얻기 위한 투쟁의 역사</b></li>
                <li>봉건제(귀족↔농노) → 근대(부르주아지↔나머지) → 복지국가(<b>시민</b>)</li>
                <li><b>사회주의</b> = 자본주의 철폐 / <b>사회민주주의</b> = 수정·조건의 평등 / <b>자유주의</b> = 기회의 평등·적응</li>
                <li><b>세계인권선언 제28조</b> : 사회질서=복지·민주주의 / 국제질서=평화</li>
                <li><b>1972년 스톡홀름 유엔환경회의</b> = 환경권 발판 / <b>2022년 유엔결의안</b> = 환경권 보편적 권리</li>
                <li><b>파울로 프레이리</b> : 인간화 = <b>의사소통식 교육(문제제기식)</b> / 비인간화 = 설명식 교육(은행저축식)</li>
                <li><b>네크로필리</b> = 사물·죽음 지향 (비인간화) / <b>바이오필리</b> = 생명 지향 (인간화)</li>
                <li><b>린 헌트</b> : 인권은 감정과 공감 속에서 자람 → 소설·영화 통해 평등을 배울 수 있다</li>
                <li><b>랑시에르</b> : 치안(지배자의 질서) vs <b>정치</b>(배제된 자들의 평등 요구) — 공감은 정치적인 것</li>
                <li><b>호모 폴리티쿠스</b> = 정치적 관점에서 인권을 실현하는 존재 → 집합적 활동을 통해 실현</li>
                <li>설명식 교육 = 순응하는 인간 / <b>의사소통식 교육 = 비판적 사고자</b> (공동탐구자 관계)</li>
                <li>인간화의 길 = <b>세상 읽기 + 세상의 이름 짓기</b> → 의사소통 → 정치적 행동 → 인권 실천</li>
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
    "id": "hr_ch1_q1",
    "chapter": 1,
    "question": "인권에 대한 설명에 해당하는 것은?",
    "options": [
      "국가는 인권을 빼앗을 수 있다.",
      "인권은 자연권적 권리에 속한다.",
      "인권은 국민국가에 속한 사람만 누릴 수 있다.",
      "인권은 성인이 된 후에 누릴 수 있는 권리이다."
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 2번 인권은 자연권적 권리에 속한다.】 인권은 인간이라는 단 한가지 사실만으로 가질 수 있는 기본적 권리인 인권은 자연권에 속하며 국가나 권력도 이를 빼앗을 수는 없다."
  },
  {
    "id": "hr_ch1_q2",
    "chapter": 1,
    "question": "인권에서 권리(rights)의 의미를 설명한 것이 아닌 것은?",
    "options": [
      "권리는 옳음의 의미를 담고 있다.",
      "권리는 마땅히 요구할 수 있는 자격이다.",
      "권리는 특정 이익을 말한다.",
      "권리는 정당하다는 의미를 담고 있다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  권리는 특정 이익을 말한다.】 권리는 정당하고 옳다는 의미와 마땅히 요구할 수 있는 자격이라는 의미를 가지고 있다. 이러한 권리의 의미는 특정한 개인과 집단의 이익을 말하는 것은 아니다."
  },
  {
    "id": "hr_ch1_q3",
    "chapter": 1,
    "question": "근대이전에 천부인권에 대한 논의가 잘 나타난 소포클레스의 비극은?",
    "options": [
      "오디푸스",
      "안티고네",
      "햄릿",
      "로미오와 줄리엣"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  안티고네】 안티고네는 소포클레스의 비극으로 자연법 사상의 출발을 알리는 작품이다. 안티고네가 반란군으로 몰려 시신조차 치우지 못하게 하는 자신의 오빠의 시신을 묻으며 주장했던 것이 자연법은 실정법(왕의 법)에 앞선다는 것이다."
  },
  {
    "id": "hr_ch1_q4",
    "chapter": 1,
    "question": "인권의 특성 중 국적과 신분과 상관없이 모든 인간이 누릴 수 있는 권리를 나타내는 특성에 해당하는 것은?",
    "options": [
      "보편성",
      "상호불가분성",
      "상호의존성",
      "상호연관성"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  보편성】 인권의 보편성은 국적와 신분과 상관없이 모든 인간이 누릴 수 있는 권리로 ‘태어날 때부터 동등한 존엄의 보장(세계인권선언의 정신)’을 의미한다."
  },
  {
    "id": "hr_ch1_q5",
    "chapter": 1,
    "question": "‘human right'이라는 용어를 언급하여 성별이나 차별없는 단어로 대체될 수 있도록 한 인물은?",
    "options": [
      "토머스 페인",
      "데이비드 소로",
      "프랭클린 루스벨트",
      "에마뉘엘 조제프 시에예스"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  데이비드 소로】 데이비드 소로(1817-1862)는 '시민 불복종(1849년)'에서 'human'이라는 용어를 사용하여 성별이나 차별 없는 중립적 의미를 지닌 단어로 사용하였다. 반면 토머스 페인(1791)이 쓴 '인권(Rights of Man)'에서의 'man'은 그 당시 남성 중심 사회임을 보여주는 용어였다. Human Rights라는 용어는 이후 2차 세계대전 후 유엔헌장과 1948년 세계인권선언에서 공식적으로 구체화되었다."
  },
  {
    "id": "hr_ch1_q6",
    "chapter": 1,
    "question": "인권에서 권리의 의미를 설명한 것이 아닌 것은?",
    "options": [
      "인간답게 살기 위해 요구할 수 있는 자유와 서비스를 말한다",
      "권리는 옳다는 의미와 마땅히 요구할 수 있는 자격이다",
      "권리는 개인의 이권을 말한다",
      "권리는 도덕적으로 올바른 것이라는 의미가 있다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  권리는 개인의 이권을 말한다】 권리(rights)는 정당하고 옳으며 마땅히 요구할 수 있는 자격을 가진다는 의미를 포함한다. 아리스토텔레스의 '옳은 것(right)'은 국가 전체와 시민의 공동이익에 도움이 되는 것이다. 따라서 권리는 특정 개인의 이권(이익)을 말하는 것이 아니라 정당하고 옳다는 의미를 내포하며, 인간답게 살기 위해 요구할 수 있는 자유와 서비스를 말한다."
  },
  {
    "id": "hr_ch1_q7",
    "chapter": 1,
    "question": "[소포클레스의 비극중 안티고네의] 주장으로 적절할 것은?",
    "options": [
      "실정법은 자연법에 우선한다.",
      "자연법과 실정법은 항상 일치한다",
      "실정법에 따라야 한다",
      "자연법은 실정법에 우선한다."
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 자연법은 실정법에 우선한다.】 소포클레스의 비극 '안티고네'에서 크레온 왕은 반란군인 안티고네의 오빠 폴리니케스의 시신을 묻지 못하게 하는 법을 공포하였다. 안티고네는 이를 어기고 오빠의 시신을 묻었다. 크레온이 '네가 감히 법을 어겼단 말이냐?'고 묻자 안티고네는 '네, 그러나 그 법은 신이 내리신 것이 아닙니다. 저는 확고한 하늘의 법이 있다고 믿습니다'라고 답하였다. 이처럼 안티고네는 신이 정한 자연법이 왕의 실정법보다 우선한다고 주장하였다."
  },
  {
    "id": "hr_ch1_q8",
    "chapter": 1,
    "question": "인권의 특성중 다음내용에 해당하는 것은?\n하나의 권리실현이 전체적 또는 부분적으로 다른 권리의 실현에 영향을 받음.",
    "options": [
      "보편성",
      "불가분성",
      "상호의존성",
      "상호연관성"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  상호의존성, ④번  상호의존성 】 ③은 하나의 권리 실현이 다른 권리의 실현과 긴밀히 연결되어 서로 영향을 주고받는 ‘상호의존성’이다. 예를 들어 교육을 받을 권리(사회권)가 실현되어야 자신의 정치적 견해를 올바르게 표현할 권리(자유권)도 온전히 보장될 수 있다는 논리다. 국제 인권 규범상 상호의존성과 상호연관성(④)은 하나의 짝처럼 쓰이는데, 질문의 문구는 유엔 인권 고등판무관실(OHCHR)의 정의에 따라 두 용어 모두를 지칭할 수 있으나 문제의 답안 구성상 3번이 주로 정답으로 채택된다. ① 보편성은 모든 사람이 누리는 권리임을, ② 불가분성은 인권을 쪼개거나 우선순위를 둘 수 없음을 의미한다.."
  },
  {
    "id": "hr_ch2_q1",
    "chapter": 2,
    "question": "중세는 신중심의 사회로 교황의 권력이 왕의 권력보다를 높다는 것을 보여준 사건은?",
    "options": [
      "카이사르의 굴욕",
      "카노사의 굴욕",
      "카노사의 유수",
      "바빌론 유수"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  카노사의 굴욕】 카노사의 굴욕은 교회 성직자 임명권을 둘러싼 독일왕과 교황의 대립으로 발생한 사건이다. 개혁적인 교황 그레고리오 7세는 강력한 교회 개혁과 펼쳤는데 그 중세속 군주가 관습적으로 가지고 있던 성직자 임명권을 다시 교회로 가져오려 시도하였다. 독일왕 하인리히 4세는 이에 반발하였고 교황은 그를 파문하였다. 그를 돕는 귀족이나 사제도 파문하겠다고 경고함으로써 많은 귀족들이 독일왕에게 등을 돌렸다. 이에 하인리히 4세는 교황에게 용서를 구하게 되는데 하인리히가 교황을 만나기 위해 이탈리아 북부의 카노사 성으로 가서 용서를 구한 사건이다. 1077년 1월 28일 교황은 고해복을 입고 금식하는 하인리히 4세를 용서하고 파문은 종결되었다. 이는 교황권력이 황제권력보다 우위에 서게 되는 상징적인 사건이다."
  },
  {
    "id": "hr_ch2_q2",
    "chapter": 2,
    "question": "십자군 전쟁으로 인한 정치적 영향이 아닌 것은?",
    "options": [
      "교황권이 쇠퇴하였다.",
      "중앙집권화가 이루어졌다.",
      "왕권의 신장을 가져왔다.",
      "영주와 기사세력이 득세하였다."
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 영주와 기사세력이 득세하였다.】 십자군 전쟁이 실패하면서 로마 교황권의 지도력은 약화되었다. 교황을 지지하던 영주와 기사세력이 전쟁으로 몰락하면서 교황권의 쇠퇴가 이어졌고 이는 왕권의 신장을 가져왔다. 아비뇽 유수가 대표적인 왕권 신장사례이다. 이러한 왕의 권력강화는 절대왕정 체제로의 이행으로 이어졌고, 중앙집권화와 봉건제 폐지에 영향을 미쳤다."
  },
  {
    "id": "hr_ch2_q3",
    "chapter": 2,
    "question": "십자군 전쟁이후 그리스와 로마의 학문과 예술을 수용한 문화로 신중심의 세계관을 무너뜨리는데 영향을 준 것은?",
    "options": [
      "바로크 문화",
      "낭만주의 문화",
      "르네상스 문화",
      "비잔틴 문화"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  르네상스 문화】 14세기 말부터 고대 그리스와 로마의 학문과 예수을 수용해 인간 중심의 문화가 크게 발전했다. 문예 부흥의 르네상스 문화는 신이 중심이 된 세계관을 무너뜨리는 데 크게 기여했다."
  },
  {
    "id": "hr_ch2_q4",
    "chapter": 2,
    "question": "사회계약설에 해당하는 철학자가 아닌 것은?",
    "options": [
      "아우구스티누스",
      "루소",
      "로크",
      "홉스"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  아우구스티누스】 근대 인간관 형성에 영향을 미친 이들은 사회계약설을 주장한 홉스, 로크, 루소이다. 이들은 국가는 선험적으로 또는 초인간적으로 주어진 것이 아니라 정치 공동체의 구성원인 시민이 자율적으로 선택하여 계약을 맺은 것으로 봤다. 아우구스티누스는 4세기 신학자로 중세의 스콜라 학풍에 지대한 영향을 미친 철학자이다."
  },
  {
    "id": "hr_ch2_q5",
    "chapter": 2,
    "question": "하인리히 4세와 그레고리우스 7세간의 갈등으로 일어난 사건으로 세속권력이 교회의 권력에 굴복했음을 상징하는 것은?",
    "options": [
      "카이사르의 굴욕",
      "카노사의 굴욕",
      "카노사의 유수",
      "아비뇽유수"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  카노사의 굴욕】 카노사의 굴욕은 1077년 1월 28일, 신성로마제국의 하인리히 4세가 자신을 파문한 교황 그레고리오 7세를 만나기 위해 이탈리아 북부의 카노사성으로 가서 용서를 구한 사건이다. 이는 세속 권력인 황제가 종교 권력인 교황에게 굴복하였음을 보여주는 상징적 사건으로, 중세 유럽에서 교황의 권력이 왕의 권력보다 높다는 것을 보여준다."
  },
  {
    "id": "hr_ch2_q6",
    "chapter": 2,
    "question": "십자군전쟁이 정치에 미친 영향에 해당하는 것은?",
    "options": [
      "교황권이 강화되었다.",
      "왕권이 신장하였다.",
      "지방분권화가 발전되었다.",
      "신 중심의 사상이 확산되었다."
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  왕권이 신장하였다.】 십자군 전쟁의 실패로 교황을 지지하던 영주와 기사 세력이 몰락하면서 교황권이 쇠퇴하였고, 이는 왕권의 신장을 가져왔다. 아비뇽 유수(1307-1377)가 대표적인 왕권 신장 사례이다. 이러한 왕권 강화는 절대왕정 체제로의 이행, 중앙집권화, 봉건제 폐지로 이어지며 근대국가의 탄생에 영향을 미쳤다."
  },
  {
    "id": "hr_ch2_q7",
    "chapter": 2,
    "question": "다음 설명에 해당하는 것은?\n마을을 의미하는 프랑스어 부르에서 파생된 용어로 좁고 요새화된 성곽인 부르안에서 상행위를 하는 사람들을 부르는말",
    "options": [
      "부르주아지",
      "길등",
      "중상주의",
      "십자군"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  부르주아지】 도시를 의미하는 프랑스어 '부르(bourg)', 독일어 '부르크(burg)', 영어 '버러(borough)'에서 유래하였으며, 성곽 안에서 상행위를 하는 사람들을 가리켜 부르주아지(Bourgeoisie)라 불렀다. 이들은 지방 분권적인 봉건 지배체제가 쇠락하면서 시장화 대에 영향을 미치고 국왕의 중앙집권화를 지지하였다."
  },
  {
    "id": "hr_ch2_q8",
    "chapter": 2,
    "question": "사회계약설을 주장한 철학자 중 자연 상태를 만인에 대한 만인의 투쟁으로 본 사람은?",
    "options": [
      "칸트",
      "루소",
      "로크",
      "홉스"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 홉스】 홉스(1588-1679)는 인간의 본성을 이기적으로 보았으며, 자연 상태를 '만인에 대한 만인의 투쟁(bellum omnium contra omnes)'으로 규정하였다. 이러한 전쟁 상태에서 벗어나기 위해 인간은 사회계약을 통해 자연권을 군주에게 전부 양도(신탁)하고, 군주는 평화와 안전을 제공한다고 주장하였다. 이는 군제·군주주권론으로 이어진다."
  },
  {
    "id": "hr_ch3_q1",
    "chapter": 3,
    "question": "계몽주의와 관련된 내용이 아닌 것은?",
    "options": [
      "과학의 발전",
      "중상주의의 출현",
      "신중심의 사회 출현",
      "강력한 혁명세력인 중산층의 등장"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  신중심의 사회 출현】 계몽주의는 이성중심의 인간중심사회로의 전환에 영향을 주었다."
  },
  {
    "id": "hr_ch3_q2",
    "chapter": 3,
    "question": "자신의 종교가 군주의 종교와 다른 백성은 자기 종교와 같은 국가의 백성이 되기 위해 타국으로 이주할 특권을 허용한 조약은?",
    "options": [
      "평화조약",
      "루터조약",
      "버지니아조약",
      "베스트팔렌조약"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 베스트팔렌조약】 구교와 신교간의 30년 전쟁을 끝마치기 위해 1648년 5월 15일과 10월 24일, 신성로마제국 베스트팔렌(독일 북서부)의 두 도시 뮌스터와 오스나뷔르크에서 30년 전쟁을 종식시키는 베스트팔렌 조약이 체결된다. “자신의 종교가 군주의 종교와 다른 백성은 자기 종교와 같은 국가의 백성이 되기 위해 [타국으로] 이주할 특권이 허용된다. 또한 국가 간의 합의를 보존하기 위하여 군주는 다른 군주의 백성을 자기 종교로 유인하지 않기로 합의한다.”"
  },
  {
    "id": "hr_ch3_q3",
    "chapter": 3,
    "question": "근대 인권 사상의 발전에 기여한 혁명이 아닌 것은?",
    "options": [
      "영국명예혁명",
      "미국독립혁명",
      "프랑스대혁명",
      "산업혁명"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 산업혁명】 근대 인권 사상의 발전에 기반하고 있는 3대 시민혁명은 영국명예혁명, 미국독립혁명, 프랑스대혁명으로 인간존엄, 자유, 평등, 국민주권, 법치주의 등에 인간의 권리를 보장하고 있다. 그러나 참정권에 있어서는 차별이 존재하는 한계를 가진다."
  },
  {
    "id": "hr_ch3_q4",
    "chapter": 3,
    "question": "영국의 1215년 대헌장에 해당하는 것은?",
    "options": [
      "인권과 시민의 권리선언",
      "마그나 카르타",
      "세계 인권 선언",
      "권리장전"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  마그나 카르타】 마그나 카르타는 민주주의 초석으로 영국 존 왕이 실정과 과도한 조세에 대한 귀족들의 반발로 서명한 인권헌장이다. 후에 미국 독립혁명에도 영향을 주었으며 왕이 의회의 동의 없이 과세를 마음대로 할 수 없음을 밝히고 신체의 자유를 명시하고 있다."
  },
  {
    "id": "hr_ch3_q5",
    "chapter": 3,
    "question": "18세기 유럽에서 발생한 철학적 운동과 사고방식으로 인간의 이성과 합리적 사고를 강조한 것은?",
    "options": [
      "르네상스",
      "바로크",
      "봉건주의",
      "계몽주의"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 계몽주의】 계몽주의(Enlightenment)는 17~18세기 유럽에서 일어난 지적·철학적 운동으로, 이성을 통해 무지를 타파하고 현실을 개혁하자는 사상이다. 계몽주의는 인간의 행복의 가치, 이성과 감각의 증거를 통해 얻은 지식의 추구, 자연법, 자유, 진보, 관용, 박애, 헌법 정부, 교회와 국가의 분리를 강조하였다. 절대군주와 교회의 고정 교리에 반대하고 개인의 자유와 종교적 관용을 추구하였다."
  },
  {
    "id": "hr_ch3_q6",
    "chapter": 3,
    "question": "언론과 출판의 자유에 대한 선언을 아레오파지티카 연설문에 제시한 사람은?",
    "options": [
      "존 마미어",
      "존 밀턴",
      "존 로크",
      "존 러셀"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  존 밀턴】 존 밀턴은 1644년 '아레오파지티카(Areopagitica)'라는 연설문(팸플렛)을 통해 언론·출판의 자유를 강력하게 주장하였다. 그는 '다른 어떤 자유보다도 내게 알 수 있는 자유(right to know), 말할 자유(right to utter), 자유롭게 논쟁할 자유(right to argue freely)'를 달라고 요구하였다. 이는 검열 없는 출판의 자유를 요구하는 선구적인 주장이었다."
  },
  {
    "id": "hr_ch3_q7",
    "chapter": 3,
    "question": "1215년에 국왕의 권한을 제한하고 인권을 최초로 명시한 영국의 문서는?",
    "options": [
      "마그나카르타",
      "독립선언문",
      "인간과 시민의 권리선언",
      "인권선언문"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  마그나카르타】 마그나카르타(Magna Carta, 대헌장)는 1215년 영국 존 왕이 실정과 과도한 조세에 대한 귀족들의 반발로 서명한 인권헌장으로 민주주의의 초석이라 불린다. 왕이 할 수 있는 일과 없는 일을 구분하고 적법한 절차를 존중할 것을 명시하였으며, '의회의 동의 없이는 국왕이 마음대로 과세할 수 없다'는 원칙과 신체의 자유를 명시하였다."
  },
  {
    "id": "hr_ch3_q8",
    "chapter": 3,
    "question": "프랑스 ‘인간과 시민의 권리선언’ 중 사유재산의 보호를 강조한 조항은?",
    "options": [
      "제1조",
      "제5조",
      "제10조",
      "제17조"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 제17조】 프랑스 인간과 시민의 권리선언(1789년) 제17조는 '소유권은 불가침의 신성한 권리이므로, 누구도 합법적으로 확인된 공공의 필요성이 명백히 요구하는 경우가 아니고서는 그리고 정당한 사전 보상의 조건이 이루어지지 않고서는 그 소유권을 빼앗길 수 없다'고 하여 사유재산 보호를 강조하였다."
  },
  {
    "id": "hr_ch4_q1",
    "chapter": 4,
    "question": "소유가 자연권이 아닌 사회적 제도라 주장한 사람은?",
    "options": [
      "칸트",
      "데카르트",
      "로베스피에르",
      "벤담"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  로베스피에르】 로베스피에르는 재산권은 신성불가침한 자연권이 아니라 사회적 제도이며, 생산수단을 사유화하는 조건이라면 분배가 아무리 균등하게 이루어진다해도 불평등이 생기는 것은 필연적이다고 주장했다. 그는 소유는 자연권이 아니라 사회적 제도로 그 모든 것은 인민의 의사를 자유롭고 엄숙하게 표명한 법률에 의해 그 한계를 정해야 한다고 주장하고 있다."
  },
  {
    "id": "hr_ch4_q2",
    "chapter": 4,
    "question": "불평등한 분배는 예속과 불행의 원천이기 때문에 이를 해결하기 위해서는 사유재산제를 없애야 한다고 주장한 사람은?",
    "options": [
      "그라쿠스 바뵈프",
      "프리드리히 하이예크",
      "JS. 밀",
      "밀턴 프리드먼"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  그라쿠스 바뵈프】 그라쿠스 바뵈프는 1796년 바뵈프 원칙에서 재산과 노동의 불평등한 분배가 예속과 공공의 불행의 끝없는 원천으로 보고 프랑스 전 재산의 소유권은 유일하게 그 배분을 결정하고 변경할 수 있는 프랑스 인민에게 귀속된다고 주장한다. 그는 사회적 평등 실현을 위해서는 사유재산제를 부정했다."
  },
  {
    "id": "hr_ch4_q3",
    "chapter": 4,
    "question": "1838년부터 1840년대 후반까지 보통선거권을 요구하며 영국에서 벌어졌던 최초의 노동자 운동?",
    "options": [
      "시민혁명",
      "명예혁명",
      "차티스트 운동",
      "독립운동"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  차티스트 운동】 차티스트 운동은 의회민주주의 실시를 요구하며 영국에서 벌어졌던 최초의 노동자 운동으로 모든 남성이 투표권을 갖는다. 투표는 비밀투표로 해야 한다. 5년에 한 번이 아니라 매년 의회 선거를 해야한다. 선거구의 크기는 동일하며, 국회의원은 급여를 받아야하며, 국회의원이 되기 위한 재산 자격은 폐지되어야 한다는 것을 요구하였다."
  },
  {
    "id": "hr_ch4_q4",
    "chapter": 4,
    "question": "세계 최초 노동자계급 중심의 민중운동으로 인간으로서, 시민으로서, 노동자로서, 자신의 소질과 노동을 완전히 행사할 수 있게 보장하라는 것을 선언한 1871년 운동은?",
    "options": [
      "자선조직화 운동",
      "인보관운동",
      "주권운동",
      "파리코뮌"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 파리코뮌】 파리코뮌은 세계 최초 노동자계급 중심의 민중운동으로 프로이센과의 전쟁이 끝난 1871년 3월 18일~5월 28일 70일 간 프랑스 파리에 존재했던 민중 권력의 시공간이다. 1871년 4월 19일 파리 고뮌 선언은 모든 프랑스인이 인간으로서, 시민으로서, 노동자로서, 자신의 소질과 노동을 완전히 행사할 수 있게 보장하라고 선언했다. 이는 사회복지의 권리 등은 사후조치가 아니라 교육, 생산, 교환, 금융을 진작하고 보급하는데 적합한 제도의 설립처럼 체제가 근본적으로 보장해야 할 권리이며, 집회와 선전의 자유는 민중이 직접 일상적으로 정치를 통제할 수단으로 봤다."
  },
  {
    "id": "hr_ch4_q5",
    "chapter": 4,
    "question": "로베스피에르가 주장한 소유에 대한 내용이 맞는 것은?",
    "options": [
      "재산권은 신청불가침의 권리이다",
      "소유는 자연권이다",
      "소유는 사회적 제도이다",
      "소유의 권리는 천부적 권리이다"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  소유는 사회적 제도이다】 로베스피에르는 1793년 '소유는 자연권이 아닌 사회적 제도이다'라고 주장하고 누진세를 주장하였다. 재산이 많을수록 더 많은 세금을 내야 한다고 보았으며, 이는 생산수단의 사유화로 인한 불평등을 사회적 제도로 조정해야 한다는 입장이다."
  },
  {
    "id": "hr_ch4_q6",
    "chapter": 4,
    "question": "프랑스 대혁명의 ‘인간과 시민의 권리선언’은 구체제의 사망증서이지만 이 선언만으로 굶주림을 해결할 수 없다고 보고 분배가 필요하다고 주장한 사람은?",
    "options": [
      "그라쿠스 바뵈프",
      "프리드리히 하이예크",
      "존 스튜어트 밀",
      "밀턴 프리드먼"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  그라쿠스 바뵈프】 그라쿠스 바뵈프는 프랑스 대혁명의 철학적 기반이 된 루소의 인간불평등기원론에 근거하여 '불평등한 분배는 예속과 불행의 원천이다'라고 주장하였다. 그는 마르크스 이전의 사회주의자로 사회는 약육강식이 지배하는 자연 상태에서 벗어나 모두가 안전하게 살고 모두의 복지를 증대하기 위해 존재한다고 보았고, 사유재산제를 부정하고 팡테옹이라는 평등조직을 설립하였다."
  },
  {
    "id": "hr_ch4_q7",
    "chapter": 4,
    "question": "애덤 스미스가 <국부론>에서 ‘경쟁과 이기심을 가지고 자신의 이익을 추구할 때 공동체 전체가 혜택을 얻는다’고 주장한 내용과 관련된 인간상은?",
    "options": [
      "이타적인 인간",
      "이타적인 착한사람",
      "이기적인 인간",
      "이기적인 착한 사람"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 이기적인 착한 사람】 애덤 스미스는 <국부론>(1776)에서 인간의 이기심과 이로부터 나오는 공동체 이익 사이의 아이러니적인 관계를 강조하였다. 개인이 이기심을 가지고 자신의 이익을 추구할 때 '보이지 않는 손'에 의해 공동체 전체가 혜택을 얻는다고 주장하였다. 이를 '이기적인 착한 사람'이라 표현할 수 있다."
  },
  {
    "id": "hr_ch4_q8",
    "chapter": 4,
    "question": "[신구빈법]을 비판하는 문학 작품은 ?",
    "options": [
      "죄와 벌",
      "오만과편견",
      "헨잴과 그레텔",
      "올리버 트위스트"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 올리버 트위스트】 찰스 디킨스의 소설 '올리버 트위스트'는 1834년 신구빈법을 비판하는 작품이다. 아동 노동자들이 열악한 환경에서 노동 착취를 당하며 힘들게 일하고 있는 모습이 그려져 있으며, 빈민을 게으름과 죄악으로 처우하던 당시의 신구빈법 체제를 비판하였다."
  },
  {
    "id": "hr_ch5_q1",
    "chapter": 5,
    "question": "제1차 세계대전의 발발하게 된 계기는?",
    "options": [
      "사하라사건",
      "사라예보사건",
      "제네바분쟁",
      "바르샤바사건"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  사라예보사건】 당시 유럽은 화약고였고 이 화약고에 불을 당긴 사건이 사라예보 사건이다. 사라예보사건은 1914년 6월 28일 오스트리아-헝가리 제국의 황태자 프란츠 페르디난트가 19세 세르비아 청년 가브릴로 프린치프에게 암살당하는 사라예보 사건이 발생하였고 이것이 계기가 되어 제1차 세계대전이 발발하였다."
  },
  {
    "id": "hr_ch5_q2",
    "chapter": 5,
    "question": "제1차 세계대전 결과 만들어진 국제기구는?",
    "options": [
      "국제연합",
      "국제협동",
      "국제연대",
      "국제연맹"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 국제연맹】 국제연맹은 제1차 세계 대전이 끝난 뒤 1920년 미국의 대통령 우드로 윌슨의 제안으로 만들어진 국제 기구이다."
  },
  {
    "id": "hr_ch5_q3",
    "chapter": 5,
    "question": "한나 아렌트가 독일 홀로코스트의 전범 아이히만을 보고 주장한 철학적 사유로 평범한 사람들이 사유하지 않았을 때 악이 탄생할 수 있다는 의미를 담은 것은?",
    "options": [
      "사유불능과 악의 평범성",
      "고의적 태만함",
      "코기토 에르고 숨",
      "선의 평범성"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  사유불능과 악의 평범성】 한나 아렌트는 나치전범 아이히만이 이동식 가스실을 설치해 많은 유태인을 학살하는 일을 자행했음에도 불구하고 국가의 명령에 따랐을 뿐 자신은 죄가 없다라는 재판과정을 보고 남의 처지를 생각할 줄 모르는 생각의 무능은 말하기의 무능을 낳고 행동의 무능을 낳는다고 말했다. 이 재판과정을 통해 악은 사유 불능에서 나오는 것이며 남의 입장에서 서는 능력이 없다는 데서 비롯된다는 개념 사유불능과 악의 평범성을 주장했다."
  },
  {
    "id": "hr_ch5_q4",
    "chapter": 5,
    "question": "세계 모든 국민들과 국가들이 성취해야할 인권의 공동 기준선을 마련한 선언은?",
    "options": [
      "인권과 시민의 권리선언",
      "마그나 카르타",
      "세계 인권 선언",
      "권리장전"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  세계 인권 선언】 세계 인권 선언은 세계 모든 국민들과 국가들이 성취하여야 할 인권이 공동 기준을 마련하기 위해 1946년 1월 1차 유엔 총회 ‘유엔 인권위원회 설치’를 하고 엘리너 루스벨트 의장을 중심으로 한 8개국으로 구성된 기초 위원회에서 초안을 작성하였다."
  },
  {
    "id": "hr_ch5_q5",
    "chapter": 5,
    "question": "제1차 세계대전이 결과로 체결된 국제조약은?",
    "options": [
      "바르샤바 조약",
      "사라예보조약",
      "제네바 조약",
      "베르사유조약"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 베르사유조약】 제1차 세계대전 결과 체결된 베르사유조약(1919년)은 패전국인 독일의 군대 축소, 군사 동맹 및 무기생산 제한, 징병제 폐지 및 모병제 시행, 1320억 마르크를 '금'으로 승전국에 배상, 국경 조정, 1차 대전으로 얻은 영토 반납 등을 규정하였다."
  },
  {
    "id": "hr_ch5_q6",
    "chapter": 5,
    "question": "제2차 세계대전 결과로 만들어진 국제기구는 ?",
    "options": [
      "국제연합",
      "국제협동",
      "국제연대",
      "국제연맹"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  국제연합】 제2차 세계대전이 독일의 패배로 끝나면서 국제연합(UN)이 설립되었다. 국제연맹보다 그 구성과 원칙이 개선되어 보다 효과적인 국제기구로 발전하였으며, 안건 결의에 다수결 원칙이 적용되고 빠르고 효율적인 의사결정이 가능해졌다."
  },
  {
    "id": "hr_ch5_q7",
    "chapter": 5,
    "question": "한나 아렌트가 독일 홀로코스트의 전범 아이히만을 보고 주장한 철학적 사유로 평범한 사람들이 생각을 하지 않을 때 악이 탄생할 수 있다는 의미가 담긴 표현은?",
    "options": [
      "코기토 에르고 숨",
      "고의적 태만함",
      "사유부능과 악의 평범성",
      "선의 평범성"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  사유부능과 악의 평범성】 한나 아렌트는 <예루살렘의 아이히만>에서 '사유 불능과 악의 평범성'에 대한 철학적 탐구를 제시하였다. 평범한 사람들의 사유 불능과 악의 평범성으로 인해 학살과 같은 인류의 비극이 가능했다고 강조하였다. 아이히만은 그저 명령을 따랐을 뿐이라고 항변했는데, 아렌트는 이러한 '생각의 무능'이 악을 낳는다고 주장하였다."
  },
  {
    "id": "hr_ch5_q8",
    "chapter": 5,
    "question": "프랭클린 루스벨트가 주장한 네가지 자유에 해당하지 않는 것은?",
    "options": [
      "표현의 자유",
      "종교의 자유",
      "결핍으로부터의 자유",
      "집회의 자유"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 집회의 자유】 프랭클린 루스벨트는 1941년 제2차 세계대전 종식 전에 인간의 필수적 자유 4가지를 주장하였다. ① 표현의 자유, ② 종교의 자유, ③ 결핍으로부터의 자유, ④ 공포로부터의 자유가 그것이다. 집회의 자유는 루스벨트의 4가지 자유에 포함되지 않는다."
  },
  {
    "id": "hr_ch6_q1",
    "chapter": 6,
    "question": "세계인권선언의 의의에 해당하지 않는 것은?",
    "options": [
      "인류 최초의 국제적 인권합의문",
      "인권의 목록화와 최소한의 인권 기준 제시",
      "국제인권발전사에 있어서 제2혁명의 시발점",
      "국제인권발전사에 있어서 인권의 최대기준 마련"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 국제인권발전사에 있어서 인권의 최대기준 마련】 유엔을 창설하면서 세계2차 대전의 참상의 원인이 인권 경시와 이를 해소하기 위한 국제공동체의 공동의 노력부재를 반성하며 유엔헌장의 단점을 보완하여 인류가 지향해야할 인권을 목록화한 세계인권선언은 인류가 보장해야 할 공통적인 최소한의 인권기준를 제시한다."
  },
  {
    "id": "hr_ch6_q2",
    "chapter": 6,
    "question": "세계인권선언문을 만드는 과정에 참여한 국가의 수는?",
    "options": [
      "58개국",
      "49개국",
      "8개국",
      "2개국"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  58개국】 58개국 유엔의 회원국이 2여년 기간에 걸쳐 세계인권선언문을 작성하였다. 1948년 12월 10일 파리 유엔 총회 세계인권선언채택시 58개국 중 찬성 48, 반대 0, 기권 8, 불참 2개국으로 나왔다."
  },
  {
    "id": "hr_ch6_q3",
    "chapter": 6,
    "question": "인권의 구조에서 맞는 것끼리 짝지어진 것은?",
    "options": [
      "인권의 토대 - 28~30조",
      "기본권리 - 18-21조",
      "시민적 권리 - 1-2조",
      "경제적·사회적·문화적 권리 - 22-27조"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 경제적·사회적·문화적 권리 - 22-27조】 구조 표에 따르면 인권의 토대는 존엄성, 평등, 자유, 형제애 / 기본권리는 생명, 자유, 개인 신상의 안전등 기본적 인권 / 시민적 권리는 사회공동체(시민사회내에서 인간에게 필요한 권리) / 정치적 권리는 정치공동체(정치사회내에서 인간에게 필요한 권리) / 경제적·사회적·문화적 권리는 사회보장에 대한 권리, 노동권등 인간생활 유지에 필수불가결한사항 등으로 되어 있다."
  },
  {
    "id": "hr_ch6_q4",
    "chapter": 6,
    "question": "세계인권선언의 의의에 해당하지 않는 것은?",
    "options": [
      "인권의 목록화와 최소한의 인권 기준 제시",
      "국제인권 발전사에서 제2의 혁명의 시작을 상징",
      "국제인권발전사에서 인권의 최대기준 마련",
      "유엔헌장의 단점을 보완"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  국제인권발전사에서 인권의 최대기준 마련】 세계인권선언의 의의는 ① 인류 최초의 국제적 인권합의문, ② 인권의 목록화와 최소한의 인권 기준 제시, ③ 국제인권발전사에 있어서 제2혁명의 시발점이다. 세계인권선언은 최소한의 인권 기준을 제시한 것이지 최대 기준을 마련한 것이 아니다."
  },
  {
    "id": "hr_ch6_q5",
    "chapter": 6,
    "question": "세계인권선언문 전문에 대한 설명으로 적절한 것이 아닌 것은?",
    "options": [
      "전문은 4개의 문단으로 구성되었다.",
      "전문의 처음 문단은 인권의 개념과 가치의 내용을 담고 있다.",
      "전문의 마지막 문단은 회원국의 의무에 대해 말하고 있다.",
      "전문의 내용은 인권의 국제적 보장도 다루고 있다."
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  전문은 4개의 문단으로 구성되었다.】 세계인권선언문의 전문은 8개의 문단으로 구성되어 있다. 전문의 내용은 ① 인권의 개념과 가치, ② 인권의 목표와 2차 세계대전의 참상이 인권 무시에서 기인했다는 반성, ③ 인권 실현의 방법과 저항권, ④ 인권의 국제적 보장, ⑤ 회원국의 의무 등을 다루고 있다."
  },
  {
    "id": "hr_ch6_q6",
    "chapter": 6,
    "question": "인권의 구조에서 맞는 것끼리 짝 지어진 것은 ?",
    "options": [
      "인권의 토대 제 1~2조",
      "기본권리 제 22-27조",
      "시민적 권리 제 29-30조",
      "경제적,사회적,문화적 권리 제 18-21조"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  인권의 토대 제 1~2조】 세계인권선언의 구조에서 인권의 토대는 1~2조(존엄성, 평등, 자유, 형제애), 기본권리는 3~11조(생명, 자유, 개인 신상의 안전 등 기본적 인권), 시민적 권리는 12~17조(사회 공동체 내에서 인간에게 필요한 권리), 정치적 권리는 18~21조, 경제적·사회적·문화적 권리는 22~27조, 인권 이행관련 사항은 28~30조이다."
  },
  {
    "id": "hr_ch6_q7",
    "chapter": 6,
    "question": "공평한 기회균등 원칙에 대한 설명으로 적절한 것은?",
    "options": [
      "기회의 평등을 의미",
      "모든 사람은 동등한 접근과 기회를 가져야 함을 의미",
      "개인의 출신, 민족, 종교, 성별 등과는 무관한 공정한 경쟁 기회를 제공받아야 함",
      "조건의 평등을 의미"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 조건의 평등을 의미】 형식적 기회균등과 공평한 기회균등은 반차별에 대한 대응 원칙이다. 형식적 기회균등은 기회의 평등을 의미하며, 공평한 기회균등 원칙은 조건의 평등을 강조한다. 조건의 평등은 출발선을 같게 만들어 실질적인 평등을 실현하고자 하는 개념이다."
  },
  {
    "id": "hr_ch7_q1",
    "chapter": 7,
    "question": "다음 조항과 내용일 맞게 연결될 것은?",
    "options": [
      "제3조 고문을 받지 않을 권리",
      "제3조 형벌을 받지 않을 권리",
      "제4조 노예 상태에 놓이지 않을 권리",
      "제4조 생명권, 자유권"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ⓷ 제4조 노예 상태에 놓이지 않을 권리】 해설표: 제3조 생명권, 자유권, 인신의안전 / 제4조 노예 상태에 놓이지 않을 권리 / 제5조 고문을 받지 않을 권리"
  },
  {
    "id": "hr_ch7_q2",
    "chapter": 7,
    "question": "세계인권선언에서 구체적 권리 중 생명권이 가장 앞에 언급되게 된 이유는?",
    "options": [
      "나치즘이 상정한 유기체적 인간관을 반인권적인 인간관으로 보고 생명권을 가장 앞에 두었다.",
      "자유권 중 가장 확실한 것인 생명권이기 때문이다.",
      "제1차 세계대전의 직접적인 산물이다.",
      "인간의 만물의 영장이기 때문이다."
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  나치즘이 상정한 유기체적 인간관을 반인권적인 인간관으로 보고 생명권을 가장 앞에 두었다.】 생명권은 제2차 세계대전의 직접적인 산물이다. 나치는 유기체적 사회관을 가지고 있었는데 유대인을 아리아 인종이라는 유기체에 빌붙어 사는 기생충으로 인식하고 그들을 박멸하라고 주장한다. 인종주의적 배타주의에 나치즘은 생명을 경시했으며 반인권적인 인간관을 가지고 있었다. 이에 생명권을 가장 앞에 두었다."
  },
  {
    "id": "hr_ch7_q3",
    "chapter": 7,
    "question": "다음의 내용과 관련된 조항은?\n모든 사람은 법 앞에 평등하며 어떠한 차별도 없이 법의 동등한보호를 받을 권리를 가진다. 모든 사람은 이 선언에 위반되는 어떠한 차별과 그러한 차별의 선동으로부터 동등한 보호를 받을 권리를 가진다",
    "options": [
      "제5조",
      "제6조",
      "제7조",
      "제8조"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  제7조】 제7조는 법 앞에서 평등할 권리를 말하며 법적 처우적 측면에서 평등 보장, 흔히 기회 균등을 의미한다."
  },
  {
    "id": "hr_ch7_q4",
    "chapter": 7,
    "question": "국가를 떠나자마자 무국적자가 되었다. 인권을 박탈당하자마자 그들은 무권리자들이 되었으며 지구의 쓰레기가 되었다라고 한나 아렌트는 권리들을 가질 권리를 전체주의의 기원에서 논하고 있다. 국적없이 권리 보장이 어려운 현실을 반영한 것인데 이와 관련된 조항은?",
    "options": [
      "제12조",
      "제13조",
      "제14조",
      "제15조"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 제15조】 제15조는 국적을 가질 권리로 국적이 없으면 권리 보장이 어려운 것이 현실이다. 우리나라는 국적법상 속인주의(혈통주의)를 채택하고 있고, 예외적으로 속지주의를 택하고 있으며, 미등록외국인 자녀는 국적 취득이 어려운 것이 현실이다."
  },
  {
    "id": "hr_ch7_q5",
    "chapter": 7,
    "question": "다음 조항과 내용이 맞게 연결된 것은?",
    "options": [
      "제3조 노예 상태에 놓이지 않을 권리",
      "제4조 생명권",
      "제4조 인신의 안전",
      "제5조 고문을 받지 않을 권리"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 제5조 고문을 받지 않을 권리】 세계인권선언 제3조는 생명권, 자유권, 인신의 안전, 제4조는 노예 상태에 놓이지 않을 권리, 제5조는 고문을 받지 않을 권리를 각각 규정하고 있다. 제5조는 '어느 누구도 고문이나 잔인하고 비인도적인 모욕, 형벌을 받아서는 안된다'고 명시하고 있다."
  },
  {
    "id": "hr_ch7_q6",
    "chapter": 7,
    "question": "생명권과 자유권의 근저인 도미니움 레룸(지배적 영역)에 대한 의미가 맞게 연결된 것은?",
    "options": [
      "몸에 대한 소유권-자유권",
      "행위에 대한 소유권-생명권",
      "사물에 대한 소유권-재산권",
      "몸에 대한 소유권-노예권"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  사물에 대한 소유권-재산권】 도미니움 레룸(dominium rerum)은 지배적 영역 즉 소유권을 의미한다. 몸에 대한 소유권은 생명권, 행위에 대한 소유권은 자유권, 사물에 대한 소유권은 재산권에 해당한다. 자유권의 논리는 구조 대 주체행위 논쟁에서 주체행위를 강조하며, 사회구조가 인간의 모든 행위를 결정하는 것이 아니라 자유의지가 더 큰 역할을 할 수 있다는 의미를 담고 있다."
  },
  {
    "id": "hr_ch7_q7",
    "chapter": 7,
    "question": "법 앞에서 인간으로 인정받을 권리에 관련된 조항은?",
    "options": [
      "제5조",
      "제6조",
      "제7조",
      "제8조"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  제6조】 세계인권선언 제6조는 '모든 사람은 어디에서나 법 앞에 인간으로서 인정받을 권리를 가진다'고 규정한다. 이는 법적으로 모든 인간을 동등한 법적 인격으로 취급해야 한다는 원칙을 나타낸다. 과거 나치 하의 유대인, 장애인, 동성애자를 비인격화하는 처우에 대한 반성으로 명시되었다."
  },
  {
    "id": "hr_ch7_q8",
    "chapter": 7,
    "question": "제17조 재산의 권리에 대한 논의 시 이 조항을 삭제해야 한다고 주장한 사람은?",
    "options": [
      "클레멘트 애틀리",
      "윈스턴 처칠",
      "프랭클린 루스벨트",
      "존 던햄"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  클레멘트 애틀리】 세계인권선언 제17조 재산을 소유할 권리에 대한 논의 시 영국 노동당의 클레멘트 애틀리는 이 조항을 삭제해야 한다고 주장하였다. 미국과 라틴아메리카는 '사유재산'으로 명시하자고 주장하였고, 소련은 다양한 경제 체제의 존재를 인정해야 한다고 주장하였다. 논의 결과 제17조는 사유재산으로 명시하되 다른 사람과 공동으로 소유한다는 표현을 추가하여 사회주의적 집단 소유 형태도 인정하는 방향으로 합의하였다."
  },
  {
    "id": "hr_ch8_q1",
    "chapter": 8,
    "question": "표현의 자유와 관련된 것이 아닌 것은?",
    "options": [
      "검열받는 자유",
      "의견을 표출할 자유",
      "언론의 자유",
      "출판의 자유"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  검열받는 자유】 1644년 시인 존밀턴은 아레오파지티카라는 팸플렛을 썼다. 그는 검열받지 않을 자유를 주장하고 있다. 당시 의회가 검열제도를 유지하려고 했고 의회 의원에게 자신의 의견을 자유롭게 가질 권리를 주장한다. 의견 표출의 자유는 근대적 의미에서 중요한 인권이라는 생각은 17세기부터 시작되었다."
  },
  {
    "id": "hr_ch8_q2",
    "chapter": 8,
    "question": "정치적 권리 행사에 필요불가결한 자유에 해당하는 것은?",
    "options": [
      "사상 표현의 자유",
      "종교의 자유",
      "집회와 결사의 자유",
      "출판의 자유"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ⓷ 집회와 결사의 자유】 집회의 자유와 결사의 자유는 정치적 권리 행사에 필요불가결한 자유로 정치적 권리 실현은 타인과 함께 모일 수 있는 자유가 필요하다."
  },
  {
    "id": "hr_ch8_q3",
    "chapter": 8,
    "question": "혁명 속 작은 혁명이라는 인권 조항은?",
    "options": [
      "제18조 사상·양심·종교의 자유",
      "제19조 의사표현의 자유",
      "제20조 집회와 결사의 자유",
      "제21조 국정에 참여할 권리, 인민주권·민주주의의 원칙"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 제21조 국정에 참여할 권리, 인민주권·민주주의의 원칙】 총통의 말이 모든 법 위에 있다는 총통 지도원리에 따라 움직이는 체제가 아니라 모든 사람의 의지가 모여 정부의 권위를 형성한다는 인민주권 원칙을 천명했다. 인권학자들은 이 조항을 인권이라는 혁명 속 작은 혁명이라고 부른다. 민주주의라는 말을 언급하지 않고도 민주주의를 규정했다는 점이 조항의 특징이다."
  },
  {
    "id": "hr_ch8_q4",
    "chapter": 8,
    "question": ".4. 국가가 국민에게 해 주어야 할 것을 규정한 인권은?",
    "options": [
      "자유권",
      "경제·사회·문화권",
      "재산소유권",
      "정치권"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  경제·사회·문화권】 제3조~제20조까지 인권의 조항은 국가가 국민에게 하지 말아야 할 것을 규정했다면 제22조~제27조까지 국가가 국민에게 해주어야 할 것을 규정하고 있다."
  },
  {
    "id": "hr_ch8_q5",
    "chapter": 8,
    "question": "사상의 자유와 관련된 것은?",
    "options": [
      "생각의 자유",
      "의견을 표현할 자유",
      "내면의 자유",
      "믿음의 자유"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  생각의 자유】 세계인권선언 제18조 사상·양심·종교의 자유에서 사상의 자유는 생각의 자유를 의미하며, 양심의 자유는 내면의 자유를 나타내고, 종교의 자유는 신앙과 믿음의 자유를 의미한다. 이 세 가지는 매우 밀접한 관계가 있어 하나의 조문으로 묶여 있다."
  },
  {
    "id": "hr_ch8_q6",
    "chapter": 8,
    "question": "혁명속 작은 혁명이라고 평가받는 것과 관련된 내용은?",
    "options": [
      "집회와 결사의 자유",
      "국정에 참여할 권리",
      "사상 표현의 자유",
      "종교의 자유"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  국정에 참여할 권리】 제21조 국정에 참여할 권리는 참정권을 인권으로 천명했기 때문에 '혁명 속 작은 혁명'이라고 평가받는다. 이 조항은 총통의 말이 모든 법 위에 있다는 원리가 아니라, 모든 사람의 의지가 모여 정부의 권위를 형성한다는 인민주권 원칙을 천명하였다."
  },
  {
    "id": "hr_ch8_q7",
    "chapter": 8,
    "question": "노동3권에 해당하는 것이 아닌 것은?",
    "options": [
      "단결권",
      "단체교섭권",
      "단체행동권",
      "동일임금권"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 동일임금권】 대한민국 헌법 제33조에서는 노동에 관한 권리인 '노동 3권'으로 ① 자주적인 단결권(노동조합을 결성할 권리), ② 단체교섭권(노동조합이 사용자와 단체협약을 체결할 권리), ③ 단체행동권(노동쟁의가 발생했을 때 노동자들이 정당한 업무 진행을 막을 수 있는 권리)을 규정하고 있다. 동일임금권은 노동 3권에 포함되지 않는다."
  },
  {
    "id": "hr_ch8_q8",
    "chapter": 8,
    "question": "적극적 자유를 규정하는 것으로 국가가 국민에게 제공해야 할 것을 명시한 규정에 해당하는 것은?",
    "options": [
      "제1~3조",
      "제13-20조",
      "제18-19조",
      "제22-27조"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 제22-27조】 세계인권선언의 구조에서 제3조~제20조까지(소극적 자유)는 국가로부터의 자유를 나타내며 국가가 국민에게 간섭하지 말아야 할 것들을 규정한다. 반면 제22조~제27조까지(적극적 자유)는 국가에 대한 권리로서 국가가 국민에게 제공해야 할 경제적·사회적·문화적 권리를 규정하고 있다."
  },
  {
    "id": "hr_ch9_q1",
    "chapter": 9,
    "question": "반지구화 운동의 정당성을 주는 인권조항에 해당하는 것은?",
    "options": [
      "제27조",
      "제28조",
      "제29조",
      "제30조"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  제28조】 제28조는 모든 사람은 이 선언에 규정된 권리와 자유가 완전히 실현될 수 있도록 사회적·국제적 질서에 대한 권리를 가진다. 인권이 실현될 수 있는 국제체제에 대한 논의가 들어간 조항으로 경제지구화로 인한 폐해에 대해 지구시민사회가 반지구화 운동을 펼칠때 세계인권선언의 제28조가 거론된다."
  },
  {
    "id": "hr_ch9_q2",
    "chapter": 9,
    "question": "세계인권선언 제29조에 명시된 의무와 관련된 사항이 아닌 것은?",
    "options": [
      "소수 사람이 그 인격이 자유롭고 완전한 발전이 이뤄지는 사회를 만들어 나갈 의무",
      "자신의 권리와 자유를 행사함에 있어서 타인의 권리와 자유의 정당한 승인 및 존중",
      "인권적 기반에 근거한 법률에 의한 권리제한에 대한 복종의무",
      "국제연합의 목적과 원칙에 반하는 권리와 자유 행사 제한 등의 의무"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  소수 사람이 그 인격이 자유롭고 완전한 발전이 이뤄지는 사회를 만들어 나갈 의무】 세계인권선언 제29조에 명시된 의무는 모든 개인과 공동체의 의무라고 할 수 있다. 따라서 보기 1번은 소수 사람이 아니라 모든 사람으로 표기되어야 한다."
  },
  {
    "id": "hr_ch9_q3",
    "chapter": 9,
    "question": "권리를 짓밟지 않을 책임이 들어 있는 조항은?",
    "options": [
      "제27조",
      "제28조",
      "제29조",
      "제30조"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 제30조】 세계인권선언의 남용의 문제를 밝히며, 타인의 권리를 짓밟으면서 자신의 권리를 추구하는 것은 정당치 못함을 제30조는 밝히고 있다."
  },
  {
    "id": "hr_ch9_q4",
    "chapter": 9,
    "question": "세계인권선언에 대한 회의적 입장이 아닌 것은?",
    "options": [
      "기껏해야 정부들에 대한 훈계에 지나지 않는다.",
      "개인주의적 자유주의 인권에서 유일한 영역이었던 시민·정치적 권리뿐만 아니라 사회·경제·문화적 권리도 포섭했다.",
      "인권을 외교정책의 도구 또는 새로운 지배와 개입의 도구로 이용하려는 의도는 아닌가",
      "이행과 실천의 문제를 무시했기에 동의된 문서일 뿐이다."
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  개인주의적 자유주의 인권에서 유일한 영역이었던 시민·정치적 권리뿐만 아니라 사회·경제·문화적 권리도 포섭했다.】 ②번을 제외한 보기는 세계인권선언에 대한 회의적 입장을 취하고 있다."
  },
  {
    "id": "hr_ch9_q5",
    "chapter": 9,
    "question": "신생 독립국의 국제질서 비판의 정당성을 담고 있는 조항은?",
    "options": [
      "제27조",
      "제28조",
      "제29조",
      "제30조"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  제28조】 제28조는 신생 독립국의 국제질서 비판의 정당성을 제공한다. 탈식민화가 진행되면서 신생 독립국들은 민족자결의 원칙을 실현하기 위한 경제 문제에 대해 국제질서를 비판하였다. 신생 독립국이 저발전의 고통에 시달리는 이유가 식민지배로부터의 역사적 유산, 개도국에 불리하게 구조화된 국제질서, 신식민주의적인 경제 의존에 있다고 비판하였다."
  },
  {
    "id": "hr_ch9_q6",
    "chapter": 9,
    "question": "의무와 제한을 담고 있는 조항에 해당하는 것은?",
    "options": [
      "제27조",
      "제28조",
      "제29조",
      "제30조"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  제29조】 세계인권선언 제29조는 의무와 제한을 담고 있다. 모든 사람은 그 안에서만 자신의 인격이 자유롭고 완전하게 발전할 수 있는 공동체에 대하여 의무를 가진다는 내용으로, 인간이 공동체 속에 존재하는 점을 확인하며 권리는 타인과의 관계 속에서 추구되는 성격임을 보여준다."
  },
  {
    "id": "hr_ch9_q7",
    "chapter": 9,
    "question": "해석상의 악용을 금지하고 극단주의자들의 증오 메시지를 제한해야 할 필요성을 강조한조항은?",
    "options": [
      "제27조",
      "제28조",
      "제29조",
      "제30조"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 제30조】 세계인권선언 제30조는 해석상의 악용 금지를 규정하여 자기 권리를 이용해 타인의 권리를 침해하지 말라는 것을 명시한다. 극단주의자들이 민주사회의 권리를 교묘하게 이용해 관용과 평화를 파괴하는 경우, 증오 메시지를 퍼뜨리거나 미디어를 독점하여 표현의 자유를 악용하는 행위를 제한해야 할 필요성을 강조하고 있다."
  },
  {
    "id": "hr_ch9_q8",
    "chapter": 9,
    "question": "세계인권선언에 대한 회의적 평가로 적절하지 않은 것은?",
    "options": [
      "기껏해야 정부들에 대한 훈계에 지나지 않는다",
      "개인주의적 자유주의와 집단적 사회주의를 끼워 맞춘 이질적 소망의 목록이다.",
      "인권은 국내 정치에서 눈속임 장치이다.",
      "이행과 실천의 문제를 무시했기에 동의된 문서일 뿐이다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  인권은 국내 정치에서 눈속임 장치이다.】 세계인권선언에 대한 회의적 입장으로는 '기껏해야 정부들에 대한 훈계에 지나지 않는다', '개인주의적 자유주의와 집단적 사회주의를 끼워 맞춘 이질적 소망의 목록이다', '이행과 실천의 문제를 무시했기에 동의된 문서일 뿐이다' 등이 있다. '인권은 국내 정치에서 눈속임 장치이다'는 보기에 없는 내용으로 회의적 평가에 해당하지 않아 정답이 될 수 없다."
  },
  {
    "id": "hr_ch10_q1",
    "chapter": 10,
    "question": "국가의 삼중의무 중 국가가 개인의 권리와 자유의 향유를 침해하지 않을 의무에 해당하는 것은?",
    "options": [
      "보호",
      "실현",
      "보장",
      "존중"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 존중】 국가의 삼중의무는 존중, 보호, 실현이다. 첫째, 존중의 의무는 국가가 개인의 권리와 자유의 향유를 침해하지 않을 의무를 말한다. 둘째, 보호의 의무는 제3자가 개인의 권리와 자유를 침해하지 못하도록 국가가 입법 혹은 다른 방식의 조치를 취할 의무를 말한다. 셋째, 실현의 의무는 개인의 권리와 자유가 효과적으로 실현될 수 있는 조건 마련과 관련된 국가 조성의 의무를 말한다."
  },
  {
    "id": "hr_ch10_q2",
    "chapter": 10,
    "question": "인권에 기반한 제도주의적 실천에 해당하는 설명은?",
    "options": [
      "환경에 대처하지 못한 개인이 문제이다.",
      "개인이 사회 상황에 대처하도록 원조한다.",
      "사회변화와 통제를 위한 시민교육, 사회적 지지가 실천 방법이다.",
      "개인의 정서적 지지를 통해 개인의 대처 능력을 높이는 것이 실천 방법이다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ⓷ 사회변화와 통제를 위한 시민교육, 사회적 지지가 실천 방법이다.】 제도주의적 실천은 부적절한 사회경제구조가 문제라고 보고 시민이 구조를 변화시키고 통제할 수 있도록 원조한다. 따라서 제도주의적 실천은 시민교육, 사회적지지, 사회적 옹호 활동을 한다."
  },
  {
    "id": "hr_ch10_q3",
    "chapter": 10,
    "question": "빵과 장미에서 빵이 상징하는 의미가 아닌 것은?",
    "options": [
      "인간적인 품위",
      "생존권",
      "의식주",
      "소득, 의료, 교육 등"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  인간적인 품위】 빵과 장미가 상징하는 것은 빵은 생존권, 의식주, 소득, 의료, 교육, 주거, 돌봄, 완전고용 등이고, 장미는 인간적 품위와 인간다움, 인권, 시민권, 공동체구성원으로 인정받는 것을 의미한다."
  },
  {
    "id": "hr_ch10_q4",
    "chapter": 10,
    "question": "사회복지사의 윤리강령의 핵심가치에 해당하는 것은?",
    "options": [
      "전문가로서의 자세",
      "사회정의",
      "비밀보장권",
      "직업적 경계유지"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  사회정의】 한국의 사회복지사 윤리강령의 가치에는 인간 존엄성과 사회정의가 있다."
  },
  {
    "id": "hr_ch10_q5",
    "chapter": 10,
    "question": "3세대 인권에 대한 설명이 아닌 것은?",
    "options": [
      "자유권",
      "녹색이념",
      "연대적권리",
      "깨끗한 공기에 대한 권리"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  자유권】 인권의 3세대 발전에서 1세대 인권은 자유권(정치적·시민적 권리)으로 자유주의를 기원으로 하며 투표, 언론의 자유, 공정한 재판을 받을 권리, 고문·학대 받지 않을 권리, 차별받지 않을 권리 등을 포함한다. 2세대 인권은 사회권(경제적·사회적·문화적 권리)이며, 3세대 인권은 연대권(집단적 권리)으로 녹색 이념과 개발학을 기원으로 하며 건강한 환경, 깨끗한 공기에 대한 권리 등을 포함한다."
  },
  {
    "id": "hr_ch10_q6",
    "chapter": 10,
    "question": "국가의 삼중 의무중 국가에 개인의 권리와 자유를 침해하지 않을 권리가 있음을 의미하는 것은?",
    "options": [
      "존중",
      "보호",
      "실현",
      "보장"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  존중】 국가의 삼중의무는 존중(respect), 보호(protection), 실현(fulfillment)이다. 존중의 의무는 국가가 개인의 권리와 자유의 향유를 침해하지 않을 '불간섭 부작위의 의무'이다. 예를 들어 적법한 절차에 따르지 않은 구금이나 고문을 하지 않을 의무, 국가가 대안적 주거를 공급하지 않고 강제로 공유지의 무단 거주자를 내쫓는 주거권 침해 등을 하지 않을 의무를 말한다."
  },
  {
    "id": "hr_ch10_q7",
    "chapter": 10,
    "question": "사회권적 기본권과 헌법 조항의 매칭이 적절하지 않은 것은?",
    "options": [
      "인간다운 생활권 - 제34조",
      "노동3권 - 제33조",
      "교육권 - 제34조",
      "건강권 - 제36조"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  교육권 - 제34조】 우리나라 헌법의 사회권적 기본권과 헌법 조항을 보면, 인간다운 생활권은 제34조, 노동권은 제32조, 노동3권은 제33조, 교육권은 제31조, 환경권과 주거권은 제35조, 성평등은 제11조·제32조·제34조·제36조, 건강권은 제36조이다. 따라서 교육권은 제34조가 아닌 제31조에 규정되어 있어 틀린 매칭이다."
  },
  {
    "id": "hr_ch10_q8",
    "chapter": 10,
    "question": "빵과 장미에서 장미를 상징하는 의미가 아닌 것은?",
    "options": [
      "인간적인 품위",
      "공동체 구성원으로 인정받음",
      "생존권",
      "인권"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  생존권】 **빵과 장미에서 빵은 생존권, 의식주, 소득, 의료, 교육, 주거, 돌봄, 완전고용 등을 뜻하고, 장미는 인간적 품위와 인간다움, 인권, 시민권, 공동체 구성원으로 인정받는 것을 의미함."
  },
  {
    "id": "hr_ch11_q1",
    "chapter": 11,
    "question": "1924년 아동 권리 선언에 대한 설명으로 맞는 것은?",
    "options": [
      "1924년 국제연맹 총회가 직접 만든 협약이다.",
      "국제연맹의 아동 권리 선언은 10개 조항으로 이루어져 있다.",
      "아동을 보호와 구제의 대상으로 인식했다.",
      "아동을 권리의 주체로 인식했다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ⓷ 아동을 보호와 구제의 대상으로 인식했다.】 1923년 영국 인권 운동가들이 중심이 되어 만든 국제아동구호기금에서 아동 권리 선언이 발표되었고, 이를 국제연맹 총회가 1924년 그대로 받아들였다. 1924년 아동 권리 선언은 5개 조항으로 이루어졌고 1959년 10개 조항으로 보완되었다. 1924년 아동 권리 선언은 아동을 보호와 구제의 대상으로 바라보는 20세기 초반의 지배적인 아동관이 드러났다."
  },
  {
    "id": "hr_ch11_q2",
    "chapter": 11,
    "question": "노인을 위한 유엔원칙 중 다음 설명에 해당하는 것은?\n사회에 통합되어야 하며, 그들의 복지에 직접 영향을 미치는 정책의 형성과 이행에 적극적으로 관여하고, 그들의 지식과 기술을 젊은 세대와 함께 공유해야 한다.",
    "options": [
      "독립",
      "참여",
      "돌봄",
      "존엄성"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  참여】 노인을 위한 유엔 원칙 중 참여는 다음과 같은 내용을 담고 있다. 1) 사회에 통합되어야 하며, 그들의 복지에 직접 영향을 미치는 정책의 형성과 이행에 적극적으로 참여하고, 그들의 지식과 기술을 젊은 세대와 함께 공유하여야 한다. 2) 지역사회 봉사를 위한 기회를 찾고 개발하여야 하며, 그들의 흥미와 능력에 알맞은 자원봉사자로서 봉사할 수 있어야 한다. 3) 노인들을 위한 사회운동과 단체를 형성할 수 있어야 한다."
  },
  {
    "id": "hr_ch11_q3",
    "chapter": 11,
    "question": "의료적 장애 모델에 해당하는 설명이 아닌 것은?",
    "options": [
      "손상과 장애는 구분된다.",
      "개인의 장애는 치료와 재활로 정상화되어야 한다.",
      "전문가의 역할이 중요하다.",
      "장애는 결핍과 부족의 문제이다."
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  손상과 장애는 구분된다.】 의료적 장애 모델에서 손상 그자체가 장애로 인식된다. 반면 사회적 장애모델에서는 손상과 장애를 구분하고, 손상은 있을 수 있지만 반드시 장애로 이어지지 않는다고 본다. 장애는 그 사회의 구조적·제도적 요인으로 인해 발생한다고 본다."
  },
  {
    "id": "hr_ch11_q4",
    "chapter": 11,
    "question": "사회적 관점의 임파워먼트 모델에 해당하는 것 ?",
    "options": [
      "역량강화",
      "세력화",
      "능력고취",
      "자립"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  세력화】 임파워먼트를 개인적 관점에서 바라볼 경우 어떤 이의 능력을 좀 더 높은 수준으로 끌어올리는 것으로 능력고취, 역량강화의 의미로 쓰이며 이는 자립을 의미한다. 사회적 관점의 임파워먼트는 주체적 선택권과 결정권을 갖을 수 있도록 집단적 정치적 힘의 증래를 해야하며, 이는 정치 세력화를 의미한다. 이 관점에서는 임파워먼트를 세력화, 권한강화라고 부른다."
  },
  {
    "id": "hr_ch11_q5",
    "chapter": 11,
    "question": "세이브더칠드런 창립자로 1923년에 아동권리선언문을 최초로 발표한 사람은?",
    "options": [
      "베아트리스 웹",
      "제인애덤스",
      "옥타비아힐",
      "에글렌타인 젭"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 에글렌타인 젭】"
  },
  {
    "id": "hr_ch11_q6",
    "chapter": 11,
    "question": "다음 설명에 해당하는 것은?\n모든 형태의 학대와 방임, 차별, 폭력, 고문, 징집, 부당한 형사처벌, 과도한 노동, 약물과 성폭력 등 어린이에게 유해한 것으로부터 안전할 권리",
    "options": [
      "생존권",
      "보호권",
      "발달권",
      "참여권"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  보호권】 유엔 아동권리협약에서 규정하는 아동의 4가지 권리는 생존권, 보호권, 발달권, 참여권이다. 보호권은 모든 형태의 학대와 방임, 차별, 폭력, 고문, 징집, 부당한 형사처벌, 과도한 노동, 약물과 성폭력 등 어린이에게 유해한 것으로부터 안전할 권리를 말한다."
  },
  {
    "id": "hr_ch11_q7",
    "chapter": 11,
    "question": "노인을 위한 유엔 원칙 중 소득, 가족과 지역사회의 지원 및 자조를 통해 적절한 식량, 물, 주거, 의복 및 건강보호에 접근할 수 있어야 한다는 의미를 지닌 원칙은?",
    "options": [
      "독립",
      "참여",
      "돌봄",
      "자아실현"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  독립】 노인을 위한 유엔원칙(1991년)에서 독립의 원칙은 소득, 가족과 지역사회의 지원 및 자조를 통하여 적절한 식량, 물, 주거, 의복 및 건강보호에 접근할 수 있어야 한다는 내용을 포함한다. 또한 일을 할 수 있는 기회, 교육과 훈련 프로그램 접근, 개인의 선호에 맞는 안전한 환경에서 살 수 있어야 하며 가능한 오랫동안 가정에서 살 수 있어야 한다는 원칙을 담고 있다."
  },
  {
    "id": "hr_ch11_q8",
    "chapter": 11,
    "question": "권리형 실천에 대한 의미가 아닌 것은?",
    "options": [
      "대상을 자선이나 시혜의 대상으로 본다",
      "대상을 시민으로 인식한다",
      "문제는 권리보장의 부족이다",
      "문제해결을 위해 권리침해 사회를 바꾸려고 한다."
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  대상을 자선이나 시혜의 대상으로 본다】 권리형 실천은 복지의 대상을 시민으로 인식하고 문제의 원인을 권리보장의 부족으로 본다."
  },
  {
    "id": "hr_ch12_q1",
    "chapter": 12,
    "question": "여성의 시민권을 위한 청원을 통해 여성의 법적 지위에 관심을 갖고, 남성과 동등한 권리를 가져야 한다고 주장한 인물은?",
    "options": [
      "콩도르세",
      "마르크스",
      "아리스토텔레스",
      "존 듀이"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  콩도르세】 1790년 콩도르세는 여성의 시민권을 위한 청원에서 여성도 남성처럼 이성을 가지고 있기 때문에 남성과 동등한 권리를 가져야 한다고 주장하였다. 여성의 법적 지위에 관심을 가졌다."
  },
  {
    "id": "hr_ch12_q2",
    "chapter": 12,
    "question": "여성은 단두대에 세워질 권리만이 아니라 연단에 설 권리가 있다고 주장한 인물은?",
    "options": [
      "오드리 헵번",
      "헬렌켈러",
      "올랭프 구즈",
      "울스턴크래프트"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  올랭프 구즈】 올랭프 구즈는 여성과 여성 시민의 권리선언을 발표했다. 이는 프랑스 인권 선언에 대한 비판적 선언이었다. 올랭드 구즈는 1793년 부자연스럽고 인도에 어긋난 여성이라는 이유로 단두대에서 처형을 당했다. 그녀는 여성은 단두대에 세워질 권리만이 아니라 연단에 설 권리가 있다고 주장했다."
  },
  {
    "id": "hr_ch12_q3",
    "chapter": 12,
    "question": "필라델피아 선언에 담기 노동의 의미는?",
    "options": [
      "노동은 상품이다.",
      "노동은 부품이다.",
      "노동은 상품이 아니다.",
      "노동은 수단이다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  노동은 상품이 아니다.】 노동은 우리 사회와 삶을 지탱하고 유지하는 기초로 이 세상 그리고 우리 사회에서 자연이 제공한 것 이외의 모든 것은 노동의 산물이다. 필라델피아 선언문에서 노동은 상품이 아니며, 일부의 빈곤은 전체의 번영을 위험하게 하기 때문에 연대해야 한다는 연대의 원칙을 천명했다. 필라델피아 선언은 노동자들이 인간의 존엄과 가치를 인정받고 정당한 대우를 받는 사회라야 비로소 정의로운 사회가 된다는 내용을 담고 있다."
  },
  {
    "id": "hr_ch12_q4",
    "chapter": 12,
    "question": "국제노동기구의 핵심협약으로 우리나라가 비준하지 않은 것은?",
    "options": [
      "차별(고용과 직업)협약",
      "가혹한 형태의 아동노동협약",
      "동등보수 협약",
      "강제노동철폐 협약"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 강제노동철폐 협약】 국제노동기구(ILO) 핵심협약은 결사의 자유, 강제노동금지, 차별금지, 아동노동금지 등 4개 분야에 걸쳐 8개 협약으로 구성되어 있다. 우리나라는 2021년 4월 결사의 자유(87호, 98호), 강제노동금지(29호), 차별금지(100호, 111호)와 아동노동금지(138호, 182호)를 비준하였다. 단, 강제노동금지에서 '강제노동철폐 협약(105호)'의 비준만 남겨두고 있다."
  },
  {
    "id": "hr_ch12_q5",
    "chapter": 12,
    "question": "여성운동 제2기에 대한 설명으로 옳지 않은 것은?",
    "options": [
      "신사회 운동과 더불어 성장하였다.",
      "여성에 대한 진정한 억압은 사회적 다양한 억압으로 바라보았다.",
      "여성의 의식 개선에 대한 변화를 요구하였다.",
      "여성의 정치 참여에 대한 요구를 중심으로 전개되었다."
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 여성의 정치 참여에 대한 요구를 중심으로 전개되었다.】 여성의 정치 참여에 대한 요구는 제 1기 여성운동이다."
  },
  {
    "id": "hr_ch12_q6",
    "chapter": 12,
    "question": "여성 역시 이성을 갖고 있기에 남성에게 복종하는 것이 아니라 이성에 복종해야 한다고 주장하며 남성과 동등한 여성권리를 요구한 영국의 여성은?",
    "options": [
      "메리 울스턴크래프트",
      "오드리햅버",
      "올랭프 구즈",
      "헬렌 켈러"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  메리 울스턴크래프트】 여성의 이성과 교육권을 주장한 근대 페미니즘의 선구자. 여성을 남성의 종속물이 아닌 동등한 이성을 가진 시민으로 보았으며, 맹목적인 복종이 아닌 이성에 근거한 여성의 권리와 독립을 강조했다."
  },
  {
    "id": "hr_ch12_q7",
    "chapter": 12,
    "question": "필라델피아 선언에 담긴 의미와 거리가 먼 것은?",
    "options": [
      "일부의 빈곤은 전체의 번영을 위험하게 한다.",
      "노동은 우리사회와 삶을 지탱하고 유지하는 기초이다.",
      "노동은 상품이다.",
      "노동은 상품이 아니다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  노동은 상품이다.】 필라델피아 선언에서는 ‘노동은 상품이 아니다’ 라고 선언했다."
  },
  {
    "id": "hr_ch12_q8",
    "chapter": 12,
    "question": "프랑스의 대항적 권리로 설명이 적절한 것은?",
    "options": [
      "사적 서비스가 불충분해서 발생한다.",
      "시장에서 충분히 소비할 권리를 의미한다.",
      "사적 소유를 가질 수 있는 권리를 의미한다.",
      "사회 구성원은 공공기관의 서비스가 미흡하다고 판단될 때 국가에게 적절한 조치를 취해 달라고 요구할 수 있다."
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 사회 구성원은 공공기관의 서비스가 미흡하다고 판단될 때 국가에게 적절한 조치를 취해 달라고 요구할 수 있다.】 프랑스에서는 ‘노숙의 문제는 주거권리의 문제이다’라고 인식하고 대항적 권리로 규정함. ‘사회 구성원은 대항 권리가 부여된 권리의 경우, 공공 기관의 서비스가 불충분하거나 미흡하다고 판단될 때 국가에게 적절한 조치를 취해 달라고 요구할 수 있다’"
  },
  {
    "id": "hr_ch13_q1",
    "chapter": 13,
    "question": "다음 설명에 해당하는 법전은?\n눈에는 눈, 이에는 이라는 상응보복법, 동해보복법이라고 일컬어지기도 하였다. 그러나 이 법은 과잉보복을 금지하기 위해 만들어진 것이다.",
    "options": [
      "프랑스 헌법전",
      "자유법전",
      "함무라비법전",
      "비스마르크법전"
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  함무라비법전】 눈에는 눈, 이에는 이라는 상응보복법, 동해보복법이라고 일컬어지기도 하였다. 그러나 이 법은 과잉보복을 금지하기 위해 만들어진 것이다. 과거 한 대 맞은 것을 두 대로 되갚다 보면 폭력이 보복을 부르는 악순환이 계속되기 때문에 눈을 다치면 눈만, 이를 다치면 이만을 보복하라고 제한을 둔 것이다."
  },
  {
    "id": "hr_ch13_q2",
    "chapter": 13,
    "question": "푸코의 저작 중 처벌의 역사를 보여주는 저적은?",
    "options": [
      "지식권력",
      "지식의 고고학",
      "지식과 처벌",
      "감시와 처벌"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 감시와 처벌】 푸코는 감시와 처벌을 통해 처벌의 변처사를 보여주고 있으면 그러한 변화이면에는 권력관계의 변화가 있음을 보여주고 있다. 또한 지식은 어떻게 규율권력이 되었는지를 보여준다."
  },
  {
    "id": "hr_ch13_q3",
    "chapter": 13,
    "question": "사회복지시설내 인권 중 다음 설명에 관련된 것은?\n시설에서 생활하더라도 가정이나 일반 사회에서 대우받는 것과 동일한 대우를 받을 수 있어야 하며 이는 기본적으로 한 사람이 인간적 존엄성을 가지고 있으며 인격적으로 대하여야 한다.",
    "options": [
      "생존권",
      "평등권",
      "사회권",
      "문화권"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  평등권】 평등권은 어떠한 장애의 유형이나 정도, 연령이나 성별에 따라 차별 없이 한 사람의 개인으로 존중받을 권리를 의미한다."
  },
  {
    "id": "hr_ch13_q4",
    "chapter": 13,
    "question": "사회복지시설의 입소자도 인간이 누려야 할 권리와 의무를 규정하는 것이며, 모든 사람은 법 앞에 평등해야 한다는 의미를 담은 권리는?",
    "options": [
      "법 절차적 권리",
      "법 존중의 권리",
      "권리의 구제",
      "의견 방영 권리"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  법 절차적 권리】 법은 인간이 누려야 할 권리와 의무를 규정하는 것이며, 모든 사람은 법 앞에 평등해야 한다. 살아가면서 사소한 일에서부터 명백히 부당한 일까지 권리가 침해되는 경우가 있다. 이러한 경우 시설 입소자들도 동등한 절차에 의해 필요한 도움을 받으며 권리를 구제받을 수 있어야 한다. 또한 시설에서 생활하면서 부당한 대우를 받게 될 때 이를 해결할 수 있는 방법들이 마련되어야 하며 이를 활용 할 수 있어야 한다. 국가인권위원회 및 노인시설 인권지침 등에서 제시한 것 같이 진정함의 설치, 모니터링, 시설 내 규정 마련을 통하여 시설생활이나 시설의 운영에 대해 입소자의 의견을 반영할 권리가 있다."
  },
  {
    "id": "hr_ch13_q5",
    "chapter": 13,
    "question": "다음 설명에 해당하는 것은?\n“당신은 신체를 가진다.”",
    "options": [
      "헤이비어 코퍼스",
      "자유권",
      "함무라비법전",
      "비스마르크법전"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  헤이비어 코퍼스】 헤이비어스 코퍼스는 ‘당신은 신체를 가진다’라는 라틴어로 개인이 자신의 신체를 소유한다는 의미"
  },
  {
    "id": "hr_ch13_q6",
    "chapter": 13,
    "question": "벤담의 원형 감옥의 원리와 관련이 있는 것은?",
    "options": [
      "시놉티콘",
      "옵티콘",
      "시놉시스",
      "판옵티콘"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 판옵티콘】 영국의 철학자 제러미 벤담이 제안한 원형 감옥으로, 중앙의 감시자가 자신을 드러내지 않고 모든 수용자를 감시할 수 있도록 설계된 효율적인 감시 체계"
  },
  {
    "id": "hr_ch13_q7",
    "chapter": 13,
    "question": "교정시설의 종류 중 같은 분류에 속하지 않는 것은?",
    "options": [
      "보호감호소",
      "보호관찰소",
      "특수교도소",
      "교도소"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  보호관찰소】 ②는 보호시설, ①③④는 수감시설이다."
  },
  {
    "id": "hr_ch13_q8",
    "chapter": 13,
    "question": "사회복지시설의 기능 중 보호적 기능, 교육적기능, 전문적 기능에 해당하는 기능은?",
    "options": [
      "기초적 기능",
      "고유기능",
      "파생적 기능",
      "긴급적 기능"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  기초적 기능】 ②고유기능(문화적 기능, 변호적 기능), ③파생기능(조정개발 기능, 긴급단기지원 기능)"
  },
  {
    "id": "hr_ch14_q1",
    "chapter": 14,
    "question": "특정한 나라와 계층만이 이익을 받고 나머지는 희생자로 전락한다고 보는 세계화의 관점은?",
    "options": [
      "바닥을 향한 경주",
      "업그레이드 이론",
      "탑다운 이론",
      "바튼 업 이론"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  바닥을 향한 경주】 세계화의 관점은 업그레이드 이론과 바닥을 향한 경주이론이 있다. 업그레이드 이론은 세계화를 불가피한 시대적 사명으로 보고 자유시장원리를 옹호한다. 국가 간 교육 증대로 상호이익이 증진되고 부가 증대한다는 트리클 다운 효과를 주장한다. 바닥을 향한 경주이론은 세계화는 불가피한 시대적 대세가 아니라 특정한 정치적·사회적 세력관계의 산물로 인식한다. 케인주의 경제학자, 비판적 사회과학자, 사회민주주의 정치가, 이론가 등이 지지한다. 빈곤의 세계화와 노동의 불안정성, 양극화가 세계화로 가속화되었다고 본다."
  },
  {
    "id": "hr_ch14_q2",
    "chapter": 14,
    "question": "지구촌의 기후 온난화로 생겨난 난민은?",
    "options": [
      "경제난민",
      "재난난민",
      "정치난민",
      "환경난민"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 환경난민】 환경파괴로 인해 발생하는 난민으로 기후변화나 인간의 영향에 의한 야기된 생태계 환경의 변화로 인하여 발생한 난민을 포함한다."
  },
  {
    "id": "hr_ch14_q3",
    "chapter": 14,
    "question": "적극적 평등실현조치의 개념과 거리가 먼 것은?",
    "options": [
      "실질적 평등을 추구한다.",
      "결과의 평등을 추구한다.",
      "기회의 평등을 추구한다.",
      "잠정적 조치라는 특성을 가진다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  기회의 평등을 추구한다.】 적극적 평등실현조치는 기회의 평등보다 결과의 평등·실질적 평등을 추구하는 정책이다. 개인보다는 집단에 초점을 맞춘 개념이며 항구적 정책이 아니라 구제의 목적 달성하게 되면 종료하게 되는 잠정적 조치라는 특성을 가진다."
  },
  {
    "id": "hr_ch14_q4",
    "chapter": 14,
    "question": "성장을 위해 모든 것을 갉아먹는 경제는?",
    "options": [
      "도우넛 경제",
      "애벌레 경제",
      "케인즈주의 경제",
      "사민주의 경제"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  애벌레 경제】 애벌레가 먹고 소화시키고 배설하듯, 지구에서 자원을 뽑아 온갖 제품을 만들고 소비자에게 팔아 가능한 한 빨리 쓴 다음 버리게 하는 공급 사슬의 모습을 애벌레 경제로 케이트 레이워스는 묘사하고 있다."
  },
  {
    "id": "hr_ch14_q5",
    "chapter": 14,
    "question": "낙수효과와 관련된 것은 ?",
    "options": [
      "바닥을 향한 경주",
      "업그레이드 이론",
      "다운그레이드 이론",
      "양극화이론"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  업그레이드 이론】 세계화가 노동력의 경쟁력을 높이고, 부유한 국가 및 자본가들이 부를 창출하여 부가 넘쳐나면서 일어난 “낙수 효과”가 지구촌의 경제 발전에 긍정적인 영향을 미친다는 주장"
  },
  {
    "id": "hr_ch14_q6",
    "chapter": 14,
    "question": "독일의 자연과학자 알렉산더 폰 훔볼트가 처음 사용한 용어로, 그가 19세기 초에 인류의 행위로 지구가 황폐화될 수 있다고 경고한 것과 관련이 있는 것은?",
    "options": [
      "기후변화",
      "온난화",
      "기후위기",
      "기후난민"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  기후변화】 '기후변화'라는 용어는 독일의 자연과학자 알렉산더 폰 훔볼트가 처음 사용한 용어이다. 그는 19세기 초에 인류의 행위로 지구가 황폐화될 수 있다고 경고하였다. '기후위기'라는 표현은 가디언 편집국장 캐서린 바이너가 2019년 10월에 인류의 큰 재앙을 초래할 수 있는 상황임을 강조하고자 사용한 표현으로, 기후변화와는 다른 개념이다."
  },
  {
    "id": "hr_ch14_q7",
    "chapter": 14,
    "question": "자본주의가 모든 것을 소모하는 것을 상징적으로 드러낸 것과 관련이 있는 것은?",
    "options": [
      "인간의 얼굴을 한 자본주의",
      "사회민주주의",
      "도넛 경제학",
      "애벌레 경제학"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 애벌레 경제학】 애벌레 경재학학은 자본주의는 이익을 추구하기 위해 모든 것을 소모하고 착취한다는 개념을 포함함"
  },
  {
    "id": "hr_ch14_q8",
    "chapter": 14,
    "question": "돌진적 근대화를 상징하는 것은?",
    "options": [
      "둘리경제",
      "키클롭스 외눈박이 거인의 질주",
      "수정자본주의경제",
      "케인스주의 경제"
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  키클롭스 외눈박이 거인의 질주】 ②앞만 보고 달리는 외눈박이 거인처럼 오직 경제 성장과 효율성만을 향해 질주하며 그 과정에서 발생하는 인권이나 복지, 민주주의 등의 가치를 간과했던 과거의 발전 모델을 상징하는 표현이다. ③과 ④는 국가가 경제에 개입하는 자본주의의 특정 이론으로, 한국의 특수한 발전 과정을 상징하는 문학적·사회학적 비유인 2번과는 성격이 다르다."
  },
  {
    "id": "hr_ch15_q1",
    "chapter": 15,
    "question": "인간과 동물을 구분 짓는 설명으로 맞는 것은?",
    "options": [
      "인간과 동물은 삶의 목표가 생존에 있다.",
      "인간은 역사적 존재이지만, 동물은 탈역사적 존재이다.",
      "인간은 위험을 신호로 인식하는 반면, 동물은 위험을 성찰한다.",
      "동물은 행위의 목표를 창조로 삼고 인간은 적응으로 삼는다."
    ],
    "answer": 1,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ②번  인간은 역사적 존재이지만, 동물은 탈역사적 존재이다.】 해설표: 동물은 삶의 목표가 생존, 역사적 존재가 탈역사적(오늘=내일), 위험에 대해 하나의 신호로 인식, 행위의 목표가 적응과 물리적 필요의 충족. / 인간은 삶의 목표가 실존, 역사적 존재(오늘≠내일), 위험에 대해 삶에 대한 성찰, 행위의 목표가 창조와 재창조."
  },
  {
    "id": "hr_ch15_q2",
    "chapter": 15,
    "question": "시대별 인간과 비인간에 대한 설명으로 맞는 것은?",
    "options": [
      "봉건제 사회에서 왕을 제외한 이들은 비인간적 존재였다.",
      "이행기와 근대에는 부르주아지를 제외한 모든 사람이 인간으로 인식되었다.",
      "복지국가에서는 인간과 비인간의 구분이 없고 모든 시민은 인간으로 인정되었다.",
      "근대사회에서는 귀족과 영주들만이 인간으로 인정되었다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  복지국가에서는 인간과 비인간의 구분이 없고 모든 시민은 인간으로 인정되었다.】 해설표: 봉건제(인간: 귀족과 영주, 비인간: 농노), 이행기와연대(인간: 부르주아지, 비인간: 나머지), 복지국가(인간: 시민, 비인간: 시민)."
  },
  {
    "id": "hr_ch15_q3",
    "chapter": 15,
    "question": "타인의 정서에 공감하는 것은 정치적인 것이라 말한 철학자는?",
    "options": [
      "랑시에르",
      "헤겔",
      "마르크스",
      "하이예크"
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  랑시에르】 자크 랑시에르는 타인의 정서에 공감하는 것은 가장 정치적인 것이라고 했다. 나도 그 위험에 노출되는 당사자일 수 있다는 것 그것의 공감은 바로 정치적인 것이다."
  },
  {
    "id": "hr_ch15_q4",
    "chapter": 15,
    "question": "인간을 동물과 구별하는 설명으로 맞는 것은?",
    "options": [
      "인간의 삶의 목표는 실존에 있다.",
      "인간은 탈역사적 존재로 오늘과 내일이 같다.",
      "인간은 위험을 하나의 신호로 인식한다.",
      "인간은 행위의 목표를 물질적 필요의 충족으로 삼는다."
    ],
    "answer": 0,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ①번  인간의 삶의 목표는 실존에 있다.】 ①정답. ②인간의 오늘과 내일은 다르다. ③인간은 위험에서 삶에 대한 성찰을한다. ④인간의 행위의 목표는 창조와 재창조이다."
  },
  {
    "id": "hr_ch15_q5",
    "chapter": 15,
    "question": "이데올로기 관점에 따른 인간에 대한 설명으로 틀린 것은?",
    "options": [
      "자유주의 인간은 국가로부터의 자유를 요구한다.",
      "사회주의 인간은 노동하지 않을 권리를 주장한다.",
      "사회민주주의 인간은 국가에로의 자유를 요구한다.",
      "자유주의 인간은 노동하지 않을 권리를 주장한다."
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 자유주의 인간은 노동하지 않을 권리를 주장한다.】 자유주의 인간은 자유권과 국가로부터의 자유를 요구한다."
  },
  {
    "id": "hr_ch15_q6",
    "chapter": 15,
    "question": "인간의 활동이 지구의 기후와 환경에 영향을 미치고 지구를 변화시키는 시대를 일컫는 지질학적 용어는?",
    "options": [
      "쥐라기",
      "석탄기",
      "플리오세",
      "인류세"
    ],
    "answer": 3,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: 4번 인류세】 ④는 인간 활동이 지구 환경을 변화시킨 시대를 뜻하는 인류세(Anthropocene)다. 산업혁명 이후 인간이 자연환경에 지배적인 영향을 미친 것을 하나의 새로운 지질 시대적 단위로 구분한 용어다. ①②③은 과거의 자연적 지질 시대를 구분하는 명칭으로, 인간의 개입에 의한 환경 변화와는 무관하다."
  },
  {
    "id": "hr_ch15_q7",
    "chapter": 15,
    "question": "설명식 교육과 관련된 것은?",
    "options": [
      "현실을 하나의 문제로 인식한다.",
      "인간을 주체적 존재로 본다.",
      "잘 교육받은 인간은 잘 적응하는 인간이다.",
      "교육방법은 대화와 의사소통방식이다."
    ],
    "answer": 2,
    "occurrence": [
      "워크북"
    ],
    "frequencyCount": 1,
    "explanation": "【정답: ③번  잘 교육받은 인간은 잘 적응하는 인간이다.】 ①은 문제 제기식 교육의 특징이다. 프레이리의 관점에서 설명식(은행 저금식) 교육은 현실을 고정된 것으로 주입하여 학생을 순응하게 만들지만, 문제 제기식 교육은 현실을 비판적으로 검토할 ‘문제’로 인식하게 한다. ③은 설명식 교육의 전형적인 목적(사회 적응)이며, ②④는 문제 제기식 교육이 지향하는 주체적이고 민주적인 방법론이다."
  }
]
);
