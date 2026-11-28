import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const practice = resolve(dir, '../../../../learning-artifacts/papers/paper01-dl-dkd/02_masked_distillation.py');
const source = readFileSync(practice, 'utf8');
const snippet = source.slice(source.indexOf('p = x['), source.indexOf('\nprint(')).trim();
const code = snippet.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const body = `
<style>
  .kl-grid { display:grid;grid-template-columns:1fr 1.2fr;gap:20px;align-items:start;margin:14px 0; }
  .kl-grid .batch-table th,.kl-grid .batch-table td { padding:8px; }
  .kl-grid .batch-code { margin:0 0 10px;font-size:.82rem; }
  .kl-run { padding:10px 14px;border:1px solid var(--rule-soft);margin:12px 0; }
  .kl-run p { margin:4px 0; }
  .kl-run pre { padding:8px 12px;background:var(--bg-surface);font-size:.82rem;white-space:pre-wrap;overflow-wrap:anywhere; }
  @media(max-width:650px) { .kl-grid { grid-template-columns:1fr; } .kl-grid .batch-code { font-size:.73rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 第二个代码练习 · 有效帧 → 分布 → 损失</p>
<h1>把选帧、softmax 和 KL 接成一次计算</h1>
<div class="batch-feedback">上一题正确：<code>m = 2</code>，学生保留 <code>p = [0.2, 0.9]</code>；补齐位置不参与这次蒸馏。</div>
<p>仍然是查询 0 与视频 1。现在给老师也设置一组教学分数；学生和老师必须选择同一段视频、同一组有效帧。</p>
<div class="kl-grid">
  <div>
    <table class="batch-table"><caption>当前配对视频的教学输入</caption><thead><tr><th scope="col">帧编号</th><th scope="col">学生 x</th><th scope="col">老师 target</th><th scope="col">mask</th></tr></thead><tbody>
      <tr><th scope="row">0</th><td>0.2</td><td>0.8</td><td>1</td></tr>
      <tr><th scope="row">1</th><td>0.9</td><td>0.4</td><td>1</td></tr>
      <tr><th scope="row">2</th><td colspan="2">补齐位置</td><td>0</td></tr>
    </tbody></table>
    <p><code>p</code> 是学生的原始分数，<code>q</code> 是老师的原始分数。</p>
    <p class="batch-detail">这里的变量 q 表示老师分数；前面讲查询特征时也用过 q，但它们的含义不同，要看当前函数。</p>
  </div>
  <div class="batch-card">
    <pre class="batch-code"><code>${code}</code></pre>
    <p>先按相同索引取分数，再分别转为蒸馏需要的形式，最后算出一个损失值。</p>
    <p><code>log_s</code> 是学生的对数概率，<code>t</code> 是老师的概率。</p>
    <p class="batch-detail">打印时用 <code>log_s.exp()</code> 把对数概率还原成概率，方便比较两组分布。</p>
  </div>
</div>
<div class="kl-run"><p><b>在 WSL 中运行</b></p><pre><code>python learning-artifacts/papers/paper01-dl-dkd/02_masked_distillation.py</code></pre><p>输出包含 p、q、学生分布 S、老师分布 T 和 KL 损失，共五行。运行后一起核对真实输出。</p></div>
<footer class="paper-footer">教学输入未经模型推理；本次 PyTorch 练习尚待学习者运行。温度 0.2 及损失调用沿用 <a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model_components.py#L79-L97" target="_blank" rel="noopener">ICCV 原版蒸馏实现</a>，本练习先处理一条查询。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/25-masked-distillation.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, practice, status: 'awaiting learner execution' }));
