import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../figure2-guide/screen.template.html'), 'utf8').split('</style>')[0] + '</style>';
// Read from the learner's app terminal on 2026-11-28 after running 01_frame_scores.py.
const observed = 'frame_scores = tensor([0.6000, 0.8000, 1.0000]) | shape = (3,)\nvideo_score = tensor(1.) | shape = ()';
const body = `
<style>
  .result-output, .return-code { padding:12px 16px;background:var(--bg-surface);border:1px solid var(--rule-soft);font-size:.86rem;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere; }
  .result-grid { display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:12px 0; }
  .result-card { padding:10px 14px;border-top:2px solid var(--blueprint);background:var(--bg-surface); }
  .result-card p { margin:4px 0; }
  .result-note { font-size:.9rem;color:var(--ink-soft);margin:7px 0; }
  .return-table { width:100%;border-collapse:collapse;font-size:.94rem;margin:8px 0; }
  .return-table th, .return-table td { padding:7px 12px;text-align:left;border-bottom:1px solid var(--rule-soft); }
  @media(max-width:650px) { .result-grid { grid-template-columns:1fr; } .result-output,.return-code { font-size:.75rem;padding:10px; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 运行核对 → 官方代码</p>
<h1>从两行输出，读懂两个返回值</h1>
<p>已核对你的 WSL 终端：练习运行成功，数值与前面的手算一致。</p>
<pre class="result-output"><code>${observed}</code></pre>
<div class="result-grid">
  <div class="result-card"><p><b>frame_scores：逐帧向量</b></p><p><code>(3,)</code> 表示一条轴，这条轴有 3 个元素。</p><p>第 1、2、3 帧分别得到 0.6、0.8、1.0。</p></div>
  <div class="result-card"><p><b>video_score：视频标量</b></p><p><code>()</code> 表示没有轴，是单个数。</p><p><code>max()</code> 取出最高分 1.0；空的形状元组不表示张量里没有值。</p></div>
</div>
<p>作者的 <code>get_clip_scale_scores</code> 同时返回两类结果，顺序如下：</p>
<pre class="return-code"><code>return query_context_scores, clip_level_query_context_scores</code></pre>
<table class="return-table"><thead><tr><th>返回位置</th><th>结果含义</th><th>对应刚才的练习</th></tr></thead><tbody><tr><td>第一个</td><td>取各视频最高帧分数后的结果</td><td><code>video_score</code></td></tr><tr><td>第二个</td><td>保留各帧分数的结果</td><td><code>frame_scores</code></td></tr></tbody></table>
<p class="result-note">练习只处理一段视频与一句查询；作者的函数处理一批视频与查询，所以实际张量还带有相应的轴。这里先看返回顺序。</p>
<p>生成老师的分数时，作者这样接收返回值：</p>
<pre class="return-code"><code>_, clip_score = self.get_clip_scale_scores(
    clip_query_feat, clip_video_features, frame_video_mask
)</code></pre>
<p class="result-note">左边的变量按顺序接收结果。<code>_</code> 是普通变量名，通常表示“接收了，但后面不打算使用”。</p>
<div class="paper-question"><p><b>读一行代码：</b><code>clip_score</code> 接到哪一类分数？为什么蒸馏这里不需要第一个返回值？</p></div>
<footer class="paper-footer">输出来自你在 2026-11-28 运行的教学特征练习。代码对照：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L209-L220" target="_blank" rel="noopener">相似度计算与返回值</a>、<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L123-L126" target="_blank" rel="noopener">老师分数调用</a>。教学页由导师整理，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/22-scores-and-returns.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, observed: 'learner terminal output verified', next: 'return-value question pending' }));
