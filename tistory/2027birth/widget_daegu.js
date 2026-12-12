(function () {
  function el(id) { return document.getElementById('dg_' + id); }
  function man(n) { return Math.round(n).toLocaleString('ko-KR') + '만 원'; }

  // 구·군 자체 지원: 순위별 근사치(만원) — 화면에는 총액 구간만 노출
  var DIST = {
    jung:     { name: '중구',   own: 0,        trap: '중구는 구 자체 현금이 없다. 시 공통만 나온다.' },
    dong:     { name: '동구',   own: 10,       trap: '동구 아이사랑통장은 적립식이다. 신청 안 하면 0원이다.' },
    seo:      { name: '서구',   own: 0,        trap: '서구는 구 자체 현금이 없다. 시 공통만 나온다.' },
    nam:      { name: '남구',   own: 10,       trap: '남구 첫아이 꿈드림은 첫째만 해당된다. 둘째부터는 없다.' },
    buk:      { name: '북구',   own: 0,        trap: '북구는 구 자체 현금이 없다. 시 공통만 나온다.' },
    suseong:  { name: '수성구', own: 0,        trap: '수성구는 구 자체 현금이 없다. 시 공통만 나온다.' },
    dalseo:   { name: '달서구', own: 0,        trap: '달서구는 둘째부터다. 둘째는 만 1세 시점, 셋째부터는 2년 분할로 들어온다.' },
    dalseong: { name: '달성군', own: 50,       trap: '달성군은 1년 이상 거주해야 온전히 나온다. 1년이 안 됐으면 반 토막이다.' },
    gunwi:    { name: '군위군', own: 100,      trap: '군위군은 출생 때랑 첫돌 때 따로 신청이다. 매달 양육지원금은 별도 접수다.' }
  };

  function calc() {
    var d = DIST[el('dist').value];
    var rank = parseInt(el('rank').value, 10);
    var home = el('home').value === 'yes';
    var year = el('year').value === 'yes';

    var nationalAid = rank === 1 ? 1000 : (rank === 2 ? 1200 : 1500);
    var allowance = home ? 12 * 50 : 12 * 20;
    var city = rank === 1 ? 0 : (rank === 2 ? 100 : 200);

    // 구·군 자체 지원 여부
    var ownOk = false;
    var own = 0;
    var ownLabel = '';
    var key = el('dist').value;
    if (key === 'dalseo') {
      if (rank >= 2) { ownOk = true; own = rank === 2 ? 50 : 100; ownLabel = '있음 (둘째부터)'; }
      else { ownLabel = '없음 (첫째)'; }
    } else if (key === 'nam') {
      if (rank === 1) { ownOk = true; own = 10; ownLabel = '있음 (첫째 10만 원대)'; }
      else { ownLabel = '없음 (첫째만)'; }
    } else if (key === 'dalseong') {
      ownOk = true;
      own = year ? d.own : Math.round(d.own / 2);
      ownLabel = year ? '있음 (전 순위)' : '있음 · 거주 1년 미만은 절반';
    } else if (d.own > 0) {
      ownOk = true; own = d.own; ownLabel = '있음 (전 순위)';
    } else {
      ownLabel = '없음';
    }

    var primary = parseInt(el('rank').value, 10) === 1;
    var items = ['아이맞이지원금'];
    items.push('아동기본수당');
    if (home) { items.push('가정양육 추가분(월 30만 원)'); }
    if (rank >= 2) { items.push('대구시 출생축하금'); }
    if (ownOk) { items.push('구·군 자체 지원'); }
    items.push('대구형 산모건강관리사(소득요건 확인)');

    var total = nationalAid + allowance + city + own;
    var bucket = Math.max(1000, Math.floor(total / 500) * 500);

    el('count').textContent = items.length + '개';
    el('range').textContent = man(bucket) + '+';
    el('own').textContent = ownLabel;
    el('trap').textContent = '⚠ ' + d.trap;
    el('items').textContent = '· ' + items.join('  ·  ');
    el('guide').textContent = d.name + ' 기준 정확한 금액표와 3트랙 전체 체크리스트는 댓글에 "대구" 남기면 A4 PDF로 보내준다.';
  }

  ['dist', 'rank', 'home', 'year'].forEach(function (id) {
    var e = el(id);
    if (e) { e.addEventListener('change', calc); }
  });
  calc();
})();