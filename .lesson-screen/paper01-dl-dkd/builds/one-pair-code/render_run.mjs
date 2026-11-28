import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir=dirname(fileURLToPath(import.meta.url));
const practice=resolve(dir,'../../../../learning-artifacts/papers/paper01-dl-dkd/01_frame_scores.py');
const source=readFileSync(practice,'utf8');
const snippet=source.slice(source.indexOf('import torch'));
const code=snippet.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const shared=readFileSync(resolve(dir,'../figure2-guide/screen.template.html'),'utf8').split('</style>')[0]+'</style>';
const body=`
<style>
  .run-grid { display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:18px;margin:12px 0; }
  .run-code { margin:0;padding:12px 16px;background:var(--bg-surface);border:1px solid var(--rule-soft);font-size:.86rem;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere; }
  .run-card { padding:10px 14px;border-top:2px solid var(--blueprint);background:var(--bg-surface);margin-bottom:12px; }
  .run-card p { margin:4px 0; }
  .run-card pre { padding:8px;border:1px solid var(--rule-soft);font-size:.82rem;white-space:pre-wrap;overflow-wrap:anywhere; }
  .run-feedback { padding:8px 14px;border-left:3px solid var(--blueprint);background:var(--blueprint-tint);margin:10px 0; }
  @media(max-width:650px) { .run-grid { grid-template-columns:1fr; } .run-code { font-size:.75rem;padding:10px; } }
</style>
<p class="ls-eyebrow">Paper01 · DL-DKD · 单视频代码 · WSL 运行核验</p>
<h1>核对实际输出：逐帧向量与视频标量</h1>
<div class="run-feedback">预测正确：frame_scores 包含 3 个数，video_score 包含 1 个数；逐帧蒸馏使用 frame_scores。</div>
<p>原来的计算保持不变，只增加最后两行打印。请在课程仓库的 WSL 终端运行练习。</p>
<div class="run-grid">
  <pre class="run-code"><code>${code}</code></pre>
  <div>
    <div class="run-card"><p><b>运行命令</b></p><pre><code>python learning-artifacts/papers/paper01-dl-dkd/01_frame_scores.py</code></pre><p>使用课程已有的 WSL 项目环境。</p></div>
    <div class="run-card"><p><b>核对两件事</b></p><p>实际得到的逐帧分数，是否对应前面的手算？</p><p>两个结果的 shape 分别是什么？注意“包含一个数”和“长度为 1 的向量”的区别。</p></div>
    <div class="run-card"><p><b>运行之后</b></p><p>把终端的两行输出发到聊天中，再继续对应官方函数的两个返回值。</p></div>
  </div>
</div>
<footer class="paper-footer">练习文件：learning-artifacts/papers/paper01-dl-dkd/01_frame_scores.py。对应 <a href="https://github.com/HuiGuanLab/DL-DKD/blob/8f462aee201f60367e3b3c4c2e8a98cf771f88db/method/model.py#L209-L220" target="_blank" rel="noopener">官方相似度与最大值计算</a>。学习者运行结果尚待核对。</footer>
`;
const screen=resolve(dir,'../../screens/21-run-one-pair.html');
writeFileSync(screen,shared+body);
console.log(JSON.stringify({screen,practice,status:'awaiting learner execution'}));
