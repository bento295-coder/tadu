// TADU · gera o vídeo do Pela Tadu
// Uso: node gerar.js <peca.html> [saida.mp4] [voltas=4]
// Tira um quadro por nome em destaque e junta em mp4 (corte seco no tempo: --pela-bpm x --pela-batidas por nome).
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
(async () => {
  const peca = path.resolve(process.argv[2] || 'template.html');
  const saida = path.resolve(process.argv[3] || peca.replace(/\.html$/, '.mp4'));
  const voltas = +(process.argv[4] || 4);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pela-'));
  const b = await chromium.launch(); const p = await b.newPage({ deviceScaleFactor: 1 });
  await p.goto('file://' + peca);
  const { n, tempo } = await p.evaluate(() => ({
    n: JSON.parse(document.getElementById('dados').textContent).itens.length,
    tempo: (() => { const c = getComputedStyle(document.documentElement);
      return 60 / parseFloat(c.getPropertyValue('--pela-bpm')) * parseFloat(c.getPropertyValue('--pela-batidas')); })() }));
  const quadros = [];
  for (let i = 0; i < n; i++) {
    await p.goto('file://' + peca + '?passo=' + i); await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready);
    const f = path.join(tmp, `q${i}.png`); await (await p.$('.quadro')).screenshot({ path: f }); quadros.push(f);
  }
  await b.close();
  let lista = '';
  for (let v = 0; v < voltas; v++) quadros.forEach(f => { lista += `file '${f}'\nduration ${tempo}\n`; });
  lista += `file '${quadros[quadros.length - 1]}'\n`; // o concat precisa repetir o último
  fs.writeFileSync(path.join(tmp, 'lista.txt'), lista);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'lista.txt'),
    '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '18', '-movflags', '+faststart', saida]);
  quadros.forEach((f, i) => fs.copyFileSync(f, saida.replace(/\.mp4$/, `-passo${i + 1}.png`)));
  console.log(`${saida} · ${n} nomes × ${voltas} voltas · ${tempo}s cada · ${(n * voltas * tempo).toFixed(1)}s`);
})();
