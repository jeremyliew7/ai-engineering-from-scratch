import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const h = [[1, 0], [0, 2], [2, 2]];
const previousWeights = [0.2, 0.3, 0.5];
const previousQuery = [0, 1].map(j => h.reduce((sum, row, i) => sum + previousWeights[i] * row[j], 0));
const scorer = [1, 0];
const scores = h.map(row => row.reduce((sum, value, j) => sum + scorer[j] * value, 0));
const exp = scores.map(score => Math.exp(score - Math.max(...scores)));
const denominator = exp.reduce((sum, value) => sum + value, 0);
const weights = exp.map(value => value / denominator);
writeFileSync(resolve(dir, 'values.json'), JSON.stringify({ kind: 'teaching calculations, not a model run', h, previousWeights, previousQuery, scorer, scores, weights }, null, 2) + '\n');
const shared = readFileSync(resolve(dir, '../figure2-guide/screen.template.html'), 'utf8').split('</style>')[0] + '</style>';
const rows = h.map((row, i) => `<tr><td>词元 ${i+1}</td><td>[${row.join(', ')}]</td><td>${scores[i]}</td><td>${weights[i].toFixed(3)}</td></tr>`).join('');
const body = `
<style>
  .weight-feedback { padding: 8px 14px; border-left: 3px solid var(--blueprint); background: var(--blueprint-tint); }
  .weight-feedback p { margin: 3px 0; }
  .weight-equation { color: var(--blueprint); font-size: 1.25rem; }
  .weight-table { width: 100%; border-collapse: collapse; margin: 8px 0 12px; }
  .weight-table th, .weight-table td { padding: 9px 14px; text-align: left; border-bottom: 1px solid var(--rule-soft); }
  .weight-table th { font-weight: 600; background: var(--bg-surface); }
  .weight-table td:not(:first-child) { font-family: 'JetBrains Mono', monospace; }
  .weight-note { font-size: .88rem; color: var(--ink-soft); }
  .paper-code pre { white-space: pre-wrap; overflow-wrap: anywhere; }
  @media (max-width:650px) { .weight-table { font-size: .85rem; } .weight-table th, .weight-table td { padding: 7px 5px; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · Attention · 词元权重的来源</p>
<h1>训练学会打分，再由分数算权重</h1>
<div class="weight-feedback"><p>上一题算对：0.2×0 + 0.3×2 + 0.5×2 = ${previousQuery[1].toFixed(1)}，整句向量 q = [${previousQuery.map(v=>v.toFixed(1)).join(', ')}]。</p></div>
<div class="paper-steps">
  <div class="paper-step"><p><b>① 每个词元得到一个分数</b></p><p class="detail">同一个 FC 给各词元打分：eᵢ = uᵀhᵢ。u 是可训练参数，这里的官方实现没有偏置。</p></div>
  <div class="paper-step"><p><b>② softmax 变成权重</b></p><p class="detail">αᵢ = exp(eᵢ) / Σⱼ exp(eⱼ)。在有效词元之间归一化，各权重相加为 1。</p></div>
  <div class="paper-step"><p><b>③ 汇总后参与检索</b></p><p class="detail">q = Σᵢ αᵢhᵢ。查询向量参与视频匹配；训练损失的梯度沿这条路径传回，更新打分 FC 和前面的可训练模块。</p></div>
</div>
<p><b>演示打分：</b>沿用三个词元向量，这次指定打分参数 u = [1, 0]，实际计算对应权重。</p>
<table class="weight-table"><thead><tr><th>词元</th><th>特征 hᵢ</th><th>分数 eᵢ</th><th>softmax 权重 αᵢ</th></tr></thead><tbody>${rows}</tbody></table>
<p class="weight-note">这组演示参数产生的是一组新权重；上一题的 [0.2, 0.3, 0.5] 用于练习加权汇总。</p>
<p class="weight-equation">训练保存打分器参数 u；词元权重 α 是根据当前输入算出来的。</p>
<div class="paper-question"><p>训练结束并冻结参数后，换一句查询，词元权重还有可能变化吗？为什么？</p></div>
<details class="paper-code"><summary>对照官方代码：这个打分器就是一个 FC</summary>
<pre><code>self.B_modular_vector_mapping = nn.Linear(
    config.B_hidden_size, out_features=1, bias=False
)</code></pre>
<p>输入一个词元的特征，输出一个分数。<code>get_modularized_queries</code> 对各词元调用这个模块，再使用 <code>softmax</code> 和加权求和。</p>
<p><code>loss.backward()</code> 计算这些参数的梯度；<code>optimizer.step()</code> 根据梯度更新参数。</p>
</details>
<footer class="paper-footer">来源：ICCV 原版 <a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L44" target="_blank" rel="noopener">打分模块定义</a>、<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L183-L196" target="_blank" rel="noopener">词元权重与汇总</a>。数值由教学脚本计算，权重保留三位小数。</footer>
`;
const screen = resolve(dir, '../../screens/12-query-weights.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, previousQuery, scores, weights }));
