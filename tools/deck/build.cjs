const pptxgen=require('pptxgenjs');const fs=require('fs');
// Builds the Muster output mockups deck from the repo data.
//   node tools/deck/build.cjs [out.pptx]
const path=require('path');const crypto=require('crypto');
let applyTheme=async()=>{};try{if(process.env.PPTX_THEME_SCRIPT)({applyTheme}=require(process.env.PPTX_THEME_SCRIPT));}catch(e){}
const DATA=path.join(__dirname,'..','..','data');
const sha=(o)=>crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex').slice(0,12);
const J=(f)=>JSON.parse(fs.readFileSync(path.join(DATA,f)));
const AG=Object.fromEntries(J('agents.json').map(a=>[a.id,a]));const SM=J('samples.json');const ORD={High:0,Medium:1,Low:2,'Not needed':3};
const items=J('outputs.json').map(o=>({id:o.id,agent:o.agent,role_family:AG[o.agent].roleFamily,output:o.name,system:o.system,output_type:o.type,sample:SM[o.id],sha:sha(SM[o.id])}))
 .sort((a,b)=>a.role_family.localeCompare(b.role_family)||ORD[AG[a.agent].ppnPriority]-ORD[AG[b.agent].ppnPriority]||a.agent.localeCompare(b.agent));
const OUT=process.argv[2]||'dist/Muster_Agent_Output_Mockups.pptx';fs.mkdirSync(path.dirname(path.resolve(OUT)),{recursive:true});
const THEME={name:'Muster',headFontFace:'Cambria',bodyFontFace:'Calibri',colors:{dk1:'1F2A30',lt1:'FFFFFF',dk2:'0E4D57',lt2:'EEF3F4',accent1:'0E7C86',accent2:'F2A541',accent3:'5B6C75',accent4:'9FC9CC',accent5:'D9E6E8',accent6:'B5483A',hlink:'0E7C86',folHlink:'5B6C75'}};
const P=new pptxgen();P.layout='LAYOUT_16x9';P.theme={headFontFace:'Cambria',bodyFontFace:'Calibri'};P.title='Muster agent output mockups';
const C=P.SchemeColor;const ST=P.ShapeType;
P.defineSlideMaster({title:'MOCK',background:{color:'FFFFFF'},objects:[
 {placeholder:{options:{name:'title',type:'title',x:0.5,y:0.22,w:9,h:0.55,fontSize:22,bold:true,color:C.text2,align:'left',valign:'top',margin:0},text:''}},
 {placeholder:{options:{name:'meta',type:'body',x:0.5,y:0.8,w:9,h:0.3,fontSize:11,color:C.accent3,align:'left',margin:0},text:''}},
 {text:{text:'Generic placeholder mockup · not a real product screen · Muster',options:{x:0.5,y:5.3,w:6,h:0.22,fontSize:8,color:'5B6C75',margin:0}}}],
 slideNumber:{x:9.0,y:5.3,w:0.5,h:0.22,fontSize:8,color:'5B6C75'}});
P.defineSlideMaster({title:'DIVIDER',background:{color:'0E4D57'},objects:[
 {placeholder:{options:{name:'title',type:'title',x:0.6,y:1.2,w:8.8,h:1.7,fontSize:36,bold:true,color:C.background1,align:'left',valign:'bottom',margin:0},text:''}},
 {placeholder:{options:{name:'body',type:'body',x:0.6,y:3.1,w:8.8,h:1.2,fontSize:14,color:C.accent4,align:'left',valign:'top',margin:0},text:''}}]});
// ---------- helpers
const WX=0.5,WY=1.2,WW=9,WH=4.0,CY=WY+0.58,CB=WY+WH; // content top, bottom
const tr=(s,n)=>{s=String(s??'');return s.length>n?s.slice(0,n-1)+'…':s;};
function T(sl,t,x,y,w,h,o={}){sl.addText(Array.isArray(t)?t:String(t??''),Object.assign({x,y,w,h,fontSize:9,color:'1F2A30',fontFace:'Calibri',valign:'top',margin:0.02,isTextBox:true,fit:'shrink'},o));}
function R(sl,x,y,w,h,fill,line,o={}){sl.addShape(o.round?ST.roundRect:ST.rect,Object.assign({x,y,w,h,fill:{color:fill},line:{color:line||fill,width:o.lw||0.75}},o.round?{rectRadius:o.round}:{},o.dash?{line:{color:line||fill,width:0.75,dashType:'dash'}}:{}));}
function O(sl,x,y,d,fill,line){sl.addShape(ST.ellipse,{x,y,w:d,h:d,fill:{color:fill},line:{color:line||fill,width:1}});}
function L(sl,x1,y1,x2,y2,col='8A99A3',arrow=true,w=1){sl.addShape(ST.line,{x:Math.min(x1,x2),y:Math.min(y1,y2),w:Math.max(Math.abs(x2-x1),0.001),h:Math.max(Math.abs(y2-y1),0.001),flipH:x2<x1,flipV:y2<y1,line:{color:col,width:w,endArrowType:arrow?'triangle':undefined}});}
const hash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h;};
function rng(seed){let s=seed||1;return()=>{s=(s*1103515245+12345)>>>0;return (s>>>8)/16777216;};}
function stat(t){const s=String(t).toLowerCase();
 if(/done|resolved|pass|closed|approved|complete|valid|green|healthy|met\b|acknowledged|live|signed|merged|active user|ok\b|low\b|could/.test(s))return['D7F0DD','1E6B34'];
 if(/progress|active|monitor|review|tracking|planned|pending|medium|warn|amber|should|draft|scheduled|testing/.test(s))return['FCEFD0','7A5200'];
 if(/open|high|critical|fail|block|issue|risk|sev|must|red|overdue|new\b|breach|declined/.test(s))return['F8D9D6','9B2C22'];
 return['E3E8EC','3B4A55'];}
function pill(sl,t,x,y,w){const [f,c]=stat(t);R(sl,x,y,w,0.2,f,f,{round:0.1});T(sl,tr(t,22).toUpperCase(),x,y+0.005,w,0.19,{fontSize:7,bold:true,color:c,align:'center',valign:'middle'});}
const isStatusCol=h=>/status|state|priority|severity|result|outcome|rag|health|stage|risk level|rating/i.test(h);
const isName=v=>/^[A-Z]\. [A-Z][a-z]+/.test(String(v));
function avatar(sl,name,x,y){const cols=['0E7C86','B5483A','6D5BA8','C77D1A','2F6B45'];const ini=String(name).split(/[ .]+/).filter(Boolean).map(w=>w[0]).join('').slice(0,2);
 O(sl,x,y,0.2,cols[hash(name)%5]);T(sl,ini,x,y+0.02,0.2,0.16,{fontSize:6.5,bold:true,color:'FFFFFF',align:'center',valign:'middle',margin:0});}
// window chrome
function windowFrame(sl,app,ctx,color,addr){
 sl.addShape(ST.roundRect,{x:WX,y:WY,w:WW,h:WH,fill:{color:'FFFFFF'},line:{color:'C9D2D8',width:1},rectRadius:0.06,shadow:{type:'outer',blur:6,offset:2,angle:90,color:'000000',opacity:0.15}});
 R(sl,WX+0.02,WY+0.02,WW-0.04,0.24,'EEF1F4');
 ['F26B5B','F5BE4F','5DC461'].forEach((c,i)=>O(sl,WX+0.1+i*0.15,WY+0.07,0.1,c));
 R(sl,WX+2.6,WY+0.05,3.8,0.17,'FFFFFF','D5DCE1',{round:0.06});T(sl,addr||`${app.toLowerCase().replace(/[^a-z0-9]+/g,'')}.example-co.app/atlas`,WX+2.65,WY+0.055,3.7,0.16,{fontSize:7,color:'6B7A85',align:'center',valign:'middle'});
 R(sl,WX+0.02,WY+0.26,WW-0.04,0.32,color);
 T(sl,app,WX+0.15,WY+0.3,2.2,0.24,{fontSize:11,bold:true,color:'FFFFFF',valign:'middle'});
 T(sl,ctx,WX+2.4,WY+0.3,3.5,0.24,{fontSize:8.5,color:'E6EEF2',valign:'middle'});
 R(sl,WX+WW-2.3,WY+0.31,1.55,0.21,'FFFFFF','FFFFFF',{round:0.08});T(sl,'Search',WX+WW-2.22,WY+0.32,1.4,0.19,{fontSize:7.5,color:'8A99A3',valign:'middle'});
 avatar(sl,'A. Lee',WX+WW-0.4,WY+0.315);}
function sidebar(sl,items,sel,w=1.5,fill='F4F6F8',head){const dark=parseInt(fill.slice(0,2),16)<0x80;R(sl,WX+0.02,CY,w,CB-CY-0.03,fill);let y=CY+0.1;
 if(head){T(sl,head,WX+0.12,y,w-0.2,0.2,{fontSize:8,bold:true,color:dark?'FFFFFF':'3B4A55'});y+=0.28;}
 items.forEach((t,i)=>{if(i===sel)R(sl,WX+0.08,y-0.02,w-0.14,0.24,'DCE8F2','DCE8F2',{round:0.04});
  R(sl,WX+0.14,y+0.05,0.11,0.11,i===sel?'3B6EA8':'B8C4CC','',{round:0.02});T(sl,tr(t,24),WX+0.3,y,w-0.35,0.2,{fontSize:8,color:i===sel?'1F2A30':(dark?'D5DCE1':'4D5B66'),bold:i===sel,valign:'middle'});y+=0.27;});
 return WX+0.02+w;}
// generic grid
function grid(sl,cols,rows,x,y,w,maxH,o={}){
 cols=cols.slice(0,8);rows=rows.map(r=>cols.map((_,i)=>r[i]??''));grid.drawn=0;
 const len=cols.map((c,i)=>Math.min(40,Math.max(String(c).length,...rows.map(r=>String(r[i]).length))));
 const wts=len.map(l=>Math.max(6,l));const tot=wts.reduce((a,b)=>a+b,0);const cw=wts.map(v=>w*v/tot);
 let fs=o.fs||8.5;const cpl=c=>Math.max(4,Math.floor((c-0.1)*16*(8.5/fs)));
 const rh=r=>Math.max(0.27,0.1+0.14*fs/8.5*Math.max(...r.map((v,i)=>Math.ceil(String(v).length/cpl(cw[i]))||1)));
 let hs=rows.map(rh);let total=0.27+hs.reduce((a,b)=>a+b,0);
 if(total>maxH){fs=7;hs=rows.map(rh);total=0.27+hs.reduce((a,b)=>a+b,0);}
 R(sl,x,y,w,0.27,o.head||'F4F6F8');let cx=x;
 cols.forEach((c,i)=>{T(sl,tr(c,30).toUpperCase(),cx+0.05,y+0.05,cw[i]-0.08,0.2,{fontSize:7,bold:true,color:'5B6C75'});cx+=cw[i];});
 let cy=y+0.27;const ys=[y];
 let stop=false;rows.forEach((r,ri)=>{if(stop||cy+hs[ri]>y+maxH+0.01){stop=true;return;}ys.push(cy);grid.drawn=ri+1;if(o.zebra&&ri%2)R(sl,x,cy,w,hs[ri],'FAFBFC');
  if(o.sel===ri)R(sl,x,cy,w,hs[ri],'E7F0F8');
  L(sl,x,cy+hs[ri],x+w,cy+hs[ri],'E3E8EC',false,0.5);cx=x;
  r.forEach((v,i)=>{const cwi=cw[i];
   if(isStatusCol(cols[i])&&String(v).length<24)pill(sl,v,cx+0.04,cy+0.04,Math.min(cwi-0.08,1.2));
   else if(isName(v)){avatar(sl,v,cx+0.04,cy+0.035);T(sl,v,cx+0.28,cy+0.04,cwi-0.3,hs[ri]-0.06,{fontSize:fs});}
   else T(sl,v,cx+0.05,cy+0.04,cwi-0.08,hs[ri]-0.06,{fontSize:fs,color:i===0&&o.keyColor?o.keyColor:'1F2A30',bold:i===0&&!!o.keyColor});
   cx+=cwi;});cy+=hs[ri];});
 grid.ys=ys;return cy;}
