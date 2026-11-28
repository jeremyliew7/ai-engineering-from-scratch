"""Show the inherited branch's frame-query comparison, leaving the third score pending."""
from pathlib import Path
import base64
import json
import math
import pymupdf

root = Path(__file__).resolve().parent
document = pymupdf.open(r'D:/JeremyLiew/Documents/Zotero/storage/HLEE742H/2023_Dong_DL-DKD_EN.pdf')
rect = (237, 183, 331, 244)
matching_png = document[2].get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=pymupdf.Rect(rect), alpha=False).tobytes('png')
(root / 'student-matching.png').write_bytes(matching_png)
shared = (root / 'screen.template.html').read_text(encoding='utf-8').split('</style>', 1)[0] + '</style>\n'
body = (root / 'student-matching.template.html').read_text(encoding='utf-8')
focus = [(242, 190), (324, 190), (324, 237), (242, 237)]
for name, png, region in [('FIGURE2', (root / 'figure2.png').read_bytes(), (47, 104, 526, 296)), ('MATCHING', matching_png, rect)]:
    body = body.replace('{{' + name + '}}', 'data:image/png;base64,' + base64.b64encode(png).decode('ascii'))
    x0, y0, x1, y1 = region
    points = ' '.join(f'{x-x0},{y-y0}' for x, y in focus)
    overlay = f'<svg class="paper-focus" viewBox="0 0 {x1-x0} {y1-y0}" aria-hidden="true"><polygon points="{points}" fill="none" stroke="var(--blueprint)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>'
    body = body.replace('{{' + name + '_FOCUS}}', overlay)
query = [1.2, 1.6]
query_norm = math.sqrt(sum(x*x for x in query))
unit_query = [x / query_norm for x in query]
frames = [[1, 0], [0, 1], [0.6, 0.8]]
worked_scores = [sum(x*y for x,y in zip(frame, unit_query)) / math.sqrt(sum(x*x for x in frame)) for frame in frames[:2]]
for i, value in enumerate(worked_scores, 1):
    body = body.replace('{{SCORE' + str(i) + '}}', f'{value:.1f}')
(root / 'matching-example.json').write_text(json.dumps({'kind': 'teaching example', 'query': query, 'query_norm': query_norm, 'unit_query': unit_query, 'frames': frames, 'worked_scores': worked_scores, 'pending': 'third frame cosine score'}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
screen = root.parent.parent / 'screens' / '14-student-frame-scores.html'
screen.write_text(shared + body, encoding='utf-8')
print(json.dumps({'screen': str(screen), 'unit_query': unit_query, 'worked_scores': worked_scores}, ensure_ascii=False))
