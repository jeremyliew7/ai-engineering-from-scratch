import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const body = `
<style>
  .idx-grid { display:grid;grid-template-columns:1.1fr 1fr;gap:20px;margin:14px 0;align-items:center; }
  .idx-table { width:100%;border-collapse:collapse; }
  .idx-table th,.idx-table td { border:1px solid var(--rule-soft);padding:12px;text-align:center; }
  .idx-table th { font-weight:400;background:var(--bg-surface); }
  .idx-table td { font-family:var(--font-mono); }
  .idx-card { border-left:3px solid var(--blueprint);padding:8px 14px;background:var(--bg-surface); }
  .idx-card p { margin:5px 0; }
  .idx-code { padding:12px 16px;background:var(--bg-surface);border:1px solid var(--rule-soft);font-size:.86rem;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere; }
  .idx-pairs { display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:12px 0; }
  .idx-pair { padding:8px 14px;border-top:2px solid var(--blueprint);background:var(--bg-surface); }
  .idx-pair p { margin:4px 0; }
  .idx-detail { font-size:.88rem;color:var(--ink-soft); }
  @media(max-width:650px) { .idx-grid,.idx-pairs { grid-template-columns:1fr; } .idx-code { font-size:.76rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · InfoNCE · 批量选择正样本</p>
<h1>两条查询，怎样各自选中正样本？</h1>
<div class="batch-feedback">上一题正确：B 是标注的正样本，就减去 B 的分数 <code>1.8</code>，损失约为 <code>2.670 − 1.8 = 0.870</code>。</div>
<p>换成一个新的 batch：<b>2 条查询、2 个候选视频</b>。分数表 <code>q2ctx_scores</code> 的形状是 <code>(2, 2)</code>，行表示查询，列表示视频。</p>
<div class="idx-grid">
  <table class="idx-table"><thead><tr><th scope="col">q2ctx_scores</th><th scope="col">视频 0：A</th><th scope="col">视频 1：B</th></tr></thead><tbody><tr><th scope="row">查询 0</th><td>2.0</td><td>1.8</td></tr><tr><th scope="row">查询 1</th><td>1.5</td><td>0.4</td></tr></tbody></table>
  <div class="idx-card"><p>数据标注：<code>labels = [1, 0]</code></p><p>查询 0 → 视频 1（B）</p><p>查询 1 → 视频 0（A）</p><p>每条查询的正样本列由标注决定。</p></div>
</div>
<p>作者用下面三行，一次取出所有查询的正样本分数：</p>
<pre class="idx-code"><code>query_bsz = q2ctx_scores.shape[0]
diagnoal = torch.arange(query_bsz).to(q2ctx_scores.device)
t2v_nominator = q2ctx_scores[diagnoal, labels]</code></pre>
<p><code>torch.arange(2)</code> 得到行号 <code>[0, 1]</code>。最后一行把行号与 <code>labels</code> 中的列号<b>逐项配对</b>：</p>
<div class="idx-pairs">
  <div class="idx-pair"><p>第 1 对：行号 <code>0</code> ＋ 列号 <code>1</code></p><p>选取 <code>q2ctx_scores[0, 1]</code></p></div>
  <div class="idx-pair"><p>第 2 对：行号 <code>1</code> ＋ 列号 <code>0</code></p><p>选取 <code>q2ctx_scores[1, 0]</code></p></div>
</div>
<p class="idx-detail"><code>diagnoal</code> 沿用作者的变量名，内容是查询行号；<code>.to(q2ctx_scores.device)</code> 把行号张量放到与分数表相同的设备上。</p>
<div class="paper-question"><p><b>请读出结果：</b><code>t2v_nominator</code> 会得到哪两个数？按查询 0、查询 1 的顺序写出来。</p></div>
<footer class="paper-footer">分数与配对关系为教学构造，尚未运行本例。本页停在正样本选择，后续再计算每行的 logsumexp 与平均损失。来源：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model_components.py#L313-L319" target="_blank" rel="noopener">原版批量索引</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/36-infonce-batch-index.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'positive score and loss answered; paired batch indexing prediction pending' }));
