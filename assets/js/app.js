(function () {
  const CHAPTERS = window.RADOVA_CHAPTERS || [];
  const SLIDES = window.RADOVA_SLIDES || [];
  const PAGE_SIZE = 4;

  if (!CHAPTERS.length) {
    throw new Error('Release chapter data is missing: expected window.RADOVA_CHAPTERS.');
  }

  const isChapter = document.body.dataset.page === 'chapter';
  const root = isChapter ? '../..' : '..';
  const $ = (id) => document.getElementById(id);
  const isoName = (ch, m, arch) => `radova-ch${ch.num}-${ch.id}-${m.tag}-${arch}.iso`;
  const btnCls = (on) => `btn-navy font-mono ${on ? 'active' : 'is-ghost'}`;
  const chapterUrl = (id) => `${isChapter ? './' : 'chapter/'}?c=${encodeURIComponent(id)}`;

  const wireframeSvg = (path) => `
    <svg class="rel-svg" viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="16" y1="110" x2="304" y2="110" stroke="var(--red-600)" stroke-width="0.5" stroke-dasharray="3 5" opacity="0.28"/>
      <line x1="160" y1="12" x2="160" y2="208" stroke="var(--red-600)" stroke-width="0.5" stroke-dasharray="3 5" opacity="0.28"/>
      <path class="draw-stroke" d="${path}" stroke="var(--red-600)" stroke-width="1.6" stroke-linejoin="round" fill="var(--red-600)" fill-opacity="0.06"/>
    </svg>`;

  function copyBtn(btn, text) {
    if (!navigator.clipboard) return;
    const orig = btn.textContent;
    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = 'Tersalin ✓';
      setTimeout(() => { btn.textContent = orig; }, 1400);
    });
  }

  if (!isChapter) {
    let channel = 'all', page = 1, focusedIdx = 1;
    const feat = CHAPTERS.find((chapter) => chapter.id === 'honshu') || CHAPTERS[0];
    $('featSvg').innerHTML = wireframeSvg(feat.svg);
    $('featDesc').textContent = feat.summary;
    $('featSpec').textContent = `x86_64 · Kernel ${feat.monthly[0].kernel} LTS · Update ${feat.monthly[0].tag}`;
    $('featIsoLink').href = `${root}/downloads/${isoName(feat, feat.monthly[0], 'x86_64')}`;

    const filtered = () => CHAPTERS.filter((c) => channel === 'all' || c.channel === channel);

    function renderInspector(idx) {
      focusedIdx = idx;
      const c = CHAPTERS[idx];
      $('inspBadge').textContent = c.badge;
      $('inspCode').textContent = `${c.code} // ${c.island.toUpperCase()}`;
      $('inspSvg').innerHTML = wireframeSvg(c.svg);
      $('inspTitle').textContent = `Chapter ${c.num} — ${c.island}`;
      $('inspDesc').textContent = c.summary;
      $('inspLatest').textContent = `${c.monthly[0].tag} (Kernel ${c.monthly[0].kernel})`;
      $('inspFocus').textContent = c.focus;
      $('inspCulture').textContent = c.essence;
      $('inspLink').href = chapterUrl(c.id);
    }

    function renderList() {
      const list = filtered();
      const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
      if (page > pages) page = pages;
      const start = (page - 1) * PAGE_SIZE;
      const pad = (n) => String(n).padStart(2, '0');

      const wrap = $('spineList');
      wrap.innerHTML = list.slice(start, start + PAGE_SIZE).map((c) => {
        const idx = CHAPTERS.findIndex((x) => x.id === c.id);
        return `
          <a href="${chapterUrl(c.id)}" class="spine-row d-flex items-center justify-between no-underline ${idx === focusedIdx ? 'focused' : ''}" data-idx="${idx}">
            <span class="spine-node" aria-hidden="true"></span>
            <div class="min-w-0 rel-grow">
              <div class="d-flex items-center flex-wrap rel-gap-2">
                <span class="rel-xs font-mono fw-700 text-heading">${c.code}</span>
                <strong class="text-heading">${c.island}</strong>
                <span class="rel-xs font-mono text-muted">${c.badge}</span>
              </div>
              <div class="spine-focus text-muted">${c.focus}</div>
            </div>
            <span class="spine-kanji shrink-0" aria-hidden="true">${c.kanji}</span>
          </a>`;
      }).join('');

      wrap.querySelectorAll('.spine-row').forEach((row) => {
        const idx = Number(row.dataset.idx);
        const onFocus = () => {
          wrap.querySelectorAll('.spine-row').forEach((r) => r.classList.remove('focused'));
          row.classList.add('focused');
          renderInspector(idx);
        };
        row.addEventListener('mouseenter', onFocus);
        row.addEventListener('focus', onFocus);
      });

      $('pagRange').textContent = `CH.${pad(start + 1)}–${pad(Math.min(start + PAGE_SIZE, list.length))} DARI ${pad(list.length)}`;

      let btns = `<button class="${btnCls(false)}" id="pPrev" ${page <= 1 ? 'disabled' : ''}>←</button>`;
      for (let i = 1; i <= pages; i++) btns += `<button class="${btnCls(i === page)}" data-p="${i}">${pad(i)}</button>`;
      btns += `<button class="${btnCls(false)}" id="pNext" ${page >= pages ? 'disabled' : ''}>→</button>`;

      const pWrap = $('pagBtns');
      pWrap.innerHTML = btns;
      $('pPrev').onclick = () => { if (page > 1) { page--; renderList(); } };
      $('pNext').onclick = () => { if (page < pages) { page++; renderList(); } };
      pWrap.querySelectorAll('[data-p]').forEach((b) => { b.onclick = () => { page = Number(b.dataset.p); renderList(); }; });
    }

    $('filterBar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-channel]');
      if (!btn) return;
      channel = btn.dataset.channel;
      page = 1;
      $('filterBar').querySelectorAll('button').forEach((b) => { b.className = btnCls(b === btn); });
      const first = filtered()[0];
      if (first) renderInspector(CHAPTERS.findIndex((c) => c.id === first.id));
      renderList();
    });

    renderInspector(focusedIdx);
    renderList();
    return;
  }

  /* SINGLE CHAPTER PAGE */
  const slug = new URLSearchParams(location.search).get('c') || 'honshu';
  const chIdx = Math.max(0, CHAPTERS.findIndex((c) => c.id === slug));
  const ch = CHAPTERS[chIdx];
  let monthIdx = 0, arch = 'x86_64', slideIdx = 0;

  document.title = `Chapter ${ch.num} — ${ch.island} | Radova Linux`;
  $('specStrip').dataset.sys = `CHAPTER ${ch.num} / ${CHAPTERS.length} // ${ch.island.toUpperCase()}`;
  $('stageKanji').textContent = ch.kanji;
  $('stageCoords').textContent = ch.coords;
  $('stageTag').textContent = `${ch.code} · ${ch.island.toUpperCase()}`;
  $('heroSvg').innerHTML = wireframeSvg(ch.svg);
  $('chBadge').textContent = `CHAPTER ${ch.num} · ${ch.badge.toUpperCase()}`;
  $('chTitle').textContent = `Chapter ${ch.num} — ${ch.island}`;
  $('chSummary').textContent = ch.summary;

  function renderArtifact() {
    const m = ch.monthly[monthIdx];
    const iso = isoName(ch, m, arch);
    $('isoSpec').textContent = `${iso} · ${m.size[arch]} · Kernel ${m.kernel}`;
    $('downloadText').textContent = `Download ISO (${m.tag})`;
    $('downloadBtn').href = `${root}/downloads/${iso}`;
    $('shaHash').textContent = m.sha[arch];
    $('shaCmd').textContent = `sha256sum -c ${iso}.sha256`;
    $('monthPills').innerHTML = ch.monthly.map((item, i) =>
      `<button class="${btnCls(i === monthIdx)}" data-mi="${i}">${item.tag}</button>`
    ).join('');
    renderMonthlyList();
  }

  $('monthPills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mi]');
    if (!btn) return;
    monthIdx = Number(btn.dataset.mi);
    renderArtifact();
  });

  document.querySelectorAll('.js-arch').forEach((btn) => {
    btn.addEventListener('click', () => {
      arch = btn.dataset.arch;
      document.querySelectorAll('.js-arch').forEach((b) => { b.className = `${btnCls(b === btn)} js-arch`; });
      renderArtifact();
    });
  });

  $('copyShaBtn').onclick = (e) => copyBtn(e.currentTarget, $('shaHash').textContent);
  $('copyCmdBtn').onclick = (e) => copyBtn(e.currentTarget, $('shaCmd').textContent);

  function renderWallpaper() {
    const num = String(slideIdx + 1).padStart(2, '0');
    const title = `${ch.island} — ${num} ${SLIDES[slideIdx]}`;
    const img = $('wpMainImg');
    img.src = `${root}/assets/wallpapers/${ch.id}-${num}.webp`;
    img.alt = title;
    $('wpActiveTitle').textContent = title;
    $('wpPackLink').href = `${root}/downloads/radova-ch${ch.num}-${ch.id}-wallpapers-4k.tar.zst`;
    $('wpThumbs').querySelectorAll('.wp-thumb').forEach((btn, i) => {
      btn.classList.toggle('active', i === slideIdx);
      btn.setAttribute('aria-selected', String(i === slideIdx));
    });
  }

  $('wpThumbs').innerHTML = SLIDES.map((mood, i) => {
    const num = String(i + 1).padStart(2, '0');
    return `
      <button class="wp-thumb d-flex flex-col ${i === 0 ? 'active' : ''}" data-si="${i}" role="option" aria-selected="${i === 0}">
        <div class="wp-thumb-img"><img src="${root}/assets/wallpapers/${ch.id}-${num}.webp" alt="${ch.island} ${mood}" loading="lazy" width="320" height="180" /></div>
        <span class="wp-thumb-name fw-700">${num} · ${mood}</span>
      </button>`;
  }).join('');

  $('wpThumbs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-si]');
    if (!btn) return;
    slideIdx = Number(btn.dataset.si);
    renderWallpaper();
  });

  // ponytail: background dinamis per data warna tetap inline agar tidak membuat 48 class CSS
  $('wpSwatches').innerHTML = ch.palette.map((hex) =>
    `<button class="swatch d-inline-flex items-center" data-hex="${hex}"><span class="swatch-dot" style="background:${hex}"></span>${hex}</button>`
  ).join('');
  $('wpSwatches').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hex]');
    if (btn) copyBtn(btn, btn.dataset.hex);
  });

  $('thesisKanji').textContent = ch.kanji;
  $('thesisRomaji').textContent = `${ch.island} (${ch.code})`;
  $('metaRegion').textContent = ch.region;
  $('metaClimate').textContent = ch.climate;
  $('metaEssence').textContent = ch.essence;
  $('thesisHeading').textContent = ch.heading;
  $('thesisPara').textContent = ch.para;
  $('thesisTrans').textContent = ' ' + ch.trans;

  $('bridgeList').innerHTML = ch.bridges.map((b, i) => `
    <div class="bridge-row d-grid">
      <div>
        <div class="rel-xs font-mono fw-700 text-heading">0${i + 1} /</div>
        <h3 class="m-0">${b.trait}</h3>
        <p class="m-0">${b.traitDesc}</p>
      </div>
      <div>
        <h3 class="m-0">→ ${b.patch}</h3>
        <p class="m-0">${b.patchDesc}</p>
        <details class="bridge-cfg">
          <summary>Lihat konfigurasi ▾</summary>
          <div class="rel-code d-flex justify-between items-start rel-gap-2">
            <pre>${b.cfg}</pre>
            <button class="btn-navy is-ghost font-mono js-copy-cfg" data-cfg="${encodeURIComponent(b.cfg)}">Salin</button>
          </div>
        </details>
      </div>
    </div>`).join('');

  $('bridgeList').addEventListener('click', (e) => {
    const btn = e.target.closest('.js-copy-cfg');
    if (btn) copyBtn(btn, decodeURIComponent(btn.dataset.cfg));
  });

  function renderMonthlyList() {
    $('monthlyList').innerHTML = ch.monthly.map((m, i) => {
      const act = i === monthIdx;
      return `
        <div class="monthly-band d-flex flex-col">
          <div class="monthly-top d-grid items-center">
            <div>
              <div class="d-flex items-center rel-gap-2">
                <strong class="font-mono text-heading">${m.tag}</strong>
                ${m.latest ? '<span class="hero-chip d-inline-flex items-center font-mono fw-700">LATEST</span>' : ''}
              </div>
              <div class="rel-xs font-mono text-muted">${m.date} · Kernel ${m.kernel}</div>
            </div>
            <p class="m-0 text-heading">${m.note}</p>
            <div class="d-flex flex-wrap rel-gap-2">
              <button class="${btnCls(act)}" data-sync="${i}">${act ? 'Aktif di Hero ✓' : 'Pakai di Hero'}</button>
              <a href="${root}/downloads/${isoName(ch, m, arch)}" class="btn-navy is-ghost font-mono">ISO ↗</a>
            </div>
          </div>
          <details class="bridge-cfg">
            <summary>Detail perubahan ▾</summary>
            <ul class="monthly-bullets">${m.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
          </details>
        </div>`;
    }).join('');
  }

  $('monthlyList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sync]');
    if (!btn) return;
    monthIdx = Number(btn.dataset.sync);
    renderArtifact();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const prev = CHAPTERS[chIdx - 1], next = CHAPTERS[chIdx + 1];
  if (prev) {
    $('contPrev').href = chapterUrl(prev.id);
    $('contPrevTitle').textContent = `${prev.code} — ${prev.island} (${prev.kanji})`;
    $('contPrevDesc').textContent = prev.contrast;
  } else {
    $('contPrev').removeAttribute('href');
    $('contPrev').classList.add('disabled');
    $('contPrev').setAttribute('aria-disabled', 'true');
    $('contPrevTitle').textContent = 'CH.01 (Paling Utara)';
  }
  if (next) {
    $('contNext').href = chapterUrl(next.id);
    $('contNextTitle').textContent = `${next.code} — ${next.island} (${next.kanji})`;
    $('contNextDesc').textContent = next.contrast;
  } else {
    $('contNext').removeAttribute('href');
    $('contNext').classList.add('disabled');
    $('contNext').setAttribute('aria-disabled', 'true');
    $('contNextTitle').textContent = 'CH.12 (Paling Selatan)';
  }

  $('chapterRail').innerHTML = CHAPTERS.map((c) =>
    `<a href="${chapterUrl(c.id)}" class="${btnCls(c.id === ch.id)}">${c.code}</a>`
  ).join('');

  renderArtifact();
  renderWallpaper();
})();