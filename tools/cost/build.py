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
('IT function size (people, humans only)',1040,'Total headcount of the technology function. Each role scales from its 1,040-person baseline. Try 200.'),
('Human review effort kept on agent work',0.20,'Share of the agent-done work a person still spends reviewing. Assumption.'),
('Agent copies per FTE of work handed to agents',2,'Several agent instances run in parallel. Assumption.'),
('Run cost per agent copy per year (AUD)',12000,'Model usage, connectors, compute, licences. Assumption.'),
('Agent platform, fixed part per year (AUD)',300000,'Muster Hub hosting and minimum ~1.5 FTE to run it, whatever the size. Assumption.'),
('Agent platform, extra per person in the IT function per year (AUD)',580,'Scales support and monitoring with size (~$900k total at 1,040 people). Assumption.')]
NM={};r=4
for lab,v,note in inputs:
  if v is None:
    I.cell(r,1,lab).font=Font(name=AR,bold=True,color='0E4D57',size=12);r+=1;continue
  I.cell(r,1,lab).font=N;c=I.cell(r,2,v);c.font=BLUE;c.fill=YF
  c.number_format=PCT if isinstance(v,float) and v<1 else ('$#,##0' if '(AUD)' in lab else '0.0' if isinstance(v,float) else '#,##0')
  I.cell(r,3,note).font=SUB;NM[lab]=f'Inputs!$B${r}';r+=1
widths(I,{'A':48,'B':14,'C':95})
g=lambda k:[v for kk,v in NM.items() if kk.startswith(k)][0]
DR,SD,MD,LD=g('Day rate'),g('Days to build one S'),g('Days to build one M'),g('Days to build one L')
OC,OH,RC,CD=g('Employer on-costs'),g('Overheads'),g('Recruitment'),g('Contractor billable')
RV,AC,RUN=g('Human review'),g('Agent copies'),g('Run cost');SIZE=g('IT function size');PLAT=f"({g('Agent platform, fixed')}+{g('Agent platform, extra')}*{SIZE})"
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
S=wb.create_sheet('Enterprise scale',3);title(S,'Enterprise scale: humans only vs humans + agents','Headcount per role scales from a 1,040-person baseline to the IT function size on the Inputs tab. FTE can be fractional (a role shared or part-time). Blue cells are estimates you can change.')
head(S,4,['Agent','Equivalent human role','Headcount, humans only (FTE)','Loaded cost per person','Humans-only cost per year','Share of work agents can do','People needed with agents (FTE)','Agent copies running','Humans + agents cost per year','Saving per year','Baseline headcount at 1,040'])
for i,k in enumerate(order,5):
  fte,a=F[k];tr=5+order.index(k)
  S.append([k,R[k][0],f'=K{i}*{SIZE}/1040',f"='Team cost (75 roles)'!G{tr}",f'=C{i}*D{i}',a,f'=C{i}*(1-F{i}*(1-{RV}))',f'=C{i}*F{i}*{AC}',f'=G{i}*D{i}+H{i}*{RUN}',f'=E{i}-I{i}',fte])
  for cc in (3,7,8): S.cell(i,cc).number_format='#,##0.0'
  S.cell(i,11).font=BLUE
  S.cell(i,6).font=BLUE;S.cell(i,4).font=GREEN;S.cell(i,6).number_format=PCT
el=4+len(order);et=el+2
S.cell(et,1,'TOTAL');[S.cell(et,c,f'=SUM({col}5:{col}{el})') for c,col in [(3,'C'),(5,'E'),(7,'G'),(8,'H'),(9,'I'),(10,'J')]]
S.cell(et+1,1,'Agent platform and AgentOps team');S.cell(et+1,9,f'={PLAT}');S.cell(et+1,10,f'=-{PLAT}')
S.cell(et+2,1,'Net saving per year');S.cell(et+2,10,f'=J{et}+J{et+1}')
S.cell(et+3,1,'Saving as % of humans-only cost');S.cell(et+3,10,f'=IF(E{et}=0,0,J{et+2}/E{et})');S.cell(et+3,10).number_format='0.0%'
for rr in range(et,et+4):
  for cc in range(1,11): S.cell(rr,cc).font=B;S.cell(rr,cc).fill=TF
