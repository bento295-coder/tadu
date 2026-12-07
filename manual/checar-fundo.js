// TADU · checagens automáticas do Fundo
// Uso: node checar-fundo.js caminho/para/pagina.html
// Confere cada .pagina na ordem em que aparecem (a ordem = sequência do carrossel).
const { chromium } = require('playwright');
const path = require('path');

const LIMITES = {
  ocupacaoMax: 0.85, // PROVISÓRIO: no máximo 85% da página com foto/texto (espaço branco obrigatório)
  tolerancia: 1.5,   // px
};

(async () => {
  const arquivo = path.resolve(process.argv[2]);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 5000, height: 4000 } });
  await p.goto('file://' + arquivo);
  await p.waitForLoadState('networkidle');

  const paginas = await p.evaluate((TOL) => {
    const css = getComputedStyle(document.documentElement);
    const v = n => css.getPropertyValue(n).trim();
    const px = n => parseFloat(v(n));
    const hex = rgb => '#' + rgb.match(/\d+/g).slice(0, 3).map(n => (+n).toString(16).padStart(2, '0')).join('');
    const cores = [v('--cor-branco'), v('--cor-preto')].map(c => c.toLowerCase());
    const tamanhos = { manchete: px('--fundo-tipo-manchete'), corrido: px('--fundo-tipo-corrido'), caixa: px('--fundo-tipo-caixa'), rotulo: px('--fundo-tipo-rotulo'), meta: px('--fundo-tipo-meta') };
    const perto = (a, b) => Math.abs(a - b) <= TOL;

    return [...document.querySelectorAll('.pagina')].map((pg, i) => {
      const P = pg.getBoundingClientRect();
      const story = pg.classList.contains('story');
      const m = { t: story ? px('--story-margem-topo') : px('--fundo-margem'), b: story ? px('--story-margem-base') : px('--fundo-margem'), l: px('--fundo-margem'), r: px('--fundo-margem') };
      const rel = r => ({ x: r.left - P.left, y: r.top - P.top, w: r.width, h: r.height, x2: r.right - P.left, y2: r.bottom - P.top });

      // linhas do grid
      const G = pg.querySelector('.modulos'); const gr = rel(G.getBoundingClientRect());
      const gs = getComputedStyle(G);
      const cols = gs.gridTemplateColumns.split(' ').map(parseFloat), rows = gs.gridTemplateRows.split(' ').map(parseFloat);
      const gap = parseFloat(gs.columnGap), rgap = parseFloat(gs.rowGap);
      const cIni = [], cFim = [], lIni = [], lFim = [];
      cols.reduce((x, w) => { cIni.push(x); cFim.push(x + w); return x + w + gap; }, gr.x);
      rows.reduce((y, h) => { lIni.push(y); lFim.push(y + h); return y + h + rgap; }, gr.y);
      const naLinha = (val, arr) => arr.some(a => perto(a, val));

      const viuva = el => { // última linha com uma palavra só
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), tops = []; let n;
        while ((n = w.nextNode())) { const re = /\S+/g; let m;
          while ((m = re.exec(n.data))) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
            const rc = r.getClientRects(); if (rc.length) tops.push(Math.round(rc[rc.length - 1].top)); } }
        if (new Set(tops).size < 2) return false;
        const ult = tops[tops.length - 1]; return tops.filter(t => Math.abs(t - ult) < 2).length === 1; };
      const viuvas = [...pg.querySelectorAll('.modulo p')].filter(viuva).map(el => el.textContent.trim().split(/\s+/).pop());

      // módulos
      const mods = [...pg.querySelectorAll('.modulo')].map(el => {
        const r = rel(el.getBoundingClientRect());
        const foto = el.querySelector('.foto');
        let tinta;
        if (foto) tinta = rel(foto.getBoundingClientRect());
        else { // área do texto, limitada à caixa do módulo (a caixa da fonte pode passar um pouco da linha)
          const rg = document.createRange(); rg.selectNodeContents(el); const t = rel(rg.getBoundingClientRect());
          const x = Math.max(t.x, r.x), y = Math.max(t.y, r.y), x2 = Math.min(t.x2, r.x2), y2 = Math.min(t.y2, r.y2);
          tinta = { x, y, x2, y2, w: x2 - x, h: y2 - y }; }
        const c = cIni.findIndex(a => perto(a, r.x)), l = lIni.findIndex(a => perto(a, r.y));
        const cf = cFim.findIndex(a => perto(a, r.x2)), lf = lFim.findIndex(a => perto(a, r.y2));
        return { tipo: foto ? 'foto' : 'texto', r, tinta,
          alinhado: naLinha(r.x, cIni) && naLinha(r.x2, cFim) && naLinha(r.y, lIni) && naLinha(r.y2, lFim),
          celula: (c + 1) + ',' + (l + 1) + ' ' + (cf - c + 1) + 'x' + (lf - l + 1) };
      });

      // textos
      // cada elemento com texto próprio, comparado ao estilo do componente em que está
      const TIPOS = ['manchete', 'corrido', 'caixa', 'rotulo', 'meta'];
      const textos = [...pg.querySelectorAll('p, b, span')].filter(el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).map(el => {
        const dono = el.closest(TIPOS.map(t => '.' + t).join(','));
        const cls = dono ? TIPOS.find(c => dono.classList.contains(c)) : 'sem-estilo';
        const s = getComputedStyle(el);
        return { cls, tamanho: parseFloat(s.fontSize), esperado: tamanhos[cls] ?? -1, cor: hex(s.color) };
      });

      // metas
      const metas = [...pg.querySelectorAll('.metas .meta')].filter(e => e.textContent.trim()).map(e => ({ lado: e.closest('.metas').classList.contains('topo') ? 'topo' : 'base', r: rel(e.getBoundingClientRect()), txt: e.textContent.trim() }));

      // tudo que tem conteúdo
      const itens = [...mods.map(x => x.tinta), ...metas.map(x => x.r)];
      const fotos = mods.filter(x => x.tipo === 'foto').sort((a, b) => b.r.w * b.r.h - a.r.w * a.r.h);

      return {
        id: pg.id || 'pagina-' + (i + 1), story, W: P.width, H: P.height, m,
        fundo: hex(getComputedStyle(pg).backgroundColor), cores,
        mods, textos, metas, itens, viuvas, principal: fotos[0] ? fotos[0].r : null,
        exploratoria: pg.hasAttribute('data-exploratoria'),
        assinatura: mods.map(x => x.tipo + '@' + x.celula).sort().join('|') + '|metas:' + [...new Set(metas.map(x => x.lado))].join(','),
      };
    });
  }, LIMITES.tolerancia);
  await b.close();

  let falhas = 0, avisos = 0;
  paginas.forEach((a, i) => {
    const res = [];
    const ok = (c, msg) => { res.push((c ? '  ✓ ' : '  ✗ ') + msg); if (!c) falhas++; };
    ok(a.fundo === a.cores[0], `Fundo branco (${a.fundo})`);
    const corErr = a.textos.filter(t => t.cor !== a.cores[1]);
    ok(!corErr.length, corErr.length ? `Cor do texto fora dos tokens: ${[...new Set(corErr.map(t => t.cor))].join(', ')}` : 'Texto preto');
    const tamErr = a.textos.filter(t => Math.abs(t.tamanho - t.esperado) > 0.5);
    ok(!tamErr.length, tamErr.length ? 'Tamanho fora do token: ' + tamErr.map(t => `${t.cls} ${t.tamanho}px (deveria ${t.esperado}px)`).join(', ') : 'Tamanhos de texto conforme os tokens');
    ok(!a.viuvas.length, a.viuvas.length ? `Viúva (palavra sozinha na última linha): ${a.viuvas.join(', ')}` : 'Sem viúvas');
    const fora = a.itens.filter(r => r.x < a.m.l - 1 || r.y < a.m.t - 1 || r.x2 > a.W - a.m.r + 1 || r.y2 > a.H - a.m.b + 1);
    ok(!fora.length, `Tudo dentro da área segura (${a.m.t}/${a.m.r}/${a.m.b}/${a.m.l})`);
    const desal = a.mods.filter(x => !x.alinhado);
    ok(!desal.length, desal.length ? `${desal.length} item(ns) fora dos módulos do grid` : 'Itens em módulos inteiros');
    const area = a.itens.reduce((s, r) => s + r.w * r.h, 0) / (a.W * a.H);
    ok(area <= LIMITES.ocupacaoMax, `Espaço branco: ocupação ${(area * 100).toFixed(0)}% (máximo ${LIMITES.ocupacaoMax * 100}%) [provisório]`);
    if (a.metas.length && a.principal) {
      const P = a.principal;
      const encosta = a.metas.filter(mt => mt.r.x < P.x2 && mt.r.x2 > P.x && (mt.lado === 'topo' ? P.y - mt.r.y2 < 60 : mt.r.y - P.y2 < 60));
      ok(!encosta.length, encosta.length ? `Metas encostadas na foto principal (${encosta.map(e => e.txt).join(', ')})` : 'Metas do lado oposto à foto principal');
    }
    if (i > 0) ok(a.assinatura !== paginas[i - 1].assinatura, `Diferente da página anterior (${paginas[i - 1].id})`);
    if (a.exploratoria) { res.push('  ! Disposição exploratória: revisar com o diretor de arte'); avisos++; }
    console.log(`\n${a.id} (${a.story ? 'story' : 'feed'})`);
    console.log(res.join('\n'));
  });
  console.log(`\n${falhas === 0 ? 'TUDO CERTO' : falhas + ' FALHA(S)'}${avisos ? ' · ' + avisos + ' AVISO(S)' : ''}\n`);
  process.exit(falhas ? 1 : 0);
})();
