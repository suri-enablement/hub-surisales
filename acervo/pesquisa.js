/* Acervo Suri · abas (Acervo / Pesquisar), navegação por seção e busca na base de conhecimento.
   Endereços:
     index.html                 → aba Acervo
     index.html#sec-loja        → aba Acervo, rolando até a seção
     index.html#pesquisar       → aba Pesquisar
     index.html#pesquisar=pix   → aba Pesquisar já com a busca "pix"            */
(function () {
  var KB = window.ACERVO_KB || [];
  var CATS = window.ACERVO_CATS || {};

  /* ---------------- ABAS ---------------- */
  var tabBtns = document.querySelectorAll('.subbar .segtab');
  var secnav = document.getElementById('secnav');
  var qEl = document.getElementById('q');
  var current = '';

  function showTab(name) {
    current = name;
    tabBtns.forEach(function (b) {
      var on = b.dataset.tab === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('.tabpanel').forEach(function (p) {
      p.classList.toggle('active', p.id === 'tab-' + name);
    });
    secnav.style.visibility = name === 'acervo' ? 'visible' : 'hidden';
  }

  function route() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (h.indexOf('pesquisar') === 0) {
      showTab('pesquisar');
      var q = h.indexOf('=') > -1 ? h.slice(h.indexOf('=') + 1) : '';
      if (q !== qEl.value) { qEl.value = q; }
      render();
      window.scrollTo({ top: 0 });
      return;
    }
    showTab('acervo');
    if (h.indexOf('sec-') === 0) {
      var el = document.getElementById(h);
      if (el) requestAnimationFrame(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    } else {
      window.scrollTo({ top: 0 });
    }
  }

  tabBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.tab === 'pesquisar') { goSearch(qEl.value); return; }
      history.replaceState(null, '', location.pathname + location.search);
      route();
    });
  });

  function goSearch(q) {
    location.hash = 'pesquisar' + (q ? '=' + encodeURIComponent(q) : '');
    setTimeout(function () { qEl.focus(); }, 30);
  }

  document.addEventListener('keydown', function (e) {
    var t = e.target;
    var typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
    if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) { e.preventDefault(); goSearch(qEl.value); }
    if (e.key === 'Escape' && t === qEl) { qEl.value = ''; onInput(); }
  });

  window.addEventListener('hashchange', route);

  /* scroll spy das seções do Acervo */
  var links = secnav.querySelectorAll('a');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle('active', l.dataset.sec === en.target.id); });
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  links.forEach(function (l) { var s = document.getElementById(l.dataset.sec); if (s) io.observe(s); });

  /* ---------------- BUSCA ---------------- */
  var STOP = ' a o e de da do das dos que como para pra com um uma uns umas os as no na nos nas em por se é eh qual quais quanto quantos ao aos ou me te tem ter sobre isso esse essa isto the '.split(' ').reduce(function (m, w) { if (w) m[w] = 1; return m; }, {});

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  function stem(t) { return t.length > 4 && /s$/.test(t) ? t.slice(0, -1) : t; }
  function tokens(q) {
    return norm(q).replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(function (t) { return t.length > 1 && !STOP[t]; }).map(stem);
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  var index = KB.map(function (it, i) {
    return {
      it: it, i: i,
      title: norm(it.title),
      tags: norm((it.tags || []).join(' | ')),
      body: norm(it.body + ' ' + (it.pitch || '') + ' ' + (CATS[it.cat] || ''))
    };
  });

  function reEsc(t) { return t.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&'); }
  function wordStart(hay, t) { return new RegExp('(^|[^a-z0-9])' + reEsc(t)).test(hay); }
  /* termos curtos (ia, pix, rd…) só valem como palavra inteira: "ia" não casa com "criativo" */
  function has(hay, t) {
    if (t.length > 3) return hay.indexOf(t) > -1;
    return new RegExp('(^|[^a-z0-9])' + reEsc(t) + 's?($|[^a-z0-9])').test(hay);
  }

  function scoreOf(rec, toks) {
    var score = 0, hits = 0;
    toks.forEach(function (t) {
      var s = 0;
      if (has(rec.title, t)) s += wordStart(rec.title, t) ? 8 : 5;
      if (has(rec.tags, t)) s += wordStart(rec.tags, t) ? 5 : 3;
      if (has(rec.body, t)) s += wordStart(rec.body, t) ? 2 : 1;
      if (s) hits++;
      score += s;
    });
    return { score: score, hits: hits };
  }

  var ACC = { a: '[aáàâãä]', e: '[eéèêë]', i: '[iíìîï]', o: '[oóòôõö]', u: '[uúùûü]', c: '[cç]', n: '[nñ]' };
  function hlRegex(toks) {
    if (!toks.length) return null;
    var parts = toks.map(function (t) {
      var p = t.split('').map(function (ch) { return ACC[ch] || reEsc(ch); }).join('');
      return t.length > 3 ? p : '(?<![\\p{L}\\p{N}])' + p + 's?(?![\\p{L}\\p{N}])';
    });
    return new RegExp('(' + parts.join('|') + ')', 'giu');
  }
  function hl(text, re) {
    var safe = esc(text);
    return re ? safe.replace(re, '<mark>$1</mark>') : safe;
  }

  var activeCat = 'todas';
  var catEl = document.getElementById('catchips');
  var resEl = document.getElementById('results');
  var metaEl = document.getElementById('resultMeta');
  var clearBtn = document.getElementById('qClear');

  function search(q) {
    var toks = tokens(q);
    if (!toks.length) return { list: index.map(function (r) { return { r: r, score: 0 }; }), toks: toks, partial: false };
    var scored = index.map(function (r) { var s = scoreOf(r, toks); return { r: r, score: s.score, hits: s.hits }; });
    var all = scored.filter(function (x) { return x.hits === toks.length; });
    var partial = false;
    if (!all.length) { all = scored.filter(function (x) { return x.hits > 0; }); partial = all.length > 0; }
    all.sort(function (a, b) { return b.score - a.score || a.r.i - b.r.i; });
    return { list: all, toks: toks, partial: partial };
  }

  function linkHTML(l) {
    var ext = /^https?:/.test(l.href);
    var internal = l.href.charAt(0) === '#';
    var ico = ext ? '↗' : (internal ? '→' : '→');
    return '<a href="' + esc(l.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.label) + ' <span aria-hidden="true">' + ico + '</span></a>';
  }

  function render() {
    var q = qEl.value;
    clearBtn.hidden = !q;
    var res = search(q);
    var counts = {};
    res.list.forEach(function (x) { counts[x.r.it.cat] = (counts[x.r.it.cat] || 0) + 1; });
    if (activeCat !== 'todas' && !counts[activeCat]) activeCat = 'todas';

    catEl.innerHTML = '<button type="button" class="chip' + (activeCat === 'todas' ? ' active' : '') + '" data-cat="todas">Todas<span class="n">' + res.list.length + '</span></button>' +
      Object.keys(CATS).filter(function (c) { return counts[c]; }).map(function (c) {
        return '<button type="button" class="chip' + (activeCat === c ? ' active' : '') + '" data-cat="' + c + '">' + esc(CATS[c]) + '<span class="n">' + counts[c] + '</span></button>';
      }).join('');

    var list = res.list.filter(function (x) { return activeCat === 'todas' || x.r.it.cat === activeCat; });
    var re = hlRegex(res.toks);

    if (!res.toks.length) {
      metaEl.innerHTML = '<b>' + list.length + '</b> assuntos no acervo. Digite acima para pesquisar, ou navegue por categoria.';
    } else if (!list.length) {
      metaEl.innerHTML = '';
    } else {
      metaEl.innerHTML = (res.partial ? '<span class="partial">Nenhum assunto com todos os termos. Mostrando resultados parciais:</span> ' : '') +
        '<b>' + list.length + '</b> resultado' + (list.length > 1 ? 's' : '') + ' para “' + esc(q.trim()) + '”';
    }

    if (!list.length) {
      resEl.innerHTML = '<div class="empty"><h3>Nada encontrado para “' + esc(q.trim()) + '”</h3><p>Tente outro termo (ex.: “fila”, “pagamento”, “campanha”, “Meta”) ou navegue pelo <a href="#sec-topo">Acervo completo</a>. Se o assunto não existe aqui, leve a dúvida para o time de Enablement: é assim que o acervo cresce.</p></div>';
      return;
    }

    resEl.innerHTML = list.map(function (x) {
      var it = x.r.it;
      return '<article class="result">' +
        '<span class="pill pill-accent rcat">' + esc(CATS[it.cat] || it.cat) + '</span>' +
        '<h3>' + hl(it.title, re) + '</h3>' +
        '<p class="rbody">' + hl(it.body, re) + '</p>' +
        (it.pitch ? '<div class="pitchline"><p>“' + hl(it.pitch, re) + '”</p><button class="copy-btn" data-copy="' + esc(it.pitch) + '">Copiar</button></div>' : '') +
        ((it.links && it.links.length) ? '<div class="rlinks">' + it.links.map(linkHTML).join('') + '</div>' : '') +
        '</article>';
    }).join('');
  }

  catEl.addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    activeCat = b.dataset.cat;
    render();
  });

  var t;
  function onInput() {
    render();
    clearTimeout(t);
    t = setTimeout(function () {
      var q = qEl.value.trim();
      history.replaceState(null, '', location.pathname + location.search + '#pesquisar' + (q ? '=' + encodeURIComponent(q) : ''));
    }, 350);
  }
  qEl.addEventListener('input', onInput);
  clearBtn.addEventListener('click', function () { qEl.value = ''; onInput(); qEl.focus(); });
  document.getElementById('suggest').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    qEl.value = b.textContent;
    activeCat = 'todas';
    onInput();
  });

  route();
})();
