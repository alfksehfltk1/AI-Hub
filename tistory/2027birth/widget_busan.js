(function () {
  function el(id) { return document.getElementById('bs_' + id); }
  function man(n) { return Math.round(n).toLocaleString('ko-KR') + '만 원'; }

  // 구·군 자체 지원: 순위별 근사치(만원) — 화면에는 총액 구간만 노출
  var DIST = {
    jung:     { name: '중구',     all: 0,    r2: 0,    r3: 0,     trap: '중구 자체 출산지원금은 2025년 9월 30일 이후로 끝났다. 시 공통이랑 산후조리경비만 받는다.' },
    seo:      { name: '서구',     all: 100,  r2: 100,  r3: 100,   trap: '서구는 전 출생아 지원이다. 다만 신청 기한을 놓치면 그냥 사라진다.' },
    dong:     { name: '동구',     all: 0,    r2: 20,   r3: 200,   trap: '동구는 둘째부터다. 첫째는 구 돈이 없다.' },
    yeongdo:  { name: '영도구',   all: 500,  r2: 500,  r3: 500,   trap: '영도구는 5회로 나눠 준다. 기저귀는 따로 신청해야 나온다.' },
    busanjin: { name: '부산진구', all: 20,   r2: 50,   r3: 100,   trap: '부산진구는 순위별로 금액이 다르다. 첫째는 제일 적다.' },
    dongnae:  { name: '동래구',   all: 100,  r2: 100,  r3: 100,   trap: '동래구는 전 출생아 지원이다. 시 공통 둘째 지원금과 별개로 신청해야 된다.' },
    nam:      { name: '남구',     all: 50,   r2: 50,   r3: 50,    trap: '남구는 전 출생아 지원이다. 금액은 크지 않으니 다른 지원이랑 같이 챙겨라.' },
    buk:      { name: '북구',     all: 0,    r2: 20,   r3: 1000,  trap: '북구는 셋째부터 금액이 확 뛴다. 대신 12회 분할에 6개월 거주 요건이 붙는다.' },
    haeundae: { name: '해운대구', all: 50,   r2: 100,  r3: 100,   trap: '해운대구는 첫째도 나온다. 첫째라고 넘기지 마라.' },
    saha:     { name: '사하구',   all: 50,   r2: 50,   r3: 50,    trap: '사하구는 전 출생아 지원이다. 신청 창구가 구청이 아니라 주민센터다.' },
    geumjeong:{ name: '금정구',   all: 50,   r2: 50,   r3: 50,    trap: '금정구는 전 출생아 지원이다. 다른 구보다 금액이 작다.' },
    gangseo:  { name: '강서구',   all: 0,    r2: 50,   r3: 120,   trap: '강서구는 둘째부터다. 첫째는 시 공통만 나온다.' },
    yeonje:   { name: '연제구',   all: 20,   r2: 50,   r3: 100,   trap: '연제구는 순위별로 다르다. 첫째는 20만 원대다.' },
    suyeong:  { name: '수영구',   all: 0,    r2: 100,  r3: 200,   trap: '수영구는 둘째부터다. 넷째는 또 다른 구간이라 원본표를 봐야 된다.' },
    sasang:   { name: '사상구',   all: 20,   r2: 50,   r3: 100,   trap: '사상구는 순위별로 다르다. 첫째는 20만 원대다.' },
    gijang:   { name: '기장군',   all: 0,    r2: 50,   r3: 360,   trap: '기장군은 둘째부터다. 셋째부터 금액이 크게 뛴다.' }
  };

  function calc() {
    var key = el('dist').value;
    var d = DIST[key];
    var rank = parseInt(el('rank').value, 10);
    var home = el('home').value === 'yes';

    var nationalAid = rank === 1 ? 1000 : (rank === 2 ? 1200 : 1500);
    var allowance = home ? 12 * 50 : 12 * 20;
    var city = rank === 1 ? 0 : 100;

    var own = rank === 1 ? d.all : (rank === 2 ? d.r2 : d.r3);
    var ownOk = own > 0;
    var ownLabel;
    if (key === 'jung') { ownLabel = '없음 (종료)'; }
    else if (ownOk) { ownLabel = rank === 1 ? '있음 (첫째도 나옴)' : '있음'; }
    else { ownLabel = '없음 (둘째부터)'; }

    var items = ['아이맞이지원금', '아동기본수당'];
    if (home) { items.push('가정양육 추가분(월 30만 원)'); }
    if (rank >= 2) { items.push('부산시 출생지원금'); }
    if (ownOk) { items.push('구·군 자체 지원'); }
    items.push('부산형 산후조리경비');

    var total = nationalAid + allowance + city + own + 50;
    var bucket = Math.max(1000, Math.floor(total / 500) * 500);

    el('count').textContent = items.length + '개';
    el('range').textContent = man(bucket) + '+';
    el('own').textContent = ownLabel;
    el('trap').textContent = '⚠ ' + d.trap;
    el('items').textContent = '· ' + items.join('  ·  ');
    el('guide').textContent = d.name + ' 기준 정확한 금액표와 3트랙 전체 체크리스트는 댓글에 "부산" 남기면 A4 PDF로 보내준다.';
  }

  ['dist', 'rank', 'home'].forEach(function (id) {
    var e = el(id);
    if (e) { e.addEventListener('change', calc); }
  });
  calc();
})();