for rr in range(5,et+3):
  for cc in (4,5,9,10): S.cell(rr,cc).number_format=CUR
S.freeze_panes='B5';widths(S,{'A':40,'B':36,'C':14,'D':14,'E':17,'F':12,'G':13,'H':12,'I':17,'J':16,'K':13})
for cc in (3,7,8): S.cell(et,cc).number_format='#,##0'
# ---------- Licensing
Lc=wb.create_sheet('Licensing',4);title(Lc,'Licensing: software and AI costs','Per-person tool licences by role family, org-wide platforms, agent accounts and AI model usage. Blue cells are prices or assumptions you can change.')
# A) assumptions
Lc['A4']='Licensing assumptions';Lc['A4'].font=Font(name=AR,bold=True,color='0E4D57',size=12)
la=[('AUD per 1 USD',1.52,'0.00','Exchange-rate assumption; update to today\'s rate.'),
('Share of agent copies that need their own paid tool seat',0.5,PCT,'Many tools license agents as users or service accounts; the rest work through the API or a shared integration. Assumption.'),
('Artefacts generated per agent copy per month',60,'0','Assumption.'),
('Input tokens per artefact (incl. context, tool results, retries)',200000,'#,##0','Assumption; agents read a lot of context.'),
('Output tokens per artefact',25000,'#,##0','Assumption.'),
('Model input price (USD per million tokens)',4,'$0.00','Claude Opus 5.5 list price, Nov 2026.'),
('Model output price (USD per million tokens)',20,'$0.00','Claude Opus 5.5 list price, Nov 2026.'),
('Include org-wide platforms (1 = yes, 0 = no)',1,'0','Set to 0 if the client already owns these and they do not change with headcount.')]
LA={}
for i,(lab,v,fmt,note) in enumerate(la,5):
  Lc.cell(i,1,lab);c=Lc.cell(i,2,v);c.font=BLUE;c.fill=YF;c.number_format=fmt;Lc.cell(i,3,note).font=SUB;LA[len(LA)]=f'$B${i}'
FX,ASH,APM,TIN,TOUT,PIN,POUT,ORGON=[LA[k] for k in range(8)]
# B) price list
r0=15;Lc.cell(r0-1,1,'Per-person tool prices (list, per user per month)').font=Font(name=AR,bold=True,color='0E4D57',size=12)
head(Lc,r0,['Tool','Plan','Price','Currency','Price in AUD','Source / basis'])
tools=[('Microsoft 365','E3',58.40,'AUD','Microsoft AU list price, paid yearly (Dec 2026)'),
('Claude','Enterprise seat (usage billed separately)',20,'USD','Anthropic, $20/seat/month billed annually (2026)'),
('Jira','Premium (~1,000 users)',14.90,'USD','Atlassian: 1,000 users USD 179,000/yr from 13 Oct 2026'),
('Confluence','Premium (~1,000 users)',11,'USD','Estimate; Atlassian publishes tiered rates similar to Jira'),
('GitHub','Enterprise',21,'USD','GitHub list price'),
('GitHub Copilot','Business',19,'USD','GitHub docs: $19/user/month'),
('Figma','Organization, Full seat',55,'USD','Figma pricing, annual'),
('Figma','Organization, Collab seat',5,'USD','Figma pricing, annual'),
('Miro','Business',20,'USD','Third-party comparison of Miro list price'),
('Lucid','Enterprise (est.)',11,'USD','Estimate'),
('ServiceNow','ITSM fulfiller, 500-999 band, Professional',95,'USD','Redress Compliance benchmark; ServiceNow publishes no list price'),
('PagerDuty','Business (est.)',41,'USD','Estimate within published $0-49 range'),
('Salesforce','Enterprise (est.)',165,'USD','Estimate'),
('Workday / HR suite','Per HR user (est.)',40,'USD','Estimate; usually priced per employee by quote')]
for i,(t,p,pr,cur,src) in enumerate(tools,r0+1):
  Lc.cell(i,1,t);Lc.cell(i,2,p);c=Lc.cell(i,3,pr);c.font=BLUE;c.number_format='#,##0.00';Lc.cell(i,4,cur);Lc.cell(i,5,f'=IF(D{i}="AUD",C{i},C{i}*{FX})').number_format='$#,##0.00';Lc.cell(i,6,src).font=SUB