function lineChart(sl,x,y,w,h,seed,title,col='0E7C86'){const r=rng(seed);const labels=['W1','W2','W3','W4','W5','W6','W7','W8'];let v=40+r()*40;const a=labels.map(()=>Math.round(v=Math.max(5,v+(r()-0.4)*12)));let u=30+r()*30;const b=labels.map(()=>Math.round(u=Math.max(5,u+(r()-0.5)*10)));
 R(sl,x,y,w,h,'FFFFFF','E3E8EC',{round:0.04});
 sl.addChart(P.ChartType.line,[{name:'This period',labels,values:a},{name:'Last period',labels,values:b}],{x:x+0.05,y:y+0.05,w:w-0.1,h:h-0.1,showTitle:true,title,titleFontSize:9,titleColor:'3B4A55',titleFontFace:'+mn-lt',chartColors:[col,'C2CCD3'],lineSize:2,lineDataSymbol:'none',showLegend:true,legendPos:'b',legendFontSize:7,legendFontFace:'+mn-lt',catAxisLabelFontSize:7,valAxisLabelFontSize:7,catAxisLabelColor:'6B7A85',valAxisLabelColor:'6B7A85',catAxisLabelFontFace:'+mn-lt',valAxisLabelFontFace:'+mn-lt',valGridLine:{color:'EEF1F4',size:0.5},catGridLine:{style:'none'}});}
function barChart(sl,x,y,w,h,labels,values,title,col='3B6EA8'){R(sl,x,y,w,h,'FFFFFF','E3E8EC',{round:0.04});
 sl.addChart(P.ChartType.bar,[{name:title,labels,values}],{x:x+0.05,y:y+0.05,w:w-0.1,h:h-0.1,barDir:'col',showTitle:true,title,titleFontSize:9,titleColor:'3B4A55',titleFontFace:'+mn-lt',chartColors:[col],showLegend:false,showValue:true,dataLabelPosition:'outEnd',dataLabelFontSize:7,dataLabelColor:'3B4A55',dataLabelFontFace:'+mn-lt',catAxisLabelFontSize:7,valAxisLabelFontSize:7,catAxisLabelColor:'6B7A85',valAxisLabelColor:'6B7A85',catAxisLabelFontFace:'+mn-lt',valAxisLabelFontFace:'+mn-lt',valGridLine:{color:'EEF1F4',size:0.5},catGridLine:{style:'none'}});}
const names=['A. Lee','J. Patel','M. Chen','K. Ng','R. Singh'];
// ---------- system routing
const CAT={tracker:'2F4F86',wiki:'1F5F7A',doc:'2E5C9A',chat:'3F2D4F',canvas:'4A4458',code:'24292E',dash:'26313C',scan:'5A2A35',record:'274F43',test:'2C5234',query:'25405A',sheet:'2A6040',browser:'3D4A55'};
function primary(sys){return sys.split(/ \/ | \+ /)[0].trim();}
function route(it){const p=primary(it.system),k=it.sample.kind,o=it.output.toLowerCase();
 if(k==='doc')return 'doc';
 if(k==='kpis')return 'dash';
 if(k==='flow')return p==='dbt'?'lineage':'flow';
 if(k==='wireframe')return p==='Miro'?'miro':p==='Canva'?'canva':'figma';
 if(k==='code'){if(['Jupyter','Databricks'].includes(p))return 'notebook';if(['Snowflake','PostgreSQL (read-only)'].includes(p))return 'sqlws';if(p==='GitHub'&&/pull request|pull requests/.test(o))return 'pr';return p==='GitHub'?'ghfile':'ide';}
 if(k==='table'){if(['Jira','Linear','Azure DevOps'].includes(p))return /sprint|board|plan|schedule|roadmap/.test(o)?'kanban':'issues';
  if(p==='GitHub')return 'ghissues';if(['Playwright','Postman'].includes(p)||it.output_type==='Test')return 'tests';
  if(['PostgreSQL (read-only)','Snowflake','Databricks','Atlan','dbt'].includes(p))return p==='Atlan'?'catalog':'query';
  if(p==='Microsoft 365'||p==='Google Drive')return 'sheet';if(p==='Confluence')return 'wikitable';return 'record';}
 // bullets
 if(p==='Slack')return 'chat';
 if(['Microsoft 365','Google Drive','HubSpot'].includes(p))return 'word';
 if(p==='Fetch')return 'browser';
 if(p==='Figma')return 'figmacomments';
 if(p==='Postman')return 'apidoc';
 if(['AWS','Cloudflare','Hugging Face','Playwright'].includes(p))return 'cards';
 if(p==='GitHub')return 'readme';
 if(['Sentry','Snyk','SonarQube','Semgrep','CVE/NVD','CrowdStrike','Splunk'].includes(p))return 'findings';
 if(p==='ServiceNow')return 'recorddoc';
 return 'wiki';}
const CATOF={doc:'doc',dash:'dash',flow:'canvas',lineage:'canvas',miro:'canvas',canva:'canvas',figma:'canvas',figmacomments:'canvas',notebook:'code',sqlws:'query',pr:'code',ghfile:'code',ide:'code',kanban:'tracker',issues:'tracker',ghissues:'code',tests:'test',query:'query',catalog:'record',sheet:'sheet',wikitable:'wiki',record:'record',chat:'chat',word:'doc',browser:'browser',readme:'code',findings:'scan',apidoc:'test',cards:'dash',recorddoc:'record',wiki:'wiki'};
// ---------- renderers
const RND={};
RND.wiki=(sl,it)=>{const s=it.sample;const x0=sidebar(sl,['Overview','Requirements','Architecture','Decisions','Meeting notes','Runbooks'],1,1.55,'F4F6F8','PROJECT ATLAS SPACE');
 const x=x0+0.3,w=WX+WW-x-1.85;T(sl,'Project Atlas  /  '+tr(it.agent,40),x,CY+0.08,w,0.18,{fontSize:7.5,color:'6B7A85'});
 T(sl,it.output,x,CY+0.26,w,0.34,{fontSize:15,bold:true,color:'1F2A30',fontFace:'Cambria'});
 avatar(sl,'A. Lee',x,CY+0.64);T(sl,'Owned by A. Lee · Last updated 2 days ago · 4 min read',x+0.26,CY+0.65,w,0.18,{fontSize:7.5,color:'6B7A85'});
 let y=CY+0.95;const secs=s.sections||[];const avail=CB-0.1-y;const per=avail/Math.max(1,secs.length);
 secs.forEach(sec=>{T(sl,sec.heading,x,y,w,0.2,{fontSize:10,bold:true,color:'1F5F7A'});
  const runs=sec.points.map((p,j)=>({text:p,options:{bullet:{indent:10},breakLine:j<sec.points.length-1}}));
  sl.addText(runs,{x,y:y+0.21,w,h:Math.max(0.2,per-0.25),fontSize:8.5,color:'1F2A30',valign:'top',margin:0.02,isTextBox:true,fit:'shrink',paraSpaceAfter:1});y+=per;});
 const tx=WX+WW-1.7;R(sl,tx,CY+0.3,1.55,0.2+0.22*secs.length,'F7F9FA','E3E8EC',{round:0.04});T(sl,'ON THIS PAGE',tx+0.1,CY+0.36,1.3,0.16,{fontSize:6.5,bold:true,color:'6B7A85'});
 secs.forEach((sec,i)=>T(sl,tr(sec.heading,26),tx+0.1,CY+0.56+i*0.22,1.4,0.2,{fontSize:7.5,color:'1F5F7A'}));
 R(sl,tx,CB-0.75,1.55,0.6,'E8F3EA','CDE6D2',{round:0.04});T(sl,'Status: Approved\nReviewers: J. Patel, M. Chen',tx+0.1,CB-0.7,1.4,0.5,{fontSize:7.5,color:'1E6B34'});};
RND.wikitable=(sl,it)=>{const s=it.sample;const x0=sidebar(sl,['Overview','Requirements','Architecture','Registers','Meeting notes'],3,1.55,'F4F6F8','PROJECT ATLAS SPACE');const x=x0+0.3,w=WX+WW-x-0.2;
 T(sl,'Project Atlas  /  Registers',x,CY+0.08,w,0.18,{fontSize:7.5,color:'6B7A85'});T(sl,it.output,x,CY+0.26,w,0.34,{fontSize:15,bold:true,fontFace:'Cambria'});
 T(sl,'Owned by A. Lee · Last updated yesterday',x,CY+0.62,w,0.18,{fontSize:7.5,color:'6B7A85'});grid(sl,s.columns,s.rows,x,CY+0.9,w,CB-CY-1.0);};
RND.word=(sl,it)=>{const s=it.sample;const p=primary(it.system);R(sl,WX+0.02,CY,WW-0.04,0.42,'F3F4F6');
 ['File','Home','Insert','Layout','Review','View'].forEach((t,i)=>T(sl,t,WX+0.15+i*0.6,CY+0.02,0.55,0.16,{fontSize:7.5,color:i===1?'2E5C9A':'4D5B66',bold:i===1}));
 R(sl,WX+0.15,CY+0.21,1.0,0.16,'FFFFFF','D5DCE1');T(sl,'Calibri  11',WX+0.2,CY+0.215,0.9,0.15,{fontSize:7,color:'3B4A55'});
 ['B','I','U'].forEach((t,i)=>T(sl,t,WX+1.25+i*0.22,CY+0.2,0.2,0.18,{fontSize:8,bold:t==='B',italic:t==='I',underline:t==='U',align:'center'}));
 for(let i=0;i<8;i++)R(sl,WX+2.0+i*0.25,CY+0.23,0.16,0.12,'C9D2D8');
 R(sl,WX+0.02,CY+0.42,WW-0.04,CB-CY-0.45,'E4E7EB');const px=WX+2.0,pw=5.0;R(sl,px,CY+0.55,pw,CB-CY-0.55,'FFFFFF','D5DCE1');
 T(sl,it.output,px+0.4,CY+0.7,pw-0.8,0.3,{fontSize:13,bold:true,fontFace:'Cambria',color:'1F2A30'});T(sl,'Example Co · Project Atlas · Draft v0.3',px+0.4,CY+1.0,pw-0.8,0.16,{fontSize:7,color:'6B7A85'});
 let y=CY+1.25;const secs=s.sections||[];const per=(CB-0.1-y)/Math.max(1,secs.length);
 secs.forEach(sec=>{T(sl,sec.heading,px+0.4,y,pw-0.8,0.18,{fontSize:9,bold:true,color:'2E5C9A'});
  sl.addText(sec.points.map((q,j)=>({text:q,options:{bullet:{indent:9},breakLine:j<sec.points.length-1}})),{x:px+0.4,y:y+0.19,w:pw-0.8,h:Math.max(0.18,per-0.22),fontSize:7.5,color:'1F2A30',valign:'top',margin:0.02,isTextBox:true,fit:'shrink'});y+=per;});
 T(sl,`${p}  ·  Page 1 of 2  ·  ${(hash(it.output)%600)+250} words`,WX+0.15,CB-0.22,3,0.16,{fontSize:6.5,color:'6B7A85'});};
RND.chat=(sl,it)=>{const s=it.sample;const x0=sidebar(sl,['# atlas-delivery','# atlas-incidents','# general','A. Lee','J. Patel'],0,1.6,'3F2D4F');
 // recolor sidebar text: overlay
 const x=x0+0.2,w=WX+WW-x-0.2;T(sl,'# atlas-delivery',x,CY+0.08,w,0.22,{fontSize:11,bold:true});T(sl,'12 members · Project Atlas delivery updates',x,CY+0.3,w,0.16,{fontSize:7.5,color:'6B7A85'});L(sl,x0,CY+0.52,WX+WW-0.02,CY+0.52,'E3E8EC',false,0.5);
 let y=CY+0.62;const secs=s.sections||[];const per=(CB-0.55-y)/Math.max(1,secs.length);
 secs.forEach((sec,i)=>{const n=names[i%5];R(sl,x,y,0.32,0.32,['0E7C86','B5483A','6D5BA8','C77D1A'][i%4],'',{round:0.05});T(sl,n.split(' ').map(q=>q[0]).join(''),x,y+0.07,0.32,0.18,{fontSize:8,bold:true,color:'FFFFFF',align:'center'});
  T(sl,[{text:n+'  ',options:{bold:true,fontSize:8.5}},{text:`${9+i}:${(15+i*7)%60<10?'0':''}${(15+i*7)%60} AM`,options:{fontSize:7,color:'8A99A3'}}],x+0.42,y,w-0.5,0.18);
  T(sl,[{text:sec.heading+': ',options:{bold:true}},{text:sec.points.join(' · ')}],x+0.42,y+0.18,w-0.5,per-0.25,{fontSize:8.5});y+=per;});
 R(sl,x,CB-0.45,w,0.33,'FFFFFF','C9D2D8',{round:0.05});T(sl,'Message #atlas-delivery',x+0.12,CB-0.4,3,0.22,{fontSize:8,color:'8A99A3',valign:'middle'});};
