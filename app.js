/**
 * app.js — 사회복지학과 학습 허브 핵심 로직
 *
 * 과목 데이터는 data/subject1.js ~ data/subject6.js 에 분리됨.
 * registerSubject(id, summaryData, quizData) 로 과목 추가 가능.
 *
 * 새 과목 추가 방법:
 *   1. data/subject7.js 생성 후 registerSubject(7, {...}, [...]) 호출
 *   2. index.html의 <script src="data/subject7.js"></script> 추가
 *   3. index.html의 HTML에 과목 카드 블록 추가
 *   4. SUBJECT_META 에 7번 항목 추가
 */

/* ══════════════════════════════════════════
   데이터 레지스트리
   - 각 data/subjectN.js 파일이 registerSubject()를 호출해 채움
══════════════════════════════════════════ */
const SUMMARY_DATA = {};
const QUIZ_BANK = {};

/**
 * 과목 데이터를 앱에 등록합니다.
 * @param {number} id - 과목 ID (1~6, 또는 새 과목 번호)
 * @param {object} summaryData - 요점정리 데이터 ({ title, subtitle, icon, chapters })
 * @param {Array}  quizData    - 퀴즈 문제 배열 ([{ id, chapter, question, options, answer, explanation }])
 */
function registerSubject(id, summaryData, quizData) {
  SUMMARY_DATA[id] = summaryData;
  QUIZ_BANK[id]    = quizData;
}

/** 메인 페이지 글자 크기 설정 */
function setIdxFs(size, key) {
  document.documentElement.style.setProperty('--fs', size + 'px');
  document.querySelectorAll('.idx-fsb').forEach(b => {
    // 버튼 텍스트 대신 data 속성으로 비교
    b.classList.toggle('active', b.getAttribute('data-key') === key);
  });
  try { localStorage.setItem('idxFontKey', JSON.stringify({ px: size, label: key })); } catch(e) {}
}

/* ════════════════════════════════════════════════════════════
   0. 메인 전체 검색 기능
════════════════════════════════════════════════════════════ */

/** 검색 오버레이 열기 */
function openMainSearch() {
  const ov = document.getElementById('main-search-overlay');
  ov.classList.add('open');
  setTimeout(() => document.getElementById('msrInput').focus(), 100);
}

/** 검색 오버레이 닫기 */
function closeMainSearch() {
  document.getElementById('main-search-overlay').classList.remove('open');
  clearMainSearch();
}

/** 검색어 초기화 */
function clearMainSearch() {
  const inp = document.getElementById('msrInput');
  inp.value = '';
  document.getElementById('msrClearBtn').style.display = 'none';
  renderMsrHint();
}

/** 힌트 칩으로 검색어 설정 */
function setMainSearch(kw) {
  const inp = document.getElementById('msrInput');
  inp.value = kw;
  doMainSearch(kw);
}

