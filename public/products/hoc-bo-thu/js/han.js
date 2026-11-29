/* Chữ Hán & Từ Hán: bài học + 2 dạng luyện tập
 * Dùng chung core.js (norm, el, markHan, store) và CSS của phần bộ thủ.
 * kind = 'chu' (chữ Hán) | 'tu' (từ Hán)
 */
(function () {
  'use strict';
  const A = window.APP, el = A.el;
  const C = window.HAN_CHARS || [], W = window.HAN_WORDS || [];
  const COUNTS = [5, 10, 20, 30, 50, 100, 150];

  const items = kind => kind === 'chu' ? C : W;
  const tag = x => baiLabel(x.bai) + (x.the ? ' · Thẻ ' + x.the : '');
  const keyOf = (kind, x) => kind === 'chu' ? x.k : x.w;
  const charBy = k => C.find(c => c.k === k);
  const wordBy = w => W.find(x => x.w === w);
  /* bai: số = bài theo giáo trình ("Bài 1"); chuỗi = bài tự học ("Random 1"), xếp sau */
  const baiLabel = b => typeof b === 'number' ? (b === 0 ? 'Bài mẫu' : 'Bài ' + b) : b;
  const baiCmp = (a, b) => (typeof a === 'number') !== (typeof b === 'number')
    ? (typeof a === 'number' ? -1 : 1)
    : (typeof a === 'number' ? a - b : String(a).localeCompare(String(b), 'vi', { numeric: true }));
  const baiList = kind => [...new Set(items(kind).map(x => x.bai))].sort(baiCmp);
  C.sort((a, b) => baiCmp(a.bai, b.bai));  // sort ổn định: trong 1 bài giữ thứ tự file
  W.sort((a, b) => baiCmp(a.bai, b.bai) || ((a.the || 0) - (b.the || 0)));
  const readings = x => [x.hv].concat(x.alt || []);
  const NAME = { chu: 'chữ Hán', tu: 'từ Hán' };
  const isKanji = ch => /[\u3400-\u9fff\u3005]/.test(ch);
  const hasKana = s => /[\u3040-\u30ff]/.test(s);

  function hanLink(ch) {
    /* chữ Hán -> bài chữ (nếu có) hoặc bài bộ thủ (nếu là bộ thủ) */
    if (charBy(ch)) return '#/chu/' + encodeURIComponent(ch);
    const r = A.radicalsByChar(ch)[0];
    return r ? '#/lesson/' + r.n : null;
  }

  /* ================= danh sách ================= */
  const filter = { chu: { q: '', bai: '' }, tu: { q: '', bai: '' } };

  function renderList(view, kind) {
    view.innerHTML = '';
    const list0 = items(kind), F = filter[kind];
    view.appendChild(el('h1', { text: kind === 'chu' ? 'Bài học chữ Hán' : 'Bài học từ Hán' }));
    view.appendChild(el('p', { class: 'sub',
      text: `${list0.length} ${NAME[kind]} · ${baiList(kind).length} bài` }));

    const q = el('input', { type: 'search', value: F.q,
      placeholder: 'Tìm theo chữ, âm Hán-Việt hoặc nghĩa…',
      oninput: e => { F.q = e.target.value; paint(); } });
    const sel = el('select', { onchange: e => { F.bai = e.target.value; paint(); } });
    sel.appendChild(el('option', { value: '', text: 'Mọi bài' }));
    baiList(kind).forEach(b => sel.appendChild(el('option', { value: b, text: baiLabel(b) })));
    sel.value = F.bai;
    view.appendChild(el('div', { class: 'toolbar' }, [q, sel]));

    const grid = el('div', { class: 'grid' + (kind === 'tu' ? ' grid-w' : '') });
    const count = el('p', { class: 'sub', style: 'margin-top:16px' });
    view.appendChild(grid); view.appendChild(count);

    function paint() {
      const raw = F.q.trim(), kw = A.norm(raw, true);
      const list = list0.filter(x => {
        if (F.bai !== '' && String(x.bai) !== F.bai) return false;
        if (!kw) return true;
        return keyOf(kind, x).includes(raw)
          || readings(x).some(h => A.norm(h, true).includes(kw))
          || A.norm(x.vi, true).includes(kw);
      });
      grid.innerHTML = '';
      list.forEach(x => grid.appendChild(el('div', {
        class: 'rcard', onclick: () => { location.hash = '#/' + kind + '/' + encodeURIComponent(keyOf(kind, x)); }
      }, [
        el('span', { class: 'no', text: tag(x) }),
        el('div', { class: 'g han', text: keyOf(kind, x) }),
        el('div', { class: 'hv', text: x.hv }),
        el('div', { class: 'mn', text: x.vi })
      ])));
      count.textContent = list.length + ' ' + NAME[kind];
      if (!list.length) grid.appendChild(el('div', { class: 'empty',
        text: list0.length ? 'Không tìm thấy.' : 'Chưa có dữ liệu.' }));
    }
    paint();
  }

  /* ================= chi tiết chữ Hán ================= */
  function renderChar(view, k) {
    view.innerHTML = '';
    const c = charBy(k);
    view.appendChild(el('a', { class: 'back', href: '#/chu', html: '← Danh sách chữ Hán' }));
    if (!c) { view.appendChild(el('div', { class: 'empty', text: 'Chưa có chữ này.' })); return; }
    (A.store.seenHan = A.store.seenHan || {})['c:' + k] = 1; A.save();

    const quad = el('div', { class: 'quad' });

    /* ô 1 */
    quad.appendChild(el('div', { class: 'card' }, [
      el('div', { class: 'qhead' }, [
        el('div', { class: 'bigchar han', text: c.k }),
        el('div', { class: 'meta' }, [
          el('div', { class: 'hvbig', text: c.hv }),
          el('div', { class: 'muted', text: c.vi }),
          el('div', { class: 'row', style: 'margin-top:6px' }, [
            el('span', { class: 'badge', text: baiLabel(c.bai) }),
            c.s ? el('span', { class: 'badge', text: c.s + ' nét' }) : null,
            c.lv ? el('span', { class: 'badge', text: c.lv, title: 'Mức độ ước lượng' }) : null,
            (c.alt && c.alt.length) ? el('span', { class: 'badge', text: 'cũng đọc: ' + c.alt.join(', ') }) : null
          ])
        ])
      ]),
      el('ul', { class: 'bul', style: 'margin-top:16px' }, [
        el('li', { html: '<span><b>On:</b> ' + A.esc(c.on || '—') + '</span>' }),
        el('li', { html: '<span><b>Kun:</b> ' + A.esc(c.kun || '—') + '</span>' })
      ])
    ]));

    /* ô 2: cấu tạo + cách nhớ */
    const c2 = el('div', {});
    c2.appendChild(el('h2', { text: 'Cấu tạo' }));
    const parts = el('div', { class: 'parts' });
    (c.cauTao || []).forEach((p, i) => {
      if (i) parts.appendChild(el('span', { class: 'plus', text: '+' }));
      const href = hanLink(p.k);
      parts.appendChild(el(href ? 'a' : 'div', { class: 'part', href: href || null }, [
        el('div', { class: 'pk han', text: p.k }),
        el('div', { class: 'pn', text: p.ten }),
        el('div', { class: 'pv', text: p.vai })
      ]));
    });
    c2.appendChild(parts);
    c2.appendChild(el('ul', { class: 'bul', style: 'margin-top:14px' }, [
      el('li', { html: '<span><b>Cách nhớ:</b> ' + A.markHan(c.cachNho || '') + '</span>' })
    ]));
    quad.appendChild(el('div', { class: 'card' }, [c2]));

    /* ô 3: ý nghĩa */
    quad.appendChild(el('div', { class: 'card' }, [el('ul', { class: 'bul' }, [
      el('li', { html: '<span><b>Nghĩa:</b> ' + A.markHan(c.vi) + '</span>' }),
      c.yNghia ? el('li', { html: '<span><b>Ý nghĩa:</b> ' + A.markHan(c.yNghia) + '</span>' }) : null
    ])]));

    /* ô 4: từ Hán chứa chữ này */
    const c4 = el('div', {});
    c4.appendChild(el('h2', { text: 'Chữ này xuất hiện trong' }));
    const words = [...new Set((c.viDu || []).map(v => v.w)
      .concat(W.filter(x => x.w.includes(c.k)).map(x => x.w)))];
    const row = el('div', { class: 'row', style: 'gap:6px' });
    words.forEach(w => row.appendChild(el(wordBy(w) ? 'a' : 'span', {
      class: 'badge han' + (wordBy(w) ? ' linked' : ''), href: wordBy(w) ? '#/tu/' + encodeURIComponent(w) : null,
      style: 'font-size:20px;padding:4px 10px', text: w })));
    c4.appendChild(row);
    c4.appendChild(el('p', { class: 'sub', style: 'margin:14px 0 0',
      text: 'Từ có viền màu đã có bài học riêng trong mục Từ Hán.' }));
    quad.appendChild(el('div', { class: 'card' }, [c4]));
    view.appendChild(quad);

    /* ví dụ */
    if (c.viDu && c.viDu.length) {
      const box = el('div', { class: 'card', style: 'padding:20px;margin-top:14px' });
      box.appendChild(el('h2', { text: 'Ví dụ trong từ Hán' }));
      const list = el('div', { class: 'exlist' });
      c.viDu.forEach(v => list.appendChild(el('div', { class: 'ex' }, [
        el(wordBy(v.w) ? 'a' : 'div', { class: 'k kw han', href: wordBy(v.w) ? '#/tu/' + encodeURIComponent(v.w) : null, text: v.w }),
        el('div', { class: 'body' }, [
          el('div', { class: 'line1' }, [
            el('span', { class: 'hv', text: v.hv }),
            el('span', { class: 'on', text: v.yomi }),
            el('span', { class: 'vi', text: v.vi })
          ]),
          el('div', { class: 'ham', html: '<b style="color:var(--warm)">Hàm ý:</b> ' + A.markHan(v.ham) })
        ])
      ])));
      box.appendChild(list);
      view.appendChild(box);
    }
    navPair(view, 'chu', c);
  }

  /* ================= chi tiết từ Hán ================= */
  function renderWord(view, w) {
    view.innerHTML = '';
    const x = wordBy(w);
    view.appendChild(el('a', { class: 'back', href: '#/tu', html: '← Danh sách từ Hán' }));
    if (!x) { view.appendChild(el('div', { class: 'empty', text: 'Chưa có từ này.' })); return; }
    (A.store.seenHan = A.store.seenHan || {})['w:' + w] = 1; A.save();

    const quad = el('div', { class: 'quad' });

    quad.appendChild(el('div', { class: 'card' }, [
      el('div', { class: 'qhead' }, [
        el('div', { class: 'bigchar han bigword', text: x.w }),
        el('div', { class: 'meta' }, [
          el('div', { class: 'hvbig', text: x.hv }),
          el('div', { class: 'on-big', text: x.yomi }),
          el('div', { class: 'row', style: 'margin-top:6px' }, [
            el('span', { class: 'badge', text: tag(x) }),
            x.lv ? el('span', { class: 'badge', text: x.lv, title: 'Mức độ ước lượng' }) : null
          ])
        ])
      ])
    ]));

    /* ô 2: từng chữ */
    const c2 = el('div', {});
    c2.appendChild(el('h2', { text: 'Từng chữ' }));
    const parts = el('div', { class: 'parts' });
    [...x.w].filter(isKanji).forEach((ch, i) => {
      if (i) parts.appendChild(el('span', { class: 'plus', text: '+' }));
      const c = charBy(ch), extra = (x.chuThem || {})[ch];
      const href = hanLink(ch);
      parts.appendChild(el(href ? 'a' : 'div', { class: 'part', href: href || null }, [
        el('div', { class: 'pk han', text: ch }),
        el('div', { class: 'pn', text: c ? c.hv : (extra ? extra.hv : '') }),
        el('div', { class: 'pv', text: c ? c.vi : (extra ? extra.vi : '') })
      ]));
    });
    c2.appendChild(parts);
    quad.appendChild(el('div', { class: 'card' }, [c2]));

    quad.appendChild(el('div', { class: 'card' }, [el('ul', { class: 'bul' }, [
      el('li', { html: '<span><b>Ý nghĩa:</b> ' + A.markHan(x.vi) + '</span>' })
    ])]));

    quad.appendChild(el('div', { class: 'card' }, [el('ul', { class: 'bul' }, [
      el('li', { html: '<span><b style="color:var(--warm)">Hàm ý:</b> ' + A.markHan(x.hamY || '') + '</span>' })
    ])]));
    view.appendChild(quad);

    if (x.cau && x.cau.length) {
      const box = el('div', { class: 'card', style: 'padding:20px;margin-top:14px' });
      box.appendChild(el('h2', { text: 'Câu ví dụ' }));
      const list = el('div', { class: 'exlist' });
      x.cau.forEach(s => list.appendChild(el('div', { class: 'ex sent' }, [
        el('div', { class: 'body' }, [
          el('div', { class: 'jp han', html: A.esc(s.jp).split(A.esc(x.w)).join('<b class="hl">' + A.esc(x.w) + '</b>') }),
          el('div', { class: 'on', text: s.yomi }),
          el('div', { class: 'vi', text: s.vi })
        ])
      ])));
      box.appendChild(list);
      view.appendChild(box);
    }
    navPair(view, 'tu', x);
  }

  function navPair(view, kind, x) {
    const L = items(kind), i = L.indexOf(x), p = L[i - 1], n = L[i + 1];
    const h = y => '#/' + kind + '/' + encodeURIComponent(keyOf(kind, y));
    view.appendChild(el('div', { class: 'navpair' }, [
      p ? el('a', { class: 'btn', href: h(p), html: '← ' + A.esc(p.hv) + ' <span class="han">' + A.esc(keyOf(kind, p)) + '</span>' }) : el('span'),
      n ? el('a', { class: 'btn', href: h(n), html: '<span class="han">' + A.esc(keyOf(kind, n)) + '</span> ' + A.esc(n.hv) + ' →' }) : el('span')
    ]));
  }

  /* ================= luyện tập ================= */
  function byBai(pool, picked) {
    if (!picked.length) return pool;
    const s = new Set(picked);
    return pool.filter(x => s.has(x.bai));
  }
  function countsFor(size) { return COUNTS.filter(c => c < size).concat(['all']); }

  /* Dạng 1: nhìn chữ/từ -> gõ âm Hán-Việt */
  function gradeT1(x, input, loose) {
    const got = A.norm(input, loose);
    return !!got && readings(x).some(h => A.norm(h, loose) === got);
  }
  /* Dạng 2: nhìn âm + nghĩa -> viết chữ/từ. Bỏ khoảng trắng thừa. */
  function gradeT2(kind, x, input) {
    const got = (input || '').replace(/\s+/g, '');
    return !!got && got === keyOf(kind, x);
  }

  function renderPractice(view, kind, type) {
    view.innerHTML = '';
    const P = (A.store.prefsHan = A.store.prefsHan || {});
    const pk = kind + type;
    if (!P[pk]) P[pk] = { count: 20, bai: [] };
    const S = P[pk];
    if (A.store.prefs.loose == null) A.store.prefs.loose = true;
    const full = items(kind);

    view.appendChild(el('h1', { text: type === 1
      ? `Dạng 1 — Nhìn ${NAME[kind]}, gõ âm Hán-Việt`
      : `Dạng 2 — Nhìn âm Hán-Việt, viết ${NAME[kind]}` }));
    view.appendChild(el('p', { class: 'sub', text: type === 1
      ? (kind === 'tu' ? 'Gõ đủ âm của cả từ, ví dụ 現在 → Hiện tại.' : 'Gõ âm Hán-Việt của chữ, ví dụ 現 → Hiện.')
      : 'Đề hiện âm kèm nghĩa (vì nhiều chữ trùng âm). Gõ chữ Hán bằng bộ gõ tiếng Nhật.' }));

    if (!full.length) { view.appendChild(el('div', { class: 'empty', text: 'Chưa có dữ liệu.' })); return; }

    const cfg = el('div', { class: 'card cfg' });
    cfg.appendChild(el('p', { class: 'lbl', text: '① Chọn bài' }));
    const bChips = el('div', { class: 'chips' }); cfg.appendChild(bChips);
    const lbl2 = el('p', { class: 'lbl', style: 'margin-top:20px' }); cfg.appendChild(lbl2);
    const cChips = el('div', { class: 'chips' }); cfg.appendChild(cChips);
    if (type === 1) {
      const box = el('input', { type: 'checkbox', onchange: e => { A.store.prefs.loose = e.target.checked; A.save(); } });
      box.checked = !!A.store.prefs.loose;
      cfg.appendChild(el('div', { class: 'row', style: 'margin-top:16px' }, [
        el('label', { class: 'switch' }, [box, el('span', { text: 'Chấp nhận thiếu dấu thanh' })])]));
    }
    const startBtn = el('button', { class: 'btn btn-pri', text: 'Bắt đầu đề mới', onclick: () => start(null) });
    cfg.appendChild(el('div', { class: 'row', style: 'margin-top:18px' }, [startBtn]));
    view.appendChild(cfg);
    const area = el('div'); view.appendChild(area);

    function paint() {
      const pool = byBai(full, S.bai);
      bChips.innerHTML = '';
      bChips.appendChild(el('button', { class: 'chip' + (S.bai.length ? '' : ' on'),
        text: `Tất cả (${full.length})`, onclick: () => { S.bai = []; A.save(); paint(); start(null); } }));
      baiList(kind).forEach(b => {
        const on = S.bai.includes(b);
        bChips.appendChild(el('button', { class: 'chip' + (on ? ' on' : ''),
          text: `${baiLabel(b)} (${byBai(full, [b]).length})`,
          onclick: () => { S.bai = on ? S.bai.filter(x => x !== b) : S.bai.concat(b).sort(baiCmp); A.save(); paint(); start(null); } }));
      });
      const valid = countsFor(pool.length), eff = valid.includes(S.count) ? S.count : 'all';
      cChips.innerHTML = '';
      valid.forEach(c => cChips.appendChild(el('button', { class: 'chip' + (eff === c ? ' on' : ''),
        text: c === 'all' ? `Tất cả (${pool.length})` : String(c),
        onclick: () => { S.count = c; A.save(); paint(); start(null); } })));
      lbl2.textContent = `② Số câu — kho đề hiện tại ${pool.length} câu`;
    }

    function start(qs) {
      const pool = byBai(full, S.bai);
      const valid = countsFor(pool.length), eff = valid.includes(S.count) ? S.count : 'all';
      const n = eff === 'all' ? pool.length : eff;
      exam(area, kind, type, Array.isArray(qs) ? qs : A.shuffle(pool).slice(0, n), start);
    }
    paint(); start(null);
  }

  function exam(area, kind, type, qs, restart) {
    area.innerHTML = '';
    const rows = [];
    const list = el('div', { class: 'qlist' + (kind === 'tu' ? ' qlist-w' : '') });
    qs.forEach((x, i) => {
      const body = el('div', { class: 'qbody' });
      let inp;
      if (type === 1) {
        body.appendChild(el('div', { class: 'prompt-k han', text: keyOf(kind, x) }));
        inp = el('input', { type: 'text', placeholder: 'âm Hán-Việt…', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
      } else {
        body.appendChild(el('div', { class: 'prompt-hv', text: x.hv }));
        body.appendChild(el('div', { class: 'vi muted', style: 'font-size:12.5px;margin-top:-4px', text: x.vi }));
        if (kind === 'tu' && hasKana(x.w)) body.appendChild(el('div', { class: 'muted', style: 'font-size:11.5px', text: '(viết cả phần kana đi kèm)' }));
        inp = el('input', { type: 'text', class: 'han-in', autocomplete: 'off', spellcheck: 'false',
          placeholder: kind === 'tu' ? 'viết từ…' : 'viết chữ…' });
      }
      body.appendChild(inp);
      const card = el('div', { class: 'q' }, [el('div', { class: 'idx', text: i + 1 }), body]);
      rows.push({ x, inp, card, body });
      list.appendChild(card);
    });
    area.appendChild(list);

    const scoreBox = el('div', { class: 'score' });
    const submitBtn = el('button', { class: 'btn btn-pri', text: 'Nộp bài', onclick: submit });
    const bar = el('div', { class: 'bar' }, [el('i', { style: 'width:0%' })]);
    const bottom = el('div', { class: 'sticky' }, [submitBtn, bar, scoreBox]);
    area.appendChild(bottom);
    rows.forEach((r, i) => r.inp.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); (rows[i + 1] ? rows[i + 1].inp : submitBtn).focus(); }
    }));

    let done = false;
    function submit() {
      if (done) return; done = true;
      let right = 0; const wrong = [];
      rows.forEach(r => {
        const ok = type === 1 ? gradeT1(r.x, r.inp.value, A.store.prefs.loose) : gradeT2(kind, r.x, r.inp.value);
        r.inp.readOnly = true;
        r.card.classList.add(ok ? 'ok' : 'no');
        if (ok) { right++; r.body.appendChild(el('div', { class: 'yes', text: '✓ Chính xác' })); }
        else {
          wrong.push(r.x);
          r.body.appendChild(el('div', { class: 'fix', html: '✕ Đáp án: ' + (type === 1
            ? A.esc(readings(r.x).join(' / '))
            : '<span class="han">' + A.esc(keyOf(kind, r.x)) + '</span>') }));
        }
      });
      const pct = Math.round(right / rows.length * 100);
      bar.firstChild.style.width = pct + '%';
      scoreBox.innerHTML = '';
      scoreBox.appendChild(el('span', { class: 'big ' + (pct >= 80 ? 'good' : pct < 50 ? 'bad' : ''), text: right + '/' + rows.length }));
      scoreBox.appendChild(el('span', { class: 'muted', text: pct + '%' }));
      const key = kind + type + '.' + rows.length;
      if (!A.store.best[key] || pct > A.store.best[key]) { A.store.best[key] = pct; A.save(); }
      bottom.innerHTML = '';
      bottom.appendChild(el('button', { class: 'btn btn-pri', text: 'Đề mới', onclick: () => restart(null) }));
      if (wrong.length) bottom.appendChild(el('button', { class: 'btn', text: `Làm lại ${wrong.length} câu sai`, onclick: () => restart(A.shuffle(wrong)) }));
      bottom.appendChild(bar); bottom.appendChild(scoreBox);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    rows[0] && rows[0].inp.focus();
  }

  window.HANVIEW = {
    renderList, renderChar, renderWord, renderPractice,
    _t: { gradeT1, gradeT2, byBai, countsFor, baiList, charBy, wordBy, hanLink }
  };
})();
