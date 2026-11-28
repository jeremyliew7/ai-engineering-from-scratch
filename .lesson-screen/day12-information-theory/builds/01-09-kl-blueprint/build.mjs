import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../../..');
const template = fs.readFileSync(path.join(root, 'skills/blueprint-figure/templates/figure.mjs'), 'utf8');
let kit = template.slice(0, template.indexOf('const lanes = ['));
kit = kit.replace("  const n = Array.from(String(text)).length;\n  return n * size * (serif ? SERIF : MONO) + Math.max(0, n - 1) * spacing;", "  const chars = Array.from(String(text));\n  return chars.reduce((sum, c) => sum + size * (/[^\\u0000-\\u00ff]/.test(c) ? 1 : (serif ? SERIF : MONO)), 0) + Math.max(0, chars.length - 1) * spacing;");
kit = kit.replace('  const f = {', `  const f = {
    rect(x, y, w, h, fillToken='paper', strokeToken='panel-edge') {
      out.push('<rect' + attrs({x, y, width:w, height:h, fill:color(fillToken), stroke:color(strokeToken), 'stroke-width':1.2}) + '/>');
    },
    line(x1,y1,x2,y2, token='panel-edge', dash) {
      out.push('<line' + attrs({x1,y1,x2,y2,stroke:color(token),'stroke-width':1.2,'stroke-dasharray':dash}) + '/>');
    },
    circle(cx,cy,r,fillToken='paper',strokeToken='ink') {
      out.push('<circle' + attrs({cx,cy,r,fill:color(fillToken),stroke:color(strokeToken),'stroke-width':1.2}) + '/>');
    },`);
kit += '\nexport { figure };\n';
fs.writeFileSync(path.join(here, 'figure-kit.mjs'), kit);
const { figure } = await import('./figure-kit.mjs');

const P = [.9, .1], Q = [.5, .5];
const entropy = p => -p.reduce((s,x)=>s + (x ? x*Math.log2(x) : 0),0);
const ce = (p,q) => -p.reduce((s,x,i)=>s + (x ? x*Math.log2(q[i]) : 0),0);
const terms = (p,q) => p.map((x,i)=>x ? x*Math.log2(x/q[i]) : 0);
const sum = xs => xs.reduce((a,b)=>a+b,0);
const forward = sum(terms(P,Q)), reverse = sum(terms(Q,P));
const near = (a,b) => assert.ok(Math.abs(a-b)<1e-12, `${a} != ${b}`);
near(forward, ce(P,Q)-entropy(P));
near(reverse, ce(Q,P)-entropy(Q));
near(forward, 0.5310044064107189);
near(reverse, 0.7369655941662062);
near(sum(terms(P,P)),0);
assert.ok(terms(P,Q)[1]<0 && forward>0 && forward!==reverse);
const facts = {P,Q,unit:'bit',logBase:2,surpriseP:P.map(x=>-Math.log2(x)),surpriseQ:Q.map(x=>-Math.log2(x)),entropyP:entropy(P),crossEntropyPQ:ce(P,Q),forwardKL:forward,reverseKL:reverse,forwardTerms:terms(P,Q),reverseTerms:terms(Q,P),checks:'6 assertions passed',evidence:'Assistant calculation with Node.js, not learner practice'};
fs.writeFileSync(path.join(here,'calculation.json'),JSON.stringify(facts,null,2)+'\n');
const n = x => x.toFixed(4);
const minus = s => String(s).replace(/-/g,'−');

