"""Keep the paper equation and the verified implementation direction separate."""
from pathlib import Path
import base64
import json
import math
import pymupdf

root = Path(__file__).resolve().parent
document = pymupdf.open(r'D:/JeremyLiew/Documents/Zotero/storage/HLEE742H/2023_Dong_DL-DKD_EN.pdf')
equation_rect = (334, 488, 536, 532)
equation_png = document[3].get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=pymupdf.Rect(equation_rect), alpha=False).tobytes('png')
(root / 'equation5.png').write_bytes(equation_png)
teacher = [0.8, 0.2]
student = [0.6, 0.4]
def kl(first, second):
    return sum(p*math.log(p/q) for p,q in zip(first, second))
forward = kl(teacher, student)
reverse = kl(student, teacher)
equal = kl(teacher, teacher)
(root / 'kl-direction-values.json').write_text(json.dumps({'kind':'teaching example','teacher':teacher,'student':student,'KL_teacher_student':forward,'KL_student_teacher':reverse,'equal_distributions_KL':equal,'paper_equation_crop_points':equation_rect}, indent=2)+'\n', encoding='utf-8')
shared = (root / 'screen.template.html').read_text(encoding='utf-8').split('</style>', 1)[0] + '</style>\n'
body = (root / 'kl-direction.template.html').read_text(encoding='utf-8')
body = body.replace('{{EQUATION5}}', 'data:image/png;base64,' + base64.b64encode(equation_png).decode('ascii'))
body = body.replace('{{FORWARD}}', f'{forward:.4f}').replace('{{REVERSE}}', f'{reverse:.4f}')
screen = root.parent.parent / 'screens' / '16-kl-direction.html'
screen.write_text(shared+body, encoding='utf-8')
print(json.dumps({'screen':str(screen),'forward':forward,'reverse':reverse,'equal':equal},ensure_ascii=False))
