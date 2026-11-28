"""Connect frame scores to the paper's yellow distillation region."""
from pathlib import Path
import base64
import json
import math
import pymupdf

root = Path(__file__).resolve().parent
document = pymupdf.open(r'D:/JeremyLiew/Documents/Zotero/storage/HLEE742H/2023_Dong_DL-DKD_EN.pdf')
region = (120, 150, 447, 188)
crop = document[2].get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=pymupdf.Rect(region), alpha=False).tobytes('png')
(root / 'distillation.png').write_bytes(crop)
body = (root / 'distillation.template.html').read_text(encoding='utf-8')
style = (root / 'screen.template.html').read_text(encoding='utf-8').split('</style>', 1)[0] + '</style>\n'
focus = [(125, 153), (444, 153), (444, 185), (125, 185)]
for name, png, rect in [('FIGURE2', (root / 'figure2.png').read_bytes(), (47, 104, 526, 296)), ('DISTILL', crop, region)]:
    body = body.replace('{{' + name + '}}', 'data:image/png;base64,' + base64.b64encode(png).decode('ascii'))
    x0, y0, x1, y1 = rect
    points = ' '.join(f'{x-x0},{y-y0}' for x,y in focus)
    overlay = f'<svg class="paper-focus" viewBox="0 0 {x1-x0} {y1-y0}" aria-hidden="true"><polygon points="{points}" fill="none" stroke="var(--blueprint)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>'
    body = body.replace('{{' + name + '_FOCUS}}', overlay)
student_scores = [0.6, 0.8, 1.0]
teacher_scores = [0.6, 1.0, 0.8]
temperature = 0.2
def probabilities(scores):
    scaled = [x/temperature for x in scores]
    exps = [math.exp(x-max(scaled)) for x in scaled]
    return [x/sum(exps) for x in exps]
student = probabilities(student_scores)
teacher = probabilities(teacher_scores)
kl = sum(t * math.log(t/s) for t,s in zip(teacher, student))
rows = ''.join(f'<tr><td>第 {i+1} 帧</td><td>{cs:.1f}</td><td>{ct:.1f}</td><td>{s:.3f}</td><td>{t:.3f}</td></tr>' for i,(cs,ct,s,t) in enumerate(zip(student_scores, teacher_scores, student, teacher)))
body = body.replace('{{ROWS}}', rows).replace('{{KL}}', f'{kl:.3f}')
(root / 'distillation-example.json').write_text(json.dumps({'kind':'teaching example, not model outputs','student_scores':student_scores,'teacher_scores':teacher_scores,'temperature':temperature,'student_distribution':student,'teacher_distribution':teacher,'code_direction_KL_teacher_student':kl}, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
screen = root.parent.parent / 'screens' / '15-distillation-bridge.html'
screen.write_text(style+body, encoding='utf-8')
print(json.dumps({'screen':str(screen),'student':student,'teacher':teacher,'kl':kl}, ensure_ascii=False))