const svg = figure('fig-day12-kl', {
  height:650,
  title:'FIG_901: 同一个 P 权重下，交叉熵减去熵等于 KL',
  desc:'从上到下，十个圆片表示 P 的权重，其中九个 A 和一个 B。左边计算使用 P 的惊讶值，右边计算使用 Q 的惊讶值。两边均乘以 P 的概率再相加。右边交叉熵为一比特，左边熵约为零点四六九零比特，两者之差约为零点五三一零比特。',
}, f => {
  f.rect(1,1,638,648,'paper','panel-edge');
  f.text(20,35,'① 概率：用 10 格表示 P 的权重',{size:23});
  for(let i=0;i<10;i++) {
    f.circle(42+i*60,76,21,i<9?'blue-fill':'paper',i<9?'blue-ink':'ink');
    f.text(42+i*60,83,i<9?'A':'B',{size:21,anchor:'middle'});
  }
  f.text(20,126,'P = [0.9, 0.1]',{size:21});
  f.text(336,126,'Q = [0.5, 0.5]',{size:21});
  for(const x of [20,336]) {
    f.rect(x,149,284,310,'panel','panel-edge');
    f.line(x+14,196,x+270,196,'ink-soft');
    f.line(x+14,281,x+270,281,'ink-soft','5 4');
    f.line(x+14,407,x+270,407,'ink-soft');
  }
  f.text(36,180,'② 按 P 计算惊讶',{size:21,weight:700});
  f.text(352,180,'② 按 Q 计算惊讶',{size:21,weight:700});
  f.text(36,229,'−log₂(0.9) = 0.1520',{size:18});
  f.text(36,262,'−log₂(0.1) = 3.3219',{size:18});
  f.text(352,229,'−log₂(0.5) = 1.0000',{size:18});
  f.text(352,262,'−log₂(0.5) = 1.0000',{size:18});
  f.text(36,314,'③ 都按 P 加权',{size:22,weight:700});
  f.text(352,314,'③ 都按 P 加权',{size:22,weight:700});
  f.text(36,350,'0.9 × 0.1520',{size:21});
  f.text(36,386,'+ 0.1 × 3.3219',{size:21});
  f.text(352,350,'0.9 × 1.0000',{size:21});
  f.text(352,386,'+ 0.1 × 1.0000',{size:21});
  f.text(36,439,'H(P) = 0.4690 bit',{size:19,weight:700});
  f.text(352,439,'H(P,Q) = 1.0000 bit',{size:18,weight:700});
  f.text(20,500,'④ 相减：多出的平均惊讶',{size:25,weight:700});
  f.text(20,543,'KL(P || Q) = H(P,Q) − H(P)',{size:25});
  f.text(20,586,'= 1.0000 − 0.4690 = 0.5310 bit',{size:25,weight:700});
  f.text(20,627,'左边的 P 决定用谁的概率做权重。',{size:22});
});
fs.writeFileSync(path.join(here,'901-kl-ledger.svg'),svg);

const mobile = figure('fig-day12-kl-mobile',{
 height:750,
 title:'FIG_901.M: 从概率到 KL 的四步计算',
 desc:'竖排四步。第一步给定 P 为零点九和零点一，Q 为两个零点五。第二步分别计算每项负对数。第三步均按 P 加权，得到熵零点四六九零比特与交叉熵一比特。第四步交叉熵减熵，得到 KL 为零点五三一零比特。',
},f=>{
 f.rect(1,1,638,748,'paper','panel-edge');
 f.text(24,46,'① 概率',{size:32,weight:700});
 f.text(24,94,'P = [0.9, 0.1]',{size:32});
 f.text(24,139,'Q = [0.5, 0.5]',{size:32});
 f.line(24,164,616,164);
 f.text(24,209,'② 每项惊讶：−log₂(概率)',{size:30,weight:700});
 f.text(24,257,'P: [0.1520, 3.3219]',{size:30});
 f.text(24,302,'Q: [1.0000, 1.0000]',{size:30});
 f.line(24,326,616,326);
 f.text(24,371,'③ 两边都用 P 加权',{size:32,weight:700});
 f.text(24,419,'H(P) = 0.9×0.1520',{size:30});
 f.text(24,461,'       + 0.1×3.3219',{size:30});
 f.text(24,503,'     = 0.4690 bit',{size:30});
 f.text(24,548,'H(P,Q) = 1.0000 bit',{size:30});
 f.line(24,574,616,574);
 f.text(24,620,'④ KL = 交叉熵 − 熵',{size:32,weight:700});
 f.text(24,669,'KL(P || Q) = 0.5310 bit',{size:30,weight:700});
 f.text(24,718,'P 决定权重，Q 决定预测。',{size:29});
});
fs.writeFileSync(path.join(here,'901-m-kl-ledger.svg'),mobile);

