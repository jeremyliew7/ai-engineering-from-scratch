import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const body = `
<style>
  .lse-grid { display:grid;grid-template-columns:1fr 1fr;gap:20px;margin:14px 0;align-items:start; }
  .lse-card { padding:10px 14px;border-top:2px solid var(--blueprint);background:var(--bg-surface); }
  .lse-card p { margin:6px 0; }
  .lse-formula { margin:12px 0;padding:10px 16px;border-left:3px solid var(--blueprint); }
  .lse-formula p { margin:4px 0; }
  .lse-code { margin:10px 0;padding:10px 16px;background:var(--bg-surface);border:1px solid var(--rule-soft);font-size:.86rem;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere; }
  .lse-detail { font-size:.88rem;color:var(--ink-soft); }
  @media(max-width:650px) { .lse-grid { grid-template-columns:1fr; } .lse-code { font-size:.76rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · InfoNCE · 从负对数概率到代码</p>
<h1>logsumexp：为什么最终是两项相减？</h1>
<div class="batch-feedback">上一题正确：B 从 1.0 升到 1.8 后，A 的分子不变、分母增大。A 的概率约从 <code>0.665 → 0.512</code>，损失约从 <code>0.408 → 0.670</code>。</div>
<p>沿用新分数 <code>[2.0, 1.8, 0.0]</code>，A 是正样本。把对数里的除法拆开：</p>
<div class="lse-formula"><p><code>L = −ln[e<sup>2</sup> / (e<sup>2</sup> + e<sup>1.8</sup> + e<sup>0</sup>)]</code></p><p><code>　= ln(e<sup>2</sup> + e<sup>1.8</sup> + e<sup>0</sup>) − ln(e<sup>2</sup>)</code></p><p><code>　= logsumexp([2.0, 1.8, 0.0]) − 2.0</code></p></div>
<div class="lse-grid">
  <div class="lse-card"><p><b>logsumexp 在算什么</b></p><p>数学含义：对每个分数取指数 → 加起来 → 取自然对数。</p><p>本例：<code>logsumexp ≈ 2.670</code>。</p></div>
  <div class="lse-card"><p><b>为什么减去 2.0</b></p><p>分子是正样本的 <code>e²</code>，而 <code>ln(e²) = 2.0</code>。</p><p>所以损失：<code>2.670 − 2.0 ≈ 0.670</code>。</p></div>
</div>
<p>把作者的“查询找视频”部分缩成一条查询，等价的简化写法是：</p>
<pre class="lse-code"><code>scores = torch.tensor([2.0, 1.8, 0.0])  # A、B、C
positive_index = 0                      # 数据标注：A 配对
log_denom = torch.logsumexp(scores, dim=0)
loss = log_denom - scores[positive_index]</code></pre>
<p class="lse-detail">原代码的 <code>t2v_denominator</code> 对应这里的 <code>log_denom</code>；每条查询只有一个配对视频，因此 <code>t2v_nominator</code> 等于对应的正样本分数。原代码沿二维分数表的 <code>dim=1</code> 处理候选视频，这里用一维向量的 <code>dim=0</code>。</p>
<div class="paper-question"><p><b>换一条教学样本：</b>三个分数仍为 <code>[2.0, 1.8, 0.0]</code>，但数据标注 B 才是配对视频，因此 <code>positive_index = 1</code>。最后一行会减去哪个分数？损失大约是多少？</p></div>
<footer class="paper-footer">数字为教学构造并经算术核对，尚未运行本例。这里只讨论单条查询、单个正样本，未加入反向检索项与外部权重。来源：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model_components.py#L315-L329" target="_blank" rel="noopener">作者的正样本选择、logsumexp 与两方向损失</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/35-infonce-logsumexp.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'negative-score prediction correct; positive index and logsumexp prediction pending' }));
