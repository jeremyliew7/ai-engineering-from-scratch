"""Connect the two student branches to video scoring; leave candidate B's fusion pending."""
from pathlib import Path
import base64
import json
import pymupdf

root=Path(__file__).resolve().parent
document=pymupdf.open(r'D:/JeremyLiew/Documents/Zotero/storage/HLEE742H/2023_Dong_DL-DKD_EN.pdf')
region=(120,185,447,296)
crop=document[2].get_pixmap(matrix=pymupdf.Matrix(4,4),clip=pymupdf.Rect(region),alpha=False).tobytes('png')
(root/'student-inference.png').write_bytes(crop)
body=(root/'inference.template.html').read_text(encoding='utf-8')
style=(root/'screen.template.html').read_text(encoding='utf-8').split('</style>',1)[0]+'</style>\n'
focus=[(125,188),(444,188),(444,293),(125,293)]
for name,png,rect in [('FIGURE2',(root/'figure2.png').read_bytes(),(47,104,526,296)),('STUDENT',crop,region)]:
    body=body.replace('{{'+name+'}}','data:image/png;base64,'+base64.b64encode(png).decode('ascii'))
    x0,y0,x1,y1=rect
    points=' '.join(f'{x-x0},{y-y0}' for x,y in focus)
    overlay=f'<svg class="paper-focus" viewBox="0 0 {x1-x0} {y1-y0}" aria-hidden="true"><polygon points="{points}" fill="none" stroke="var(--blueprint)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>'
    body=body.replace('{{'+name+'_FOCUS}}',overlay)
beta=0.3
videos=[{'name':'A','inheritance_frames':[0.2,0.8,0.3],'exploration_frames':[0.6,0.4,0.1]}, {'name':'B','inheritance_frames':[0.5,0.6,0.2],'exploration_frames':[0.7,0.4,0.9]}]
for video in videos:
    video['inheritance_video_score']=max(video['inheritance_frames'])
    video['exploration_video_score']=max(video['exploration_frames'])
worked=(1-beta)*videos[0]['inheritance_video_score']+beta*videos[0]['exploration_video_score']
videos[0]['worked_final_score']=worked
rows=''
for video in videos:
    display=lambda values:'['+', '.join(f'{v:.1f}' for v in values)+']'
    final=f'{video["worked_final_score"]:.2f}' if 'worked_final_score' in video else '待计算'
    rows+=f'<tr><td>视频 {video["name"]}</td><td>{display(video["inheritance_frames"])}</td><td>{display(video["exploration_frames"])}</td><td>{video["inheritance_video_score"]:.1f}</td><td>{video["exploration_video_score"]:.1f}</td><td>{final}</td></tr>'
body=body.replace('{{ROWS}}',rows).replace('{{WORKED}}',f'{worked:.2f}')
(root/'inference-example.json').write_text(json.dumps({'kind':'teaching example, fixed query and all frames valid','beta':beta,'videos':videos,'pending':'candidate B final score and ranking'},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
screen=root.parent.parent/'screens'/'19-student-retrieval.html'
screen.write_text(style+body,encoding='utf-8')
print(json.dumps({'screen':str(screen),'candidate_A_final':worked},ensure_ascii=False))
