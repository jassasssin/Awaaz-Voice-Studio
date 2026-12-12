// Build: bundle JS (single classic script → works from file://), inject verified numbers
// and the one-page policy into the HTML, and (with --pdf) render the PDFs with Chrome.
//   npm run build        → index.html, assets/app.js, report/*.html
//   npm run pdf          → also report/*.pdf
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { T, fill } from './tokens.mjs';
import { makeFaq } from './make-faq.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const R = (...p) => path.join(root, ...p);
const wantPdf = process.argv.includes('--pdf');

// ── 1. numbers (single source of truth: src/model.js; see tokens.mjs) ──
// ── 1b. assistant FAQ from the study guide's Q&A (must exist before bundling) ──
const nFaq = makeFaq().length;
console.log(`faq: ${nFaq} Q&As → src/faq.generated.js`);

// ── 2. bundle JS ──
await build({
  entryPoints: [R('src/main.js')], bundle: true, minify: true, format: 'iife', target: 'es2020',
  outfile: R('assets/app.js'), legalComments: 'none', logLevel: 'warning',
});

// ── 3. HTML ──
const policy = fs.readFileSync(R('src/policy.fragment.html'), 'utf8');
const inject = (tpl) => fill(tpl.replace('<!--POLICY-->', policy));
fs.writeFileSync(R('index.html'), inject(fs.readFileSync(R('src/index.template.html'), 'utf8')));

fs.mkdirSync(R('report'), { recursive: true });
const policyPage = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Awaaz Voice Studio — Voice Safeguards Policy (one page)</title>
<link rel="stylesheet" href="../assets/policy.css">
<style>
  @page { size: A4; margin: 0; }
  html, body { margin: 0; background: #2a2d3a; }
  body { display: flex; justify-content: center; padding: 24px 0; }
  .policy-sheet { box-shadow: 0 20px 60px rgba(0,0,0,.5); flex: none; }
  @media print {
    html, body { background: #fff; }
    body { display: block; padding: 0; }
    .policy-sheet { box-shadow: none; width: 210mm; height: 296.6mm; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
</style></head><body>
${policy}
</body></html>`;
fs.writeFileSync(R('report/policy.html'), policyPage);

const reportTpl = fs.existsSync(R('src/report.template.html')) ? fs.readFileSync(R('src/report.template.html'), 'utf8') : null;
if (reportTpl) fs.writeFileSync(R('report/report.html'), inject(reportTpl));
console.log('built: index.html, assets/app.js, report/policy.html' + (reportTpl ? ', report/report.html' : ''));

// study guide (private viva prep; not part of the submitted deliverables)
const studyTpl = R('src/study.template.html');
if (fs.existsSync(studyTpl)) {
  fs.mkdirSync(R('study'), { recursive: true });
  fs.writeFileSync(R('study/study.html'), fill(fs.readFileSync(studyTpl, 'utf8')));
  console.log('built: study/study.html');
}

// ── 4. PDFs ──
if (wantPdf) {
  const puppeteer = (await import('puppeteer-core')).default;
  const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const pageCount = (buf) => Math.max(0, ...[...Buffer.from(buf).toString('latin1').matchAll(/\/Count (\d+)/g)].map((m) => +m[1]));
  const jobs = [
    ['report/policy.html', 'report/Awaaz_Safeguards_Policy_OnePage.pdf', 1],
    ['report/report.html', 'report/Awaaz_Voice_Studio_Report.pdf', 6],
  ];
  for (const [src, out, expect] of jobs) {
    if (!fs.existsSync(R(src))) continue;
    const page = await browser.newPage();
    await page.goto('file://' + R(src), { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    fs.writeFileSync(R(out), pdf);
    const n = pageCount(pdf);
    console.log(`${n === expect ? 'OK ' : 'WARN'} ${out}: ${n} page(s) (expected ${expect}), ${(pdf.length / 1024).toFixed(0)} KB`);
    await page.close();
  }
  if (fs.existsSync(R('study/study.html'))) {
    const page = await browser.newPage();
    await page.goto('file://' + R('study/study.html'), { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    const foot = `<div style="width:100%;font:7.5px -apple-system,Helvetica,Arial,sans-serif;color:#6b7280;padding:0 15mm;display:flex;justify-content:space-between"><span>Awaaz Voice Studio · Viva study guide · Case 109</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;
    const pdf = await page.pdf({ format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: foot, margin: { top: '15mm', right: '15mm', bottom: '17mm', left: '15mm' } });
    fs.writeFileSync(R('study/Awaaz_Viva_Study_Guide.pdf'), pdf);
    console.log(`OK  study/Awaaz_Viva_Study_Guide.pdf: ${pageCount(pdf)} page(s), ${(pdf.length / 1024).toFixed(0)} KB`);
    await page.close();
  }
  await browser.close();
}
