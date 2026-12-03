import pathlib,numpy as np,matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, Rectangle
matplotlib.font_manager.fontManager.addfont(pathlib.Path(__file__).parent/'fonts/SourceHanSansSC-Regular.otf')
plt.rcParams.update({'font.family':'Source Han Sans SC','font.size':12,'svg.fonttype':'path','axes.spines.top':False,'axes.spines.right':False,'axes.labelcolor':'#20242b','text.color':'#20242b','axes.prop_cycle':plt.cycler(color=['#3553ff','#657080','#277d87'])})
out=pathlib.Path(__file__).parent.resolve()/'figures'
out.mkdir(exist_ok=True)
def save(name,fig):
 fig.tight_layout(pad=1.4);fig.savefig(out/f'{name}.svg',bbox_inches='tight');plt.close(fig)
 path=out/f'{name}.svg'
 path.write_text('\n'.join(line.rstrip() for line in path.read_text(encoding='utf8').splitlines())+'\n',encoding='utf8')
def ax2():
 f,a=plt.subplots(figsize=(6.4,3.4));a.axhline(0,color='#c3c8d0',lw=.8);a.axvline(0,color='#c3c8d0',lw=.8);a.set_aspect('equal');a.grid(alpha=.15);return f,a
f,a=ax2()
for end,col in [((1,1),'#657080'),((1,-1),'#657080'),((3,1),'#3553ff')]:a.annotate('',xy=end,xytext=(0,0),arrowprops={'arrowstyle':'->','lw':2,'color':col})
a.plot([1,2,3],[1,2,1],'--',color='#657080');a.text(.6,1.25,r'$b_1=(1,1)$');a.text(.6,-1.35,r'$b_2=(1,-1)$');a.text(2.3,.5,r'$x=(3,1)$');a.set(xlim=(-.5,4),ylim=(-1.7,2.6),xlabel='$x_1$',ylabel='$x_2$');save('basis',f)
f,a=ax2();a.plot([-.3,3.4],[-.3,3.4],color='#657080');
for end in [(3,1),(2,2)]:a.annotate('',xy=end,xytext=(0,0),arrowprops={'arrowstyle':'->','lw':2,'color':'#3553ff'})
a.annotate('',xy=(3,1),xytext=(2,2),arrowprops={'arrowstyle':'->','lw':1.8,'color':'#277d87'});a.text(3.05,.9,'b');a.text(1.7,2.2,'p');a.text(2.7,1.7,'r');a.set(xlim=(-.4,3.8),ylim=(-.4,3.6),xlabel='$x_1$',ylabel='$x_2$');save('projection',f)
f,a=plt.subplots(figsize=(6.4,2));a.axis('off')
for i,t in enumerate(['$v_3$','$v_2$','$v_1$','$0$']):
 a.text(.1+i*.26,.5,t,ha='center',va='center',fontsize=20,transform=a.transAxes)
 if i<3:a.annotate('',xy=(.29+i*.26,.5),xytext=(.15+i*.26,.5),xycoords='axes fraction',arrowprops={'arrowstyle':'->','color':'#3553ff','lw':2});a.text(.22+i*.26,.7,r'$A-\lambda I$',ha='center',transform=a.transAxes,fontsize=11)
