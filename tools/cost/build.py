# Builds the cost and estimates workbook from the repo data.
#   python3 tools/cost/build.py [out.xlsx]
import json,sys
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.comments import Comment
import os
D=os.path.join(os.path.dirname(__file__),'..','..','data')+'/'
O=json.load(open(D+'outputs.json'));A={a['id']:a for a in json.load(open(D+'agents.json'))}
CS=json.load(open(D+'costing.json'))['roles']
R={k:(v['role'],v['baseSalary'],v['dayRate']) for k,v in CS.items()}
F={k:(v['enterpriseHeadcount'],v['agentShare']) for k,v in CS.items()}
wb=Workbook()
AR='Arial';BLUE=Font(name=AR,color='0000FF');B=Font(name=AR,bold=True);N=Font(name=AR)
H=Font(name=AR,bold=True,color='FFFFFF');HF=PatternFill('solid',fgColor='0E4D57');YF=PatternFill('solid',fgColor='FFF2B3')
TF=PatternFill('solid',fgColor='E3EDEF');GREEN=Font(name=AR,color='008000');T1=Font(name=AR,bold=True,size=18,color='0E4D57');SUB=Font(name=AR,italic=True,color='5B6C75')
thin=Side(style='thin',color='C9D3D7');BOT=Border(bottom=thin)
CUR='$#,##0;($#,##0);-';PCT='0%'
def head(ws,r,vals):
  for i,v in enumerate(vals,1):
    c=ws.cell(r,i,v);c.font=H;c.fill=HF;c.alignment=Alignment(wrap_text=True,vertical='center')
  ws.row_dimensions[r].height=32
def title(ws,t,s):
  ws['A1']=t;ws['A1'].font=T1;ws['A2']=s;ws['A2'].font=SUB
def widths(ws,ws_):
  for k,v in ws_.items(): ws.column_dimensions[k].width=v
def styl(ws):
  for row in ws.iter_rows():
    for c in row:
      if c.font.name!=AR: c.font=Font(name=AR,bold=c.font.b,italic=c.font.i,color=c.font.color,size=c.font.sz)
# ---------- Inputs
I=wb.active;I.title='Inputs'
title(I,'Inputs','Change the yellow cells (blue text). Every other tab recalculates from these.')
inputs=[('Build estimate',None,None),
('Day rate to build Muster (AUD)',1200,'Blended day rate for the Muster build team. Assumption.'),
('Days to build one S template',0.5,'Short document or record.'),
('Days to build one M template',1,'Structured document, diagram or dataset.'),
('Days to build one L template',2,'Code, test suite, dashboard or prototype.'),
('Human team (Sydney)',None,None),
('Employer on-costs (% of base salary)',0.25,'Super 12% (2026-27 SG rate), NSW payroll tax 5.45% above $1.2M threshold, workers comp, leave loading, LSL.'),
('Overheads per person per year (AUD)',15000,'Laptop, software, desk, training. Assumption.'),
('Recruitment, one-off (% of base salary)',0.15,'Typical agency fee. Assumption.'),
('Contractor billable days per year',220,'Assumption.'),
('Enterprise scenario',None,None),
('Human review effort kept on agent work',0.20,'Share of the agent-done work a person still spends reviewing. Assumption.'),
('Agent copies per FTE of work handed to agents',2,'Several agent instances run in parallel. Assumption.'),
('Run cost per agent copy per year (AUD)',12000,'Model usage, connectors, compute, licences. Assumption.'),
('Agent platform and AgentOps team per year (AUD)',900000,'Muster Hub hosting, monitoring and ~4 FTE to run it. Assumption.')]
NM={};r=4
for lab,v,note in inputs:
  if v is None:
    I.cell(r,1,lab).font=Font(name=AR,bold=True,color='0E4D57',size=12);r+=1;continue
  I.cell(r,1,lab).font=N;c=I.cell(r,2,v);c.font=BLUE;c.fill=YF
  c.number_format=PCT if isinstance(v,float) and v<1 else ('$#,##0' if '(AUD)' in lab else '0.0' if isinstance(v,float) else '0')
  I.cell(r,3,note).font=SUB;NM[lab]=f'Inputs!$B${r}';r+=1
