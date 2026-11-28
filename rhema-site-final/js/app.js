/* RHEMA Streetwear · site oficial */
(function () {
  'use strict';
  var D = window.RHEMA;
  var P = D.products;
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });
  var C = {}; D.concepts.forEach(function (c) { C[c.slug] = c; });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var cart = store.get('rh_cart', []);
  var wish = store.get('rh_wish', []);
  var params = new URLSearchParams(location.search);

  var I = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>'
  };
  var CROWN = '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M22 60 12 28l22 18V18l16 28 10-38 10 38 16-28v28l22-18-10 32z"/><circle cx="12" cy="25" r="5.2"/><circle cx="34" cy="14.5" r="5.2"/><circle cx="60" cy="5.5" r="5.5"/><circle cx="86" cy="14.5" r="5.2"/><circle cx="108" cy="25" r="5.2"/><rect x="24" y="65" width="72" height="9" rx="1.5"/></svg>';
  var LOGO = '<a class="logo" href="index.html" aria-label="RHEMA Streetwear, início">' + CROWN + '<span><span class="logo-word">RHEMA</span><span class="logo-sub">STREETWEAR</span></span></a>';

  function nav(u) { if (window.__go) window.__go(u); else location.href = u; }
  function waLink(t) { return 'https://wa.me/' + (D.whatsapp || '258862888482') + '?text=' + encodeURIComponent(t); }
  function cartTotal() { var t = 0, ok = true; cart.forEach(function (l) { var p = byId[l.id]; if (!p) return; if (p.price) t += p.price * l.qty; else ok = false; }); return ok ? t : null; }
  function orderText() {
    var t = cartTotal();
    return 'Olá RHEMA! Gostaria de fazer este pedido:\n\n' + cart.map(function (l) { var p = byId[l.id]; return l.qty + '× ' + p.name + ' — ' + p.variant + (l.size && l.size !== 'Único' && l.size !== 'Ajustável' ? ' — tamanho ' + l.size : '') + (p.price ? ' — ' + Number(p.price * l.qty).toLocaleString('pt-PT') + ' MT' : ''); }).join('\n') + (t !== null ? '\n\nTotal: ' + t.toLocaleString('pt-PT') + ' MT' : '') + '\n\nQuando posso levantar ou receber?';
  }
  function fmtPrice(p) { return p.price ? Number(p.price).toLocaleString('pt-PT') + ' MT' : null; }
  function priceHtml(p) { var f = fmtPrice(p); return f ? '<p class="price">' + f + '</p>' : '<p class="price tbd">Consultar preço</p>'; }
  function isWish(id) { return wish.indexOf(id) > -1; }
  function saveCart() { store.set('rh_cart', cart); }
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function inkColor(ink) {
    var k = (ink || '').toLowerCase();
    if (k.indexOf('cores') === 0) return 'conic-gradient(#03796c 0 25%,#c00 0 50%,#f7e000 0 75%,#111 0)';
    if (k.indexOf('vermelho escuro') === 0) return '#9b1c20';
    if (k.indexOf('vermelho') === 0 || k.indexOf('bloco') === 0 || k.indexOf('linha') === 0) return '#d3262c';
    if (k.indexOf('preto') === 0) return '#111';
    if (k.indexOf('branco') === 0) return '#fff';
    if (k.indexOf('amarelo') === 0) return '#f2e100';
    if (k.indexOf('azul') === 0) return '#23365a';
    if (k.indexOf('dourado') === 0) return '#c9a24b';
    if (k.indexOf('off-white') === 0) return '#ece6d6';
    return '#999';
  }

  /* ---------- cartão de produto ---------- */
  function card(p) {
    var alt = (p.kind === 'cap' || p.kind === 'essential' || (p.kind === 'print' && p.images.length === 3)) && p.images[1] ? '<img class="alt" src="' + p.images[1] + '" alt="" loading="lazy">' : '';
    return '<div class="card"><button class="heart" data-wish="' + p.id + '" aria-pressed="' + isWish(p.id) + '" aria-label="Guardar nos favoritos: ' + esc(p.name) + '">' + I.heart + '</button>' +
      '<a href="product.html?id=' + p.id + '"><div class="ph">' + (p.isNew ? '<span class="tag">Novo</span>' : '') +
      '<img src="' + p.images[0] + '" alt="' + esc(p.name + ', ' + p.variant) + '" loading="lazy">' + alt + '</div>' +
      '<div class="info"><p class="brand">RHEMA</p><p class="name">' + esc(p.name) + '</p><p class="var">' + esc(p.variant) + '</p>' + priceHtml(p) + '</div></a></div>';
  }

  /* ---------- estrutura comum ---------- */
  function chrome() {
    var theme = document.documentElement.dataset.theme === 'dark';
    var page = document.body.dataset.page;
    var cat = params.get('cat'), isNew = params.get('new'), c = params.get('c');
    function cur(on) { return on ? ' aria-current="page"' : ''; }
    var top = '<div class="strip"><div class="wrap"><span class="l">Moçambique · Português</span><span class="c"></span><span class="r"></span></div></div>' +
      '<header class="head"><div class="wrap"><div class="head-main">' +
      '<div class="head-l"><button class="icon-btn menu-btn" id="menuBtn" aria-label="Abrir menu" aria-expanded="false">' + I.menu + '</button><button class="icon-btn" id="searchBtn" aria-label="Pesquisar">' + I.search + '</button></div>' +
      LOGO +
      '<div class="head-r"><button class="icon-btn" id="themeBtn" aria-label="Mudar para modo ' + (theme ? 'claro' : 'escuro') + '">' + (theme ? I.sun : I.moon) + '</button>' +
      '<a class="icon-btn" href="shop.html?wish=1" aria-label="Favoritos">' + I.heart + '<span class="badge" id="wishBadge" hidden>0</span></a>' +
      '<button class="icon-btn" id="bagBtn" aria-label="Abrir o saco">' + I.bag + '<span class="badge" id="bagBadge" hidden>0</span></button></div></div></div>' +
      '<nav class="nav" id="nav" aria-label="Principal"><div class="wrap"><ul>' +
      '<li><a href="shop.html?new=1"' + cur(page === 'shop' && isNew) + '>Novidades</a></li>' +
      '<li><a href="shop.html?cat=Camisas"' + cur(page === 'shop' && cat === 'Camisas') + '>Camisas</a></li>' +
      '<li><a href="shop.html?cat=Bon%C3%A9s"' + cur(page === 'shop' && cat === 'Bonés') + '>Bonés</a></li>' +
      '<li><a href="index.html#conceitos">Estampas</a></li>' +
      '<li><a href="shop.html"' + cur(page === 'shop' && !cat && !isNew && !c) + '>Toda a coleção</a></li>' +
      '<li><a href="index.html#marca">A marca</a></li></ul></div></nav></header>' +
      '<div class="search-ov" id="searchOv" role="dialog" aria-label="Pesquisar"><div class="search-box"><div class="search-top"><input id="searchIn" type="search" placeholder="Pesquisar camisas, estampas, versículos" autocomplete="off"><button class="icon-btn" id="searchX" aria-label="Fechar pesquisa">' + I.close + '</button></div><div class="search-res" id="searchRes"></div><p class="search-hint" id="searchHint">Experimenta «Rei dos Reis», «coroa» ou «João».</p></div></div>' +
      '<div class="drawer-bg" id="bg"></div>' +
      '<aside class="drawer" id="drawer" aria-label="Saco" aria-hidden="true"><div class="drawer-h"><h2>O teu saco</h2><button class="icon-btn" id="drawerX" aria-label="Fechar o saco">' + I.close + '</button></div><div class="drawer-b" id="bagBody"></div><div class="drawer-f" id="bagFoot"></div></aside>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
    $('#top').innerHTML = top;
    var foot = '<footer class="foot" id="rodape"><div class="wrap"><div class="foot-grid">' +
      '<div class="foot-brand">' + LOGO + '<p>Streetwear com propósito. Coroa bordada, estampas com versículos e peças pensadas para durar.</p></div>' +
      '<div><h4>Comprar</h4><ul><li><a href="shop.html?new=1">Novidades</a></li><li><a href="shop.html?cat=Camisas">Camisas</a></li><li><a href="shop.html?cat=Bon%C3%A9s">Bonés</a></li><li><a href="shop.html?wish=1">Favoritos</a></li></ul></div>' +
      '<div><h4>Estampas</h4><ul>' + D.concepts.filter(function (x) { return !x.hidden; }).slice(0, 5).map(function (x) { return '<li><a href="shop.html?c=' + x.slug + '">' + esc(x.name) + '</a></li>'; }).join('') + '<li><a href="index.html#conceitos">Ver todos</a></li></ul></div>' +
      '<div><h4>Encomendas</h4><ul><li><a href="' + waLink('Olá RHEMA! Gostaria de fazer uma encomenda.') + '" target="_blank" rel="noopener">WhatsApp: +258 86 288 8482</a></li><li>Peças sob encomenda</li><li>Moçambique</li></ul></div></div>' +
      '<div class="foot-bot"><span>© 2026 RHEMA Streetwear. Propósito · Disciplina · Legado.</span><span class="by"></span></div></div></footer>';
    $('#foot').innerHTML = foot;
  }

  /* ---------- eventos globais ---------- */
  function updateBadges() {
    var n = cart.reduce(function (a, l) { return a + l.qty; }, 0);
    var b = $('#bagBadge'); if (b) { b.textContent = n; b.hidden = !n; }
    var w = $('#wishBadge'); if (w) { w.textContent = wish.length; w.hidden = !wish.length; }
  }
  function renderBag() {
    var body = $('#bagBody'), foot = $('#bagFoot');
    if (!cart.length) {
      body.innerHTML = '<div class="bag-empty"><h3>O saco está vazio</h3><p>Escolhe uma peça e o tamanho para a guardar aqui.</p></div>';
      foot.innerHTML = '<a class="btn block" href="shop.html">Ver a coleção</a>'; return;
    }
    body.innerHTML = cart.map(function (l, i) {
      var p = byId[l.id]; if (!p) return '';
      return '<div class="line"><a href="product.html?id=' + p.id + '"><img src="' + p.images[0] + '" alt=""></a><div><button class="rm" data-rm="' + i + '">Remover</button><b>' + esc(p.name) + '</b><span class="m">' + esc(p.variant) + '<br>Tamanho: ' + esc(l.size) + '</span><div class="qty"><button data-q="-1" data-i="' + i + '" aria-label="Menos uma">–</button><span>' + l.qty + '</span><button data-q="1" data-i="' + i + '" aria-label="Mais uma">+</button></div></div></div>';
    }).join('');
    var tt = cartTotal();
    foot.innerHTML = '<div class="tot"><span>Total</span><span>' + (tt !== null ? tt.toLocaleString('pt-PT') + ' MT' : 'Consultar') + '</span></div><a class="btn block" id="sendBag" href="' + waLink(orderText()) + '" target="_blank" rel="noopener">Finalizar pedido no WhatsApp</a><small>Abre o WhatsApp com todas as peças do saco já escritas, para fechares o pedido.</small>';
  }
  function openBag() { renderBag(); $('#drawer').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#bg').classList.add('open'); }
  function closeAll() {
    $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); $('#bg').classList.remove('open');
    var f = $('#filters'); if (f) f.classList.remove('open');
    $('#searchOv').classList.remove('open'); document.body.style.overflow = '';
  }
  function doSearch(q) {
    q = q.trim().toLowerCase(); var res = $('#searchRes'), hint = $('#searchHint');
    if (!q) { res.innerHTML = ''; hint.hidden = false; return; }
    hint.hidden = true;
    var hits = P.filter(function (p) { return (p.name + ' ' + p.variant + ' ' + p.verse + ' ' + (C[p.concept] ? C[p.concept].name : '') + ' ' + p.cat).toLowerCase().indexOf(q) > -1; });
    res.innerHTML = hits.length ? hits.slice(0, 8).map(function (p) { return '<a href="product.html?id=' + p.id + '"><img src="' + p.images[0] + '" alt=""><span><b>' + esc(p.name) + '</b><span>' + esc(p.variant) + '</span></span></a>'; }).join('') + (hits.length > 8 ? '<p class="search-hint"><a class="link" href="shop.html?q=' + encodeURIComponent(q) + '">Ver todas as ' + hits.length + ' peças</a></p>' : '')
      : '<p class="search-hint">Nada para «' + esc(q) + '». Tenta «camisa», «boné» ou o nome de uma estampa.</p>';
  }
  function bindGlobal() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-wish]');
      if (t) {
        e.preventDefault(); var id = t.dataset.wish, i = wish.indexOf(id);
        if (i > -1) wish.splice(i, 1); else wish.push(id);
        store.set('rh_wish', wish); updateBadges();
        $$('[data-wish="' + id + '"]').forEach(function (b) { b.setAttribute('aria-pressed', isWish(id)); });
        toast(isWish(id) ? 'Guardado nos favoritos' : 'Removido dos favoritos');
        if (document.body.dataset.page === 'shop' && params.get('wish')) renderGrid();
        return;
      }
      if (e.target.closest('#bagBtn')) { openBag(); return; }
      if (e.target.closest('#drawerX') || e.target.id === 'bg') { closeAll(); return; }
      if (e.target.closest('#searchBtn')) { $('#searchOv').classList.add('open'); document.body.style.overflow = 'hidden'; setTimeout(function () { $('#searchIn').focus(); }, 30); return; }
      if (e.target.closest('#searchX')) { closeAll(); return; }
      if (e.target.closest('#themeBtn')) {
        var dark = document.documentElement.dataset.theme !== 'dark';
        document.documentElement.dataset.theme = dark ? 'dark' : 'light'; store.set('rh_theme', dark ? 'dark' : 'light');
        var b = $('#themeBtn'); b.innerHTML = dark ? I.sun : I.moon; b.setAttribute('aria-label', 'Mudar para modo ' + (dark ? 'claro' : 'escuro')); return;
      }
      if (e.target.closest('#menuBtn')) { var n = $('#nav'); var o = n.classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); return; }
      var rm = e.target.closest('[data-rm]');
      if (rm) { cart.splice(+rm.dataset.rm, 1); saveCart(); updateBadges(); renderBag(); return; }
      var q = e.target.closest('[data-q]');
      if (q) { var l = cart[+q.dataset.i]; l.qty += +q.dataset.q; if (l.qty < 1) cart.splice(+q.dataset.i, 1); saveCart(); updateBadges(); renderBag(); return; }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
    bindSearch();
  }
  function bindSearch() {
    $('#searchIn').addEventListener('input', function (e) { doSearch(e.target.value); });
    $('#searchIn').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.value.trim()) nav('shop.html?q=' + encodeURIComponent(e.target.value.trim())); });
  }

  /* ---------- carrossel ---------- */
  function rail(items) {
    return '<div class="rail-wrap"><div class="rail" data-rail>' + items.map(card).join('') + '</div></div>';
  }
  function railBtns() {
    return '<div class="rail-btns"><button class="rail-btn" data-rail-go="-1" aria-label="Anterior">' + I.prev + '</button><button class="rail-btn" data-rail-go="1" aria-label="Seguinte">' + I.next + '</button></div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-rail-go]'); if (!b) return;
    var r = b.closest('section').querySelector('[data-rail]'); r.scrollBy({ left: +b.dataset.railGo * r.clientWidth * 0.85, behavior: 'smooth' });
  });

  /* ---------- home ---------- */
  function home() {
    var order = ['e2', 'c1', 's1', 'e1', '01', '08', '05', '14', 's2'];
    var news = order.map(function (i) { return byId[i]; }).filter(Boolean);
    var concepts = D.concepts.filter(function (c) { return !c.hidden; });
    var ten = ['#f4f3f0', '#b3262d', '#d8ceb8', '#6b7a2a', '#c8793c', '#a9bf8c', '#141414', '#8a4520', '#d9b73a', '#5e1c2c'];
    $('#app').innerHTML =
      '<section class="hero" aria-label="Destaque">' +
      '<div class="hero-p hero-a"><img src="img/ref/cap-hero.jpg" alt="Boné trucker preto com coroa bordada em dourado"><div class="hero-txt"><h1><span><i>Só o símbolo.</i></span><span><i>Todo o significado.</i></span></h1><p>O boné trucker full black, com a coroa bordada em dourado fosco.</p><a class="btn light" href="product.html?id=c1">Ver o boné</a></div></div>' +
      '<div class="hero-p hero-b"><img src="img/ref/tee-green.jpg" alt="Camisa verde oliva com a coroa e o nome RHEMA em dourado"><div class="hero-txt"><h2>A camisa assinatura</h2><p>Coroa e nome em dourado, centrados no peito.</p><a class="btn line-light" href="product.html?id=e1">Ver a camisa</a></div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>Comprar por categoria</h2></div><div class="tiles">' +
      [['Camisas com estampa', 'Onze estampas, oito cores de peça', 'shop.html?cat=Camisas', 'img/m/08.jpg'],
       ['Essenciais com coroa', 'Bordado dourado, sem texto', 'shop.html?c=essenciais', 'img/ref/tee-stack.jpg'],
       ['Bonés', 'Trucker full black', 'shop.html?cat=Bon%C3%A9s', 'img/ref/cap-hero.jpg'],
       ['Acessórios', 'Sacola de juta RHEMA', 'shop.html?cat=Acess%C3%B3rios', 'img/ref/sacola.jpg']].map(function (t) {
        return '<a class="tile" href="' + t[2] + '"><div class="ph"><img src="' + t[3] + '" alt="" loading="lazy"></div><h3>' + t[0] + '</h3><p>' + t[1] + '</p></a>'; }).join('') +
      '</div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="sec-head"><div><h2>Novidades</h2></div>' + railBtns() + '</div>' + rail(news) + '</div></section>' +

      '<section class="band" id="marca"><div class="wrap"><img src="img/ref/logo.jpg" alt="Emblema RHEMA Streetwear: coroa dourada, Propósito, Disciplina, Legado"><div><h2>Propósito, disciplina, legado.<em>Uma coroa por assinatura.</em></h2><p>A RHEMA nasce de uma ideia simples: vestir uma convicção. Peças em preto e dourado, estampas com versículos e um símbolo que se reconhece à distância.</p><a class="btn line-light" href="shop.html">Ver a coleção</a></div></div></section>' +

      '<section class="sec" id="conceitos"><div class="wrap"><div class="sec-head"><div><h2>As estampas</h2><p>Onze estampas, testadas nas cores de camisa onde se leem melhor.</p></div></div><div class="concepts">' +
      concepts.map(function (c) { return '<a class="concept" href="shop.html?c=' + c.slug + '"><div class="ph"><img src="img/m/' + c.cover + '.jpg" alt="" loading="lazy"></div><h3>' + esc(c.name) + '</h3><p>' + esc(c.note) + '</p></a>'; }).join('') +
      '</div></div></section>' +

      '<section class="sec"><div class="wrap split"><div class="split-img"><img src="img/ref/tee-stack.jpg" alt="Camisas RHEMA dobradas em várias cores, com a coroa bordada" loading="lazy"></div><div><h2>Coroa bordada, no peito.</h2><p>A camisa essencial leva só o símbolo, em fio dourado, e a etiqueta RHEMA Streetwear na gola. No ensaio aparece em dez cores.</p><div class="dots" aria-label="Cores do ensaio">' + ten.map(function (h) { return '<span class="dot" style="background:' + h + '"></span>'; }).join('') + '</div><a class="btn" href="product.html?id=e2">Ver a camisa essencial</a></div></div></section>' +

      '<section class="sec"><div class="wrap split rev"><div class="split-img wide"><img src="img/ref/cap-model.jpg" alt="Homem a ajustar o boné trucker preto com a coroa dourada" loading="lazy"></div><div><h2>Trucker full black.</h2><ul class="checks"><li>Design minimalista</li><li>Bordado premium</li><li>Acabamento de alta qualidade</li><li>Estilo que representa</li><li>Propósito que permanece</li></ul><a class="btn ghost" href="product.html?id=c1">Ver o boné</a></div></div></section>';
  }

  /* ---------- loja ---------- */
  var F = { cat: [], c: [], color: [], q: '', wish: false, isNew: false, sort: 'rel' };
  function readParams() {
    F.cat = params.get('cat') ? params.get('cat').split(',') : [];
    F.c = params.get('c') ? params.get('c').split(',') : [];
    F.color = params.get('color') ? params.get('color').split(',') : [];
    F.q = params.get('q') || ''; F.wish = !!params.get('wish'); F.isNew = !!params.get('new'); F.sort = params.get('sort') || 'rel';
  }
  function writeParams() {
    var u = new URLSearchParams();
    if (F.cat.length) u.set('cat', F.cat.join(','));
    if (F.c.length) u.set('c', F.c.join(','));
    if (F.color.length) u.set('color', F.color.join(','));
    if (F.q) u.set('q', F.q); if (F.wish) u.set('wish', '1'); if (F.isNew) u.set('new', '1'); if (F.sort !== 'rel') u.set('sort', F.sort);
    params = u; var s = u.toString(); try { history.replaceState(null, '', 'shop.html' + (s ? '?' + s : '')); } catch (err) {}
  }
  function filtered(skip) {
    return P.filter(function (p) {
      if (skip !== 'cat' && F.cat.length && F.cat.indexOf(p.cat) < 0) return false;
      if (skip !== 'c' && F.c.length && F.c.indexOf(p.concept) < 0) return false;
      if (skip !== 'color' && F.color.length && F.color.indexOf(p.color) < 0) return false;
      if (F.isNew && !p.isNew) return false;
      if (F.wish && !isWish(p.id)) return false;
      if (F.q) { var h = (p.name + ' ' + p.variant + ' ' + p.verse + ' ' + (C[p.concept] ? C[p.concept].name : '') + ' ' + p.cat).toLowerCase(); if (h.indexOf(F.q.toLowerCase()) < 0) return false; }
      return true;
    });
  }
  function renderFilters() {
    var cats = ['Camisas', 'Bonés', 'Acessórios'];
    var colors = []; P.forEach(function (p) { if (colors.indexOf(p.color) < 0) colors.push(p.color); });
    function count(fn, skip) { return filtered(skip).filter(fn).length; }
    var html = '<details class="fgroup" open><summary>Categoria</summary><div class="fopts">' + cats.map(function (c) { return '<label class="fopt"><input type="checkbox" data-f="cat" value="' + c + '"' + (F.cat.indexOf(c) > -1 ? ' checked' : '') + '>' + c + '<em>' + count(function (p) { return p.cat === c; }, 'cat') + '</em></label>'; }).join('') + '</div></details>' +
      '<details class="fgroup" open><summary>Estampa</summary><div class="fopts">' + D.concepts.map(function (c) { return '<label class="fopt"><input type="checkbox" data-f="c" value="' + c.slug + '"' + (F.c.indexOf(c.slug) > -1 ? ' checked' : '') + '>' + esc(c.name) + '<em>' + count(function (p) { return p.concept === c.slug; }, 'c') + '</em></label>'; }).join('') + '</div></details>' +
      '<details class="fgroup" open><summary>Cor da peça</summary><div class="fcolors">' + colors.map(function (c) { return '<button class="sw" data-f="color" data-v="' + c + '" style="background:' + D.swatches[c] + '" aria-pressed="' + (F.color.indexOf(c) > -1) + '" aria-label="' + c + '" title="' + c + '"></button>'; }).join('') + '</div></details>' +
      '<button class="reset" id="reset">Limpar filtros</button>';
    $('#filters').innerHTML = '<div class="drawer-h" style="padding:0 0 14px;border:0" id="fhead"><h2>Filtros</h2><button class="icon-btn" id="fclose" aria-label="Fechar filtros">' + I.close + '</button></div>' + html;
    var hd = $('#fhead'); if (window.innerWidth > 900) hd.style.display = 'none';
  }
  function renderGrid() {
    var list = filtered();
    if (F.sort === 'az') list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name, 'pt'); });
    else if (F.sort === 'new') list = list.slice().sort(function (a, b) { return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0); });
    var title = 'Toda a coleção';
    if (F.wish) title = 'Favoritos';
    else if (F.q) title = 'Resultados para «' + F.q + '»';
    else if (F.isNew) title = 'Novidades';
    else if (F.c.length === 1 && C[F.c[0]]) title = C[F.c[0]].name;
    else if (F.cat.length === 1) title = F.cat[0];
    $('#shopTitle').textContent = title; document.title = title + ' · RHEMA Streetwear';
    $('#shopCount').textContent = list.length + (list.length === 1 ? ' peça' : ' peças');
    $('#grid').innerHTML = list.length ? list.map(card).join('') :
      '<div class="empty"><h3>' + (F.wish ? 'Ainda não guardaste nada' : 'Nenhuma peça com estes filtros') + '</h3><p>' + (F.wish ? 'Toca no coração de uma peça para a guardar aqui.' : 'Tira um filtro ou limpa a seleção para ver mais peças.') + '</p></div>';
  }
  function shop() {
    readParams();
    $('#app').innerHTML = '<div class="wrap"><div class="crumbs"><a href="index.html">Início</a><span>/</span><a href="shop.html">Coleção</a></div>' +
      '<div class="shop-head"><div><h1 id="shopTitle"></h1><p id="shopCount"></p></div><div class="shop-tools"><button class="filter-btn" id="fopen">Filtros</button><label class="sr" for="sort">Ordenar</label><select class="select" id="sort"><option value="rel">Ordenar: Destaques</option><option value="new">Novidades primeiro</option><option value="az">Nome, A a Z</option></select></div></div>' +
      '<div class="shop"><aside class="filters" id="filters" aria-label="Filtros"></aside><div class="grid" id="grid"></div></div></div>';
    $('#sort').value = F.sort;
    function refresh() { writeParams(); renderFilters(); renderGrid(); }
    refresh();
    $('#sort').addEventListener('change', function (e) { F.sort = e.target.value; writeParams(); renderGrid(); });
    $('#filters').addEventListener('change', function (e) {
      var k = e.target.dataset.f; if (!k) return; var arr = F[k], i = arr.indexOf(e.target.value);
      if (e.target.checked && i < 0) arr.push(e.target.value); if (!e.target.checked && i > -1) arr.splice(i, 1);
      F.isNew = F.isNew && false; refresh();
    });
    $('#filters').addEventListener('click', function (e) {
      var s = e.target.closest('.sw'); if (s) { var v = s.dataset.v, i = F.color.indexOf(v); if (i > -1) F.color.splice(i, 1); else F.color.push(v); refresh(); return; }
      if (e.target.closest('#reset')) { F.cat = []; F.c = []; F.color = []; F.q = ''; F.wish = false; F.isNew = false; refresh(); return; }
      if (e.target.closest('#fclose')) closeAll();
    });
    $('#fopen').addEventListener('click', function () { $('#filters').classList.add('open'); $('#bg').classList.add('open'); });
  }

  /* ---------- produto ---------- */
  function related(p) {
    var same = P.filter(function (q) { return q.concept === p.concept && q.id !== p.id; });
    var more = P.filter(function (q) { return q.id !== p.id && same.indexOf(q) < 0 && q.cat === p.cat; });
    return same.concat(more).slice(0, 8);
  }
  function product() {
    var p = byId[params.get('id')];
    if (!p) { nav('shop.html'); return; }
    document.title = p.name + ', ' + p.variant + ' · RHEMA Streetwear';
    var c = C[p.concept];
    var sibs = P.filter(function (q) { return q.concept === p.concept && q.cat === p.cat; });
    var sizes = p.cat === 'Bonés' ? ['Ajustável'] : p.cat === 'Acessórios' ? ['Único'] : ['S', 'M', 'L', 'XL', 'XXL'];
    var desc, details = [];
    if (p.kind === 'cap') {
      desc = 'Boné trucker preto com frente em tecido e rede atrás. Leva só o símbolo, a coroa, bordada em ' + p.ink.toLowerCase() + '. Design minimalista, bordado premium e acabamento de alta qualidade.';
      details = [['Cor do boné', 'Preto, full black'], ['Bordado', p.ink], ['Técnica', 'Bordado 3D (puff) na parte superior da coroa; bordado plano na base'], ['Tamanho do bordado', 'Sugerido: 45 a 50 mm de largura, centrado'], ['Texto', 'Nenhum, apenas o símbolo da coroa'], ['Tamanho', 'Ajustável (fecho traseiro)']];
    } else if (p.kind === 'signature') {
      desc = 'Camisa verde oliva com a coroa e o nome RHEMA em dourado, centrados no peito, e etiqueta de tamanho na gola. Uma peça de assinatura, limpa e sem excessos.';
      details = [['Cor da peça', p.color], ['Aplicação', 'Coroa e nome RHEMA STREETWEAR em dourado'], ['Tamanhos', 'S a XXL']];
    } else if (p.kind === 'bag') {
      desc = 'Sacola de juta natural com bolso frontal em algodão cru e o logótipo RHEMA Streetwear impresso a preto: a coroa, o nome e o lema Propósito · Disciplina · Legado.';
      details = [['Material', 'Juta natural com bolso em algodão cru'], ['Logótipo', 'Impresso a preto, na frente'], ['Lema', 'Propósito · Disciplina · Legado'], ['Tamanho', 'Único']];
    } else if (p.kind === 'tote') {
      desc = 'Sacola com a frase "Eu posso tudo naquele que me fortalece" (Filipenses 4:13) e uma coroa no topo. Disponível em três cores.';
      details = [['Cor da sacola', p.color], ['Texto', p.ink], ['Versículo', 'Filipenses 4:13'], ['Tamanho', 'Único']];
    } else if (p.kind === 'essential') {
      desc = 'Camisa lisa com a coroa bordada em fio dourado no peito e a etiqueta tecida RHEMA Streetwear na gola. No ensaio fotográfico aparece em dez cores.';
      details = [['Cor mostrada', p.color], ['Bordado', 'Coroa em fio dourado, no peito'], ['Etiqueta', 'Tecida, RHEMA Streetwear, na gola'], ['Tamanhos', 'S a XXL']];
    } else {
      desc = (p.verse ? p.name + ' (' + p.verse + '). ' : p.name + '. ') + 'Estampa ' + p.ink.toLowerCase() + ' sobre camisa ' + p.color.toLowerCase() + '.';
      details = [['Cor da peça', p.color], ['Estampa', p.ink]].concat(p.verse ? [['Versículo', p.verse]] : []).concat([['Tamanhos', 'S a XXL']]);
    }
    var thumbs = p.images.map(function (src, i) { return '<button class="thumb' + (/img\/d\//.test(p.images[i] || '') ? ' d' : '') + '" data-i="' + i + '" aria-label="Ver imagem ' + (i + 1) + '" aria-current="' + (i === 0) + '"><img src="' + src + '" alt=""></button>'; }).join('');
    var swatches = sibs.length > 1 ? '<div class="label">Cor da peça e estampa <span>' + esc(p.variant) + '</span></div><div class="pcolors">' + sibs.map(function (q) {
      var inner = '<i style="position:absolute;inset:11px;border-radius:50%;background:' + inkColor(q.ink) + ';border:1px solid rgba(0,0,0,.25)"></i>';
      return '<a href="product.html?id=' + q.id + '" style="background:' + q.hex + '" aria-label="' + esc(q.variant) + '" title="' + esc(q.variant) + '"' + (q.id === p.id ? ' aria-current="true"' : '') + '>' + inner + '</a>'; }).join('') + '</div>' : '';
    $('#app').innerHTML = '<div class="wrap"><div class="crumbs"><a href="index.html">Início</a><span>/</span><a href="shop.html?cat=' + encodeURIComponent(p.cat) + '">' + p.cat + '</a><span>/</span>' + esc(p.name) + '</div>' +
      '<div class="pdp"><div class="gal"><div class="thumbs">' + (p.images.length > 1 ? thumbs : '') + '</div><div class="main-img" id="mainImg"><img id="mainPic" src="' + p.images[0] + '" alt="' + esc(p.name + ', ' + p.variant) + '"></div></div>' +
      '<div class="buy"><p class="brand">RHEMA</p><h1>' + esc(p.name) + '</h1><p class="var">' + esc(p.variant) + '</p>' + priceHtml(p) + '<p class="note">Peça sob encomenda. O pedido é confirmado pelo WhatsApp.</p>' + swatches +
      '<div class="label">Tamanho <span>' + (p.cat === 'Bonés' || p.cat === 'Acessórios' ? 'Tamanho único' : 'S a XXL') + '</span></div><div class="sizes" id="sizes" style="grid-template-columns:repeat(' + sizes.length + ',1fr)">' + sizes.map(function (s) { return '<button class="size" data-s="' + s + '" aria-pressed="' + (sizes.length === 1) + '">' + s + '</button>'; }).join('') + '</div><p class="size-err" id="sizeErr" role="alert"></p>' +
      '<div class="buy-actions"><button class="btn block" id="addBag">Adicionar ao saco</button><button class="heart" data-wish="' + p.id + '" aria-pressed="' + isWish(p.id) + '" aria-label="Guardar nos favoritos">' + I.heart + '</button></div>' +
      '<div class="acc"><details open><summary>Descrição</summary><div class="body">' + esc(desc) + '</div></details><details><summary>Detalhes</summary><div class="body"><dl>' + details.map(function (d) { return '<dt>' + esc(d[0]) + '</dt><dd>' + esc(d[1]) + '</dd>'; }).join('') + '</dl></div></details>' +
      '<details><summary>Produção e envio</summary><div class="body">Peça sob encomenda. Prazo, pagamento e entrega são combinados com a RHEMA pelo WhatsApp, depois de enviares o pedido.</div></details>' +
      (c && p.kind === 'print' ? '<details><summary>Sobre a estampa</summary><div class="body">' + esc(c.name) + '. ' + esc(c.note) + '.</div></details>' : '') + '</div></div></div></div>' +
      '<section class="sec"><div class="wrap"><div class="sec-head"><h2>Mais desta coleção</h2>' + railBtns() + '</div>' + rail(related(p)) + '</div></section>';

    var sel = sizes.length === 1 ? sizes[0] : null;
    $('#sizes').addEventListener('click', function (e) {
      var b = e.target.closest('.size'); if (!b) return; sel = b.dataset.s;
      $$('.size').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $('#sizeErr').textContent = '';
    });
    $('#addBag').addEventListener('click', function () {
      if (!sel) { $('#sizeErr').textContent = 'Escolhe um tamanho para adicionar ao saco.'; return; }
      var l = cart.filter(function (x) { return x.id === p.id && x.size === sel; })[0];
      if (l) l.qty++; else cart.push({ id: p.id, size: sel, qty: 1 });
      saveCart(); updateBadges(); openBag();
    });
    var mi = $('#mainImg'), mp = $('#mainPic');
    function show(i) {
      mp.src = p.images[i]; mi.classList.toggle('detail', /img\/d\//.test(p.images[i] || ''));
      $$('.thumb').forEach(function (t) { t.setAttribute('aria-current', +t.dataset.i === i); });
    }
    $$('.thumb').forEach(function (t) { t.addEventListener('click', function () { show(+t.dataset.i); }); });
  }

  /* ---------- arranque ---------- */
  function route() {
    var pg = document.body.dataset.page;
    if (pg === 'home') home(); else if (pg === 'shop') shop(); else if (pg === 'product') product();
  }
  chrome(); bindGlobal(); updateBadges(); route();
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 60); }
})();
