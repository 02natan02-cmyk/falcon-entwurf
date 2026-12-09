/* PayPal für Gutscheine: Sobald Verena ihr PayPal-Geschäftskonto hat, hier ihren paypal.me-Namen eintragen (z. B. 'UlanaOase'). Leer = Knopf bleibt versteckt. */
const GUTSCHEIN_PAYPAL = '';
/* Ulana Oase – by Verena Paul · Fassung 3 · gemeinsame Logik aller Seiten */
(() => {
  'use strict';
  const U = window.U || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const schmal = () => innerWidth < 760;
  const html = document.documentElement;
  const waLink = (t) => 'https://wa.me/' + (U.wa || '4915754354570') + '?text=' + encodeURIComponent(t);
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Kopf, Menü, Leiste ---------- */
  const kopf = $('.kopf');
  const leiste = $('.leiste');
  const onScroll = () => {
    const y = scrollY;
    if (kopf) kopf.classList.toggle('fest', y > 40);
    if (leiste) leiste.classList.toggle('da', y > innerHeight * 0.55);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const menue = $('.menue');
  $$('[data-menue]').forEach(b => b.addEventListener('click', () => {
    const auf = !menue.hasAttribute('data-offen');
    menue.toggleAttribute('data-offen', auf);
    $$('[data-menue]').forEach(x => x.setAttribute('aria-expanded', auf));
    document.body.style.overflow = auf ? 'hidden' : '';
    if (auf) $('a', menue)?.focus();
  }));
  menue && $$('a', menue).forEach(a => a.addEventListener('click', () => { menue.removeAttribute('data-offen'); document.body.style.overflow = ''; }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menue?.hasAttribute('data-offen')) $('[data-menue]').click(); });

  /* WhatsApp-Links mit vorbereitetem Text */
  $$('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa || 'Aloha Verena, '); a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- Intro (nur Startseite) ---------- */
  const intro = $('.intro');
  if (intro) {
    const v = $('video', intro);
    let fertig = false;
    const ende = () => {
      if (fertig) return; fertig = true;
      intro.classList.add('weg'); document.body.style.overflow = '';
      setTimeout(() => { intro.remove(); window.dispatchEvent(new Event('intro-ende')); }, 950);
    };
    document.body.style.overflow = 'hidden';
    let gesehen = false; try { gesehen = !!localStorage.getItem('ulana-intro'); localStorage.setItem('ulana-intro', '1'); } catch (e) {}
    const start = gesehen ? 9 : 4.6;
    const go = () => { try { v.currentTime = start; } catch (e) {} v.play().catch(ende); };
    if (v.readyState > 0) go(); else v.addEventListener('loadedmetadata', go, { once: true });
    v.addEventListener('ended', ende); v.addEventListener('error', ende);
    $('.weiter', intro).addEventListener('click', ende);
    setTimeout(ende, (14.2 - start) * 1000 + 1500);
    if (still || html.classList.contains('ohne-intro')) ende();
  } else window.dispatchEvent(new Event('intro-ende'));

  /* Startfilm: Pause-Knopf, Fehler abfangen */
  $$('[data-film]').forEach(v => {
    v.addEventListener('error', () => v.remove());
    if (still) { v.removeAttribute('autoplay'); v.pause(); }
    const k = $('[data-film-pause]');
    k?.addEventListener('click', () => {
      if (v.paused) { v.play(); k.setAttribute('aria-pressed', 'false'); k.setAttribute('aria-label', 'Film anhalten'); }
      else { v.pause(); k.setAttribute('aria-pressed', 'true'); k.setAttribute('aria-label', 'Film abspielen'); }
    });
  });
  /* Videos nur abspielen, wenn sichtbar */
  const vids = $$('video[data-sichtbar]');
  if ('IntersectionObserver' in window && vids.length) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting && !still) { if (v.preload !== 'auto') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.25 });
    vids.forEach(v => io.observe(v));
  }

  /* ---------- Goldene Energiefäden ---------- */
  const main = $('main');
  const NS = 'http://www.w3.org/2000/svg';
  const F = { len: 0, ys: [], ls: [], pts: [], knoten: [], aktiv: true };
  let svg, pf, glut, f1, f2, kg;
  const korupfad = (r) => `M0 ${r} C ${-r * 1.1} ${r} ${-r * 1.2} ${-r * .2} ${-r * .3} ${-r * .7} C ${r * .5} ${-r * 1.15} ${r * 1.1} ${-r * .3} ${r * .55} ${r * .2} C ${r * .15} ${r * .55} ${-r * .45} ${r * .2} ${-r * .15} ${-r * .2} C ${r * .05} ${-r * .45} ${r * .35} ${-r * .2} ${r * .2} ${0}`;
  function fadenBauen() {
    if (!main) return;
    const W = main.clientWidth, H = main.scrollHeight;
    if (!svg) {
      svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'faeden'); svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = '<defs><linearGradient id="fadenGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7dc96"/><stop offset=".35" stop-color="#e5b65a"/><stop offset=".6" stop-color="#f6d991"/><stop offset="1" stop-color="#d49b3f"/></linearGradient></defs>';
      glut = document.createElementNS(NS, 'path'); glut.setAttribute('class', 'glut');
      f2 = document.createElementNS(NS, 'path'); f2.setAttribute('class', 'f2');
      f1 = document.createElementNS(NS, 'path'); f1.setAttribute('class', 'f1');
      pf = document.createElementNS(NS, 'path'); pf.setAttribute('class', 'f0');
      kg = document.createElementNS(NS, 'g');
      svg.append(glut, f2, f1, pf, kg); main.prepend(svg);
    }
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const mTop = main.getBoundingClientRect().top + scrollY;
    const innen = Math.min(W * 0.88, 1760, W - 40);
    const gut = Math.max(10, (W - innen) / 2);
    const xl = schmal() ? 10 : Math.max(14, gut * 0.42), xr = W - xl;
    const pkt = [];
    const st = $('[data-faden-start]');
    if (st) { const r = st.getBoundingClientRect(); const h1 = st.tagName === 'H1'; pkt.push({ x: schmal() ? 12 : (h1 ? Math.max(14, r.left - 34) : r.left + r.width / 2), y: r.top + scrollY - mTop + r.height * (h1 ? .3 : .55), k: false }); }
    else pkt.push({ x: W * .5, y: 0, k: false });
    $$('[data-knoten]').forEach(el => {
      const r = el.getBoundingClientRect();
      const y = r.top + scrollY - mTop + Math.min(r.height / 2, 60);
      const s = el.dataset.knoten;
      pkt.push({ x: schmal() ? (pkt.length % 2 ? 9 : 17) : (s === 'r' ? xr : s === 'm' ? W / 2 : xl), y, k: true });
    });
    const fe = $('[data-faden-ende]');
    if (fe) { const r = fe.getBoundingClientRect(); pkt.push({ x: schmal() ? 12 : r.left + r.width / 2, y: r.top + scrollY - mTop + r.height / 2, k: false }); }
    else pkt.push({ x: schmal() ? 12 : W / 2, y: H - 10, k: false });
    pkt.sort((a, b) => a.y - b.y);
    let d = `M${pkt[0].x.toFixed(1)} ${pkt[0].y.toFixed(1)}`;
    for (let i = 1; i < pkt.length; i++) {
      const a = pkt[i - 1], b = pkt[i], dy = b.y - a.y;
      d += ` C${a.x.toFixed(1)} ${(a.y + dy * .55).toFixed(1)} ${b.x.toFixed(1)} ${(b.y - dy * .55).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    pf.setAttribute('d', d); glut.setAttribute('d', d);
    const L = pf.getTotalLength(); F.len = L; F.ys = []; F.ls = []; F.pts = [];
    const schritt = 10;
    for (let l = 0; l <= L; l += schritt) { const p = pf.getPointAtLength(l); F.ys.push(p.y); F.ls.push(l); F.pts.push(p); }
    // Nebenfäden: umeinander geflochten
    const neben = (amp, ph, fr) => {
      let s = '';
      for (let i = 0; i < F.pts.length; i++) {
        const p = F.pts[i], q = F.pts[Math.min(i + 1, F.pts.length - 1)], o = F.pts[Math.max(i - 1, 0)];
        let nx = -(q.y - o.y), ny = q.x - o.x; const n = Math.hypot(nx, ny) || 1; nx /= n; ny /= n;
        const off = amp * Math.sin(F.ls[i] / fr + ph);
        s += (i ? ' L' : 'M') + (p.x + nx * off).toFixed(1) + ' ' + (p.y + ny * off).toFixed(1);
      }
      return s;
    };
    const amp = schmal() ? 4 : 9;
    f1.setAttribute('d', neben(amp, 0, 46)); f2.setAttribute('d', neben(amp * .85, Math.PI, 46));
    [pf, glut, f1, f2].forEach(p => { const l = p.getTotalLength(); p.dataset.l = l; p.style.strokeDasharray = l + ' ' + l; });
    // Knoten (kleine Koru-Spiralen)
    kg.innerHTML = ''; F.knoten = [];
    pkt.filter(p => p.k).forEach(p => {
      const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'knoten');
      g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      g.innerHTML = `<circle r="3"/><path d="${korupfad(schmal() ? 7 : 11)}" fill="none"/>`;
      kg.append(g);
      F.knoten.push({ el: g, y: p.y, x: p.x, an: false });
    });
    zeichnen(true);
  }
  const lBei = (y) => { const ys = F.ys; if (!ys.length) return 0; let lo = 0, hi = ys.length - 1; if (y <= ys[0]) return 0; if (y >= ys[hi]) return F.len; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ys[m] < y) lo = m; else hi = m; } const t = (y - ys[lo]) / ((ys[hi] - ys[lo]) || 1); return F.ls[lo] + t * (F.ls[hi] - F.ls[lo]); };
  let letzteL = 0, kopfPunkt = null;
  function zeichnen(sofort) {
    if (!pf || !F.len) return;
    const mTop = main.getBoundingClientRect().top + scrollY;
    const ziel = still ? F.len : lBei(scrollY + innerHeight * 0.66 - mTop);
    const L = sofort ? ziel : letzteL + (ziel - letzteL) * 0.16;
    letzteL = L;
    const f = L / F.len;
    [pf, glut, f1, f2].forEach(p => { const l = +p.dataset.l; p.style.strokeDashoffset = (l - l * f).toFixed(1); });
    const i = Math.min(F.pts.length - 1, Math.round(L / 10));
    const p = F.pts[i]; kopfPunkt = p ? { x: p.x, y: p.y + mTop - scrollY } : null;
    F.knoten.forEach(k => { const an = k.y <= (p ? p.y + 2 : 0); if (an !== k.an) { k.an = an; k.el.classList.toggle('an', an); if (an && !sofort) platzen(k.x, k.y + mTop - scrollY); } });
    return Math.abs(ziel - L) > 0.5;
  }
  /* Funken */
  const cv = document.createElement('canvas'); cv.className = 'funken'; cv.setAttribute('aria-hidden', 'true');
  const ctx = cv.getContext('2d'); let dpr = 1, funken = [];
  const groesse = () => { dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
  if (!still && main) { document.body.append(cv); groesse(); addEventListener('resize', groesse); }
  const funke = (x, y, s = 1, v = 1) => funken.push({ x, y, vx: (Math.random() - .5) * 1.2 * v, vy: (Math.random() - .3) * 1.2 * v, l: 1, d: 0.012 + Math.random() * 0.02, r: (0.5 + Math.random() * 1.1) * s, h: Math.random() < .08 ? 340 : 44 });
  function platzen(x, y) { for (let i = 0; i < 16; i++) funke(x, y, 1.1, 2.2); }
  let lauf = false, ruhe = 0;
  function schleife() {
    const bewegt = zeichnen(false);
    if (!still && ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
      if (kopfPunkt && kopfPunkt.y > -20 && kopfPunkt.y < innerHeight + 20) { const n = schmal() ? (bewegt ? 1 : 0) : (bewegt ? 2 : (Math.random() < .2 ? 1 : 0)); for (let i = 0; i < n; i++) funke(kopfPunkt.x, kopfPunkt.y, 1, 1); }
      // Glitzern entlang des gezeichneten Fadens
      if (F.pts.length && Math.random() < (schmal() ? .1 : .22)) {
        const mTop = main.getBoundingClientRect().top + scrollY;
        const maxI = Math.round(letzteL / 10);
        const p = F.pts[Math.floor(Math.random() * Math.max(1, maxI))];
        if (p) { const y = p.y + mTop - scrollY; if (y > 0 && y < innerHeight) funken.push({ x: p.x + (Math.random() - .5) * 18, y, vx: 0, vy: -.08, l: 1, d: .015, r: .9 + Math.random() * 1.1, h: 46, st: true }); }
      }
      for (let i = funken.length - 1; i >= 0; i--) {
        const q = funken[i]; q.x += q.vx; q.y += q.vy; q.vy += 0.008; q.l -= q.d;
        if (q.l <= 0) { funken.splice(i, 1); continue; }
        const a = Math.sin(Math.PI * q.l);
        const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r * 3);
        g.addColorStop(0, `hsla(${q.h},95%,82%,${a})`); g.addColorStop(.4, `hsla(${q.h},90%,62%,${a * .45})`); g.addColorStop(1, `hsla(${q.h},90%,60%,0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 3, 0, 6.283); ctx.fill();
        if (q.st || q.r > 1.8) { ctx.strokeStyle = `hsla(48,100%,92%,${a * .8})`; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(q.x - q.r * 3, q.y); ctx.lineTo(q.x + q.r * 3, q.y); ctx.moveTo(q.x, q.y - q.r * 3); ctx.lineTo(q.x, q.y + q.r * 3); ctx.stroke(); }
      }
      if (funken.length > 140) funken.splice(0, funken.length - 140);
    }
    ruhe = bewegt || funken.length ? 0 : ruhe + 1;
    if (document.hidden || (ruhe > 90 && still)) { lauf = false; return; }
    requestAnimationFrame(schleife);
  }
  const anwerfen = () => { if (!lauf) { lauf = true; requestAnimationFrame(schleife); } };
  let baueT;
  const neuBauen = () => { clearTimeout(baueT); baueT = setTimeout(() => { fadenBauen(); anwerfen(); if (hasGsap) ScrollTrigger.refresh(); }, 180); };
  if (main) {
    addEventListener('load', neuBauen); addEventListener('resize', neuBauen);
    document.fonts && document.fonts.ready.then(neuBauen);
    addEventListener('scroll', anwerfen, { passive: true });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) anwerfen(); });
    if ('ResizeObserver' in window) { let h0 = 0; new ResizeObserver(() => { const h = main.scrollHeight; if (Math.abs(h - h0) > 40) { h0 = h; neuBauen(); } }).observe(main); }
    fadenBauen(); anwerfen();
  }

  /* ---------- Bewegung (GSAP) ---------- */
  if (hasGsap && !still) {
    const losgehen = () => {
      $$('.kopfzeile h2, [data-r="titel"]').forEach(h => {
        gsap.fromTo(h, { y: 34, opacity: 0, filter: 'blur(8px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
      });
      $$('[data-r="vorhang"]').forEach(el => {
        gsap.fromTo(el, { clipPath: 'inset(18% 10% 18% 10% round 28px)', scale: 1.04 }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', scale: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });
      $$('.symbol svg path, .welle svg path, .feste-liste svg path').forEach(p => {
        const l = p.getTotalLength ? p.getTotalLength() : 0; if (!l) return;
        gsap.fromTo(p, { strokeDasharray: l, strokeDashoffset: l }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.out', scrollTrigger: { trigger: p.closest('div,article') || p, start: 'top 88%', once: true } });
      });
      $$('.gaben').forEach(g => gsap.from($$('.gabe', g), { y: 50, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .1, clearProps: 'transform,opacity', scrollTrigger: { trigger: g, start: 'top 82%', once: true }, onComplete: () => $$('.gabe', g).forEach(x => x.classList.add('da')) }));
      $$('[data-r="schweben"]').forEach(el => {
        gsap.to(el, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 } });
      });
      let vorJahr = null;
      $$('.station').forEach(st => {
        const j = $('.jahr', st), bis = parseInt(j.textContent, 10), von = vorJahr ?? bis - 1; vorJahr = bis;
        const tl = gsap.timeline({ scrollTrigger: { trigger: st, start: 'top 78%', once: true } });
        const z = { v: von }; j.textContent = von;
        tl.to(z, { v: bis, duration: 1.2, ease: 'power2.out', onUpdate: () => { j.textContent = Math.round(z.v); } })
          .from($('.ort', st), { y: 14, opacity: 0, duration: .8, ease: 'expo.out' }, '-=.9')
          .from($$('.bilder img', st), { y: 90, opacity: 0, rotate: (i) => [-14, 12, -9][i] || 0, duration: 1.3, ease: 'expo.out', stagger: .12, clearProps: 'transform,opacity' }, '-=1.1');
      });
      const b = $('.buehne');
      if (b) {
        const tl = gsap.timeline({ delay: .15 });
        const h1 = $('.buehne h1');
        if (h1 && !h1.dataset.w) { h1.dataset.w = 1; h1.innerHTML = h1.innerHTML.replace(/(<em>)?([^<\s]+)(<\/em>)?/g, (m, a, w, e) => (a || '') + '<span class="wort-auf" style="display:inline-block">' + w + '</span>' + (e || '')); }
        tl.from('.buehne-marke img', { scale: .82, opacity: 0, duration: 1.8, ease: 'expo.out' })
          .from('.buehne-marke b, .buehne-marke i', { y: 16, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .12 }, '-=1.3')
          .from('.buehne h1 .wort-auf', { y: 60, opacity: 0, rotate: 4, filter: 'blur(12px)', duration: 1.4, ease: 'expo.out', stagger: .12 }, '-=1.2')
          .from('.buehne .lead, .buehne .leitsatz, .buehne .wege, .buehne .aktuell', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1 }, '-=.9');
        gsap.to('.buehne-film', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: b, start: 'top top', end: 'bottom top', scrub: true } });
      }
    };
    if (intro) addEventListener('intro-ende', losgehen, { once: true }); else losgehen();
  }

  /* ---------- Wegweiser ---------- */
  const ww = $('[data-wegweiser]');
  if (ww && U.gefuehle) {
    const box = $('.antwort', ww);
    const zeig = (i) => {
      const g = U.gefuehle[i]; const b = U.beh[g.b[0]]; const b2 = g.b[1] ? U.beh[g.b[1]] : null;
      $$('.gefuehl', ww).forEach((x, j) => x.setAttribute('aria-pressed', i === j));
      box.classList.add('wechsel');
      setTimeout(() => {
        $('img', box).src = b.img; $('img', box).alt = b.n;
        $('.fuer', box).textContent = g.l + ' – dann passt vielleicht:';
        $('h3', box).textContent = b.n;
        $('[data-txt]', box).textContent = g.t;
        $('[data-mehr]', box).href = b.url; $('[data-mehr]', box).textContent = 'Mehr über ' + b.n;
        const a = $('[data-anfr]', box); a.href = waLink(`Aloha Verena, ich interessiere mich für ${b.n}. `); a.target = '_blank'; a.rel = 'noopener';
        const zw = $('[data-zweit]', box);
        if (b2) { zw.hidden = false; zw.href = b2.url; zw.textContent = 'Oder: ' + b2.n; } else zw.hidden = true;
        box.classList.remove('wechsel');
        if (schmal() && userKlick) box.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
      }, 160);
    };
    let userKlick = false;
    $$('.gefuehl', ww).forEach((x, i) => x.addEventListener('click', () => { userKlick = true; zeig(i); }));
  }

  /* ---------- Lomi: drei Seiten, drei Zeiten ---------- */
  $$('[data-seiten]').forEach(s => {
    const t = $('.seiten-text', s);
    $$('button', s).forEach(b => b.addEventListener('click', () => {
      $$('button', s).forEach(x => x.setAttribute('aria-pressed', x === b)); t.textContent = b.dataset.txt;
    }));
  });

  /* ---------- Webrahmen: Liebe weben ---------- */
  const wr = $('[data-webrahmen]');
  if (wr && U.faeden) {
    const sv = $('svg', wr), gw = $('.gewebe', sv), li = $$('.faden-liste li'), zaehl = $('.weben-zaehler');
    const C = 280, R = 230; let n = 0;
    const pkt = i => { const a = -Math.PI / 2 + i * Math.PI / 4; return [C + R * Math.cos(a), C + R * Math.sin(a)]; };
    const weben = () => {
      if (n >= 8) return;
      const [x1, y1] = pkt(n), [x2, y2] = pkt((n + 3) % 8);
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('class', 'gewebt'); p.setAttribute('stroke', n % 2 ? '#f6d991' : '#e5b65a');
      p.setAttribute('d', `M${x1} ${y1} Q ${C} ${C} ${x2} ${y2}`);
      gw.append(p);
      const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l;
      p.getBoundingClientRect(); p.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(.16,1,.3,1)'; p.style.strokeDashoffset = 0;
      li[n]?.classList.add('an'); n++;
      zaehl.textContent = n + ' von 8 Fäden gewebt';
      if (n === 8) { wr.classList.add('fertig'); document.body.classList.add('gewebt'); for (let k = 0; k < 40; k++) { const r = sv.getBoundingClientRect(); funke(r.left + r.width / 2, r.top + r.height / 2, 1.2, 4); } anwerfen(); zaehl.textContent = 'Alle acht Fäden sind gewebt. Ab hier tragen sie dich durch die Seite.'; $('[data-weben]').disabled = true; $('[data-alle]').disabled = true; }
    };
    $('[data-weben]')?.addEventListener('click', weben);
    $('[data-alle]')?.addEventListener('click', () => { const t = setInterval(() => { weben(); if (n >= 8) clearInterval(t); }, 260); });
    sv.addEventListener('click', weben);
    if ('IntersectionObserver' in window && !still) {
      const io2 = new IntersectionObserver(es => { if (es[0].isIntersecting && n === 0) { io2.disconnect(); setTimeout(() => { if (n === 0) { const t = setInterval(() => { weben(); if (n >= 8) clearInterval(t); }, 520); } }, 1400); } }, { threshold: .55 });
      io2.observe(wr);
    }
  }

  /* ---------- Jahresrad, Mond, nächstes Fest ---------- */
  const FESTE = [
    { n: 'Wintersonnenwende', a: 'Yule', m: 12, t: 21, x: 'Die längste Nacht des Jahres. Ab jetzt kehrt das Licht zurück, und mit ihm beginnen die Rauhnächte.' },
    { n: 'Imbolc', a: 'Lichtmess', m: 2, t: 1, x: 'Das erste Erwachen: Die Tage werden länger, die Samen ruhen noch in der Erde und sammeln Kraft.' },
    { n: 'Ostara', a: 'Frühlings-Tagundnachtgleiche', m: 3, t: 20, x: 'Tag und Nacht sind im Gleichgewicht. Neues will wachsen, und der Frühling öffnet die Türen.' },
    { n: 'Beltane', a: 'Walpurgis', m: 5, t: 1, x: 'Das Fest der Lebensfreude: das Feuer der Lebendigkeit, Blüte und Fülle.' },
    { n: 'Sommersonnenwende', a: 'Litha', m: 6, t: 21, x: 'Der längste Tag. Das Licht steht auf seinem Höhepunkt, eine Zeit voller Kraft.' },
    { n: 'Lughnasadh', a: 'Schnitterfest', m: 8, t: 1, x: 'Das erste Erntefest: Dankbarkeit für das, was gewachsen ist.' },
    { n: 'Mabon', a: 'Herbst-Tagundnachtgleiche', m: 9, t: 22, x: 'Wieder im Gleichgewicht: ernten, danken und loslassen, was nicht mehr dient.' },
    { n: 'Samhain', a: 'Ahnenfest', m: 10, t: 31, x: 'Das Tor in die dunkle Zeit: nach innen gehen und die Ahnen ehren.' },
  ];
  const heute = new Date(); heute.setHours(0, 0, 0, 0);
  const festDatum = (f, j) => new Date(j, f.m - 1, f.t);
  const naechstes = () => {
    let best = null;
    FESTE.forEach((f, i) => { [heute.getFullYear(), heute.getFullYear() + 1].forEach(j => { const d = festDatum(f, j); if (d >= heute && (!best || d < best.d)) best = { i, d }; }); });
    return best;
  };
  const datumText = d => d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  const tageBis = d => Math.round((d - heute) / 864e5);
  window.ULANA_FESTE = FESTE;
  const SYM = {
    0: '<path d="M0-16V16M-14-8 14 8M-14 8 14-8"/><path d="M-4-12 0-16 4-12M-4 12 0 16 4 12"/>',
    1: '<path d="M0-16C6-8 6-2 0 2-6-2-6-8 0-16Z"/><path d="M-6 6H6V16H-6Z"/>',
    2: '<path d="M0 16V-2"/><path d="M0 2C-10 2-12-8-12-12-4-12 0-6 0 2ZM0-2C8-2 11-10 11-14 3-14 0-8 0-2Z"/>',
    3: '<path d="M0-16C8-6 10 0 6 8 4 12 0 14 0 14S-4 12-6 8C-10 0-8-6 0-16Z"/><path d="M0 14C-3 8-1 2 0-2 1 2 3 8 0 14"/>',
    4: '<circle r="7"/><path d="M0-16V-11M0 11V16M-16 0H-11M11 0H16M-11-11-8-8M8 8 11 11M-11 11-8 8M8-8 11-11"/>',
    5: '<path d="M0 16V-14"/><path d="M0-10C-5-12-6-8-6-6-2-6 0-8 0-10ZM0-10C5-12 6-8 6-6 2-6 0-8 0-10ZM0-2C-6-4-7 0-7 2-2 2 0 0 0-2ZM0-2C6-4 7 0 7 2 2 2 0 0 0-2ZM0 6C-6 4-7 8-7 10-2 10 0 8 0 6ZM0 6C6 4 7 8 7 10 2 10 0 8 0 6Z"/>',
    6: '<path d="M-12 12C-12-6 0-14 12-14 12 4 2 12-12 12Z"/><path d="M-12 12 6-6M-4 4V-2M2-2H-4"/>',
    7: '<path d="M6-14A14 14 0 1 0 6 14 11 11 0 1 1 6-14Z"/><path d="M12-6l1.5 3 3 .5-2.2 2 .5 3-2.8-1.5L9.2 2.5l.5-3-2.2-2 3-.5Z"/>',
  };
  window.ULANA_SYM = SYM;
  const rad = $('[data-jahresrad]');
  if (rad) {
    const sv = $('svg', rad), CX = 626, CY = 500, R1 = 398, R2 = 156;
    sv.setAttribute('viewBox', '0 0 1254 1254');
    let h = `<defs><filter id="glanz" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
    const p = (r, a) => `${(CX + r * Math.cos(a)).toFixed(1)} ${(CY + r * Math.sin(a)).toFixed(1)}`;
    FESTE.forEach((f, i) => {
      const a0 = -Math.PI / 2 + i * Math.PI / 4, a1 = a0 + Math.PI / 4, am = a0 + Math.PI / 8;
      const sx = CX + 268 * Math.cos(am), sy = CY + 268 * Math.sin(am), tx = CX + 352 * Math.cos(am), ty = CY + 352 * Math.sin(am);
      h += `<g class="fest" data-fest="${i}" tabindex="0" role="button">
        <path class="feld" d="M${p(R2, a0)} L${p(R1, a0)} A${R1} ${R1} 0 0 1 ${p(R1, a1)} L${p(R2, a1)} A${R2} ${R2} 0 0 0 ${p(R2, a0)}Z"/>
        <g class="sym" filter="url(#glanz)" transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(2.6)">${SYM[i]}</g>
        <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${f.n.replace('sonnenwende', '-<tspan x="' + tx.toFixed(1) + '" dy="1.15em">sonnenwende</tspan>')}</text></g>`;
    });
    h += `<g class="nadel" style="transform-origin:${CX}px ${CY}px"><circle cx="${CX}" cy="${CY - R1 - 26}" r="10" fill="#fff6d8" filter="url(#glanz)"/></g>`;
    sv.innerHTML = h;
    const nx = naechstes();
    const karte = $('[data-festkarte]');
    const zeigeFest = (i, auto) => {
      const f = FESTE[i];
      $$('.fest', sv).forEach(g => g.classList.toggle('gewaehlt', +g.dataset.fest === i));
      $('.nadel', sv).style.transform = `rotate(${i * 45 + 22.5}deg)`;
      if (!karte) return;
      let d = festDatum(f, heute.getFullYear()); if (d < heute) d = festDatum(f, heute.getFullYear() + 1);
      $('[data-fname]', karte).textContent = f.n;
      $('[data-fdatum]', karte).textContent = (auto ? 'Nächstes Fest · ' : '') + (f.m === 3 || f.m === 9 ? 'um den ' : '') + datumText(d) + (tageBis(d) === 0 ? ' · heute' : ` · in ${tageBis(d)} Tagen`);
      $('[data-ftext]', karte).textContent = f.x;
      const a = $('[data-fanfr]', karte); if (a) { a.href = waLink(`Aloha Verena, ich möchte gern beim Fest ${f.n} dabei sein. `); a.target = '_blank'; a.rel = 'noopener'; }
    };
    $$('.fest', sv).forEach(g => { g.addEventListener('click', () => zeigeFest(+g.dataset.fest)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zeigeFest(+g.dataset.fest); } }); });
    if (nx) { $(`.fest[data-fest="${nx.i}"]`, sv).classList.add('jetzt'); zeigeFest(nx.i, true); }
    if (hasGsap && !still) gsap.fromTo(sv, { rotate: -30, opacity: 0, scale: .9 }, { rotate: 0, opacity: 1, scale: 1, duration: 2.2, ease: 'expo.out', scrollTrigger: { trigger: rad, start: 'top 80%', once: true } });
  }
  // nächstes Fest als Text (Bühne, Teaser)
  $$('[data-naechstes]').forEach(el => { const nx = naechstes(); if (nx) el.textContent = `${FESTE[nx.i].n} · ${datumText(nx.d)}`; });
  // Festliste (Frauenkreis)
  const fl = $('[data-festliste]');
  if (fl) {
    const nx = naechstes();
    fl.innerHTML = FESTE.map((f, i) => `<article class="${nx && nx.i === i ? 'naechstes' : ''}"><svg viewBox="-20 -20 40 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${SYM[i]}</g></svg><b>${f.n}</b><small>${f.a} · ${(f.m === 3 || f.m === 9 ? 'um den ' : '')}${f.t}. ${['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'][f.m - 1]}${nx && nx.i === i ? ' · das nächste Fest' : ''}</small><p>${f.x}</p></article>`).join('');
  }
  // Mondphase
  const mondPhase = (d = new Date()) => { const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14); const age = (((d - ref) / 864e5) % syn + syn) % syn; return { age, f: age / syn }; };
  const mondName = f => f < .03 || f > .97 ? 'Neumond' : f < .22 ? 'zunehmende Sichel' : f < .28 ? 'erstes Viertel' : f < .47 ? 'zunehmender Mond' : f < .53 ? 'Vollmond' : f < .72 ? 'abnehmender Mond' : f < .78 ? 'letztes Viertel' : 'abnehmende Sichel';
  $$('[data-mond]').forEach(box => {
    const c = $('canvas', box), m = mondPhase(), g = c.getContext('2d'), s = 116; c.width = s; c.height = s;
    const r = s / 2 - 4, cx = s / 2, cy = s / 2;
    g.fillStyle = '#1d3b42'; g.beginPath(); g.arc(cx, cy, r, 0, 6.283); g.fill();
    g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 6.283); g.clip();
    const k = Math.cos(m.f * 2 * Math.PI); // 1 neu, -1 voll
    g.fillStyle = '#f7e7b8';
    g.beginPath();
    if (m.f <= .5) { g.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2); g.ellipse(cx, cy, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, k > 0); }
    else { g.arc(cx, cy, r, Math.PI / 2, -Math.PI / 2); g.ellipse(cx, cy, Math.abs(k) * r, r, 0, -Math.PI / 2, Math.PI / 2, k > 0); }
    g.fill(); g.restore();
    g.strokeStyle = '#f7dc9688'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r, 0, 6.283); g.stroke();
    const tVoll = Math.round((14.765 - m.age + 29.53) % 29.53), tNeu = Math.round((29.53 - m.age) % 29.53);
    const n = $('[data-mondname]', box); if (n) n.textContent = 'Heute: ' + mondName(m.f);
    const t = $('[data-mondtext]', box); if (t) t.textContent = tVoll === 0 ? 'Heute ist Vollmond.' : `Nächster Vollmond in ${tVoll} Tagen, nächster Neumond in ${tNeu || 29} Tagen.`;
  });

  /* ---------- Stimmen ---------- */
  const st = $('[data-stimmen]');
  if (st && U.stimmen) {
    const gross = $('.stimme-gross', st), wahl = $('.stimmen-wahl', st);
    wahl.innerHTML = U.stimmen.map((s, i) => `<button type="button" aria-pressed="${i === 0}"><span class="ini" aria-hidden="true">${s.n[0]}</span><span><b>${s.n}</b><small>${s.z}</small></span></button>`).join('');
    const zeig = i => { const s = U.stimmen[i]; $('blockquote', gross).textContent = '„' + s.t + '“'; $('figcaption', gross).innerHTML = `${s.n}<small>${s.z}</small>`; $$('button', wahl).forEach((b, j) => b.setAttribute('aria-pressed', i === j)); };
    let akt = 0, uhr;
    const takt = $('.stimme-takt', st);
    const weiter = () => { akt = (akt + 1) % U.stimmen.length; wechsel(akt); };
    const wechsel = i => { gross.classList.add('weg'); setTimeout(() => { zeig(i); gross.classList.remove('weg'); }, 350); starte(); };
    const starte = () => { clearTimeout(uhr); if (still) return; takt.classList.remove('laeuft'); void takt.offsetWidth; takt.classList.add('laeuft'); uhr = setTimeout(weiter, 11000); };
    $$('button', wahl).forEach((b, i) => b.addEventListener('click', () => { akt = i; wechsel(i); }));
    gross.addEventListener('pointerenter', () => { clearTimeout(uhr); takt.style.animationPlayState = 'paused'; });
    gross.addEventListener('pointerleave', () => { takt.style.animationPlayState = ''; uhr = setTimeout(weiter, 5000); });
    zeig(0);
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { if (es[0].isIntersecting) starte(); else clearTimeout(uhr); }, { threshold: .4 }).observe(gross);
  }

  /* ---------- Gutscheinkarte: Glanz folgt der Hand ---------- */
  $$('.gk').forEach(k => {
    if (still) return;
    k.addEventListener('pointermove', e => { const r = k.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; k.style.transform = `perspective(900px) rotateY(${(x - .5) * 12}deg) rotateX(${(.5 - y) * 10}deg)`; k.style.setProperty('--glanz', (x * 100) + '%'); });
    k.addEventListener('pointerleave', () => { k.style.transform = ''; });
  });

  /* ---------- Gutschein-Studio ---------- */
  const gs = $('[data-studio]');
  if (gs && U.motive) {
    const karte = $('.gk', gs.closest('section') || document);
    const mot = $('.motive', gs), anl = $('[data-anlaesse]', gs);
    mot.innerHTML = U.motive.map((m, i) => `<label><input type="radio" name="motiv" value="${m.k}" ${i === 0 ? 'checked' : ''}><span><i><img src="${m.img}" alt="" loading="lazy"></i>${m.n}</span></label>`).join('');
    anl.innerHTML = U.anlaesse.map((a, i) => `<label><input type="radio" name="anlass" value="${a.k}" ${i === 0 ? 'checked' : ''}><span>${a.n}</span></label>`).join('');
    const betrag = $('[name=betrag]', gs);
    const upd = () => {
      const m = U.motive.find(x => x.k === $('[name=motiv]:checked', gs).value);
      const a = U.anlaesse.find(x => x.k === $('[name=anlass]:checked', gs).value);
      const b = Math.max(10, Math.min(500, +betrag.value || 50));
      $('.gk-motiv img', karte).src = m.img;
      $('.gk-titel', karte).textContent = a.h;
      $('.gk-betrag', karte).textContent = b + ' €';
      const fuer = $('[name=fuer]', gs).value.trim(), von = $('[name=von]', gs).value.trim(), w = $('[name=worte]', gs).value.trim();
      $('[data-gk-fuer]', karte).textContent = fuer ? 'für ' + fuer : 'für dich';
      $('[data-gk-von]', karte).textContent = von ? 'von ' + von : '';
      $('[data-zeichen]', gs).textContent = w.length + '/120';
      const vs = $('[name=versand]:checked', gs).value;
      const qu = $('[name=quelle]:checked', gs)?.value;
      const txt = `Aloha Verena, ich möchte einen Gutschein anfragen:\nAnlass: ${a.n}\nBetrag: ${b} €\nMotiv: ${m.n}\nFür: ${fuer || '–'}\nVon: ${von || '–'}\nWorte: ${w || '–'}\nVersand: ${vs}${qu ? '\nAufmerksam geworden über: ' + qu : ''}`;
      const wa = $('[data-gs-wa]', gs); wa.href = waLink(txt); wa.target = '_blank'; wa.rel = 'noopener';
      $('[name=_gutschein]', gs).value = txt;
      const pp = $('[data-gs-paypal]', gs);
      if (pp && GUTSCHEIN_PAYPAL) { pp.hidden = false; pp.href = `https://www.paypal.me/${GUTSCHEIN_PAYPAL}/${b}EUR`; pp.target = '_blank'; pp.rel = 'noopener'; }
    };
    gs.addEventListener('input', upd); gs.addEventListener('change', upd);
    $$('[data-schritt]', gs).forEach(b => b.addEventListener('click', () => { betrag.value = Math.max(10, Math.min(500, (+betrag.value || 50) + +b.dataset.schritt)); upd(); }));
    upd();
  }

  /* ---------- Anfrage-Formular ---------- */
  const af = $('[data-anfrage]');
  if (af) {
    const q = new URLSearchParams(location.search).get('b');
    if (q) { const r = $(`[name=beh][value="${q}"]`, af); if (r) r.checked = true; }
    $$('[data-vorwahl]').forEach(b => b.addEventListener('click', () => { const r = $(`[name=beh][value="${b.dataset.vorwahl}"]`, af); if (r) r.checked = true; upd(); }));
    const upd = () => {
      const beh = $$('[name=beh]:checked', af).map(x => x.value).join(', ') || 'noch unsicher';
      const ort = $('[name=ort]:checked', af)?.value || '';
      const zeit = $$('[name=zeit]:checked', af).map(x => x.value).join(', ');
      const name = $('[name=name]', af).value.trim();
      const msg = $('[name=nachricht]', af).value.trim();
      const t = `Aloha Verena,${name ? ' ich bin ' + name + '.' : ''}\nIch interessiere mich für: ${beh}${ort ? '\nOrt: ' + ort : ''}${zeit ? '\nAm liebsten: ' + zeit : ''}${msg ? '\n' + msg : ''}${$('[name=quelle]:checked', af) ? '\nAufmerksam geworden über: ' + $('[name=quelle]:checked', af).value : ''}`;
      const wa = $('[data-af-wa]', af); wa.href = waLink(t); wa.target = '_blank'; wa.rel = 'noopener';
    };
    af.addEventListener('input', upd); af.addEventListener('change', upd); upd();
    af.addEventListener('submit', async e => {
      e.preventDefault();
      if (!$('[name=zustimmung]', af).checked) { $('[name=zustimmung]', af).focus(); $('[data-fehler]', af).hidden = false; return; }
      $('[data-fehler]', af).hidden = true;
      const knopf = $('[type=submit]', af); knopf.disabled = true; knopf.textContent = 'Wird gesendet …';
      try {
        const fd = new FormData(af);
        const r = await fetch(af.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error();
        af.classList.add('gesendet'); knopf.textContent = 'Gesendet';
      } catch (err) { knopf.disabled = false; knopf.textContent = 'Anfrage senden'; $('[data-fehler]', af).hidden = false; $('[data-fehler]', af).textContent = 'Das hat gerade nicht geklappt. Schreib mir bitte per WhatsApp, der Knopf daneben öffnet deine Nachricht.'; }
    });
  }

  /* ---------- Atmen ---------- */
  const at = $('[data-atmen]');
  if (at) {
    const k = $('.kreis', at), t = $('span', at.querySelector('.atemkreis')), btn = $('[data-atem-start]', at), rd = $('[data-runde]', at);
    let laeuft = false;
    const warte = ms => new Promise(r => setTimeout(r, ms));
    btn.addEventListener('click', async () => {
      if (laeuft) return; laeuft = true; btn.disabled = true;
      for (let r = 1; r <= 3; r++) {
        rd.textContent = `Runde ${r} von 3`;
        t.textContent = 'Einatmen'; k.style.transitionDuration = '4s'; k.style.transform = 'scale(1)'; await warte(4000);
        t.textContent = 'Halten'; await warte(1500);
        t.textContent = 'Ausatmen'; k.style.transitionDuration = '6s'; k.style.transform = 'scale(.6)'; await warte(6000);
      }
      t.textContent = 'Schön.'; rd.textContent = 'Eine Minute nur für dich.'; laeuft = false; btn.disabled = false; btn.textContent = 'Noch einmal';
    });
  }
  /* Karte für heute */
  const kz = $('[data-karte]');
  if (kz && U.karten) {
    const b = $('.karte', kz), vorn = $('.vorn', b);
    let i = Math.floor(Math.random() * U.karten.length);
    const zieh = () => { const k = U.karten[i % U.karten.length]; $('img', vorn).src = k.img; $('img', vorn).alt = ''; $('p', vorn).textContent = '„' + k.t + '“'; const l = $('[data-karte-link]', kz); l.href = k.u; l.textContent = 'Verena auf Instagram, ' + k.d; };
    zieh();
    b.addEventListener('click', () => { b.classList.toggle('offen'); });
    $('[data-mischen]', kz)?.addEventListener('click', () => { b.classList.remove('offen'); setTimeout(() => { i++; zieh(); b.classList.add('offen'); }, 600); });
  }

  /* ---------- Aloha + Wörter ---------- */
  $$('[data-aloha] button').forEach((b, _, all) => b.addEventListener('click', () => all.forEach(x => x.setAttribute('aria-pressed', x === b))));
  const wo = $('[data-woerter]');
  if (wo && U.woerter) {
    const leiste2 = $('.woerter', wo), e = $('.wort-erkl', wo);
    leiste2.innerHTML = U.woerter.map((w, i) => `<button type="button" aria-pressed="${i === 0}">${w.w}</button>`).join('');
    const zeig = i => { const w = U.woerter[i]; e.innerHTML = `<b>${w.w}</b> <span class="klein">· ${w.p}</span><p>${w.m}</p><p class="klein">${w.n || ''}</p><small>Quelle: <a href="${w.su}" target="_blank" rel="noopener">${w.sn}</a></small>`; $$('button', leiste2).forEach((b, j) => b.setAttribute('aria-pressed', i === j)); };
    $$('button', leiste2).forEach((b, i) => b.addEventListener('click', () => zeig(i))); zeig(0);
  }

  /* ---------- Momente (Story-Wall) + Leuchte ---------- */
  const wd = $('[data-wand]');
  if (wd && U.wand) {
    const w = $('.wand', wd), f = $('.filter', wd);
    const kats = [['alle', 'Alle'], ['lomi', 'Lomi Lomi'], ['praxis', 'Praxis'], ['reisen', 'Reisen'], ['natur', 'Natur'], ['por', 'Verena']];
    f.innerHTML = kats.map((k, i) => `<button type="button" data-k="${k[0]}" aria-pressed="${i === 0}">${k[1]}</button>`).join('');
    w.innerHTML = U.wand.map((m, i) => `<button type="button" data-i="${i}" data-cats="${m.cats}"><img src="${m.img}" alt="${m.alt}"${m.w ? ` width="${m.w}" height="${m.h}"` : ''} loading="lazy" decoding="async"><span>${m.t}<small>${m.d}</small></span></button>`).join('');
    $$('button', f).forEach(b => b.addEventListener('click', () => { $$('button', f).forEach(x => x.setAttribute('aria-pressed', x === b)); const k = b.dataset.k; $$('button', w).forEach(x => x.hidden = !(k === 'alle' || x.dataset.cats.includes(k))); neuBauen(); }));
    const le = $('.leuchte');
    $$('button', w).forEach(b => b.addEventListener('click', () => { const m = U.wand[+b.dataset.i]; $('img', le).src = m.img; $('img', le).alt = m.alt; $('b', le).textContent = m.t; $('[data-l-text]', le).textContent = m.x; $('[data-l-datum]', le).textContent = m.d; const a = $('a', le); a.href = m.u; le.setAttribute('data-offen', ''); $('.zu', le).focus(); }));
    const zu = () => le.removeAttribute('data-offen');
    $('.zu', le).addEventListener('click', zu); le.addEventListener('click', e => { if (e.target === le) zu(); }); addEventListener('keydown', e => { if (e.key === 'Escape') zu(); });
  }

  /* ---------- Wie ich ticke (Karten drehen) ---------- */
  $$('.tick').forEach(t => t.addEventListener('click', e => { if (e.target.closest('.linien')) return; t.classList.toggle('offen'); const o = t.classList.contains('offen'); $$('.drehen', t).forEach(b => b.setAttribute('aria-expanded', o)); if (e.target.closest('.drehen')) setTimeout(() => $(o ? '.b .drehen' : '.a .drehen', t)?.focus(), 50); }));
  $$('[data-linie]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const h = U.hx[b.dataset.linie]; const box = b.closest('.seite'); $$('[data-linie]', box).forEach(x => x.setAttribute('aria-pressed', x === b)); $('[data-linie-text]', box).innerHTML = `<b>${h.t}</b><br>${h.d}`; }));

  /* ---------- Lebensbaum: wächst von den Wurzeln nach oben ---------- */
  const bm = $('[data-baum]');
  if (bm) {
    const info = $('.baum-info', bm), bu = $('.baum-buehne', bm), fr = $$('.frucht', bm);
    fr.forEach(f => f.addEventListener('click', () => { fr.forEach(x => x.classList.toggle('an', x === f)); info.textContent = f.dataset.txt; }));
    const setz = p => { // p: 0..1 gewachsen
      bu.style.setProperty('--wachs', ((1 - p) * 100).toFixed(1) + '%');
      bu.style.setProperty('--licht', p > .985 ? 0 : 1);
      fr.forEach(f => { const y = parseFloat(f.style.top) / 100; f.classList.toggle('da', p > 0.04 && 1 - p <= y - .02); });
    };
    if (hasGsap && !still) {
      const o = { p: 0 }; setz(0);
      const breit = innerWidth > 760;
      gsap.to(o, { p: 1, ease: 'none', onUpdate: () => setz(o.p), scrollTrigger: breit ? { trigger: bm, start: 'top top+=' + (kopf ? kopf.offsetHeight + 10 : 90), end: '+=950', pin: true, scrub: .6, anticipatePin: 1 } : { trigger: bu, start: 'top 85%', end: 'bottom 85%', scrub: .6 } });
    } else setz(1);
  }

  /* ---------- Düfte ---------- */
  const dz = $('[data-duefte]');
  if (dz && U.oele) {
    const box = $('.oele', dz), wolke = $('.duft-wolke', dz), txt = $('[data-duft-text]', dz);
    box.innerHTML = U.oele.map(o => `<button type="button" class="oel" style="--c:${o.c}" aria-pressed="false"><i aria-hidden="true"></i><b>${o.n}</b><small>${o.d}</small></button>`).join('');
    $$('.oel', box).forEach((b, i) => b.addEventListener('click', () => { $$('.oel', box).forEach(x => x.setAttribute('aria-pressed', x === b)); wolke.style.setProperty('--c', U.oele[i].c); wolke.style.setProperty('--x', (10 + i * 16) + '%'); txt.textContent = `${U.oele[i].n}: ${U.oele[i].d}`; }));
  }

  /* ---------- Musik (aus, bis du sie anschaltest) ---------- */
  const tonK = $$('[data-musik]');
  if (tonK.length && U.tracks) {
    let a = null, i = 0;
    const spiel = () => { if (!a) { a = new Audio(); a.addEventListener('ended', () => { i = (i + 1) % U.tracks.length; a.src = U.tracks[i].f; a.play(); }); } a.src = U.tracks[i].f; a.volume = .5; return a.play(); };
    tonK.forEach(k => k.addEventListener('click', () => {
      const an = k.getAttribute('aria-pressed') !== 'true';
      if (an) spiel().catch(() => {}); else a && a.pause();
      tonK.forEach(x => { x.setAttribute('aria-pressed', an); if (x.hasAttribute('aria-label')) x.setAttribute('aria-label', an ? 'Musik ausschalten' : 'Musik anschalten'); });
    }));
  }

  /* Behandlungsliste: Bild folgt der Maus */
  $$('[data-vorschau]').forEach(l => {
    const box = $('.vorschau-bild', l), im = $('img', box);
    if (!box || still) return;
    let x = 0, y = 0, tx = 0, ty = 0, lauf2 = false;
    const tick = () => { x += (tx - x) * .18; y += (ty - y) * .18; box.style.left = x + 'px'; box.style.top = y + 'px'; if (l.classList.contains('zeigt')) requestAnimationFrame(tick); else lauf2 = false; };
    $$('.beh', l).forEach(b => {
      b.addEventListener('pointerenter', e => { im.src = $('img', b).src; tx = x = e.clientX + 190; ty = y = e.clientY; l.classList.add('zeigt'); if (!lauf2) { lauf2 = true; requestAnimationFrame(tick); } });
      b.addEventListener('pointermove', e => { tx = e.clientX + 190; ty = e.clientY; });
      b.addEventListener('pointerleave', () => l.classList.remove('zeigt'));
    });
  });

  /* Jahr im Fuß */
  $$('[data-jahr]').forEach(e => e.textContent = new Date().getFullYear());
})();