RND.browser=(sl,it)=>{const s=it.sample;const x=WX+0.4,w=5.6;R(sl,WX+0.02,CY,WW-0.04,CB-CY-0.03,'FFFFFF');
 T(sl,'standards.example.org  ›  guidance  ›  '+tr(it.output.toLowerCase(),40),x,CY+0.1,w,0.16,{fontSize:7,color:'1E6B34'});T(sl,it.output,x,CY+0.28,w,0.32,{fontSize:14,bold:true,fontFace:'Cambria'});
 let y=CY+0.7;const secs=s.sections||[];const per=(CB-0.15-y)/Math.max(1,secs.length);
 secs.forEach((sec,i)=>{T(sl,sec.heading,x,y,w,0.18,{fontSize:9.5,bold:true});sec.points.forEach((q,j)=>{const yy=y+0.2+j*Math.min(0.24,(per-0.25)/sec.points.length);if(j===0)R(sl,x-0.02,yy,w*0.9,0.2,'FFF3B0','FFF3B0');T(sl,q,x,yy,w,0.22,{fontSize:8});});y+=per;});
 const nx=WX+WW-2.9;R(sl,nx,CY+0.15,2.75,CB-CY-0.35,'F7F9FA','E3E8EC',{round:0.05});T(sl,'AGENT NOTES (via Fetch)',nx+0.12,CY+0.22,2.5,0.18,{fontSize:7,bold:true,color:'6B7A85'});
 secs.forEach((sec,i)=>{const yy=CY+0.48+i*0.62;R(sl,nx+0.12,yy,2.5,0.52,'FFFFFF','E3E8EC',{round:0.04});T(sl,`${i+1}. ${sec.heading}`,nx+0.2,yy+0.04,2.35,0.18,{fontSize:7.5,bold:true});T(sl,sec.points[0],nx+0.2,yy+0.22,2.35,0.28,{fontSize:7,color:'4D5B66'});});};
RND.findings=(sl,it)=>{const s=it.sample;const p=primary(it.system);const x0=sidebar(sl,['Overview','Issues','Projects','Alerts','Settings'],1,1.4,'2A2F36');
 const x=x0+0.25,w=WX+WW-x-0.2;T(sl,it.output,x,CY+0.08,w,0.25,{fontSize:12,bold:true});const pts=(s.sections||[]).flatMap((sec,i)=>sec.points.map(q=>({sec:sec.heading,q,i})));
 const sev=['Critical','High','Medium','Low'];const lvl=q=>/critical|rce|breach|exploit|ransom|malicious|sev ?1|p1\b/i.test(q)?0:/fail|error|vuln|cve|hotspot|timeout|secret|unpatch|inject|suspicious|exposed|high/i.test(q)?1:/pass|ok\b|green|resolved|clean|no issues|0 /i.test(q)?3:2;pts.forEach(q=>q.lv=lvl(q.q));const cnt=[0,0,0,0];pts.forEach(q=>cnt[q.lv]++);
 sev.forEach((sv,i)=>{R(sl,x+i*1.25,CY+0.4,1.15,0.4,['FBE4E1','FDEBD9','FCF4D6','E4F2E7'][i],'',{round:0.05});T(sl,String(cnt[i]),x+i*1.25+0.1,CY+0.42,0.4,0.35,{fontSize:15,bold:true,color:['9B2C22','A2541A','7A5200','1E6B34'][i]});T(sl,sv,x+i*1.25+0.5,CY+0.5,0.6,0.2,{fontSize:7.5,color:'3B4A55'});});
 let y=CY+0.92;const rh=Math.min(0.36,(CB-0.1-y)/Math.max(1,pts.length));let last=null;
 pts.slice(0,9).forEach((q,i)=>{L(sl,x,y+rh,x+w,y+rh,'E3E8EC',false,0.5);const sv=sev[q.lv];pill(sl,sv,x,y+(rh-0.2)/2,0.7);
  T(sl,q.q,x+0.8,y+0.02,w-2.6,rh-0.04,{fontSize:8,valign:'middle'});T(sl,tr(q.sec,24),x+w-1.75,y+0.02,1.2,rh-0.04,{fontSize:7,color:'6B7A85',valign:'middle'});
  T(sl,`${(hash(q.q)%9)+1}h ago`,x+w-0.5,y+0.02,0.5,rh-0.04,{fontSize:7,color:'8A99A3',valign:'middle',align:'right'});y+=rh;});};
RND.recorddoc=(sl,it)=>{const s=it.sample;const tbl={columns:['Field','Value'],rows:[]};(s.sections||[]).forEach(sec=>tbl.rows.push([sec.heading,sec.points.join('; ')]));RND.record(sl,Object.assign({},it,{sample:{kind:'table',columns:tbl.columns,rows:tbl.rows}}),true);};
RND.record=(sl,it,isDoc)=>{const s=it.sample;const p=primary(it.system);const rows=s.rows||[];const cols=s.columns||[];
 const lw=2.9;R(sl,WX+0.02,CY,lw,CB-CY-0.03,'F7F9FA');T(sl,`${tr(it.output,30)}  (${rows.length})`,WX+0.12,CY+0.08,lw-0.2,0.2,{fontSize:8,bold:true,color:'3B4A55'});
 let y=CY+0.35;const rh=Math.min(0.55,(CB-0.1-y)/Math.max(1,rows.length));
 rows.forEach((r,i)=>{if(i===0)R(sl,WX+0.06,y,lw-0.08,rh-0.04,'DDEBE5','A9CDBD',{round:0.03});else R(sl,WX+0.06,y,lw-0.08,rh-0.04,'FFFFFF','E3E8EC',{round:0.03});
  T(sl,tr(r[0],34),WX+0.14,y+0.03,lw-0.3,0.18,{fontSize:8,bold:true,color:'274F43'});T(sl,tr(r[1]??'',60),WX+0.14,y+0.2,lw-0.3,rh-0.26,{fontSize:7.5,color:'4D5B66'});y+=rh;});
 const x=WX+lw+0.25,w=WX+WW-x-0.2;const r0=rows[0]||[];
 T(sl,(isDoc?'Record':cols[0]||'Record')+'  ›  '+tr(r0[0]??it.output,40),x,CY+0.08,w,0.18,{fontSize:7.5,color:'6B7A85'});T(sl,tr(isDoc?it.output:([...r0].map(String).filter((v,i)=>!isStatusCol(cols[i]||'')&&!isName(v)&&i>0).sort((a,b)=>b.length-a.length)[0]||r0[0]||it.output),60),x,CY+0.26,w-1.3,0.3,{fontSize:12,bold:true});
 const sc=cols.findIndex(isStatusCol);pill(sl,sc>=0?r0[sc]:'Open',x+w-1.1,CY+0.3,1.05);
 const fields=cols.map((c,i)=>[c,r0[i]]).filter(f=>f[1]!==undefined);const n=fields.length;const twoCol=!isDoc&&n>2;
 const fw=twoCol?(w-0.2)/2:w;const fh=isDoc?Math.min(0.62,(CB-CY-0.75)/Math.max(1,n)):0.5;
 fields.forEach((f,i)=>{const fx=x+(twoCol?(i%2)*(fw+0.2):0),fy=CY+0.7+(twoCol?Math.floor(i/2):i)*(fh+0.05);if(fy+fh>CB)return;
  T(sl,f[0],fx,fy,fw,0.16,{fontSize:7,bold:true,color:'5B6C75'});R(sl,fx,fy+0.17,fw,fh-0.2,'FFFFFF','C9D2D8',{round:0.02});T(sl,f[1],fx+0.06,fy+0.19,fw-0.12,fh-0.24,{fontSize:8,valign:'middle'});});
 const by=CB-0.45;R(sl,x,by,0.8,0.26,'274F43','',{round:0.04});T(sl,'Update',x,by+0.03,0.8,0.2,{fontSize:8,bold:true,color:'FFFFFF',align:'center'});R(sl,x+0.9,by,0.8,0.26,'FFFFFF','C9D2D8',{round:0.04});T(sl,'Assign',x+0.9,by+0.03,0.8,0.2,{fontSize:8,align:'center'});
 T(sl,`${p} · created by Muster agent`,x+1.9,by+0.04,w-1.9,0.2,{fontSize:7,color:'8A99A3',align:'right'});};
RND.catalog=(sl,it)=>{const s=it.sample;const x0=sidebar(sl,['Discover','Glossary','Lineage','Governance','Insights'],it.output.toLowerCase().includes('glossary')?1:0,1.4,'F4F6F8');
 const x=x0+0.25,w=WX+WW-x-0.2;T(sl,it.output,x,CY+0.08,w,0.25,{fontSize:12,bold:true});
 ['Snowflake','Verified','Owner: A. Lee','PII: none'].forEach((t,i)=>{R(sl,x+i*1.05,CY+0.4,0.95,0.2,i===1?'D7F0DD':'EEF1F4','',{round:0.1});T(sl,t,x+i*1.05,CY+0.41,0.95,0.18,{fontSize:7,align:'center',color:i===1?'1E6B34':'3B4A55'});});
 grid(sl,s.columns,s.rows,x,CY+0.75,w,CB-CY-0.85,{keyColor:'25405A'});};
RND.issues=(sl,it)=>{const s=it.sample;const x0=sidebar(sl,['Backlog','Active sprint','Releases','Reports','Components'],0,1.45,'F4F6F8','ATLAS (Software)');
 const x=x0+0.25,w=WX+WW-x-0.2;T(sl,'Projects / Project Atlas',x,CY+0.08,w,0.16,{fontSize:7.5,color:'6B7A85'});T(sl,it.output,x,CY+0.24,w-1.2,0.28,{fontSize:12,bold:true});
 R(sl,x+w-1.05,CY+0.25,1.0,0.25,'2F4F86','',{round:0.04});T(sl,'+ Create',x+w-1.05,CY+0.28,1.0,0.2,{fontSize:8,bold:true,color:'FFFFFF',align:'center'});
 ['Epic ▾','Assignee ▾','Type ▾'].forEach((t,i)=>{R(sl,x+i*0.85,CY+0.58,0.78,0.2,'FFFFFF','C9D2D8',{round:0.04});T(sl,t,x+i*0.85,CY+0.59,0.78,0.18,{fontSize:7,align:'center'});});
 grid(sl,s.columns,s.rows,x,CY+0.88,w,CB-CY-0.98,{keyColor:'2F4F86'});};
RND.kanban=(sl,it)=>{const s=it.sample;const cols=s.columns,rows=s.rows;let sc=cols.findIndex(isStatusCol);
 const x0=sidebar(sl,['Backlog','Active sprint','Timeline','Reports'],it.output.toLowerCase().includes('timeline')||it.output.toLowerCase().includes('schedule')?2:1,1.45,'F4F6F8','ATLAS (Software)');const x=x0+0.25,w=WX+WW-x-0.2;
 T(sl,it.output,x,CY+0.08,w,0.25,{fontSize:12,bold:true});T(sl,'Sprint 15 · 3 days remaining',x,CY+0.33,w,0.16,{fontSize:7.5,color:'6B7A85'});
 const lanes=['To do','In progress','Done'];const lw=(w-0.3)/3;
 const laneOf=r=>{if(sc<0)return rows.indexOf(r)%3;const v=String(r[sc]).toLowerCase();return /done|complete|closed|resolved|pass/.test(v)?2:/progress|active|review|testing/.test(v)?1:0;};
 lanes.forEach((ln,li)=>{const lx=x+li*(lw+0.15);R(sl,lx,CY+0.58,lw,CB-CY-0.68,'F4F6F8','',{round:0.04});const inl=rows.filter(r=>laneOf(r)===li);
  T(sl,`${ln.toUpperCase()}  ${inl.length}`,lx+0.1,CY+0.64,lw-0.2,0.16,{fontSize:7,bold:true,color:'5B6C75'});
  inl.forEach((r,i)=>{const cy=CY+0.88+i*0.78;if(cy+0.7>CB)return;R(sl,lx+0.08,cy,lw-0.16,0.7,'FFFFFF','D5DCE1',{round:0.04});
   T(sl,r[1]||r[0],lx+0.15,cy+0.04,lw-0.3,0.4,{fontSize:8});T(sl,r[0],lx+0.15,cy+0.47,1,0.18,{fontSize:7,bold:true,color:'2F4F86'});
   const nm=r.find(isName)||names[i%5];avatar(sl,nm,lx+lw-0.42,cy+0.45);});});};
RND.ghissues=(sl,it)=>{const s=it.sample;R(sl,WX+0.02,CY,WW-0.04,0.32,'F6F8FA');T(sl,'example-co / project-atlas',WX+0.15,CY+0.06,3,0.2,{fontSize:9,bold:true,color:'0969DA'});
 ['Code','Issues','Pull requests','Actions'].forEach((t,i)=>T(sl,t,WX+3.4+i*1.0,CY+0.07,1,0.2,{fontSize:8,bold:i===1,color:'24292E'}));
 const x=WX+0.3,w=WW-0.6;T(sl,it.output,x,CY+0.42,w,0.25,{fontSize:12,bold:true});grid(sl,s.columns,s.rows,x,CY+0.75,w,CB-CY-0.85,{keyColor:'0969DA'});};
