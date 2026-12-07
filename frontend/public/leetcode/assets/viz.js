/* Shared step player for the LeetCode visual notes.
   A page calls Viz.mount(cfg) with:
     code:     array of Python source lines (shown with 1-based line numbers)
     file:     file name for the code panel
     cx:       complexity label for the code panel
     presets:  [{label, value}]  value is the raw input text
     inputLabel, placeholder
     parse(text)  -> {value} or {error}
     generate(value) -> [step]  step = {phase, lines:[n...], title, desc, formula, ...custom}
     render(step, value) -> HTML string for the stage (escape user data with Viz.esc)
     legend:   optional HTML for the colour legend
*/
(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cells = (arr, clsFn, labelFn) =>
    arr.length
      ? arr.map((v, i) => `<div class="cell ${clsFn ? clsFn(v, i) : ''}">${labelFn ? `<small>${esc(labelFn(v, i))}</small>` : ''}${esc(v)}</div>`).join('')
      : '<span class="empty">（空）</span>';

  function mount(cfg) {
    const root = document.getElementById('viz');
    root.innerHTML = `
      <section>
        <div class="card">
          <div class="inrow" id="vzPresets"><span class="lbl">範例：</span></div>
          <div class="inrow">
            <input id="vzInput" aria-label="${esc(cfg.inputLabel)}" placeholder="${esc(cfg.placeholder || '')}">
            <button id="vzApply">套用</button>
          </div>
          <div class="err" id="vzErr" role="status"></div>
          <div class="stepbar"><span class="phase" id="vzPhase"></span><span class="count mono" id="vzCount"></span></div>
          <h3 class="stitle" id="vzTitle"></h3>
          <p class="sdesc" id="vzDesc"></p>
          <div class="formula" id="vzFormula"></div>
          <div class="stage" id="vzStage"></div>
          ${cfg.legend ? `<div class="legend">${cfg.legend}</div>` : ''}
          <input type="range" class="slider" id="vzSlider" min="0" max="0" value="0" aria-label="步驟進度">
          <div class="ctrl">
            <div style="display:flex;gap:8px"><button id="vzReset">↺ 重來</button><button id="vzPlay">▶ 自動播放</button></div>
            <div style="display:flex;gap:8px"><button id="vzPrev">← 上一步</button><button id="vzNext" class="go">下一步 →</button></div>
          </div>
          <div class="note" style="margin-top:8px">也可以用鍵盤 ← → 切換步驟。</div>
        </div>
      </section>
      <aside>
        <div class="code">
          <div class="bar"><span>${esc(cfg.file)}</span><span>${esc(cfg.cx)}</span></div>
          <pre id="vzCode"></pre>
        </div>
      </aside>`;
    const $ = (id) => document.getElementById(id);
    let steps = [], idx = 0, timer = null, value = null;

    function render() {
      const st = steps[idx];
      $('vzPhase').textContent = st.phase;
      $('vzCount').textContent = `步驟 ${idx + 1} / ${steps.length}`;
      $('vzTitle').textContent = st.title;
      $('vzDesc').textContent = st.desc;
      $('vzFormula').textContent = st.formula || '';
      $('vzFormula').style.display = st.formula ? '' : 'none';
      const hot = st.lines[st.lines.length - 1];
      $('vzCode').innerHTML = cfg.code
        .map((t, i) => {
          const n = i + 1;
          const c = n === hot ? 'hot' : st.lines.includes(n) ? 'warm' : '';
          return `<span class="ln ${c}"><span>${n}</span>${esc(t)}</span>`;
        })
        .join('');
      $('vzStage').innerHTML = cfg.render(st, value);
      $('vzSlider').max = steps.length - 1;
      $('vzSlider').value = idx;
      $('vzPrev').disabled = idx === 0;
      $('vzNext').disabled = idx === steps.length - 1;
    }
    const go = (i) => { idx = Math.max(0, Math.min(steps.length - 1, i)); render(); };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; $('vzPlay').textContent = '▶ 自動播放'; } };
    function load(text) {
      const r = cfg.parse(text);
      if (r.error) { $('vzErr').textContent = r.error; return; }
      $('vzErr').textContent = '';
      stop();
      value = r.value;
      $('vzInput').value = text;
      steps = cfg.generate(value);
      document.querySelectorAll('#vzPresets button').forEach((b) => b.classList.toggle('on', b.dataset.v === text));
      go(0);
    }
    $('vzPresets').insertAdjacentHTML('beforeend', cfg.presets.map((p) => `<button class="mono" data-v="${esc(p.value)}">${esc(p.label)}</button>`).join(''));
    $('vzPresets').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) load(b.dataset.v); });
    $('vzApply').addEventListener('click', () => load($('vzInput').value.trim()));
    $('vzInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') load($('vzInput').value.trim()); });
    $('vzNext').addEventListener('click', () => { stop(); go(idx + 1); });
    $('vzPrev').addEventListener('click', () => { stop(); go(idx - 1); });
    $('vzReset').addEventListener('click', () => { stop(); go(0); });
    $('vzSlider').addEventListener('input', (e) => { stop(); go(Number(e.target.value)); });
    $('vzPlay').addEventListener('click', () => {
      if (timer) { stop(); return; }
      if (idx >= steps.length - 1) go(0);
      $('vzPlay').textContent = '⏸ 暫停';
      timer = setInterval(() => (idx < steps.length - 1 ? go(idx + 1) : stop()), 1400);
    });
    document.addEventListener('keydown', (e) => {
      if (document.activeElement === $('vzInput')) return;
      if (e.key === 'ArrowRight') { stop(); go(idx + 1); }
      else if (e.key === 'ArrowLeft') { stop(); go(idx - 1); }
    });
    load(cfg.presets[0].value);
  }

  /* Flashcards: concept card → one card per code blank → full solution.
     data = {title, ds, idea, diagram, code}  code marks blanks as [[cN::answer::hint]] */
  function flashcards(el, num, data) {
    const RE = /\[\[c(\d+)::(.*?)(?:::(.*?))?\]\]/g;
    const blanks = [];
    data.code.replace(RE, (m, n, ans, hint) => { blanks.push({ n: Number(n), ans, hint: hint || '' }); return m; });
    const codeWith = (active, reveal) => {
      let out = '', last = 0, k = 0;
      data.code.replace(RE, (m, n, ans, hint, off) => {
        out += esc(data.code.slice(last, off));
        if (k === active) out += reveal ? `<mark class="fc-ans">${esc(ans)}</mark>` : `<mark class="fc-blank">[ ${esc(hint || '?')} ]</mark>`;
        else out += esc(ans);
        last = off + m.length; k++; return m;
      });
      return `<pre class="fc-code">${out}${esc(data.code.slice(last))}</pre>`;
    };
    const concept = `<div class="fc-concept"><b>Data structure:</b> ${esc(data.ds)}<br><b>Core idea:</b> ${esc(data.idea)}<pre class="fc-diagram">${esc(data.diagram)}</pre></div>`;
    const head = `<div class="fc-q">LeetCode ${esc(num)}. ${esc(data.title)}</div>`;
    const cards = [
      { kind: 'Concept', front: head + '<p><b>Which data structure does this problem use, and why does the approach work?</b></p>', back: concept },
      ...blanks.map((b, i) => ({ kind: `Code ${i + 1}/${blanks.length}`, front: head + concept + '<p><b>Fill in the blank:</b></p>' + codeWith(i, false), back: codeWith(i, true) })),
      { kind: 'Full solution', front: head + '<p><b>Write the complete solution from memory, then flip to check.</b></p>', back: concept + `<pre class="fc-code">${esc(data.code.replace(RE, (m, n, ans) => ans))}</pre>` }
    ];
    let i = 0, flipped = false;
    el.innerHTML = `<div class="fc-top"><span class="phase" id="fcKind"></span><span class="count mono" id="fcCount"></span></div>
      <div class="fc-card" id="fcCard" tabindex="0" aria-live="polite"></div>
      <div class="ctrl"><button id="fcPrev">← Prev</button><button id="fcFlip" class="go">Flip</button><button id="fcNext">Next →</button></div>`;
    const q = (id) => el.querySelector('#' + id);
    const draw = () => {
      const c = cards[i];
      q('fcKind').textContent = c.kind;
      q('fcCount').textContent = `${i + 1} / ${cards.length}`;
      q('fcCard').innerHTML = flipped ? `<div class="fc-side">Answer</div>${c.back}` : `<div class="fc-side">Question</div>${c.front}`;
      q('fcCard').classList.toggle('back', flipped);
      q('fcFlip').textContent = flipped ? 'Show question' : 'Flip';
      q('fcPrev').disabled = i === 0; q('fcNext').disabled = i === cards.length - 1;
    };
    q('fcFlip').addEventListener('click', () => { flipped = !flipped; draw(); });
    q('fcCard').addEventListener('click', () => { flipped = !flipped; draw(); });
    q('fcPrev').addEventListener('click', () => { i--; flipped = false; draw(); });
    q('fcNext').addEventListener('click', () => { i++; flipped = false; draw(); });
    draw();
    return cards.length;
  }

  window.Viz = { mount, esc, cells, flashcards };
})();
