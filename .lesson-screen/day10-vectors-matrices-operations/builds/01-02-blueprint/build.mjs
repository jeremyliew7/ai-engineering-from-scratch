#!/usr/bin/env node
import { writeFileSync } from 'node:fs';

const WIDTH = 640;
const MAX_HEIGHT = 760;
const MIN_FONT = 11;
const MONO = 0.6;
const SERIF = 0.54;
const SERIF_FONT = 'Source Serif 4, Georgia, serif';
const ASCENT = 0.78;
const DESCENT = 0.22;

const TOKENS = {
  paper: '#fafaf5',
  panel: '#f3f1e8',
  'panel-edge': '#e4e1d4',
  ink: '#1a1a1a',
  'ink-soft': '#4a4a4a',
  'ink-mute': '#6f6f6a',
  'grey-ink': '#5e5e59', 'grey-fill': '#ecebe3',
  'blue-ink': '#2f5d9a', 'blue-fill': '#e6edf6',
  'teal-ink': '#18696a', 'teal-fill': '#e1efee',
  'violet-ink': '#5b4fa3', 'violet-fill': '#ebe8f5',
  'green-ink': '#336b40', 'green-fill': '#e5f0e4',
  'amber-ink': '#85590c', 'amber-fill': '#f5ecd9',
  'plum-ink': '#8a3d72', 'plum-fill': '#f4e6ef',
  'olive-ink': '#515f26', 'olive-fill': '#eef0dc',
  'indigo-ink': '#4b4f9e', 'indigo-fill': '#e9e9f6',
  'rose-ink': '#b0344d', 'rose-fill': '#f7e4e7',
};
const NEUTRALS = ['ink', 'ink-soft', 'ink-mute', 'paper', 'panel', 'panel-edge'];
const DASH = { solid: null, dashed: '5 4', dotted: '1.5 3.5' };
const STYLES = {
  call: ['ink', 'solid'],
  reply: ['ink', 'dashed'],
  write: ['teal', 'solid'],
  state: ['amber', 'dashed'],
  model: ['plum', 'solid'],
  effect: ['olive', 'dashed'],
  event: ['indigo', 'dotted'],
  fail: ['rose', 'dashed'],
};

const color = name => {
  if (!TOKENS[name]) throw new Error(`unknown token ${name}`);
  return `var(--m-${name}, ${TOKENS[name]})`;
};
const ink = hue => color(NEUTRALS.includes(hue) ? hue : `${hue}-ink`);
const fill = hue => color(NEUTRALS.includes(hue) ? hue : `${hue}-fill`);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attrs = map => Object.entries(map).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => ` ${k}="${esc(v)}"`).join('');
const measure = (text, size, serif, spacing = 0) => {
  const n = Array.from(String(text)).length;
  return n * size * (serif ? SERIF : MONO) + Math.max(0, n - 1) * spacing;
};

