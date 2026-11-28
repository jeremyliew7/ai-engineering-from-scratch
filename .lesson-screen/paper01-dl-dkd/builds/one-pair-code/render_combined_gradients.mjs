import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const body = `
<style>
  .grad-formula { padding:12px 16px;border:1px solid var(--blueprint);background:var(--bg-surface);margin:12px 0; }
  .grad-formula p { margin:4px 0; }
  .grad-formula pre { font-size:.95rem;white-space:pre-wrap;overflow-wrap:anywhere; }
  .grad-grid { display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;margin:14px 0; }
  .grad-worked { padding:10px 16px;border-top:2px solid var(--blueprint);background:var(--bg-surface); }
  .grad-worked p { margin:5px 0; }
  .grad-worked pre { font-size:.92rem;white-space:pre-wrap;overflow-wrap:anywhere; }
  @media(max-width:650px) { .grad-grid { grid-template-columns:1fr; } .grad-formula pre { font-size:.8rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 动态权重 · 两项损失的共同作用</p>
<h1>数据监督与蒸馏，一起决定梯度</h1>
<div class="batch-feedback">上一题正确：KL 前乘 0.5，梯度变成约 <code>[-2.1287, 2.1287]</code>。在刚才只有 KL、使用普通 SGD 的例子里，更新幅度也减半。这是手算判断，尚未运行这个改动。</div>
<p>接回论文的继承分支，它还要从训练数据学习。对应目标为 <b>L<sub>I</sub> = L<sub>s</sub> + wL<sub>c</sub></b>：数据监督损失加上加权蒸馏损失。</p>
<div class="grad-formula"><p>对同一个学生参数求梯度，两项贡献也相加：</p><pre><code>总梯度 = 数据监督梯度 + w × 蒸馏梯度</code></pre><p>w 只缩放蒸馏这一项。这里的 w 由训练进度决定，不对学生参数求导。</p></div>
<p>用一组教学梯度看清影响：固定当前模型状态，假设对同一个参数 θ，两项梯度如下。</p>
<div class="grad-grid">
  <table class="batch-table"><thead><tr><th scope="col">来源</th><th scope="col">对 θ 的梯度</th></tr></thead><tbody><tr><th scope="row">数据监督</th><td>+1</td></tr><tr><th scope="row">蒸馏（加权前）</th><td>−2</td></tr></tbody></table>
  <div class="grad-worked"><p><b>先看 w = 1</b></p><pre><code>总梯度 = 1 + 1 × (−2) = −1</code></pre><p>用正学习率的普通 SGD 更新：</p><pre><code>θ_new = θ_old − lr × 总梯度</code></pre><p>减去负数，所以这个参数增大。</p></div>
</div>
<div class="paper-question"><p><b>现在只把 w 改为 0.2：</b>总梯度是多少？用同样的 SGD 规则更新，这个参数会增大还是减小？</p><p>数据梯度仍是 +1，蒸馏的原始梯度仍是 −2。</p></div>
<footer class="paper-footer">+1、−2 和 w = 0.2 是构造的教学条件，不是真实模型的运行输出；参数更新方向按普通 SGD 解释。本页聚焦继承分支目标 L<sub>I</sub>。来源：论文第 4 页公式 (6)；<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L124-L134" target="_blank" rel="noopener">加权蒸馏与数据监督损失</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/29-data-and-kd-gradients.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'weighted KL reasoning correct; combined gradient prediction pending' }));
