import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const body = `
<style>
  .mask-grid { grid-template-columns:1fr 1.1fr; }
  .mask-grid .batch-table th,.mask-grid .batch-table td { padding:9px 8px; }
  .mask-grid .batch-code { margin-top:0;line-height:1.6;font-size:.86rem; }
  .mask-pad { color:var(--ink-soft);font-family:var(--font-body)!important; }
  .mask-note { margin:10px 0;font-size:.94rem; }
  @media(max-width:650px) { .mask-grid { grid-template-columns:1fr; } .mask-grid .batch-code { font-size:.76rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 代码索引 · 加入有效帧范围</p>
<h1>用 mask 跳过补齐位置</h1>
<div class="batch-feedback">上一题正确：<code>x[0, :, 1]</code> 取出视频 1 的三个分数 <code>[0.2, 0.9, 0.4]</code>。</div>
<p>现在换个情况：视频 0 有 3 个真实帧，视频 1 只有 2 个。为了放进同一个张量，给视频 1 补一个位置。</p>
<div class="batch-shape"><p><code>mask = 1</code>：真实输入帧；<code>mask = 0</code>：补齐位置。</p><p>真实帧即使与查询无关，也仍然标 1。mask 在这里不表示匹配程度。</p></div>
<div class="batch-grid mask-grid">
  <div>
    <table class="batch-table"><caption>仍看查询 0：<code>x[0]</code></caption><thead><tr><th scope="col">帧编号</th><th scope="col">视频 0</th><th scope="col">视频 1</th><th scope="col">视频 1<br>mask</th></tr></thead><tbody>
      <tr><th scope="row">0</th><td>0.6</td><td>0.2</td><td>1</td></tr>
      <tr><th scope="row">1</th><td>0.8</td><td>0.9</td><td>1</td></tr>
      <tr><th scope="row">2</th><td>1.0</td><td class="mask-pad">补齐位置</td><td>0</td></tr>
    </tbody></table>
    <p class="mask-note">查询仍与视频 1 配对：<code>idx = 0</code>、<code>label = 1</code>。</p>
    <p class="mask-note">有效帧放在前面，补齐位置放在后面。代码可以先数有效帧，再保留前面的这一段。</p>
  </div>
  <div class="batch-card">
    <pre class="batch-code"><code>mask = torch.tensor([
    [1, 1, 1],  # 视频 0
    [1, 1, 0],  # 视频 1
])

m = mask[label]
m = torch.nonzero(m &gt; 0).shape[0]
p = x[idx, :m, label]</code></pre>
    <p>先取出配对视频的 mask。</p>
    <p><code>torch.nonzero(...).shape[0]</code> 在这里数出大于 0 的位置个数，得到有效帧数。</p>
    <p><code>:m</code> 保留帧索引 0 到 m−1。</p>
  </div>
</div>
<div class="paper-question"><p><b>试着追踪这三行：</b><code>m</code> 最后是多少？<code>p</code> 现在保留哪几个分数？</p><p>这一步只选择有效帧，还没有执行 softmax。</p></div>
<footer class="paper-footer">构造的教学输入，未经模型推理。表中的补齐位在实际分数张量中被 mask 设成很大的负数，本页用文字表示。来源：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model_components.py#L79-L97" target="_blank" rel="noopener">蒸馏中的有效帧选择</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/24-select-valid-frames.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'mask and slice prediction pending' }));