widths(I,{'A':48,'B':14,'C':95})
g=lambda k:[v for kk,v in NM.items() if kk.startswith(k)][0]
DR,SD,MD,LD=g('Day rate'),g('Days to build one S'),g('Days to build one M'),g('Days to build one L')
OC,OH,RC,CD=g('Employer on-costs'),g('Overheads'),g('Recruitment'),g('Contractor billable')
RV,AC,RUN,PLAT=g('Human review'),g('Agent copies'),g('Run cost'),g('Agent platform')
# ---------- Artefact list
L=wb.create_sheet('Artefact list');title(L,'Artefact list','Every artefact the 75 agents generate, with its build size. Days and cost are formulas.')
head(L,4,['Role family','Agent','Artefact','Generating system','Size','Build days','Build cost (AUD)'])
rows=sorted(O,key=lambda o:(A[o['agent']]['roleFamily'],o['agent'],o['name']))
for i,o in enumerate(rows,5):
  L.append([A[o['agent']]['roleFamily'],o['agent'],o['name'],o['system'],o['size'],f'=IF(E{i}="S",{SD},IF(E{i}="M",{MD},{LD}))',f'=F{i}*{DR}'])
  L.cell(i,7).number_format=CUR
last=4+len(rows);L.freeze_panes='C5';L.auto_filter.ref=f'A4:G{last}'
widths(L,{'A':30,'B':36,'C':58,'D':30,'E':7,'F':11,'G':16})
# ---------- Build estimate
E=wb.create_sheet('Build estimate',1);title(E,'Build estimate','One-off cost to build Muster: the artefact templates plus the platform.')
E['A4']='Artefact templates by size';E['A4'].font=Font(name=AR,bold=True,color='0E4D57',size=12)
head(E,5,['Size','Artefacts','Build days','Cost (AUD)'])
for i,(sz,lab) in enumerate([('S','S: short document or record'),('M','M: structured document, diagram or dataset'),('L','L: code, tests, dashboard or prototype')],6):
  E.cell(i,1,lab);E.cell(i,2,f"=COUNTIF('Artefact list'!$E$5:$E${last},\"{sz}\")");E.cell(i,3,f"=SUMIF('Artefact list'!$E$5:$E${last},\"{sz}\",'Artefact list'!$F$5:$F${last})");E.cell(i,4,f'=C{i}*{DR}')
E['A9']='Templates total';E['B9']='=SUM(B6:B8)';E['C9']='=SUM(C6:C8)';E['D9']='=SUM(D6:D8)'
E['A11']='Muster Hub platform';E['A11'].font=Font(name=AR,bold=True,color='0E4D57',size=12)
head(E,12,['Component','','Build days','Cost (AUD)'])
plat=[('Foundation: registry, client profiles, vault, login',8),('Tool router (MCP proxy, read-only defaults, logging)',8),('Output store and publishing',8),('Muster Diagrams',6),('Muster Risk Register',12),('Muster Catalogue Lite',12),('Hardening, security review, pilot',8)]
for i,(n,d) in enumerate(plat,13):
  E.cell(i,1,n);c=E.cell(i,3,d);c.font=BLUE;c.fill=YF;E.cell(i,4,f'=C{i}*{DR}')
E['A20']='Platform total';E['C20']='=SUM(C13:C19)';E['D20']='=SUM(D13:D19)'
E['A22']='TOTAL ONE-OFF BUILD (templates + platform)';E['C22']='=C9+C20';E['D22']='=D9+D20'
E['A24']='By role family';E['A24'].font=Font(name=AR,bold=True,color='0E4D57',size=12)
head(E,25,['Role family','Artefacts','Build days','Cost (AUD)'])
fams=sorted({A[o['agent']]['roleFamily'] for o in O})
for i,f in enumerate(fams,26):
  E.cell(i,1,f);E.cell(i,2,f"=COUNTIF('Artefact list'!$A$5:$A${last},A{i})");E.cell(i,3,f"=SUMIF('Artefact list'!$A$5:$A${last},A{i},'Artefact list'!$F$5:$F${last})");E.cell(i,4,f'=C{i}*{DR}')