RND.tests=(sl,it)=>{const s=it.sample;const p=primary(it.system);const cols=s.columns,rows=s.rows;const sc=cols.findIndex(c=>/status|result|outcome|pass/i.test(c));
 const fail=r=>sc>=0&&/fail|block|error|red/i.test(String(r[sc]));const nf=rows.filter(fail).length;
 const lw=4.6;R(sl,WX+0.02,CY,WW-0.04,0.4,'F7F9FA');T(sl,p==='Postman'?'Collection runner · Project Atlas API':'Test results · Project Atlas',WX+0.15,CY+0.1,3.5,0.2,{fontSize:9,bold:true});
 R(sl,WX+4.2,CY+0.1,1.2,0.22,'D7F0DD','',{round:0.1});T(sl,`${rows.length-nf} passed`,WX+4.2,CY+0.11,1.2,0.2,{fontSize:7.5,bold:true,color:'1E6B34',align:'center'});
 R(sl,WX+5.5,CY+0.1,1.2,0.22,nf?'F8D9D6':'EEF1F4','',{round:0.1});T(sl,`${nf} failed`,WX+5.5,CY+0.11,1.2,0.2,{fontSize:7.5,bold:true,color:nf?'9B2C22':'5B6C75',align:'center'});
 T(sl,`Ran ${rows.length} tests in ${(hash(it.output)%40)/10+3.1}s`,WX+6.9,CY+0.12,2,0.2,{fontSize:7.5,color:'6B7A85',align:'right'});
 let y=CY+0.5;const rh=Math.min(0.62,(CB-0.1-y)/Math.max(1,rows.length));
 rows.forEach((r,i)=>{const f=fail(r);O(sl,WX+0.2,y+0.08,0.22,f?'D64545':'2E9E5B');T(sl,f?'✕':'✓',WX+0.2,y+0.1,0.22,0.18,{fontSize:9,bold:true,color:'FFFFFF',align:'center'});
  T(sl,r[1]||r[0],WX+0.52,y+0.03,lw-0.9,0.2,{fontSize:8.5,bold:true});T(sl,r.slice(2).filter((v,j)=>j+2!==sc).join(' · ')||r[0],WX+0.52,y+0.23,lw-0.9,rh-0.27,{fontSize:7.5,color:'4D5B66'});
  T(sl,`${(hash(r.join())%2400)+300} ms`,WX+lw-0.45,y+0.05,0.6,0.2,{fontSize:7,color:'8A99A3',align:'right'});L(sl,WX+0.1,y+rh,WX+lw+0.2,y+rh,'E3E8EC',false,0.5);y+=rh;});
 const rx=WX+lw+0.4,rw=WX+WW-rx-0.15;R(sl,rx,CY+0.5,rw,CB-CY-0.62,'1F2A30','',{round:0.04});
 const body=p==='Postman'?`POST /api/v1/orders\n\n200 OK · 182 ms\n{\n  "orderId": "ORD-10231",\n  "status": "CONFIRMED",\n  "total": 129.95\n}\n\n✓ status is 200\n✓ body has orderId`:`▶ ${tr(rows[0]?.[1]||'test',34)}\n  page.goto('/checkout')\n  click  'Place order'\n  expect 'Order confirmed'\n\n${nf?'✕ Timeout 5000ms waiting\n  for selector #pay':'✓ all steps passed'}\n\ntrace.zip · video.webm`;
 T(sl,body,rx+0.12,CB-CY>0?CY+0.6:0,rw-0.24,CB-CY-0.85,{fontFace:'Courier New',fontSize:7.5,color:'E6EEF0'});};
RND.query=(sl,it)=>{const s=it.sample;const p=primary(it.system);const x0=sidebar(sl,['ATLAS_DB','  ▸ RAW','  ▸ STAGING','  ▸ MARTS','  ▸ ANALYTICS'],3,1.6,'F4F6F8','DATABASES');
 const x=x0+0.2,w=WX+WW-x-0.15;R(sl,x,CY+0.08,w,0.95,'1F2A30','',{round:0.04});
 const tbl=it.output.toLowerCase().replace(/[^a-z0-9]+/g,'_').slice(0,28);
 T(sl,`SELECT ${s.columns.slice(0,4).map(c=>c.toLowerCase().replace(/[^a-z0-9]+/g,'_')).join(', ')}\nFROM analytics.${tbl}\nWHERE project = 'ATLAS'\nLIMIT 100;`,x+0.12,CY+0.14,w-1.5,0.85,{fontFace:'Courier New',fontSize:8,color:'E6EEF0'});
 R(sl,x+w-1.15,CY+0.15,1.0,0.25,'2E9E5B','',{round:0.04});T(sl,'▶ Run',x+w-1.15,CY+0.18,1.0,0.2,{fontSize:8,bold:true,color:'FFFFFF',align:'center'});
 T(sl,`${s.rows.length} rows · 0.${(hash(tbl)%8)+2}s · ${p}`,x,CY+1.1,w,0.18,{fontSize:7.5,color:'6B7A85'});grid(sl,s.columns,s.rows,x,CY+1.32,w,CB-CY-1.42,{zebra:true});};
RND.sheet=(sl,it)=>{const s=it.sample;R(sl,WX+0.02,CY,WW-0.04,0.32,'F3F4F6');['File','Home','Insert','Formulas','Data','View'].forEach((t,i)=>T(sl,t,WX+0.15+i*0.7,CY+0.07,0.65,0.18,{fontSize:7.5,bold:i===1,color:i===1?'2A6040':'4D5B66'}));
 R(sl,WX+0.15,CY+0.38,0.6,0.2,'FFFFFF','C9D2D8');T(sl,'A1',WX+0.15,CY+0.39,0.6,0.18,{fontSize:7,align:'center'});R(sl,WX+0.85,CY+0.38,WW-1.0,0.2,'FFFFFF','C9D2D8');T(sl,'fx   '+s.columns[0],WX+0.9,CY+0.39,4,0.18,{fontSize:7,color:'4D5B66'});
 const x=WX+0.45,w=WW-0.6,y=CY+0.68;R(sl,WX+0.15,y,0.3,CB-y-0.1,'F3F4F6');
 s.columns.slice(0,6).forEach((c,i)=>{});const n=Math.min(6,s.columns.length);for(let i=0;i<n;i++)T(sl,String.fromCharCode(65+i),x+i*w/n,y-0.0,w/n,0.0001,{fontSize:1});
 grid(sl,s.columns,s.rows,x,y,w,CB-y-0.4,{head:'E2EFE7',zebra:false});grid.ys.forEach((yy,r)=>T(sl,String(r+1),WX+0.15,yy+0.05,0.3,0.18,{fontSize:7,align:'center',color:'6B7A85'}));
 ['Sheet1','Data','Notes'].forEach((t,i)=>{R(sl,WX+0.2+i*0.8,CB-0.3,0.75,0.22,i?'F3F4F6':'FFFFFF','C9D2D8');T(sl,t,WX+0.2+i*0.8,CB-0.29,0.75,0.2,{fontSize:7,align:'center',bold:!i,color:i?'4D5B66':'2A6040'});});};
RND.dash=(sl,it)=>{const s=it.sample;const p=primary(it.system);const x0=sidebar(sl,['Dashboards','Explore','Alerts','Reports'],0,1.25,'2A2F36');
 const x=x0+0.2,w=WX+WW-x-0.15;T(sl,it.output,x,CY+0.07,w-3,0.25,{fontSize:11,bold:true});
 ['Last 30 days ▾','Env: prod ▾'].forEach((t,i)=>{R(sl,x+w-2.4+i*1.2,CY+0.08,1.12,0.22,'FFFFFF','C9D2D8',{round:0.04});T(sl,t,x+w-2.4+i*1.2,CY+0.1,1.12,0.18,{fontSize:7,align:'center'});});
 const t=s.tiles||[];const n=t.length||1;const tw=(w-(n-1)*0.12)/n;const r=rng(hash(it.output));
 t.forEach((k,i)=>{const tx=x+i*(tw+0.12);R(sl,tx,CY+0.42,tw,0.85,'FFFFFF','E3E8EC',{round:0.04});T(sl,k.label,tx+0.1,CY+0.47,tw-0.2,0.2,{fontSize:7.5,color:'5B6C75'});
  T(sl,k.value,tx+0.1,CY+0.66,tw-0.2,0.38,{fontSize:18,bold:true,color:'1F2A30'});const up=r()>0.35;T(sl,(up?'▲ ':'▼ ')+(Math.round(r()*14)+1)+'% vs last period',tx+0.1,CY+1.04,tw-0.2,0.18,{fontSize:6.5,color:up?'1E6B34':'9B2C22'});});
 const cy=CY+1.4,ch=CB-cy-0.45;lineChart(sl,x,cy,w*0.6-0.06,ch,hash(it.output),(t[0]?.label||'Trend')+' over time');
 const vals=t.map(()=>Math.round(20+r()*80));barChart(sl,x+w*0.6+0.06,cy,w*0.4-0.06,ch,t.map(k=>tr(k.label,14)),vals,'Breakdown (index)');
 R(sl,x,CB-0.38,w,0.3,'FFF8E1','F2D58A',{round:0.04});T(sl,'ⓘ '+(s.note||''),x+0.1,CB-0.36,w-0.2,0.26,{fontSize:7.5,color:'5C4400',valign:'middle'});};
function flowLayout(sl,steps,x,y,w,h,style){const n=steps.length;const cmp=style==='compact';if(cmp)style='bpmn';const rows=cmp?1:(n>5?2:1);const per=Math.ceil(n/rows);const gp=cmp?0.2:0.35;const bw=Math.min(1.45,(w-0.9-(per-1)*gp)/per);const bh=cmp?Math.min(0.55,h-0.16):0.62;
 const pos=[];steps.forEach((t,i)=>{const row=Math.floor(i/per),col=i%per;const rx=row===0?col:per-1-col;pos.push([x+0.55+rx*(bw+gp),y+(rows===1?h/2-bh/2:0.25+row*(h/2))]);});const FS=cmp?6:7.5;
 const decide=t=>/\?|approve|decide|decision|check|valid|review|pass/i.test(t);
 if(style!=='dag'){O(sl,x+0.08,pos[0][1]+bh/2-0.16,0.32,'DDF3E4','2E9E5B');L(sl,x+0.4,pos[0][1]+bh/2,pos[0][0],pos[0][1]+bh/2);}
 steps.forEach((t,i)=>{const [bx,by]=pos[i];
  if(style==='dag'){const c=i===0?['DDF3E4','2E9E5B']:i===n-1?['FCEFD0','C77D1A']:['E1ECF7','3B6EA8'];R(sl,bx,by,bw,bh,c[0],c[1],{round:0.06,lw:1});T(sl,(i===0?'source':i===n-1?'exposure':'model')+'\n'+t,bx+0.05,by+0.05,bw-0.1,bh-0.1,{fontSize:7.5,align:'center',valign:'middle',fontFace:'Courier New'});}
  else if(decide(t)&&i>0&&i<n-1){sl.addShape(ST.diamond,{x:bx,y:by-0.12,w:bw,h:bh+0.24,fill:{color:'FFF4D6'},line:{color:'C77D1A',width:1}});T(sl,t,bx+0.12,by,bw-0.24,bh,{fontSize:FS-0.5,align:'center',valign:'middle'});}
  else{R(sl,bx,by,bw,bh,'FFFFFF','3B6EA8',{round:0.08,lw:1.25});T(sl,t,bx+0.04,by+0.02,bw-0.08,bh-0.04,{fontSize:FS,align:'center',valign:'middle'});}
  if(i<n-1){const [nx,ny]=pos[i+1];if(ny===by){if(nx>bx)L(sl,bx+bw,by+bh/2,nx,ny+bh/2);else L(sl,bx,by+bh/2,nx+bw,ny+bh/2);}else L(sl,bx+bw/2,by+bh+(decide(t)?0.12:0),nx+bw/2,ny);}});
 if(style!=='dag'){const [lx,ly]=pos[n-1];const ex=rows===1?lx+bw+0.12:lx-0.45;O(sl,ex,ly+bh/2-0.16,0.32,'FBE4E1','B5483A');if(rows===1)L(sl,lx+bw,ly+bh/2,ex,ly+bh/2);else L(sl,lx,ly+bh/2,ex+0.32,ly+bh/2);}}
