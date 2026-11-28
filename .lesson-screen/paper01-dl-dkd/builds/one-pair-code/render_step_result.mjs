import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
// Values below were read from the learner's app terminal after 03_one_kd_step.py.
const body = `
<style>
  .step-result-grid { display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;margin:14px 0; }
  .step-result-grid .batch-table th,.step-result-grid .batch-table td { padding:8px;font-size:.9rem; }
  .loss-result { margin:12px 0;padding:10px 16px;background:var(--blueprint-tint);border-left:3px solid var(--blueprint); }
  .weight-box { padding:10px 16px;background:var(--bg-surface);border:1px solid var(--rule-soft);margin:12px 0; }
  .weight-box p { margin:5px 0; }
  .weight-box pre { font-size:.86rem;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere; }
  @media(max-width:650px) { .step-result-grid { grid-template-columns:1fr; } .step-result-grid .batch-table th,.step-result-grid .batch-table td { font-size:.8rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 一次更新已核对 · 接回动态蒸馏权重</p>
<h1>梯度推动学生，权重调节这部分影响</h1>
<p>第三个练习运行成功。实际梯度为 <code>p.grad = [-4.2574, 4.2574]</code>，与你的预测一致。</p>
<div class="step-result-grid">
  <table class="batch-table"><caption>p 在哪一步改变？</caption><thead><tr><th scope="col">阶段</th><th scope="col">学生分数 p</th></tr></thead><tbody>
    <tr><th scope="row">更新前</th><td>[0.2000, 0.9000]</td></tr>
    <tr><th scope="row">backward() 后</th><td>[0.2000, 0.9000]</td></tr>
    <tr><th scope="row">step() 后</th><td>[0.6257, 0.4743]</td></tr>
  </tbody></table>
  <table class="batch-table"><caption>softmax 后的匹配权重</caption><thead><tr><th scope="col">帧编号</th><th scope="col">学生更新前</th><th scope="col">学生更新后</th><th scope="col">老师</th></tr></thead><tbody>
    <tr><th scope="row">0</th><td>0.0293</td><td>0.6808</td><td>0.8808</td></tr>
    <tr><th scope="row">1</th><td>0.9707</td><td>0.3192</td><td>0.1192</td></tr>
  </tbody></table>
</div>
<div class="loss-result"><b>KL：</b>2.747205972671509 → 0.10944849252700806</div>
<p>两边现在都给帧 0 更高权重，但具体比例还不相同，所以 KL 仍大于 0。</p>
<div class="weight-box">
  <p><b>把这一步接回论文里的 w</b></p>
  <p>论文用系数 w 调节蒸馏损失。先单独观察 KL 这一项：从原始 <code>p = [0.2, 0.9]</code> 重新开始，老师、温度 0.2 和学习率 0.1 都保持不变，只把用于反向传播的损失乘以 0.5。</p>
  <pre><code>w = 0.5
weighted_loss = w * loss
weighted_loss.backward()
optimizer.step()</code></pre>
  <p class="batch-detail">这是下一次重新运行的假设，替换原来的 loss.backward()；不在已反向传播过的计算图上追加调用。真实训练还会同时加入数据监督损失。</p>
</div>
<div class="paper-question"><p><b>先预测：</b>相较刚才的 <code>[-4.2574, 4.2574]</code>，新梯度的符号和大小会怎样变化？</p></div>
<footer class="paper-footer">更新结果来自学习者运行的教学例子；直接优化分数，尚未运行真实学生网络。w = 0.5 是本轮教学设置，尚未运行。论文权重对照：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L124-L134" target="_blank" rel="noopener">加权蒸馏与总损失</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/28-step-output-and-weight.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'one update verified; weight prediction pending' }));
