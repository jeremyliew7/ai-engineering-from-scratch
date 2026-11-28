import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const body = `
<style>
  .compare-grid { display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:12px 0; }
  .compare-card { border-top:2px solid var(--blueprint);background:var(--bg-surface);padding:10px 14px; }
  .compare-card p { margin:4px 0; }
  .compare-table { width:100%;border-collapse:collapse;margin:10px 0 16px; }
  .compare-table th,.compare-table td { border:1px solid var(--rule-soft);padding:8px 12px;text-align:center; }
  .compare-table th { font-weight:400;background:var(--bg-surface); }
  .compare-table td { font-family:var(--font-mono); }
  .compare-detail { color:var(--ink-soft);font-size:.88rem; }
  @media(max-width:650px) { .compare-grid { grid-template-columns:1fr; } .compare-table { font-size:.83rem; } .compare-table th,.compare-table td { padding:7px 5px; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 排序与蒸馏 · 两种监督看到了什么</p>
<h1>视频分数相同，帧内判断也相同吗？</h1>
<div class="batch-feedback">上一题正确：排序项直接推动 A 的第 2 帧升高，B 的第 1 帧降低。本例对逐帧分数的梯度分别是 <code>[0, −1, 0]</code> 与 <code>[+1, 0, 0]</code>。</div>
<div class="compare-grid">
  <div class="compare-card"><p><b>视频级排序</b></p><p>先对帧取 <code>max</code>，再比较正、负视频分数。</p></div>
  <div class="compare-card"><p><b>逐帧蒸馏</b></p><p>保留配对视频的全部有效帧，用 softmax 后的分布与老师比较。</p></div>
</div>
<p>保持查询、视频内容和 B 的分数不变。只比较学生对 A 的两种打分：第二种交换了第 2、3 帧的分数。</p>
<table class="compare-table"><thead><tr><th scope="col">学生对 A 的打分</th><th scope="col">第 1 帧</th><th scope="col">第 2 帧</th><th scope="col">第 3 帧</th><th scope="col">取 max 后</th></tr></thead><tbody><tr><th scope="row">① 原来</th><td>0.2</td><td>0.6</td><td>0.4</td><td>0.6</td></tr><tr><th scope="row">② 交换后</th><td>0.2</td><td>0.4</td><td>0.6</td><td>0.6</td></tr></tbody></table>
<p>令温度为 <code>0.2</code>，学生分数变成下面的概率。再给定老师的逐帧分布：</p>
<table class="compare-table"><thead><tr><th scope="col">逐帧概率</th><th scope="col">第 1 帧</th><th scope="col">第 2 帧</th><th scope="col">第 3 帧</th></tr></thead><tbody><tr><th scope="row">学生①</th><td>0.090</td><td>0.665</td><td>0.245</td></tr><tr><th scope="row">学生②</th><td>0.090</td><td>0.245</td><td>0.665</td></tr><tr><th scope="row">老师 T</th><td>0.050</td><td>0.150</td><td>0.800</td></tr></tbody></table>
<div class="paper-question"><p><b>请比较：</b>B 的视频分数仍为 <code>0.5</code>，margin 仍为 <code>0.2</code>。这个排序项能区分学生①与②吗？哪一种更符合老师对各帧的判断？不需要手算 KL。</p></div>
<p class="compare-detail">上面的梯度只针对刚才那个单项排序损失与分数变量。真实网络更新共享参数后，其他帧的分数也可能变化。</p>
<footer class="paper-footer">全部输入均为教学构造；softmax 数值经算术核对并四舍五入到三位小数，未运行模型。来源：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L199-L220" target="_blank" rel="noopener">逐帧与视频级分数</a>、<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model_components.py#L79-L97" target="_blank" rel="noopener">配对视频的分布蒸馏</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/33-ranking-vs-distillation.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'max gradient prediction correct; ranking versus frame distribution comparison pending' }));