const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>从概率到 KL · Day12 Information Theory</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=VT323&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<script>(function(){let t='';try{t=localStorage.getItem('theme')||''}catch(e){}if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;addEventListener('storage',e=>{if(e.key==='theme'&&(e.newValue==='light'||e.newValue==='dark'))document.documentElement.dataset.theme=e.newValue})})()</script>
<style>
:root{--bg:#fafaf5;--bg-surface:#f3f1e8;--ink:#1a1a1a;--ink-soft:#4a4a4a;--rule-soft:rgba(26,26,26,.16);--blueprint:#3553ff;--blueprint-tint:rgba(53,83,255,.08);--m-paper:#fafaf5;--m-panel:#f3f1e8;--m-panel-edge:#e4e1d4;--m-ink:#1a1a1a;--m-ink-soft:#4a4a4a;--m-blue-ink:#2f5d9a;--m-blue-fill:#e6edf6;--font-display:'VT323',ui-monospace,'JetBrains Mono',monospace;--font-body:'Source Serif 4','Source Serif Pro','Iowan Old Style',Georgia,serif;--font-mono:'JetBrains Mono',ui-monospace,'Consolas',monospace}
[data-theme=dark]{--bg:#0a0d1a;--bg-surface:#131830;--ink:#e8e6dc;--ink-soft:#a8a6a0;--rule-soft:rgba(232,230,220,.18);--blueprint:#6b8eff;--blueprint-tint:rgba(107,142,255,.12);--m-paper:#0a0d1a;--m-panel:#121729;--m-panel-edge:#232a45;--m-ink:#e8e6dc;--m-ink-soft:#b4b2aa;--m-blue-ink:#8fb3e8;--m-blue-fill:rgba(110,150,220,.16)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.62 var(--font-body)}main{max-width:1300px;margin:auto;padding:20px 28px}header{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:12px}.eyebrow{font:12px var(--font-mono);color:var(--blueprint);letter-spacing:.08em;margin:0 0 8px}h1{font:400 32px/1.2 var(--font-display);color:var(--blueprint);letter-spacing:.02em;margin:0}button{border:1px solid var(--rule-soft);background:var(--bg-surface);color:var(--ink);font:14px var(--font-mono);padding:8px 12px;min-height:44px;cursor:pointer}button:focus-visible,a:focus-visible{outline:2px solid var(--blueprint);outline-offset:2px}button:hover{border-color:var(--blueprint)}.layout{display:grid;grid-template-columns:minmax(0,640px) minmax(0,1fr);gap:30px;align-items:start}figure{margin:0}.desktop svg{width:100%;height:auto;display:block}.mobile{display:none}.notes{padding-top:4px}.notes h2{font:400 22px/1.3 var(--font-display);color:var(--blueprint);margin:0 0 8px}.notes section{border-bottom:1px solid var(--rule-soft);padding:0 0 16px;margin-bottom:16px}.notes p{margin:0 0 8px}.math{font-family:var(--font-mono);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.result{color:var(--blueprint);font-size:22px}.formula{background:var(--bg-surface);padding:10px 12px;font-size:16px;margin:10px 0}.mini{font-size:15px;color:var(--ink-soft)}table{width:100%;border-collapse:collapse;font-size:16px;margin:10px 0}th,td{text-align:left;padding:7px 4px;border-bottom:1px solid var(--rule-soft)}th{font-weight:500;color:var(--ink-soft)}footer{margin-top:12px;padding-top:10px;border-top:1px solid var(--rule-soft);font-size:12px;line-height:1.5;color:var(--ink-soft);overflow-wrap:anywhere}figcaption{font-size:14px;line-height:1.5;color:var(--ink-soft);padding:10px 0}.skip{position:absolute;left:10px;top:-60px;background:var(--bg);color:var(--ink);padding:12px}.skip:focus{top:10px}.ask{margin-top:8px}.ask p{font-size:14px;color:var(--ink-soft)}@media(max-width:1000px){.layout{display:block}figure{max-width:640px;margin:auto}.notes{margin-top:20px}}@media(max-width:520px){main{padding:16px 16px}body{font-size:16px}header{display:block}header button{margin-top:12px}h1{font-size:26px}.desktop{display:none}.mobile{display:block}.mobile svg{width:100%;height:auto;display:block}.layout{gap:0}.notes{margin-top:12px}.notes h2{font-size:22px}.formula{font-size:14px}.result{font-size:19px}footer{font-size:12px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto;transition:none;animation:none}}
@media(min-width:1001px){main{padding-bottom:4px}}
</style></head><body><a class="skip" href="#main">跳到讲解图</a><main id="main"><header><div><p class="eyebrow">DAY12 · 01/09 · FIG_901</p><h1>KL：预测分布多花了多少信息？</h1></div><button id="theme" type="button">切换明暗</button></header>
<div class="layout"><figure><div class="desktop">${svg}</div><div class="mobile">${mobile}</div><figcaption><strong>同一参考分布下，KL 是交叉熵减去熵。</strong>从上往下读，两边始终使用相同的 P 权重。</figcaption></figure>
<aside class="notes"><section><h2>The big idea · 谁决定平均？</h2><p>把 P 当作参考分布，把 Q 当作要评价的预测。每种结果先算惊讶，再按 <strong>P 的出现概率</strong>做加权平均。</p><p class="mini">图中 10 格只表示 0.9 与 0.1 的权重，不是一次随机抽样的结果。</p></section>
<section id="directions"><h2>交换方向，权重也换了</h2><table><thead><tr><th>方向</th><th>权重</th><th>结果 / bit</th></tr></thead><tbody><tr><td class="math">KL(P || Q)</td><td class="math">[0.9, 0.1]</td><td class="math">${n(forward)}</td></tr><tr><td class="math">KL(Q || P)</td><td class="math">[0.5, 0.5]</td><td class="math">${n(reverse)}</td></tr></tbody></table><p class="formula math">KL(Q || P) = Σ q log₂(q/p)</p></section>
<section><h2>单项可以负，总和不为负</h2><p class="formula math">0.1 log₂(0.1/0.5)<br>= ${minus(n(terms(P,Q)[1]))} bit</p><p>这一项为负，但本例两项相加是 <span class="math">${n(forward)}</span>。对合法概率分布，<span class="math">KL ≥ 0</span>，<span class="math">P = Q</span> 时为零。</p><p class="mini">若某项 p &gt; 0，而 q = 0，该方向的 KL 为无穷大。</p></section>
<p class="mini">这里用 log₂，单位是 bit。换成自然对数 ln，单位就是 nat，方向和结论不变。</p><div class="ask"><button id="ask" type="button" hidden>让老师解释这张图</button><p id="offline">可在聊天中说明你想再看哪一步。</p></div></aside></div>
<footer>课程：phases/01-math-foundations/09-information-theory/docs/en.md。分布来自练习 3，显示值保留四位小数。<br>配色：蓝色标记参考权重，其他内容使用纸面与文字色。助手为本课制作，未经课程作者审阅。数值由助手运行公式核验，不计为学习者练习证据。</footer></main>
<script>document.getElementById('theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};addEventListener('DOMContentLoaded',()=>{if(window.lessonScreen){document.getElementById('ask').hidden=false;document.getElementById('offline').hidden=true;document.getElementById('ask').onclick=()=>window.lessonScreen.send({type:'part',part:'kl-ledger',label:'从概率到 KL 的两本账'})}if(new URL(location.href).searchParams.get('step')==='directions')document.getElementById('directions').scrollIntoView()})</script></body></html>`;
fs.writeFileSync(path.join(here,'index.html'),html);
console.log(JSON.stringify({build:'01-09-kl-blueprint',checks:facts.checks,forward,reverse,outputs:['index.html','901-kl-ledger.svg','901-m-kl-ledger.svg','calculation.json']}));
