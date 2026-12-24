(function () {
  // Homepage category filter (works via query string ?section=golf|nfl|soccer|nba|tools)
  const storiesGrid = document.getElementById('stories-grid');
  const secHero = document.getElementById('sec-hero');
  const secStories = document.getElementById('sec-stories');
  const secSlate = document.getElementById('sec-slate');
  const secTools = document.getElementById('sec-tools');
  const secPillars = document.getElementById('sec-pillars');
  const filterStatus = document.getElementById('filter-status');

  function applyHomeFilter() {
    if (!storiesGrid) return;
    const params = new URLSearchParams(window.location.search);
    const sec = (params.get('section') || 'all').toLowerCase();
    const valid = ['golf', 'nfl', 'soccer', 'nba', 'tools'];
    const active = valid.includes(sec) ? sec : 'all';

    // Update active nav state
    document.querySelectorAll('.main-nav .nav-link').forEach(link => {
      const key = link.getAttribute('data-nav');
      link.classList.toggle('active', key === active);
    });

    const cards = Array.from(document.querySelectorAll('[data-category]'));
    if (active === 'all') {
      cards.forEach(el => el.classList.remove('view-hidden'));
      if (secSlate) secSlate.classList.remove('view-hidden');
      if (secPillars) secPillars.classList.remove('view-hidden');
      if (secStories) secStories.classList.remove('view-hidden');
      if (filterStatus) {
        filterStatus.classList.add('view-hidden');
        filterStatus.innerHTML = '';
      }
      return;
    }

    if (active === 'tools') {
      if (secHero) secHero.classList.add('view-hidden');
      if (secStories) secStories.classList.add('view-hidden');
      if (secSlate) secSlate.classList.add('view-hidden');
      if (secPillars) secPillars.classList.add('view-hidden');
      if (secTools) secTools.classList.remove('view-hidden');
      if (filterStatus) {
        filterStatus.classList.remove('view-hidden');
        filterStatus.innerHTML = '<span>Showing: <strong>Tools</strong></span><button type="button" id="reset-filter-btn">Show all</button>';
        const btn = document.getElementById('reset-filter-btn');
        if (btn) btn.addEventListener('click', () => { window.location.href = 'index.html'; });
      }
      return;
    }

    let matchCount = 0;
    if (secHero) {
      const match = secHero.getAttribute('data-category') === active;
      secHero.classList.toggle('view-hidden', !match);
      if (match) matchCount++;
    }
    const gridCards = Array.from(storiesGrid.querySelectorAll('.story-card'));
    let gridMatches = 0;
    gridCards.forEach(card => {
      const match = card.getAttribute('data-category') === active;
      card.classList.toggle('view-hidden', !match);
      if (match) { matchCount++; gridMatches++; }
    });
    if (secStories) secStories.classList.toggle('view-hidden', gridMatches === 0);
    if (secSlate) secSlate.classList.add('view-hidden');
    if (secTools) secTools.classList.add('view-hidden');
    if (secPillars) secPillars.classList.add('view-hidden');

    if (filterStatus) {
      const label = active.toUpperCase();
      filterStatus.classList.remove('view-hidden');
      filterStatus.innerHTML = '<span>Showing: <strong>' + label + '</strong> (' + matchCount + ' ' + (matchCount === 1 ? 'story' : 'stories') + ')</span><button type="button" id="reset-filter-btn">Show all</button>';
      const btn = document.getElementById('reset-filter-btn');
      if (btn) btn.addEventListener('click', () => { window.location.href = 'index.html'; });
    }
  }

  applyHomeFilter();

  // Amateur Golf Benchmark Calculator (preserved verbatim from index.html)
  const elHcp = document.getElementById('calc-hcp');
  const elGir = document.getElementById('calc-gir');
  const elFir = document.getElementById('calc-fir');
  const elPutts = document.getElementById('calc-putts');
  const elRes = document.getElementById('calc-results');
  const elTake = document.getElementById('calc-takeaway');

  if (elHcp && elGir && elFir && elPutts && elRes && elTake) {
    const benchmarks = {
      '0':  { gir: 10.1, girPct: 56, fir: 50, putts: 28.4, upDown: 57, avgScore: 73.1 },
      '5':  { gir: 7.4,  girPct: 41, fir: 51, putts: 30.3, upDown: 47, avgScore: 79.0 },
      '10': { gir: 5.9,  girPct: 33, fir: 49, putts: 31.3, upDown: 41, avgScore: 84.3 },
      '15': { gir: 4.5,  girPct: 25, fir: 49, putts: 32.5, upDown: 33, avgScore: 89.6 },
      '20': { gir: 3.2,  girPct: 18, fir: 50, putts: 33.7, upDown: 26, avgScore: 95.3 },
      '25': { gir: 2.3,  girPct: 13, fir: 50, putts: 34.8, upDown: 21, avgScore: 100.8 }
    };

    function fmtDelta(val, unit, invert) {
      const rounded = Math.round(val * 10) / 10;
      const sign = rounded > 0 ? '+' : '';
      return sign + rounded + unit;
    }

    function updateCalc() {
      const hcpKey = elHcp.value;
      const b = benchmarks[hcpKey] || benchmarks['5'];
      const gir = Math.max(0, Math.min(18, parseFloat(elGir.value) || 0));
      const fir = Math.max(0, Math.min(100, parseFloat(elFir.value) || 0));
      const putts = Math.max(18, Math.min(50, parseFloat(elPutts.value) || 0));

      const dGir = gir - b.gir;
      const dFir = fir - b.fir;
      const dPutts = putts - b.putts;

      elRes.innerHTML =
        '<div><div class="res-label">GIR vs. ' + hcpKey + '-HCP</div><div class="res-val' + (dGir >= 0 ? ' accent' : '') + '">' + fmtDelta(dGir, '', false) + '</div><div class="res-sub">Bench: ' + b.gir + ' (' + b.girPct + '%)</div></div>' +
        '<div><div class="res-label">Fairways vs. ' + hcpKey + '-HCP</div><div class="res-val">' + fmtDelta(dFir, '%', false) + '</div><div class="res-sub">Bench: ' + b.fir + '%</div></div>' +
        '<div><div class="res-label">Putts vs. ' + hcpKey + '-HCP</div><div class="res-val' + (dPutts <= 0 ? ' accent' : '') + '">' + fmtDelta(dPutts, '', true) + '</div><div class="res-sub">Bench: ' + b.putts + ' / rd</div></div>' +
        '<div><div class="res-label">Peer Up &amp; Down</div><div class="res-val">' + b.upDown + '%</div><div class="res-sub">Avg score: ' + b.avgScore + '</div></div>';

      let tip = '';
      if (dGir <= -1.0) {
        tip = 'Your biggest lever is greens in regulation (' + gir + ' vs. ' + b.gir + ' for a ' + hcpKey + '-handicap). Taking one extra club on approach shots is usually the fastest fix.';
      } else if (dPutts >= 1.2) {
        tip = 'You are taking ' + fmtDelta(dPutts, ' more putts', true) + ' per round than the Shot Scope ' + hcpKey + '-handicap benchmark (' + b.putts + '). Lag speed outside 25 feet is usually the fastest fix.';
      } else {
        tip = 'Solid match for a ' + hcpKey + '-handicap against published Shot Scope averages. Notice fairways hit barely moves from scratch (50%) to 25-handicap (50%), so approach and short-game gains drive lower scores.';
      }
      elTake.textContent = tip;
    }

    [elHcp, elGir, elFir, elPutts].forEach(el => el.addEventListener('input', updateCalc));
    updateCalc();
  }
})();