fl=25+len(fams);E.cell(fl+1,1,'Total');E.cell(fl+1,2,f'=SUM(B26:B{fl})');E.cell(fl+1,3,f'=SUM(C26:C{fl})');E.cell(fl+1,4,f'=SUM(D26:D{fl})')
for rr in (9,20,22,fl+1):
  for cc in range(1,5): E.cell(rr,cc).font=B;E.cell(rr,cc).fill=TF
for rr in range(6,fl+2): E.cell(rr,4).number_format=CUR
widths(E,{'A':50,'B':12,'C':13,'D':16})
# ---------- Team cost (75 roles)
T=wb.create_sheet('Team cost (75 roles)',2);title(T,'Team cost: one person per agent role','If each of the 75 agents were a person in Sydney. Salaries and day rates are estimates benchmarked against 2026 salary guides (Robert Half, Hays, Morgan McKinley, Payscale).')
head(T,4,['Agent','Equivalent human role','Role family','Base salary (AUD)','On-costs','Overheads','Fully loaded per year','Contractor day rate (AUD)','Contractor per year'])
order=sorted(R,key=lambda k:(A[k]['roleFamily'],k))
for i,k in enumerate(order,5):
  t,b,d=R[k]
  T.append([k,t,A[k]['roleFamily'],b,f'=D{i}*{OC}',f'={OH}',f'=D{i}+E{i}+F{i}',d if d else 'n/a',f'=IF(ISNUMBER(H{i}),H{i}*{CD},G{i})'])
  T.cell(i,4).font=BLUE;T.cell(i,8).font=BLUE
tl=4+len(order);tt=tl+2
T.cell(tt,1,'TOTAL (75 people)');[T.cell(tt,c,f'=SUM({col}5:{col}{tl})') for c,col in [(4,'D'),(5,'E'),(6,'F'),(7,'G'),(9,'I')]]
T.cell(tt+1,1,'Recruitment, one-off');T.cell(tt+1,7,f'=D{tt}*{RC}')
T.cell(tt+2,1,'First-year cost (permanent, incl. recruitment)');T.cell(tt+2,7,f'=G{tt}+G{tt+1}')
for rr in range(tt,tt+3):
  for cc in range(1,10): T.cell(rr,cc).font=B;T.cell(rr,cc).fill=TF
for rr in range(5,tt+3):
  for cc in (4,5,6,7,8,9): T.cell(rr,cc).number_format=CUR
T.cell(tl+6,1,'Executive roles (CDO, CIO, CISO, CTO) are costed as permanent in the contractor column.').font=SUB
T.freeze_panes='B5';widths(T,{'A':40,'B':42,'C':34,'D':15,'E':13,'F':12,'G':17,'H':15,'I':17})
# ---------- Enterprise scale
S=wb.create_sheet('Enterprise scale',3);title(S,'Enterprise scale: humans only vs humans + agents','A ~1,040-person enterprise technology function. Blue cells are estimates you can change.')
head(S,4,['Agent','Equivalent human role','Enterprise headcount (humans only)','Loaded cost per person','Humans-only cost per year','Share of work agents can do','People needed with agents','Agent copies running','Humans + agents cost per year','Saving per year'])
for i,k in enumerate(order,5):
  fte,a=F[k];tr=5+order.index(k)
  S.append([k,R[k][0],fte,f"='Team cost (75 roles)'!G{tr}",f'=C{i}*D{i}',a,f'=MAX(1,ROUNDUP(C{i}*(1-F{i}*(1-{RV})),0))',f'=ROUNDUP(C{i}*F{i}*{AC},0)',f'=G{i}*D{i}+H{i}*{RUN}',f'=E{i}-I{i}'])
  S.cell(i,3).font=BLUE;S.cell(i,6).font=BLUE;S.cell(i,4).font=GREEN;S.cell(i,6).number_format=PCT