RND.flow=(sl,it)=>{const s=it.sample;R(sl,WX+0.02,CY,0.4,CB-CY-0.03,'F4F6F8');for(let i=0;i<7;i++)R(sl,WX+0.12,CY+0.15+i*0.4,0.2,0.2,i===2?'3B6EA8':'C9D2D8','',{round:0.03});
 const x=WX+0.5,w=WW-2.4,y=CY+0.1,h=CB-CY-0.2;R(sl,x,y,w,h,'FBFCFD','E3E8EC');for(let i=1;i<10;i++)L(sl,x+i*w/10,y,x+i*w/10,y+h,'F0F3F5',false,0.5);for(let j=1;j<6;j++)L(sl,x,y+j*h/6,x+w,y+j*h/6,'F0F3F5',false,0.5);
 R(sl,x+0.05,y+0.05,0.28,h-0.1,'E8EEF4','C9D2D8');sl.addText('Example Co · Project Atlas',{x:x+0.05,y:y+0.05,w:0.28,h:h-0.1,fontSize:7,color:'3B4A55',align:'center',valign:'middle',vert:'vert270',isTextBox:true,margin:0});
 flowLayout(sl,s.steps.slice(0,8),x+0.35,y,w-0.4,h,'bpmn');
 const px=WX+WW-1.85;R(sl,px,CY,1.83,CB-CY-0.03,'F7F9FA');T(sl,'SHAPE LIBRARY',px+0.1,CY+0.1,1.6,0.16,{fontSize:6.5,bold:true,color:'6B7A85'});
 [['Start event','DDF3E4'],['Task','FFFFFF'],['Gateway','FFF4D6'],['End event','FBE4E1']].forEach((q,i)=>{R(sl,px+0.12,CY+0.35+i*0.35,0.25,0.22,q[1],'8A99A3',{round:0.04});T(sl,q[0],px+0.45,CY+0.37+i*0.35,1.3,0.2,{fontSize:7.5});});
 T(sl,`${s.steps.length} shapes · BPMN 2.0\nLast edit: A. Lee`,px+0.12,CB-0.55,1.6,0.4,{fontSize:7,color:'6B7A85'});};
RND.lineage=(sl,it)=>{const s=it.sample;R(sl,WX+0.02,CY,WW-0.04,0.32,'F4F6F8');T(sl,'Lineage graph  ·  +2 upstream  ·  +1 downstream',WX+0.15,CY+0.07,5,0.2,{fontSize:8,color:'3B4A55'});
 const x=WX+0.2,w=WW-0.4,y=CY+0.4,h=CB-CY-0.5;R(sl,x,y,w,h,'FBFCFD','E3E8EC');flowLayout(sl,s.steps.slice(0,8),x,y,w,h,'dag');};
RND.miro=(sl,it)=>{const s=it.sample;R(sl,WX+0.02,CY,WW-0.04,CB-CY-0.03,'F6F6F4');for(let i=0;i<14;i++)for(let j=0;j<7;j++)O(sl,WX+0.3+i*0.65,CY+0.2+j*0.48,0.03,'D5D5D0');
 R(sl,WX+0.15,CY+0.15,0.38,2.0,'FFFFFF','D5DCE1',{round:0.06});for(let i=0;i<5;i++)R(sl,WX+0.24,CY+0.27+i*0.37,0.2,0.2,i===1?'F5D04C':'C9D2D8','',{round:0.03});
 T(sl,it.output,WX+0.75,CY+0.12,6,0.3,{fontSize:12,bold:true});const c=s.components.slice(0,12);const cols=c.length>6?4:3;const sw=cols===4?1.85:2.35,sh=c.length>8?0.82:1.15;
 const colors=['FFF2A8','FCD0DC','CFE8FF','D5F5D0','FFE0B8','E6D9FF'];
 c.forEach((t,i)=>{const sx=WX+0.8+(i%cols)*(sw+(cols===4?0.18:0.3))+(i%2?0.03:0),sy=CY+0.55+Math.floor(i/cols)*(sh+(c.length>8?0.12:0.25))+((i*7)%3)*0.02;
  sl.addShape(ST.rect,{x:sx,y:sy,w:sw,h:sh,fill:{color:colors[i%6]},line:{color:colors[i%6]},shadow:{type:'outer',blur:3,offset:1.5,angle:90,color:'000000',opacity:0.18}});
  T(sl,t,sx+0.1,sy+0.08,sw-0.2,sh-0.3,{fontSize:c.length>6?7.5:9.5,fontFace:'Calibri',color:'2B2B2B'});T(sl,names[i%5],sx+0.12,sy+sh-0.24,sw-0.24,0.18,{fontSize:6.5,color:'6B6B6B'});});
 avatar(sl,'J. Patel',WX+WW-0.9,CY+0.12);avatar(sl,'M. Chen',WX+WW-0.68,CY+0.12);};
RND.figma=(sl,it)=>{const s=it.sample;const c=s.components.slice(0,12);const lw=1.6;R(sl,WX+0.02,CY,lw,CB-CY-0.03,'FFFFFF');L(sl,WX+lw+0.02,CY,WX+lw+0.02,CB-0.03,'E3E8EC',false,0.5);
 T(sl,'LAYERS',WX+0.12,CY+0.1,1.4,0.16,{fontSize:6.5,bold:true,color:'6B7A85'});T(sl,'▾ ⌗ '+tr(it.output,20),WX+0.12,CY+0.32,1.45,0.18,{fontSize:7.5,bold:true});
 c.forEach((t,i)=>T(sl,'   ▭ '+tr(t.split(' — ')[0],22),WX+0.12,CY+0.55+i*Math.min(0.24,2.9/c.length),1.45,0.2,{fontSize:7,color:i===1?'0D6EFD':'3B4A55'}));
 const rx=WX+WW-1.65;R(sl,rx,CY,1.63,CB-CY-0.03,'FFFFFF');L(sl,rx,CY,rx,CB-0.03,'E3E8EC',false,0.5);T(sl,'DESIGN',rx+0.1,CY+0.1,1.4,0.16,{fontSize:6.5,bold:true,color:'6B7A85'});
 [['W','1440'],['H','900'],['Fill','#FFFFFF'],['Layout','Auto · 16'],['Radius','8']].forEach((f,i)=>{T(sl,f[0],rx+0.1,CY+0.35+i*0.3,0.5,0.2,{fontSize:7,color:'6B7A85'});R(sl,rx+0.6,CY+0.33+i*0.3,0.9,0.22,'F4F6F8','',{round:0.03});T(sl,f[1],rx+0.65,CY+0.34+i*0.3,0.8,0.2,{fontSize:7});});
 const cx=WX+lw+0.05,cw=rx-cx-0.03;R(sl,cx,CY,cw,CB-CY-0.03,'E5E5E5');const mobile=/mobile|app|phone/i.test(it.output+c.join(' '));
 const fw=mobile?1.75:cw-0.7,fh=CB-CY-0.45,fx=cx+(cw-fw)/2,fy=CY+0.28;T(sl,mobile?'iPhone 15 – '+tr(it.output,20):'Desktop – '+tr(it.output,30),fx,CY+0.06,fw+1,0.18,{fontSize:7,color:'6B7A85'});
 R(sl,fx,fy,fw,fh,'FFFFFF','B8C4CC',{round:mobile?0.12:0.02});const gap=0.07;const hs=c.map((t,i)=>i===0?0.32:1);const tot=hs.reduce((a,b)=>a+b,0);const avail=fh-0.2-gap*(c.length-1);let yy=fy+0.1;
 c.forEach((t,i)=>{const hh=i===0?0.32:(avail-0.32)*(1/(tot-0.32));if(i===0){R(sl,fx+0.08,yy,fw-0.16,hh,'1F2A30','',{round:0.03});T(sl,t,fx+0.15,yy+0.02,fw-0.3,hh-0.04,{fontSize:7.5,color:'FFFFFF',valign:'middle',bold:true});}
  else{R(sl,fx+0.08,yy,fw-0.16,hh,i===1?'E8F0FE':'F4F6F8','B8C4CC',{round:0.03,dash:true});T(sl,t,fx+0.15,yy+0.03,fw-0.3,hh-0.06,{fontSize:7.5,color:'3B4A55',valign:'middle'});
   if(i===1){R(sl,fx+fw-0.95,yy+hh-0.3,0.75,0.22,'0D6EFD','',{round:0.05});T(sl,'Button',fx+fw-0.95,yy+hh-0.29,0.75,0.2,{fontSize:7,color:'FFFFFF',align:'center'});}}
  yy+=hh+gap;});};
RND.canva=(sl,it)=>{const s=it.sample;const c=s.components.slice(0,12);R(sl,WX+0.02,CY,1.9,CB-CY-0.03,'F4F3FA');T(sl,'TEMPLATES',WX+0.12,CY+0.1,1.6,0.16,{fontSize:6.5,bold:true,color:'6B7A85'});
 for(let i=0;i<6;i++)R(sl,WX+0.12+(i%2)*0.85,CY+0.35+Math.floor(i/2)*0.95,0.78,0.88,['7C5CD6','F2A541','0E7C86','B5483A','2F4F86','2A6040'][i],'',{round:0.04});
 const cx=WX+1.95,cw=WW-2.0;R(sl,cx,CY,cw,CB-CY-0.03,'E8E8EE');const pw=3.0,ph=CB-CY-0.35,px=cx+(cw-pw)/2,py=CY+0.15;
 R(sl,px,py,pw,ph,'0E4D57','',{round:0.02});T(sl,c[0]||it.output,px+0.25,py+0.25,pw-0.5,0.8,{fontSize:16,bold:true,color:'FFFFFF',fontFace:'Cambria'});
 const gap=Math.min(0.48,(ph-1.5)/Math.max(1,c.length-1));c.slice(1).forEach((t,i)=>{const yy=py+1.15+i*gap;O(sl,px+0.25,yy+0.04,0.16,'F2A541');T(sl,t,px+0.5,yy,pw-0.7,gap-0.02,{fontSize:c.length>7?6.5:8.5,color:'E6EEF2',valign:'middle'});});
 T(sl,'Example Co',px+0.25,py+ph-0.35,pw-0.5,0.25,{fontSize:8,color:'9FC9CC'});};
RND.figmacomments=(sl,it)=>{const s=it.sample;const comps=['Header','Hero / summary','Primary content','Actions','Footer'];RND.figma(sl,Object.assign({},it,{sample:{components:comps}}));
 const pts=(s.sections||[]).flatMap(sec=>sec.points.map(q=>sec.heading+': '+q)).slice(0,5);const rx=WX+WW-1.65;R(sl,rx,CY,1.63,CB-CY-0.03,'FFFFFF');T(sl,'COMMENTS',rx+0.1,CY+0.1,1.4,0.16,{fontSize:6.5,bold:true,color:'6B7A85'});
 pts.forEach((q,i)=>{const y=CY+0.32+i*((CB-CY-0.45)/Math.max(1,pts.length));O(sl,rx+0.1,y,0.2,'F5B700');T(sl,String(i+1),rx+0.1,y+0.02,0.2,0.16,{fontSize:7,bold:true,align:'center'});T(sl,q,rx+0.35,y-0.02,1.25,0.6,{fontSize:6.5});
  O(sl,WX+3.0+(i*1.1)%3.6,CY+0.55+i*0.55,0.22,'F5B700');T(sl,String(i+1),WX+3.0+(i*1.1)%3.6,CY+0.57+i*0.55,0.22,0.17,{fontSize:7,bold:true,align:'center'});});};
