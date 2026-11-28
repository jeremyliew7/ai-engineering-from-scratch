import {figure} from './figure-kit.mjs';
import {writeFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {fileURLToPath} from 'node:url';
const dir = fileURLToPath(new URL('.', import.meta.url));
const x=[3,1], R=[[0,-1],[1,0]], b=[1,0];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const y=R.map(row=>dot(row,x));
const p=b.map(v=>v*dot(y,b)/dot(b,b));
const residual=y.map((v,i)=>v-p[i]);
assert.deepEqual(y,[-1,3]); assert.ok(p[0]===-1 && p[1]===0);
assert.equal(dot(residual,b),0); assert.equal(dot(x,x),dot(y,y));
writeFileSync(dir+'evidence.json',JSON.stringify({x,R,y,b,p,residual,orthogonal:dot(residual,b)===0,rotationPreservesLength:dot(x,x)===dot(y,y)},null,2));
const svg=figure('fig-linear-flow',{height:520,title:'向量、旋转与投影',desc:'从上到下阅读。输入向量 x 等于 [3,1]，经九十度逆时针旋转矩阵 R 变成 y 等于 [-1,3]。将 y 投影到横轴方向 b 等于 [1,0]，得到 p 等于 [-1,0]，残差为 [0,3]。旋转保留长度，投影删除与横轴正交的分量。'},f=>{
  f.kicker(24,16,'01 / 01   LINEAR ALGEBRA');
  const rows=[{cy:90,title:'1  输入向量',formula:'x = [3, 1]',note:'坐标给出一个方向和长度',v:x}, {cy:250,title:'2  矩阵变换',formula:'y = R x = [-1, 3]',note:'R = [[0,-1], [1,0]]',v:y},{cy:410,title:'3  向量投影',formula:'p = [-1, 0]',note:'b = [1,0]; residual = [0,3]',v:p}];
  for(const row of rows){
    const ox=115, oy=row.cy+30,s=19;
    f.line(ox-45,oy,ox+78,oy); f.line(ox,oy+9,ox,oy-68);
    f.text(ox+82,oy+4,'x',{size:11,hue:'ink-mute'});
    f.text(ox-3,oy-74,'y',{size:11,hue:'ink-mute'});
    f.arrow([ox,oy],[ox+s*row.v[0],oy-s*row.v[1]],{style:'model'});
    f.text(ox-7,oy+18,'0',{size:11,hue:'ink-mute'});
    f.text(24,row.cy-55,row.title,{size:18,weight:700});
    f.text(250,row.cy-10,row.formula,{size:22,weight:700});
    f.text(250,row.cy+17,row.note,{size:18});
    if(row.cy===90)f.text(250,row.cy+41,'长度 = sqrt(10)',{size:18,hue:'ink-soft'});
    if(row.cy===250)f.text(250,row.cy+41,'逆时针旋转 90°，长度不变',{size:18,hue:'ink-soft'});
    if(row.cy===410)f.text(250,row.cy+41,'保留横轴分量，舍去垂直分量',{size:18,hue:'ink-soft'});
  }
  f.arrow([320,151],[320,186],{style:'model'});
  f.arrow([320,311],[320,346],{style:'model'});
  f.text(24,498,'实线紫红箭头：计算及其结果向量',{size:11,hue:'plum'});
});
writeFileSync(dir+'figure.svg',svg);
const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>向量 → 矩阵变换 → 投影</title><style>
:root{--m-paper:#fafaf5;--m-panel:#f3f1e8;--m-ink:#1a1a1a;--m-ink-soft:#4a4a4a;--m-ink-mute:#6f6f6a;--m-plum-ink:#8a3d72;--m-panel-edge:#e4e1d4} [data-theme=dark]{--m-paper:#0a0d1a;--m-panel:#121729;--m-ink:#e8e6dc;--m-ink-soft:#b4b2aa;--m-ink-mute:#8a8882;--m-plum-ink:#e29ccb;--m-panel-edge:#232a45}*{box-sizing:border-box}body{margin:0;background:var(--m-paper);color:var(--m-ink);font-family:"Source Serif 4",Georgia,"Microsoft YaHei",serif}main{max-width:1040px;margin:24px auto;padding:0 24px}h1{font-size:26px;margin:8px 0}p{line-height:1.6;margin:8px 0}.eyebrow,small{font-size:12px;color:var(--m-ink-soft)}.layout{display:grid;grid-template-columns:minmax(0,640px) 1fr;gap:28px;align-items:center}figure{margin:0;background:var(--m-panel);border:1px solid var(--m-panel-edge)}svg{display:block;width:100%;height:auto}aside p{font-size:16px}.note{font-size:12px;overflow-wrap:anywhere;color:var(--m-ink-soft)}button{padding:9px;background:var(--m-panel);border:1px solid var(--m-panel-edge);color:var(--m-ink);cursor:pointer}@media(max-width:700px){main{margin:16px auto;padding:0 12px}.layout{grid-template-columns:1fr;gap:10px}h1{font-size:22px}aside p{font-size:18px}}
</style></head><body><main><p class="eyebrow">DAY9 · 01/01 · 线性代数直觉</p><h1>向量 → 矩阵变换 → 投影</h1><p><b>The big idea：</b>旋转改变方向，投影只保留指定方向的分量。</p><div class="layout"><figure>${svg}</figure><aside><p><b>从上到下读。</b><br>每一步的输出成为下一步的输入。</p><p>旋转：<br>[3, 1] → [-1, 3]</p><p>投影：<br>[-1, 3] → [-1, 0]</p><p>残差：<br>[-1, 3] − [-1, 0] = [0, 3]</p><p class="note">组合例子由导师构造，数值由 build.mjs 实际计算并通过断言核对。紫红色表示计算；向量按相同尺度绘制。</p><button id="ask">请讲解这张图</button><p id="offline" class="note" hidden>离线阅读时，请回到聊天提问。</p></aside></div><p class="note"><b>旋转保持长度，投影保留横轴分量。</b> 从上到下阅读。来源：本课旋转示例与投影公式。</p><p class="note">phases/01-math-foundations/01-linear-algebra-intuition/docs/en.md<br>本图由你的导师为本课制作，未经课程作者审核。</p></main><script>
function setTheme(){let t;try{t=localStorage.theme}catch{}document.documentElement.dataset.theme=t==='dark'||t==='light'?t:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}setTheme();addEventListener('storage',setTheme);document.querySelector('#ask').onclick=()=>{if(window.lessonScreen)window.lessonScreen.send({type:'part',part:'linear-flow',label:'向量、矩阵变换与投影'});else document.querySelector('#offline').hidden=false};
</script></body></html>`;
writeFileSync(dir+'index.html',html);
console.log(JSON.stringify({checks:4,y,p,svgBytes:Buffer.byteLength(svg),output:dir+'index.html'}));