/** HTML 태그 제거 유틸 */
function stripHtml(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

/** 하이라이트 처리 */
function highlightKw(text, kw) {
  if (!kw) return text;
  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.replace(new RegExp(escaped, 'gi'), m => `<mark>${m}</mark>`);
}

/** 힌트 화면 복원 */
function renderMsrHint() {
  document.getElementById('msrBody').innerHTML = `
    <div class="msr-hint" id="msrHint">
      <div class="hint-icon">🔍</div>
      <p>모든 과목의 요약정리 내용을 한 번에 검색할 수 있습니다.<br>키워드를 입력하면 관련 카드가 바로 표시됩니다.</p>
      <div class="hint-chips">
        <span class="hint-chip" onclick="setMainSearch('생존권')">생존권</span>
        <span class="hint-chip" onclick="setMainSearch('사회보험')">사회보험</span>
        <span class="hint-chip" onclick="setMainSearch('인권')">인권</span>
        <span class="hint-chip" onclick="setMainSearch('복지국가')">복지국가</span>
        <span class="hint-chip" onclick="setMainSearch('사회보장')">사회보장</span>
        <span class="hint-chip" onclick="setMainSearch('노동')">노동</span>
        <span class="hint-chip" onclick="setMainSearch('급여')">급여</span>
        <span class="hint-chip" onclick="setMainSearch('지역사회')">지역사회</span>
      </div>
    </div>`;
}

/** 과목별 테마 색상 */
const SUBJ_COLORS = {
  1:'#2563eb', 2:'#7c3aed', 3:'#059669', 4:'#d97706', 5:'#dc2626', 6:'#0891b2'
};

/** 실제 검색 실행 */
function doMainSearch(query) {
  const q = query.trim();
  const clearBtn = document.getElementById('msrClearBtn');
  clearBtn.style.display = q ? 'block' : 'none';

  if (!q) { renderMsrHint(); return; }

  // SUMMARY_DATA 전체 탐색
  const results = []; // { subjectId, subjectTitle, subjectIcon, chapterIdx, chapterNum, chapterName, cardIcon, cardTitle, snippet }

  Object.keys(SUMMARY_DATA).forEach(sid => {
    const subj = SUMMARY_DATA[sid];
    if (!subj.chapters) return;
    subj.chapters.forEach((ch, chapterIdx) => {
      if (!ch.cards) return;
      ch.cards.forEach(card => {
        const plain = stripHtml(card.html || '') + ' ' + (card.title || '');
        if (plain.toLowerCase().includes(q.toLowerCase())) {
          // 스니펫: 키워드 주변 80자
          const idx = plain.toLowerCase().indexOf(q.toLowerCase());
          const start = Math.max(0, idx - 30);
          const raw = plain.slice(start, start + 120).trim();
          const snippet = (start > 0 ? '…' : '') + raw + (raw.length >= 120 ? '…' : '');
          results.push({
            subjectId: parseInt(sid),
            subjectTitle: subj.title,
            subjectIcon: subj.icon,
            chapterIdx,
            chapterNum: ch.num,
            chapterName: ch.name,
            cardIcon: card.icon,
            cardTitle: card.title,
            snippet
          });
        }
      });
    });
  });

  renderMsrResults(results, q);
}

/** 결과 렌더링 */
function renderMsrResults(results, q) {
  const body = document.getElementById('msrBody');
  if (!results.length) {
    body.innerHTML = `
      <div class="msr-no-result">
        <div class="no-icon">🔎</div>
        <p><b>"${q}"</b>에 해당하는 내용을 찾지 못했습니다.<br>다른 키워드로 검색해보세요.</p>
      </div>`;
    return;
  }

  // 과목별 그룹화
  const groups = {};
  results.forEach(r => {
    if (!groups[r.subjectId]) groups[r.subjectId] = [];
    groups[r.subjectId].push(r);
  });

  let html = `<div class="msr-result-bar">
    <span class="msr-result-count">검색 결과 ${results.length}건</span>
    <span class="msr-result-sub">"${q}" · ${Object.keys(groups).length}개 과목</span>
  </div>`;

  Object.keys(groups).sort((a,b)=>a-b).forEach(sid => {
    const grp = groups[sid];
    const color = SUBJ_COLORS[sid] || '#64748b';
    html += `<div class="msr-subject-group">
      <div class="msr-subject-label">
        <span class="subj-badge" style="background:${color}">${grp[0].subjectIcon}</span>
        ${grp[0].subjectTitle}
        <span style="margin-left:auto;font-size:.85em;font-weight:700;color:${color}">${grp.length}건</span>
    </div>`;
    grp.forEach(r => {
      const hl = highlightKw(r.snippet, q);
      const titleHl = highlightKw(r.cardTitle, q);
      const cardTitleArg = JSON.stringify(r.cardTitle).replace(/'/g, '&#39;');
      html += `<div class="msr-result-card" onclick='msrGoSummary(${r.subjectId}, ${r.chapterIdx}, ${cardTitleArg})'>
        <div class="msr-rc-top">
          <span class="msr-rc-chapter" style="background:${color}18;color:${color}">${r.chapterNum} · ${r.chapterName}</span>
          <span class="msr-rc-arrow">›</span>
        </div>
        <div class="msr-rc-title">${r.cardIcon} ${titleHl}</div>
        <div class="msr-rc-snippet">${hl}</div>
      </div>`;
    });
    html += `</div>`;
  });

  body.innerHTML = html;
}

/** 검색 결과에서 해당 요약 카드로 이동 */
function msrGoSummary(subjectId, chapterIdx, cardTitle) {
  closeMainSearch();
  goSummary(subjectId);
  goSumCard(chapterIdx, cardTitle);
}

/* ════════════════════════════════════════════════════════════
   1. 뷰 전환 (Navigation)
════════════════════════════════════════════════════════════ */

/** 특정 뷰를 활성화하고 나머지를 숨깁니다 */
function showView(id) {
  document.querySelectorAll('.app-view').forEach(v => v.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/** 메인 인덱스로 이동 */
function goIndex() {
  showView('view-index');
  updateWrongNoteMainBtn();
  renderResumeBanner();
}

const SUBJECT_FILTER_STORAGE_KEY = 'sw-study-selected-subjects';
const selectedSubjectFilters = new Set();

/** 메인 과목 목록에서 선택한 과목들을 표시 */
function toggleSubjectFilter(subjectId, btn) {
  const allBtn = document.querySelector('.subject-filter-btn[data-filter="all"]');

  if (subjectId === 'all') {
    selectedSubjectFilters.clear();
    document.querySelectorAll('.subject-filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  } else {
    const key = String(subjectId);
    if (selectedSubjectFilters.has(key)) {
      selectedSubjectFilters.delete(key);
      if (btn) btn.classList.remove('active');
    } else {
      selectedSubjectFilters.add(key);
      if (btn) btn.classList.add('active');
    }

    if (allBtn) allBtn.classList.remove('active');
    if (selectedSubjectFilters.size === 0 && allBtn) {
      allBtn.classList.add('active');
    }
  }

  saveSubjectFilterState();
  applySubjectFilterState();
}

/** 선택한 과목 필터 상태 저장 */
function saveSubjectFilterState() {
  localStorage.setItem(SUBJECT_FILTER_STORAGE_KEY, JSON.stringify([...selectedSubjectFilters]));
}

/** 저장된 과목 필터 상태 복원 */
function restoreSubjectFilterState() {
  try {
    const saved = JSON.parse(localStorage.getItem(SUBJECT_FILTER_STORAGE_KEY) || '[]');
    selectedSubjectFilters.clear();
    saved.forEach(id => {
      if (['1','2','3','4','5','6'].includes(String(id))) {
        selectedSubjectFilters.add(String(id));
      }
    });
  } catch (e) {
    selectedSubjectFilters.clear();
  }

  document.querySelectorAll('.subject-filter-btn').forEach(btn => {
    const key = btn.dataset.filter;
    btn.classList.toggle('active', key === 'all' ? selectedSubjectFilters.size === 0 : selectedSubjectFilters.has(key));
  });

  applySubjectFilterState();
}

/** 과목 필터 상태를 화면에 반영 */
function applySubjectFilterState() {
  const showAll = selectedSubjectFilters.size === 0;
  document.querySelectorAll('#view-index .subject-card[data-subject-id]').forEach(card => {
    card.classList.toggle('is-hidden', !showAll && !selectedSubjectFilters.has(card.dataset.subjectId));
  });

  const label = document.getElementById('subjectListLabel');
  if (label) {
    label.textContent = showAll ? '✅ 학습 가능 과목' : `✅ 선택한 과목 ${selectedSubjectFilters.size}개`;
  }
}

restoreSubjectFilterState();

/** 요점정리 뷰로 이동 (subjectId: 1~6) */
function goSummary(subjectId) {
  renderSummaryView(subjectId);
  showView('view-summary');
  // 마지막 위치 저장
  saveLastPosition({ type:'summary', subjectId, chapterIdx:0 });
}

/** 퀴즈 뷰로 이동 (subjectId: 1~6) */
function goQuiz(subjectId) {
  initQuizView(subjectId);
  showView('view-quiz');
  // 마지막 위치 저장
  saveLastPosition({ type:'quiz', subjectId });
}


/* ════════════════════════════════════════════════════════════
   2. 요점정리 데이터 (SUMMARY_DATA)
   ─────────────────────────────────────────────────────────
   구조:
   {
     subjectId: {
       title, subtitle, icon,
       chapters: [
         { num, name, cards: [{ icon, title, html }] }
       ]
     }
   }
   
   ✏️ 사용자 수정 방법:
   - 챕터 추가: chapters 배열에 객체 추가
   - 카드 추가: 해당 챕터의 cards 배열에 { icon, title, html } 추가
   - html 내에는 .pts, .hbox, .comp-table 등 스타일 클래스 사용 가능
════════════════════════════════════════════════════════════ */


/* ════════════════════════════════════════════════════════════
   3. 요점정리 렌더링 (Summary Renderer)
════════════════════════════════════════════════════════════ */

/** 특정 과목의 요점정리 뷰를 렌더링합니다 */
let currentSummarySubjectId = 1; // 현재 요점정리 과목 추적

function renderSummaryView(subjectId) {
  const data = SUMMARY_DATA[subjectId];
  if (!data) return;
  currentSummarySubjectId = subjectId;

  // 헤더 정보 업데이트
  document.getElementById('sum-title-text').textContent = data.icon + ' ' + data.title + ' 요점정리';
  document.getElementById('sum-subtitle-text').textContent = data.subtitle;

  // 챕터 내비 버튼 생성
  const nav = document.getElementById('sumChNav');
  nav.innerHTML = data.chapters.map((ch, i) =>
    `<button class="sum-ch-btn${i===0?' active':''}" onclick="showSumCh(${i},this)">${ch.num}</button>`
  ).join('');

  // 챕터 섹션 및 카드 생성 (즐겨찾기 버튼 포함)
  const main = document.getElementById('sumMain');
  main.innerHTML = data.chapters.map((ch, i) => {
    // 이 강의 문제 수 미리 계산
    const chNum = parseInt(ch.num);
    const bank = (QUIZ_BANK[subjectId] || []).filter(q => q.chapter === chNum);
    const qCount = bank.length;
    const btnLabel = qCount > 0
      ? `<span class="cqb-count">${qCount}문제</span>`
      : `<span class="cqb-none">문제 없음</span>`;

    return `
    <section class="ch-section${i===0?' active':''}" id="sumSec${i}">
      <div class="ch-title">
        <span class="ch-num">${ch.num}</span>
        <span class="ch-name">${ch.name}</span>
      </div>
      ${ch.cards.map(card => {
        const favKey = makeFavKey(subjectId, i, card.title);
        const isFav = isFavorite(favKey);
        return `
        <div class="card" data-fav-key="${favKey}">
          <button class="fav-btn${isFav?' active':''}"
            onclick="toggleFav(${subjectId},${i},'${card.title.replace(/'/g,"\\'")}','${card.icon}',this)"
            title="${isFav?'즐겨찾기 해제':'즐겨찾기 추가'}">${isFav?'⭐':'☆'}</button>
          <div class="card-head">
            <span class="card-icon">${card.icon}</span>
            <span class="card-title">${card.title}</span>
          </div>
          ${card.html}
        </div>`;
      }).join('')}
      <button class="ch-quiz-btn" onclick="openRqModal(${subjectId}, ${chNum}, '${ch.num} ${ch.name.replace(/'/g,"\\'")}')">
        📝 이 강 연습문제 보기 ${btnLabel}
      </button>
    </section>`;
  }).join('');

  // 검색 인덱스 초기화
  sumSearchIdx = null;
  document.getElementById('sumSearchInput').value = '';
  document.getElementById('sumClearBtn').style.display = 'none';
  document.getElementById('sumSearchResults').style.display = 'none';

  // 글씨 크기 복원
  try {
    const saved = JSON.parse(localStorage.getItem('sumFontKey'));
    if (saved) setSumFs(saved.px, saved.label);
    else setSumFs(15, '보통');
  } catch(e) { setSumFs(15, '보통'); }
}

/** 챕터 탭 전환 */
function showSumCh(idx, btn) {
  // 검색 결과가 열려 있으면 닫기
  const sr = document.getElementById('sumSearchResults');
  if (sr && sr.style.display !== 'none') clearSumSearch();

  document.querySelectorAll('#sumMain .ch-section').forEach((s, i) => {
    s.classList.toggle('active', i === idx);
  });
  document.querySelectorAll('#sumChNav .sum-ch-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // 마지막 챕터 위치 저장
  saveLastPosition({ type:'summary', subjectId: currentSummarySubjectId, chapterIdx: idx });
}

/** 글씨 크기 조절 (요점정리 전용) */
function setSumFs(px, label) {
  document.documentElement.style.setProperty('--fs', px + 'px');
  document.querySelectorAll('.sum-fs-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.trim() === label);
  });
  try { localStorage.setItem('sumFontKey', JSON.stringify({ px, label })); } catch(e) {}
}

/* ── 검색 기능 ── */
let sumSearchIdx = null;

function buildSumSearchIdx() {
  const idx = [];
  document.querySelectorAll('#sumMain .ch-section').forEach((sec, secIdx) => {
    const chNum = (sec.querySelector('.ch-num') || {}).textContent || '';
    const chTitle = (sec.querySelector('.ch-name') || {}).textContent || '';
    sec.querySelectorAll('.card').forEach(card => {
      const cardTitle = (card.querySelector('.card-title') || {}).textContent || '';
      const cardText = card.innerText || '';
      idx.push({ secIdx, chNum, chTitle, cardTitle, cardText });
    });
  });
  return idx;
}

function ehSum(s) {
  return String(s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function sumHighlight(text, kw) {
  const parts = text.split(new RegExp('(' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'));
  return parts.map(p => p.toLowerCase() === kw.toLowerCase() ? '<mark>' + ehSum(p) + '</mark>' : ehSum(p)).join('');
}

function syncSumSearch(val) {
  const inp1 = document.getElementById('sumSearchInput');
  if (inp1) inp1.value = val;
  const clr = document.getElementById('sumClearBtn');
  if (clr) clr.style.display = val ? 'block' : 'none';
  const clr2 = document.getElementById('sumClearBtn2');
  if (clr2) clr2.style.display = val ? 'block' : 'none';
  doSumSearch(val);
}

function renderSrHits(hits, kw) {
  document.getElementById('sumSrCount').textContent = hits.length + '개 결과';
  if (hits.length === 0) {
    document.getElementById('sumSrBody').innerHTML = '<div class="no-result"><div class="nri">🔍</div><p>결과가 없습니다.</p></div>';
    return;
  }
  document.getElementById('sumSrBody').innerHTML = hits.map(function(item) {
    var lines = item.cardText.split('\n').map(function(l){return l.trim();})
      .filter(function(l){ return l.length > 3 && l.toLowerCase().indexOf(kw) !== -1; });
    var snippet = sumHighlight(lines.slice(0,3).join(' … ').slice(0,160), kw);
    var titleSafe = item.cardTitle.replace(/'/g, "&#39;");
    return '<div class="sr-item">'
      + '<div class="sr-chip" onclick="goSumChapter(' + item.secIdx + ')" title="이 챕터로 이동">' + ehSum(item.chNum) + ' · ' + ehSum(item.chTitle) + '</div>'
      + '<div class="sr-card-title" onclick="goSumCard(' + item.secIdx + ',\'' + titleSafe + '\')">' + ehSum(item.cardTitle) + '</div>'
      + '<div class="sr-snippet" onclick="goSumCard(' + item.secIdx + ',\'' + titleSafe + '\')">' + snippet + '</div>'
      + '</div>';
  }).join('');
}

function buildSrChNav(hits, q) {
  var nav = document.getElementById('srChNav');
  if (!nav) return;
  var allChaps = [];
  var seen = {};
  if (sumSearchIdx) {
    sumSearchIdx.forEach(function(item) {
      if (!seen[item.secIdx]) {
        seen[item.secIdx] = true;
        allChaps.push({ secIdx: item.secIdx, chNum: item.chNum });
      }
    });
  }
  nav.innerHTML = allChaps.map(function(ch) {
    return '<button class="sr-ch-btn" onclick="goSumChapter(' + ch.secIdx + ')">' + ch.chNum + '</button>';
  }).join('');
}

function filterSrCh(secIdx, btn, q) {
  document.querySelectorAll('.sr-ch-btn').forEach(function(b){ b.classList.remove('active'); });
  btn.classList.add('active');
  if (!sumSearchIdx) sumSearchIdx = buildSumSearchIdx();
  var kw = q.toLowerCase();
  var hits = sumSearchIdx.filter(function(item){ return item.cardText.toLowerCase().indexOf(kw) !== -1; });
  if (secIdx !== null) hits = hits.filter(function(item){ return item.secIdx === secIdx; });
  renderSrHits(hits, kw);
}

function doSumSearch(q) {
  q = q.trim();
  document.getElementById('sumClearBtn').style.display = q ? 'block' : 'none';
  var inp2 = document.getElementById('sumSearchInput2');
  if (inp2 && inp2.value !== q) inp2.value = q;
  var clr2 = document.getElementById('sumClearBtn2');
  if (clr2) clr2.style.display = q ? 'block' : 'none';
  if (!q) { document.getElementById('sumSearchResults').style.display = 'none'; var nav=document.getElementById('srChNav'); if(nav) nav.innerHTML=''; return; }
  if (!sumSearchIdx) sumSearchIdx = buildSumSearchIdx();
  var kw = q.toLowerCase();
  var hits = sumSearchIdx.filter(function(item){ return item.cardText.toLowerCase().indexOf(kw) !== -1; });
  renderSrHits(hits, kw);
  document.getElementById('sumSearchResults').style.display = 'block';
  buildSrChNav(hits, q);
}

function goSumCard(secIdx, cardTitle) {
  clearSumSearch();
  const targetBtn = [...document.querySelectorAll('#sumChNav .sum-ch-btn')]
    .find((b, i) => i === secIdx);
  showSumCh(secIdx, targetBtn);
  setTimeout(() => {
    const sec = document.querySelectorAll('#sumMain .ch-section')[secIdx];
    if (!sec) return;
    let found = null;
    sec.querySelectorAll('.card').forEach(card => {
      if ((card.querySelector('.card-title')||{}).textContent === cardTitle) found = card;
    });
    if (found) {
      found.style.outline = '3px solid #2563eb';
      found.style.outlineOffset = '3px';
      found.scrollIntoView({ behavior:'smooth', block:'center' });
      setTimeout(() => { found.style.outline=''; found.style.outlineOffset=''; }, 2500);
    }
  }, 180);
}

function goSumChapter(secIdx) {
  clearSumSearch();
  var btns = document.querySelectorAll('#sumChNav .sum-ch-btn');
  var targetBtn = btns[secIdx] || null;
  showSumCh(secIdx, targetBtn);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function clearSumSearch() {
  document.getElementById('sumSearchInput').value = '';
  document.getElementById('sumClearBtn').style.display = 'none';
  var inp2 = document.getElementById('sumSearchInput2');
  if (inp2) inp2.value = '';
  var clr2 = document.getElementById('sumClearBtn2');
  if (clr2) clr2.style.display = 'none';
  var nav = document.getElementById('srChNav');
  if (nav) nav.innerHTML = '';
  document.getElementById('sumSearchResults').style.display = 'none';
}


/* ════════════════════════════════════════════════════════════

/* ════════════════════════════════════════════════════════════
   5. 퀴즈 엔진 (Quiz Engine)
════════════════════════════════════════════════════════════ */

/* 과목별 메타 정보 */
const SUBJECT_META = {
  1: { name:'사회복지학개론', icon:'🌍', range:'1~15강', color:'var(--accent)' },
  2: { name:'사회복지법제와 실천', icon:'⚖️', range:'1~15강', color:'var(--purple)' },
  3: { name:'사회복지와 인권', icon:'🤝', range:'0~15강', color:'var(--green)' },
  4: { name:'산업복지론', icon:'🏭', range:'1~15강', color:'var(--orange)' },
  5: { name:'프로그램 개발과 평가', icon:'📊', range:'1~15강', color:'var(--red)' },
  6: { name:'사회복지윤리와 철학', icon:'💭', range:'1~15강', color:'var(--cyan)' }
};

/* 현재 퀴즈 상태 */
let currentSubjectId = 1;
let quizList = [];      // 선택된 문제 배열
let quizCurrent = 0;    // 현재 문제 인덱스
let quizAnswers = [];   // 사용자 답변 배열 (-1: 미답)
let quizCorrect = [];   // 정답 여부 배열
let quizLen = 0;        // 출제 문항 수

/** 퀴즈 뷰 초기화 (과목 선택 → 시작 화면 설정) */
function initQuizView(subjectId) {
  currentSubjectId = subjectId;
  const meta = SUBJECT_META[subjectId];
  const bank = QUIZ_BANK[subjectId] || [];

  // 타이틀 업데이트
  document.getElementById('qz-title-text').textContent = meta.icon + ' ' + meta.name;
  document.getElementById('qz-hero-icon').textContent = meta.icon;
  document.getElementById('qz-hero-title').textContent = meta.name;
  document.getElementById('qz-hero-desc').textContent =
    `${meta.range} 연습문제 기반 퀴즈\n매 시도마다 랜덤 ${Math.min(25, bank.length)}문항이 출제됩니다`;
  document.getElementById('qz-info-total').textContent = bank.length + '개';
  document.getElementById('qz-info-count').textContent = Math.min(25, bank.length) + '개';
  document.getElementById('qz-info-range').textContent = meta.range;

  // 시작 화면 표시
  showQzScreen('qz-start');

  // 폰트 크기 복원
  try {
    const f = JSON.parse(localStorage.getItem('qzFontKey'));
    if (f) setQzFs(f.px, f.label);
    else setQzFs(16, '보통');
  } catch(e) { setQzFs(16, '보통'); }
}

/** 퀴즈 시작 */
function startQuiz() {
  const bank = QUIZ_BANK[currentSubjectId] || [];
  if (bank.length === 0) { alert('문제가 없습니다. QUIZ_BANK에 문제를 추가해주세요.'); return; }

  quizLen = Math.min(25, bank.length);
  quizList = shuffle([...bank]).slice(0, quizLen);
  quizCurrent = 0;
  quizAnswers = new Array(quizLen).fill(-1);
  quizCorrect = new Array(quizLen).fill(false);

  // 결과 확인 버튼 초기화
  document.getElementById('qz-check-btn').disabled = true;
  // 문항 수 분모 업데이트
  document.getElementById('qz-res-denom').textContent = '/ ' + quizLen;

  showQzScreen('qz-quiz');
  renderQzQuestion();
  renderQzGrid();
  window.scrollTo({ top: 0 });
}

/** 퀴즈 화면 전환 */
function showQzScreen(id) {
  document.querySelectorAll('.qz-screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/** 문제 렌더링 */
function renderQzQuestion() {
  const q = quizList[quizCurrent];
  const idx = quizCurrent;

  document.getElementById('qz-prog-count').textContent = `${idx+1} / ${quizLen}`;
  document.getElementById('qz-prog-fill').style.width = ((idx+1)/quizLen*100) + '%';
  document.getElementById('qz-chapter-badge').textContent = `📖 제${q.chapter}강`;
  document.getElementById('qz-q-number').textContent = `문제 ${idx+1}`;
  document.getElementById('qz-q-text').textContent = q.question;

  const optEl = document.getElementById('qz-options');
  optEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt';
    btn.textContent = `${ ['①','②','③','④'][i] } ${opt}`;
    btn.onclick = () => qzSelectAnswer(i);
    optEl.appendChild(btn);
  });

  document.getElementById('qz-explanation').classList.remove('show');

  if (quizAnswers[idx] !== -1) renderQzAnswered(idx);

  document.getElementById('qz-btn-prev').disabled = idx === 0;
  document.getElementById('qz-btn-next').disabled = idx === quizLen - 1;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** 답변 선택 */
function qzSelectAnswer(chosen) {
  if (quizAnswers[quizCurrent] !== -1) return;
  const q = quizList[quizCurrent];
  quizAnswers[quizCurrent] = chosen;
  quizCorrect[quizCurrent] = chosen === q.answer;
  renderQzAnswered(quizCurrent);
  renderQzGrid();
  if (quizAnswers.every(a => a !== -1))
    document.getElementById('qz-check-btn').disabled = false;
}

/** 답변 완료 상태 렌더링 */
function renderQzAnswered(idx) {
  const q = quizList[idx];
  const chosen = quizAnswers[idx];
  const opts = document.getElementById('qz-options').querySelectorAll('.opt');

  opts.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    else if (i === chosen && chosen !== q.answer) btn.classList.add('wrong');
  });

  const occEl = document.getElementById('qz-occ-tag');
  occEl.innerHTML = q.occurrence && q.occurrence.length
    ? q.occurrence.map(o => `<span class="occurrence-tag">📌 기출:${o}</span>`).join(' ')
    : '';
  document.getElementById('qz-exp-text').textContent = q.explanation;
  document.getElementById('qz-explanation').classList.add('show');
}

/** 이전/다음 이동 */
function qzNavigate(dir) {
  const next = quizCurrent + dir;
  if (next < 0 || next >= quizLen) return;
  quizCurrent = next;
  renderQzQuestion();
}

/** 번호판 렌더링 */
function renderQzGrid() {
  const grid = document.getElementById('qz-num-grid');
  grid.innerHTML = '';
  for (let i = 0; i < quizLen; i++) {
    const btn = document.createElement('button');
    btn.className = 'num-btn';
    btn.textContent = i + 1;
    if (i === quizCurrent) btn.classList.add('current');
    if (quizAnswers[i] !== -1) btn.classList.add(quizCorrect[i] ? 'correct' : 'wrong');
    btn.onclick = () => { quizCurrent = i; renderQzQuestion(); renderQzGrid(); };
    grid.appendChild(btn);
  }
}

/** 결과 화면 */
function showQzResult() {
  const totalCorrect = quizCorrect.filter(Boolean).length;
  const pct = Math.round(totalCorrect / quizLen * 100);

  document.getElementById('qz-res-score').textContent = totalCorrect;
  document.getElementById('qz-res-c').textContent = totalCorrect;
  document.getElementById('qz-res-w').textContent = quizLen - totalCorrect;
  document.getElementById('qz-res-rate').textContent = pct + '%';
  document.getElementById('qz-res-pct').textContent = `정답률 ${pct}%`;

  const badge = document.getElementById('qz-grade-badge');
  if (pct >= 90)      { badge.textContent='🏆 우수'; badge.className='grade-badge grade-A'; }
  else if (pct >= 70) { badge.textContent='👍 양호'; badge.className='grade-badge grade-B'; }
  else if (pct >= 50) { badge.textContent='📚 보통'; badge.className='grade-badge grade-C'; }
  else                { badge.textContent='💪 분발'; badge.className='grade-badge grade-D'; }

  const list = document.getElementById('qz-result-list');
  list.innerHTML = '';
  quizList.forEach((q, i) => {
    const isOk = quizCorrect[i];
    const uAns = quizAnswers[i];
    const occ = q.occurrence && q.occurrence.length
      ? `<span class="occurrence-tag">📌 연습문제: ${q.occurrence.join(', ')}</span> ` : '';
    const item = document.createElement('div');
    item.className = 'rl-item';
    item.innerHTML = `
      <div class="rl-header">
        <div class="rl-badge ${isOk?'c':'w'}">${isOk?'✓':'✗'}</div>
        <div>
          <div style="font-size:.75em;color:var(--muted);margin-bottom:3px">${occ}제${q.chapter}강 · 문제${i+1}</div>
          <div class="rl-q">${q.question.length>60?q.question.slice(0,60)+'…':q.question}</div>
        </div>
      </div>
      <div class="rl-answers">
        정답: <span style="color:var(--correct)">${['①','②','③','④'][q.answer]} ${q.options[q.answer]}</span>
        ${!isOk?` &nbsp;|&nbsp; 내 선택: <span style="color:var(--wrong)">${['①','②','③','④'][uAns]} ${q.options[uAns]}</span>`:''}
      </div>
      <div class="rl-exp">${q.explanation.slice(0,120)}${q.explanation.length>120?'…':''}</div>
    `;
    list.appendChild(item);
  });

  // 오답 저장
  saveWrongAnswers(currentSubjectId, quizList, quizCorrect, quizAnswers);

  // 오답노트 버튼 표시
  const wrongCount = quizCorrect.filter(v => !v).length;
  const btnWN = document.getElementById('btnWrongNote');
  if (btnWN) {
    btnWN.style.display = wrongCount > 0 ? 'block' : 'none';
    btnWN.textContent = `📝 오답노트 보기 (${wrongCount}문제)`;
  }

  showQzScreen('qz-result');
  window.scrollTo({ top: 0 });
}

/* ── 퀴즈 폰트 크기 ── */
function setQzFs(size, key) {
  document.documentElement.style.setProperty('--fs', size + 'px');
  document.querySelectorAll('.qfb').forEach(b => {
    b.classList.toggle('active', b.textContent.trim().replace(' ','') === key.replace(' ',''));
  });
  try { localStorage.setItem('qzFontKey', JSON.stringify({ px: size, label: key })); } catch(e) {}
}

/* ── 공통 유틸리티 ── */
/** 배열 셔플 (Fisher-Yates) */
function shuffle(arr) {
  for (let i = arr.length-1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ── 페이지 로드 시 글자 크기 복원 ── */
(function restoreFontSize() {
  try {
    const saved = JSON.parse(localStorage.getItem('idxFontKey'));
    if (saved && saved.px) {
      document.documentElement.style.setProperty('--fs', saved.px + 'px');
      document.querySelectorAll('.idx-fsb').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-key') === saved.label);
      });
    }
  } catch(e) {}
})();

/* ════════════════════════════════════════════════════════════
   [추가] 기능 1: 마지막 본 위치 저장 / 이어서 보기
════════════════════════════════════════════════════════════ */
const LAST_POS_KEY = 'sw-last-position';

function saveLastPosition(pos) {
  try { localStorage.setItem(LAST_POS_KEY, JSON.stringify(pos)); } catch(e) {}
  renderResumeBanner();
}

function loadLastPosition() {
  try { return JSON.parse(localStorage.getItem(LAST_POS_KEY)); } catch(e) { return null; }
}

function renderResumeBanner() {
  const pos = loadLastPosition();
  const el = document.getElementById('resumeBanner');
  if (!el) return;

  if (!pos) {
    el.innerHTML = '';
    updateSspChips();
    return;
  }

  const meta = SUBJECT_META[pos.subjectId];
  const data = SUMMARY_DATA[pos.subjectId];
  if (!meta) { el.innerHTML = ''; updateSspChips(); return; }

  let mainTitle, subTitle, onclick;
  if (pos.type === 'summary' && data) {
    const ch = data.chapters[pos.chapterIdx] || data.chapters[0];
    mainTitle = `${meta.icon} ${meta.name}`;
    subTitle = ch ? `${ch.num} ${ch.name}` : '요점정리';
    onclick = `resumeSummary(${pos.subjectId}, ${pos.chapterIdx || 0})`;
  } else if (pos.type === 'quiz') {
    mainTitle = `${meta.icon} ${meta.name}`;
    subTitle = '연습문제 이어하기';
    onclick = `goQuiz(${pos.subjectId})`;
  } else { el.innerHTML = ''; updateSspChips(); return; }

  el.innerHTML = `
    <div class="resume-banner" onclick="${onclick}">
      <div class="resume-banner-icon">▶️</div>
      <div class="resume-banner-info">
        <div class="resume-banner-label">이어서 보기</div>
        <div class="resume-banner-title">${mainTitle}</div>
        <div class="resume-banner-sub">${subTitle}</div>
      </div>
      <div class="resume-banner-arrow">›</div>
    </div>`;

  updateSspChips();
}

function resumeSummary(subjectId, chapterIdx) {
  // goSummary() 를 쓰면 내부에서 chapterIdx:0 으로 덮어써버리므로
  // renderSummaryView + showView 를 직접 호출
  renderSummaryView(subjectId);
  showView('view-summary');
  // 챕터 복원
  setTimeout(() => {
    const btns = document.querySelectorAll('#sumChNav .sum-ch-btn');
    if (btns[chapterIdx]) {
      showSumCh(chapterIdx, btns[chapterIdx]);
    }
  }, 100);
}

// 페이지 로드 시 배너 렌더
renderResumeBanner();

/* ── 학습 현황 패널 토글 ── */
function toggleStudyPanel() {
  const body = document.getElementById('sspBody');
  const arrow = document.getElementById('sspArrow');
  if (!body) return;
  const isOpen = body.classList.contains('open');
  body.classList.toggle('open', !isOpen);
  arrow.classList.toggle('open', !isOpen);
}

function updateSspChips() {
  const chips = document.getElementById('sspChips');
  if (!chips) return;

  const pos = loadLastPosition();
  const chipList = [];

  // 이어보기 칩
  if (pos && SUBJECT_META[pos.subjectId]) {
    const meta = SUBJECT_META[pos.subjectId];
    chipList.push(`<span class="ssp-chip ssp-chip-blue">▶ ${meta.icon} ${meta.name}</span>`);
  }

  // 오답 칩
  let totalWrong = 0;
  for (let i = 1; i <= 6; i++) {
    totalWrong += Object.keys(loadWrongNotes(i)).length;
  }
  if (totalWrong > 0) {
    chipList.push(`<span class="ssp-chip ssp-chip-purple">✗ 오답 ${totalWrong}문제</span>`);
  }

  if (!chipList.length) {
    chips.innerHTML = `<span class="ssp-chip ssp-chip-gray">연습문제 후 업데이트</span>`;
  } else {
    chips.innerHTML = chipList.join('');
  }
}


/* ════════════════════════════════════════════════════════════
   [추가] 기능 2: 즐겨찾기 (요약 카드)
════════════════════════════════════════════════════════════ */
const FAV_KEY = 'sw-favorites';

function loadFavorites() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY)) || {}; } catch(e) { return {}; }
}

function saveFavorites(favs) {
  try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch(e) {}
}

function makeFavKey(subjectId, chapterIdx, cardTitle) {
  return `${subjectId}_${chapterIdx}_${cardTitle.replace(/[^a-zA-Z0-9가-힣]/g,'_')}`;
}

function isFavorite(favKey) {
  const favs = loadFavorites();
  return !!favs[favKey];
}

function toggleFav(subjectId, chapterIdx, cardTitle, cardIcon, btn) {
  const favs = loadFavorites();
  const key = makeFavKey(subjectId, chapterIdx, cardTitle);

  if (favs[key]) {
    delete favs[key];
    btn.textContent = '☆';
    btn.classList.remove('active');
    btn.title = '즐겨찾기 추가';
  } else {
    const data = SUMMARY_DATA[subjectId];
    const ch = data && data.chapters[chapterIdx];
    const card = ch && ch.cards.find(c => c.title === cardTitle);
    favs[key] = {
      subjectId, chapterIdx, cardTitle, cardIcon,
      cardHtml: card ? card.html : '',
      subjectTitle: data ? data.title : '',
      subjectIcon: data ? data.icon : '',
      chapterNum: ch ? ch.num : '',
      chapterName: ch ? ch.name : '',
      savedAt: Date.now()
    };
    btn.textContent = '⭐';
    btn.classList.add('active');
    btn.title = '즐겨찾기 해제';
    // 찜 효과
    btn.style.transform = 'scale(1.4)';
    setTimeout(() => { btn.style.transform = ''; }, 300);
  }

  saveFavorites(favs);
  updateFavCountBadge();
}

function updateFavCountBadge() {
  const favs = loadFavorites();
  const count = Object.keys(favs).length;
  const badge = document.getElementById('favCountBadge');
  if (badge) {
    badge.style.display = count > 0 ? 'flex' : 'none';
    badge.textContent = count > 9 ? '9+' : count;
  }
}

function openFavOverlay() {
  const ov = document.getElementById('fav-overlay');
  ov.classList.add('open');
  renderFavOverlay();
}

function closeFavOverlay() {
  document.getElementById('fav-overlay').classList.remove('open');
}

function renderFavOverlay() {
  const favs = loadFavorites();
  const keys = Object.keys(favs);
  const countEl = document.getElementById('favOvCount');
  if (countEl) countEl.textContent = `총 ${keys.length}개`;

  const body = document.getElementById('favOvBody');
  if (!keys.length) {
    body.innerHTML = `
      <div class="fav-ov-empty">
        <div class="ei">⭐</div>
        <p>아직 즐겨찾기한 카드가 없습니다.<br>요약정리의 카드 우측 상단 ☆을 눌러<br>중요한 카드를 저장하세요.</p>
      </div>`;
    return;
  }

  const colors = { 1:'#2563eb', 2:'#7c3aed', 3:'#059669', 4:'#d97706', 5:'#dc2626', 6:'#0891b2' };
  keys.sort((a,b) => (favs[b].savedAt||0) - (favs[a].savedAt||0));

  body.innerHTML = keys.map(key => {
    const f = favs[key];
    const color = colors[f.subjectId] || '#64748b';
    return `
      <div class="fav-card-wrap" id="favCard_${key}">
        <button class="fav-card-del" onclick="removeFav('${key}')" title="즐겨찾기 삭제">✕</button>
        <div class="fav-card-meta">
          <span class="fav-card-subj" style="background:${color}">${f.subjectIcon} ${f.subjectTitle}</span>
          <span>${f.chapterNum} · ${f.chapterName}</span>
        </div>
        <div class="card" style="margin:0 0 10px;box-shadow:none;border:1px solid #e5e0d8;">
          <div class="card-head">
            <span class="card-icon">${f.cardIcon}</span>
            <span class="card-title">${f.cardTitle}</span>
          </div>
          ${f.cardHtml}
        </div>
        <button class="fav-card-go"
          onclick="favGoCard(${f.subjectId},${f.chapterIdx},'${f.cardTitle.replace(/'/g,"\\'")}')">
          📖 원본 카드로 이동
        </button>
      </div>`;
  }).join('');
}

function removeFav(key) {
  const favs = loadFavorites();
  delete favs[key];
  saveFavorites(favs);
  updateFavCountBadge();
  renderFavOverlay();
}

function favGoCard(subjectId, chapterIdx, cardTitle) {
  closeFavOverlay();
  goSummary(subjectId);
  setTimeout(() => {
    const btns = document.querySelectorAll('#sumChNav .sum-ch-btn');
    if (btns[chapterIdx]) showSumCh(chapterIdx, btns[chapterIdx]);
    setTimeout(() => {
      // 해당 카드로 스크롤
      const cards = document.querySelectorAll('#sumMain .card');
      cards.forEach(c => {
        const titleEl = c.querySelector('.card-title');
        if (titleEl && titleEl.textContent.trim() === cardTitle) {
          c.scrollIntoView({ behavior:'smooth', block:'center' });
          c.style.outline = '3px solid #f59e0b';
          setTimeout(() => { c.style.outline = ''; }, 1500);
        }
      });
    }, 200);
  }, 80);
}

// 초기화
updateFavCountBadge();


/* ════════════════════════════════════════════════════════════
   [추가] 기능 3: 오답노트 (연습문제)
════════════════════════════════════════════════════════════ */
const WRONG_NOTE_KEY_PREFIX = 'sw-wrong-note-';

function getWrongNoteKey(subjectId) {
  return WRONG_NOTE_KEY_PREFIX + subjectId;
}

function saveWrongAnswers(subjectId, qList, qCorrect, qAnswers) {
  const key = getWrongNoteKey(subjectId);
  let existing = {};
  try { existing = JSON.parse(localStorage.getItem(key)) || {}; } catch(e) {}

  qList.forEach((q, i) => {
    if (!qCorrect[i]) {
      // 오답인 경우 저장 (기존 오답 누적, 중복은 id로 제거)
      existing[q.id] = {
        ...q,
        myAnswer: qAnswers[i],
        savedAt: Date.now()
      };
    }
  });

  try { localStorage.setItem(key, JSON.stringify(existing)); } catch(e) {}
  updateWrongNoteMainBtn();
}

function loadWrongNotes(subjectId) {
  try { return JSON.parse(localStorage.getItem(getWrongNoteKey(subjectId))) || {}; } catch(e) { return {}; }
}

function updateWrongNoteMainBtn() {
  const section = document.getElementById('wrongNoteSection');
  if (!section) return;

  const colors = { 1:'#2563eb', 2:'#7c3aed', 3:'#059669', 4:'#d97706', 5:'#dc2626', 6:'#0891b2' };
  const subjects = [];
  let total = 0;

  for (let i = 1; i <= 6; i++) {
    const notes = loadWrongNotes(i);
    const cnt = Object.keys(notes).length;
    if (cnt > 0) {
      total += cnt;
      subjects.push({ id: i, cnt, meta: SUBJECT_META[i], color: colors[i] });
    }
  }

  if (total === 0) {
    section.innerHTML = '';
    updateSspChips();
    return;
  }

  const rows = subjects.map(s => `
    <div class="wn-subj-row" onclick="openWrongNoteFromMain(${s.id})">
      <div class="wn-subj-dot" style="background:${s.color}"></div>
      <span class="wn-subj-name">${s.meta.icon} ${s.meta.name}</span>
      <span class="wn-subj-cnt">✗ ${s.cnt}문제</span>
      <span style="color:#94a3b8;font-size:.9em">›</span>
    </div>`).join('');

  section.innerHTML = `
    <div class="wn-total-row" onclick="openWrongNoteFromMain(0)">
      <span style="font-size:1.1em">📝</span>
      <span style="font-size:.85em;font-weight:800;color:#4c1d95;flex:1">전체 오답노트 — 총 ${total}문제</span>
      <span style="color:#7c3aed;font-size:.9em">›</span>
    </div>
    ${rows}`;

  updateSspChips();
}

function showWrongNoteView() {
  const notes = loadWrongNotes(currentSubjectId);
  const list = Object.values(notes).sort((a,b) => b.savedAt - a.savedAt);
  const meta = SUBJECT_META[currentSubjectId];

  document.getElementById('wn-subj-name').textContent = `${meta.icon} ${meta.name}`;
  document.getElementById('wn-stat-text').textContent = `오답 ${list.length}문제`;

  const colors = { 1:'#2563eb', 2:'#7c3aed', 3:'#059669', 4:'#d97706', 5:'#dc2626', 6:'#0891b2' };
  const color = colors[currentSubjectId] || '#64748b';

  const wnList = document.getElementById('wn-list');
  if (!list.length) {
    wnList.innerHTML = `<div style="text-align:center;padding:40px 20px;color:#6b7280">오답이 없습니다! 🎉</div>`;
  } else {
    wnList.innerHTML = list.map((q, idx) => {
      const myAns = q.myAnswer;
      return `
        <div class="wn-card">
          <span class="wn-subj-badge" style="background:${color}">${meta.icon} ${meta.name}</span>
          <span class="wn-q-badge">✗ 오답 · 제${q.chapter}강</span>
          <div class="wn-q-text">${q.question}</div>
          <div class="wn-ans-row">
            <span class="wn-ans-correct">✓ 정답: ${['①','②','③','④'][q.answer]} ${q.options[q.answer]}</span>
          </div>
          ${myAns !== undefined && myAns !== -1 ? `
          <div class="wn-ans-row">
            <span class="wn-ans-wrong">✗ 내 답: ${['①','②','③','④'][myAns]} ${q.options[myAns]}</span>
          </div>` : ''}
          <div class="wn-exp">${q.explanation}</div>
        </div>`;
    }).join('');
  }

  showQzScreen('qz-wrongnote');
  window.scrollTo({ top: 0 });
}

function retryWrongOnly() {
  const notes = loadWrongNotes(currentSubjectId);
  const wrongList = Object.values(notes);

  if (!wrongList.length) { alert('오답 목록이 없습니다.'); return; }

  quizLen = wrongList.length;
  quizList = shuffle([...wrongList]);
  quizCurrent = 0;
  quizAnswers = new Array(quizLen).fill(-1);
  quizCorrect = new Array(quizLen).fill(false);

  document.getElementById('qz-check-btn').disabled = true;
  document.getElementById('qz-res-denom').textContent = '/ ' + quizLen;

  showQzScreen('qz-quiz');
  renderQzQuestion();
  renderQzGrid();
  window.scrollTo({ top: 0 });
}

function clearWrongNote() {
  const btn = document.querySelector('.wn-clear-btn');
  if (!btn) return;

  if (btn.dataset.confirm !== 'ready') {
    // 1차 클릭: 경고 상태로 변경
    btn.dataset.confirm = 'ready';
    btn.textContent = '⚠️ 한 번 더 누르면 초기화됩니다';
    btn.style.background = '#fee2e2';
    btn.style.borderColor = '#fca5a5';
    btn.style.color = '#dc2626';
    // 3초 후 원래 상태로
    setTimeout(() => {
      if (btn.dataset.confirm === 'ready') {
        btn.dataset.confirm = '';
        btn.textContent = '🗑️ 이 과목 오답노트 초기화';
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.style.color = '';
      }
    }, 3000);
  } else {
    // 2차 클릭: 실제 삭제
    btn.dataset.confirm = '';
    btn.textContent = '🗑️ 이 과목 오답노트 초기화';
    btn.style.background = '';
    btn.style.borderColor = '';
    btn.style.color = '';
    try { localStorage.removeItem(getWrongNoteKey(currentSubjectId)); } catch(e) {}
    updateWrongNoteMainBtn();
    showWrongNoteView();
  }
}

function openWrongNoteFromMain(subjectId) {
  if (subjectId && subjectId > 0) {
    goQuiz(subjectId);
    setTimeout(() => showWrongNoteView(), 100);
  } else {
    for (let i = 1; i <= 6; i++) {
      const notes = loadWrongNotes(i);
      if (Object.keys(notes).length > 0) {
        goQuiz(i);
        setTimeout(() => showWrongNoteView(), 100);
        return;
      }
    }
  }
}

// 초기화
updateWrongNoteMainBtn();
updateSspChips();

/* ════════════════════════════════════════════════════════════
   [추가] 기능 4: 강별 연습문제 미리보기 모달
════════════════════════════════════════════════════════════ */
let rqShowAnswers = false; // 전체 정답 표시 여부

function openRqModal(subjectId, chapterNum, chapterLabel) {
  const bank = (QUIZ_BANK[subjectId] || []).filter(q => q.chapter === chapterNum);
  const meta = SUBJECT_META[subjectId];

  document.getElementById('rq-sheet-title').textContent =
    `${meta.icon} ${chapterLabel}`;
  document.getElementById('rq-sheet-count').textContent =
    bank.length ? `연습문제 ${bank.length}문제` : '등록된 문제가 없습니다';

  rqShowAnswers = false;
  const tog = document.getElementById('rq-global-toggle');
  tog.textContent = '정답 보기';
  tog.classList.remove('on');

  const body = document.getElementById('rq-sheet-body');

  if (!bank.length) {
    body.innerHTML = `
      <div class="rq-no-q">
        <div class="rq-no-icon">📭</div>
        <p>이 강에 등록된 연습문제가 없습니다.</p>
      </div>`;
  } else {
    body.innerHTML = bank.map((q, idx) => {
      const occ = q.occurrence && q.occurrence.length
        ? q.occurrence.map(o => `<span class="rq-occ-tag">📌 ${o}</span>`).join(' ')
        : '';
      const opts = q.options.map((opt, oi) => `
        <div class="rq-opt${rqShowAnswers && oi === q.answer ? ' rq-correct' : ''}" data-opt="${oi}">
          ${['①','②','③','④'][oi]} ${opt}
        </div>`).join('');
      return `
        <div class="rq-q-card" id="rqCard${idx}" data-answer="${q.answer}">
          <div class="rq-q-top">
            <span class="rq-q-num">Q${idx+1}</span>
            ${occ}
          </div>
          <div class="rq-q-text">${q.question}</div>
          <div class="rq-opts" id="rqOpts${idx}">${opts}</div>
          <button class="rq-toggle-btn" onclick="toggleRqAnswer(${idx})">💡 정답·해설 보기</button>
          <div class="rq-exp" id="rqExp${idx}">
            <b>정답:</b> ${['①','②','③','④'][q.answer]} ${q.options[q.answer]}<br><br>
            ${q.explanation}
          </div>
        </div>`;
    }).join('');
  }

  document.getElementById('rq-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeRqModal(e) {
  if (e && e.target !== document.getElementById('rq-modal')) return;
  document.getElementById('rq-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function toggleRqAnswer(idx) {
  const exp = document.getElementById(`rqExp${idx}`);
  const card = document.getElementById(`rqCard${idx}`);
  const answer = parseInt(card.dataset.answer);
  const btn = card.querySelector('.rq-toggle-btn');
  const isShow = exp.classList.toggle('show');

  // 정답 선지 하이라이트
  card.querySelectorAll('.rq-opt').forEach((opt, i) => {
    opt.classList.toggle('rq-correct', isShow && i === answer);
  });

  btn.textContent = isShow ? '💡 정답·해설 숨기기' : '💡 정답·해설 보기';
}

function toggleAllAnswers() {
  rqShowAnswers = !rqShowAnswers;
  const tog = document.getElementById('rq-global-toggle');
  tog.textContent = rqShowAnswers ? '정답 숨기기' : '정답 보기';
  tog.classList.toggle('on', rqShowAnswers);

  document.querySelectorAll('.rq-q-card').forEach(card => {
    const answer = parseInt(card.dataset.answer);
    const exp = card.querySelector('.rq-exp');
    const btn = card.querySelector('.rq-toggle-btn');

    if (rqShowAnswers) {
      exp.classList.add('show');
      btn.textContent = '💡 정답·해설 숨기기';
    } else {
      exp.classList.remove('show');
      btn.textContent = '💡 정답·해설 보기';
    }

    card.querySelectorAll('.rq-opt').forEach((opt, i) => {
      opt.classList.toggle('rq-correct', rqShowAnswers && i === answer);
    });
  });
}

