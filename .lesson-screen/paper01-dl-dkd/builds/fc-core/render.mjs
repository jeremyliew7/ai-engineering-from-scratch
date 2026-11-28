import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const dir = dirname(fileURLToPath(import.meta.url));
const x = [1, 2, 3];
const W = [[2, 1, -1], [1, -1, 2]];
const b = [1, 0];
const y = W.map((row, i) => row.reduce((sum, weight, j) => sum + weight * x[j], b[i]));
writeFileSync(resolve(dir, 'values.json'), JSON.stringify({ kind: 'teaching example, not model output', x, W, b, y }, null, 2) + '\n');
const shared = readFileSync(resolve(dir, '../figure2-guide/screen.template.html'), 'utf8').split('</style>')[0] + '</style>';
const body = `
<style>
  .fc-rule { font-size: 1.45rem; color: var(--blueprint); margin: 10px 0; }
  .fc-values { font: 1.35rem 'JetBrains Mono', monospace; margin: 8px 0; }
  .fc-example { padding: 12px 18px; background: var(--bg-surface); border: 1px solid var(--rule-soft); margin: 12px 0; }
  .fc-equations { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .fc-equations p { margin: 8px 0; }
  .fc-equations .math { font-family: 'JetBrains Mono', monospace; font-size: 1rem; }
  .fc-note { color: var(--ink-soft); font-size: .88rem; }
  .paper-code pre { overflow-x: auto; white-space: pre-wrap; }
  @media (max-width: 650px) { .fc-equations { grid-template-columns: 1fr; gap: 0; } .fc-equations .math { font-size: .87rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 视频侧 · FC</p>
<h1>FC：把一帧里的特征重新组合</h1>
<p>FC 是 Fully Connected，全连接层。每个输出都可以使用输入向量里的全部特征。</p>
<p class="fc-rule">每个输出 = 各输入乘权重后相加，再加一个偏置</p>
<div class="fc-example">
  <p><b>教学例子：</b>把一帧的 3 个特征变成 2 个新特征。</p>
  <p class="fc-values">x = [${x.join(', ')}]</p>
  <div class="fc-equations">
    <div><p>第一个输出：权重 [2, 1, −1]，偏置 1</p><p class="math">y₁ = 2×1 + 1×2 − 1×3 + 1 = ${y[0]}</p></div>
    <div><p>第二个输出：权重 [1, −1, 2]，偏置 0</p><p class="math">y₂ = 1×1 − 1×2 + 2×3 + 0 = ${y[1]}</p></div>
  </div>
  <p class="fc-values">y = [${y.join(', ')}]</p>
  <p class="fc-note">这些权重用于演示计算；实际模型通过训练学习权重与偏置。</p>
</div>
<div class="paper-steps">
  <div class="paper-step"><p><b>数学写法</b></p><p class="detail">y = Wx + b。W 存权重，b 存偏置；x、y 在这里按列向量理解。</p></div>
  <div class="paper-step"><p><b>PyTorch 写法</b></p><p class="detail"><code>nn.Linear(3, 2)</code> 建立 3 个输入特征到 2 个输出特征的映射。默认初始化参数与本例不同。</p></div>
  <div class="paper-step"><p><b>回到框架图</b></p><p class="detail">FC 分别加工各帧的特征。Transformer 让帧之间交换信息。FC 也可以保持向量维度不变。</p></div>
</div>
<div class="paper-question"><p>视频有 4 帧，每帧 3 个数。把这个 3 → 2 的 FC 逐帧用上后，还剩几帧？每帧几个数？</p></div>
<details class="paper-code"><summary>对照论文代码中的 FC</summary>
<pre><code>self.B_mapping_linear = nn.Linear(
    config.B_hidden_size,
    out_features=config.B_hidden_size
)</code></pre>
<p>这是 Transformer 后面的 FC：输入和输出维度相同，仍能学到新的特征组合。前面的 <code>B_frame_input_proj</code> 使用 <code>LinearLayer</code>，还包含 LayerNorm、Dropout、ReLU，读代码到这里时再展开。</p>
</details>
<footer class="paper-footer">教学例子的数值由本地脚本计算。<a href="https://docs.pytorch.org/docs/2.15/generated/torch.nn.Linear.html" target="_blank" rel="noopener">PyTorch Linear</a> · <a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L54-L60" target="_blank" rel="noopener">DL-DKD 模块定义</a>。教学页由导师整理。</footer>
`;
writeFileSync(resolve(dir, 'screen.html'), shared + body);
console.log(JSON.stringify({ screen: resolve(dir, 'screen.html'), x, y }));