pt0,pt1=r0+1,r0+len(tools)
# C) family x tool matrix
m0=pt1+3;Lc.cell(m0-1,1,'Which tools each role family needs (1 = licensed per person)').font=Font(name=AR,bold=True,color='0E4D57',size=12)
tl=[f'{t} ({p.split(",")[0].split(" (")[0]})' if t in('Figma',) else t for t,p,*_ in tools]
head(Lc,m0,['Role family']+tl+['Per person per month (AUD)','Agent-seat tools per month (AUD)'])
base={'Microsoft 365','Claude','Jira','Confluence'}
eng={'Application Platform','DevOps','Software Engineering','Technology Infrastructure Platform','Data & Analytics','Computational Science','Testing'}
ops={'Service Management','Information & Cyber Security','Technology Infrastructure Platform','Application Platform'}
work={'Business Analysis','Agile Delivery','Product Management','Change Management','Architecture','Project Delivery','Technology Executive','Human Resource & Workforce Management','Learning & Development','Digital Product Development, Sales & Marketing'}
def need(f,idx):
  t,p=tools[idx][0],tools[idx][1]
  if t in base: return 1
  if t in('GitHub','GitHub Copilot'): return 1 if f in eng else 0
  if t=='Figma' and 'Full' in p: return 1 if f=='Experience Design' else 0
  if t=='Figma' and 'Collab' in p: return 1 if f in work else 0
  if t=='Miro': return 1 if f in work|{'Experience Design'} else 0
  if t=='Lucid': return 1 if f in {'Architecture','Business Analysis','Audio-Visual','Service Management'} else 0
  if t=='ServiceNow': return 1 if f in ops|{'Audio-Visual'} else 0
  if t=='PagerDuty': return 1 if f in {'DevOps','Information & Cyber Security','Technology Infrastructure Platform','Service Management'} else 0
  if t=='Salesforce': return 1 if f=='Digital Product Development, Sales & Marketing' else 0
  if t.startswith('Workday'): return 1 if f=='Human Resource & Workforce Management' else 0
  return 0
from openpyxl.utils import get_column_letter as CL
nT=len(tools);lastT=CL(1+nT)
for i,f in enumerate(fams,m0+1):
  Lc.cell(i,1,f)
  for j in range(nT):
    c=Lc.cell(i,2+j,need(f,j));c.font=BLUE;c.alignment=Alignment(horizontal='center')
  # price row as transposed: use SUMPRODUCT with TRANSPOSE-free approach: build explicit sum
  terms='+'.join(f'{CL(2+j)}{i}*$E${pt0+j}' for j in range(nT))
  Lc.cell(i,2+nT,f'={terms}').number_format=CUR
  aterms='+'.join(f'{CL(2+j)}{i}*$E${pt0+j}' for j in range(nT) if tools[j][0] not in('Microsoft 365','Claude'))
  Lc.cell(i,3+nT,f'={aterms}').number_format=CUR
