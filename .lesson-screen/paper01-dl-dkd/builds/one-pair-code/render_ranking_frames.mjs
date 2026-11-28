import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const body = `
<style>
  .rank-grid { display:grid;grid-template-columns:1.25fr 1fr;gap:20px;align-items:center;margin:16px 0; }
  .rank-table { width:100%;border-collapse:collapse; }
  .rank-table th,.rank-table td { padding:10px;border:1px solid var(--rule-soft);text-align:center; }
  .rank-table th { font-weight:400;background:var(--bg-surface); }
  .rank-table td { font-family:var(--font-mono); }
  .rank-flow { border-left:3px solid var(--blueprint);padding:6px 16px;background:var(--bg-surface); }
  .rank-flow p { margin:6px 0; }
  .rank-code { padding:12px 16px;background:var(--bg-surface);border:1px solid var(--rule-soft);font-size:.88rem;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere; }
  .rank-boundary { font-size:.9rem;color:var(--ink-soft);margin:10px 0; }
  @media(max-width:650px) { .rank-grid { grid-template-columns:1fr; } .rank-code { font-size:.77rem; } .rank-table { font-size:.88rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 排序损失 · 接回逐帧分数</p>
<h1>经过 max，梯度先走向哪一帧？</h1>
<div class="batch-feedback">上一题正确：<code>max(0, 0.2 + 0.5 − 0.9) = 0</code>。分差超过 margin，处在损失恒为零的平坦区域，这个排序项的梯度为零。</div>
<p>现在回到有损失的例子。视频分数来自它的<b>最高逐帧匹配分数</b>；我们把两个视频的三帧分数都展开。</p>
<div class="rank-grid">
  <table class="rank-table"><thead><tr><th scope="col">视频</th><th scope="col">第 1 帧</th><th scope="col">第 2 帧</th><th scope="col">第 3 帧</th></tr></thead><tbody><tr><th scope="row">A：正样本</th><td>0.2</td><td>0.6</td><td>0.4</td></tr><tr><th scope="row">B：负样本</th><td>0.5</td><td>0.1</td><td>0.3</td></tr></tbody></table>
  <div class="rank-flow"><p>每个视频沿着帧取 <code>max</code> →</p><p>A 的视频分数：<code>0.6</code></p><p>B 的视频分数：<code>0.5</code></p><p>↓ 送入排序损失</p><p><code>max(0, 0.2 + 0.5 − 0.6) = 0.1</code></p></div>
</div>
<p>把作者的批量计算缩成这一对视频，关键路径就是：</p>
<pre class="rank-code"><code>a_score = a_frames.max()
b_score = b_frames.max()
loss = (0.2 + b_score - a_score).clamp(min=0)</code></pre>
<p>反向传播沿着 <code>loss → 视频分数 → 逐帧分数</code> 这条路径返回。先把表中的六个分数当作独立变量，各视频的最大值都没有并列。</p>
<div class="paper-question"><p><b>请预测：</b>只看这个排序项，它会直接推动 A 的哪一帧分数、B 的哪一帧分数？分别是升高还是降低？按“第 1 / 2 / 3 帧”回答即可。</p></div>
<p class="rank-boundary">这里分析损失对逐帧分数的直接梯度。真实网络更新共享参数后，其他帧的分数也可能随之变化。</p>
<footer class="paper-footer">分数与 margin 为教学输入；代码是简化示意。本例尚未运行。来源：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L199-L220" target="_blank" rel="noopener">逐帧分数取最大值</a>、<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L298-L302" target="_blank" rel="noopener">排序损失</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/32-ranking-frame-gradients.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'inactive ranking term answered; direct frame gradient prediction pending' }));
