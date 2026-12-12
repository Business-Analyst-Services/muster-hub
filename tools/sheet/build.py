# Builds the Sheet workbook (one tab per agent + a Sync tab) from the repo data.
#   python3 tools/sheet/build.py [out.xlsx]
import json,sys,os,hashlib,openpyxl
from openpyxl.styles import Font,PatternFill,Alignment
D=os.path.join(os.path.dirname(__file__),'..','..','data')
J=lambda f:json.load(open(os.path.join(D,f)))
AG={a['id']:a for a in J('agents.json')};SM=J('samples.json');ORD={'High':0,'Medium':1,'Low':2,'Not needed':3}
sha=lambda o:hashlib.sha256(json.dumps(o,separators=(',',':'),ensure_ascii=False).encode()).hexdigest()[:12]
items=sorted([dict(id=o['id'],agent=o['agent'],role_family=AG[o['agent']]['roleFamily'],output=o['name'],system=o['system'],output_type=o['type'],sample=SM[o['id']]) for o in J('outputs.json')],key=lambda x:(x['role_family'],ORD[AG[x['agent']]['ppnPriority']],x['agent']))
OUT=sys.argv[1] if len(sys.argv)>1 else 'dist/Muster_Agent_Output_Tabs.xlsx'; os.makedirs(os.path.dirname(os.path.abspath(OUT)),exist_ok=True)
wb=openpyxl.Workbook();wb.remove(wb.active)
from openpyxl.worksheet.table import Table, TableStyleInfo
OUTS=J('outputs.json');PO={a:AG[a]['ppnPriority'] for a in AG}
es=wb.create_sheet('Estimate');ow=wb.create_sheet('Outputs');sw=wb.create_sheet('Agent summary')
ow.append(['Agent','Output','Generating system','Size','Build days','PPN priority','Output type','Built-in fallback (if client lacks the tool)','Role family'])
ro=sorted(OUTS,key=lambda o:(ORD[PO[o['agent']]],o['agent']))
for i,o in enumerate(ro,start=2): ow.append([o['agent'],o['name'],o['system'],o['size'],f'=IF(D{i}="S",Estimate!$B$4,IF(D{i}="M",Estimate!$B$5,Estimate!$B$6))',PO[o['agent']],o['type'],o['fallback'],AG[o['agent']]['roleFamily']])
ow.add_table(Table(displayName='Outputs',ref=f'A1:I{len(ro)+1}',tableStyleInfo=TableStyleInfo(name='TableStyleLight1')))
for c,wd in zip('ABCDEFGHI',[30,44,26,7,10,12,12,40,26]): ow.column_dimensions[c].width=wd
ow.freeze_panes='B2'
sw.append(['Agent','Outputs','Build days','PPN priority','SFIA 9 skills','Systems that generate outputs','Role family'])
al=sorted(AG,key=lambda a:(ORD[PO[a]],a))
for i,a in enumerate(al,start=2):
    sk=', '.join(f"{x['code']} {x['name']}" for x in AG[a].get('sfia',[])) or ', '.join(AG[a]['sfiaSkills'])
    sw.append([a,f'=COUNTIF(Outputs!A:A,A{i})',f'=SUMIF(Outputs!A:A,A{i},Outputs!E:E)',PO[a],sk,', '.join(sorted({o['system'] for o in OUTS if o['agent']==a})),AG[a]['roleFamily']])