let EDOFF=0;function editorBody(sl,code,x,y,w,h,diff){const lines=String(code).split('\n').slice(0,60);const lh=Math.min(0.19,(h-0.1)/Math.max(1,lines.length));const fs=Math.max(4.5,Math.min(8,lh*52));
 lines.forEach((ln,i)=>{const yy=y+0.05+i*lh;if(diff&&i>1&&i%3!==0)R(sl,x,yy,w,lh,'1E3A2A');T(sl,String(i+1+EDOFF),x+0.02,yy,0.3,lh,{fontFace:'Courier New',fontSize:fs,color:'6E7781',align:'right'});
  T(sl,(diff&&i>1&&i%3!==0?'+ ':'  ')+ln,x+0.4,yy,w-0.45,lh,{fontFace:'Courier New',fontSize:fs,color:/^\s*(#|\/\/|--)/.test(ln)?'8B949E':'E6EDF3',fit:'none',wrap:false});});}
const EXT={HCL:'main.tf',hcl:'main.tf',terraform:'main.tf',yaml:'deployment.yaml',YAML:'deployment.yaml',python:'pipeline.py',Python:'pipeline.py',sql:'model.sql',SQL:'model.sql',typescript:'checkout.spec.ts',TypeScript:'checkout.spec.ts',javascript:'index.js',markdown:'README.md',json:'config.json',bash:'deploy.sh'};
const fname=it=>EXT[it.sample.language]||EXT[String(it.sample.language).toLowerCase()]||(String(it.sample.language||'txt').toLowerCase().slice(0,6)+'.'+String(it.sample.language||'txt').toLowerCase().slice(0,4));
RND.ide=(sl,it)=>{const s=it.sample;const p=primary(it.system);R(sl,WX+0.02,CY,WW-0.04,CB-CY-0.03,'0D1117');R(sl,WX+0.02,CY,1.7,CB-CY-0.03,'161B22');
 T(sl,'EXPLORER',WX+0.12,CY+0.08,1.5,0.16,{fontSize:6.5,bold:true,color:'8B949E'});T(sl,'▾ project-atlas',WX+0.12,CY+0.3,1.5,0.18,{fontSize:7.5,color:'C9D1D9'});
 R(sl,WX+0.06,CY+0.5,1.62,0.2,'1F6FEB');T(sl,'   '+fname(it),WX+0.12,CY+0.51,1.5,0.18,{fontSize:7.5,color:'FFFFFF'});
 ['variables.tf','README.md','.github/'].forEach((f,i)=>T(sl,'   '+f,WX+0.12,CY+0.74+i*0.22,1.5,0.18,{fontSize:7.5,color:'8B949E'}));
 R(sl,WX+1.72,CY,2,0.26,'0D1117','30363D');T(sl,fname(it)+'  ×',WX+1.8,CY+0.04,1.8,0.18,{fontSize:7.5,color:'E6EDF3'});
 const long=s.code.split('\n').length>24;const th=long?0:0.85;editorBody(sl,s.code,WX+1.72,CY+0.3,WW-1.76,CB-CY-0.35-th);
 if(th>0){R(sl,WX+1.72,CB-th-0.03,WW-1.76,th,'161B22');T(sl,'TERMINAL',WX+1.82,CB-th,1.5,0.16,{fontSize:6.5,bold:true,color:'8B949E'});
 const cmd={Terraform:'$ terraform plan\nPlan: 4 to add, 0 to change, 0 to destroy.',Kubernetes:'$ kubectl apply -f deployment.yaml\ndeployment.apps/atlas-api configured',dbt:'$ dbt build --select state:modified+\nCompleted successfully. PASS=12 WARN=0 ERROR=0',Semgrep:'$ semgrep --config rules/\nRan 14 rules on 212 files: 3 findings.',Cloudflare:'$ wrangler deploy\nPublished atlas-edge (1.2 sec)'}[p]||`$ ${p.toLowerCase().split(' ')[0]} run\n✓ completed in 2.4s`;
 T(sl,cmd,WX+1.82,CB-th+0.2,WW-2,th-0.25,{fontFace:'Courier New',fontSize:7.5,color:'7EE787'});}};
RND.ghfile=(sl,it)=>{const s=it.sample;R(sl,WX+0.02,CY,WW-0.04,0.32,'F6F8FA');T(sl,'example-co / project-atlas',WX+0.15,CY+0.06,3,0.2,{fontSize:9,bold:true,color:'0969DA'});
 ['Code','Issues','Pull requests','Actions'].forEach((t,i)=>T(sl,t,WX+3.4+i*1.0,CY+0.07,1,0.2,{fontSize:8,bold:i===0,color:'24292E'}));
 T(sl,'main  ›  src  ›  '+fname(it),WX+0.2,CY+0.4,5,0.18,{fontSize:8,color:'57606A'});R(sl,WX+0.2,CY+0.62,WW-0.4,0.3,'F6F8FA','D0D7DE');avatar(sl,'A. Lee',WX+0.28,CY+0.67);
 T(sl,`A. Lee  ${tr(it.output,50)} · 2 days ago`,WX+0.55,CY+0.67,6,0.2,{fontSize:7.5,color:'57606A'});R(sl,WX+0.2,CY+0.92,WW-0.4,CB-CY-1.0,'0D1117','D0D7DE');editorBody(sl,s.code,WX+0.2,CY+0.94,WW-0.4,CB-CY-1.05);};
RND.pr=(sl,it)=>{const s=it.sample;R(sl,WX+0.02,CY,WW-0.04,0.32,'F6F8FA');T(sl,'example-co / project-atlas',WX+0.15,CY+0.06,3,0.2,{fontSize:9,bold:true,color:'0969DA'});
 ['Code','Issues','Pull requests','Actions'].forEach((t,i)=>T(sl,t,WX+3.4+i*1.0,CY+0.07,1,0.2,{fontSize:8,bold:i===2,color:'24292E'}));
 T(sl,`${tr(it.output,60)}  #${(hash(it.output)%300)+100}`,WX+0.2,CY+0.4,7,0.28,{fontSize:12,bold:true});R(sl,WX+0.2,CY+0.72,0.65,0.22,'1F883D','',{round:0.1});T(sl,'Open',WX+0.2,CY+0.73,0.65,0.2,{fontSize:7.5,bold:true,color:'FFFFFF',align:'center'});
 T(sl,'A. Lee wants to merge 3 commits into main from feature/atlas-'+(hash(it.agent)%90+10),WX+0.95,CY+0.74,6,0.2,{fontSize:7.5,color:'57606A'});
 R(sl,WX+WW-2.0,CY+0.72,1.8,0.22,'D7F0DD','',{round:0.1});T(sl,'✓ All checks passed',WX+WW-2.0,CY+0.73,1.8,0.2,{fontSize:7.5,color:'1E6B34',align:'center',bold:true});
 R(sl,WX+0.2,CY+1.02,WW-0.4,CB-CY-1.1,'0D1117','D0D7DE');editorBody(sl,s.code,WX+0.2,CY+1.04,WW-0.4,CB-CY-1.15,true);};
RND.readme=(sl,it)=>{const s=it.sample;R(sl,WX+0.02,CY,WW-0.04,0.32,'F6F8FA');T(sl,'example-co / project-atlas',WX+0.15,CY+0.06,3,0.2,{fontSize:9,bold:true,color:'0969DA'});
 ['Code','Issues','Pull requests','Releases'].forEach((t,i)=>T(sl,t,WX+3.4+i*1.0,CY+0.07,1,0.2,{fontSize:8,bold:i===(/release/i.test(it.output)?3:0),color:'24292E'}));
 const x=WX+0.3,w=WW-2.6;R(sl,x,CY+0.42,w,CB-CY-0.52,'FFFFFF','D0D7DE',{round:0.04});T(sl,'📄 '+(/release/i.test(it.output)?'v1.4.0 — release notes':'README.md'),x+0.12,CY+0.47,w-0.2,0.2,{fontSize:8,bold:true,color:'57606A'});
 T(sl,it.output,x+0.2,CY+0.75,w-0.4,0.3,{fontSize:13,bold:true});let y=CY+1.1;const secs=s.sections||[];const per=(CB-0.15-y)/Math.max(1,secs.length);
 secs.forEach(sec=>{T(sl,'## '+sec.heading,x+0.2,y,w-0.4,0.18,{fontSize:9,bold:true});sl.addText(sec.points.map((q,j)=>({text:q,options:{bullet:{indent:9},breakLine:j<sec.points.length-1}})),{x:x+0.2,y:y+0.19,w:w-0.4,h:Math.max(0.18,per-0.22),fontSize:7.5,color:'24292E',valign:'top',margin:0.02,isTextBox:true,fit:'shrink'});y+=per;});
 const ax=WX+WW-2.15;T(sl,'About',ax,CY+0.45,1.9,0.2,{fontSize:9,bold:true});T(sl,'Project Atlas order platform for Example Co.\n\n★ 24   ⑂ 6   👁 9\n\nLanguages\nTypeScript 61% · Python 27% · HCL 12%',ax,CY+0.7,1.95,2.2,{fontSize:7.5,color:'57606A'});};
RND.notebook=(sl,it)=>{const s=it.sample;const p=primary(it.system);R(sl,WX+0.02,CY,WW-0.04,0.26,'F4F6F8');['File','Edit','View','Run','Kernel'].forEach((t,i)=>T(sl,t,WX+0.15+i*0.55,CY+0.04,0.5,0.18,{fontSize:7.5}));
 T(sl,(p==='Databricks'?'Cluster: atlas-shared ●':'Python 3 (ipykernel) ●'),WX+WW-2.4,CY+0.04,2.2,0.18,{fontSize:7.5,color:'1E6B34',align:'right'});
 const lines=String(s.code).split('\n');const n=lines.length;const half=Math.ceil(n/2);const cells=[lines.slice(0,half),lines.slice(half)];
 const avail=CB-CY-0.42-(n<=24?1.0:0);const lh=Math.min(0.15,(avail-0.5)/n);const fs=Math.max(4.5,Math.min(7.5,lh*50));
 let y=CY+0.34;const x=WX+0.75,w=WW-1.0;cells.forEach((c,i)=>{if(!c.length)return;const h=0.08+c.length*lh;T(sl,`In [${i+1}]:`,WX+0.1,y+0.03,0.6,0.16,{fontSize:6.5,color:'3B6EA8',fontFace:'Courier New'});
  R(sl,x,y,w,h,'F7F7F7','D5DCE1',{round:0.02});T(sl,c.join('\n'),x+0.06,y+0.03,w-0.12,h-0.05,{fontFace:'Courier New',fontSize:fs,color:'24292E'});y+=h+0.08;});
 const oh=CB-y-0.06;if(oh>0.75){T(sl,'Out[2]:',WX+0.1,y+0.03,0.6,0.16,{fontSize:6.5,color:'B5483A',fontFace:'Courier New'});const r=rng(hash(it.output));barChart(sl,x,y,Math.min(4.5,w),oh,['A','B','C','D','E'],[1,2,3,4,5].map(()=>Math.round(10+r()*90)),'Result preview','0E7C86');
  T(sl,'✓ Cell executed in 3.2 s',x+4.7,y+0.1,w-4.8,0.3,{fontSize:7.5,color:'4D5B66'});}};
RND.sqlws=(sl,it)=>{const s=it.sample;const x0=sidebar(sl,['ATLAS_DB','  ▸ RAW','  ▸ STAGING','  ▸ MARTS'],2,1.6,'F4F6F8','DATABASES');const x=x0+0.2,w=WX+WW-x-0.15;
 R(sl,x,CY+0.08,w,CB-CY-0.75,'1F2A30','',{round:0.04});editorBody(sl,s.code,x,CY+0.1,w,CB-CY-0.8);
 R(sl,x,CB-0.6,w,0.52,'FFFFFF','E3E8EC',{round:0.04});T(sl,'✓ Query ran in 0.8 s  ·  results in the output panel',x+0.1,CB-0.5,w,0.3,{fontSize:7.5,bold:true,color:'3B4A55',valign:'middle'});};

RND.cards=(sl,it)=>{const s=it.sample;const p=primary(it.system);const x0=sidebar(sl,['Overview','Resources','Monitoring','Billing','Settings'],1,1.3,'2A2F36');
 const x=x0+0.2,w=WX+WW-x-0.15;T(sl,it.output,x,CY+0.07,w,0.25,{fontSize:11,bold:true});T(sl,`${p} · region ap-southeast-2 · account example-co-prod`,x,CY+0.32,w,0.18,{fontSize:7.5,color:'6B7A85'});
 const secs=(s.sections||[]).slice(0,4);const n=secs.length;const cols=n>2?2:n;const rws=Math.ceil(n/cols);const cw=(w-(cols-1)*0.15)/cols,ch=(CB-CY-0.7-(rws-1)*0.12)/rws;
 const icons=['☁','⚙','⛁','⚑'];secs.forEach((sec,i)=>{const cx=x+(i%cols)*(cw+0.15),cy=CY+0.6+Math.floor(i/cols)*(ch+0.12);R(sl,cx,cy,cw,ch,'FFFFFF','D5DCE1',{round:0.04});
  O(sl,cx+0.12,cy+0.1,0.3,['E1ECF7','FCEFD0','DDF3E4','F8D9D6'][i%4]);T(sl,icons[i%4],cx+0.12,cy+0.13,0.3,0.24,{fontSize:10,align:'center'});T(sl,sec.heading,cx+0.5,cy+0.12,cw-1.5,0.25,{fontSize:9.5,bold:true});
  pill(sl,['Healthy','Review','Active','Action'][i%4],cx+cw-0.95,cy+0.13,0.85);
  sl.addText(sec.points.map((q,j)=>({text:q,options:{bullet:{indent:9},breakLine:j<sec.points.length-1}})),{x:cx+0.12,y:cy+0.48,w:cw-0.24,h:ch-0.55,fontSize:8,color:'1F2A30',valign:'top',margin:0.02,isTextBox:true,fit:'shrink'});});};
RND.apidoc=(sl,it)=>{const s=it.sample;const x0=sidebar(sl,['Collections','APIs','Environments','Mock servers','Monitors'],1,1.45,'F4F6F8','EXAMPLE CO WORKSPACE');
 const x=x0+0.2,w=WX+WW-x-0.15;T(sl,it.output,x,CY+0.07,w,0.25,{fontSize:11,bold:true});T(sl,'Atlas Orders API · v1 · OpenAPI 3.1',x,CY+0.32,w,0.18,{fontSize:7.5,color:'6B7A85'});
 const pts=(s.sections||[]).flatMap(sec=>sec.points.map(q=>({h:sec.heading,q})));let y=CY+0.6;const rh=Math.min(0.4,(CB-0.1-y)/Math.max(1,pts.length));
 const MC={GET:'2E9E5B',POST:'C77D1A',PUT:'3B6EA8',PATCH:'6D5BA8',DELETE:'B5483A'};
 pts.slice(0,8).forEach(o=>{const m=(o.q.match(/^(GET|POST|PUT|PATCH|DELETE)\b/)||[])[1];R(sl,x,y+0.03,w,rh-0.06,'FFFFFF','E3E8EC',{round:0.03});
  if(m){R(sl,x+0.08,y+(rh-0.2)/2,0.6,0.2,MC[m],'',{round:0.04});T(sl,m,x+0.08,y+(rh-0.2)/2,0.6,0.2,{fontSize:7,bold:true,color:'FFFFFF',align:'center',valign:'middle'});T(sl,o.q.slice(m.length).trim(),x+0.78,y+0.04,w-2.3,rh-0.08,{fontSize:8,valign:'middle',fontFace:'Courier New'});}
  else{T(sl,'ⓘ',x+0.1,y+0.04,0.5,rh-0.08,{fontSize:9,color:'3B6EA8',valign:'middle',align:'center'});T(sl,o.q,x+0.78,y+0.04,w-2.3,rh-0.08,{fontSize:8,valign:'middle'});}
  T(sl,tr(o.h,22),x+w-1.45,y+0.04,1.35,rh-0.08,{fontSize:7,color:'6B7A85',valign:'middle',align:'right'});y+=rh;});};

function docCat(sys){const p=primary(sys);
 if(/Jira|Azure DevOps|Linear/.test(p))return ['tracker',['Backlog','Board','Releases','Reports'],'ATLAS (Software)'];
 if(/Confluence|Notion|LMS|SFIA|Fetch/.test(p))return ['wiki',['Overview','Requirements','Architecture','Decisions','Runbooks'],'PROJECT ATLAS SPACE'];
 if(/Microsoft 365|Google Drive|HubSpot/.test(p))return ['doc',['Home','Recent','Shared','Templates'],'EXAMPLE CO'];
 if(/Slack/.test(p))return ['chat',['# atlas-delivery','# atlas-incidents','# general'],'EXAMPLE CO'];
 if(/Lucid|Miro|Figma|Canva|Visio/.test(p))return ['canvas',['Pages','Shapes','Comments'],'PROJECT ATLAS'];
 if(/GitHub|GitLab|Terraform|Kubernetes|dbt|Jupyter|Databricks|Cloudflare|Semgrep/.test(p))return ['code',['Code','Issues','Pull requests','Actions'],'example-co / atlas'];
 if(/Datadog|Grafana|Google Analytics|Tableau|Power BI|Stripe|AWS|Splunk/.test(p))return ['dash',['Dashboards','Explore','Monitors','SLOs'],'PROJECT ATLAS'];
 if(/Sentry|Snyk|SonarQube|CVE|CrowdStrike|Burp/.test(p))return ['scan',['Overview','Issues','Projects','Reports'],'PROJECT ATLAS'];
 if(/Playwright|Postman/.test(p))return ['test',['Runs','Suites','Traces'],'PROJECT ATLAS'];
 if(/PostgreSQL|Snowflake|Atlan/.test(p))return ['query',['Databases','Worksheets','Catalog'],'ATLAS_DB'];
 return ['record',['List','Records','Approvals','Reports'],'PROJECT ATLAS'];}
const lines=(t,w,fs)=>Math.max(1,Math.ceil(String(t).length/Math.max(8,Math.floor((w-0.1)*16*(8.5/fs)))));
RND.doc=(sl,it,st)=>{const s=it.sample;const [cat,nav,head]=docCat(it.system);
 const dark=['dash','scan','chat'].includes(cat);const x0=sidebar(sl,nav,1,1.35,dark?'2A2F36':'F4F6F8',head);
 const x=x0+0.22,w=WX+WW-x-0.18,bottom=CB-0.12;let y=CY+0.08;
 T(sl,it.output+(st.part>1?`  (continued, part ${st.part})`:''),x,y,w-1.2,0.26,{fontSize:12,bold:true,fontFace:'Cambria'});
 const stm=(s.meta||[]).find(m=>/status|state/i.test(m.k));if(stm)pill(sl,stm.v,x+w-1.15,y+0.03,1.15);y+=0.3;
 if(st.part===1){const meta=(s.meta||[]).filter(m=>m!==stm);
  if(meta.length){const runs=[];meta.forEach((m,i)=>{runs.push({text:m.k+': ',options:{bold:true,color:'5B6C75'}});runs.push({text:m.v+(i<meta.length-1?'    ':''),options:{color:'1F2A30'}});});
   const h=Math.min(0.62,0.15*lines(meta.map(m=>m.k+m.v).join('      '),w,7.5)+0.08);R(sl,x,y,w,h,'F7F9FA','E3E8EC',{round:0.03});T(sl,runs,x+0.08,y+0.03,w-0.16,h-0.05,{fontSize:7.5,valign:'middle'});y+=h+0.08;}}
 const q=st.queue;let placed=0;
 while(q.length){const b=q[0];const room=bottom-y;if(room<0.25)break;let used=0,done=true;
  if(b.t==='h'){if(room<0.55&&q.length>1)break;T(sl,b.text,x,y,w,0.22,{fontSize:9.5,bold:true,color:'1F5F7A'});used=0.24;}
  else if(b.t==='p'){const need=0.13*lines(b.text,w,8)+0.05;if(need>room&&placed)break;T(sl,b.text,x,y,w,Math.min(need,room),{fontSize:8});used=Math.min(need,room)+0.03;}
  else if(b.t==='ul'||b.t==='ol'){const its=[];let h=0;for(const t of b.items){const hh=0.13*lines(t,w-0.2,8);if(h+hh>room&&its.length)break;its.push(t);h+=hh;}
   if(!its.length){break;}const startN=b._n||1;
   sl.addText(its.map((t,i)=>({text:(b.t==='ol'?`${startN+i}. `:'')+t,options:{bullet:b.t==='ol'?false:{indent:9},breakLine:i<its.length-1}})),{x,y,w,h:h+0.05,fontSize:8,color:'1F2A30',valign:'top',margin:0.02,isTextBox:true,fit:'shrink'});used=h+0.07;
   if(its.length<b.items.length){q[0]={...b,items:b.items.slice(its.length),_n:startN+its.length};done=false;}}
  else if(b.t==='table'){if(room<0.75&&placed)break;const end=grid(sl,b.columns,b.rows,x,y,w,room,{keyColor:cat==='tracker'?'2F4F86':undefined});used=end-y+0.08;
   if(grid.drawn<b.rows.length){if(grid.drawn===0){/* nothing fit */ if(placed)break;}q[0]={...b,rows:b.rows.slice(Math.max(1,grid.drawn))};done=false;}}
  else if(b.t==='callout'){const need=0.13*lines(b.text,w-0.2,8)+0.1;if(need>room&&placed)break;const [f,c]={info:['E8F1FB','1F3B5C'],warn:['FFF4D6','5C4400'],ok:['E4F4E8','1E6B34'],bad:['FBE4E1','7A2219']}[b.tone]||['E8F1FB','1F3B5C'];const h=Math.min(need,room);R(sl,x,y,w,h,f,f,{round:0.04});T(sl,b.text,x+0.1,y+0.04,w-0.2,h-0.06,{fontSize:8,color:c,valign:'middle'});used=h+0.07;}
  else if(b.t==='gherkin'){const ln=[['Scenario:',b.scenario],...b.given.map((g,i)=>[i?'  And':'  Given',g]),...b.when.map((g,i)=>[i?'  And':'  When',g]),...b.then.map((g,i)=>[i?'  And':'  Then',g])];const need=ln.reduce((a,[k,v])=>a+0.135*lines(k+' '+v,w-0.2,7.5),0)+0.12;if(need>room&&placed)break;const h=Math.min(need,room);
   R(sl,x,y,w,h,'F7F9FA','E3E8EC',{round:0.03});T(sl,ln.flatMap(([k,v],i)=>[{text:k+' ',options:{bold:true,color:i?'6D5BA8':'0E4D57'}},{text:v,options:{color:'1F2A30',breakLine:i<ln.length-1}}]),x+0.1,y+0.04,w-0.2,h-0.06,{fontSize:7.5,fontFace:'Courier New'});used=h+0.07;}
  else if(b.t==='flow'){const need=b.steps.length>5?2.0:1.5;if(need>room&&placed)break;const fh=Math.min(need,room);R(sl,x,y,w,fh,'FBFCFD','E3E8EC');flowLayout(sl,b.steps.slice(0,10),x,y,w,fh,'bpmn');used=fh+0.08;}
  else if(b.t==='kpis'){if(room<0.65&&placed)break;const t=b.tiles,n=Math.min(t.length,5),tw=(w-(n-1)*0.1)/n;const rowsN=Math.ceil(t.length/n);t.forEach((k,i)=>{const tx=x+(i%n)*(tw+0.1),ty=y+Math.floor(i/n)*0.66;R(sl,tx,ty,tw,0.58,'FFFFFF','E3E8EC',{round:0.04});T(sl,k.label,tx+0.06,ty+0.03,tw-0.12,0.16,{fontSize:6.5,color:'5B6C75'});T(sl,k.value,tx+0.06,ty+0.18,tw-0.12,0.24,{fontSize:13,bold:true,color:'0E7C86'});if(k.delta)T(sl,k.delta,tx+0.06,ty+0.42,tw-0.12,0.14,{fontSize:6,color:/^[-▼↓]/.test(k.delta)?'9B2C22':'1E6B34'});});used=rowsN*0.66;}
  else if(b.t==='code'){const ls=b.code.split('\n');const n=Math.min(ls.length,Math.floor((room-0.1)/0.13));if(n<4&&placed)break;R(sl,x,y,w,n*0.13+0.1,'0D1117','',{round:0.03});T(sl,ls.slice(0,n).join('\n'),x+0.1,y+0.05,w-0.2,n*0.13,{fontFace:'Courier New',fontSize:7,color:'E6EDF3'});used=n*0.13+0.16;
   if(n<ls.length){q[0]={...b,code:ls.slice(n).join('\n')};done=false;}}
  y+=used;placed++;if(done)q.shift();else break;}
 if(q.length)T(sl,'Continued on next slide →',x,bottom-0.02,w,0.16,{fontSize:7,italic:true,color:'6B7A85',align:'right'});
 return q.length>0;};

// ---------- one-slide document renderer: measures, scales text to fit, trims only as a last resort
function docOne(sl,it){const s=it.sample;const [cat,nav,head]=docCat(it.system);
 const dark=['dash','scan','chat'].includes(cat);const x0=sidebar(sl,nav,1,1.05,dark?'2A2F36':'F4F6F8',head);
 const X=x0+0.15,W=WX+WW-X-0.12,TOP=CY+0.06,BOT=CB-0.06;
 const stm=(s.meta||[]).find(m=>/status|state/i.test(m.k));const meta=(s.meta||[]).filter(m=>m!==stm);
 const run=(blocks,sc,draw)=>{const fs=8*sc,lh=0.13*sc;let y=TOP;
  const L=(t,w,f=fs)=>Math.max(1,Math.ceil(String(t).length/Math.max(8,Math.floor((w-0.08)*16*(8.5/f)))));
  if(draw){T(sl,it.output,X,y,W-1.2,0.24*Math.max(sc,0.8),{fontSize:11*Math.max(sc,0.85),bold:true,fontFace:'Cambria'});if(stm)pill(sl,stm.v,X+W-1.15,y+0.02,1.15);}
  y+=0.27*Math.max(sc,0.8);
  if(meta.length){const txt=meta.map(m=>m.k+': '+m.v).join('    ');const h=lh*0.95*L(txt,W,fs*0.92)+0.06;
   if(draw){const runs=[];meta.forEach((m,i)=>{runs.push({text:m.k+': ',options:{bold:true,color:'5B6C75'}});runs.push({text:m.v+(i<meta.length-1?'    ':''),options:{color:'1F2A30'}});});R(sl,X,y,W,h,'F7F9FA','E3E8EC',{round:0.03});T(sl,runs,X+0.06,y+0.02,W-0.12,h-0.03,{fontSize:fs*0.92,valign:'middle'});}
   y+=h+0.05*sc;}
  for(const b of blocks){
   if(b.t==='h'){if(draw)T(sl,b.text,X,y,W,lh*1.5,{fontSize:fs*1.15,bold:true,color:'1F5F7A'});y+=lh*1.6;}
   else if(b.t==='p'){const h=lh*L(b.text,W)+0.03;if(draw)T(sl,b.text,X,y,W,h,{fontSize:fs});y+=h+0.02;}
   else if(b.t==='ul'||b.t==='ol'){const h=b.items.reduce((a,t)=>a+lh*L(t,W-0.18),0)+0.03;if(draw)sl.addText(b.items.map((t,i)=>({text:(b.t==='ol'?`${i+1}. `:'')+t,options:{bullet:b.t==='ol'?false:{indent:8},breakLine:i<b.items.length-1}})),{x:X,y,w:W,h,fontSize:fs,color:'1F2A30',valign:'top',margin:0.02,isTextBox:true});y+=h+0.03;}
   else if(b.t==='table'){const cols=b.columns.slice(0,8);const len=cols.map((c,i)=>Math.min(40,Math.max(String(c).length,...b.rows.map(r=>String(r[i]??'').length))));const tot=len.reduce((a,v)=>a+Math.max(5,v),0);const cw=len.map(v=>W*Math.max(5,v)/tot);
    const rh=r=>Math.max(lh*1.55,0.04+lh*Math.max(...cols.map((_,i)=>L(r[i]??'',cw[i],fs*0.95))));const hh=lh*1.6;const rows=b.rows.map(rh);const h=hh+rows.reduce((a,v)=>a+v,0);
    if(draw){R(sl,X,y,W,hh,'F4F6F8');let cx=X;cols.forEach((c,i)=>{T(sl,String(c).toUpperCase(),cx+0.03,y+0.02,cw[i]-0.05,hh-0.02,{fontSize:fs*0.8,bold:true,color:'5B6C75',valign:'middle'});cx+=cw[i];});
     let ry=y+hh;b.rows.forEach((r,ri)=>{cx=X;L2(ry+rows[ri]);cols.forEach((c,i)=>{const v=String(r[i]??'');if(isStatusCol(c)&&v.length<24){const[f,cc]=stat(v);R(sl,cx+0.03,ry+0.025,Math.min(cw[i]-0.06,1.1),Math.min(rows[ri]-0.04,lh*1.3),f,f,{round:0.06});T(sl,v.toUpperCase(),cx+0.03,ry+0.025,Math.min(cw[i]-0.06,1.1),Math.min(rows[ri]-0.04,lh*1.3),{fontSize:fs*0.72,bold:true,color:cc,align:'center',valign:'middle'});}
       else T(sl,v,cx+0.03,ry+0.02,cw[i]-0.05,rows[ri]-0.03,{fontSize:fs*0.95,color:i===0&&cat==='tracker'?'2F4F86':'1F2A30',bold:i===0&&cat==='tracker'});cx+=cw[i];});ry+=rows[ri];});}
    function L2(yy){sl.addShape(ST.line,{x:X,y:yy,w:W,h:0.001,line:{color:'E3E8EC',width:0.5}});}
    y+=h+0.05;}
   else if(b.t==='callout'){const h=lh*L(b.text,W-0.16)+0.07;if(draw){const [f,c]={info:['E8F1FB','1F3B5C'],warn:['FFF4D6','5C4400'],ok:['E4F4E8','1E6B34'],bad:['FBE4E1','7A2219']}[b.tone]||['E8F1FB','1F3B5C'];R(sl,X,y,W,h,f,f,{round:0.04});T(sl,b.text,X+0.08,y+0.02,W-0.16,h-0.03,{fontSize:fs,color:c,valign:'middle'});}y+=h+0.04;}
   else if(b.t==='gherkin'){const ln=[['Scenario:',b.scenario],...b.given.map((g,i)=>[i?'  And':'  Given',g]),...b.when.map((g,i)=>[i?'  And':'  When',g]),...b.then.map((g,i)=>[i?'  And':'  Then',g])];const h=ln.reduce((a,[k,v])=>a+lh*1.02*L(k+' '+v,W-0.16,fs*0.92),0)+0.07;
    if(draw){R(sl,X,y,W,h,'F7F9FA','E3E8EC',{round:0.03});T(sl,ln.flatMap(([k,v],i)=>[{text:k+' ',options:{bold:true,color:i?'6D5BA8':'0E4D57'}},{text:v,options:{color:'1F2A30',breakLine:i<ln.length-1}}]),X+0.08,y+0.03,W-0.16,h-0.05,{fontSize:fs*0.92,fontFace:'Courier New'});}y+=h+0.04;}
   else if(b.t==='flow'){const big=sc>=0.85;const h=big?(b.steps.length>5?1.75:1.25):0.78;if(draw){R(sl,X,y,W,h,'FBFCFD','E3E8EC');flowLayout(sl,b.steps.slice(0,10),X,y,W,h,big?'bpmn':'compact');}y+=h+0.05;}
   else if(b.t==='kpis'){const n=Math.min(b.tiles.length,6),tw=(W-(n-1)*0.08)/n,th=0.5*Math.max(sc,0.75);const rowsN=Math.ceil(b.tiles.length/n);
    if(draw)b.tiles.forEach((k,i)=>{const tx=X+(i%n)*(tw+0.08),ty=y+Math.floor(i/n)*(th+0.05);R(sl,tx,ty,tw,th,'FFFFFF','E3E8EC',{round:0.04});T(sl,k.label,tx+0.05,ty+0.02,tw-0.1,th*0.3,{fontSize:fs*0.78,color:'5B6C75'});T(sl,k.value,tx+0.05,ty+th*0.3,tw-0.1,th*0.42,{fontSize:fs*1.5,bold:true,color:'0E7C86',valign:'middle'});if(k.delta)T(sl,k.delta,tx+0.05,ty+th*0.72,tw-0.1,th*0.26,{fontSize:fs*0.72,color:/^[-▼↓]/.test(k.delta)?'9B2C22':'1E6B34'});});
    y+=rowsN*(th+0.05)+0.02;}
   else if(b.t==='code'){const ls=b.code.split('\n');const h=ls.length*lh*0.95+0.08;if(draw){R(sl,X,y,W,h,'0D1117','',{round:0.03});T(sl,ls.join('\n'),X+0.08,y+0.04,W-0.16,h-0.06,{fontFace:'Courier New',fontSize:fs*0.85,color:'E6EDF3'});}y+=h+0.05;}
  }
  return y;};
 const blocks=structuredClone(s.blocks);let sc=1;
 for(const c of [1,0.92,0.85,0.78,0.72,0.66,0.62]){sc=c;if(run(blocks,c,false)<=BOT)break;}
 let trimmed=0;
 while(run(blocks,sc,false)>BOT){ // last resort: trim the longest list/table/code by one line
  let best=-1,bl=0;blocks.forEach((b,i)=>{const n=b.t==='table'?b.rows.length:(b.t==='ul'||b.t==='ol')?b.items.length:b.t==='code'?b.code.split('\n').length:0;if(n>2&&n>bl){bl=n;best=i;}});
  if(best<0){const i=blocks.findIndex(b=>b.t==='p'||b.t==='callout');if(i<0)break;blocks.splice(i,1);trimmed++;continue;}
  const b=blocks[best];if(b.t==='table')b.rows.pop();else if(b.t==='code')b.code=b.code.split('\n').slice(0,-1).join('\n');else b.items.pop();trimmed++;}
 run(blocks,sc,true);
 if(trimmed)T(sl,`Condensed to one slide: ${trimmed} line${trimmed>1?'s':''} shown in full on the Muster Hub site`,X,BOT-0.02,W,0.14,{fontSize:6,italic:true,color:'8A99A3',align:'right'});
 return {sc,trimmed};}
// ---------- deck
let s=P.addSlide({masterName:'DIVIDER'});s.addText('Muster agent output mockups',{placeholder:'title'});
s.addText(`${items.length} outputs across ${new Set(items.map(i=>i.agent)).size} SFIA agents, each shown as a mockup of the screen in the system that generates it. Generic placeholder content; tool names refer to the system, not its real interface.`,{placeholder:'body'});
// ---------- summary: one overview + one page per role family
{const FAMS=[...new Set(items.map(i=>i.role_family))];const byA={};items.forEach(i=>(byA[i.agent]??=[]).push(i));
 const PAL=['0E7C86','3B6EA8','6D5BA8','B5483A','C77D1A','2F6B45','5B6C75','0E4D57'];
 P.addSection({title:'Summary'});
 const ov=P.addSlide({masterName:'MOCK',sectionTitle:'Summary'});ov.addText('Summary: 75 agents and their artefacts',{placeholder:'title'});
 ov.addText(`${items.length} artefacts across ${Object.keys(byA).length} agents in ${FAMS.length} role families · each tile: role family, artefact count and agents`,{placeholder:'meta'});
 const cols=6,gw=9/cols,gh=(4.0)/Math.ceil(FAMS.length/cols);
 FAMS.forEach((f,i)=>{const x=0.5+(i%cols)*gw,y=1.2+Math.floor(i/cols)*gh;const ags=[...new Set(items.filter(t=>t.role_family===f).map(t=>t.agent))];const n=items.filter(t=>t.role_family===f).length;
  const col=PAL[i%PAL.length];R(ov,x+0.04,y+0.04,gw-0.08,gh-0.08,col,col,{round:0.06});
  T(ov,f,x+0.12,y+0.1,gw-0.24,0.36,{fontSize:8.5,bold:true,color:'FFFFFF'});
  T(ov,[{text:String(n),options:{fontSize:20,bold:true,color:'FFFFFF',breakLine:true}},{text:`artefacts · ${ags.length} agent${ags.length>1?'s':''}`,options:{fontSize:7,color:'E6F0F1'}}],x+0.12,y+0.42,gw-0.24,gh-0.55,{valign:'bottom'});});
 ov.addNotes('muster-summary: overview');
 FAMS.forEach((f,fi)=>{const ags=[...new Set(items.filter(t=>t.role_family===f).map(t=>t.agent))];
  const sl=P.addSlide({masterName:'MOCK',sectionTitle:'Summary'});sl.addText(f,{placeholder:'title'});
  sl.addText(`${ags.length} agent${ags.length>1?'s':''} · ${items.filter(t=>t.role_family===f).length} artefacts`,{placeholder:'meta'});
  const n=ags.length,c=n<=2?n:n<=4?2:n<=6?3:4,rws=Math.ceil(n/c),cw=9/c,ch=4.0/rws;const col=PAL[fi%PAL.length];
  ags.forEach((a,i)=>{const x=0.5+(i%c)*cw,y=1.2+Math.floor(i/c)*ch;const L=byA[a];
   R(sl,x+0.05,y+0.05,cw-0.1,ch-0.1,'F4F7F8','DCE4E7',{round:0.05});R(sl,x+0.05,y+0.05,cw-0.1,0.34,col,col,{round:0.05});
   T(sl,`${a}  (${L.length})`,x+0.14,y+0.09,cw-0.28,0.27,{fontSize:8.5,bold:true,color:'FFFFFF',valign:'middle'});
   const fs=Math.max(6,Math.min(9,(ch-0.55)/L.length*52));
   T(sl,L.map((t,k)=>({text:`${t.output}  —  ${primary(t.system)}`,options:{bullet:true,breakLine:k<L.length-1}})),x+0.14,y+0.45,cw-0.28,ch-0.55,{fontSize:fs,color:'1F2A30',paraSpaceAfter:1});});
  sl.addNotes('muster-summary: '+f);});
}
let fam=null;const STATS=[];
for(const it of items){
 if(it.role_family!==fam){fam=it.role_family;P.addSection({title:fam});const d=P.addSlide({masterName:'DIVIDER',sectionTitle:fam});d.addText(fam,{placeholder:'title'});
  const ag=[...new Set(items.filter(x=>x.role_family===fam).map(x=>x.agent))];d.addText(ag.join('  ·  '),{placeholder:'body',fit:'shrink'});}
 const r=route(it);const cat=CATOF[r];const p=primary(it.system);const id=it.id||'';
 const mk=(part)=>{const sl=P.addSlide({masterName:'MOCK',sectionTitle:fam});sl.addText(it.output+(part>1?' (continued)':''),{placeholder:'title',fit:'shrink'});sl.addText(`${it.agent}   ·   generated in ${it.system}   ·   ${it.output_type}`,{placeholder:'meta'});
  windowFrame(sl,p==='PostgreSQL (read-only)'?'PostgreSQL':p,'Project Atlas  ›  '+tr(it.output,40),r==='doc'?CAT[docCat(it.system)[0]]:CAT[cat]);
  sl.addNotes(`muster-id: ${id} | sha: ${it.sha} | part ${part}\nMockup of "${it.output}" for the ${it.agent} agent, as it would appear in ${it.system}. Generic placeholder content; not a reproduction of the real product interface.`);return sl;};
 try{
  const sl=mk(1);
  if(r==='doc'){const m=docOne(sl,it);STATS.push({id,...m});}
  else if(it.sample.kind==='code'){const ls=it.sample.code.split('\n');RND[r](sl,{...it,sample:{...it.sample,code:ls.join('\n')}});}
  else RND[r](sl,it);
 }catch(e){console.error('ERR',r,it.output,e.message);}
}
const tr2=STATS.filter(x=>x.trimmed);console.log(`docs ${STATS.length}, scaled ${STATS.filter(x=>x.sc<1).length}, condensed ${tr2.length}`);fs.writeFileSync(OUT.replace(/\.pptx$/,'.fit.json'),JSON.stringify(STATS));
P.writeFile({fileName:OUT}).then(()=>applyTheme(OUT,THEME)).then(()=>console.log('ok'));
