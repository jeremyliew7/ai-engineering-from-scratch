import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const shared = readFileSync(resolve(dir, '../../screens/23-select-paired-video.html'), 'utf8').split('<p class="ls-eyebrow">')[0];
const body = `
<style>
  .loss-map { display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin:10px 0; }
  .loss-map > div { padding:8px 12px;border-top:2px solid var(--blueprint);background:var(--bg-surface); }
  .loss-map p { margin:4px 0; }
  .ranking-grid { display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start;margin:12px 0; }
  .ranking-formula { padding:10px 14px;border:1px solid var(--blueprint);background:var(--bg-surface); }
  .ranking-formula p { margin:4px 0; }
  .ranking-formula pre { font-size:.9rem;white-space:pre-wrap;overflow-wrap:anywhere; }
  .ranking-code { padding:10px 14px;margin:10px 0;border:1px solid var(--rule-soft);background:var(--bg-surface);font-size:.86rem;white-space:pre-wrap;overflow-wrap:anywhere; }
  @media(max-width:650px) { .loss-map,.ranking-grid { grid-template-columns:1fr; } .ranking-code { font-size:.76rem; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 训练代码 · 数据怎样教学生排序</p>
<h1>配对视频，要比不配对视频高出一段分差</h1>
<div class="batch-feedback">上一题正确：总梯度为 0.6，普通 SGD 会让这个参数减小。两项梯度合起来，更新方向可能随 w 改变。</div>
<p>KL 与动态权重已经接起来。现在补齐继承分支的数据监督；作者在这里把三项损失相加：</p>
<pre class="ranking-code"><code>loss = c_tri_loss + c_guide_loss + c_nce_loss</code></pre>
<div class="loss-map">
  <div><p><b>c_tri_loss</b></p><p>数据监督：triplet 排序损失，本页开始看它。</p></div>
  <div><p><b>c_guide_loss</b></p><p>蒸馏：已经乘过系数的 KL 项。</p></div>
  <div><p><b>c_nce_loss</b></p><p>数据监督：InfoNCE 项，稍后展开。</p></div>
</div>
<p>排序损失用<b>视频级分数</b>：每个视频取最高帧分数，也就是前面函数的第一个返回值。现在比较候选视频之间的得分。</p>
<div class="ranking-grid">
  <table class="batch-table"><caption>一个教学三元组：查询 Q、视频 A、视频 B</caption><thead><tr><th scope="col">候选视频</th><th scope="col">与 Q 的标注关系</th><th scope="col">学生分数</th></tr></thead><tbody><tr><th scope="row">A，正样本</th><td>配对</td><td>0.6</td></tr><tr><th scope="row">B，负样本</th><td>不配对</td><td>0.5</td></tr></tbody></table>
  <div class="ranking-formula"><p><b>margin = 0.2</b>：希望正样本至少领先这么多分。</p><pre><code>目标：正样本分数 ≥ 负样本分数 + margin

单项损失 = max(
    0,
    margin + 负样本分数 − 正样本分数
)</code></pre><p>分差够了，这一项为 0；分差不够，就按还差多少来惩罚。</p></div>
</div>
<div class="paper-question"><p><b>现在 A 已经排在 B 前面：</b>这一个三元组的排序损失是 0 吗？代入公式算一下。</p></div>
<footer class="paper-footer">分数 0.6、0.5 和 margin = 0.2 是教学设置，未经模型推理；这里先看查询到视频的一个三元组，完整函数还会计算反向检索并按 batch 汇总。来源：<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L121-L134" target="_blank" rel="noopener">继承分支损失</a>、<a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L286-L302" target="_blank" rel="noopener">查询到视频排序损失</a>。本页由导师制作，未经论文及课程作者审阅。</footer>
`;
const screen = resolve(dir, '../../screens/30-video-ranking-loss.html');
writeFileSync(screen, shared + body);
console.log(JSON.stringify({ screen, status: 'combined gradient answered; single-triplet prediction pending' }));
