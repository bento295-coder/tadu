// TADU · checagens automáticas do Editorial
// Uso: node checar.js caminho/para/pagina.html [--assinatura=sim|nao] [--meio-recente=sim|nao]
// Confere cada .arte da página e imprime um relatório.
// As duas opções vêm do briefing (perguntas 4 e 5). Sem elas, essas checagens são puladas.
const { chromium } = require('playwright');
const path = require('path');

const arg = n => (process.argv.find(a => a.startsWith('--' + n + '=')) || '').split('=')[1];
const BRIEFING = { assinatura: arg('assinatura'), meioRecente: arg('meio-recente') };

const LIMITES = {
  // PROVISÓRIO: máximo de linhas ainda está em aberto no checklist.
  linhas: { base: 4, topo: 4, meio: 2 },
  contrasteMin: 3, // texto grande (>= 24px): mínimo 3:1 (WCAG)
};

(async () => {
  const arquivo = path.resolve(process.argv[2]);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 4000, height: 2400 } });
  await p.goto('file://' + arquivo);
  await p.evaluate(() => document.fonts.ready);

  // 1) Medidas lidas no navegador
  const artes = await p.evaluate(() => {
    const css = getComputedStyle(document.documentElement);
    const px = n => parseFloat(css.getPropertyValue(n));
    const tok = {
      cores: [css.getPropertyValue('--cor-branco'), css.getPropertyValue('--cor-preto')].map(c => c.trim().toLowerCase()),
      titulo: [px('--tipo-titulo-min'), px('--tipo-titulo-max')],
      assin: [px('--tipo-assinatura-min'), px('--tipo-assinatura-max')],
      margem: px('--margem'), sTopo: px('--story-margem-topo'), sBase: px('--story-margem-base'),
    };
    const hex = rgb => '#' + rgb.match(/\d+/g).slice(0, 3).map(n => (+n).toString(16).padStart(2, '0')).join('');
    return [...document.querySelectorAll('.arte')].map((a, i) => {
      a.dataset.idx = i;
      const ra = a.getBoundingClientRect();
      const story = a.classList.contains('story');
      const pos = ['base', 'topo', 'meio'].find(c => a.classList.contains(c));
      const m = { t: story ? tok.sTopo : tok.margem, b: story ? tok.sBase : tok.margem, l: tok.margem, r: tok.margem };
      const viuva = el => { // última linha com uma palavra só
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), tops = []; let n;
        while ((n = w.nextNode())) { const re = /\S+/g; let m;
          while ((m = re.exec(n.data))) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
            const rc = r.getClientRects(); if (rc.length) tops.push(Math.round(rc[rc.length - 1].top)); } }
        if (new Set(tops).size < 2) return false;
        const ult = tops[tops.length - 1]; return tops.filter(t => Math.abs(t - ult) < 2).length === 1; };
      const textos = [...a.querySelectorAll('.titulo,.assinatura')].map(el => {
        const s = getComputedStyle(el), r = el.getBoundingClientRect();
        const lh = parseFloat(s.fontSize) * parseFloat(s.lineHeight) / (s.lineHeight.endsWith('px') ? parseFloat(s.fontSize) : 1);
        const range = document.createRange(); range.selectNodeContents(el);
        const linhas = new Set([...range.getClientRects()].map(q => Math.round(q.top))).size;
        return {
          tipo: el.classList.contains('titulo') ? 'titulo' : 'assinatura',
          tamanho: parseFloat(s.fontSize), cor: hex(s.color), linhas, viuva: viuva(el),
          caixa: { x: r.left - ra.left, y: r.top - ra.top, w: r.width, h: r.height },
        };
      });
      return { id: a.id || ('arte-' + i), idx: i, pos, story, w: ra.width, h: ra.height, m, tok, textos };
    });
  });

  // 2) Contraste: esconde o texto, fotografa a área de cada texto, mede a luminância média
  await p.addStyleTag({ content: '.titulo,.assinatura{visibility:hidden!important} .guia{display:none!important}' });
  for (const a of artes) {
    for (const t of a.textos) {
      const el = p.locator(`.arte[data-idx="${a.idx}"]`);
      const box = await el.boundingBox();
      const shot = await p.screenshot({ clip: { x: box.x + t.caixa.x, y: box.y + t.caixa.y, width: t.caixa.w, height: t.caixa.h } });
      t.lumFundo = await p.evaluate(async b64 => {
        const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
        const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
        const g = c.getContext('2d'); g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data;
        const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
        const L = [];
        for (let i = 0; i < d.length; i += 4) L.push(0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]));
        L.sort((x, y) => x - y);
        return L[Math.floor(L.length * 0.9)]; // 90% mais escuro: pega as partes claras que atrapalham
      }, shot.toString('base64'));
      t.contraste = 1.05 / (t.lumFundo + 0.05);
    }
  }
  await b.close();

  // 3) Regras
  let falhas = 0;
  for (const a of artes) {
    const res = [];
    const ok = (cond, msg) => { res.push((cond ? '  ✓ ' : '  ✗ ') + msg); if (!cond) falhas++; };
    for (const t of a.textos) {
      const nome = t.tipo === 'titulo' ? 'Título' : 'Assinatura';
      const [mn, mx] = t.tipo === 'titulo' ? a.tok.titulo : a.tok.assin;
      ok(a.tok.cores.includes(t.cor), `${nome}: cor ${t.cor} está na lista de tokens`);
      ok(t.tamanho >= mn && t.tamanho <= mx, `${nome}: tamanho ${t.tamanho}px dentro de ${mn}–${mx}px`);
      const c = t.caixa;
      const dentro = c.x >= a.m.l - 1 && c.y >= a.m.t - 1 && c.x + c.w <= a.w - a.m.r + 1 && c.y + c.h <= a.h - a.m.b + 1;
      ok(dentro, `${nome}: dentro da área segura (${a.m.t}/${a.m.r}/${a.m.b}/${a.m.l})`);
      ok(!t.viuva, `${nome}: sem viúva (palavra sozinha na última linha)`);
      ok(t.contraste >= LIMITES.contrasteMin, `${nome}: contraste ${t.contraste.toFixed(1)}:1 (mínimo ${LIMITES.contrasteMin}:1)`);
      if (t.tipo === 'titulo') {
        const max = LIMITES.linhas[a.pos];
        ok(t.linhas <= max, `Título: ${t.linhas} linha(s), máximo ${max} na posição ${a.pos} [provisório]`);
      }
    }
    const temAssinatura = a.textos.some(t => t.tipo === 'assinatura');
    if (BRIEFING.assinatura === 'nao') ok(!temAssinatura, 'Assinatura: briefing pediu SEM assinatura');
    if (BRIEFING.assinatura === 'sim') ok(temAssinatura, 'Assinatura: briefing pediu COM assinatura');
    if (BRIEFING.meioRecente === 'sim') ok(a.pos !== 'meio', 'Meio: bloqueado (já houve Meio nos últimos 9 posts)');
    console.log(`\n${a.id} (${a.story ? 'story' : 'feed'} · ${a.pos})`);
    console.log(res.join('\n'));
  }
  console.log(`\n${falhas === 0 ? 'TUDO CERTO' : falhas + ' FALHA(S)'}\n`);
  process.exit(falhas ? 1 : 0);
})();
