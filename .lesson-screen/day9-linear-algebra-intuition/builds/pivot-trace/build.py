from pathlib import Path
import json, sys

code = '''pivot = None
for row in range(rank, len(rows)):
    if abs(rows[row][col]) > 1e-10:
        pivot = row
        break
if pivot is None:
    outcome = "当前列没有主元，应继续下一列"
else:
    outcome = "已找到候选行，下一阶段交换行并消元"
'''
env = dict(rows=[[0,1,0],[2,0,0],[4,1,0]], rank=0, col=0)
frames=[]
def snapshot(line):
    frames.append(dict(line=line, variables={k:env[k] for k in ('rank','col','row','pivot','outcome') if k in env}))
def trace(frame,event,arg):
    if frame.f_code.co_filename == '<pivot-demo>' and event=='line':
        snapshot(frame.f_lineno)
    return trace
sys.settrace(trace)
try:
    exec(compile(code,'<pivot-demo>','exec'), env)
finally:
    sys.settrace(None)
snapshot(0)
assert env['pivot']==1 and env['row']==1
root=Path(__file__).parent
(root/'trace.json').write_text(json.dumps(frames,ensure_ascii=False,indent=2),encoding='utf-8')
template='''<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>寻找主元：逐行执行</title>
<style>:root{color-scheme:light dark;font-family:system-ui;background:light-dark(#f5f3ee,#171b22);color:light-dark(#222,#eee)}body{max-width:1100px;margin:auto;padding:24px}h1{font-size:28px}.grid{display:grid;grid-template-columns:1.6fr 1fr;gap:20px}.card{border:1px solid #8886;border-radius:12px;padding:18px;overflow:auto}pre{font:15px/1.9 Consolas,monospace;margin:0}.line{display:block;padding:0 8px}.active{background:light-dark(#dbeafe,#21446a);border-left:3px solid #3584cf}button{padding:10px 18px;margin:12px 8px 12px 0;cursor:pointer;font-size:16px}td{padding:7px;border-bottom:1px solid #8884}small{opacity:.75}@media(max-width:700px){.grid{grid-template-columns:1fr}body{padding:12px}pre{font-size:13px}}</style>
<p>Day9 · 01/01 · Python 执行演示</p><h1>寻找主元：逐行执行</h1>
<p>固定 col = 0，演示一次列查找。高亮行表示<b>下一步将执行</b>的语句；点击后查看变量变化。</p>
<div class="grid"><div class="card"><pre id="code"></pre></div><div class="card"><pre>rows = [[0, 1, 0],
        [2, 0, 0],
        [4, 1, 0]]</pre><table id="vars"></table><p id="condition"></p></div></div>
<button id="prev">上一步</button><button id="next">执行下一步</button><button id="reset">重置</button><span id="progress"></span><p id="note"></p>
<small>来自 Python 实际执行的记录；页面回放记录，不是交互式 Python 解释器。为单列演示增加 outcome 分支，表达原循环中 continue 的去向。本演示由导师制作，未经课程作者审核。</small>
<script>const code=CODE, frames=FRAMES;let index=0;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function render(){let f=frames[index],v=f.variables;document.querySelector('#code').innerHTML=code.trimEnd().split('\\n').map((s,i)=>'<span class="line '+(i+1===f.line?'active':'')+'">'+String(i+1).padStart(2)+'  '+esc(s)+'</span>').join('');document.querySelector('#vars').innerHTML=['rank','col','row','pivot','outcome'].map(k=>'<tr><td>'+k+'</td><td>'+esc(k in v?(v[k]===null?'None':v[k]):'尚未赋值')+'</td></tr>').join('');document.querySelector('#condition').textContent=f.line===3?'本行将判断 abs(rows['+v.row+']['+v.col+']) > 1e-10；元素值为 '+[[0,1,0],[2,0,0],[4,1,0]][v.row][v.col]:'';document.querySelector('#progress').textContent='状态 '+(index+1)+' / '+frames.length;document.querySelector('#prev').disabled=index===0;document.querySelector('#next').disabled=index===frames.length-1;document.querySelector('#note').textContent=f.line===0?'执行结束：break 已结束内层查找，第三行没有被检查。':f.line===5?'下一步执行 break，离开内层 for 循环。':'观察：上一条语句执行后，程序来到当前高亮行。';}
function move(n){index=Math.max(0,Math.min(frames.length-1,n));render();if(window.lessonScreen)window.lessonScreen.send({type:'step',step:String(index),label:'主元查找逐行演示'});}document.querySelector('#next').onclick=()=>move(index+1);document.querySelector('#prev').onclick=()=>move(index-1);document.querySelector('#reset').onclick=()=>move(0);render();</script></html>'''
html=template.replace('CODE',json.dumps(code,ensure_ascii=False)).replace('FRAMES',json.dumps(frames,ensure_ascii=False))
content = html[html.index('<p>Day9'):].removesuffix('</html>')
content = content.replace('<p>Day9', '<p class="ls-eyebrow">Day9').replace('class="card"', 'class="ls-card"').replace('<table id="vars">', '<table class="ls-vars" id="vars">')
styles = '''<style>
.grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:20px}
.grid .ls-card{min-width:0;overflow:auto}
.line{display:block;padding:2px 8px;white-space:pre}
#code{white-space:pre;word-break:normal}
.active{background:var(--blueprint-tint-strong);box-shadow:inset 3px 0 var(--blueprint)}
button{font:inherit;color:var(--ink);background:var(--bg-surface);border:1px solid var(--rule-soft);padding:10px 18px;margin:12px 8px 12px 0;cursor:pointer}
button:disabled{opacity:.45;cursor:default}td{padding:7px;border-bottom:1px solid var(--rule-soft)}small{color:var(--ink-mute)}
@media(max-width:700px){.grid{grid-template-columns:1fr}}
</style>'''
frame = Path('skills/lesson-screen/templates/frame.html').read_text(encoding='utf-8')
html = frame.replace('{{TITLE}}', '寻找主元：逐行执行').replace('{{CONTENT}}', styles + content)
(root/'index.html').write_text(html,encoding='utf-8')
print(f'Generated {len(frames)} actual Python trace states; pivot assertion passed.')
