from pathlib import Path
import json
from copy import deepcopy

code = ['rows[rank], rows[pivot] = rows[pivot], rows[rank]',
        'scale = rows[rank][col]',
        'rows[rank] = [x / scale for x in rows[rank]]']
env = dict(rows=[[0,1,0],[2,0,0],[4,1,0]], rank=0, col=0, pivot=1)
states = []
def capture():
    states.append(deepcopy({k:v for k,v in env.items() if k != '__builtins__'}))
capture()
for line in code:
    exec(line, env)
    capture()
assert env['rows'] == [[1.,0.,0.],[0,1,0],[4,1,0]] and env['scale'] == 2
content = '''<p class="ls-eyebrow">Day9 · 01/01 · 交换与主元归一化</p>
<h1>逐行观察：交换行 → 保存主元 → 整行相除</h1>
<p>高亮的是下一步要执行的语句。下方显示已执行语句产生的状态。</p>
<style>.trace-line{display:block;padding:6px;overflow-wrap:anywhere}.active{background:var(--blueprint-tint-strong)}button{font:inherit;background:var(--bg-surface);color:var(--ink);border:1px solid var(--rule-soft);padding:10px;margin:8px}button:disabled{opacity:.4}</style>
<div class="ls-card"><pre id="code"></pre></div>
<div class="ls-card"><pre id="state"></pre></div>
<button id="prev">上一步</button><button id="next">执行下一步</button><button id="reset">重置</button><p id="status"></p>
<p>交换与非零倍缩放都保持秩不变。归一化后，其他行仍未消元。</p>
<small>回放 Python 实际执行记录。本演示由导师制作，未经课程作者审核。</small>
<script>
const code=CODE,states=STATES;let i=0;
function draw(){document.getElementById('code').replaceChildren(...code.map((s,n)=>{const e=document.createElement('span');e.className='trace-line'+(n===i?' active':'');e.textContent=(n+1)+'  '+s;return e}));document.getElementById('state').textContent=JSON.stringify(states[i],null,2);document.getElementById('status').textContent=i===3?'执行完成：下一步将消去其他行当前列的元素。':'已执行 '+i+' / 3 行';document.getElementById('prev').disabled=i===0;document.getElementById('next').disabled=i===3;}
function move(n){i=n;draw();if(window.lessonScreen)window.lessonScreen.send({type:'step',step:String(i),label:'交换与主元归一化'});}
document.getElementById('prev').onclick=()=>move(i-1);document.getElementById('next').onclick=()=>move(i+1);document.getElementById('reset').onclick=()=>move(0);draw();
</script>'''
content=content.replace('CODE',json.dumps(code)).replace('STATES',json.dumps(states))
frame=Path('skills/lesson-screen/templates/frame.html').read_text(encoding='utf-8')
(Path(__file__).resolve().parents[2]/'screens/51-pivot-swap-trace.html').write_text(frame.replace('{{TITLE}}','交换与主元归一化：逐行执行').replace('{{CONTENT}}',content),encoding='utf-8')
print('Verified 3 executed statements and 4 snapshots; screen 51 written.')