function figure(id, { height, title, desc }, draw) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw new Error(`bad id ${id}`);
  if (height > MAX_HEIGHT) throw new Error(`${id}: height ${height} is above ${MAX_HEIGHT}`);
  if (!title || !desc || desc.length < 40) throw new Error(`${id}: a title and a desc of at least 40 characters are required`);
  const out = [];
  const heads = new Set();

  const f = {
    rect(x,y,w,h,highlight=false) {
      out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color(highlight ? 'blue-fill' : 'paper')}" stroke="${color(highlight ? 'blue-ink' : 'panel-edge')}" stroke-width="1.2"/>`);
    },
    text(x, y, content, o = {}) {
      const size = o.size || 12;
      const anchor = o.anchor || 'start';
      const w = measure(content, size, o.serif, o.spacing);
      const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      if (size < MIN_FONT) throw new Error(`${id}: "${content}" is ${size} units, minimum ${MIN_FONT}`);
      if (/…|\.\.\./.test(content)) throw new Error(`${id}: no ellipsis in "${content}"`);
      if (o.max && w > o.max) throw new Error(`${id}: "${content}" is ${Math.ceil(w)} wide, max ${o.max}`);
      if (left < 1 || left + w > WIDTH - 1 || y - ASCENT * size < 1 || y + DESCENT * size > height - 1) throw new Error(`${id}: "${content}" runs outside the figure`);
      if (o.knock) out.push(`<rect${attrs({ class: 'm-knock', x: left - 3, y: y - ASCENT * size - 2, width: w + 6, height: size + 4, fill: color('panel') })}/>`);
      out.push(`<text${attrs({
        x, y, 'font-size': size,
        'text-anchor': anchor === 'start' ? undefined : anchor,
        'font-weight': o.weight,
        'letter-spacing': o.spacing,
        class: o.serif ? 'm-serif' : undefined,
        'font-family': o.serif ? SERIF_FONT : undefined,
        fill: o.hue ? ink(o.hue) : undefined,
      })}>${esc(content)}</text>`);
    },
    kicker(x, y, content) {
      f.text(x, y, String(content).toUpperCase(), { size: 11, spacing: 1.2, hue: 'ink-mute' });
    },
    box({ x, y, w, h, hue = 'grey', title: t, sub, dash, center }) {
      const left = center ? x - w / 2 : x;
      out.push(`<rect${attrs({ x: left, y, width: w, height: h, fill: fill(hue), stroke: ink(hue), 'stroke-dasharray': dash ? DASH[dash] : undefined })}/>`);
      const cx = left + w / 2;
      const inner = w - 24;
      if (sub) {
        f.text(cx, y + h / 2 - 2, t, { size: 12.5, weight: 700, anchor: 'middle', max: inner });
        f.text(cx, y + h / 2 + 12, sub, { size: 11, serif: true, hue: 'ink-soft', anchor: 'middle', max: inner });
      } else {
        f.text(cx, y + h / 2 + 4.5, t, { size: 12.5, weight: 700, anchor: 'middle', max: inner });
      }
      return { x: left, y, w, h, cx, cy: y + h / 2 };
    },
    lifeline(x, y1, y2) {
      out.push(`<line${attrs({ x1: x, y1, x2: x, y2, stroke: color('ink-mute'), 'stroke-width': 1, 'stroke-dasharray': '2 3' })}/>`);
    },
    step(x, y, n) {
      out.push(`<circle${attrs({ cx: x, cy: y, r: 9, fill: color('paper'), stroke: color('ink'), 'stroke-width': 1 })}/>`);
      f.text(x, y + 4, String(n), { size: 11, anchor: 'middle' });
    },
    arrow([x1, y1], [x2, y2], { style = 'call', label, note } = {}) {
      const [hue, dash] = STYLES[style];
      heads.add(hue);
      out.push(`<line${attrs({
        x1, y1, x2, y2, stroke: ink(hue), 'stroke-width': 1.2,
        'stroke-dasharray': DASH[dash] || undefined,
        'stroke-linecap': dash === 'dotted' ? 'round' : undefined,
        'marker-end': `url(#${id}-head-${hue})`,
      })}/>`);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      if (label) f.text(mx, my - 6, label, { size: 11.5, anchor: 'middle', hue: hue === 'ink' ? undefined : hue, knock: true });
      if (note) f.text(mx, my + 15, note, { size: 11, serif: true, hue: 'ink-soft', anchor: 'middle', knock: true });
    },
  };

  draw(f);
  const defs = [...heads].map(hue => `<marker id="${id}-head-${hue}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="${ink(hue)}"/></marker>`);
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" role="img" aria-labelledby="${id}-title ${id}-desc" font-family="JetBrains Mono, ui-monospace, monospace" fill="${color('ink')}">`,
    `  <title id="${id}-title">${esc(title)}</title>`,
    `  <desc id="${id}-desc">${esc(desc)}</desc>`,
    defs.length ? `  <defs>${defs.join('')}</defs>` : null,
    ...out.map(line => `  ${line}`),
    '</svg>',
    '',
  ].filter(line => line !== null).join('\n');
  if (Buffer.byteLength(svg) > 40 * 1024) throw new Error(`${id}: SVG is larger than 40 KB`);
  return svg;
}

