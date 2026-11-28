import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const body = `
<style>
  .nce-axes { display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:12px 0; }
  .nce-axis { padding:8px 14px;border-top:2px solid var(--blueprint);background:var(--bg-surface); }
  .nce-axis p { margin:3px 0; }
  .nce-grid { display:grid;grid-template-columns:1.05fr 1fr;gap:20px;align-items:center;margin:14px 0; }
  .nce-table { width:100%;border-collapse:collapse; }
  .nce-table th,.nce-table td { border:1px solid var(--rule-soft);padding:10px 12px;text-align:center; }
  .nce-table th { font-weight:400;background:var(--bg-surface); }
  .nce-table td { font-family:var(--font-mono); }
  .nce-formula { border-left:3px solid var(--blueprint);padding:6px 14px; }
  .nce-formula p { margin:7px 0; }
  .nce-code { padding:10px 16px;background:var(--bg-surface);border:1px solid var(--rule-soft);font-size:.86rem;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere; }
  .nce-detail { font-size:.88rem;color:var(--ink-soft);margin:8px 0; }
  @media(max-width:650px) { .nce-axes,.nce-grid { grid-template-columns:1fr; } .nce-code { font-size:.76rem; } .nce-table { font-size:.85rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · InfoNCE · 先看查询找视频</p>
<h1>InfoNCE：让配对视频从候选中胜出</h1>
<div class="batch-feedback">上一题正确：两种学生结果的最高分相同，这个排序项区分不了；学生②的逐帧分布更接近老师。</div>
<div class="nce-axes">
  <div class="nce-axis"><p><b>刚才的蒸馏</b></p><p>在<b>同一个视频的不同帧</b>之间算概率。</p></div>
  <div class="nce-axis"><p><b>现在的 InfoNCE</b></p><p>在<b>同一条查询的候选视频</b>之间算概率。</p></div>
</div>
<p>训练数据标注这条查询与 A 配对，B、C 是负样本。各视频内部已经取过帧分数的最大值，现在比较三个视频分数：</p>
<div class="nce-grid">
  <table class="nce-table"><thead><tr><th scope="col">候选视频</th><th scope="col">视频分数</th><th scope="col">softmax 概率</th></tr></thead><tbody><tr><th scope="row">A：正样本</th><td>2.0</td><td>0.665</td></tr><tr><th scope="row">B：负样本</th><td>1.0</td><td>0.245</td></tr><tr><th scope="row">C：负样本</th><td>0.0</td><td>0.090</td></tr></tbody></table>
  <div class="nce-formula"><p>配对视频 A 的概率：</p><p><code>P(A) = e² / (e² + e¹ + e⁰)</code></p><p>这条查询的损失：</p><p><code>L = −ln P(A) ≈ 0.408</code></p><p>A 的概率越接近 1，这个损失越接近 0。</p></div>
</div>
<p class="nce-detail">作者的这条损失使用未归一化点积形成的视频分数，所以分数可以大于 1。先看单条查询的这一项；完整实现还包括视频找查询的方向。</p>
<pre class="nce-code"><code># 与单条查询这一项等价的简化示意
scores = torch.tensor([2.0, 1.0, 0.0])  # A、B、C
log_probs = F.log_softmax(scores, dim=0)
loss = -log_probs[0]                  # 数据标注：A 配对</code></pre>
<div class="paper-question"><p><b>请预测：</b>A 仍为 <code>2.0</code>，C 仍为 <code>0.0</code>，只把负样本 B 从 <code>1.0</code> 提高到 <code>1.8</code>。A 的 softmax 概率会升高还是降低？这条查询的损失呢？无需手算指数。</p></div>
<footer class="paper-footer">教学构造的三个视频分数；softmax 与损失经算术核对，未运行模型。这里只展示未乘外部权重的单项损失。来源：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L223-L241" target="_blank" rel="noopener">未归一化视频分数</a>、<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model_components.py#L306-L331" target="_blank" rel="noopener">原版 InfoNCE 实现</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/34-infonce-candidates.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'ranking and KD distinction correct; InfoNCE negative-score prediction pending' }));
