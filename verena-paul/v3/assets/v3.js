/* Fassung 3 · Ulana Oase – Ergänzungen zu Fassung 2 */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Hinweis-Fenster (nur Vorschau) */
  const dlg = document.createElement('div');
  dlg.className = 'v3-dlg'; dlg.hidden = true; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
  dlg.innerHTML = '<div class="v3-dlg-in"><p data-dt></p><pre data-dp hidden></pre><button type="button" class="btn btn-coral sm" data-dx>Verstanden</button></div>';
  document.body.appendChild(dlg);
  const st = document.createElement('style');
  st.textContent = '.v3-dlg{position:fixed;inset:0;z-index:300;display:grid;place-items:center;padding:20px;background:rgba(27,22,48,.65);backdrop-filter:blur(6px)}.v3-dlg[hidden]{display:none}.v3-dlg-in{max-width:460px;padding:30px;border-radius:26px;background:#fcf8f9;color:#1e1a2b;box-shadow:0 40px 90px -30px rgba(0,0,0,.6)}.v3-dlg-in p{margin:0 0 16px}.v3-dlg-in pre{white-space:pre-wrap;font:15px/1.5 Outfit,sans-serif;background:#e7f8e5;color:#16341d;border-radius:16px 16px 16px 4px;padding:14px 16px;margin:0 0 16px}';
  document.head.appendChild(st);
  let lastF = null;
  const show = (t, pre) => { lastF = document.activeElement; $('[data-dt]', dlg).textContent = t; const p = $('[data-dp]', dlg); p.hidden = !pre; p.textContent = pre || ''; dlg.hidden = false; $('[data-dx]', dlg).focus(); };
  const hide = () => { dlg.hidden = true; lastF && lastF.focus && lastF.focus(); };
  $('[data-dx]', dlg).addEventListener('click', hide);
  dlg.addEventListener('click', e => { if (e.target === dlg) hide(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !dlg.hidden) hide(); });
  $$('[data-hint]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); show(b.dataset.hint); }));
  $$('[data-hinweis]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); show(b.dataset.hinweis); }));

  /* Keine Online-Selbstbuchung: alle Buchen-Knöpfe führen zur persönlichen Anfrage */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book]'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const w = b.dataset.book;
    const k = $('#kontakt'); k && k.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
    if (w) $$('#kontakt input[name="Interesse"]').forEach(c => { if (c.value.toLowerCase().startsWith(w.toLowerCase().slice(0, 6))) c.checked = true; });
    const mn = $('[data-mnav]'); if (mn && !mn.hidden) { mn.hidden = true; const bu = $('[data-burger]'); bu && bu.setAttribute('aria-expanded', 'false'); }
  }, true);
  const WA = { stamm: 'Aloha Verena, ich hätte gern wieder einen Termin. Wunschzeit: …', fest: 'Aloha Verena, ich möchte beim nächsten Fest im Jahresrad dabei sein. Bitte sag mir Bescheid, wann es stattfindet.' };
  $$('[data-wa]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); show('Später öffnet sich hier WhatsApp mit diesem Text an Verena. In der Vorschau wird nichts gesendet.', WA[a.dataset.wa]); }));

  /* Videos: nur abspielen, solange sie zu sehen sind */
  const vids = $$('[data-v3vid]');
  if (!still && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { const v = en.target; if (en.isIntersecting) { if (v.preload === 'none') { v.preload = 'auto'; v.load(); } v.play().catch(() => {}); } else v.pause(); }), { threshold: .25 });
    vids.forEach(v => io.observe(v));
  }
  const hv = $('[data-herovid]');
  if (hv && !still) {
    hv.addEventListener('canplay', () => { hv.play().then(() => hv.classList.add('on')).catch(() => {}); }, { once: true });
    hv.addEventListener('error', () => hv.remove(), true);
    const s0 = $('source', hv); s0 && s0.addEventListener('error', () => hv.remove());
    document.addEventListener('visibilitychange', () => document.hidden ? hv.pause() : hv.play().catch(() => {}));
  }

  /* Angebot: gleich mit dem Gefühl starten */
  const soul = $('[data-fmode="soul"]'); soul && setTimeout(() => soul.click(), 50);

  /* Mein Zeichen */
  const ze = $('.v3-zeichen');
  if (ze) {
    const SYM = [
      ['Der Farn – die Spirale, der Kreislauf des Lebens. Jung, eingerollt, voller Kraft, die sich entfaltet. „Das bin ich.“', 18, 42],
      ['Der Phönix – sterben und neu geboren werden. Er steigt aus dem Feuer und trägt das Alte ins Licht.', 56, 30],
      ['Der Lotus – er wächst aus dem Schlamm von gestern und öffnet sich zur Sonne. Was schwer war, darf blühen.', 50, 66],
      ['Der goldene Kreis – im Logo versteckt: ein Herz und die liegende Acht. Unendlich, der Kreis schließt sich.', 84, 34]];
    const EL = [
      ['Wasser – das Meer, mein Ursprung. Fließen, loslassen, getragen werden wie von Wellen.', 'none'],
      ['Erde – Mutter Erde, die Wurzeln, der Farn auf frischem Lavagestein. Halt und Wachstum.', 'sepia(.35) saturate(.9)'],
      ['Feuer – Pele, die Lava, der Phönix. Verwandlung – maßvoll, nicht laut.', 'saturate(1.5) contrast(1.08)'],
      ['Luft – der Atem. Der Bussard über den Feldern, der Ruf, der weit trägt.', 'brightness(1.18) saturate(.75)'],
      ['Mond – der Rhythmus der Frauen, das Jahresrad, das Leise in der Nacht.', 'hue-rotate(-25deg) brightness(.82)']];
    const spot = $('[data-zespot]', ze), zx = $('[data-zex]', ze), ex = $('[data-elx]', ze), bg = $('.ze-bg', ze);
    const sym = i => { $$('[data-ze]', ze).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.ze === i))); zx.textContent = SYM[i][0]; spot.style.setProperty('--x', SYM[i][1] + '%'); spot.style.setProperty('--y', SYM[i][2] + '%'); };
    const el = i => { $$('[data-el]', ze).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.el === i))); ex.textContent = EL[i][0]; bg.style.filter = EL[i][1]; };
    $$('[data-ze]', ze).forEach(b => b.addEventListener('click', () => { sym(+b.dataset.ze); clearInterval(auto); }));
    $$('[data-el]', ze).forEach(b => b.addEventListener('click', () => el(+b.dataset.el)));
    sym(0); el(0);
    let k = 0, auto = still ? 0 : setInterval(() => { if (document.hidden) return; const r = ze.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) sym(k = (k + 1) % 4); }, 4200);
    const zv = $('[data-zevid]', ze);
    if (zv) {
      const play = () => { zv.preload = 'auto'; try { zv.currentTime = 0; } catch (e) {} zv.play().catch(() => {}); };
      if (!still && 'IntersectionObserver' in window) { const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { play(); o.disconnect(); } }, { threshold: .4 }); o.observe(zv); }
      $('[data-zeagain]', ze).addEventListener('click', play);
    }
    if (window.gsap && window.ScrollTrigger && !still) {
      gsap.fromTo($('.ze-logo video', ze), { scale: .78, rotate: -12, opacity: .2 }, { scale: 1, rotate: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: ze, start: 'top 85%', end: 'top 20%', scrub: 1 } });
    }
  }

  /* Jahresrad mit Mond */
  const rad = $('[data-jrrad]');
  if (rad) {
    const F = [['Imbolc', '02-01', 'Lichtmess – das erste Licht kehrt zurück, die Samen erwachen.'], ['Frühlings-Tagundnachtgleiche', '03-20', 'Ostara – Licht und Dunkel im Gleichgewicht, Aufbruch.'], ['Beltane', '05-01', 'Die Lebenskraft blüht – Feuer, Freude, Verbindung.'], ['Sommersonnenwende', '06-21', 'Der längste Tag – Fülle und Licht.'], ['Lughnasadh', '08-01', 'Erste Ernte – Dankbarkeit für das Gewachsene.'], ['Herbst-Tagundnachtgleiche', '09-22', 'Mabon – wieder im Gleichgewicht, Ernte und Einkehr.'], ['Samhain', '10-31', 'Die Ahnen – Abschied, Stille und Wandlung.'], ['Wintersonnenwende', '12-21', 'Jul – die längste Nacht, die Wiedergeburt des Lichts. Danach beginnen die Rauhnächte.']];
    const P = (a, r) => [200 + r * Math.cos(a), 200 + r * Math.sin(a)];
    let h = '';
    F.forEach((f, i) => {
      const a0 = (i / 8) * 2 * Math.PI - Math.PI / 2 - Math.PI / 8, a1 = a0 + Math.PI / 4;
      const [x0, y0] = P(a0, 190), [x1, y1] = P(a1, 190), [x2, y2] = P(a1, 72), [x3, y3] = P(a0, 72), [tx, ty] = P(a0 + Math.PI / 8, 134);
      const kurz = f[0].split('-')[0].replace('Frühlings', 'Frühling');
      h += `<g class="seg" data-i="${i}" tabindex="0" role="button" aria-label="${kurz}${kurz !== f[0] ? ' – ' + f[0] : ''}"><path d="M${x0} ${y0}A190 190 0 0 1 ${x1} ${y1}L${x2} ${y2}A72 72 0 0 0 ${x3} ${y3}Z"/><text x="${tx}" y="${ty}" text-anchor="middle">${kurz}</text></g>`;
    });
    h += '<circle cx="200" cy="200" r="64" fill="rgba(27,22,48,.85)" stroke="#f2c86e"/><text x="200" y="196" text-anchor="middle" style="font:300 17px Fraunces,serif;fill:#ffe9b8">Jahresrad</text><text x="200" y="217" text-anchor="middle" style="font-size:11px;fill:#cfc4df" data-jrheute></text><line data-jrzeiger x1="200" y1="200" x2="200" y2="10" stroke="#f2c86e" stroke-width="2"/><circle cx="200" cy="200" r="5" fill="#f2c86e"/>';
    rad.innerHTML = h;
    const heute = new Date(), jahr = heute.getFullYear();
    const tag = d => (d - new Date(d.getFullYear(), 0, 0)) / 864e5;
    const ziel = (tag(heute) - 32) / 365 * 360;
    const z = $('[data-jrzeiger]', rad);
    if (window.gsap && !still) gsap.fromTo(z, { rotation: ziel - 200, svgOrigin: '200 200' }, { rotation: ziel, svgOrigin: '200 200', duration: 2.4, ease: 'power3.out', scrollTrigger: { trigger: rad, start: 'top 75%', once: true } });
    else z.setAttribute('transform', `rotate(${ziel} 200 200)`);
    $('[data-jrheute]', rad).textContent = 'heute ' + heute.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
    const naechst = f => { let d = new Date(jahr + '-' + f[1] + 'T12:00'); if (d < heute) d = new Date((jahr + 1) + '-' + f[1] + 'T12:00'); return d; };
    const fest = (i, n) => { const f = F[i]; $$('.seg', rad).forEach(g => g.classList.toggle('akt', +g.dataset.i === i)); $('[data-jrk]').textContent = n ? 'Das nächste Fest' : 'Fest im Jahresrad'; $('[data-jrn]').textContent = f[0] + ' · ' + naechst(f).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }); $('[data-jrt]').textContent = f[2]; };
    let ni = 0, nd = 1e13; F.forEach((f, i) => { const d = naechst(f) - heute; if (d < nd) { nd = d; ni = i; } });
    fest(ni, true);
    $$('.seg', rad).forEach(g => { g.addEventListener('click', () => fest(+g.dataset.i, false)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fest(+g.dataset.i, false); } }); });
    const syn = 29.530588853, neu = Date.UTC(2000, 0, 6, 18, 14), alter = ((heute - neu) / 864e5) % syn, ph = alter / syn;
    const c = $('[data-jrmond]').getContext('2d'), r = 54, m = 60;
    c.fillStyle = '#2b2447'; c.beginPath(); c.arc(m, m, r, 0, 7); c.fill(); c.fillStyle = '#f6ebc8'; c.beginPath();
    const kk = Math.cos(ph * 2 * Math.PI);
    if (ph < .5) { c.arc(m, m, r, -Math.PI / 2, Math.PI / 2); c.ellipse(m, m, Math.abs(kk) * r, r, 0, Math.PI / 2, -Math.PI / 2, kk > 0); }
    else { c.arc(m, m, r, Math.PI / 2, -Math.PI / 2); c.ellipse(m, m, Math.abs(kk) * r, r, 0, -Math.PI / 2, Math.PI / 2, kk > 0); }
    c.fill();
    const pn = ph < .03 || ph > .97 ? 'Neumond' : ph < .22 ? 'zunehmende Sichel' : ph < .28 ? 'erstes Viertel' : ph < .47 ? 'zunehmender Mond' : ph < .53 ? 'Vollmond' : ph < .72 ? 'abnehmender Mond' : ph < .78 ? 'letztes Viertel' : 'abnehmende Sichel';
    $('[data-jrmn]').textContent = 'Heute: ' + pn; $('[data-jrmd]').textContent = 'Mondalter ' + alter.toFixed(1) + ' Tage';
  }

  /* Gaben: goldene Punkte leuchten nacheinander auf */
  if (window.gsap && window.ScrollTrigger && !still) {
    $$('.ga-l li .ga-n').forEach((n, i) => gsap.from(n, { scale: 0, opacity: 0, duration: .8, delay: (i % 3) * .12, ease: 'back.out(2)', scrollTrigger: { trigger: n, start: 'top 88%', once: true } }));
    const hf = $('.hu-film'); hf && gsap.fromTo(hf, { clipPath: 'inset(12% 12% 12% 12% round 240px 240px 32px 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 240px 240px 32px 32px)', ease: 'none', scrollTrigger: { trigger: hf, start: 'top 90%', end: 'top 30%', scrub: 1 } });
  }
})();
