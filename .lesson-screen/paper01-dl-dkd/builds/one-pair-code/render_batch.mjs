import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../figure2-guide/screen.template.html'), 'utf8').split('</style>')[0] + '</style>';
// Constructed teaching inputs; these are not outputs from a trained model.
const oneQuery = [[0.6, 0.2], [0.8, 0.9], [1.0, 0.4]];
const rows = oneQuery.map((row, i) => `<tr><th scope="row">${i}</th><td>${row[0].toFixed(1)}</td><td>${row[1].toFixed(1)}</td></tr>`).join('');
const body = `
<style>
  .batch-feedback { padding:8px 14px;border-left:3px solid var(--blueprint);background:var(--blueprint-tint);margin:10px 0; }
  .batch-shape { padding:10px 16px;border:1px solid var(--blueprint);margin:12px 0;background:var(--bg-surface); }
  .batch-shape p { margin:3px 0; }
  .batch-grid { display:grid;grid-template-columns:1fr 1.1fr;gap:20px;margin:14px 0;align-items:start; }
  .batch-table { width:100%;border-collapse:collapse; }
  .batch-table caption { text-align:left;padding:4px 0 10px; }
  .batch-table th,.batch-table td { border:1px solid var(--rule-soft);padding:10px 14px;text-align:center; }
  .batch-table th { background:var(--bg-surface);font-weight:400; }
  .batch-table td { font-family:var(--font-mono); }
  .batch-code { padding:12px 16px;background:var(--bg-surface);border:1px solid var(--rule-soft);font-size:.9rem;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere; }
  .batch-card p { margin:6px 0; }
  .batch-detail { font-size:.9rem;color:var(--ink-soft); }
  @media(max-width:650px) { .batch-grid { grid-template-columns:1fr; } .batch-code { font-size:.8rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 代码索引 · 先增加一个视频</p>
<h1>一条查询，怎样选中配对视频？</h1>
<div class="batch-feedback">上一题正确：clip_score 接收逐帧分数。单个最高分无法保留所有帧之间的匹配差异。</div>
<p>现在把例子扩成 <b>1 条查询、2 个视频、每个视频 3 帧</b>。这里所有帧都有效，暂时不处理补齐。</p>
<div class="batch-shape"><p>作者的逐帧分数按 <code>x[查询编号, 帧编号, 视频编号]</code> 存放。</p><p>因此本例形状是 <code>(1, 3, 2)</code>：查询 × 帧 × 视频。编号从 0 开始。</p></div>
<div class="batch-grid">
  <table class="batch-table"><caption>取出查询 0 后的分数表：<code>x[0]</code></caption><thead><tr><th scope="col">帧编号</th><th scope="col">视频 0</th><th scope="col">视频 1</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="batch-card">
    <p>数据标注：这条查询与 <b>视频 1</b> 配对。</p>
    <pre class="batch-code"><code>query_labels = [1]

idx = 0
label = query_labels[idx]
p = x[idx, :, label]</code></pre>
    <p><code>idx</code>：当前处理哪条查询。</p>
    <p><code>label</code>：标注中与它配对的视频编号。</p>
    <p><code>:</code>：保留这段视频的所有帧。</p>
  </div>
</div>
<p class="batch-detail">配对关系来自训练数据。即使模型目前给别的视频更高分，也不会因此改变这个 label。</p>
<div class="paper-question"><p><b>现在只读最后一行：</b><code>p</code> 会取出哪三个数？按帧顺序写出来即可。</p></div>
<footer class="paper-footer">表中是构造的教学分数，未经模型推理。为单独练习索引，本页使用 <code>:</code> 保留全部有效帧；原蒸馏代码中的 <code>:m</code> 会在下一步加入。来源：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L199-L220" target="_blank" rel="noopener">分数的三个轴</a>、<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model_components.py#L79-L97" target="_blank" rel="noopener">配对视频选择</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/23-select-paired-video.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, shape: [1, 3, 2], status: 'prediction pending' }));
