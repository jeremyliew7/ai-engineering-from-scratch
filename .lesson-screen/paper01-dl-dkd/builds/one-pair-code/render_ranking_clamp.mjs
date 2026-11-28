import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const body = `
<style>
  .clamp-grid { display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start;margin:14px 0; }
  .clamp-code { padding:12px 16px;background:var(--bg-surface);border:1px solid var(--rule-soft);font-size:.86rem;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere; }
  .clamp-card { padding:10px 14px;border-top:2px solid var(--blueprint);background:var(--bg-surface); }
  .clamp-card p { margin:5px 0; }
  .clamp-table { width:100%;border-collapse:collapse;margin:12px 0;font-size:.94rem; }
  .clamp-table th,.clamp-table td { padding:10px;border:1px solid var(--rule-soft);text-align:center; }
  .clamp-table th { background:var(--bg-surface);font-weight:400; }
  @media(max-width:650px) { .clamp-grid { grid-template-columns:1fr; } .clamp-code { font-size:.75rem; } .clamp-table { font-size:.8rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 排序损失 · 从公式读到 clamp</p>
<h1>clamp(min=0)：把损失的下限设为零</h1>
<div class="batch-feedback">上一题正确：<code>0.2 + 0.5 − 0.6 = 0.1</code>。A 已领先，但分差还没达到要求。</div>
<p>作者的查询到视频排序损失，核心就是下面这一行：</p>
<pre class="clamp-code"><code>t2v_loss = (
    self.config.margin + t2v_neg_scores - t2v_pos_scores
).clamp(min=0)</code></pre>
<div class="clamp-grid">
  <div class="clamp-card"><p><b>先算括号内</b></p><p>margin + 负样本分数 − 正样本分数。</p><p>正样本领先得越多，这个表达式越小。</p></div>
  <div class="clamp-card"><p><b>再应用 clamp</b></p><p>每个结果低于 0，就替换成 0；其余保持原值。</p><p>这正对应公式里的 <code>max(0, ...)</code>。</p></div>
</div>
<p>仍然比较同一条查询的配对视频 A 与不配对视频 B。换一组教学分数，margin 保持不变：</p>
<table class="clamp-table"><thead><tr><th scope="col">情况</th><th scope="col">A：正样本</th><th scope="col">B：负样本</th><th scope="col">margin</th><th scope="col">单项损失</th></tr></thead><tbody><tr><th scope="row">刚才已算过</th><td>0.6</td><td>0.5</td><td>0.2</td><td>0.1</td></tr><tr><th scope="row">现在请你判断</th><td>0.9</td><td>0.5</td><td>0.2</td><td>？</td></tr></tbody></table>
<div class="paper-question"><p><b>两个连在一起的问题：</b>新的单项损失是多少？只看这个三元组的排序项，它还会推动 A 分数继续升高、B 分数继续降低吗？</p></div>
<footer class="paper-footer">分数和 margin 均为教学输入，尚未运行这一排序例子。本页只讨论这个三元组的损失及其梯度，不代表整个训练目标的状态。来源：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L298-L302" target="_blank" rel="noopener">原版排序损失计算</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/31-ranking-clamp.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'first triplet loss correct; inactive ranking term prediction pending' }));