mf0,mf1=m0+1,m0+len(fams);PPc=CL(2+nT);APc=CL(3+nT)
# D) org-wide platforms
o0=mf1+3;Lc.cell(o0-1,1,'Org-wide platforms (annual at 1,040 people; scaled to the IT function size, except Muster Hub hosting)').font=Font(name=AR,bold=True,color='0E4D57',size=12)
head(Lc,o0,['Platform','Basis','Annual (USD)','','Annual (AUD)','Source / basis'])
orgp=[('Datadog','500 hosts × (Infra Pro $15 + APM $31) × 12',276000,'Datadog list prices per host per month (2026)'),
('Security stack (SIEM, EDR)','Splunk + CrowdStrike for ~1,000 users (est.)',450000,'Estimate; quote-based'),
('Compliance automation','Vanta enterprise (est.)',60000,'Estimate; quote-based'),
('Data catalogue','Atlan enterprise (est.)',120000,'Estimate; quote-based'),
('Data platform','Snowflake / Databricks consumption (est.)',600000,'Estimate; usage-based'),
('Cloud (AWS) for Muster Hub','Hosting, storage, logs (est.)',60000,'Estimate')]
for i,(n,b,v,src) in enumerate(orgp,o0+1):
  Lc.cell(i,1,n);Lc.cell(i,2,b);c=Lc.cell(i,3,v);c.font=BLUE;c.number_format='$#,##0';Lc.cell(i,5,f'=C{i}*{FX}*{ORGON}*'+('1' if n.startswith('Cloud') else f'{SIZE}/1040')).number_format=CUR;Lc.cell(i,6,src).font=SUB
og0,og1=o0+1,o0+len(orgp);Lc.cell(og1+1,1,'Org-wide total (AUD)').font=B;Lc.cell(og1+1,5,f'=SUM(E{og0}:E{og1})').number_format=CUR;Lc.cell(og1+1,5).font=B
ORGT=f'$E${og1+1}'
# E) AI model usage
a0=og1+4;Lc.cell(a0-1,1,'AI model usage for agents (API tokens)').font=Font(name=AR,bold=True,color='0E4D57',size=12)
ai=[('Cost per artefact (USD)',f'={TIN}/1000000*{PIN}+{TOUT}/1000000*{POUT}','$0.00'),
('Artefacts per year, all agent copies',f"='Enterprise scale'!H{et}*{APM}*12",'#,##0'),
('AI model cost per year (AUD)',f'=B{a0}*B{a0+1}*{FX}',CUR),
('Claude seats for people working with agents (AUD per year, already in the totals below)',f"='Enterprise scale'!G{et}*$E${pt0+1}*12",CUR)]
for i,(lab,fml,fmt) in enumerate(ai,a0):
  Lc.cell(i,1,lab);c=Lc.cell(i,2,fml);c.number_format=fmt
AIC=f'$B${a0+2}'
# F) per-role licence cost
p0=a0+7;Lc.cell(p0-1,1,'Licence cost by role, humans only vs humans + agents (AUD per year)').font=Font(name=AR,bold=True,color='0E4D57',size=12)
head(Lc,p0,['Agent','Role family','Per person per month','Humans-only headcount','Humans-only licences','People with agents','Agent copies','Agent seat licences','Humans + agents licences'])
for k_i,k in enumerate(order):
  i=p0+1+k_i;er=5+k_i
  Lc.cell(i,1,k);Lc.cell(i,2,A[k]['roleFamily'])
  Lc.cell(i,3,f'=INDEX(${PPc}${mf0}:${PPc}${mf1},MATCH(B{i},$A${mf0}:$A${mf1},0))').number_format=CUR
  Lc.cell(i,4,f"='Enterprise scale'!C{er}").font=GREEN
  Lc.cell(i,5,f'=C{i}*D{i}*12').number_format=CUR
  Lc.cell(i,6,f"='Enterprise scale'!G{er}").font=GREEN
  Lc.cell(i,7,f"='Enterprise scale'!H{er}").font=GREEN
  Lc.cell(i,8,f'=G{i}*{ASH}*INDEX(${APc}${mf0}:${APc}${mf1},MATCH(B{i},$A${mf0}:$A${mf1},0))*12').number_format=CUR
  Lc.cell(i,9,f'=C{i}*F{i}*12+H{i}').number_format=CUR