sw.add_table(Table(displayName='AgentSummary',ref=f'A1:G{len(al)+1}',tableStyleInfo=TableStyleInfo(name='TableStyleLight1')))
for c,wd in zip('ABCDEFG',[34,9,10,12,60,50,26]): sw.column_dimensions[c].width=wd
sw.freeze_panes='B2'
for r in [['Inputs (change these)'],['Day rate (AUD)',1200],['Days to build one output template, by size'],['S — short document or record',0.5],['M — structured document, diagram or dataset',1],['L — code, test suite, dashboard or prototype',2],[],['Output templates by PPN priority','Outputs','Build days','Cost (AUD)']]: es.append(r)
for i,pp in enumerate(['High','Medium','Low','Not needed'],start=9): es.append([pp,f'=COUNTIF(Outputs!F:F,A{i})',f'=SUMIF(Outputs!F:F,A{i},Outputs!E:E)',f'=C{i}*$B$2'])
es.append(['Total templates','=SUM(B9:B12)','=SUM(C9:C12)','=SUM(D9:D12)']);es.append([])
es.append(['Muster Hub platform','Days','Cost (AUD)'])
pl=[('Foundation: registry, client profiles, vault, login',8),('Tool router (MCP proxy, read-only defaults, logging)',8),('Output store and publishing',8),('Muster Diagrams',6),('Muster Risk Register',12),('Muster Catalogue Lite',12),('Hardening, security review, pilot',8)]
p0=es.max_row+1
for t,d in pl: r=es.max_row+1; es.append([t,d,f'=B{r}*$B$2'])
p1=es.max_row; es.append(['Platform total',f'=SUM(B{p0}:B{p1})',f'=SUM(C{p0}:C{p1})']); pt=es.max_row
es.append([]); es.append(['GRAND TOTAL (platform + all output templates)',f'=B{pt}+C13',f'=C{pt}+D13'])
for rr in [1,3,8,15,pt,pt+2]:
    for c in es[rr]: c.font=Font(bold=True)
for rr in range(9,pt+3):
    for col in 'CD':
        v=es[f'{col}{rr}'].value
        if isinstance(v,str) and '$B$2' in v: es[f'{col}{rr}'].number_format='$#,##0'
es[f'C{pt+2}'].number_format='$#,##0'; es['B2'].number_format='$#,##0'
for c,wd in zip('ABCD',[52,10,12,14]): es.column_dimensions[c].width=wd
HF=PatternFill('solid',fgColor='0E7C86');OF=PatternFill('solid',fgColor='EEF3F4')
used=set();order=[]
for it in items:
    if it['agent'] not in order: order.append(it['agent'])
