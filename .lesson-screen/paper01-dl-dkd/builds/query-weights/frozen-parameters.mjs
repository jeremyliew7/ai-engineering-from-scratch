import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const u = [1, 0];
const inputs = [[[1, 0], [0, 2], [2, 2]], [[2, 0], [1, 2], [0, 2]]];
const examples = inputs.map(h => {
  const scores = h.map(row => row.reduce((sum, x, j) => sum + u[j] * x, 0));
  const exp = scores.map(x => Math.exp(x - Math.max(...scores)));
  const denominator = exp.reduce((sum, x) => sum + x, 0);
  return { h, scores, weights: exp.map(x => x / denominator) };
});
writeFileSync(resolve(dir, 'frozen-values.json'), JSON.stringify({ kind: 'teaching calculations', fixed_parameter: u, examples }, null, 2) + '\n');
const shared = readFileSync(resolve(dir, '../figure2-guide/screen.template.html'), 'utf8').split('</style>')[0] + '</style>';
const cards = examples.map((example, i) => `<section class="fixed-card"><h2>输入 ${i === 0 ? 'A' : 'B'}</h2><p>同一个打分参数 u = [1, 0]</p>${example.h.map((h, j) => `<p class="fixed-number">h${j+1} = [${h.join(', ')}]；分数 = ${example.scores[j]}</p>`).join('')}<p class="fixed-result">softmax 权重<br>[${example.weights.map(x=>x.toFixed(3)).join(', ')}]</p></section>`).join('');
const body = `
<style>
  .fixed-callout { border-left: 3px solid var(--blueprint); background: var(--blueprint-tint); padding: 10px 14px; margin: 10px 0; }
  .fixed-callout p { margin: 3px 0; }
  .fixed-compare { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 12px 0; }
  .fixed-card { border: 1px solid var(--rule-soft); background: var(--bg-surface); padding: 12px 18px; }
  .fixed-card h2 { font-size: 1.2rem; margin: 0 0 6px; }
  .fixed-card p { margin: 4px 0; }
  .fixed-number { font-family: 'JetBrains Mono', monospace; font-size: .95rem; }
  .fixed-result { border-top: 1px solid var(--rule-soft); padding-top: 7px; color: var(--blueprint); }
  .fixed-caption { font-size: .9rem; color: var(--ink-soft); }
  @media(max-width:650px) { .fixed-compare { grid-template-columns: 1fr; gap: 10px; } .fixed-number { font-size: .86rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · Attention · 参数与计算结果</p>
<h1>冻结打分参数，仍要根据输入算权重</h1>
<div class="fixed-callout"><p>固定 u = [1, 0]，打分规则就是：<b>取词元特征的第一个数</b>。下面两次计算使用同一个规则。</p></div>
<div class="fixed-compare">${cards}</div>
<p class="fixed-caption">输入特征变化，分数和 softmax 权重可以变化。这里没有更新 u，也没有重新训练。</p>
<p><b>图中的 Attention 方框包含三个步骤：</b></p>
<div class="paper-steps">
  <div class="paper-step"><p><b>① FC 打分</b></p><p class="detail">每个词元向量变成一个分数 eᵢ。FC 的参数 u 由训练学习。</p></div>
  <div class="paper-step"><p><b>② softmax</b></p><p class="detail">把这一句的有效词元分数变成分配比例 αᵢ。softmax 本身没有待训练的参数。</p></div>
  <div class="paper-step"><p><b>③ 加权汇总</b></p><p class="detail">q = Σᵢ αᵢhᵢ。按刚算出的比例，汇总为整句查询向量。</p></div>
</div>
<div class="paper-question"><p>回到输入 A，只把第二个词元的特征改为 [3, 2]，打分参数仍是 [1, 0]：它的分数会从 0 变成多少？其他词元分数不变时，它的 softmax 权重会增大还是减小？</p></div>
<footer class="paper-footer">来源：ICCV 原版 <a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L44" target="_blank" rel="noopener">FC 打分器</a>与<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L183-L196" target="_blank" rel="noopener">三步汇总过程</a>。两组特征为教学设定；展示数值由脚本计算，权重保留三位小数。</footer>
`;
const screen = resolve(dir, '../../screens/13-frozen-attention.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, examples }));