pl0,pl1=p0+1,p0+len(order);pt=pl1+2
Lc.cell(pt,1,'Per-person and agent-seat licences');[Lc.cell(pt,c,f'=SUM({CL(c)}{pl0}:{CL(c)}{pl1})') for c in (4,5,6,7,8,9)]
Lc.cell(pt+1,1,'Org-wide platforms');Lc.cell(pt+1,5,f'={ORGT}');Lc.cell(pt+1,9,f'={ORGT}')
Lc.cell(pt+2,1,'AI model usage (agents)');Lc.cell(pt+2,5,0);Lc.cell(pt+2,9,f'={AIC}')
Lc.cell(pt+3,1,'TOTAL LICENSING PER YEAR');Lc.cell(pt+3,5,f'=SUM(E{pt}:E{pt+2})');Lc.cell(pt+3,9,f'=SUM(I{pt}:I{pt+2})')
Lc.cell(pt+4,1,'Licensing saving with agents');Lc.cell(pt+4,9,f'=E{pt+3}-I{pt+3}')
for rr in range(pt,pt+5):
  for cc in range(1,10): Lc.cell(rr,cc).font=B;Lc.cell(rr,cc).fill=TF
  for cc in (5,8,9): Lc.cell(rr,cc).number_format=CUR
LIC_H,LIC_A,LIC_S=f"Licensing!E{pt+3}",f"Licensing!I{pt+3}",f"Licensing!I{pt+4}"
LIC_AI=f"Licensing!{AIC}"
Lc.cell(pt+6,1,'Notes: list prices before discounts (enterprises usually negotiate 20-45% off). Claude Enterprise seats are counted for every person; agents are billed for API tokens. The earlier $12k per agent copy on the Enterprise scale tab is a separate all-in allowance; compare it with the AI model line here.').font=SUB
Lc.freeze_panes='B5'
widths(Lc,{'A':44,'B':40,'C':16,'D':12,'E':16,'F':14,'G':12,'H':16,'I':18})
for j in range(nT+2): Lc.column_dimensions[CL(2+j)].width=max(Lc.column_dimensions[CL(2+j)].width or 0,13)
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
('Enterprise scale (IT function size set on Inputs)',None,None),
('Humans only, per year',f"='Enterprise scale'!C{et}",f"='Enterprise scale'!E{et}",'people'),
('Humans + agents, per year (incl. platform)',f"='Enterprise scale'!G{et}",f"='Enterprise scale'!I{et}+'Enterprise scale'!I{et+1}",'people'),
('Agent copies running',f"='Enterprise scale'!H{et}",None,'copies'),
('Net saving per year',None,f"='Enterprise scale'!J{et+2}",None),
('Saving as % of humans-only cost',None,f"='Enterprise scale'!J{et+3}",None),
('Licensing (software and AI, per year, list prices)',None,None),
('Humans only: tool licences and platforms',None,f"={LIC_H}",None),
('Humans + agents: tool licences, platforms and AI usage',None,f"={LIC_A}",None),
('of which AI model usage for agents',None,f"={LIC_AI}",None),
('Net licensing saving with agents',None,f"={LIC_S}",None)]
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
for t in ['How to read this workbook','Inputs: every assumption, in yellow. Change these and everything updates.','Build estimate: one-off cost of the artefact templates (by size and role family) and the platform.','Team cost (75 roles): one person per agent role, permanent and contractor.','Enterprise scale: a large team with and without agents doing part of the work.','Licensing: tool licences per role family, org-wide platforms, agent seats and AI model usage.','Artefact list: all 500 artefacts with size, build days and cost.','Colour key: blue = input you can change · black = formula · green = linked from another tab.','Caveats: salaries and agent shares are estimates; an enterprise rollout would add security, access, audit and change costs beyond the build.']:
  V.cell(r,1,t).font=B if t.startswith('How') else SUB;r+=1
widths(V,{'A':52,'B':12,'C':18,'D':10})
for ws in wb: ws.sheet_view.showGridLines=False;styl(ws)
OUT=sys.argv[1] if len(sys.argv)>1 else 'dist/Muster_Cost_Estimates.xlsx';os.makedirs(os.path.dirname(os.path.abspath(OUT)),exist_ok=True);wb.save(OUT)
