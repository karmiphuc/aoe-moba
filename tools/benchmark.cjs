// Run from repository root with Playwright and Chromium installed.
// node tools/benchmark.cjs path/to/baseline.html index.html
const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');

async function run(browser, file) {
  const page = await browser.newPage();
  const source = fs.readFileSync(file, 'utf8');
  const marker = '  if (!FR.canvas.can())';
  assert(source.includes(marker));
  const html = source.replace(marker, '  window.sim = FR; return;'+marker)
    .replace('setTimeout(prepare, 400);', '');
  await page.route('https://test.invalid/**', route => route.request().resourceType() === 'document'
    ? route.fulfill({contentType:'text/html',body:html}) : route.abort());
  await page.goto('https://test.invalid');
  const result = await page.evaluate(async () => {
    const F = window.sim, runs = [], snapshots = [];
    for (const seed of [3, 3, 17, 45, 3, 17, 45]) {
      const m = new F.Match({seed, heroes:[['aldric','wynn','rowan','edda','sigrun'],
        ['hroald','mei','tariq','livia','wei']], realms:['france','fjord'],
        human:-1, levels:['normal','normal']});
      let ms = 0;
      for (let i = 0; i < 12; i++) {
        const start = performance.now();
        m.skip(10);
        ms += performance.now() - start;
        snapshots.push([m.w.ticks, m.w.units.map(u => [u.id,u.x,u.z,u.hp,u.target]),
          m.w.structs.map(b=>b.hp)]);
      }
      if (m.broken.size) throw Error([...m.broken].join());
      runs.push(Math.round(ms));
    }
    // Compare every visible cell in order and every radius cutoff.
    const sight = new F.Sight(F.makeLand());
    const hash = async bytes => [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))];
    const rows = [];
    for(let z=0; z<F.H; z++){
      const words = [];
      for(let x=0;x<F.W;x++){
        const {cells,upto}=sight.from(z*F.W+x);
        words.push(...upto,...cells);
      }
      rows.push(await hash(new Uint16Array(words)));
    }
    return {runs,rows,snapshots:await hash(new TextEncoder().encode(JSON.stringify(snapshots)))};
  });
  await page.close();
  const median = result.runs.slice(1).sort((a,b)=>a-b);
  console.log(file, result.runs, 'warm median (ms)', (median[2]+median[3])/2);
  return createHash('sha256').update(JSON.stringify([result.rows,result.snapshots])).digest('hex');
}
(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
  try {
    const baseline=await run(browser,process.argv[2]);
    const candidate=await run(browser,process.argv[3] || 'index.html');
    assert.equal(candidate,baseline);
    console.log('Visibility and simulation snapshots match',candidate);
  } finally {await browser.close()}
})();
