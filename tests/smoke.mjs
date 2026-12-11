// Kiểm tra nhanh trước khi đẩy lên: mở các trang chính, bắt lỗi JavaScript.
// Chạy: npm test   (cần: npm i -D playwright && npx playwright install chromium)
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
const PORT = 8899, BASE = `http://localhost:${PORT}/`;
const srv = spawn('python3', ['-m', 'http.server', String(PORT)], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const routes = ['#home', '#pinyin', '#net-chu', '#bo-thu', '#hsk-1', '#bai-1-1', '#bai-2-3', '#bai-3-5', '#bai-4-1', '#tu-1', '#tu-7', '#de-thi-1'];
const b = await chromium.launch();
let fail = 0;
for (const w of [1200, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  for (const r of routes) {
    await p.goto(BASE + r); await p.waitForTimeout(900);
    const ok = await p.evaluate(() => document.querySelector('#app')?.innerText.length > 50);
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2);
    if (!ok || errs.length || overflow) { fail++; console.log('✗', w, r, { ok, overflow, errs: errs.splice(0) }); }
    else console.log('✓', w, r);
  }
  await p.close();
}
await b.close(); srv.kill();
if (fail) { console.log(fail, 'lỗi'); process.exit(1); } else console.log('Tất cả trang OK');
