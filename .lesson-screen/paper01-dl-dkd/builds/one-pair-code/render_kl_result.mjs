import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
// Actual output read from the learner's app terminal after 02_masked_distillation.py.
const observed = `p (student scores) = tensor([0.2000, 0.9000])
q (teacher scores) = tensor([0.8000, 0.4000])
S (student probs) = tensor([0.0293, 0.9707])
T (teacher probs) = tensor([0.8808, 0.1192])
KL loss = 2.747205972671509`;
const body = `
<style>
  .result-grid { display:grid;grid-template-columns:1.2fr 1fr;gap:20px;align-items:start;margin:12px 0; }
  .result-grid .batch-code { margin:0;font-size:.82rem; }
  .result-grid .batch-table th,.result-grid .batch-table td { padding:8px 10px; }
  .update-box { padding:12px 16px;margin:12px 0;border:1px solid var(--blueprint);background:var(--bg-surface); }
  .update-box p { margin:5px 0; }
  .update-box pre { font-size:.9rem;white-space:pre-wrap;overflow-wrap:anywhere; }
  @media(max-width:650px) { .result-grid { grid-template-columns:1fr; } .result-grid .batch-code { font-size:.73rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 已核对运行结果 · 下一步：梯度</p>
<h1>损失算出来了，学生怎样改变？</h1>
<p>第二个练习运行成功：选帧、温度缩放、分布与 KL 计算已经串起来。</p>
<div class="result-grid">
  <pre class="batch-code"><code>${observed}</code></pre>
  <div>
    <table class="batch-table"><caption>两个有效帧的匹配权重</caption><thead><tr><th scope="col">帧编号</th><th scope="col">学生 S</th><th scope="col">老师 T</th></tr></thead><tbody><tr><th scope="row">0</th><td>2.93%</td><td>88.08%</td></tr><tr><th scope="row">1</th><td>97.07%</td><td>11.92%</td></tr></tbody></table>
    <p>两组概率各自加起来约为 1，但偏向不同帧，所以 KL 大于 0。</p>
  </div>
</div>
<p>程序目前计算并打印损失，还没有反向传播或参数更新。接下来先观察梯度的方向。</p>
<div class="update-box">
  <p><b>先把两个学生分数当成可调的数</b></p>
  <p><code>p = [0.2, 0.9]</code>，老师保持固定。用下面的梯度下降规则调整学生分数，学习率取正数：</p>
  <pre><code>new_score = old_score - learning_rate * gradient</code></pre>
  <p>目标是让学生的匹配分布接近老师的匹配分布。</p>
</div>
<div class="paper-question"><p><b>运行反向传播之前，先预测方向：</b>这两个学生分数的梯度，分别应该是正数还是负数？</p><p>按 <code>p[0]</code>、<code>p[1]</code> 的顺序回答，结合上面的减法解释即可。</p></div>
<footer class="paper-footer">终端输出来自学习者运行的教学例子；百分比按终端显示值换算。下一步用直接调整分数的小例子观察梯度，真实 DL-DKD 的优化器更新学生网络参数，分数随网络输出变化。梯度尚未运行核验。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/26-kl-output-and-gradient.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'KL output verified; gradient prediction pending' }));
