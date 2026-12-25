/* IMAT Sensei roadmap page: the questions, the map and the plan. The planner itself is in roadmap.js */
(function () {
  var B = '../', WA = 'https://wa.me/message/SCJN34K5T4C3E1', f = document.getElementById('rmform'), out = document.getElementById('rmout'), box = document.getElementById('rmin');
  var now = new Date(), today = RM.day(now.getFullYear(), now.getMonth(), now.getDate()), P = null, pg = 0, pages = f.querySelectorAll('.pg');
  var S = RM.SUB, O = RM.ORDER, F = RM.fmt;
  var NUM = ['none', 'one', 'two', 'three', 'four'];
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function val(n) { var e = f.querySelector('[name=' + n + ']:checked'); return e ? e.value : null; }
  function long(d, y) { return d.getDate() + ' ' + RM.MONTH[d.getMonth()] + (y ? ' ' + d.getFullYear() : ''); }
  function range(a, b) { return (a.getMonth() === b.getMonth() ? a.getDate() : F(a)) + ' to ' + F(b); }

  /* the questions */
  (function () {
    var m = RM.monday(today), h = '';
    [0, 1, 3, 5, 9].forEach(function (n, i) { var d = RM.add(m, 7 * n); h += '<label><input type="radio" name="start" value="' + d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate() + '"' + (i ? '' : ' checked') + '>' + (i ? 'Monday ' + long(d) : 'Now<small>Monday ' + long(d) + '</small>') + '</label>'; });
    $('starts').innerHTML = h;
    $('hours').innerHTML = [[6, '6 hours', 'four short days'], [10, '10 hours', 'two hours, five days'], [15, '15 hours', 'two and a half hours a day'], [20, '20 hours', 'a bit over three hours a day'], [25, '25 hours', 'about four hours a day'], [35, '35 hours', 'full time']].map(function (x) { return '<label><input type="radio" name="hr" value="' + x[0] + '"' + (x[0] === 15 ? ' checked' : '') + '>' + x[1] + '<small>' + x[2] + '</small></label>'; }).join('');
    $('lvls').innerHTML = O.map(function (k) { return '<div class="lvl" role="radiogroup" aria-label="' + S[k].n + '"><b>' + S[k].n + '</b>' + ['Weak', 'OK', 'Strong'].map(function (t, i) { return '<label><input type="radio" name="s_' + k + '" value="' + i + '"' + (i === 1 ? ' checked' : '') + '>' + t + '</label>'; }).join('') + '</div>'; }).join('');
    $('rmu').innerHTML += Object.keys(RM.UNI).map(function (k) { return '<option value="' + k + '">' + RM.UNI[k][0] + '</option>'; }).join('');
    busy(); f.addEventListener('change', function (e) { if (e.target.name === 'start') busy(); if (e.target.name === 'ap') uni(); });
    uni();
  })();
  function uni() { var o = f.uni.querySelector('[value=florence]'), eu = val('ap') === 'eu'; o.hidden = o.disabled = !eu; if (!eu && f.uni.value === 'florence') f.uni.value = ''; }
  function startDate() { var s = val('start').split('-'); return RM.day(+s[0], +s[1], +s[2]); }
  function busy() {
    var on = [].map.call(f.querySelectorAll('[name=busy]:checked'), function (x) { return x.value; }), s = startDate(), e = RM.readyFor(RM.examYear(s)), h = '', d = RM.day(s.getFullYear(), s.getMonth(), 1);
    if (s.getDate() > 20) d = RM.day(s.getFullYear(), s.getMonth() + 1, 1);
    for (var n = 0; RM.diff(d, e) > 20 && n < 11; n++) { h += '<label><input type="checkbox" name="busy" value="' + d.getMonth() + '"' + (on.indexOf(String(d.getMonth())) >= 0 ? ' checked' : '') + '>' + RM.MONTH[d.getMonth()] + '</label>'; d = RM.day(d.getFullYear(), d.getMonth() + 1, 1); }
    $('busy').innerHTML = h;
  }
  function answers() {
    var st = {}; O.forEach(function (k) { st[k] = +val('s_' + k); });
    return { ap: val('ap'), start: startDate(), hr: +val('hr'), lv: +val('lv'), st: st, busy: [].map.call(f.querySelectorAll('[name=busy]:checked'), function (x) { return +x.value; }), uni: f.uni.value, country: f.country.value };
  }
  function go(n) {
    pg = n; [].forEach.call(pages, function (p, i) { p.hidden = i !== n; }); [].forEach.call(f.querySelectorAll('.bar4 i'), function (x, i) { x.className = i <= n ? 'on' : ''; });
    f.querySelector('.stepn').textContent = 'Screen ' + (n + 1) + ' of 4'; $('bk').hidden = !n; $('nx').textContent = n === 3 ? 'Show my roadmap' : 'Next';
    if (n === 3) {
      var a = answers(), weak = O.filter(function (k) { return a.st[k] === 0; }).map(function (k) { return S[k].n; }), strong = O.filter(function (k) { return a.st[k] === 2; }).map(function (k) { return S[k].n; });
      $('sumup').innerHTML = [a.ap === 'eu' ? 'EU route' : 'Non-EU route, with a visa', a.country && 'Living in: ' + esc(a.country), 'Goal: ' + (a.uni ? RM.UNI[a.uni][0] : 'not decided yet'), 'Start: Monday ' + long(a.start, 1), a.hr + ' hours a week' + (a.busy.length ? ', half of that in ' + a.busy.map(function (m) { return RM.MONTH[m]; }).join(' and ') : ''), ['Starting from zero', 'About half of the syllabus done', 'The whole syllabus done once'][a.lv], weak.length && 'Weak: ' + weak.join(', '), strong.length && 'Strong: ' + strong.join(', ')].filter(Boolean).map(function (x) { return '<li>' + x + '</li>'; }).join('');
    }
  }
  $('bk').addEventListener('click', function () { go(pg - 1); f.scrollIntoView({ block: 'center' }); });
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (pg < 3) { go(pg + 1); var r = f.getBoundingClientRect(); if (r.top < 80) scrollBy(0, r.top - 90); return; }
    P = RM.build(answers()); var ok = false; try { var me = JSON.parse(localStorage.getItem('isLead') || '{}'); ok = sessionStorage.getItem('isRmLead') === '1' && !!me.email && !!me.whatsapp; } catch (x) {}
    render(P, ok); scrollTo(0, 0);
  });

  /* the map: a study line and a paperwork line that meet at the exam */
  function journey(p) {
    var eu = p.a.ap === 'eu', w = p.wk, ad = RM.admin(p).filter(function (x) { return x.map; });
    var study = p.stages.map(function (s, i) { return { t: s.t, d: range(w[s.f].from, w[s.f + s.n - 1].to), id: 'st' + (i + 1), n: i ? String(i + 1) : 'A' }; });
    var end = [{ t: 'The IMAT', d: 'September ' + p.year, x: 1, id: 'papers' }, { t: eu ? 'National ranking' : 'Results', d: 'late October', id: 'papers' }, { t: eu ? 'Confirm your place' : 'Study visa', d: eu ? 'October, November' : p.year === 2027 ? 'by 31 October' : 'October, November', id: 'papers' }, { t: 'First day in ' + (p.goal.city || 'Italy'), d: 'autumn ' + p.year, n: 'Z' }];
    return { study: study, papers: ad, end: end };
  }
  function wrap(t, n) { var o = [], l = ''; t.split(' ').forEach(function (x) { if ((l + ' ' + x).trim().length > n && l) { o.push(l); l = x; } else l = (l + ' ' + x).trim(); }); o.push(l); return o; }
  function map(p) {
    var j = journey(p), n = j.study.length, cols = n + j.end.length, W = 1160, g = (W - 110) / (cols - 1), x = function (i) { return 50 + g * i; }, y1 = 66, y2 = 214, xe = x(n), h = '';
    function lab(cx, y, t, d, cls, up) { var L = wrap(t, Math.max(11, Math.floor(g / 9))), s = '', y0 = up ? y - 20 * (L.length - 1) - 20 : y; L.forEach(function (l, i) { s += '<text class="nm ' + cls + '" x="' + cx + '" y="' + (y0 + 20 * i) + '" text-anchor="middle">' + esc(l) + '</text>'; }); return s + '<text class="dt" x="' + cx + '" y="' + (y0 + 20 * L.length - 1) + '" text-anchor="middle">' + esc(d) + '</text>'; }
    h += '<path d="M' + x(0) + ' ' + y1 + 'H' + xe + '" stroke="#4d7cff" stroke-width="10" fill="none"/><path d="M' + xe + ' ' + y1 + 'H' + x(cols - 1) + '" stroke="#fff" stroke-width="10" fill="none"/>';
    var px = j.papers.length, g0 = 62, g1 = xe - g * .62, step = px > 1 ? (g1 - g0) / (px - 1) : 0;
    h += '<path d="M' + (g0 - 30) + ' ' + y2 + 'H' + (xe - 46) + 'Q' + xe + ' ' + y2 + ' ' + xe + ' ' + (y2 - 46) + 'V' + y1 + '" stroke="#d4a94e" stroke-width="10" fill="none" stroke-linecap="round"/>';
    j.papers.forEach(function (s, i) { var cx = g0 + step * i, L = wrap(s.map, Math.min(14, Math.max(11, Math.floor(step / 9)))); h += '<a href="#papers"><circle cx="' + cx + '" cy="' + y2 + '" r="11" fill="#0b1d3a" stroke="#d4a94e" stroke-width="6"/>'; L.forEach(function (l, k) { h += '<text class="nm gd" x="' + cx + '" y="' + (y2 + 38 + 20 * k) + '" text-anchor="middle">' + esc(l) + '</text>'; }); h += '<text class="dt" x="' + cx + '" y="' + (y2 + 37 + 20 * L.length) + '" text-anchor="middle">' + esc(s.md || s.m) + '</text></a>'; });
    j.study.concat(j.end).forEach(function (s, i) {
      var cx = x(i), z = s.n === 'Z', A = s.n === 'A', big = z || A || s.x;
      h += (s.id ? '<a href="#' + s.id + '">' : '<g>') + '<circle cx="' + cx + '" cy="' + y1 + '" r="' + (big ? 25 : 19) + '" fill="' + (s.x ? '#4d7cff' : '#fff') + '" stroke="' + (s.x ? '#fff' : i < n ? '#4d7cff' : '#fff') + '" stroke-width="7"/>' + (s.n ? '<text x="' + cx + '" y="' + (y1 + 7) + '" text-anchor="middle" style="fill:#0b1d3a;font:800 ' + (big ? 22 : 18) + 'px var(--hd)">' + s.n + '</text>' : s.x ? '<text x="' + cx + '" y="' + (y1 + 5) + '" text-anchor="middle" style="font:800 13px var(--hd)">IMAT</text>' : '<circle cx="' + cx + '" cy="' + y1 + '" r="6" fill="#0b1d3a"/>');
      h += (s.x ? '<text class="dt" x="' + cx + '" y="' + (y1 - 38) + '" text-anchor="middle">' + s.d + '</text>' : lab(cx, y1 + 52, s.t, s.d, '')) + (s.id ? '</a>' : '</g>');
    });
    return '<svg class="jmap" viewBox="0 0 ' + W + ' 310" role="img" aria-label="Map of the journey from the first study week to the first day at university">' + h + '</svg>';
  }
  function mapList(p) {
    var j = journey(p), li = [], n = j.study.length, k = 0;
    j.study.forEach(function (s, i) { li.push('<li><a href="#' + s.id + '"><i>' + s.n + '</i><b>' + s.t + '</b><span>' + s.d + '</span></a></li>'); var upto = Math.round((i + 1) * j.papers.length / n); while (k < upto) { var q = j.papers[k++]; li.push('<li class="p"><a href="#papers"><i></i><b>' + q.map + '</b><span>' + q.m + '</span></a></li>'); } });
    j.end.forEach(function (s) { li.push('<li class="' + (s.x ? 'x' : '') + '"><i>' + (s.n || (s.x ? '!' : '')) + '</i><b>' + esc(s.t) + '</b><span>' + s.d + '</span></li>'); });
    return '<ol class="jlist">' + li.join('') + '</ol>';
  }

  /* one week */
  function low(t) { return t.replace(/^([A-Z])(?=[a-z])/, function (x) { return x.toLowerCase(); }); }
  /* shorter names for the one line under each week */
  var SHORT = { 'Shapes and forces between molecules': 'shapes of molecules', 'Names and families of compounds': 'naming compounds', 'The mole and chemical equations': 'the mole', 'Energy and speed of reactions': 'speed of reactions', 'Oxidation and reduction': 'redox', 'Carbon and hydrocarbons': 'hydrocarbons', 'Units and vectors': 'units', 'Motion in a straight line': 'motion', "Forces and Newton's laws": "Newton's laws", 'Curved motion and gravity': 'gravity', 'Work, energy and power': 'energy', 'Momentum and collisions': 'momentum', 'Moments and balance': 'levers', 'Oscillations and waves': 'waves', 'Temperature and heat': 'heat', 'Gases and thermodynamics': 'thermodynamics', 'Electric charge and field': 'electric charge', 'Current and circuits': 'circuits', 'Magnetism and induction': 'magnetism', 'Numbers and sets': 'numbers', 'Percentages and ratios': 'percentages', 'Powers and roots': 'powers', 'Polynomials and algebraic fractions': 'polynomials', 'Equations and systems': 'equations', 'Functions and graphs': 'functions', 'Triangles and polygons': 'triangles', 'Coordinates and conics': 'coordinates', 'Counting and probability': 'probability', 'Sentences with "all" and "some"': 'logic circles', 'Sentences with "if"': 'if-sentences', 'Tables and graphs': 'tables', 'Institutions and economy': 'institutions', 'History and literature': 'history', 'Grammar and shapes': 'grammar', 'Acids and bases': 'acids', 'Reading a text': 'reading', 'Step-by-step puzzles': 'puzzles', 'Chemical equilibrium': 'equilibrium' };
  function sh(n) { return SHORT[n] || low(n); }
  function weekRow(p, w) {
    var cur = today >= w.from && today <= w.to, title, rest = '', bio = w.ch && w.ch.bio.map(function (x) { return x.c; }), again = w.type === 'learn' && w.ch.bio[0].again;
    if (w.type === 'learn') { title = bio.map(function (c, i) { return i ? low(c.n) : c.n; }).join(bio.length > 2 ? ', ' : ', then ') + (again ? ', second part' : ''); rest = 'With ' + RM.join(O.slice(1).reduce(function (a, k) { return a.concat(w.ch[k].map(function (x) { return sh(x.c.n); })); }, [])); }
    else if (w.type === 'drill') { title = bio.slice(0, 2).map(function (c, i) { return i ? low(c.n) : c.n; }).join(', then '); rest = 'With ' + RM.join(O.slice(1).map(function (k) { return sh(w.ch[k][0].c.n); })) + (w.paper ? '. ' + w.paper : ''); }
    else if (w.type === 'paper') { title = RM.join(w.papers.map(function (s) { return s.name; })).replace(/ full mock/, ' full mock'); rest = 'And the chapters that the last paper showed you'; }
    else { title = w.final ? 'Summaries, papers, sleep' : p.W >= 8 ? 'Ministry paper 2026, then your weak topics' : 'Summaries and your weak topics'; rest = w.final ? 'The last week' : 'The dress rehearsal'; }
    var h = '<details class="wkx' + (cur ? ' cur' : '') + '" data-w="' + w.i + '"><summary><span class="wn"><b>' + (w.i + 1) + '</b><span>' + range(w.from, w.to) + '</span></span><span class="pl">' + (cur ? '<em class="here">This week</em>' : '') + '<strong>' + title + '</strong><span>' + rest + (w.light ? '. A light week, about ' + Math.round(w.h) + ' hours' : '') + '</span></span></summary><div class="wb">';
    if (w.type === 'learn') {
      var n0 = RM.NOTE.bio[bio[0].j], vids = w.ch.bio.reduce(function (a, x) { return x.again ? a : a.concat(x.c.v); }, []);
      h += '<p class="why">' + (again ? 'You started this chapter last week. Begin without the book and see how much is still there.' : n0[2]) + '</p><div class="spread"><div class="toc">';
      O.forEach(function (k) { w.ch[k].forEach(function (x, i) { var c = x.c, nt = RM.NOTE[k][c.j]; h += '<div class="cp k-' + k + '">' + (i ? '' : '<h5>' + S[k].n + '</h5>') + '<p class="ti"><b>' + c.n + '</b><i></i><span>' + (c.tot ? 'asked ' + (c.tot === 1 ? 'once' : c.tot === 2 ? 'twice' : c.tot + ' times') : 'not asked yet') + '</span></p><p>' + (c.brief ? 'Only the summary, because your time is short. ' : '') + c.what + '.</p><p class="tr"><b>Often missed:</b> ' + nt[1] + '</p></div>'; }); });
      h += '</div><aside><figure><img src="' + B + 'assets/img/bio/' + n0[3] + '.webp" alt="Diagram for ' + esc(bio[0].n.toLowerCase()) + '" loading="lazy" decoding="async"><figcaption>From our Biology book, chapter ' + (bio[0].j + 1) + '. <a href="' + B + 'books/#free-biology">The book is free</a></figcaption></figure>';
      if (vids.length) h += '<div class="vd">' + vids.map(function (v) { return '<a href="https://youtu.be/' + v[0] + '"><span><img src="https://i.ytimg.com/vi/' + v[0] + '/mqdefault.jpg" alt="" loading="lazy" decoding="async" onerror="this.remove()"></span><b>' + v[1] + '</b><small>Free lecture with Yousaf, ' + v[2] + ' minutes</small></a>'; }).join('') + '</div>';
      if (w.rep.length) h += '<div class="rep"><h5>Do not lose these</h5><p>' + RM.join(w.rep.slice(0, 3).map(function (x, i) { return i ? low(x) : x; })) + '. Five questions each, without your notes.</p></div>';
      h += '</aside></div>';
    } else {
      h += '<p class="why">' + w.note + '</p>';
      if (w.type === 'drill') h += '<div class="spread"><div class="toc">' + O.map(function (k) { return '<div class="cp k-' + k + '"><h5>' + S[k].n + '</h5>' + w.ch[k].map(function (x) { return '<p class="ti"><b>' + x.c.n + '</b><i></i><span>' + (x.c.tot ? 'asked ' + (x.c.tot === 1 ? 'once' : x.c.tot === 2 ? 'twice' : x.c.tot + ' times') : 'not asked yet') + '</span></p>'; }).join('') + '</div>'; }).join('') + '</div><aside><div class="rep traps"><h5>Traps in these chapters</h5><ul>' + O.reduce(function (a, k) { return a.concat(w.ch[k].slice(0, k === 'bio' ? 3 : 2).map(function (x) { return '<li class="k-' + k + '">' + RM.NOTE[k][x.c.j][1] + '</li>'; })); }, []).join('') + '</ul></div></aside></div>';
    }
    if (w.days) h += '<h4 class="dyh">Day by day</h4><ol class="dys">' + w.days.map(function (d) { return '<li><b>' + RM.DAY[d.d] + '</b><div>' + d.s.map(function (s) { return '<p><em class="k-' + s.k + '">' + s.t + '</em>' + s.a + '</p>'; }).join('') + '</div></li>'; }).join('') + '</ol>' + (w.type === 'last' ? '' : '<p class="dyh hnt">Each part is about ' + p.mins + ' minutes. You can swap days, but keep the order inside a subject.</p>');
    else h += '<p class="dyh">You told us that this month is busy. One short part a day is enough: Biology first, then Chemistry, the rest only if there is time.</p>';
    return h + '<label class="tick"><input type="checkbox" data-done="' + w.i + '"> Week ' + (w.i + 1) + ' is done</label></div></details>';
  }

  /* everything */
  function render(p, full) {
    var a = p.a, eu = a.ap === 'eu', from = a.country && !/^Other/.test(a.country) ? a.country : '', city = p.goal.city, w0 = p.wk[0], h = '';
    var name = ''; try { name = full ? (JSON.parse(localStorage.getItem('isLead') || '{}').name || '').split(' ')[0] : ''; } catch (e) {}
    h += '<section class="jr" id="journey"><div class="wrap"><img class="pnd" src="' + B + 'assets/img/panda-point.webp" alt="" width="150" height="177"><h1>' + (from && from !== 'Italy' ? 'From ' + esc(from) + ' to medicine in ' + (city || 'Italy') : 'Your road to medicine in ' + (city || 'Italy')) + '</h1><p class="say">' + (name ? esc(name) + ', you' : 'You') + ' start on <b>Monday ' + long(p.start) + '</b>. You are ready by <b>' + long(p.ready, 1) + '</b>. Between the two lie <b>' + p.W + ' weeks</b>, about <b>' + p.hours + ' hours</b> of study and ' + ['', 'one stage', 'two stages', 'three stages', 'four stages', 'five stages'][p.stages.length] + '.</p>' + map(p) + mapList(p) + '<p class="key"><span>What you study</span><span class="g">What you send and sign</span></p></div></section>';
    if (!full) {
      h += '<section class="sec alt" style="padding-top:56px"><div class="wrap"><div class="gt"><h2>This is the whole road. Now open it up.</h2><p>Behind each stage are your weeks, and behind each week your days: which chapter, which free lecture, how many questions. Tell us where to send it, and it opens here right away.</p></div><div class="gate" id="rmlead"></div></div></section>';
      show(h); var weak = O.reduce(function (x, k) { return a.st[k] < a.st[x] ? k : x; }, 'bio');
      ISLead.mount($('rmlead'), { source: 'roadmap', emailHint: 'your roadmap is sent here', applicant: a.ap, askType: false, cta: 'Open my full roadmap', details: function () { return { months: Math.round(p.W / 4.33), hours_per_week: a.hr, level: a.lv, weakest: a.st[weak] === 0 ? weak : 'none', applicant: a.ap, weeks: p.W, hours_total: p.hours, stages: p.stages.length, university: a.uni ? RM.UNI[a.uni][0] : 'not decided', target: p.goal.T, start: F(p.start, 1), link: location.origin + location.pathname + '#' + RM.code(a) }; }, onDone: function () { try { sessionStorage.setItem('isRmLead', '1'); } catch (e) {} render(p, true); scrollTo(0, 0); } });
      if (a.country) { var c = $('rmlead').querySelector('[name=country]'); if (c) c.value = a.country; } return;
    }
    h += '<div class="snav" role="navigation" aria-label="Parts of your roadmap"><div class="wrap">' + [['journey', 'Map'], ['start', 'First week'], ['stages', 'Week by week'], ['papers', 'Applications'], ['topics', 'What comes up'], ['score', 'Your score'], ['examday', 'Exam day'], ['trouble', 'If you fall behind']].map(function (x) { return '<a href="#' + x[0] + '">' + x[1] + '</a>'; }).join('') + '</div></div><div class="wrap" style="padding-bottom:90px">';

    var real = p.papers.filter(function (x) { return x.real; }).length, c1 = w0.type === 'learn' ? w0.ch.bio[0].c : null;
    var td = [['Take the free diagnostic', '30 questions in 50 minutes. Do it before you study anything. It is your starting point, so a low score is useful. <a href="' + B + 'diagnostic/">Open the diagnostic</a>'],
      ['Get a notebook and call it "Mistakes"', 'Every wrong answer goes in: the question in short, the right answer, and why you missed it. You will open it every Saturday until the exam.'],
      [a.lv === 2 ? 'Test yourself on ' + (c1 ? c1.n.toLowerCase() : 'the first chapters') : 'Start with ' + (c1 ? c1.n.toLowerCase() : 'the first chapter'), (c1 && c1.v.length ? '<a href="https://youtu.be/' + c1.v[0][0] + '">Watch the free lecture on ' + c1.v[0][1].toLowerCase() + '</a> (' + c1.v[0][2] + ' minutes). Then close everything and write down what you remember.' : 'Read it once, close the book and write down what you remember.')],
      eu ? ['Write your list of universities', 'You can rank several, so start with the ones you really want. <a href="' + B + 'universities/">See all universities</a>'] : ['Check your passport and your 12 school years', 'If one of them is a problem, you want to know it now and not in July.'],
      ['Put your study hours in your calendar', p.days.length + ' days a week, ' + p.per + ' parts of about ' + p.mins + ' minutes a day. Sunday' + (p.days.length < 6 ? ' and the other days are' : ' is') + ' free.']];
    h += '<section class="bl" id="start"><h2>Your first week</h2><p class="ld">Do not read the whole roadmap today. Do these five things, then come back.</p><div class="now"><ul class="todo">' + td.map(function (x, i) { return '<li><label><input type="checkbox" data-todo="' + i + '"><span><b>' + x[0] + '</b><span>' + x[1] + '</span></span></label></li>'; }).join('') + '</ul><div><dl class="facts"><div><dt>' + p.W + '</dt><dd>weeks until you are ready, on ' + long(p.ready, 1) + '</dd></div><div><dt>' + p.hours + '</dt><dd>hours of study in total</dd></div><div><dt>' + p.papers.length + '</dt><dd>full papers, ' + NUM[real] + ' of them real Ministry papers</dd></div><div><dt>' + p.goal.T + '</dt><dd>points is your target, out of 90</dd></div></dl>';
    var pc = { calm: '<b>Your time is enough.</b> You can go through every chapter without a rush.', steady: '<b>Your time is enough if you keep your weeks.</b> There is little room for lost ones.', tight: '<b>Your time is tight.</b> You read the chapters that have not come up yet only as a summary, and the hours go to the ones that come every year.', short: '<b>Your time is very short for this level.</b> The plan goes for the chapters with the most questions and gives the others a summary. It can bring you a lot of marks, but be honest with yourself about the target score.' }[p.pace];
    h += '<p class="note">' + pc + (p.better && p.pace !== 'calm' ? ' With ' + p.better + ' hours a week you could study every chapter calmly.' : '') + '</p><div class="rmtools"><button class="btn sm" type="button" id="rmpdf">Save as PDF</button><button class="btn ghost sm" type="button" id="rmcal">Add to my calendar</button><button class="btn ghost sm" type="button" id="rmagain">Change my answers</button></div></div></div></section>';

    h += '<section class="bl" id="stages"><h2>Week by week</h2><p class="ld">Open a stage, then a week. Inside you find the chapters, the lecture, and something to do for every day.</p><div class="pbar"><i></i></div><p class="ptx"></p><ol class="rail">' + p.stages.map(function (s, i) {
      var ws = p.wk.slice(s.f, s.f + s.n), cur = ws.some(function (w) { return today >= w.from && today <= w.to; });
      return '<li class="stg" id="st' + (i + 1) + '" style="scroll-margin-top:140px"><span class="no">' + (i + 1) + '</span><h3>' + s.t + '</h3><p class="when">' + range(ws[0].from, ws[ws.length - 1].to) + ', ' + s.n + (s.n > 1 ? ' weeks' : ' week') + ', about ' + s.h + ' hours</p><p class="gl">' + s.goal + '</p>' + (s.key === 'last' ? '' : '<p class="dn"><b>Move on when</b> ' + s.done + '</p>') + '<details class="ws"' + (cur || (!i && today < p.start) ? ' open' : '') + '><summary>' + '<span>' + (s.n > 1 ? 'Open the ' + s.n + ' weeks' : 'Open this week') + '</span><span>' + (s.n > 1 ? 'Close the weeks' : 'Close') + '</span>' + '</summary>' + ws.map(function (w) { return weekRow(p, w); }).join('') + ({ drill: '<p class="hnt">Where to find questions: any good question book works, as long as you correct every set. In our <a href="' + B + '#programs">mock bank</a> there are more than 2,000, sorted by chapter, and your mistakes are collected for you.</p>', paper: '<p class="hnt">The four Ministry papers are free on the Ministry\'s website. The other mocks can come from any source with 60 questions in today\'s format. We have 12 of them in our <a href="' + B + '#programs">mock bank</a>.</p>' }[s.key] || '') + '</details></li>';
    }).join('') + '</ol></section>';

    h += '<section class="bl" id="papers"><h2>' + (eu ? 'The application, EU route' : 'The application, non-EU route') + '</h2><p class="ld">' + (eu ? 'Less paper than for students from abroad, but the scholarship and the registration do not wait.' : 'Good students lose their place here every year, not in the exam. The full dots are the steps with a hard deadline.') + ' Where a date says 2026, it is last year\'s, so you know when to look.</p><ol class="pap">' + RM.admin(p).map(function (s) { return '<li class="' + (s.exam ? 'ex' : s.key ? 'key1' : '') + '"><i></i><span class="wh">' + s.m + '</span><div><b>' + s.t + '</b><p>' + s.x + (s.g ? ' <a href="' + B + 'blog/' + s.g[0] + '/">' + s.g[1] + '</a>' : '') + '</p></div></li>'; }).join('') + '</ol>';
    var cg = { Pakistan: 'study-medicine-in-italy-from-pakistan', India: 'study-medicine-in-italy-from-india' }[a.country];
    h += (cg ? '<p>Test centres, embassies and papers for your country: <a href="' + B + 'blog/' + cg + '/"><b>our guide for students from ' + a.country + '</b></a>.</p>' : '') + '</section>';

    h += '<section class="bl" id="topics"><h2>What really comes up</h2><p class="ld">We sorted all 240 questions of the four Ministry papers, 2023 to 2026, by chapter. This is why some chapters get more of your hours. Four papers cannot predict the fifth, so nothing on this list is safe to skip completely.</p><div class="tabs" role="tablist">' + O.map(function (k, i) { return '<button type="button" role="tab" data-k="' + k + '" aria-selected="' + !i + '">' + S[k].n + '</button>'; }).join('') + '</div>' + O.map(function (k, i) { return '<div class="tpn" data-k="' + k + '"' + (i ? ' hidden' : '') + '><table class="qt"><thead><tr><th>' + S[k].n + '</th>' + [2023, 2024, 2025, 2026].map(function (y) { return '<th>' + y + '</th>'; }).join('') + '<th>All</th></tr></thead><tbody>' + RM.CH[k].slice().sort(function (x, y) { return RM.tot(y) - RM.tot(x) || y[4] - x[4]; }).map(function (c) { return '<tr><td><b>' + c[0] + '</b><small>' + c[1] + '</small></td>' + c[2].map(function (q) { return '<td class="c"><span style="' + (q ? 'background:color-mix(in srgb,var(--' + k + ') ' + Math.min(92, 14 + q * 13) + '%,transparent);' + (q > 4 ? 'color:light-dark(#fff,#081429)' : '') : 'color:var(--mute)') + '">' + q + '</span></td>'; }).join('') + '<td class="tt">' + RM.tot(c) + '</td></tr>'; }).join('') + '</tbody></table></div>'; }).join('') + '</section>';

    var g = p.goal, n = p.need2, cls = [['bio', 'Biology', 23], ['chem', 'Chemistry', 15], ['pm', 'Physics and maths', 13], ['logic', 'Logic and reading', 9]], np = p.papers.length;
    h += '<section class="bl" id="score"><h2>Your target score</h2><div class="goal"><div><p class="big">' + g.T + '<small> of 90</small></p><p>' + (g.uni ? 'In 2026 the last ' + (eu ? 'EU' : 'non-EU') + ' place at <b>' + g.uni + '</b> went at <b>' + g.cut + '</b>' + (eu ? ' after three rounds' : '') + (g.cut25 ? ', in 2025 at ' + g.cut25 : '') + '. We add three points for safety, because the line moves every year.' : 'You have not chosen a university yet. With ' + g.T + ' points you would have been above the 2026 ' + (eu ? 'EU' : 'non-EU') + ' line at ' + g.open + ' of the ' + g.all + ' Medicine courses.') + ' <a href="' + B + 'blog/imat-cut-offs/">All scores since 2023</a></p></div><div><h3>What that means in questions</h3><p>About <b>' + n.R + ' right</b>, ' + n.W + ' wrong and ' + n.B + ' blank. One way to get there, with your strong and weak subjects in mind:</p><dl class="sec4">' + cls.map(function (c) { var s = ''; for (var i = 0; i < c[2]; i++) s += '<i class="' + (i < n.by[c[0]] ? 'on' : '') + '"></i>'; return '<div style="--c:var(--' + (c[0] === 'pm' ? 'phys' : c[0]) + ')"><dt>' + c[1] + '</dt><dd class="tr">' + s + '</dd><dd class="nn">' + n.by[c[0]] + ' of ' + c[2] + '</dd></div>'; }).join('') + '</dl></div></div>';
    h += '<h3 style="margin-top:44px">Your ' + np + ' full papers</h3><p>The steps between first and last paper are a guide. What counts is the direction over three papers, not one bad day.</p><table class="pt"><thead><tr><th>Week</th><th>Paper</th><th>Aim</th><th>My score</th></tr></thead><tbody>' + p.papers.map(function (x, i) { return '<tr><td>' + (x.w + 1) + ' <small style="color:var(--mute)">(' + F(p.wk[x.w].from) + ')</small></td><td>' + (x.real ? '<b>' + x.n + '</b>' : x.n) + '</td><td>' + (i ? Math.round(g.T * (.72 + .28 * i / (np - 1))) : 'none, just finish it') + '</td><td><input class="bx" inputmode="decimal" maxlength="5" aria-label="My score in ' + x.n + '" data-score="' + i + '"></td></tr>'; }).join('') + '</tbody></table><p class="note">Keep the Ministry papers for the weeks in this table. They are the only real ones in today\'s format, and you can see them for the first time only once.</p></section>';

    h += '<section class="bl" id="examday"><h2>Your 100 minutes</h2><p class="ld">You may answer the sections in any order. This one collects the sure marks first. Try it in your practice papers and change it if another order suits you.</p><div class="clock">' + [['#2a7a31', 35, 'Biology', '23 questions'], ['#0b7a75', 22, 'Chemistry', '15 questions'], ['#b5352c', 23, 'Physics, maths', '13 questions'], ['#8a3178', 14, 'Logic, reading', '9 questions'], ['#33415f', 6, 'Check', '']].map(function (c) { return '<div style="flex:' + Math.max(c[1], 11) + ';background:' + c[0] + '"><b>' + c[1] + ' min</b>' + c[2] + (c[3] ? '<br>' + c[3] : '') + '</div>'; }).join('') + '</div><div class="two" style="margin-top:34px"><div><h3>When to guess</h3><p>Right is +1.5, wrong is −0.4, blank is 0. So the average result of a guess is:</p><ul><li>No option crossed out: −0.02. A blank is just as good.</li><li><b>One crossed out: +0.08.</b> From here on, answering is better than a blank.</li><li>Two crossed out: +0.23. Always answer.</li><li>Three crossed out: +0.55. Always answer.</li></ul></div><div><h3>The day before and the morning</h3><ul><li>Know the way to the test centre and the time you must be there. In 2026 candidates in Rome had to be there two hours before the start.</li><li>Pack the ID you registered with and the registration receipt. Read the candidate instructions for everything else.</li><li>Eat what you ate before your practice papers.</li><li>If a question takes more than 90 seconds, mark it and go on. It is worth the same as an easy one.</li></ul></div></div></section>';

    h += '<section class="bl" id="trouble"><h2>If you fall behind</h2><p class="ld">Almost everyone does at some point. A plan is good when you can come back to it.</p><dl class="if"><div><dt>You lost one week</dt><dd>Do not push everything back. Go on with the current week, and give the lost chapters the first part of each day until they are done.</dd></div><div><dt>You lost three weeks or more</dt><dd>Press "Change my answers", choose a new start and your real hours, and take the new plan. That takes one minute and is better than carrying a list you no longer believe in.</dd></div><div><dt>A chapter stays under 60%</dt><dd>Stop reading it. Watch or read a different explanation once, then explain it aloud to someone. Then 20 new questions. If it is still low, leave it for a week and come back.</dd></div><div><dt>Your paper scores stand still</dt><dd>Look at your lost marks, not at your score. If most are things you did not know, go back to those chapters. If most are careless mistakes, slow down in Biology. If you run out of time, practise sets of 20 in 25 minutes.</dd></div><div><dt>You have more time than planned</dt><dd>Do not start new books. Add questions in the chapters at the top of the table above.</dd></div></dl></section>';

    h += '<div class="cta2"><div><h2>Would you like someone to walk it with you?</h2><p>Our programs follow this same road, with recorded lectures, more than 2,000 practice questions, 12 full mocks and a mistake book that fills itself.</p></div><div class="btns"><a class="btn" href="' + B + '#programs">See the programs</a><a class="btn ghost" href="' + B + 'books/#free-biology">Get the Biology book free</a><a class="btn ghost" href="' + WA + '">Ask Yousaf</a></div></div>';
    h += '<p class="srcs">Where this comes from: question counts are our own reading of the Ministry papers 2023 to 2026. The format follows the 2026 decree (DM 1005 of 6 August 2026). Visa and pre-enrolment rules come from the Ministry\'s procedures for 2026/27 and 2027/28 on Universitaly. Deadlines marked 2026 come from the universities and regional agencies. Hours per chapter and target steps are our own planning estimates. Checked on 26 December 2026. Always confirm dates on universitaly.it and with your university.</p></div>';
    show(h); live(p);
  }
  function show(h) { out.innerHTML = h; out.hidden = false; box.hidden = true; }

  function live(p) {
    var KEY = 'isRm.' + RM.code(p.a), st = {}; try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
    st.w = st.w || {}; st.t = st.t || {}; st.s = st.s || {};
    function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
    function prog() { var n = Object.keys(st.w).filter(function (k) { return st.w[k]; }).length; out.querySelector('.pbar i').style.width = n / p.W * 100 + '%'; out.querySelector('.ptx').textContent = n ? n + ' of ' + p.W + ' weeks finished. Saved on this device.' : 'Tick each week when you finish it. Your ticks stay on this device.'; [].forEach.call(out.querySelectorAll('.wkx'), function (d) { d.classList.toggle('done', !!st.w[d.dataset.w]); }); }
    [].forEach.call(out.querySelectorAll('[data-done]'), function (c) { c.checked = !!st.w[c.dataset.done]; }); [].forEach.call(out.querySelectorAll('[data-todo]'), function (c) { c.checked = !!st.t[c.dataset.todo]; }); [].forEach.call(out.querySelectorAll('[data-score]'), function (c) { c.value = st.s[c.dataset.score] || ''; });
    prog();
    out.onchange = function (e) { var d = e.target.dataset; if (d.done) st.w[d.done] = e.target.checked; else if (d.todo) st.t[d.todo] = e.target.checked; else if (d.score) st.s[d.score] = e.target.value; else return; save(); prog(); };
    out.onclick = function (e) { var b = e.target.closest('.tabs button'); if (!b) return; [].forEach.call(out.querySelectorAll('.tabs button'), function (x) { x.setAttribute('aria-selected', x === b); }); [].forEach.call(out.querySelectorAll('.tpn'), function (x) { x.hidden = x.dataset.k !== b.dataset.k; }); };
    $('rmagain').onclick = function () { out.hidden = true; box.hidden = false; go(0); scrollTo(0, 0); };
    $('rmpdf').onclick = function () { print(); };
    $('rmcal').onclick = function () { calendar(p); };
    var links = [].slice.call(out.querySelectorAll('.snav a'));
    if ('IntersectionObserver' in window) { var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (l) { var on = l.getAttribute('href') === '#' + e.target.id; l.classList.toggle('on', on); if (on) l.parentNode.scrollLeft = l.offsetLeft - 40; }); }); }, { rootMargin: '-35% 0px -60% 0px' }); [].forEach.call(out.querySelectorAll('.jr,.bl'), function (s) { seen.observe(s); }); }
  }
  /* open everything for the PDF, then put it back */
  var was = null;
  addEventListener('beforeprint', function () { was = [].map.call(out.querySelectorAll('details'), function (d) { var o = d.open; d.open = true; return [d, o]; }); });
  addEventListener('afterprint', function () { (was || []).forEach(function (x) { x[0].open = x[1]; }); was = null; });

  function calendar(p) {
    function z(n) { return (n < 10 ? '0' : '') + n; } function ds(d) { return d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()); }
    function t(s) { return String(s).replace(/<[^>]+>/g, '').replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n'); }
    function fold(l) { var o = '', e = new TextEncoder(), n = 0; Array.from(l).forEach(function (c) { var b = e.encode(c).length; if (n + b > 73) { o += '\r\n '; n = 1; } o += c; n += b; }); return o; }
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//IMAT Sensei//Roadmap//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:IMAT roadmap'], n = 0, stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
    function ev(d, days, s, x) { L.push('BEGIN:VEVENT', 'UID:rm' + ds(p.start) + '-' + (n++) + '@imatsensei.com', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + ds(d), 'DTEND;VALUE=DATE:' + ds(RM.add(d, days)), 'SUMMARY:' + t(s), 'DESCRIPTION:' + t(x), 'TRANSP:TRANSPARENT', 'END:VEVENT'); }
    var url = location.origin + location.pathname + '#' + RM.code(p.a);
    p.wk.forEach(function (w) { var c = w.ch ? O.map(function (k) { return S[k].n + ': ' + w.ch[k].map(function (x) { return x.c.n; }).join(', '); }).join('\n') : w.type === 'paper' ? w.papers.map(function (s) { return s.name; }).join(', ') : 'Repeat, rest, prepare your papers'; ev(w.from, 1, 'IMAT week ' + (w.i + 1) + ' of ' + p.W + (w.ch ? ': ' + w.ch.bio[0].c.n : w.type === 'paper' ? ': ' + w.papers[0].name : ''), c + '\n' + url); });
    RM.admin(p).forEach(function (s) { if (s.d && !s.exam && s.d >= today) ev(s.d, 1, 'IMAT papers: ' + s.t, s.x + '\nWhen: ' + s.m + '. Confirm the date on universitaly.it'); });
    L.push('END:VCALENDAR');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([L.map(fold).join('\r\n') + '\r\n'], { type: 'text/calendar' })); a.download = 'IMAT roadmap.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  /* links from emails open the finished roadmap */
  function fromHash() {
    var a = RM.decode(location.hash, today); if (!a) return false;
    [['ap', a.ap], ['hr', a.hr], ['lv', a.lv]].concat(O.map(function (k) { return ['s_' + k, a.st[k]]; })).forEach(function (x) { var r = f.querySelector('[name=' + x[0] + '][value="' + x[1] + '"]'); if (r) r.checked = true; });
    f.country.value = a.country; uni(); f.uni.value = a.uni; busy(); [].forEach.call(f.querySelectorAll('[name=busy]'), function (c) { c.checked = a.busy.indexOf(+c.value) >= 0; });
    P = RM.build(a); render(P, true); scrollTo(0, 0); return true;
  }
  addEventListener('hashchange', fromHash);
  fromHash();
})();
