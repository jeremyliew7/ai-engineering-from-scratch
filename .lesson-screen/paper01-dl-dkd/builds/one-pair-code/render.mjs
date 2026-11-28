import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const beta = 0.3;
const a = (1-beta)*0.8+beta*0.6;
const b = (1-beta)*0.6+beta*0.9;
writeFileSync(resolve(dir, 'previous-answer.json'), JSON.stringify({ candidate_A: a, candidate_B: b, first: a>b?'A':'B' }, null, 2)+'\n');
const snippet = `import torch
import torch.nn.functional as F

frames = torch.tensor([
    [1.0, 0.0],
    [0.0, 1.0],
    [0.6, 0.8],
])
query = torch.tensor([1.2, 1.6])

frames = F.normalize(frames, dim=-1)
query = F.normalize(query, dim=-1)

frame_scores = frames @ query
video_score = frame_scores.max()`;
writeFileSync(resolve(dir, 'one_pair.py'), snippet+'\n');
const code = snippet.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const shared = readFileSync(resolve(dir, '../figure2-guide/screen.template.html'), 'utf8').split('</style>')[0]+'</style>';
const crop = 'data:image/png;base64,'+readFileSync(resolve(dir,'../figure2-guide/student-matching.png')).toString('base64');
const body = `
<style>
  .pair-feedback { padding:8px 14px;background:var(--blueprint-tint);border-left:3px solid var(--blueprint);margin:10px 0; }
  .pair-grid { display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:18px;margin:12px 0; }
  .pair-code { margin:0;padding:14px 18px;border:1px solid var(--rule-soft);background:var(--bg-surface);font-size:.95rem;line-height:1.55;white-space:pre-wrap; }
  .pair-card { border-top:2px solid var(--blueprint);padding:8px 12px;background:var(--bg-surface);margin:8px 0; }
  .pair-card p { margin:4px 0; }
  .pair-card:first-child { margin-top:0; }
  .pair-figure { margin:0 0 10px; }
  .pair-figure img { display:block;width:min(100%,270px);height:auto;margin:auto; }
  .pair-figure figcaption { font-size:.78rem;color:var(--ink-soft);margin:5px 0; }
  .pair-detail { font-size:.94rem; }
  @media(max-width:650px) { .pair-grid { grid-template-columns:1fr; } .pair-code { font-size:.82rem;padding:12px; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 从框架读到代码 · 一段视频、一句查询</p>
<h1>两种输出：逐帧分数与视频分数</h1>
<div class="pair-feedback">上一题算对：视频 B 得分 ${b.toFixed(2)}，视频 A 得分 ${a.toFixed(2)}，A 排在前面。</div>
<p>固定一个分支，只看一段视频和一句查询。下面是官方相似度计算的单视频等价写法。</p>
<div class="pair-grid">
  <pre class="pair-code"><code>${code}</code></pre>
  <div>
    <figure class="pair-figure"><img src="${crop}" alt="原图中的学生逐帧特征、查询特征与余弦相似度圆圈。"/><figcaption>对应原图中帧特征与查询特征汇合的圆圈。</figcaption></figure>
    <div class="pair-card"><p><b>先认输入</b></p><p class="pair-detail"><code>frames</code> 的形状是 (3, 2)：3 帧，每帧 2 个特征数。<code>query</code> 的形状是 (2,)：整句的一个特征向量。</p></div>
    <div class="pair-card"><p><b>再认运算</b></p><p class="pair-detail"><code>dim=-1</code> 沿特征这一维单位化；<code>@</code> 让矩阵的每一行与查询向量做点积；<code>.max()</code> 取最大值。</p></div>
  </div>
</div>
<div class="paper-question"><p>读最后两行：<code>frame_scores</code> 和 <code>video_score</code> 分别包含几个数？要做“逐帧分布蒸馏”，应该使用哪一个？</p></div>
<footer class="paper-footer">对应 <a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L209-L220" target="_blank" rel="noopener">官方归一化、相似度与取最大值</a>。官方实现还处理批量维度和有效帧遮罩；本页先预测单视频版本，尚未执行这段 PyTorch 代码。</footer>
`;
const screen=resolve(dir,'../../screens/20-one-pair-code.html');
writeFileSync(screen,shared+body);
console.log(JSON.stringify({screen,previous_answer:{a,b},code_status:'written for reading; not executed'}));
