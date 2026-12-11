// Gom mọi câu/từ tiếng Trung mà trang có thể phát → texts.json (nhóm theo "pack" mp3).
// Chạy từ thư mục gốc repo:  node tools/audio/collect_texts.cjs
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
global.window = {};
eval(fs.readFileSync(path.join(ROOT, 'data/course.js'), 'utf8'));
const C = window.C;
const packs = {};
const add = (p, t) => { if (!t) return; t = String(t).trim(); if (!/[㐀-鿿]/.test(t)) return; (packs[p] = packs[p] || new Set()).add(t); };
const pv = l => l.v.trim().split('\n').map(s => s.split('|'));
for (const n of Object.keys(C.lv)) C.lv[n].L.forEach((l, i) => {
  const p = `l${n}-${i + 1}`; add(p, l.zh);
  pv(l).forEach(v => { add(p, v[0]); add(p, v[4]); });
  l.g.forEach(g => { g.e.forEach(e => add(p, e[0])); g.q.forEach(q => { if (q[0].includes('___')) add(p, q[0].replace('___', q[1][0])); }); });
  l.r.s.forEach(s => add(p, s[1]));
  l.o.forEach(o => { o[0].split(' ').forEach(w => add(p, w)); add(p, o[0].split(' ').join('')); });
  Array.from(l.w).forEach(c => add(p, c));
  if (l.f) l.f.x.forEach(x => x[1].split(' ').forEach(w => add(p, w)));
});
C.tones.forEach(t => add('base', t.c)); C.toneDrill.forEach(d => Array.from(d[0]).forEach(c => add('base', c)));
C.sandhi.forEach(s => s.e.forEach(e => add('base', e[0])));
C.initials.forEach(x => add('base', x[1])); C.finals.forEach(x => add('base', x[1])); C.listenPy.forEach(x => add('base', x[0]));
C.rad.trim().split('\n').forEach(l => { const a = l.split('|'); a[9].split(';').forEach(e => add('base', e.split(':')[0])); });
Array.from('学爱好中家朋友想美福乐梦').forEach(c => add('base', c));
for (const n of [1, 2, 3]) JSON.parse(fs.readFileSync(path.join(ROOT, `data/words-${n}.json`))).forEach(r => add('w' + n, r[0]));
const out = {}; let tot = 0; for (const p in packs) { out[p] = [...packs[p]]; tot += out[p].length; }
fs.writeFileSync(path.join(__dirname, 'texts.json'), JSON.stringify(out));
// So với audio/index.json: pack nào có câu chưa có bản ghi?
const idx = JSON.parse(fs.readFileSync(path.join(ROOT, 'audio/index.json')));
const norm = s => s.replace(/\s+/g, '');
const stale = Object.keys(out).filter(p => out[p].some(t => !idx[norm(t)]));
console.log(Object.keys(out).length, 'packs,', tot, 'clips. Packs cần tạo lại:', stale.join(' ') || '(không có)');
