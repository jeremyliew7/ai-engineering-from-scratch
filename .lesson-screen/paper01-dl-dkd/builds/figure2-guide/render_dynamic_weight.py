"""Show the original decay region and isolate the effect of its loss coefficient."""
from pathlib import Path
import base64
import json
import pymupdf

root = Path(__file__).resolve().parent
document = pymupdf.open(r'D:/JeremyLiew/Documents/Zotero/storage/HLEE742H/2023_Dong_DL-DKD_EN.pdf')
region = (365, 151, 420, 188)
crop = document[2].get_pixmap(matrix=pymupdf.Matrix(8, 8), clip=pymupdf.Rect(region), alpha=False).tobytes('png')
(root / 'decay-region.png').write_bytes(crop)
body = (root / 'dynamic-weight.template.html').read_text(encoding='utf-8')
style = (root / 'screen.template.html').read_text(encoding='utf-8').split('</style>',1)[0] + '</style>\n'
focus = [(369,152), (418,152), (418,186), (369,186)]
for name, png, rect in [('FIGURE2',(root/'figure2.png').read_bytes(),(47,104,526,296)),('DECAY',crop,region)]:
    body=body.replace('{{'+name+'}}','data:image/png;base64,'+base64.b64encode(png).decode('ascii'))
    x0,y0,x1,y1=rect
    points=' '.join(f'{x-x0},{y-y0}' for x,y in focus)
    overlay=f'<svg class="paper-focus" viewBox="0 0 {x1-x0} {y1-y0}" aria-hidden="true"><polygon points="{points}" fill="none" stroke="var(--blueprint)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>'
    body=body.replace('{{'+name+'_FOCUS}}',overlay)
initial_weight=1.0
decay_factor=0.5
self_loss=0.6
kd_loss=0.4
example=[]
for epoch in [0,1,2]:
    weight=initial_weight*decay_factor**epoch
    weighted_kd=weight*kd_loss
    example.append({'epoch':epoch,'weight':weight,'weighted_kd':weighted_kd,'inheritance_loss':self_loss+weighted_kd})
rows=''.join(f'<tr><td>{row["epoch"]}</td><td>{row["weight"]:g}</td><td>{row["weighted_kd"]:.1f}</td><td>{row["inheritance_loss"]:.1f}</td></tr>' for row in example)
body=body.replace('{{ROWS}}',rows)
(root/'dynamic-weight-example.json').write_text(json.dumps({'kind':'teaching example with fixed losses, not a training run','initial_weight':initial_weight,'decay_factor':decay_factor,'self_loss':self_loss,'kd_loss':kd_loss,'epochs':example,'pending':'manually set the distillation coefficient to zero and explain remaining learning signal'},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
screen=root.parent.parent/'screens'/'17-dynamic-distillation.html'
screen.write_text(style+body,encoding='utf-8')
print(json.dumps({'screen':str(screen),'example':example},ensure_ascii=False))
