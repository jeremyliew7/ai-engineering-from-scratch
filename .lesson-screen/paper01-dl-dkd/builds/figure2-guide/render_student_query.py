"""Highlight the original query path and compute the worked coordinate only."""
from pathlib import Path
import base64
import json
import pymupdf

root = Path(__file__).resolve().parent
document = pymupdf.open(r'D:/JeremyLiew/Documents/Zotero/storage/HLEE742H/2023_Dong_DL-DKD_EN.pdf')
page = document[2]
query_rect = (302, 186, 440, 273)
query_png = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=pymupdf.Rect(query_rect), alpha=False).tobytes('png')
(root / 'student-query.png').write_bytes(query_png)
style = (root / 'screen.template.html').read_text(encoding='utf-8').split('</style>', 1)[0] + '</style>\n'
body = (root / 'student-query.template.html').read_text(encoding='utf-8')
focus = [(310, 190), (375, 190), (375, 218), (435, 218), (435, 267), (380, 267), (380, 237), (310, 237)]
for name, png, rect in [('FIGURE2', (root / 'figure2.png').read_bytes(), (47, 104, 526, 296)), ('QUERY', query_png, query_rect)]:
    body = body.replace('{{' + name + '}}', 'data:image/png;base64,' + base64.b64encode(png).decode('ascii'))
    x0, y0, x1, y1 = rect
    points = ' '.join(f'{x-x0},{y-y0}' for x, y in focus)
    svg = f'<svg class="paper-focus" viewBox="0 0 {x1-x0} {y1-y0}" aria-hidden="true"><polygon points="{points}" fill="none" stroke="var(--blueprint)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>'
    body = body.replace('{{' + name + '_FOCUS}}', svg)
features = [[1, 0], [0, 2], [2, 2]]
weights = [0.2, 0.3, 0.5]
first_coordinate = sum(weight * feature[0] for weight, feature in zip(weights, features))
body = body.replace('{{FIRST}}', f'{first_coordinate:.1f}')
(root / 'query-example.json').write_text(json.dumps({'kind': 'teaching example', 'features': features, 'weights': weights, 'worked_first_coordinate': first_coordinate, 'pending': 'learner calculates the second coordinate'}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
screen = root.parent.parent / 'screens' / '11-inheritance-query.html'
screen.write_text(style + body, encoding='utf-8')
print(json.dumps({'screen': str(screen), 'worked_first_coordinate': first_coordinate}, ensure_ascii=False))