el=4+len(order);et=el+2
S.cell(et,1,'TOTAL');[S.cell(et,c,f'=SUM({col}5:{col}{el})') for c,col in [(3,'C'),(5,'E'),(7,'G'),(8,'H'),(9,'I'),(10,'J')]]
S.cell(et+1,1,'Agent platform and AgentOps team');S.cell(et+1,9,f'={PLAT}');S.cell(et+1,10,f'=-{PLAT}')
S.cell(et+2,1,'Net saving per year');S.cell(et+2,10,f'=J{et}+J{et+1}')
S.cell(et+3,1,'Saving as % of humans-only cost');S.cell(et+3,10,f'=IF(E{et}=0,0,J{et+2}/E{et})');S.cell(et+3,10).number_format='0.0%'
for rr in range(et,et+4):
  for cc in range(1,11): S.cell(rr,cc).font=B;S.cell(rr,cc).fill=TF
for rr in range(5,et+3):
  for cc in (4,5,9,10): S.cell(rr,cc).number_format=CUR
S.freeze_panes='B5';widths(S,{'A':40,'B':36,'C':14,'D':14,'E':17,'F':12,'G':13,'H':12,'I':17,'J':16})
# ---------- Overview (first)
V=wb.create_sheet('Overview',0);title(V,'Muster: cost and estimates at a glance','All figures in AUD and calculated from the other tabs. Change assumptions on the Inputs tab.')
rowsV=[('Build Muster (one-off)',None,None),
('Artefact templates',"='Build estimate'!B9","='Build estimate'!D9",'templates'),
('Muster Hub platform',None,"='Build estimate'!D20",None),
('Total one-off build',None,"='Build estimate'!D22",None),
('One person per agent role (75 people)',None,None),
('Permanent staff, per year',75,f"='Team cost (75 roles)'!G{tt}",'people'),
('First year incl. recruitment',None,f"='Team cost (75 roles)'!G{tt+2}",None),
('Contractors, per year',None,f"='Team cost (75 roles)'!I{tt}",None),
('Enterprise scale (~1,040-person technology function)',None,None),
('Humans only, per year',f"='Enterprise scale'!C{et}",f"='Enterprise scale'!E{et}",'people'),
('Humans + agents, per year (incl. platform)',f"='Enterprise scale'!G{et}",f"='Enterprise scale'!I{et}+'Enterprise scale'!I{et+1}",'people'),
('Agent copies running',f"='Enterprise scale'!H{et}",None,'copies'),
('Net saving per year',None,f"='Enterprise scale'!J{et+2}",None),
('Saving as % of humans-only cost',None,f"='Enterprise scale'!J{et+3}",None)]
head(V,4,['Item','Count','Cost (AUD)','Unit'])
r=5
for lab,cnt,cost,*u in rowsV:
  if cnt is None and cost is None:
    V.cell(r,1,lab).font=Font(name=AR,bold=True,color='0E4D57',size=12);r+=1;continue
  V.cell(r,1,lab);c1=V.cell(r,2,cnt);c2=V.cell(r,3,cost);V.cell(r,4,u[0] if u and u[0] else '')
  c2.number_format='0.0%' if 'Saving as' in lab else CUR;c1.number_format='#,##0'
  if isinstance(cost,str):c2.font=GREEN
  if isinstance(cnt,str):c1.font=GREEN
  if lab.startswith(('Total','Net','First')):
    for cc in range(1,5):V.cell(r,cc).font=Font(name=AR,bold=True,color='008000' if cc in(2,3) and V.cell(r,cc).value else '000000');V.cell(r,cc).fill=TF
  r+=1
r+=1
for t in ['How to read this workbook','Inputs: every assumption, in yellow. Change these and everything updates.','Build estimate: one-off cost of the artefact templates (by size and role family) and the platform.','Team cost (75 roles): one person per agent role, permanent and contractor.','Enterprise scale: a large team with and without agents doing part of the work.','Artefact list: all 500 artefacts with size, build days and cost.','Colour key: blue = input you can change · black = formula · green = linked from another tab.','Caveats: salaries and agent shares are estimates; an enterprise rollout would add security, access, audit and change costs beyond the build.']:
  V.cell(r,1,t).font=B if t.startswith('How') else SUB;r+=1
widths(V,{'A':52,'B':12,'C':18,'D':10})
for ws in wb: ws.sheet_view.showGridLines=False;styl(ws)
OUT=sys.argv[1] if len(sys.argv)>1 else 'dist/Muster_Cost_Estimates.xlsx';os.makedirs(os.path.dirname(os.path.abspath(OUT)),exist_ok=True);wb.save(OUT)
