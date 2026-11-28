"""Highlight the exploration path and show the two branches' direct training objectives."""
from pathlib import Path
import base64
import json
import pymupdf

root=Path(__file__).resolve().parent
document=pymupdf.open(r'D:/JeremyLiew/Documents/Zotero/storage/HLEE742H/2023_Dong_DL-DKD_EN.pdf')
region=(180,238,380,294)
crop=document[2].get_pixmap(matrix=pymupdf.Matrix(4,4),clip=pymupdf.Rect(region),alpha=False).tobytes('png')
(root/'exploration-region.png').write_bytes(crop)
body=(root/'exploration.template.html').read_text(encoding='utf-8')
style=(root/'screen.template.html').read_text(encoding='utf-8').split('</style>',1)[0]+'</style>\n'
focus=[(184,242),(375,242),(375,290),(184,290)]
for name,png,rect in [('FIGURE2',(root/'figure2.png').read_bytes(),(47,104,526,296)),('EXPLORATION',crop,region)]:
    body=body.replace('{{'+name+'}}','data:image/png;base64,'+base64.b64encode(png).decode('ascii'))
    x0,y0,x1,y1=rect
    points=' '.join(f'{x-x0},{y-y0}' for x,y in focus)
    overlay=f'<svg class="paper-focus" viewBox="0 0 {x1-x0} {y1-y0}" aria-hidden="true"><polygon points="{points}" fill="none" stroke="var(--blueprint)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>'
    body=body.replace('{{'+name+'_FOCUS}}',overlay)
screen=root.parent.parent/'screens'/'18-exploration-branch.html'
screen.write_text(style+body,encoding='utf-8')
print(json.dumps({'screen':str(screen),'crop':str(root/'exploration-region.png')},ensure_ascii=False))