// Kind: structure. Blue identifies the selected row, column and output cell.
// Source: phases/01-math-foundations/02-vectors-matrices-operations/docs/en.md
const A = [[1,2],[3,4]], B = [[5,6],[7,8]];
const C = A.map(row => B[0].map((_, j) => row.reduce((sum, a, k) => sum + a * B[k][j], 0)));
if (JSON.stringify(C) !== '[[19,22],[43,50]]') throw new Error('Matrix product mismatch');
const svg = figure('fig-matrix-row-column', {
  height: 440,
  title: 'One row and one column produce one output element',
  desc: 'Matrix A has rows 1,2 and 3,4. Its first row is selected. Matrix B has rows 5,6 and 7,8. Its first column is selected. Pair 1 with 5 and 2 with 7. Add products 5 and 14 to obtain 19, the first row and first column of C.',
}, f => {
  f.text(28,32,'A: ROW 0', {size:18, weight:700});
  f.text(358,32,'B: COLUMN 0', {size:18, weight:700});
  const matrix = (m,x,y,selected) => m.forEach((row,i) => row.forEach((value,j) => {
    f.rect(x+j*85,y+i*55,85,55,selected(i,j));
    f.text(x+j*85+42.5,y+i*55+36,value,{size:26,anchor:'middle',hue:selected(i,j)?'blue':undefined});
  }));
  matrix(A,28,50,(i,j)=>i===0);
  matrix(B,358,50,(i,j)=>j===0);
  f.text(273,116,'@',{size:30,anchor:'middle'});
  f.text(28,203,'PAIR BY k', {size:16,weight:700});
  f.text(28,238,'k=0:  1 × 5 = 5', {size:20});
  f.text(358,238,'k=1:  2 × 7 = 14', {size:20});
  f.text(28,295,'C[0,0] = 5 + 14 = 19', {size:24,weight:700,hue:'blue'});
  f.text(28,341,'C = A @ B', {size:20});
  matrix(C,358,310,(i,j)=>i===0&&j===0);
  f.text(28,383,'ROW i · COLUMN j', {size:18});
  f.text(28,413,'gives C[i,j]', {size:18});
});
const base = new URL('./', import.meta.url);
writeFileSync(new URL('matrix-row-column.svg',base), svg);
writeFileSync(new URL('evidence.json',base), JSON.stringify({source:'phases/01-math-foundations/02-vectors-matrices-operations/docs/en.md',A,B,C,selected:{row:0,column:0,products:[A[0][0]*B[0][0],A[0][1]*B[1][0]],sum:C[0][0]}},null,2));
const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>矩阵乘法：一行与一列</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=VT323&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#fafaf5;--ink:#1a1a1a;--ink-soft:#4a4a4a;--blueprint:#3553ff;--m-paper:#fafaf5;--m-panel:#f3f1e8;--m-panel-edge:#e4e1d4;--m-ink:#1a1a1a;--m-ink-soft:#4a4a4a;--m-ink-mute:#6f6f6a;--m-blue-ink:#2f5d9a;--m-blue-fill:#e6edf6;--font-display:'VT323',ui-monospace,'JetBrains Mono',monospace;--font-body:'Source Serif 4','Source Serif Pro','Iowan Old Style',Georgia,serif;--font-mono:'JetBrains Mono',ui-monospace,'Consolas',monospace}
[data-theme="dark"]{--bg:#0a0d1a;--ink:#e8e6dc;--ink-soft:#a8a6a0;--blueprint:#6b8eff;--m-paper:#0a0d1a;--m-panel:#121729;--m-panel-edge:#232a45;--m-ink:#e8e6dc;--m-ink-soft:#b4b2aa;--m-ink-mute:#8a8882;--m-blue-ink:#8fb3e8;--m-blue-fill:rgba(110,150,220,.16)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.62 var(--font-body)}main{max-width:1000px;margin:auto;padding:24px 28px}h1{font:400 34px/1.2 var(--font-display);letter-spacing:.02em;color:var(--blueprint);margin:8px 0 14px}.eyebrow{font:12px var(--font-mono);letter-spacing:.12em;color:var(--ink-soft)}figure{margin:16px 0;padding:16px;background:var(--m-panel);border:1px solid var(--m-panel-edge)}svg{display:block;width:100%;max-width:740px;margin:auto}figcaption{font-size:16px;margin-top:12px}footer{font-size:13px;color:var(--ink-soft)}.source{overflow-wrap:anywhere}p{margin:8px 0}@media(max-width:500px){main{padding:18px 12px}h1{font-size:26px}figure{padding:6px}figcaption{font-size:15px}.eyebrow{font-size:11px}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style><script>function theme(){document.documentElement.dataset.theme=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}theme();addEventListener('storage',theme);</script></head>
<body><main><p class="eyebrow">DAY10 · 01/02 · FIG_001</p><h1>矩阵乘法：一行与一列</h1><p><b>The big idea：</b>左矩阵的一行与右矩阵的一列做点积，得到结果中的一个元素。</p><figure>${svg}<figcaption><b>行与列按相同位置配对，相乘后求和。</b>从上向下读：选行和列，计算两个乘积，再把和放入 C 的对应位置。蓝色标出选中的元素。</figcaption></figure><footer><p>来源：本课英文教材的 2 × 2 矩阵示例；数值已由本页生成脚本实际计算核对。</p><p class="source">phases/01-math-foundations/02-vectors-matrices-operations/docs/en.md</p><p>本图由导师为本课制作，未经课程作者审阅。</p></footer></main></body></html>`;
writeFileSync(new URL('index.html',base),html);
console.log(JSON.stringify({C,svgBytes:Buffer.byteLength(svg),page:new URL('index.html',base).pathname}));