save('jordan',f)
t=np.linspace(0,2*np.pi,300);f,a=ax2();a.plot(np.cos(t),np.sin(t),label='输入单位圆',color='#657080');a.plot(3*np.cos(t),np.sin(t),label='输出椭圆',color='#3553ff');a.set(xlim=(-3.5,3.5),ylim=(-1.5,1.8),xlabel='$x_1$',ylabel='$x_2$');a.legend(loc='upper center',ncol=2,frameon=False);save('svd',f)
f,a=plt.subplots(figsize=(6.4,2.7));
for c in [2,5,9]:a.add_patch(Circle((c,0),.2,fc='#e6ebff',ec='#3553ff',lw=2));a.plot(c,0,'+',color='#3553ff');a.text(c,.36,f'圆心 {c}',ha='center')
a.axhline(0,color='#657080',lw=.7);a.set(xlim=(1,10),ylim=(-.7,.8),xlabel='实部',ylabel='虚部');a.set_aspect('equal');save('gersh',f)
f,a=ax2();a.plot([0,1,0,-1,0],[1,0,-1,0,1],label='$p=1$');a.plot(np.cos(t),np.sin(t),label='$p=2$');a.plot([-1,1,1,-1,-1],[-1,-1,1,1,-1],label=r'$p=\infty$');a.legend(loc='upper left',bbox_to_anchor=(1,1),frameon=False);a.set(xlim=(-1.4,1.4),ylim=(-1.4,1.4),xlabel='$x_1$',ylabel='$x_2$');save('norms',f)
t=np.linspace(0,6,200);f,a=plt.subplots(figsize=(6.4,3));a.plot(t,t*np.exp(-t),label=r'$x_1=t e^{-t}$');a.plot(t,np.exp(-t),label=r'$x_2=e^{-t}$');a.set(xlabel='$t$',ylabel='分量值');a.legend(frameon=False);a.grid(alpha=.2);save('decay',f)
f,a=plt.subplots(figsize=(6.4,3));a.axis('off')
for x,title,labels in [(.03,'输入空间',[(r'$\mathcal{R}(A^H)$','维数 r'),(r'$\mathcal{N}(A)$','维数 n-r')]),(.64,'输出空间',[(r'$\mathcal{R}(A)$','维数 r'),(r'$\mathcal{N}(A^H)$','维数 m-r')])]:
 a.text(x+.15,.95,title,ha='center',transform=a.transAxes)
 for j,(l,d) in enumerate(labels):
  y=.52-j*.4;a.add_patch(Rectangle((x,y),.3,.3,transform=a.transAxes,fc='#f1f4ff' if j==0 else '#f4f5f7',ec='#3553ff' if j==0 else '#657080'));a.text(x+.15,y+.2,l,ha='center',transform=a.transAxes);a.text(x+.15,y+.07,d,ha='center',fontsize=10,transform=a.transAxes)
a.annotate('',xy=(.63,.68),xytext=(.34,.68),xycoords='axes fraction',arrowprops={'arrowstyle':'->','color':'#3553ff','lw':2});a.text(.48,.76,'A',ha='center',transform=a.transAxes);a.text(.48,.23,r'$A x=0$',ha='center',transform=a.transAxes);save('spaces',f)
f,a=plt.subplots(figsize=(6.4,3));a.axis('off')
for i,j,l in [(0,0,'11'),(1,0,'21'),(0,1,'12'),(1,1,'22')]:
 x=.05+j*.14;y=.63-i*.25;a.add_patch(Rectangle((x,y),.14,.25,transform=a.transAxes,fc='#e6ebff' if j==0 else '#eef4f5',ec='#657080'));a.text(x+.07,y+.125,'$x_{'+l+'}$',ha='center',va='center',transform=a.transAxes)
for k,l in enumerate(['11','21','12','22']):
 y=.77-k*.18;a.add_patch(Rectangle((.72,y),.17,.18,transform=a.transAxes,fc='#e6ebff' if k<2 else '#eef4f5',ec='#657080'));a.text(.805,y+.09,'$x_{'+l+'}$',ha='center',va='center',transform=a.transAxes)
a.annotate('',xy=(.66,.57),xytext=(.39,.57),xycoords='axes fraction',arrowprops={'arrowstyle':'->','color':'#3553ff','lw':2});a.text(.525,.72,'vec',ha='center',transform=a.transAxes);save('vec',f)
f,a=plt.subplots(figsize=(6.4,3));tt=np.linspace(-.2,2.2,100);a.plot(tt,7/6+tt/2,label='最小二乘直线');a.scatter([0,1,2],[1,2,2],color='#20242b',zorder=3,label='观测点');a.vlines([0,1,2],[1,2,2],[7/6,5/3,13/6],color='#277d87',lw=2);a.set(xlabel='$t$',ylabel='$y$');a.legend(frameon=False);a.grid(alpha=.2);save('fit',f)
print('Created 10 vector figures')