for a in order:
    name=a[:31]
    i=2
    while name in used: name=a[:28]+f'-{i}';i+=1
    used.add(name);ws=wb.create_sheet(name)
    ws['A1']=a;ws['A1'].font=Font(bold=True,size=14)
    ws['A2']='Generic placeholder samples, one block per output';ws['A2'].font=Font(italic=True,color='5B6C75')
    r=4
    for it in [x for x in items if x['agent']==a]:
        sm=it['sample']
        ws.cell(r,1,it['output']).font=Font(bold=True,size=12,color='0E4D57')
        ws.cell(r,2,f"Generated in {it['system']} · {it['output_type']}").font=Font(italic=True,color='5B6C75');r+=1
        def hdr(vals):
            global r
            for j,v in enumerate(vals,1):
                c=ws.cell(r,j,v);c.font=Font(bold=True,color='FFFFFF');c.fill=HF
            r+=1
        def row(vals):
            global r
            for j,v in enumerate(vals,1):
                c=ws.cell(r,j,str(v) if v is not None else None)
                if v is not None: c.data_type='s'
                c.alignment=Alignment(wrap_text=True,vertical='top')
            r+=1
        k=sm['kind']
        if k=='doc':
            if sm.get('meta'):
                for m in sm['meta']:
                    ws.cell(r,1,m['k']).font=Font(bold=True,color='5B6C75'); c=ws.cell(r,2,m['v']); c.data_type='s'; r+=1
                r+=1
            for b in sm['blocks']:
                t=b['t']
                if t=='h': ws.cell(r,1,b['text']).font=Font(bold=True,size=11,color='1F5F7A'); r+=1
                elif t=='p': c=ws.cell(r,1,b['text']); c.alignment=Alignment(wrap_text=True,vertical='top'); r+=1
                elif t in ('ul','ol'):
                    for i,x in enumerate(b['items'],1): row([('%d.'%i) if t=='ol' else '•',x])
                elif t=='table':
                    hdr(b['columns'])
                    for x in b['rows']: row(x)
                elif t=='callout': c=ws.cell(r,1,{'info':'Note','warn':'Warning','ok':'Done','bad':'Risk'}.get(b.get('tone'),'Note')+': '+b['text']); c.font=Font(italic=True,color='5C4400'); r+=1
                elif t=='gherkin':
                    row(['Scenario',b['scenario']])
                    for kk in ('given','when','then'):
                        for i,g in enumerate(b[kk]): row(['And' if i else kk.title(),g])
                elif t=='flow':
                    hdr(['Step','Activity'])
                    for i,x in enumerate(b['steps'],1): row([i,x])
                elif t=='kpis':
                    hdr(['Measure','Value','Change'])
                    for x in b['tiles']: row([x['label'],x['value'],x.get('delta','')])
                elif t=='code':
                    hdr(['Code ('+b['language']+')'])
                    for line in b['code'].split('\n'): c=ws.cell(r,1,line); c.data_type='s'; c.font=Font(name='Courier New',size=10); r+=1
                r+=1
        elif k=='table':
            hdr(sm['columns'])
            for x in sm['rows']: row(x)
        elif k=='bullets':
            hdr(['Section','Content'])
            for s in sm['sections']:
                for j,p in enumerate(s['points']): row([s['heading'] if j==0 else None,p])
        elif k=='flow':
            hdr(['Step','Activity'])
            for j,s in enumerate(sm['steps'],1): row([j,s])
        elif k=='kpis':
            hdr(['Measure','Value'])
            for t in sm['tiles']: row([t['label'],t['value']])
            if sm.get('note'): row(['Note',sm['note']])
        elif k=='wireframe':
            hdr(['Order','Component'])
            for j,s in enumerate(sm['components'],1): row([j,s])
        elif k=='code':
            hdr([f"Code ({sm.get('language','')})"])
            for line in str(sm['code']).split('\n'):
                c=ws.cell(r,1,line);c.data_type='s';c.font=Font(name='Courier New',size=10);r+=1
        r+=1
    ws.column_dimensions['A'].width=34
    for col in 'BCDE': ws.column_dimensions[col].width=34
# one-page summary tab, first in the workbook
sm=wb.create_sheet('Summary',0);sm.append(['Agent','Role family','Artefacts','Main systems','Artefacts generated'])
from collections import Counter,OrderedDict
G=OrderedDict()
for o in OUTS: G.setdefault(o['agent'],[]).append(o)
import re as _re
for a in sorted(G,key=lambda a:(AG[a]['roleFamily'],a)):
    L=G[a];cnt=Counter(s for o in L for s in _re.split(r' \+ |, ',o['system']))
    sm.append([a,AG[a]['roleFamily'],len(L),', '.join(k for k,_ in cnt.most_common(3)),' · '.join(o['name'] for o in L)])
n=sm.max_row;sm.append([f'TOTAL: {len(G)} agents',None,f'=SUM(C2:C{n})',None,None])
for c in sm[1]+sm[n+1]: c.font=Font(bold=True)
for c,wd in zip('ABCDE',[34,26,10,30,110]): sm.column_dimensions[c].width=wd
for row in sm.iter_rows(min_row=2,max_row=n):
    for c in row: c.alignment=Alignment(wrap_text=True,vertical='top')
sm.freeze_panes='B2'
sy=wb.create_sheet('Sync',0); sy.append(['Output id','Agent','Output','Fingerprint'])
for it in items: sy.append([it['id'],it['agent'],it['output'],sha(it['sample'])])
for c in sy[1]: c.font=Font(bold=True)
sy.column_dimensions['A'].width=60; sy.column_dimensions['C'].width=44
wb.move_sheet('Sync',offset=len(wb.sheetnames)-1)
wb.save(OUT);print(len(order),'agent tabs + Sync ->',OUT)
