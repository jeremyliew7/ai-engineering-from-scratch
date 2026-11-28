"""Extract the original Figure 2 and its teacher region for the local lesson screen."""
from pathlib import Path
import base64
import json
import pymupdf

root = Path(__file__).resolve().parent
source = Path(r"D:/JeremyLiew/Documents/Zotero/storage/HLEE742H/2023_Dong_DL-DKD_EN.pdf")
regions = {
    "figure2": (47, 104, 526, 296),
    "teacher": (120, 105, 445, 153),
}
document = pymupdf.open(source)
page = document[2]
template = (root / "screen.template.html").read_text(encoding="utf-8")
for name, coordinates in regions.items():
    png = page.get_pixmap(matrix=pymupdf.Matrix(3, 3), clip=pymupdf.Rect(coordinates), alpha=False).tobytes("png")
    (root / f"{name}.png").write_bytes(png)
    template = template.replace("{{" + name.upper() + "}}", "data:image/png;base64," + base64.b64encode(png).decode("ascii"))
screen = root.parent.parent / "screens" / "08-framework-teacher.html"
screen.write_text(template, encoding="utf-8")
(root / "source.json").write_text(json.dumps({
    "source_pdf": str(source), "zotero_attachment": "HLEE742H", "pdf_page": 3,
    "printed_page": 11304, "figure": 2, "crop_rectangles_points": regions,
    "note": "Original PDF regions rendered without redrawing. Explanatory text and outline belong to the tutor."
}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(json.dumps({"screen": str(screen), "images": [str(root / f"{name}.png") for name in regions]}, ensure_ascii=False))
