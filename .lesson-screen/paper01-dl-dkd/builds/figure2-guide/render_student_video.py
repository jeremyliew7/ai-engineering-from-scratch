"""Show the inherited student's video path using original Figure 2 regions."""
from pathlib import Path
import base64
import json
import pymupdf

root = Path(__file__).resolve().parent
source = Path(r"D:/JeremyLiew/Documents/Zotero/storage/HLEE742H/2023_Dong_DL-DKD_EN.pdf")
page = pymupdf.open(source)[2]
video_rect = (120, 185, 285, 295)
video_png = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=pymupdf.Rect(video_rect), alpha=False).tobytes("png")
(root / "student-video.png").write_bytes(video_png)
shared_style = (root / "screen.template.html").read_text(encoding="utf-8").split("</style>", 1)[0] + "</style>\n"
body = (root / "student-video.template.html").read_text(encoding="utf-8")
focus = [(130, 211), (184, 211), (184, 190), (278, 190), (278, 237), (184, 237), (184, 267), (130, 267)]
for name, png, rect in [
    ("FIGURE2", (root / "figure2.png").read_bytes(), (47, 104, 526, 296)),
    ("VIDEO", video_png, video_rect),
]:
    body = body.replace("{{" + name + "}}", "data:image/png;base64," + base64.b64encode(png).decode("ascii"))
    x0, y0, x1, y1 = rect
    points = " ".join(f"{x - x0},{y - y0}" for x, y in focus)
    svg = f'<svg class="paper-focus" viewBox="0 0 {x1-x0} {y1-y0}" aria-hidden="true"><polygon points="{points}" fill="none" stroke="var(--blueprint)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>'
    body = body.replace("{{" + name + "_FOCUS}}", svg)
screen = root.parent.parent / "screens" / "09-inheritance-video.html"
screen.write_text(shared_style + body, encoding="utf-8")
print(json.dumps({"screen": str(screen), "crop": str(root / "student-video.png"), "pdf_page": 3}, ensure_ascii=False))
