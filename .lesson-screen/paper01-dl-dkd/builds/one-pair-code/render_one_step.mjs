import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const practice = resolve(dir, '../../../../learning-artifacts/papers/paper01-dl-dkd/03_one_kd_step.py');
const source = readFileSync(practice, 'utf8');
const setup = source.slice(source.indexOf('p = torch.tensor'), source.indexOf('print("teacher T')).trim();
const snippet = setup + '\n\nloss.backward()\noptimizer.step()';
const code = snippet.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const body = `
<style>
  .step-grid { display:grid;grid-template-columns:1.25fr 1fr;gap:20px;align-items:start;margin:14px 0; }
  .step-grid .batch-code { margin:0;font-size:.82rem;line-height:1.7; }
  .step-card { padding:8px 12px;border-top:2px solid var(--blueprint);background:var(--bg-surface);margin-bottom:10px; }
  .step-card p { margin:3px 0; }
  .step-run { border:1px solid var(--rule-soft);padding:10px 14px;margin:10px 0; }
  .step-run p { margin:4px 0; }
  .step-run pre { font-size:.82rem;white-space:pre-wrap;overflow-wrap:anywhere;background:var(--bg-surface);padding:8px 12px; }
  @media(max-width:650px) { .step-grid { grid-template-columns:1fr; } .step-grid .batch-code { font-size:.73rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 第三个代码练习 · 反向传播与一次更新</p>
<h1>先算梯度，再更新学生</h1>
<div class="batch-feedback">方向判断正确：p[0] 的梯度为负、p[1] 的梯度为正。减去梯度后，第 0 帧的分数升高，第 1 帧的分数降低。</div>
<p>沿用学生 <code>[0.2, 0.9]</code>、老师 <code>[0.8, 0.4]</code> 与温度 0.2。本例直接调整两个学生分数，老师固定。</p>
<div class="step-grid">
  <div><pre class="batch-code"><code>${code}</code></pre><p class="batch-detail">这里省略打印语句；练习文件会在反向传播后和更新后分别打印，方便比较。</p></div>
  <div>
    <div class="step-card"><p><b>requires_grad=True</b></p><p>让 PyTorch 记录计算过程，以便求损失对 p 的梯度。</p></div>
    <div class="step-card"><p><b>optimizer.zero_grad()</b></p><p>清空旧梯度，准备计算本次梯度。</p></div>
    <div class="step-card"><p><b>loss.backward()</b></p><p>计算梯度，存到 p.grad；这一步还不改变 p 的数值。</p></div>
    <div class="step-card"><p><b>optimizer.step()</b></p><p>按 SGD 的规则更新 p：旧值减去 0.1 × 梯度。</p></div>
  </div>
</div>
<div class="step-run"><p><b>在 WSL 中运行</b></p><pre><code>python learning-artifacts/papers/paper01-dl-dkd/03_one_kd_step.py</code></pre><p>核对梯度符号、两次打印 p 的差别，以及重新计算后的学生分布和 KL。</p></div>
<footer class="paper-footer">本例选择 SGD、学习率 0.1 来演示更新；真实 DL-DKD 优化学生网络参数。练习尚待学习者运行。API 依据：<a href="https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html" target="_blank" rel="noopener">PyTorch 自动求导</a>、<a href="https://docs.pytorch.org/docs/2.15/generated/torch.optim.SGD.html" target="_blank" rel="noopener">SGD</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/27-one-distillation-step.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, practice, status: 'awaiting learner execution' }));
