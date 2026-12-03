import sys,re,pathlib
root=pathlib.Path(__file__).parent.resolve()
import pypandoc,typst
s=(root/'book.tex').read_text(encoding='utf8')
s=re.sub(r'\\begin\{titlepage\}.*?\\end\{titlepage\}','',s,flags=re.S)
s=s.replace('\\tableofcontents','')
s=s.replace('\\includegraphics[width=.88\\textwidth]{#1}',r'\includegraphics[width=.88\textwidth]{#1}')
s=s.replace('.pdf}', '.svg}')
s=re.sub(r'\\source\{([^{}]*)\}', lambda m: '\\begin{quote}配读：'+m[1]+'\\end{quote}', s)
# Explicit numbering survives source conversion, including the preliminary chapter 0.
chapter=-1;section=0;appendix=False;lines=[]
for line in s.splitlines():
 if line==r'\appendix':appendix=True;chapter=-1;section=0
 m=re.match(r'\\chapter\{(.*)\}',line)
 if m:
  chapter+=1;section=0;prefix=('附录 '+chr(65+chapter)) if appendix else ('第 '+str(chapter)+' 章')
  line='\\chapter{'+prefix+'　'+m[1]+'}'
 m=re.match(r'\\section\{(.*)\}',line)
 if m:
  section+=1;prefix=(chr(65+chapter) if appendix else str(chapter))+'.'+str(section)
  line='\\section{'+prefix+'　'+m[1]+'}'
 lines.append(line)
s='\n'.join(lines)
body=pypandoc.convert_text(s,to='typst',format='latex',extra_args=['--wrap=none']).replace('\r','')
# Use a paginated, print-oriented style instead of the web sizes.
head=r'''
#set document(title: "矩阵论：从具体例子到结构与应用", author: "学习教材编写", date: datetime(year: 2026, month: 12, day: 3))
#set text(font: ("Cambria", "Matrix Text Serif", "SimSun"), size: 12pt, lang: "zh", fill: rgb("20242b"))
#set page(paper: "a4", margin: (left: 24mm, right: 23mm, top: 23mm, bottom: 23mm), numbering: "1", header: context { if counter(page).get().first() > 1 { text(size: 8pt, fill: rgb("657080"))[矩阵论 · 从具体例子到结构与应用]; line(length: 100%, stroke: 0.4pt + rgb("d5dbe4")) } })
#set par(justify: true, leading: .9em, spacing: 1.15em, first-line-indent: 2em)
#set heading(numbering: none)
#set math.equation(numbering: none)
#show math.equation: set text(font: "New Computer Modern Math")
#show heading.where(level: 1): it => { pagebreak(weak: true); block(sticky: true, above: 0pt, below: 16pt)[#text(font: ("Source Han Sans SC"), size: 24pt, fill: rgb("3553ff"), weight: "regular")[#it.body]] }
#show heading.where(level: 2): it => block(sticky: true, above: 16pt, below: 8pt)[#text(font: ("Source Han Sans SC"), size: 14.5pt, fill: rgb("3553ff"), weight: "regular")[#it.body]]
#show heading.where(level: 3): set text(size: 12pt, weight: "bold")
#set enum(indent: 1.6em, body-indent: .5em, spacing: 1em)
#set figure(gap: 7pt)
#show figure.caption: set text(size: 9.5pt, fill: rgb("4a5260"))
#set table(inset: 7pt, stroke: .3pt + rgb("ccd3df"))
#show table: set text(size: 9.5pt)
#show link: set text(fill: rgb("3553ff"))
#align(left)[
#v(28mm)
#text(size: 17pt, fill: rgb("3553ff"), font: "Consolas")[MATRIX THEORY]
#v(16mm)
#text(size: 38pt, font: "Source Han Sans SC")[矩阵论]
#v(7mm)
#text(size: 22pt, font: "Source Han Sans SC")[从具体例子到结构与应用]
#v(14mm)
#text(size: 14pt)[以工程矩阵论九章讲义为主线]
#v(3mm)
#text(size: 14pt)[配读《矩阵分析》第 3 版]
#v(16mm)
#line(length: 55mm, stroke: 2pt + rgb("3553ff"))
#v(8mm)
#text(size: 12pt)[基础解释　分步推导　几何图示　例题与练习]
#v(40mm)
#text(size: 11pt, fill: rgb("657080"))[初学者学习版 · 2026 年 12 月]
]
#pagebreak()
'''
# Insert clickable contents after the reading guide and before symbols.
needle='#heading(level: 1, numbering: none)[符号与约定]'
body=body.replace(' sect ', ' ∩ ').replace('times.circle', '⊗').replace(' xor ', ' ⊕ ')
body=re.sub(r'∥(.*?)∥', r'lr(‖ \1 ‖)', body)
body=body.replace('mat(delim: "[", 1, 2, 5; 3, 4, 11)', 'mat(delim: "[", augment: #2, 1, 2, 5; 3, 4, 11)').replace('mat(delim: "[", 1, 2, 5; 0, - 2, - 4)', 'mat(delim: "[", augment: #2, 1, 2, 5; 0, - 2, - 4)')
body=body.replace('columns: 2,', 'columns: (27%, 73%),')
body=re.sub(r'(== [^\n]*本章练习\n.*?)(?=\n= |\n#heading\(level: 1|\Z)', lambda m: '#block(breakable: false)[\n'+m[1]+'\n]\n', body, flags=re.S)
body=body.replace('#heading(level: 1, numbering: none)[怎样读这本书]', '#set par(leading: .75em, spacing: .9em)\n#heading(level: 1, numbering: none)[怎样读这本书]')
body=body.replace(needle, '#set par(leading: .9em, spacing: 1.15em)\n'+needle)
body=body.replace(needle, '#pagebreak(weak: true)\n#outline(title: [目录], depth: 2, indent: 1em)\n\n'+needle)
body=body.replace('#heading(level: 1, numbering: none)[综合例题', '#set par(leading: .8em, spacing: 1em)\n#heading(level: 1, numbering: none)[综合例题').replace('image("fit.svg")','image("fit.svg", width: 80%)')
body=body.replace('= 附录 A', '#set par(leading: .9em, spacing: 1.15em)\n= 附录 A')
body=body.replace('= 附录 C', '#set text(size: 11.5pt)\n#set par(leading: .8em, spacing: 1em)\n= 附录 C')
body=re.sub(r'image\("([^"/]+\.svg)"', r'image("/figures/\1"', body)
generated=root/'generated'
generated.mkdir(exist_ok=True)
(generated/'book.typ').write_text(head+body,encoding='utf8')
output=root/'矩阵论-从具体例子到结构与应用.pdf'
output.parent.mkdir(parents=True,exist_ok=True)
try:
 typst.compile(str(generated/'book.typ'),output=str(output),root=str(root),font_paths=[str(root/'fonts')])
 print('PDF:',output)
except Exception as e:
 print(getattr(e,'diagnostic',str(e)));raise
