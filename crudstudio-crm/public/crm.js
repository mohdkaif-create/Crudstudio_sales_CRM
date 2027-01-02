/* CrudStudio CRM — browser app. Data lives in PostgreSQL through /api/*. */
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const T0=new Date();T0.setHours(0,0,0,0);
const TODAY=ymd(T0);
const dd=n=>{const d=new Date(T0);d.setDate(d.getDate()+n);return ymd(d)};
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const diff=s=>Math.round((pd(s)-T0)/864e5);
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const fd=s=>{if(!s)return'—';const d=pd(s);return `${d.getDate()} ${MON[d.getMonth()]}`};
const rel=s=>{const n=diff(s);return n===0?'Today':n===1?'Tomorrow':n===-1?'Yesterday':n<0?`${-n} days overdue`:`in ${n} days`};
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const sh=n=>n>=1e7?'₹'+(n/1e7).toFixed(2)+' Cr':n>=1e5?'₹'+(n/1e5).toFixed(n>=1e6?1:2)+' L':n>=1e3?'₹'+(n/1e3).toFixed(0)+'K':'₹'+Math.round(n);
const pl=(n,w)=>n+' '+w+(n===1?'':'s');
const ICON={
 office:'<path d="M4 7h16v12H4z"/><path d="M8 7V5h8v2"/><path d="M12 11v4M10 13h4"/>',
 followups:'<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/><path d="M12 7v5l3 2"/>',
 notes:'<path d="M4 4h12l4 4v12H4z"/><path d="M8 10h8M8 14h8M8 18h5"/>',
 converted:'<path d="M20 6 9 17l-5-5"/><circle cx="12" cy="12" r="10"/>',
 admin:'<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>',
 dashboard:'<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>',
 leads:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 1 0 0-6M22 21c0-3-2-5-5-5.5"/>',
 pipeline:'<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>',
 meetings:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 tasks:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
 quotes:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
 projects:'<path d="M3 7h18v13H3zM8 7V4h8v3"/><path d="M3 12h18"/>',
 payments:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
 attendance:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
 finance:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
 team:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5"/>',
 call:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 note:'<path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h4"/>',
 meet:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/>',
 money:'<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
 flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',
 task:'<path d="m4 12 5 5L20 6"/>',
 out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>',
 swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>'};
const ic=(k,w)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"${w?` width="${w}" height="${w}"`:''}>${ICON[k]}</svg>`;

const STAGES=['Lead','Meeting','Proposal','Negotiation','Won','Lost'];
const OLD7=['New','Contacted','Meeting','Proposal','Negotiation','Won','Lost'];
const PCT={Lead:20,Meeting:40,Proposal:60,Negotiation:80,Won:100,Lost:0};
const SNAME={Lead:'New lead',Meeting:'Meeting done',Proposal:'Proposal sent',Negotiation:'Negotiation',Won:'Won',Lost:'Lost'};
const SL=s=>s==='Lost'?'Lost':PCT[s]+'% · '+SNAME[s];
const SP=s=>`<span class="pill p-${s}">${esc(SL(s))}</span>`;
const OPEN=STAGES.slice(0,4);
const hv=l=>!!l&&l.stage==='Won'&&!isOwner(); /* closed deal value: owners only */
const lval=l=>hv(l)?0:(+l.value||0);
const vtag=(l,f)=>hv(l)?'<span class="muted">Owner only</span>':f(l.value);
const wsum=ls=>ls.reduce((a,l)=>a+l.value*(PCT[l.stage]||0)/100,0);
const SOURCES=['Website','Referral','LinkedIn','Cold call','GeM portal','Instagram','Walk-in'];
const SERVICES=[['Construction ERP',650000],['School ERP',380000],['Hospital Management System',720000],['Company website',85000],['E-commerce website',180000],['Mobile app',420000],['Custom CRM',300000],['AI receptionist',150000],['AI agents & automation',260000],['HR & payroll software',240000],['Law firm CRM',160000],['Inventory & billing',140000]];
let USERS=[],EMP=[],OWN=[];
const setUsers=list=>{USERS=list;EMP=USERS.filter(u=>u.role==='employee');OWN=USERS.filter(u=>u.role==='owner')};
const pwOk=pw=>pw.length>=8&&/\d/.test(pw)&&/[A-Za-z]/.test(pw);
const um=id=>USERS.find(t=>t.id===id)||USERS[0]||{id:'',n:'Former user',role:'employee',title:'',c:'#94a3b8',email:''};
const ini=n=>n.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
const av=id=>{const t=um(id);return `<span class="av" style="background:${t.c}" title="${esc(t.n)}">${ini(t.n)}</span>`};
const roleName=u=>u.role==='owner'?'Owner · '+u.title:u.title;
const CITIES=['Noida','New Delhi','Gurugram','Ghaziabad','Meerut','Lucknow','Dehradun','Bhopal','Jaipur'];
const COMP=[['Shree Ram Infra','Rakesh Gupta','Director'],['Vardhman Builders','Anil Jain','MD'],['Green Valley Public School','Meena Rawat','Principal'],['Apex Diagnostics','Dr. Kunal Mehta','Founder'],['Metro Freight Lines','Sandeep Yadav','Operations head'],['Kapoor & Associates','Adv. Ritu Kapoor','Partner'],['Sunrise Multispeciality Hospital','Dr. Farhan Ali','Administrator'],['Urban Nest Realty','Vikas Malhotra','CEO'],['Bharat Steel Traders','Mohit Agarwal','Owner'],['Little Stars Academy','Neha Bansal','Director'],['Orbit Interiors','Kavya Sethi','Founder'],['Doon Hills Resort','Arjun Negi','GM'],['Saffron Foods','Rahul Khanna','Co-founder'],['Prime Scaffolding Co.','Imran Qureshi','Owner'],['Lakeview Residency','Deepak Chauhan','Project head'],['Nexa Fitness Studio','Ankit Bhatia','Owner'],['Royal Marble House','Suresh Patel','Proprietor'],['CityCare Clinics','Dr. Pooja Arora','Medical director'],['BlueLine Logistics','Harsh Vardhan','COO'],['Vedant Coaching Centre','Alok Mishra','Director'],['Galaxy Electricals','Naveen Kumar','Partner'],['Heritage Hotels Group','Sunita Rao','VP operations'],['Swift Courier Services','Manoj Tiwari','Founder'],['Om Sai Constructions','Pradeep Singh','Director'],['Zenith Solar Systems','Karan Malik','CEO'],['Aarav Textiles','Nitin Goyal','MD'],['Pinnacle Law Chambers','Adv. Sameer Rizvi','Senior partner'],['FreshKart Grocers','Tanya Kohli','Founder'],['Silver Oak International School','Rekha Joshi','Principal'],['Medilife Pharmacy Chain','Ajay Saxena','Owner'],['TechBridge Exports','Rohan Desai','Director'],['Gulf Star Contracting LLC','Faisal Ahmed','Procurement manager'],['Krishna Agro Industries','Ramesh Chaudhary','MD'],['Elite Car Care','Varun Sood','Owner'],['Crescent Realtors','Zoya Hussain','Sales director'],['Aastha Eye Hospital','Dr. Vivek Rana','Director'],['Summit Engineering Works','Gaurav Thakur','Owner'],['NovaTech Institute','Shweta Pandey','Admin head'],['Bliss Wedding Planners','Ishita Arora','Founder'],['Highway Petro Services','Balwinder Singh','Owner'],['Riverstone Developers','Manish Bhalla','CEO'],['Smart Kids Play School','Anjali Verma','Owner'],['Alpha Security Services','Col. R. S. Yadav','MD'],['Maple Furniture Studio','Kabir Ahuja','Founder'],['Desert Rose Trading','Omar Siddiqui','Partner'],['Shivam Pathlabs','Dr. Nidhi Tyagi','Founder'],['Royal Spares Hub','Jatin Arora','Owner'],['Greenfield Agritech','Sahil Mittal','Co-founder']];

function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function seed(){
 const r=rng(20261212),pick=a=>a[Math.floor(r()*a.length)],ri=(a,b)=>a+Math.floor(r()*(b-a+1));
 let wonN=0;
 const plan=[].concat(...[[0,8],[1,9],[2,7],[3,7],[4,5],[5,8],[6,4]].map(([s,n])=>Array(n).fill(OLD7[s])));
 for(let i=plan.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[plan[i],plan[j]]=[plan[j],plan[i]]}
 const D={v:2,sample:true,since:dd(-45),seq:{L:1048,M:300,Q:40,P:20,I:60,A:900,T:100,N:500,E:0,V:0},att:{},leaves:[],expenses:[],leads:[],acts:[],meets:[],quotes:[],projects:[],invoices:[],tasks:[],notifs:[]};
 const act=(lead,type,text,date,by)=>D.acts.push({id:'A'+(++D.seq.A),lead,type,text,date,by});
 const owners=['u3','u4','u5','u6','u3','u4','u5','u6','u1'];
 COMP.forEach((c,i)=>{
  const st=plan[i],si=OLD7.indexOf(st),sv=pick(SERVICES);
  const wonAgo=st==='Won'?(wonN++<3?ri(1,Math.max(1,T0.getDate()-1)):ri(15,95)):0;
  const age=st==='Won'?wonAgo+ri(20,45):st==='Lost'?ri(25,100):si>=3?ri(18,70):si>=1?ri(5,40):ri(0,9);
  const id='L-'+(1001+i),owner=pick(owners),created=dd(-age);
  const value=Math.round(sv[1]*(0.7+r()*0.9)/5000)*5000;
  const slug=c[0].toLowerCase().replace(/[^a-z]+/g,'').slice(0,14);
  const L={id,company:c[0],contact:c[1],role:c[2],phone:'+91 55500 '+String(10000+i*137).slice(-5),email:c[1].toLowerCase().replace(/^(dr|adv|col)\.\s*/,'').split(' ')[0].replace(/[^a-z]/g,'')+'@'+slug+'.example',city:c[0].includes('LLC')||c[0].includes('Desert')?'Dubai':pick(CITIES),source:pick(SOURCES),service:sv[0],value,stage:st,owner,created,next:si<5?dd(ri(-3,8)):'',lost:st==='Lost'?pick(['Budget too low','Went with another vendor','Project put on hold','No response after proposal']):''};
  D.leads.push(L);
  act(id,'flag',`Lead created from ${L.source}`,created,owner);
  const steps=[[1,'call','Intro call — requirements understood for '+sv[0]],[2,'meet','Discovery meeting held with '+c[1]],[3,'mail','Proposal and quotation shared on email'],[4,'call','Negotiation call on scope and payment terms'],[5,'flag','Deal won — advance received']];
  let day=-age;
  steps.forEach(([k,t,x])=>{if(si>=k&&!(st==='Lost'&&k>3)){day=Math.min(-1,day+ri(2,Math.max(3,Math.floor(age/5))));act(id,t,x,dd(day),owner)}});
  if(st==='Lost')act(id,'flag','Marked lost — '+L.lost,dd(Math.min(-1,day+3)),owner);
  if(st==='Won'){const w=D.acts.find(a=>a.lead===id&&a.text.startsWith('Deal won'));if(w)w.date=dd(-wonAgo)}
  if(si>=2&&si<=5){
   const md=st==='Meeting'?ri(-1,9):si<5?ri(-12,-2):-age+5;
   D.meets.push({id:'M-'+(++D.seq.M),lead:id,title:st==='Meeting'?'Requirement discussion':'Discovery meeting',date:dd(st==='Meeting'?Math.max(1,md):md),time:pick(['12:30','13:00','14:30','15:00','16:30','17:30']),mode:pick(['Google Meet','At client office','At CrudStudio office','Site visit']),owner,team:[owner],by:owner,remark:'',status:st==='Meeting'?'Scheduled':'Done',outcome:st==='Meeting'?'':'Requirements captured, proposal to follow'});
  }
  if((st==='Proposal'||st==='Negotiation')&&r()<.7)D.meets.push({id:'M-'+(++D.seq.M),lead:id,title:st==='Proposal'?'Proposal walkthrough':'Final pricing discussion',date:dd(ri(1,10)),time:pick(['12:30','14:00','16:00','18:00']),mode:pick(['Google Meet','At client office','Zoom']),owner,team:owner==='u1'?['u1']:[owner,'u1'],by:'u1',remark:'',status:'Scheduled',outcome:''});
  if(si>=3){
   const qd=dd(Math.min(-1,-age+ri(6,12)));
   const amt=st==='Negotiation'?Math.round(value*.93/1000)*1000:value;
   const qs={Proposal:'Sent',Negotiation:'Negotiating',Won:'Accepted',Lost:'Rejected'}[st];
   if(st!=='Lost'||r()<.75)D.quotes.push({id:'Q-2026-'+String(++D.seq.Q).padStart(3,'0'),lead:id,amount:amt,date:qd,valid:ymd(new Date(pd(qd).getTime()+15*864e5)),status:qs,item:sv[0]});
  }
  if(st==='Won'){
   const start=dd(-wonAgo+1),dur=ri(55,100),el=wonAgo-1,pid='P-'+(++D.seq.P);
   const MS=['Discovery & scope','UI/UX design','Development','Testing & UAT','Go-live & training'];
   const doneN=Math.max(0,Math.min(5,Math.round(el/dur*5)-(r()<.2?2:r()<.35?1:0)));
   D.projects.push({id:pid,lead:id,name:sv[0],start,due:ymd(new Date(pd(start).getTime()+dur*864e5)),pm:owner==='u1'?'u3':owner,budget:value,ms:MS.map((m,k)=>({n:m,d:k<doneN})),visit:doneN>1||i%3===0?'Done':'Pending',visitOn:doneN>1||i%3===0?start:'',devs:doneN>0?[owner==='u1'?'u3':owner]:[],remark:''});
   [[.4,'Advance (40%)',0],[.4,'Milestone — development (40%)',2],[.2,'Final — go-live (20%)',4]].forEach(([f,lab,k])=>{
    if(k===0||doneN>k){
     const idate=k===0?start:ymd(new Date(Math.min(T0-864e5,pd(start).getTime()+Math.round(dur*(k+1)/5)*864e5)));
     const amt=Math.round(value*f),due=ymd(new Date(pd(idate).getTime()+15*864e5));
     const q=r(),paid=k===0?(wonAgo<3?0:amt):q<.45?amt:q<.7?Math.round(amt/2/1000)*1000:0;
     D.invoices.push({id:'INV-'+(++D.seq.I),project:pid,label:lab,amount:amt,date:idate,due,paid,paidOn:paid?ymd(new Date(Math.max(pd(idate).getTime(),Math.min(T0.getTime(),pd(idate).getTime()+ri(1,10)*864e5)))):''});
    }
   });
  }
 });
 D.meets.filter(m=>m.status==='Scheduled').slice(0,2).forEach(m=>m.date=TODAY);
 // tasks assigned by founders
 const TT=[['Call back and confirm the demo date','call'],['Send the revised quotation','mail'],['Prepare the proposal deck','note'],['Collect the pending payment','money'],['Share a project status update with the client','mail'],['Schedule a site visit','meet'],['Update lead notes after the meeting','note'],['Follow up on the signed work order','call'],['Arrange a product demo for the decision maker','meet'],['Get GST and billing details from the client','note']];
 const openL=D.leads.filter(l=>OPEN.includes(l.stage));
 const now=Date.now();
 const plan2=[['To do',0],['To do',1],['To do',0],['In progress',-2],['In progress',1],['Done',-3],['Done',-1],['To do',-1],['To do',3],['In progress',2],['Done',-4],['To do',5],['To do',2],['Done',-2]];
 plan2.forEach(([st,due],k)=>{
  const l=openL[(k*5)%openL.length],asg=EMP[k%EMP.length].id,by=OWN[k%2].id,tt=TT[k%TT.length];
  const created=now-(k+1)*3.6e6*(st==='Done'?30:st==='In progress'?10:k<4?0.5:6);
  const t={id:'T-'+(++D.seq.T),title:tt[0],lead:l.id,assignee:asg,by,due:dd(due),priority:['High','Medium','Low'][k%3],status:st,desc:'',created,updated:created};
  D.tasks.push(t);
  if(st==='To do'&&k<8)D.notifs.push({id:'N'+(++D.seq.N),to:asg,kind:'task',ref:t.id,text:`${um(by).n} assigned you a task: ${t.title}`,at:created,read:false});
  if(st==='Done'&&k<12)D.notifs.push({id:'N'+(++D.seq.N),to:by,kind:'task',ref:t.id,text:`${um(asg).n} completed: ${t.title}`,at:created+3.6e6,read:false});
 });
 D.leads.forEach(l=>{if(l.stage==='New'||l.stage==='Contacted')l.stage='Lead'});
 D.oexp=[[-1,'u3','Tea & snacks',340,'Cash','Tea and biscuits for client visit'],[-2,'u4','Travel & fuel',650,'UPI','Auto to Sector 62 client meeting'],[-3,'u5','Stationery & printing',1180,'UPI','Printouts of 3 proposals + files'],[-4,'u1','Internet & phone',1499,'Bank transfer','Office broadband — December'],[-6,'u6','Courier',220,'Cash','Agreement courier to Ghaziabad'],[-8,'u3','Travel & fuel',480,'UPI','Metro + auto, Dwarka site visit'],[-9,'u2','Repairs & maintenance',2300,'UPI','AC service'],[-12,'u4','Tea & snacks',260,'Cash','Team tea'],[-15,'u5','Cleaning & supplies',540,'Cash','Cleaning supplies'],[-21,'u6','Travel & fuel',900,'UPI','Cab to Noida Extension client'],[-26,'u1','Electricity & rent',18000,'Bank transfer','Office rent share'],[-33,'u3','Stationery & printing',760,'UPI','Visiting cards reprint']].map((x,k)=>({id:'OX'+(k+1),date:dd(x[0]),by:x[1],cat:x[2],amount:x[3],mode:x[4],desc:x[5],at:Date.now()-k*1000}));
 D.leads.forEach((l,i)=>{if(l.stage!=='Meeting'||D.meets.some(m=>m.lead===l.id&&m.status==='Done'))return;
  D.meets.forEach(m=>{if(m.lead===l.id&&m.status==='Scheduled')m.title='Follow-up meeting'});
  D.meets.push({id:'M-'+(++D.seq.M),lead:l.id,title:'Requirement discussion',date:dd(-2-i%6),time:['12:30','14:00','15:30','17:00'][i%4],mode:'Google Meet',owner:l.owner,team:[l.owner],by:l.owner,remark:'',status:'Done',outcome:'Requirements discussed, follow-up meeting fixed'})});
 seedAtt(D,r);seedExp(D,r);
 D.acts.sort((a,b)=>b.date.localeCompare(a.date));
 return D;
}

const blank=()=>({v:2,sample:false,since:TODAY,seq:{L:1000,M:100,Q:0,P:0,I:0,A:0,T:0,N:0,E:0,V:0},leads:[],acts:[],meets:[],quotes:[],projects:[],invoices:[],tasks:[],notifs:[],att:{},leaves:[],expenses:[]});
let S=null,ME=null;
/* ---------- server sync ----------
   Every change is compared with the last copy received from the server and only the differences are sent.
   The server checks permissions, saves to PostgreSQL and returns the latest data for this person. */
const COLLS=['leads','acts','meets','quotes','projects','invoices','expenses','tasks','notifs','leaves','pnotes','oexp'];
let BASE=null,SQ=[],busy=false,stale=false;
const snap=s=>{const b={};COLLS.forEach(c=>b[c]=new Map((s[c]||[]).map(o=>[o.id,JSON.stringify(o)])));b.att=new Map(Object.entries(s.att||{}).map(([k,v])=>[k,JSON.stringify(v)]));return b};
function diffState(){
 const ch={};let n=0;
 COLLS.forEach(c=>{const b=BASE[c],seen=new Set(),up=[],del=[];
  for(const o of S[c]){seen.add(o.id);if(b.get(o.id)!==JSON.stringify(o))up.push(b.has(o.id)?o:{...o,_new:1})}
  for(const id of b.keys())if(!seen.has(id))del.push(id);
  if(up.length||del.length){ch[c]={up,del};n+=up.length+del.length}});
 const up=[],seen=new Set();
 for(const[k,v]of Object.entries(S.att)){seen.add(k);if(BASE.att.get(k)!==JSON.stringify(v))up.push({id:k,...v})}
 const del=[...BASE.att.keys()].filter(k=>!seen.has(k));
 if(up.length||del.length){ch.att={up,del};n+=up.length+del.length}
 return n?ch:null;
}
async function api(url,body){
 const r=await fetch(url,body===undefined?{credentials:'same-origin',cache:'no-store'}:{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
 let j={};try{j=await r.json()}catch(e){}
 if(r.status===401&&!url.startsWith('/api/auth/')){if(ME){showLogin();toast('Your session has ended. Please sign in again.')}const e=new Error('signed-out');e.quiet=1;throw e}
 if(!r.ok)throw new Error(j.error||'Could not reach the server. Check your internet connection.');
 return j;
}
const busyUI=()=>$('#modal').classList.contains('on')||openQ||document.activeElement?.matches?.('input,textarea,select')&&!document.activeElement.closest('#lform');
function applyServer(r,force){
 if(!r||!r.state)return;
 if(!force&&(SQ.length||busy||busyUI())){stale=true;return}
 setUsers(r.users);
 if(ME&&r.me){Object.assign(ME,r.me)}
 S=r.state;S.att=S.att||{};
 BASE=snap(S);stale=false;
 if(ME){render();setTimeout(checkPops,300)}
}
const save=()=>{
 if(!BASE||!ME)return;
 const ch=diffState();if(!ch)return;
 BASE=snap(S);SQ.push(ch);flush();
};
async function flush(){
 if(busy)return;busy=true;$('#sync')?.classList.add('on');
 while(SQ.length){
  const ch=SQ.shift();
  try{const r=await api('/api/sync',{changes:ch});if(!SQ.length){busy=false;applyServer(r);busy=true}}
  catch(e){SQ=[];if(!e.quiet){toast(e.message+' Your last change was not saved.');}busy=false;$('#sync')?.classList.remove('on');await refresh(true);return}
 }
 busy=false;$('#sync')?.classList.remove('on');
}
async function refresh(force){
 if(!ME)return;
 try{applyServer(await api('/api/state'),force)}catch(e){}
}
setInterval(()=>{if(ME&&!busy&&!SQ.length&&document.visibilityState==='visible')refresh(false)},20000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ME&&!busy)refresh(false)});
const isOwner=()=>ME&&ME.role==='owner';
const lead=id=>S.leads.find(l=>l.id===id);
const vis=l=>l&&(isOwner()||l.owner===ME.id);
const canDemo=()=>!(S&&S.demo===false);
const canEdit=l=>!!l&&(isOwner()||l.owner===ME.id);
const mTeam=m=>m.team&&m.team.length?m.team:[m.owner];
const inMeet=(m,u=ME.id)=>mTeam(m).includes(u);
const canMeet=m=>isOwner()||inMeet(m)||m.by===ME.id;
const canDelM=m=>isOwner()||m.by===ME.id;
const teamTag=m=>mTeam(m).map(whoTag).join(', ');
const whoTag=id=>`${esc(um(id).n)}${id===ME.id?' <small style="display:inline">(you)</small>':''}`;
const myLeads=()=>S.leads.filter(vis);
const prjOf=id=>S.projects.find(p=>p.lead===id);
/* contract value comes from the client's quotation: base = after discount, before GST; gross = with GST (what invoices add up to) */
const gstMode=l=>l&&l.city==='Dubai'?'exp':l&&UPC.includes(l.city)?'intra':'inter';
const pQuote=p=>{const qs=S.quotes.filter(q=>q.lead===p.lead&&q.status!=='Rejected').sort((a,b)=>(a.status==='Accepted'?0:1)-(b.status==='Accepted'?0:1)||(b.date+b.id).localeCompare(a.date+a.id));return qs[0]};
const pBase=p=>{if(+p.contract>0)return gstMode(lead(p.lead))==='exp'||pNoGst(p)?+p.contract:Math.round(+p.contract/1.18);const q=pQuote(p);return q&&q.amount?q.amount:p.budget};
const pNoGst=p=>{const q=pQuote(p);return q?!!q.nogst:!!lead(p.lead)?.nogst};
const pGross=p=>{if(+p.contract>0)return +p.contract;const b=pBase(p);return gstMode(lead(p.lead))==='exp'||pNoGst(p)?b:b+Math.round(b*.18)};
const gstNote=p=>pNoGst(p)?'without GST':gstMode(lead(p.lead))==='exp'?'no GST (export)':`${sh(pBase(p))} + 18% GST`;
const pGL=p=>pNoGst(p)?'without GST':'incl. GST';
const visP=p=>isOwner()||p.pm===ME.id||lead(p.lead)?.owner===ME.id||(p.devs||[]).includes(ME.id);
const progOf=p=>Math.round(p.ms.filter(m=>m.d).length/p.ms.length*100);
const invSt=i=>i.paid>=i.amount?['Paid','ok']:diff(i.due)<0?[i.paid?'Overdue · part paid':'Overdue','bad']:i.paid?['Part paid','warn']:['Due','nv'];
const prjSt=p=>{const g=progOf(p);if(g===100)return['Delivered','ok'];const exp=Math.min(100,Math.max(0,(T0-pd(p.start))/(pd(p.due)-pd(p.start))*100));return diff(p.due)<0||exp-g>30?['At risk','bad']:exp-g>12?['Watch','warn']:['On track','nv']};
const log=(leadId,type,text)=>{S.acts.unshift({id:'A'+(++S.seq.A),lead:leadId,type,text,date:TODAY,by:ME.id})};
const notify=(to,kind,ref,text)=>{if(!to)return;S.notifs.push({id:'N'+(++S.seq.N),to,kind,ref,text,at:Date.now(),read:false})};
const pill=(t,c)=>`<span class="pill p-${c||t.replace(/\W/g,'')}">${esc(t)}</span>`;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2800)};
const monthKey=s=>s.slice(0,7);
const thisMonth=TODAY.slice(0,7);
const weekEnd=dd(6);
const fn=u=>{const w=u.n.split(' ');return /^(mohd|md|mohammad|mohammed)$/i.test(w[0])&&w[1]?w[1]:w[0]};
const greet=()=>{const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'};
const myTasks=()=>S.tasks.filter(t=>isOwner()?true:t.assignee===ME.id);
const taskOpen=t=>t.status!=='Done';

/* ---------- attendance ---------- */
const OFFICE_IN='12:00',OFFICE_OUT='19:00',LATE='12:30',HALF=3.5; /* 30-minute grace: check-in till 12:30 counts as present */ /* office hours 12 PM – 7 PM */
const inOffice=t=>t>=OFFICE_IN&&t<=OFFICE_OUT;
const t12=t=>{if(!t)return'';const[h,m]=t.split(':').map(Number);return `${h%12||12}:${pad(m)} ${h<12?'AM':'PM'}`};
const attKey=(u,d)=>u+'|'+d;
const attOf=(u,d)=>S.att[attKey(u,d)];
const isSun=d=>pd(d).getDay()===0;
const nowHM=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const hm2m=t=>{const[a,b]=(t||'0:0').split(':').map(Number);return a*60+b};
const hrs=a=>a&&a.in&&a.out?Math.max(0,(hm2m(a.out)-hm2m(a.in))/60):0;
function attSt(u,d){const a=attOf(u,d);if(a)return a.st;if(S.since&&d<S.since)return'';if(isSun(d))return'Weekly off';if(d>TODAY)return'';if(d===TODAY)return'Not marked';return'Absent'}
const ATC={Present:'ok',Late:'warn','Half day':'acc',Leave:'nv',Absent:'bad','Weekly off':'','Not marked':''};
const ATL={Present:'P',Late:'L','Half day':'H',Leave:'LV',Absent:'A','Weekly off':'–','Not marked':'·','':''};
const mdays=m=>{const[y,mo]=m.split('-').map(Number);return new Date(y,mo,0).getDate()};
const mshift=(m,k)=>{const[y,mo]=m.split('-').map(Number);const d=new Date(y,mo-1+k,1);return `${d.getFullYear()}-${pad(d.getMonth()+1)}`};
const mname=m=>{const[y,mo]=m.split('-').map(Number);return MON[mo-1]+' '+y};
function attSum(u,m){const n=mdays(m),c={Present:0,Late:0,'Half day':0,Leave:0,Absent:0,work:0};for(let k=1;k<=n;k++){const d=`${m}-${pad(k)}`;if(d>TODAY)break;const st=attSt(u,d);if(!st||st==='Weekly off'||st==='Not marked')continue;c.work++;if(c[st]!==undefined)c[st]++}c.pct=c.work?Math.round((c.Present+c.Late+c['Half day']*.5)/c.work*100):0;return c}
function seedAtt(D,r){
 const ri=(a,b)=>a+Math.floor(r()*(b-a+1));
 EMP.forEach(u=>{for(let k=-45;k<=0;k++){const d=dd(k);if(pd(d).getDay()===0)continue;const q=r();
  if(k===0){if(u.id==='u4'||u.id==='u5')D.att[attKey(u.id,d)]={in:`11:${pad(ri(40,58))}`,out:'',st:'Present'};continue}
  if(q<.78)D.att[attKey(u.id,d)]={in:`11:${pad(ri(35,59))}`,out:`19:${pad(ri(0,59))}`,st:'Present'};
  else if(q<.88)D.att[attKey(u.id,d)]={in:`12:${pad(ri(31,58))}`,out:`19:${pad(ri(15,59))}`,st:'Late'};
  else if(q<.92)D.att[attKey(u.id,d)]={in:`11:${pad(ri(40,59))}`,out:`15:${pad(ri(0,9))}`,st:'Half day'};
  else if(q<.97)D.att[attKey(u.id,d)]={in:'',out:'',st:'Leave'};
 }});
 D.leaves.push({id:'V'+(++D.seq.V),uid:'u6',from:dd(3),to:dd(4),type:'Casual leave',reason:'Family function in Lucknow',status:'Pending',at:Date.now()-5*3.6e6});
 D.leaves.push({id:'V'+(++D.seq.V),uid:'u3',from:dd(-9),to:dd(-9),type:'Sick leave',reason:'Fever',status:'Approved',at:Date.now()-10*864e5});
 D.notifs.push({id:'N'+(++D.seq.N),to:'u1',kind:'leave',ref:'V1',text:'Tauseef Ahmad requested casual leave for '+fd(dd(3))+' – '+fd(dd(4)),at:Date.now()-5*3.6e6,read:false});
}
/* ---------- project P&L ---------- */
const ECAT=['Team salary / manpower','Freelancer / outsourcing','Hosting & servers','Third-party APIs & tools','Travel & site visits','Marketing & sales','Miscellaneous'];
function seedExp(D,r){
 const ri=(a,b)=>a+Math.floor(r()*(b-a+1));
 D.projects.forEach(p=>{const g=p.ms.filter(m=>m.d).length/5,days=Math.max(1,-diff(p.start));
  const add=(cat,desc,amt,off)=>{if(amt>0)D.expenses.push({id:'E'+(++D.seq.E),project:p.id,cat,desc,amount:Math.round(amt/500)*500,date:dd(-Math.max(0,Math.min(days,off))),by:'u1'})};
  const man=p.budget*(.28+r()*.2)*Math.max(.15,g);
  const parts=Math.max(1,Math.round(g*4));for(let k=0;k<parts;k++)add(ECAT[0],'Developer and designer hours — month '+(k+1),man/parts,days-Math.round(days*(k+1)/(parts+1)));
  add(ECAT[2],'Cloud server, domain and SSL',p.budget*.035,days-2);
  if(r()<.6)add(ECAT[3],pick2(r,['SMS gateway credits','WhatsApp API','Maps API','Email service']),p.budget*(.01+r()*.02),ri(1,days));
  if(r()<.5)add(ECAT[1],'UI illustration and icon set',p.budget*(.03+r()*.04),ri(1,days));
  if(r()<.55)add(ECAT[4],'Client site visit and travel',ri(1500,6500),ri(1,days));
 });
}
const pick2=(r,a)=>a[Math.floor(r()*a.length)];
const expOf=pid=>S.expenses.filter(e=>e.project===pid).reduce((a,e)=>a+e.amount,0);
const recOf=pid=>S.invoices.filter(i=>i.project===pid).reduce((a,i)=>a+i.paid,0);
const bilOf=pid=>S.invoices.filter(i=>i.project===pid).reduce((a,i)=>a+i.amount,0);

/* ---------- quotation document ---------- */
const CO={name:'CrudStudio Pvt. Ltd.',addr:'11-12, 2nd Floor, Khushi Ram Yadav Market, Parthala Khanjarpur, Sector 122, Noida, Uttar Pradesh 201316',email:'hello@crudstudio.com',phone:'+91 70070 97430',web:'www.crudstudio.com',cin:'U62011BR2025PTC075405',gstin:'09AAMCC6597R1ZD'};
const UPC=['Noida','Greater Noida','Ghaziabad','Meerut','Lucknow'];
const SCOPE={'Construction ERP':['Projects, sites and BOQ management','Labour attendance and wage sheets','Material purchase, stock and site-to-site transfers','Sub-contractor work orders and running bills','Accounts, expenses and cash-flow tracking','Owner dashboard and MIS reports','Android app for site supervisors'],
'School ERP':['Admissions and student records','Fee collection, receipts and dues','Attendance and timetable','Exams, marks and report cards','Parent app with SMS and WhatsApp alerts','Staff records and payroll','Principal dashboard and reports'],
'Hospital Management System':['OPD registration and appointments','IPD admissions, beds and discharge summaries','Billing, packages and insurance / TPA','Pharmacy and store inventory','Laboratory orders and reports','Doctor and nursing workflows','MIS reports and management dashboard'],
'Company website':['Responsive design of up to 8 pages','Content management for easy updates','Enquiry forms delivered to email','On-page SEO setup and Google indexing','WhatsApp, call and map integration','Hosting setup with SSL'],
'E-commerce website':['Product catalogue, categories and search','Cart, checkout and payment gateway','Order, shipping and returns management','Customer accounts and order history','Admin panel with sales reports','SEO and analytics setup'],
'Mobile app':['Android and iOS apps','User sign-up, login and profiles','Core feature screens as per approved flow','Push notifications','Web admin panel','Play Store and App Store publishing'],
'Custom CRM':['Leads, pipeline and follow-ups','Meetings, tasks and reminders','Quotations and invoices','Role-based access for the team','Dashboards and reports','WhatsApp and email integration'],
'AI receptionist':['24×7 call answering in Hindi and English','Enquiry and appointment capture','Call summaries on WhatsApp and email','CRM integration','Call analytics dashboard'],
'AI agents & automation':['Process study and automation plan','AI agents for lead follow-up and support','Workflow automation across tools','Integrations with WhatsApp, email, sheets and CRM','Monitoring dashboard'],
'HR & payroll software':['Employee master and documents','Attendance, leave and shifts','Payroll with PF, ESI and payslips','Reimbursements and advances','Employee self-service app','HR reports'],
'Law firm CRM':['Client and case management','Hearing diary and reminders','Documents and drafts','Fees, invoices and payments','Team tasks and approvals','Client portal'],
'Inventory & billing':['Item master and stock','Purchases and suppliers','GST billing, e-invoice ready','Multi-location stock','Payments and outstanding tracking','Stock and sales reports']};
const WEEKS={'Construction ERP':14,'School ERP':10,'Hospital Management System':16,'Company website':4,'E-commerce website':8,'Mobile app':12,'Custom CRM':10,'AI receptionist':4,'AI agents & automation':6,'HR & payroll software':10,'Law firm CRM':8,'Inventory & billing':8};
function tmplItems(svc,total){const parts=[['Discovery, requirement study and solution design',.08],['UI/UX design — screens, prototype and design system',.12],[`Development — ${svc} modules as per scope`,.55],['Testing, deployment and data migration',.10],['Training and go-live support',.05],['Cloud hosting, domain and SSL setup (first year)',.10]];let used=0;return parts.map(([d,f],i)=>{const a=i===parts.length-1?Math.max(0,total-used):Math.round(total*f/1000)*1000;used+=a;return{d,q:1,r:a}})}
function ensureQ(q){if(!q.items){const sub=q.amount;q.items=tmplItems(q.item,sub);q.disc=0;q.weeks=WEEKS[q.item]||10;q.support='3 months';q.notes=''}if(!q.by)q.by=lead(q.lead)?.owner||'u1';return q}
function qCalc(q){const sub=q.items.reduce((a,i)=>a+(+i.q||0)*(+i.r||0),0),disc=Math.round(sub*(+q.disc||0)/100),tax=sub-disc,l=lead(q.lead),mode=q.nogst?'none':l&&l.city==='Dubai'?'exp':l&&UPC.includes(l.city)?'intra':'inter',g=mode==='exp'||mode==='none'?0:Math.round(tax*.18);return{sub,disc,tax,mode,g,total:tax+g}}
function words(n){n=Math.round(n);const a=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'],b=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];const two=x=>x<20?a[x]:b[Math.floor(x/10)]+(x%10?' '+a[x%10]:'');const three=x=>(x>=100?a[Math.floor(x/100)]+' Hundred'+(x%100?' ':''):'')+(x%100?two(x%100):'');if(!n)return'Zero';let s='';const cr=Math.floor(n/1e7);n%=1e7;const lk=Math.floor(n/1e5);n%=1e5;const th=Math.floor(n/1e3);n%=1e3;if(cr)s+=(cr>99?three(cr):two(cr))+' Crore ';if(lk)s+=two(lk)+' Lakh ';if(th)s+=two(th)+' Thousand ';if(n)s+=three(n);return s.trim()}
const LOGO_SVG=document.querySelector('.brand svg')?.outerHTML||'';
function qdoc(q){
 ensureQ(q);const l=lead(q.lead),c=qCalc(q),by=um(q.by),sc=SCOPE[q.item]||['Modules and features as discussed and approved in the requirement document'];
 const wk=+q.weeks||10,dev=Math.max(1,wk-6);
 const phases=[['Discovery and requirement sign-off',1],['UI/UX design and approval',2],['Development and weekly demos',dev],['Testing and user acceptance',2],['Go-live, training and handover',1]];
 const pay=[['Advance on acceptance of quotation / purchase order',40],['On completion of development (demo of all modules)',40],['On go-live and handover',20]];
 const foot=n=>`<div class="pf"><span>${CO.name} · GSTIN ${CO.gstin} · CIN ${CO.cin}</span><span>Quotation ${esc(q.id)} · Page ${n} of 3</span></div>`;
 const lhd=`<div class="lh">${LOGO_SVG}<div class="co"><b>${CO.name}</b>${CO.addr}<br>${CO.email} · ${CO.phone} · ${CO.web}<br>CIN: ${CO.cin}<br><span style="white-space:nowrap">GSTIN: <span style="font-weight:700;color:#0f1f3d">${CO.gstin}</span></span></div></div>`;
 const taxRows=c.mode==='none'?`<tr><td>GST</td><td class="r">Not applicable</td></tr>`:c.mode==='intra'?`<tr><td>CGST @ 9%</td><td class="r">${inr(c.g/2)}</td></tr><tr><td>SGST @ 9%</td><td class="r">${inr(c.g/2)}</td></tr>`:c.mode==='inter'?`<tr><td>IGST @ 18%</td><td class="r">${inr(c.g)}</td></tr>`:`<tr><td>GST — export of services under LUT</td><td class="r">${inr(0)}</td></tr>`;
 return `<section class="pg">${lhd}
 <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:22px;gap:12px;flex-wrap:wrap"><div><h1>QUOTATION</h1><div style="color:#6b7689">Proposal for ${esc(q.item)}</div></div><div class="kv"><span>Quotation no.</span><b>${esc(q.id)}</b><span>Date</span><b>${fd(q.date)} ${pd(q.date).getFullYear()}</b><span>Valid till</span><b>${fd(q.valid)} ${pd(q.valid).getFullYear()}</b><span>Status</span><b>${esc(q.status)}</b></div></div>
 <div class="meta"><div class="box"><span class="k">Prepared for</span><b style="font-size:14px">${esc(l.company)}</b><br>${esc(l.contact)}, ${esc(l.role)}<br>${esc(l.city)}<br>${esc(l.email)} · ${esc(l.phone)}</div><div class="box"><span class="k">Prepared by</span><b style="font-size:14px">${esc(by.n)}</b><br>${esc(by.title)}, ${CO.name}<br>${esc(by.email)}<br>${CO.phone}</div></div>
 <p style="margin-top:22px">Dear ${esc(l.contact.replace(/^(Dr|Adv|Col)\.\s*/,'$1. '))},</p>
 <p>Thank you for the opportunity to propose a solution for ${esc(l.company)}. Based on our discussions, this quotation sets out the scope, commercials, timeline and terms for delivering <b>${esc(q.item)}</b>. The solution will be designed around your existing workflow so that your team can start using it from day one.</p>
 <div class="sumg"><div>Project<b>${esc(q.item)}</b></div><div>Timeline<b>${wk} weeks</b></div><div>Total investment<b>${inr(c.total)}</b><small style="color:#6b7689">${c.mode==='none'?'without GST':c.mode==='exp'?'no GST (export)':'including 18% GST'}</small></div></div>
 <h2>Why CrudStudio</h2>
 <ul><li>70+ projects delivered across government and private sectors — ERP, CRM, MIS, mobile apps and websites.</li><li>One accountable team for design, development, deployment and support.</li><li>Weekly demos during development, so you see progress before go-live.</li><li>${esc(q.support||'3 months')} of free support after go-live, then optional annual maintenance.</li></ul>
 <h2>Scope of work</h2>
 <ul>${sc.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 ${q.notes?`<h2>Notes</h2><p>${esc(q.notes)}</p>`:''}
 ${foot(1)}</section>
 <section class="pg">${lhd}
 <h2>Commercials</h2>
 <table><thead><tr><th style="width:36px">#</th><th>Description</th><th class="r" style="width:52px">Qty</th><th class="r" style="width:110px">Rate (₹)</th><th class="r" style="width:120px">Amount (₹)</th></tr></thead><tbody>
 ${q.items.map((it,i)=>`<tr><td>${i+1}</td><td>${esc(it.d)}</td><td class="r">${+it.q||0}</td><td class="r">${(+it.r||0).toLocaleString('en-IN')}</td><td class="r">${((+it.q||0)*(+it.r||0)).toLocaleString('en-IN')}</td></tr>`).join('')}
 </tbody></table>
 <table class="tot" style="width:min(340px,100%);margin:10px 0 0 auto"><tbody><tr><td>Sub-total</td><td class="r">${inr(c.sub)}</td></tr>${c.disc?`<tr><td>Discount (${+q.disc}%)</td><td class="r">− ${inr(c.disc)}</td></tr>`:''}<tr><td>Taxable value</td><td class="r">${inr(c.tax)}</td></tr>${taxRows}<tr class="gt"><td>Grand total</td><td class="r">${inr(c.total)}</td></tr></tbody></table>
 <div class="wrd"><b>Amount in words:</b> Rupees ${words(c.total)} only</div>
 <h2>Payment schedule</h2>
 <table><thead><tr><th>Milestone</th><th class="r" style="width:70px">%</th><th class="r" style="width:140px">Amount (₹)</th></tr></thead><tbody>${pay.map(([m,pc])=>`<tr><td>${m}</td><td class="r">${pc}%</td><td class="r">${Math.round(c.total*pc/100).toLocaleString('en-IN')}</td></tr>`).join('')}</tbody></table>
 <p style="color:#6b7689;margin-top:14px">SAC code 998314 — IT design and development services. Third-party charges such as SMS, WhatsApp API, payment gateway, Play Store / App Store fees and paid plugins are billed at actuals.</p>
 ${foot(2)}</section>
 <section class="pg">${lhd}
 <h2>Project timeline</h2>
 <table><thead><tr><th>Phase</th><th class="r" style="width:110px">Duration</th></tr></thead><tbody>${phases.map(([n,w])=>`<tr><td>${n}</td><td class="r">${pl(w,'week')}</td></tr>`).join('')}<tr><td><b>Total</b></td><td class="r"><b>${wk} weeks</b></td></tr></tbody></table>
 <h2>Terms and conditions</h2>
 <ul><li>This quotation is valid till ${fd(q.valid)} ${pd(q.valid).getFullYear()}.</li><li>Work starts on receipt of the advance and the signed quotation or purchase order.</li><li>Changes outside the agreed scope are estimated and billed separately after your approval.</li><li>The client provides content, data, logos and timely feedback; delays in approvals extend the timeline accordingly.</li><li>Hosting, domain and third-party services renew yearly at actual cost.</li><li>Source code and ownership of the software transfer to the client on receipt of full payment.</li><li>Free support covers bug fixes for ${esc(q.support||'3 months')} after go-live; new features are quoted separately.</li><li>Disputes are subject to the jurisdiction of courts at Gautam Buddh Nagar, Uttar Pradesh.</li></ul>
 <h2>Bank details</h2>
 <div class="kv" style="row-gap:8px"><span>Account name</span><b>${CO.name}</b><span>Bank</span><span class="blank"></span><span>Account no.</span><span class="blank"></span><span>IFSC</span><span class="blank"></span></div>
 <div class="sig"><div>For <b>${CO.name}</b><br><br><br>Authorised Signatory<br>${esc(by.n)}, ${esc(by.title)}</div><div>Accepted by <b>${esc(l.company)}</b><br><br><br>Name, signature, date and company stamp</div></div>
 ${foot(3)}</section>`;
}
let openQ=null;
function viewQuote(id){
 const q=S.quotes.find(x=>x.id===id);if(!q)return;openQ=id;ensureQ(q);save();
 const l=lead(q.lead),open=q.status==='Sent'||q.status==='Negotiating';
 $('#qtitle').textContent=`${q.id} · ${l.company}`;
 $('#qacts').innerHTML=`${open?`<button class="btn" data-act="qedit">Edit</button><button class="btn ok" data-qa="${q.id}">Mark accepted</button>`:''}<button class="btn pri" data-act="qprint">Print / Save PDF</button>`;
 $('#qpages').innerHTML=qdoc(q);$('#qview').hidden=false;$('#qpages').scrollTop=0;
}
const closeQuote=()=>{openQ=null;$('#qview').hidden=true};

/* ---------- views ---------- */
const VIEWS=[['dashboard','Dashboard','main'],['followups','Follow-ups','main',3],['notes','My notes','main',3],['office','Office expenses','main',3],['leads','Leads','sales'],['pipeline','Pipeline','sales'],['meetings','Meetings','sales'],['tasks','Tasks','sales'],['quotes','Quotations','sales'],['converted','Converted','sales'],['projects','Projects','delivery'],['payments','Invoices & payments','delivery',1],['finance','Project P&L','delivery',1],['attendance','Attendance','hr'],['team','Team & targets','admin',2],['admin','Administration','admin',2]];
/* page access: owners see everything; for employees an owner picks the pages in Administration */
const PAGE_KEYS=VIEWS.filter(v=>!v[3]||v[3]===1).filter(v=>v[0]!=='dashboard').map(v=>v[0]);
const DEFP=VIEWS.filter(v=>!v[3]).map(v=>v[0]);
const pagesOf=u=>u.role==='owner'?VIEWS.map(v=>v[0]):['dashboard','followups','notes','office',...(Array.isArray(u.pages)?u.pages:DEFP).filter(k=>PAGE_KEYS.includes(k))];
const canPage=k=>!!ME&&pagesOf(ME).includes(k);
const allowed=()=>VIEWS.filter(v=>canPage(v[0]));
/* owner-set targets and page access (demo keeps them in the browser; the live version saves them on the server) */
function applyUcfg(){const c=S&&S.ucfg;if(!c)return;USERS.forEach(u=>{const x=c[u.id];if(!x)return;if(x.t!=null)u.t=x.t;if(x.pages)u.pages=x.pages;if(x.wa!=null)u.wa=x.wa;if(x.lock!=null)u.locked=!!x.lock})}
/* people who still have access — used in every "pick a person" list */
const lockBtn=u=>u.id===ME?.id?'':u.locked?`<button class="btn sm" data-ulock="${u.id}" data-on="0">🔓 Unlock access</button>`:`<button class="btn sm" data-ulock="${u.id}" data-on="1" style="color:var(--bad);border-color:var(--bad)">🔒 Lock access</button>`;
const AU=(keep)=>USERS.filter(u=>!u.locked||u.id===keep||(Array.isArray(keep)&&keep.includes(u.id)));
function updUser(id,patch,done){api('/api/admin/users',{id,...patch}).then(r=>{setUsers(r.users);const me=r.users.find(u=>u.id===ME.id);if(me)Object.assign(ME,me);render();done&&done()}).catch(x=>{if(!x.quiet)toast(x.message);render()})}
const F0=()=>({q:'',stage:'',owner:'',source:'',service:'',city:'',fu:'',sort:'next'});
let mwho='';
let F=F0(),mtab='cal',ttab='open',towner='',XQ={notes:'',meetings:'',tasks:'',quotes:'',projects:'',pipeline:'',converted:''},showLost=false;
const has=(q,...v)=>!q||v.join(' ').toLowerCase().includes(q.trim().toLowerCase());
const srch=(k,ph)=>`<input class="xq" data-xq="${k}" id="xq_${k}" type="search" placeholder="${esc(ph)}" value="${esc(XQ[k])}" aria-label="Search">`;
/* lead stage tabs: '' = active (20–80%), 'all', or one stage */
const inTab=(l,st)=>st==='all'?true:st?l.stage===st:OPEN.includes(l.stage);
function leadText(l){const qs=S.quotes.filter(q=>q.lead===l.id).map(q=>q.id+' '+q.item).join(' ');const p=prjOf(l.id);return [l.company,l.contact,l.role,l.phone,l.email,l.city,l.service,l.source,l.id,l.lost,SL(l.stage),um(l.owner).n,qs,p?p.name+' '+p.id:''].join(' ')}
function fuOk(l,f){if(!f)return true;if(!OPEN.includes(l.stage))return false;if(f==='none')return !l.next;if(!l.next)return false;const d=diff(l.next);return f==='over'?d<0:f==='today'?d===0:d>=0&&d<=7}

function nav(cur){
 const myOpen=myTasks().filter(t=>taskOpen(t)&&(isOwner()?false:true)).length;
 const badge={leads:myLeads().filter(l=>OPEN.includes(l.stage)&&l.next&&diff(l.next)<=0).length,meetings:S.meets.filter(m=>(isOwner()||inMeet(m))&&m.status==='Scheduled'&&m.date===TODAY).length,tasks:isOwner()?S.tasks.filter(t=>taskOpen(t)&&diff(t.due)<0).length:myOpen,payments:S.invoices.filter(i=>i.paid<i.amount&&diff(i.due)<0).length,attendance:isOwner()?S.leaves.filter(x=>x.status==='Pending').length:(attOf(ME.id,TODAY)||isSun(TODAY)?0:1)};
 const G={main:'',sales:'Sales',delivery:'Delivery',hr:'People',admin:'Admin'};let g='';
 $('#nav').innerHTML=allowed().map(([k,n,grp])=>{const h=grp!==g&&G[grp]?`<div class="grp">${G[grp]}</div>`:'';g=grp;return `${h}<a href="#${k}" class="${k===cur?'on':''}">${ic(k)}${n}${badge[k]?`<i>${badge[k]}</i>`:''}</a>`}).join('');
 const on=$('#nav .on'),nv=$('#nav');if(on&&nv.scrollWidth>nv.clientWidth)nv.scrollLeft=on.offsetLeft-nv.clientWidth/2+on.offsetWidth/2;
 $('#who').innerHTML=`${av(ME.id)}<span>${esc(ME.n)}<small>${esc(roleName(ME))}</small></span>`;
 $('#meBtn').innerHTML=`${av(ME.id)}<span><b>${esc(fn(ME))}</b><small>${ME.role==='owner'?'Owner':'Employee'}</small></span>`;
 const un=S.notifs.filter(n=>n.to===ME.id&&!n.read).length;const b=$('#bellN');b.hidden=!un;b.textContent=un;
}

function achieved(uid){
 const mine=new Set(S.projects.filter(p=>lead(p.lead)?.owner===uid).map(p=>p.id));
 return S.invoices.filter(i=>mine.has(i.project)&&i.paidOn&&monthKey(i.paidOn)===thisMonth).reduce((a,i)=>a+i.paid,0);
}
const feedRow=a=>{const l=lead(a.lead);return `<div class="row click" data-lead="${a.lead}"><span class="dot">${ic(a.type)}</span><div class="t"><b>${esc(l?l.company:'')}</b><small>${esc(a.text)} · ${fd(a.date)} · ${esc(um(a.by).n.split(' ')[0])}</small></div></div>`};
const taskRow=t=>{const l=lead(t.lead);return `<div class="tk"><span class="pr pr-${t.priority}">${t.priority}</span><div class="t"><b>${esc(t.title)}</b><small>${l?esc(l.company)+' · ':''}Due <span class="${taskOpen(t)&&diff(t.due)<0?'od':''}">${fd(t.due)}</span> · ${isOwner()?'to '+esc(um(t.assignee).n):'from '+esc(um(t.by).n)}</small></div><div class="ctl">${taskCtl(t)}</div></div>`};
function taskCtl(t){
 const mine=t.assignee===ME.id;
 if(t.status==='Done')return pill('Done','ok');
 if(mine||isOwner()){
  if(t.status==='To do')return `${pill('To do','nv')}<button class="btn sm" data-tstart="${t.id}">Start</button>`;
  return `${pill('In progress','acc')}<button class="btn sm ok" data-tdone="${t.id}">Mark done</button>`;
 }
 return pill(t.status,t.status==='To do'?'nv':'acc');
}

function dashboard(){
 const L=myLeads(),open=L.filter(l=>OPEN.includes(l.stage));
 const pipe=open.reduce((a,l)=>a+l.value,0);
 const newM=L.filter(l=>monthKey(l.created)===thisMonth).length;
 const MM=S.meets.filter(m=>isOwner()||inMeet(m));
 const wk=MM.filter(m=>m.status==='Scheduled'&&m.date>=TODAY&&m.date<=weekEnd);
 const today=MM.filter(m=>m.status==='Scheduled'&&m.date===TODAY);
 const wonM=S.acts.filter(a=>a.text.startsWith('Deal won')&&monthKey(a.date)===thisMonth).map(a=>lead(a.lead)).filter(vis);
 const PJ=new Set(S.projects.filter(visP).map(p=>p.id));
 const IV=S.invoices.filter(i=>PJ.has(i.project));
 const pays=IV.filter(i=>i.paid&&i.paidOn);
 const colM=pays.filter(i=>monthKey(i.paidOn)===thisMonth).reduce((a,i)=>a+i.paid,0);
 const outst=IV.reduce((a,i)=>a+Math.max(0,i.amount-i.paid),0);
 const odI=IV.filter(i=>i.paid<i.amount&&diff(i.due)<0);
 const closed=L.filter(l=>l.stage==='Won'||l.stage==='Lost').length,conv=closed?Math.round(L.filter(l=>l.stage==='Won').length/closed*100):0;
 const counts=STAGES.map(s=>{const ls=L.filter(l=>l.stage===s);return[s,ls.length,ls.reduce((a,l)=>a+lval(l),0)]});
 const mx=Math.max(1,...counts.map(c=>c[1]));
 const months=[...Array(6)].map((_,k)=>{const d=new Date(T0.getFullYear(),T0.getMonth()-5+k,1);const key=`${d.getFullYear()}-${pad(d.getMonth()+1)}`;return[MON[d.getMonth()],pays.filter(i=>monthKey(i.paidOn)===key).reduce((a,i)=>a+i.paid,0)]});
 const mm=Math.max(1,...months.map(m=>m[1]));
 const up=MM.filter(m=>m.status==='Scheduled'&&m.date>=TODAY).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,5);
 const fuAll=open.filter(l=>l.next&&diff(l.next)<=0&&(isOwner()||l.owner===ME.id)).sort((a,b)=>fuKey(a).localeCompare(fuKey(b))),fu=fuAll.slice(0,6);
 const TK=myTasks().filter(taskOpen).sort((a,b)=>a.due.localeCompare(b.due));
 const meetRows=up.map(m=>{const l=lead(m.lead);return `<div class="row click" data-lead="${m.lead}"><div class="when"><b>${pd(m.date).getDate()}</b>${diff(m.date)===0?'Today':MON[pd(m.date).getMonth()]}</div><div class="t"><b>${esc(l.company)}</b><small>${esc(m.time)} · ${esc(m.title)} · ${esc(m.mode)}</small></div>${av(m.owner)}</div>`}).join('')||'<p class="empty">No meetings scheduled.</p>';
 const funnel=`<div class="bars">${counts.map(([s,n,v])=>`<div class="bar ${s==='Won'?'acc':''}"><span>${esc(SL(s))}</span><u><s style="width:${n/mx*100}%"></s></u><em>${n} · ${sh(v)}</em></div>`).join('')}</div>`;
 const fuRows=fu.map(l=>`<div class="row"><div class="t click" data-lead="${l.id}"><b>${esc(l.company)}</b><small class="${diff(l.next)<0?'od':''}">${rel(l.next)}${l.nextTime?' '+t12(l.nextTime):''} · ${esc(SL(l.stage))}${isOwner()?' · '+esc(um(l.owner).n):''}</small>${l.nextNote?`<small class="fun">📝 ${esc(l.nextNote)}</small>`:''}</div>${canEdit(l)?`<button class="btn sm" data-nstep="${l.id}">Done</button>`:av(l.owner)}</div>`).join('')||'<p class="empty">No follow-ups due. You are all caught up.</p>';
 const emptyBox=!S.leads.length?`<div class="card" style="align-items:flex-start"><h2>No data yet</h2><p style="margin:0;color:var(--mut)">Start by adding your first lead. Meetings, quotations, projects and payments build up from there.${isOwner()&&canDemo()?' To show the product, load the sample demo data from Team &amp; targets.':''}</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri" data-act="newLead">+ Add first lead</button>${isOwner()&&canDemo()?'<button class="btn" data-act="reset">Load demo data</button>':''}</div></div>`:'';
 const pwBanner=ME.mustChange?`<div class="card" style="flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between;border-left:4px solid var(--acc)"><div><b>You are signed in with a temporary password.</b><p style="margin:2px 0 0;color:var(--mut)">Set your own password so only you can open your account.</p></div><button class="btn pri" data-act="chpw">Set password</button></div>`:'';
 const head=`<div class="hd"><div><h1>${greet()}, ${esc(fn(ME))}</h1><p>${WD[T0.getDay()]}, ${T0.getDate()} ${MON[T0.getMonth()]} ${T0.getFullYear()} · ${esc(roleName(ME))}${isOwner()?' · full company view':' · your leads and tasks'}</p></div><div class="acts">${isOwner()?'<button class="btn nav2" data-act="newTask">Assign task</button>':'<a class="btn" href="#tasks">My tasks</a>'}</div></div>`;
 if(!isOwner()){
  const tgt=ME.t||1,a=achieved(ME.id);
  return head+pwBanner+attTodayCard()+emptyBox+`<section class="kpis">
  <div class="kpi hi"><span>My open leads</span><b>${open.length}</b><small><em>+${newM}</em> this month</small></div>
  <div class="kpi"><span>My open tasks</span><b>${TK.length}</b><small>${TK.filter(t=>diff(t.due)<0).length} overdue · ${TK.filter(t=>t.due===TODAY).length} due today</small></div>
  <div class="kpi"><span>Meetings, next 7 days</span><b>${wk.length}</b><small>${today.length} today</small></div>
  <div class="kpi"><span>My pipeline</span><b>${sh(pipe)}</b><small>${conv}% win rate</small></div>
  <div class="kpi"><span>Monthly target</span><b>${Math.round(a/tgt*100)}%</b><small>${sh(a)} of ${sh(tgt)} collected</small></div></section>
  <section class="grid">
   <div class="card c7"><h2>My tasks <a href="#tasks">All tasks</a></h2><div class="list">${TK.slice(0,6).map(taskRow).join('')||'<p class="empty">No open tasks. Nice work.</p>'}</div></div>
   <div class="card c5"><h2>My upcoming meetings <a href="#meetings">Calendar</a></h2><div class="list">${meetRows}</div></div>
   <div class="card c7"><h2>My funnel <a href="#leads">My leads</a></h2>${funnel}</div>
   <div class="card c5"><h2>Follow-ups due${fuAll.length?` <b class="fucount">${fuAll.length}</b>`:''} <a href="#followups">All follow-ups</a></h2><div class="list">${fuRows}</div></div>
  </section>`;
 }
 const src=SOURCES.map(s=>[s,L.filter(l=>l.source===s).length]).sort((a,b)=>b[1]-a[1]),sm=Math.max(1,...src.map(s=>s[1]));
 const tby=EMP.map(u=>[u,S.tasks.filter(t=>t.assignee===u.id&&taskOpen(t)),S.tasks.filter(t=>t.assignee===u.id&&taskOpen(t)&&diff(t.due)<0).length]);
 return head+pwBanner+emptyBox+`<section class="kpis">
  <div class="kpi hi"><span>Total leads</span><b>${L.length}</b><small><em>+${newM}</em> this month</small></div>
  <div class="kpi"><span>Open pipeline</span><b>${sh(pipe)}</b><small>${open.length} deals · weighted ${sh(wsum(open))}</small></div>
  <div class="kpi"><span>Won this month</span><b>${isOwner()?sh(wonM.reduce((a,l)=>a+l.value,0)):wonM.length}</b><small>${pl(wonM.length,'deal')} · ${conv}% win rate</small></div>
  <div class="kpi"><span>Collected this month</span><b>${sh(colM)}</b><small>${sh(outst)} still to collect</small></div>
  <div class="kpi"><span>Overdue payments</span><b style="color:var(--bad)">${sh(odI.reduce((a,i)=>a+i.amount-i.paid,0))}</b><small>${pl(odI.length,'invoice')}</small></div>
  <div class="kpi"><span>Open team tasks</span><b>${S.tasks.filter(taskOpen).length}</b><small>${S.tasks.filter(t=>taskOpen(t)&&diff(t.due)<0).length} overdue</small></div>
 </section>
 <section class="grid">
  <div class="card c7"><h2>Follow-ups due — who has to call whom${fuAll.length?` <b class="fucount">${fuAll.length}</b>`:''} <a href="#followups">All follow-ups</a></h2><div class="list">${fuRows}</div></div>
  <div class="card c5"><h2>Sales funnel <a href="#leads">All leads</a></h2>${funnel}</div>
  <div class="card c5"><h2>Upcoming meetings <a href="#meetings">Calendar</a></h2><div class="list">${meetRows}</div></div>
  <div class="card c7"><h2>Payments collected, last 6 months <a href="#payments">Invoices</a></h2><div class="cols">${months.map(([m,v])=>`<div><b>${v?sh(v):'—'}</b><s style="height:${Math.max(2,v/mm*100)}%"></s>${m}</div>`).join('')}</div></div>
  <div class="card c4"><h2>Team workload <a href="#tasks">Tasks</a></h2><div class="list">${tby.map(([u,ts,o])=>`<div class="row">${av(u.id)}<div class="t"><b>${esc(u.n)}</b><small>${esc(u.title)}</small></div><span style="text-align:right;font-size:13px"><b>${ts.length}</b> open${o?`<br><span class="od">${o} overdue</span>`:''}</span></div>`).join('')}</div></div>
  <div class="card c4"><h2>Targets this month <a href="#team">Team</a></h2><div class="bars">${EMP.map(t=>{const a=achieved(t.id);return `<div class="bar acc"><span>${t.n.split(' ')[0]}</span><u><s style="width:${t.t?Math.min(100,a/t.t*100):0}%"></s></u><em>${t.t?Math.round(a/t.t*100)+'%':'—'}</em></div>`}).join('')}</div></div>
  
  <div class="card c4"><h2>Where leads come from</h2><div class="bars">${src.map(([s,n])=>`<div class="bar"><span>${s}</span><u><s style="width:${n/sm*100}%"></s></u><em>${n}</em></div>`).join('')}</div></div>
  <div class="card c6"><h2>Attendance today <a href="#attendance">Register</a></h2><div class="list">${EMP.map(u=>{const a=attOf(u.id,TODAY),st=attSt(u.id,TODAY);return `<div class="row">${av(u.id)}<div class="t"><b>${esc(u.n)}</b><small>${a&&a.in?'In '+esc(a.in)+(a.out?' · out '+esc(a.out):''):esc(u.title)}</small></div>${st?pill(st,ATC[st]):''}</div>`}).join('')}</div></div>
  <div class="card c6"><h2>Projects P&amp;L <a href="#finance">Details</a></h2>${(()=>{const R2=S.projects.reduce((a,p)=>a+recOf(p.id),0),E2=S.expenses.reduce((a,e)=>a+e.amount,0);return `<div class="stats"><div><b>${sh(R2)}</b>received</div><div><b>${sh(E2)}</b>spent</div><div><b style="color:${R2-E2<0?'var(--bad)':'var(--ok)'}">${sh(R2-E2)}</b>net profit</div></div><div class="bars">${S.projects.slice().sort((a,b)=>(recOf(b.id)-expOf(b.id))-(recOf(a.id)-expOf(a.id))).slice(0,4).map(p=>{const pr=recOf(p.id)-expOf(p.id);return `<div class="bar ${pr<0?'':'acc'}"><span>${esc(lead(p.lead).company)}</span><u><s style="width:${Math.max(2,Math.min(100,Math.abs(pr)/Math.max(1,R2)*300))}%;${pr<0?'background:var(--bad)':''}"></s></u><em>${sh(pr)}</em></div>`}).join('')}</div>`})()}</div>
  <div class="card c12"><h2>Recent activity</h2><div class="list">${S.acts.slice(0,6).map(feedRow).join('')}</div></div>
 </section>`;
}

function leads(){
 const base=S.leads.slice(),q=F.q.trim().toLowerCase();
 const match=l=>(!F.owner||l.owner===F.owner)&&(!F.source||l.source===F.source)&&(!F.service||l.service===F.service)&&(!F.city||l.city===F.city)&&fuOk(l,F.fu)&&(!q||leadText(l).toLowerCase().includes(q));
 const found=base.filter(match);
 const SORT={next:(a,b)=>(a.next||'9').localeCompare(b.next||'9'),value:(a,b)=>b.value-a.value,new:(a,b)=>(b.created||'').localeCompare(a.created||'')||b.id.localeCompare(a.id),az:(a,b)=>a.company.localeCompare(b.company)};
 const rows=found.filter(l=>inTab(l,F.stage)).sort(SORT[F.sort]||SORT.next);
 const lostV=F.stage==='Lost';
 const cnt=st=>found.filter(l=>inTab(l,st)).length;
 const tabs=[['','Active'],...OPEN.map(s=>[s,SL(s)]),['Won','100% · Won'],['Lost','Lost'],['all','All']];
 const opt=(id,lbl,list,v)=>`<select id="${id}" aria-label="${lbl}"><option value="">${lbl}</option>${list.map(x=>{const[k,t]=Array.isArray(x)?x:[x,x];return `<option value="${esc(k)}" ${v===k?'selected':''}>${esc(t)}</option>`}).join('')}</select>`;
 const uniq=k=>[...new Set(base.map(l=>l[k]).filter(Boolean))].sort();
 const busy=F.q||F.owner||F.source||F.service||F.city||F.fu;
 return `<div class="hd"><div><h1>All leads</h1><p>${rows.length} of ${base.length} leads${isOwner()?'':` · ${base.filter(l=>l.owner===ME.id).length} are yours`} · ${sh(rows.reduce((a,l)=>a+lval(l)+0*l.value,0))} total value${lostV?' · lost deals, kept for follow-up and reasons':''}</p></div><div class="acts"><button class="btn" data-act="xlsLeads">⬇ Export to Excel</button><button class="btn pri" data-act="newLead">+ Add lead</button></div></div>
 <div class="chips">${tabs.map(([k,t])=>`<button class="chip ${F.stage===k?'on':''} ${k==='Lost'?'lostc':''}" data-stage="${k}">${esc(t)}<i>${cnt(k)}</i></button>`).join('')}</div>
 <div class="tools"><input id="lq" type="search" placeholder="Search anything: name, phone, quote no." title="Searches company, contact, phone, email, city, service, owner, quote number and lost reason" value="${esc(F.q)}" aria-label="Search leads">
 ${opt('lo','All owners',USERS.map(t=>[t.id,t.id===ME.id?t.n+' (me)':t.n]),F.owner)}
 ${opt('lsv','All services',uniq('service'),F.service)}${opt('lct','All cities',uniq('city'),F.city)}${opt('ls','All sources',SOURCES,F.source)}
 ${lostV?'':opt('lfu','Any follow-up',[['over','Overdue'],['today','Due today'],['week','Next 7 days'],['none','No follow-up set']],F.fu)}
 <select id="lsort" aria-label="Sort"><option value="next" ${F.sort==='next'?'selected':''}>Sort: follow-up date</option><option value="value" ${F.sort==='value'?'selected':''}>Sort: highest value</option><option value="new" ${F.sort==='new'?'selected':''}>Sort: newest first</option><option value="az" ${F.sort==='az'?'selected':''}>Sort: company A–Z</option></select>
 ${busy?'<button class="btn ghost sm" data-act="clrF">Clear filters</button>':''}</div>
 <div class="tbl scroll"><table class="stack"><thead><tr><th>Company</th><th>Service</th><th class="num">Value</th><th>Stage</th><th>Owner</th><th>${lostV?'Reason lost':'Next follow-up'}</th><th>Source</th>${isOwner()?'<th></th>':''}</tr></thead><tbody>
 ${rows.map(l=>`<tr data-lead="${l.id}"><td><b>${esc(l.company)}</b><small>${esc(l.contact)} · ${esc(l.city)}${l.phone?' · '+esc(l.phone):''}</small></td><td>${esc(l.service)}</td><td class="num">${vtag(l,inr)}</td><td>${SP(l.stage)}</td><td>${whoTag(l.owner)}</td>${lostV?`<td>${esc(l.lost||'—')}</td>`:`<td class="${l.next&&diff(l.next)<0&&OPEN.includes(l.stage)?'od':''}">${OPEN.includes(l.stage)&&l.next?`${fd(l.next)}${l.nextTime?' · '+t12(l.nextTime):''} <small>${rel(l.next)}</small>`:'—'}</td>`}<td>${esc(l.source)}</td>${isOwner()?`<td><button class="btn sm ghost danger" data-ldel="${l.id}" aria-label="Delete ${esc(l.company)}">Delete</button></td>`:''}</tr>`).join('')||`<tr><td colspan="8" class="empty">${busy?'No leads match these filters.':lostV?'No lost leads.':'No leads here yet.'}</td></tr>`}
 </tbody></table></div>${S.sample?'<p class="note-s">Sample data for the demo version.</p>':''}`;
}

function pipeline(){
 const all=myLeads(),base=all.filter(l=>has(XQ.pipeline,leadText(l))),nLost=base.filter(l=>l.stage==='Lost').length;
 return `<div class="hd"><div><h1>Deal pipeline</h1><p>Leads move in five steps: 20% new lead, 40% meeting done, 60% proposal sent, 80% negotiation, 100% won. Weighted forecast ${sh(wsum(base.filter(l=>OPEN.includes(l.stage))))}. Drag a deal, or use its menu on a phone.</p></div><div class="acts"><button class="btn pri" data-act="newLead">+ Add deal</button></div></div>
 <div class="tools">${srch('pipeline','Search deals by company, contact, service…')}<button class="btn sm ${showLost?'pri':''}" data-act="togLost">${showLost?'Hide':'Show'} lost (${nLost})</button></div>
 <div class="board">${STAGES.filter(s=>showLost||s!=='Lost').map(s=>{const ls=base.filter(l=>l.stage===s);return `<div class="col" data-col="${s}"><h3><span>${SP(s)} ${ls.length}</span><small>${s==='Won'&&!isOwner()?'':sh(ls.reduce((a,l)=>a+lval(l),0))}</small></h3>
 ${ls.map(l=>`<div class="deal" draggable="true" data-deal="${l.id}"><b>${esc(l.company)}</b><small>${esc(l.service)}</small><div class="ft"><strong>${vtag(l,sh)}</strong>${av(l.owner)}</div>
 <div class="ft"><small class="${l.next&&diff(l.next)<0&&OPEN.includes(l.stage)?'od':''}">${OPEN.includes(l.stage)&&l.next?'Follow-up '+fd(l.next):s==='Won'?'Project started':s==='Lost'?esc(l.lost):''}</small><select data-move="${l.id}" aria-label="Move ${esc(l.company)}">${STAGES.map(x=>`<option value="${x}" ${x===s?'selected':''}>${esc(SL(x))}</option>`).join('')}</select></div></div>`).join('')}</div>`}).join('')}</div>`;
}

const mRow=m=>{const l=lead(m.lead)||{company:'(deleted lead)',contact:''};return `<div class="row"><div class="when"><b style="font-size:14px">${esc(t12(m.time))}</b></div><div class="t click" data-lead="${m.lead}" style="cursor:pointer"><b>${esc(m.title)} — ${esc(l.company)}</b><small>${esc(l.contact)} · ${esc(m.mode)}${m.outcome?' · '+esc(m.outcome):''}</small><small class="who">Meeting by <b>${teamTag(m)}</b> · Scheduled by <b>${m.by?whoTag(m.by):'—'}</b></small>${m.remark?`<small class="rmk">${esc(m.remark)}</small>`:''}</div><span class="avs">${mTeam(m).slice(0,3).map(av).join('')}</span>${m.status==='Scheduled'?(canMeet(m)?`<button class="btn sm ghost" data-medit="${m.id}">Edit</button><button class="btn sm ghost" data-mres="${m.id}">Reschedule</button>${canDelM(m)?`<button class="btn sm ghost danger" data-mdel="${m.id}" aria-label="Delete meeting">Delete</button>`:''}<button class="btn sm" data-done="${m.id}">Mark done</button>`:pill('Scheduled','nv')):pill('Done','ok')}</div>`};
let mcal=TODAY.slice(0,7),mday=TODAY;
function meetCal(all){
 const [y,mo]=mcal.split('-').map(Number),first=new Date(y,mo-1,1),days=new Date(y,mo,0).getDate(),lead0=(first.getDay()+6)%7;
 const by={};all.forEach(m=>(by[m.date]=by[m.date]||[]).push(m));
 const cells=[];for(let k=0;k<lead0;k++)cells.push('<div class="cd2 out"></div>');
 for(let d=1;d<=days;d++){const key=`${mcal}-${pad(d)}`,ms=by[key]||[],cls=[key===TODAY?'today':'',key===mday?'sel':'',isSun(key)?'sun':''].join(' ');
  cells.push(`<button class="cd2 ${cls}" data-mday="${key}" aria-label="${fd(key)}: ${pl(ms.length,'meeting')}"><span class="dn">${d}</span>${ms.slice(0,3).map(m=>{const st=m.status==='Done'?'done':diff(m.date)<0?'miss':'up';return `<span class="mc ${st}"><i>${esc(t12(m.time).replace(':00',''))}</i> ${esc((lead(m.lead)||{}).company||'')}</span>`}).join('')}${ms.length>3?`<span class="more">+${ms.length-3} more</span>`:''}${ms.length?`<span class="dots">${ms.map(m=>`<s class="${m.status==='Done'?'done':diff(m.date)<0?'miss':'up'}"></s>`).join('')}</span>`:''}</button>`)}
 while(cells.length%7)cells.push('<div class="cd2 out"></div>');
 const sel=(by[mday]||[]).slice().sort((a,b)=>a.time.localeCompare(b.time));
 const mon=all.filter(m=>m.date.startsWith(mcal));
 return `<div class="card calc"><div class="calh"><button class="btn sm ghost" data-mcal="-1" aria-label="Previous month">‹</button><h2>${['January','February','March','April','May','June','July','August','September','October','November','December'][mo-1]} ${y}</h2><button class="btn sm ghost" data-mcal="1" aria-label="Next month">›</button><button class="btn sm" data-mcal="0">Today</button><span class="leg"><span class="mc up">Upcoming</span><span class="mc done">Done</span><span class="mc miss">Missed</span> · ${pl(mon.length,'meeting')} this month (${mon.filter(m=>m.status==='Done').length} done)</span></div>
 <div class="calg">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="wd">${d}</div>`).join('')}${cells.join('')}</div></div>
 <div class="card"><h2>${WD[pd(mday).getDay()]}, ${fd(mday)} ${pd(mday).getFullYear()}${mday===TODAY?' · Today':''} <small style="color:var(--mut);font-weight:500">${pl(sel.length,'meeting')}</small></h2><div class="list">${sel.map(mRow).join('')||'<p class="empty">No meetings on this day.</p>'}</div></div>`;
}
function meetings(){
 const all=S.meets.filter(m=>(!mwho||(mwho==='me'?inMeet(m)||m.by===ME.id:inMeet(m,mwho)))&&has(XQ.meetings,m.title,m.mode,m.outcome,m.remark,m.id,lead(m.lead)?.company,lead(m.lead)?.contact,mTeam(m).map(u=>um(u).n).join(' '),m.by?um(m.by).n:'')).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 const list=mtab==='up'?all.filter(m=>m.status==='Scheduled'):all.filter(m=>m.status==='Done').reverse();
 const groups={};list.forEach(m=>(groups[m.date]=groups[m.date]||[]).push(m));
 return `<div class="hd"><div><h1>Meetings</h1><p>${all.filter(m=>m.status==='Scheduled'&&m.date===TODAY).length} today · ${all.filter(m=>m.status==='Scheduled'&&m.date>=TODAY&&m.date<=weekEnd).length} in the next 7 days · ${all.filter(m=>m.status==='Done').length} completed</p></div><div class="acts"><button class="btn pri" data-act="newMeet">+ Schedule meeting</button></div></div>
 <div class="tools" style="justify-content:space-between"><div class="tabs" style="border:0"><button class="${mtab==='cal'?'on':''}" data-mtab="cal">Calendar</button><button class="${mtab==='up'?'on':''}" data-mtab="up">Upcoming</button><button class="${mtab==='past'?'on':''}" data-mtab="past">Completed</button></div><div style="display:flex;gap:8px;flex-wrap:wrap;flex:1;justify-content:flex-end">${srch('meetings','Search meetings…')}<select id="mwho" aria-label="Meeting by"><option value="">Everyone's meetings</option><option value="me" ${mwho==='me'?'selected':''}>My meetings</option>${USERS.map(u=>`<option value="${u.id}" ${mwho===u.id?'selected':''}>Meeting by ${esc(u.n)}</option>`).join('')}</select></div></div>
 ${mtab==='cal'?meetCal(all):`<div class="card"><div class="list">${Object.entries(groups).map(([d,ms])=>`<div class="day">${diff(d)===0?'Today · ':diff(d)===1?'Tomorrow · ':''}${WD[pd(d).getDay()]}, ${fd(d)}${mtab==='up'&&diff(d)<0?' · <span class="od">missed</span>':''}</div>${ms.map(mRow).join('')}`).join('')||'<p class="empty">Nothing here yet.</p>'}</div></div>`}`;
}

function tasks(){
 let ts=myTasks();
 if(isOwner()&&towner)ts=ts.filter(t=>t.assignee===towner);
 ts=ts.filter(t=>has(XQ.tasks,t.title,t.desc,t.priority,t.status,lead(t.lead)?.company,um(t.assignee).n,um(t.by).n));
 const list=ttab==='open'?ts.filter(taskOpen).sort((a,b)=>a.due.localeCompare(b.due)):ts.filter(t=>t.status==='Done').sort((a,b)=>b.updated-a.updated);
 const od=ts.filter(t=>taskOpen(t)&&diff(t.due)<0).length;
 return `<div class="hd"><div><h1>${isOwner()?'Team tasks':'My tasks'}</h1><p>${ts.filter(taskOpen).length} open · ${od} overdue · ${ts.filter(t=>t.status==='Done').length} done${isOwner()?'':' · assigned to you by the founders'}</p></div><div class="acts">${isOwner()?'<button class="btn pri" data-act="newTask">+ Assign task</button>':''}</div></div>
 <section class="kpis"><div class="kpi"><span>To do</span><b>${ts.filter(t=>t.status==='To do').length}</b><small>not started</small></div><div class="kpi"><span>In progress</span><b>${ts.filter(t=>t.status==='In progress').length}</b><small>being worked on</small></div><div class="kpi"><span>Overdue</span><b style="color:var(--bad)">${od}</b><small>past due date</small></div><div class="kpi"><span>Completed</span><b>${ts.filter(t=>t.status==='Done').length}</b><small>all time</small></div></section>
 <div class="tools" style="justify-content:space-between"><div class="tabs" style="border:0"><button class="${ttab==='open'?'on':''}" data-ttab="open">Open</button><button class="${ttab==='done'?'on':''}" data-ttab="done">Completed</button></div>
 ${srch('tasks','Search tasks…')}${isOwner()?`<select id="tow" aria-label="Assignee"><option value="">Everyone</option>${EMP.concat(OWN).map(u=>`<option value="${u.id}" ${towner===u.id?'selected':''}>${u.n}</option>`).join('')}</select>`:''}</div>
 <div class="tbl scroll"><table class="stack"><thead><tr><th>Task</th><th>Lead</th><th>${isOwner()?'Assigned to':'Assigned by'}</th><th>Due</th><th>Priority</th><th>Status</th></tr></thead><tbody>
 ${list.map(t=>{const l=lead(t.lead);return `<tr data-task="${t.id}"><td><b>${esc(t.title)}</b>${t.desc?`<small>${esc(t.desc)}</small>`:''}</td><td>${l?esc(l.company):'—'}</td><td>${esc(um(isOwner()?t.assignee:t.by).n)}</td><td class="${taskOpen(t)&&diff(t.due)<0?'od':''}">${fd(t.due)}<small>${taskOpen(t)?rel(t.due):'done '+ago(t.updated)}</small></td><td><span class="pr pr-${t.priority}">${t.priority}</span></td><td><div class="ctl" style="display:flex;gap:6px;flex-wrap:wrap">${taskCtl(t)}</div></td></tr>`}).join('')||'<tr><td colspan="6" class="empty">No tasks here.</td></tr>'}
 </tbody></table></div>`;
}

function quotes(){
 const qs=S.quotes.filter(q=>vis(lead(q.lead))&&has(XQ.quotes,q.id,q.item,q.status,lead(q.lead)?.company,lead(q.lead)?.contact,lead(q.lead)?.city)).sort((a,b)=>b.date.localeCompare(a.date));
 const sum=st=>qs.filter(q=>st.includes(q.status)).reduce((a,q)=>a+q.amount,0);
 const dec=qs.filter(q=>q.status==='Accepted'||q.status==='Rejected');
 const col={Sent:'nv',Negotiating:'acc',Accepted:'ok',Rejected:'bad',Draft:''};
 return `<div class="hd"><div><h1>Quotations</h1><p>Click a quotation to open the full 3-page document · ${pl(qs.length,'quotation')} · ${dec.length?Math.round(qs.filter(q=>q.status==='Accepted').length/dec.length*100):0}% accepted</p></div><div class="acts"><button class="btn pri" data-act="newQuote">+ New quotation</button></div></div>
 <section class="kpis"><div class="kpi"><span>Awaiting reply</span><b>${sh(sum(['Sent','Draft']))}</b><small>${qs.filter(q=>q.status==='Sent').length} quotes</small></div><div class="kpi"><span>In negotiation</span><b>${sh(sum(['Negotiating']))}</b><small>${qs.filter(q=>q.status==='Negotiating').length} quotes</small></div><div class="kpi"><span>Accepted</span><b>${sh(sum(['Accepted']))}</b><small>${qs.filter(q=>q.status==='Accepted').length} quotes</small></div><div class="kpi"><span>Rejected</span><b>${sh(sum(['Rejected']))}</b><small>${qs.filter(q=>q.status==='Rejected').length} quotes</small></div></section>
 <div class="tools">${srch('quotes','Search quote no., client, service, status…')}</div>
 <div class="tbl scroll"><table class="stack"><thead><tr><th>Quote</th><th>Client</th><th class="num">Amount (excl. GST)</th><th>Sent on</th><th>Valid till</th><th>Status</th><th></th></tr></thead><tbody>
 ${qs.map(q=>{const l=lead(q.lead);const open=q.status==='Sent'||q.status==='Negotiating';return `<tr data-q="${q.id}"><td><b>${esc(q.id)}</b><small>${esc(q.item)}</small></td><td>${esc(l.company)}</td><td class="num">${inr(q.amount)}</td><td>${fd(q.date)}</td><td class="${open&&diff(q.valid)<0?'od':''}">${fd(q.valid)}</td><td>${pill(q.status,col[q.status])}</td><td style="white-space:nowrap"><button class="btn sm" data-q="${q.id}">View</button>${open?` <button class="btn sm" data-qa="${q.id}">Accepted</button> <button class="btn sm ghost" data-qr="${q.id}">Rejected</button>`:''}</td></tr>`}).join('')||(XQ.quotes?'<tr><td colspan="7" class="empty">No quotations match your search.</td></tr>':'<tr><td colspan="7" class="empty">No quotations yet.</td></tr>')}
 </tbody></table></div>`;
}

function projects(){
 const ps=S.projects.filter(p=>visP(p)&&has(XQ.projects,p.name,p.id,lead(p.lead)?.company,um(p.pm).n,prjSt(p)[0])).sort((a,b)=>progOf(a)-progOf(b));
 const inv=pid=>S.invoices.filter(i=>i.project===pid);
 const tot=ps.reduce((a,p)=>a+p.budget,0)||1,all=ps.flatMap(p=>inv(p.id)),bil=all.reduce((a,i)=>a+i.amount,0),rec=all.reduce((a,i)=>a+i.paid,0);
 return `<div class="hd"><div><h1>${isOwner()?'Projects':'My projects'}</h1><p>${ps.filter(p=>progOf(p)<100).length} active · ${ps.filter(p=>prjSt(p)[0]==='At risk').length} at risk · ${ps.filter(p=>progOf(p)===100).length} delivered</p></div></div>
 <section class="kpis"><div class="kpi hi"><span>Contract value</span><b>${sh(tot)}</b><small>${pl(ps.length,'project')}</small></div><div class="kpi"><span>Billed</span><b>${sh(bil)}</b><small>${Math.round(bil/tot*100)}% of contracts</small></div><div class="kpi"><span>Received</span><b>${sh(rec)}</b><small>${Math.round(rec/tot*100)}% of contracts</small></div><div class="kpi"><span>Yet to bill</span><b>${sh(tot-bil)}</b><small>on upcoming milestones</small></div></section>
 <div class="tools">${srch('projects','Search projects, clients, managers…')}</div>
 <div class="prj">${ps.map(p=>{const l=lead(p.lead),g=progOf(p),[st,c]=prjSt(p),iv=inv(p.id);return `<div class="card"><div style="display:flex;gap:10px;justify-content:space-between;align-items:flex-start"><div><h2>${esc(p.name)}</h2><small style="color:var(--mut)">${esc(l.company)} · ${esc(p.id)}</small></div>${pill(st,c)}</div>
 <div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>${g}% complete</span><span style="color:var(--mut)">Due ${fd(p.due)}</span></div><div class="prog"><s style="width:${g}%"></s></div></div>
 <div class="ms">${p.ms.map((m,k)=>`<label><input type="checkbox" data-ms="${p.id}:${k}" ${m.d?'checked':''}>${esc(m.n)}</label>`).join('')}</div>
 <div class="money"><span>Contract (${pGL(p)})<b>${sh(pGross(p))}</b></span><span>Billed<b>${sh(iv.reduce((a,i)=>a+i.amount,0))}</b></span><span>Received<b>${sh(iv.reduce((a,i)=>a+i.paid,0))}</b></span>${isOwner()?`<span>Spent<b>${sh(expOf(p.id))}</b></span><span>Profit<b style="color:${recOf(p.id)-expOf(p.id)<0?'var(--bad)':'var(--ok)'}">${sh(recOf(p.id)-expOf(p.id))}</b></span><span>Margin<b>${recOf(p.id)?Math.round((recOf(p.id)-expOf(p.id))/recOf(p.id)*100):0}%</b></span>`:''}</div>
 <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">${av(p.pm)}<span style="flex:1;font-size:13px;color:var(--mut)">${esc(um(p.pm).n)}</span>${isOwner()?`<button class="btn sm" data-expfor="${p.id}">+ Expense</button><button class="btn sm" data-bill="${p.id}">Raise invoice</button>`:''}</div></div>`}).join('')||'<p class="empty">No projects yet.</p>'}</div>`;
}

let amonth=TODAY.slice(0,7),adate=TODAY,fproj='',fall=false;
function attTodayCard(){
 const a=attOf(ME.id,TODAY),st=attSt(ME.id,TODAY);
 const btn=isSun(TODAY)&&!a?'<span class="note-s">Sunday · weekly off</span>':!a?'<button class="btn pri" data-act="checkin">Check in</button>':!a.out&&a.in?'<button class="btn nav2" data-act="checkout">Check out</button>':'';
 return `<div class="card" style="flex-direction:row;flex-wrap:wrap;align-items:center;gap:14px 24px"><div style="flex:1;min-width:200px"><h2 style="justify-content:flex-start;gap:10px">Today's attendance ${st?pill(st,ATC[st]):''}</h2><p style="margin:4px 0 0;color:var(--mut)">${a&&a.in?`Checked in at <b style="color:var(--ink)">${esc(a.in)}</b>${a.out?` · checked out at <b style="color:var(--ink)">${esc(a.out)}</b> · ${hrs(a).toFixed(1)} h`:' · remember to check out before leaving'}`:a&&a.st==='Leave'?'You are on approved leave today.':`Office hours ${t12(OFFICE_IN)} – ${t12(OFFICE_OUT)}. Check-in till ${t12(LATE)} counts as present (30 min grace), after that it is marked late; under ${HALF} hours is a half day.`}</p></div>${a&&a.rm?`<p class="rmk" style="margin:6px 0 0">Remark: ${esc(a.rm)}</p>`:''}</div><div style="display:flex;gap:8px;flex-wrap:wrap">${btn}${a&&!isSun(TODAY)||a?`<button class="btn" data-attrm="${ME.id}" data-attday="${TODAY}">${a.rm?'Edit remark':'Add remark'}</button>`:''}<button class="btn" data-act="leaveReq">Request leave</button></div></div>`;
}
function calGrid(u,m){
 const n=mdays(m),first=pd(m+'-01').getDay(),cells=[];for(let i=0;i<first;i++)cells.push('<div></div>');
 for(let k=1;k<=n;k++){const d=`${m}-${pad(k)}`,st=attSt(u,d),a=attOf(u,d);cells.push(`<div class="cd c-${(ATC[st]||'none')}${d===TODAY?' today':''}" title="${esc(fd(d)+' · '+(st||'Upcoming')+(a&&a.in?' · '+a.in+(a.out?'–'+a.out:''):''))}"><b>${k}</b><span>${st&&st!=='Not marked'?esc(st==='Weekly off'?'Off':st):''}</span>${a&&a.in?`<small>${esc(a.in)}</small>`:''}</div>`)}
 return `<div class="cal">${WD.map(w=>`<div class="cw">${w}</div>`).join('')}${cells.join('')}</div>`;
}
function attendance(){
 const sumCards=c=>`<section class="kpis"><div class="kpi hi"><span>Attendance</span><b>${c.pct}%</b><small>${c.work} working days so far</small></div><div class="kpi"><span>Present</span><b>${c.Present}</b><small>on time</small></div><div class="kpi"><span>Late</span><b style="color:var(--warn)">${c.Late}</b><small>after ${t12(LATE)}</small></div><div class="kpi"><span>Half days</span><b>${c['Half day']}</b><small>under ${HALF} hours</small></div><div class="kpi"><span>Leave</span><b>${c.Leave}</b><small>approved</small></div><div class="kpi"><span>Absent</span><b style="color:var(--bad)">${c.Absent}</b><small>no check-in</small></div></section>`;
 const mnav=`<div style="display:flex;gap:8px;align-items:center"><button class="btn sm" data-amon="-1" aria-label="Previous month">‹</button><b style="min-width:90px;text-align:center">${mname(amonth)}</b><button class="btn sm" data-amon="1" aria-label="Next month">›</button></div>`;
 const myLv=S.leaves.filter(x=>isOwner()||x.uid===ME.id).sort((a,b)=>b.at-a.at);
 const lvTable=`<div class="card"><h2>Leave requests ${isOwner()?'':'<button data-act="leaveReq">+ Request leave</button>'}</h2>${myLv.length?`<div class="tbl scroll"><table class="stack"><thead><tr><th>Employee</th><th>Dates</th><th>Type</th><th>Reason</th><th>Status</th>${isOwner()?'<th></th>':''}</tr></thead><tbody>${myLv.map(x=>`<tr><td>${esc(um(x.uid).n)}</td><td>${fd(x.from)}${x.to!==x.from?' – '+fd(x.to):''}</td><td>${esc(x.type)}</td><td>${esc(x.reason)}</td><td>${pill(x.status,x.status==='Approved'?'ok':x.status==='Rejected'?'bad':'warn')}</td>${isOwner()?`<td style="white-space:nowrap">${x.status==='Pending'?`<button class="btn sm ok" data-lvok="${x.id}">Approve</button> <button class="btn sm ghost" data-lvno="${x.id}">Reject</button>`:''}</td>`:''}</tr>`).join('')}</tbody></table></div>`:'<p class="empty">No leave requests.</p>'}</div>`;
 if(!isOwner()){
  return `<div class="hd"><div><h1>My attendance</h1><p>${mname(amonth)} · check in when you start work and check out when you leave</p></div>${mnav}</div>${attTodayCard()}${sumCards(attSum(ME.id,amonth))}<div class="card"><h2>${mname(amonth)}</h2>${calGrid(ME.id,amonth)}<p class="note-s">P present · L late · H half day · LV leave · A absent · Off Sunday</p></div>${lvTable}`;
 }
 const n=mdays(amonth),days=[...Array(n)].map((_,k)=>`${amonth}-${pad(k+1)}`);
 const today=EMP.map(u=>[u,attOf(u.id,adate),attSt(u.id,adate)]);
 const pres=today.filter(x=>['Present','Late','Half day'].includes(x[2])).length;
 return `<div class="hd"><div><h1>Team attendance</h1><p>${pres} of ${EMP.length} employees present on ${fd(adate)} · ${S.leaves.filter(x=>x.status==='Pending').length} leave requests waiting</p></div><div class="acts"><input type="date" id="adate" value="${adate}" aria-label="Day" style="height:40px;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:0 10px;font-size:16px"></div></div>
 <div class="tbl scroll"><table class="stack"><thead><tr><th>Employee</th><th>Status</th><th>Check in</th><th>Check out</th><th class="num">Hours</th><th>Remarks</th><th>Change status</th></tr></thead><tbody>${today.map(([u,a,st])=>`<tr><td><b>${esc(u.n)}</b><small>${esc(u.title)}</small></td><td>${st?pill(st,ATC[st]):'—'}</td><td>${a&&a.in?esc(a.in):'—'}</td><td>${a&&a.out?esc(a.out):'—'}</td><td class="num">${a&&a.out?hrs(a).toFixed(1):a&&a.in?'working':'—'}</td><td>${a&&a.rm?`<small class="rmk" style="display:block">${esc(a.rm)}</small>`:''}${a?`<button class="btn sm ghost" data-attrm="${u.id}" data-attday="${adate}">${a.rm?'Edit':'+ Remark'}</button>`:'—'}</td><td><select data-attset="${u.id}" aria-label="Set status for ${esc(u.n)}" style="height:34px;border:1px solid var(--line);border-radius:7px;background:var(--card);font-size:14px"><option value="">—</option>${['Present','Late','Half day','Leave','Absent'].map(o=>`<option ${a&&a.st===o?'selected':''}>${o}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>
 <div class="card"><h2>${mname(amonth)} register ${mnav}</h2><div class="scroll"><table class="reg"><thead><tr><th>Employee</th>${days.map(d=>`<th class="${isSun(d)?'sun':''}">${+d.slice(8)}<br><small>${WD[pd(d).getDay()][0]}</small></th>`).join('')}<th>%</th></tr></thead><tbody>${EMP.map(u=>{const c=attSum(u.id,amonth);return `<tr><td><b>${esc(u.n)}</b></td>${days.map(d=>{const st=d>TODAY?'':attSt(u.id,d);return `<td class="rc c-${ATC[st]||'none'}" title="${esc(fd(d)+' · '+(st||'Upcoming'))}">${ATL[st]||''}</td>`}).join('')}<td><b>${c.pct}%</b></td></tr>`}).join('')}</tbody></table></div>
 <div class="tbl scroll" style="margin-top:6px"><table><thead><tr><th>Employee</th><th class="num">Working days</th><th class="num">Present</th><th class="num">Late</th><th class="num">Half day</th><th class="num">Leave</th><th class="num">Absent</th><th class="num">Attendance</th></tr></thead><tbody>${EMP.map(u=>{const c=attSum(u.id,amonth);return `<tr><td>${esc(u.n)}</td><td class="num">${c.work}</td><td class="num">${c.Present}</td><td class="num">${c.Late}</td><td class="num">${c['Half day']}</td><td class="num">${c.Leave}</td><td class="num ${c.Absent?'od':''}">${c.Absent}</td><td class="num"><b>${c.pct}%</b></td></tr>`}).join('')}</tbody></table></div>
 <p class="note-s">P present · L late (after ${t12(LATE)}) · office ${t12(OFFICE_IN)} – ${t12(OFFICE_OUT)} · H half day · LV leave · A absent · – Sunday. Click a status in the table above to correct it.</p></div>${attReport()}${lvTable}`;
}
/* owners: day-by-day report — who came on which day at what time */
let arWho='',arSt='';
function attRows(){
 const n=mdays(amonth),rows=[];
 for(let k=n;k>=1;k--){const d=`${amonth}-${pad(k)}`;if(d>TODAY)continue;
  EMP.filter(u=>!arWho||u.id===arWho).forEach(u=>{const st=attSt(u.id,d);if(!st)return;const a=attOf(u.id,d)||{};rows.push({d,u,st,a})})}
 return rows.filter(r=>!arSt||r.st===arSt);
}
function attReport(){
 const rows=attRows(),late=r=>r.a.in&&r.a.in>OFFICE_IN?hm2m(r.a.in)-hm2m(OFFICE_IN):0;
 return `<div class="card"><h2>Daily report — who came when <span style="display:flex;gap:8px;flex-wrap:wrap;font-weight:400"><select id="arwho" aria-label="Employee"><option value="">All employees</option>${EMP.map(u=>`<option value="${u.id}" ${arWho===u.id?'selected':''}>${esc(u.n)}</option>`).join('')}</select><select id="arst" aria-label="Status"><option value="">All statuses</option>${['Present','Late','Half day','Leave','Absent','Weekly off','Not marked'].map(x=>`<option ${arSt===x?'selected':''}>${x}</option>`).join('')}</select><button class="btn sm" data-act="arcsv">Download Excel (CSV)</button></span></h2>
 <p class="note-s" style="margin:0 0 8px">${mname(amonth)} · ${rows.length} ${rows.length===1?'entry':'entries'} · use ‹ › on the register above to change month. Office ${t12(OFFICE_IN)} – ${t12(OFFICE_OUT)}, late after ${t12(LATE)}.</p>
 <div class="tbl scroll" style="max-height:560px"><table class="stack arp"><thead><tr><th>Date</th><th>Employee</th><th>Status</th><th>Check in</th><th>Check out</th><th class="num">Hours</th><th class="num">After 12:00</th><th>Remarks</th></tr></thead><tbody>
 ${rows.map(r=>`<tr class="${r.st==='Weekly off'?'off':''}"><td><b>${WD[pd(r.d).getDay()].slice(0,3)}, ${fd(r.d)}</b></td><td>${esc(r.u.n)}</td><td>${pill(r.st,ATC[r.st]||'nv')}</td><td>${r.a.in?`<b>${t12(r.a.in)}</b>`:'—'}</td><td>${r.a.out?t12(r.a.out):r.a.in?(r.d===TODAY?'<small>still working</small>':'<small class="od">no check-out</small>'):'—'}</td><td class="num">${r.a.in&&r.a.out?hrs(r.a).toFixed(1):'—'}</td><td class="num ${late(r)>30?'od':''}">${late(r)?late(r)+' min':'—'}</td><td>${r.a.rm?`<small class="rmk">${esc(r.a.rm)}</small>`:''}</td></tr>`).join('')||'<tr><td colspan="8" class="empty">No attendance entries for this filter.</td></tr>'}
 </tbody></table></div></div>`;
}
async function attCsv(){
 const q=v=>`"${String(v??'').replace(/"/g,'""')}"`;
 const lines=[['Date','Day','Employee','Status','Check in','Check out','Hours','Minutes after 12:00','Remarks'].map(q).join(',')];
 attRows().slice().sort((a,b)=>a.d.localeCompare(b.d)||EMP.indexOf(a.u)-EMP.indexOf(b.u)).forEach(r=>lines.push([r.d,WD[pd(r.d).getDay()],r.u.n,r.st,r.a.in?t12(r.a.in):'',r.a.out?t12(r.a.out):'',r.a.in&&r.a.out?hrs(r.a).toFixed(2):'',r.a.in&&r.a.in>OFFICE_IN?hm2m(r.a.in)-hm2m(OFFICE_IN):'',r.a.rm||''].map(q).join(',')));
 const csv='\ufeff'+lines.join('\r\n'),fname=`attendance-${amonth}${arWho?'-'+um(arWho).n.replace(/\s+/g,'-'):''}.csv`;
 const dl=window.claude&&window.claude.use?await window.claude.use('downloads').catch(()=>null):null;
 if(dl){try{await dl.save({filename:fname,data:csv});toast('Attendance report downloaded')}catch(e){toast('Download was not saved')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download=`attendance-${amonth}${arWho?'-'+um(arWho).n.replace(/\s+/g,'-'):''}.csv`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
 toast('Attendance report downloaded');
}
function finance(){
 const ps=S.projects.slice();
 const rows=ps.map(p=>{const rec=recOf(p.id),ex=expOf(p.id);return{p,l:lead(p.lead),rec,ex,bil:bilOf(p.id),pr:rec-ex,mg:rec?Math.round((rec-ex)/rec*100):0,est:pBase(p)-ex}}).sort((a,b)=>b.pr-a.pr);
 const R2=rows.reduce((a,x)=>a+x.rec,0),E2=rows.reduce((a,x)=>a+x.ex,0),P2=R2-E2,C2=ps.reduce((a,p)=>a+pBase(p),0);
 const months=[...Array(6)].map((_,k)=>{const d=new Date(T0.getFullYear(),T0.getMonth()-5+k,1),key=`${d.getFullYear()}-${pad(d.getMonth()+1)}`;return[MON[d.getMonth()],S.invoices.filter(i=>i.paidOn&&i.paidOn.slice(0,7)===key).reduce((a,i)=>a+i.paid,0),S.expenses.filter(e=>e.date.slice(0,7)===key).reduce((a,e)=>a+e.amount,0)]});
 const mx=Math.max(1,...months.flatMap(m=>[m[1],m[2]]));
 const cats=ECAT.map(c=>[c,S.expenses.filter(e=>e.cat===c).reduce((a,e)=>a+e.amount,0)]).filter(c=>c[1]).sort((a,b)=>b[1]-a[1]),cm=Math.max(1,...cats.map(c=>c[1]));
 const ex=S.expenses.filter(e=>!fproj||e.project===fproj).sort((a,b)=>b.date.localeCompare(a.date));
 return `<div class="hd"><div><h1>${sh(P2)} net profit on ${sh(R2)} received</h1><p>Project-wise earning and spending · margin ${R2?Math.round(P2/R2*100):0}% on payments received so far</p></div><div class="acts"><button class="btn pri" data-act="newExp">+ Add expense</button></div></div>
 <section class="kpis"><div class="kpi hi"><span>Earned (received)</span><b>${sh(R2)}</b><small>of ${sh(C2)} contracts</small></div><div class="kpi"><span>Total expenses</span><b>${sh(E2)}</b><small>${pl(S.expenses.length,'expense')} recorded</small></div><div class="kpi"><span>Net profit</span><b style="color:${P2<0?'var(--bad)':'var(--ok)'}">${sh(P2)}</b><small>received − spent</small></div><div class="kpi"><span>Margin</span><b>${R2?Math.round(P2/R2*100):0}%</b><small>on received</small></div><div class="kpi"><span>Expected profit</span><b>${sh(C2-E2)}</b><small>if all contracts are paid</small></div></section>
 <div class="tbl scroll"><table class="stack"><thead><tr><th>Project</th><th class="num">Contract</th><th class="num">Received</th><th class="num">Spent</th><th class="num">Profit</th><th>Margin</th><th></th></tr></thead><tbody>${rows.map(x=>`<tr data-fp="${x.p.id}"><td><b>${esc(x.p.name)}</b><small>${esc(x.l.company)} · ${esc(x.p.id)}</small></td><td class="num">${inr(pBase(x.p))}</td><td class="num">${inr(x.rec)}</td><td class="num">${inr(x.ex)}</td><td class="num" style="font-weight:600;color:${x.pr<0?'var(--bad)':'var(--ok)'}">${inr(x.pr)}</td><td style="min-width:120px"><div class="prog"><s style="width:${Math.max(0,Math.min(100,x.mg))}%;background:${x.mg<0?'var(--bad)':x.mg<25?'var(--warn)':'var(--ok)'}"></s></div><small>${x.mg}%</small></td><td><button class="btn sm" data-expfor="${x.p.id}">+ Expense</button></td></tr>`).join('')||'<tr><td colspan="7" class="empty">No projects yet. Projects start when a deal reaches 100% · Won.</td></tr>'}</tbody></table></div>
 <section class="grid"><div class="card c7"><h2>Earning vs spending, last 6 months</h2><div class="cols2">${months.map(([m,a,b])=>`<div><span class="pair"><s style="height:${Math.max(2,a/mx*100)}%" title="Received ${inr(a)}"></s><s class="e" style="height:${Math.max(2,b/mx*100)}%" title="Spent ${inr(b)}"></s></span><b>${a?sh(a):'—'}</b><small>${b?sh(b):'—'}</small>${m}</div>`).join('')}</div><p class="note-s"><span class="lg"></span>Received <span class="lg e"></span>Spent</p></div>
 <div class="card c5"><h2>Where the money goes</h2><div class="bars">${cats.map(([c,v])=>`<div class="bar"><span>${esc(c)}</span><u><s style="width:${v/cm*100}%"></s></u><em>${sh(v)}</em></div>`).join('')||'<p class="empty">No expenses yet.</p>'}</div></div></section>
 <div class="card"><h2>Expenses <select id="fproj" aria-label="Filter by project" style="height:36px;border:1px solid var(--line);border-radius:8px;background:var(--card);font-size:14px;max-width:260px"><option value="">All projects</option>${ps.map(p=>`<option value="${p.id}" ${fproj===p.id?'selected':''}>${esc(p.name)} — ${esc(lead(p.lead).company)}</option>`).join('')}</select></h2>
 <div class="tbl scroll"><table class="stack"><thead><tr><th>Date</th><th>Project</th><th>Category</th><th>Description</th><th class="num">Amount</th><th></th></tr></thead><tbody>${ex.slice(0,fall?ex.length:15).map(e=>{const p=S.projects.find(x=>x.id===e.project);return `<tr><td>${fd(e.date)}</td><td>${p?esc(p.name):'—'}<small>${p?esc(lead(p.lead).company):''}</small></td><td>${esc(e.cat)}</td><td>${esc(e.desc)}</td><td class="num">${inr(e.amount)}</td><td><button class="btn sm ghost" data-expdel="${e.id}" aria-label="Delete expense">Delete</button></td></tr>`}).join('')||'<tr><td colspan="6" class="empty">No expenses recorded.</td></tr>'}</tbody></table></div>${ex.length>15?`<button class="btn sm" data-act="fall" style="align-self:flex-start">${fall?'Show latest 15':'Show all '+ex.length+' expenses'}</button>`:''}</div>`;
}
function expForm(pid){
 if(!S.projects.length){toast('Projects appear when a deal is won');return}
 modal('Add expense',[{k:'project',l:'Project',v:pid||S.projects[0].id,o:S.projects.map(p=>[p.id,p.name+' — '+lead(p.lead).company]),w:1},{k:'cat',l:'Category',v:ECAT[0],o:ECAT},{k:'amount',l:'Amount (₹)',v:'',t:'number',r:1},{k:'date',l:'Date',v:TODAY,t:'date'},{k:'desc',l:'Description',v:'',r:1}],'Save expense',v=>{
  const a=Number(v.amount);if(!(a>0)){toast('Enter an amount');return false}
  S.expenses.push({id:'E'+(++S.seq.E),project:v.project,cat:v.cat,desc:v.desc,amount:a,date:v.date||TODAY,by:ME.id});
  const p=S.projects.find(x=>x.id===v.project);log(p.lead,'money',`Expense ${inr(a)} — ${v.cat}: ${v.desc}`);toast('Expense saved');
 });
}
function leaveForm(){
 modal('Request leave',[{k:'type',l:'Leave type',v:'Casual leave',o:['Casual leave','Sick leave','Half day','Work from home','Other']},{k:'from',l:'From',v:dd(1),t:'date',r:1},{k:'to',l:'To',v:dd(1),t:'date',r:1},{k:'reason',l:'Reason',v:'',r:1,w:1}],'Send request',v=>{
  if(v.to<v.from){toast('The end date is before the start date');return false}
  const x={id:'V'+(++S.seq.V),uid:ME.id,...v,status:isOwner()?'Approved':'Pending',at:Date.now()};S.leaves.push(x);
  if(isOwner())applyLeave(x);else OWN.forEach(o=>notify(o.id,'leave',x.id,`${ME.n} requested ${v.type.toLowerCase()} for ${fd(v.from)}${v.to!==v.from?' – '+fd(v.to):''}`));
  toast(isOwner()?'Leave added':'Leave request sent to the founders');
 });
}
function applyLeave(x){let d=x.from;while(d<=x.to){if(!isSun(d))S.att[attKey(x.uid,d)]={in:'',out:'',st:x.type==='Half day'?'Half day':'Leave'};const n=pd(d);n.setDate(n.getDate()+1);d=ymd(n)}}

function payments(){
 const iv=S.invoices.slice().sort((a,b)=>b.date.localeCompare(a.date));
 const tot=iv.reduce((a,i)=>a+i.amount,0)||1,rec=iv.reduce((a,i)=>a+i.paid,0),od=iv.filter(i=>i.paid<i.amount&&diff(i.due)<0);
 return `<div class="hd"><div><h1>Invoices &amp; payments</h1><p>${pl(iv.length,'invoice')} · ${od.length} overdue ${isOwner()?'':'shared with you by the founders'}</p></div><div class="acts"><button class="btn pri" data-newinv="">+ New invoice</button></div></div>
 <section class="kpis"><div class="kpi"><span>Invoiced</span><b>${sh(tot)}</b><small>all projects</small></div><div class="kpi hi"><span>Received</span><b>${sh(rec)}</b><small>${Math.round(rec/tot*100)}% collected</small></div><div class="kpi"><span>Outstanding</span><b>${sh(tot-rec)}</b><small>${pl(iv.filter(i=>i.paid<i.amount).length,'invoice')}</small></div><div class="kpi"><span>Overdue</span><b style="color:var(--bad)">${sh(od.reduce((a,i)=>a+i.amount-i.paid,0))}</b><small>${pl(od.length,'invoice')}</small></div></section>
 <div class="tbl scroll"><table class="stack"><thead><tr><th>Invoice</th><th>Client</th><th class="num">Amount</th><th class="num">Received</th><th>Due date</th><th>Status</th><th></th></tr></thead><tbody>
 ${iv.map(i=>{const p=S.projects.find(x=>x.id===i.project),l=lead(p.lead),[st,c]=invSt(i);return `<tr data-lead="${l.id}"><td><b>${esc(i.id)}</b><small>${i.kind?esc(i.kind)+' · ':''}${esc(i.label)}</small>${i.remark?`<small class="rmk">${esc(i.remark)}</small>`:''}</td><td>${esc(l.company)}<small>${esc(p.name)}</small></td><td class="num">${inr(i.amount)}</td><td class="num">${inr(i.paid)}</td><td>${fd(i.due)}</td><td>${pill(st,c)}</td><td style="white-space:nowrap"><button class="btn sm ghost" data-inv="${i.id}">View</button> ${i.paid<i.amount?`<button class="btn sm" data-pay="${i.id}">Record payment</button>`:`<small>Paid ${fd(i.paidOn)}</small>`}${isOwner()?` <button class="btn sm ghost" data-idel="${i.id}" style="color:var(--bad)">Delete</button>`:''}</td></tr>`}).join('')||'<tr><td colspan="7" class="empty">No invoices yet. Use + New invoice when token money or a payment comes in.</td></tr>'}
 </tbody></table></div>`;
}

function team(){
 const rows=EMP.map(t=>{const ls=S.leads.filter(l=>l.owner===t.id),won=ls.filter(l=>l.stage==='Won'),lost=ls.filter(l=>l.stage==='Lost');return{t,ls,won,a:achieved(t.id),meet:S.meets.filter(m=>m.owner===t.id&&monthKey(m.date)===thisMonth).length,tk:S.tasks.filter(x=>x.assignee===t.id&&taskOpen(x)).length,conv:won.length+lost.length?Math.round(won.length/(won.length+lost.length)*100):0,pipe:ls.filter(l=>OPEN.includes(l.stage)).reduce((a,l)=>a+l.value,0)}}).sort((a,b)=>b.a/(b.t.t||1)-a.a/(a.t.t||1));
 const tt=EMP.reduce((a,t)=>a+t.t,0)||1,ta=rows.reduce((a,r)=>a+r.a,0);
 return `<div class="hd"><div><h1>Team &amp; targets</h1><p>The sales team is at ${Math.round(ta/tt*100)}% of this month's ${sh(tt)} target. Targets count payments collected on each person's projects.</p></div><div class="acts"><button class="btn nav2" data-act="newTask">Assign task</button></div></div>
 <div class="card"><h2>Data</h2><div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between"><p style="margin:0;color:var(--mut);max-width:60ch">${S.sample?'The CRM is showing sample demo data. Clear it to start entering real leads, or load the demo again any time.':'The CRM holds your own entries. You can load the sample demo data to show the product, which replaces what is here.'}</p><div style="display:flex;gap:8px;flex-wrap:wrap">${canDemo()?'<button class="btn" data-act="reset">Load demo data</button>':'<span class="note-s">Data cannot be cleared from the CRM — it is kept safe in the database. Use Leads → Export to Excel for a backup.</span>'}</div></div></div>
 <div class="card"><h2>Owners</h2><div class="list">${OWN.map(u=>`<div class="row">${av(u.id)}<div class="t"><b>${esc(u.n)}</b><small>${esc(u.title)} · ${esc(u.email)} · full access, assigns tasks</small></div>${u.locked?pill('Locked','bad'):pill('Owner','acc')}${u.id!==ME.id?`<button class="btn sm ghost" data-resetpw="${u.id}">Reset password</button>${lockBtn(u)}`:''}</div>`).join('')}</div></div>
 <div class="team">${rows.map((r,k)=>`<div class="card"><div style="display:flex;gap:12px;align-items:center">${av(r.t.id)}<div style="flex:1"><h2>${esc(r.t.n)}</h2><small style="color:var(--mut)">${esc(r.t.title)}</small></div>${r.t.locked?pill('Locked','bad'):k===0?pill('Top this month','ok'):pill('Employee','nv')}</div>
 <div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span><b>${sh(r.a)}</b> of ${sh(r.t.t)}</span><span>${r.t.t?Math.round(r.a/r.t.t*100)+'%':'no target'}</span></div><div class="prog"><s style="width:${r.t.t?Math.min(100,r.a/r.t.t*100):0}%;background:var(--acc)"></s></div></div>
 <div class="stats"><div><b>${r.ls.length}</b>leads</div><div><b>${r.meet}</b>meetings this month</div><div><b>${r.tk}</b>open tasks</div></div>
 <div class="money"><span>Open pipeline<b>${sh(r.pipe)}</b></span><span>Deals won<b>${r.won.length}</b></span><span>Win rate<b>${r.conv}%</b></span></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-taskfor="${r.t.id}">Assign a task to ${esc(fn(r.t))}</button><button class="btn sm" data-tgt="${r.t.id}">Set target</button><button class="btn sm ghost" data-resetpw="${r.t.id}">Reset password</button>${lockBtn(r.t)}</div></div>`).join('')}</div>`;
}


/* ---------- converted deals ---------- */
let cvis='';
const wonOn=l=>(S.acts.find(a=>a.lead===l.id&&a.text.startsWith('Deal won'))||{}).date||'';
const VST={Done:'ok',Pending:'warn','Not needed':'nv'};
function converted(){
 const ps=S.projects.filter(p=>(isOwner()||visP(p)||canPage('payments'))&&lead(p.lead))
  .filter(p=>(!cvis||(p.visit||'Pending')===cvis)&&has(XQ.converted,p.name,p.id,lead(p.lead).company,lead(p.lead).contact,lead(p.lead).city,um(lead(p.lead).owner).n,(p.devs||[]).map(u=>um(u).n).join(' '),p.remark))
  .sort((a,b)=>(wonOn(lead(b.lead))||b.start).localeCompare(wonOn(lead(a.lead))||a.start));
 const inv=pid=>S.invoices.filter(i=>i.project===pid),rec=pid=>inv(pid).reduce((a,i)=>a+i.paid,0);
 const all=S.projects.filter(p=>(isOwner()||visP(p)||canPage('payments'))&&lead(p.lead));
 const canInv=isOwner()||canPage('payments');
 return `<div class="hd"><div><h1>Converted</h1><p>Deals that are won — site visit, development team and money received</p></div>${canInv?'<div class="acts"><button class="btn pri" data-newinv="">+ New invoice</button></div>':''}</div>
 <section class="kpis"><div class="kpi hi"><span>Converted deals</span><b>${all.length}</b><small>${canInv?sh(all.reduce((a,p)=>a+pGross(p),0))+' contract value':'deals won'}</small></div><div class="kpi"><span>Site visit pending</span><b style="color:var(--warn)">${all.filter(p=>(p.visit||'Pending')==='Pending').length}</b><small>visit not done yet</small></div><div class="kpi"><span>Development not assigned</span><b style="color:var(--bad)">${all.filter(p=>!(p.devs||[]).length).length}</b><small>pick who builds it</small></div><div class="kpi"><span>Received</span><b>${canInv?sh(all.reduce((a,p)=>a+rec(p.id),0)):'—'}</b><small>token + payments so far</small></div></section>
 <div class="tools">${srch('converted','Search client, project, sales person, developer…')}<select id="cvis" aria-label="Site visit"><option value="">Site visit: all</option>${['Pending','Done','Not needed'].map(v=>`<option ${cvis===v?'selected':''}>${v}</option>`).join('')}</select></div>
 <div class="tbl scroll"><table class="stack"><thead><tr><th>Client</th><th>Project</th><th>Sales by</th><th>Site visit</th><th>Development by</th><th class="num">Received</th><th></th></tr></thead><tbody>
 ${ps.map(p=>{const l=lead(p.lead),r=rec(p.id),vs=p.visit||'Pending',dv=p.devs||[],edit=isOwner()||visP(p);return `<tr><td class="click" data-lead="${l.id}"><b>${esc(l.company)}</b><small>${esc(l.contact)} · ${esc(l.city)}${l.phone?' · '+esc(l.phone):''}</small></td><td><b>${esc(p.name)}</b><small>${esc(p.id)} · ${canInv?`contract <b style="display:inline">${inr(pGross(p))}</b> (${gstNote(p)}) · `:''}won ${fd(wonOn(l)||p.start)}</small>${p.remark?`<small class="rmk">${esc(p.remark)}</small>`:''}</td><td>${whoTag(l.owner)}</td><td>${pill(vs,VST[vs])}${p.visitOn&&vs==='Done'?`<small>${fd(p.visitOn)}</small>`:''}</td><td>${dv.length?dv.map(whoTag).join(', '):'<span class="od">Not assigned</span>'}<small>PM: ${esc(um(p.pm).n)}</small></td><td class="num">${canInv?`${inr(r)}<small>of ${sh(pGross(p))} · balance ${sh(Math.max(0,pGross(p)-r))}</small>`:'<span class="muted">Owner only</span>'}</td><td style="white-space:nowrap">${edit?`<button class="btn sm" data-conv="${p.id}">Update</button>`:''} ${canInv?`<button class="btn sm pri" data-newinv="${p.id}">+ Invoice</button>`:''}</td></tr>`}).join('')||`<tr><td colspan="7" class="empty">${XQ.converted||cvis?'No converted deals match.':'No converted deals yet. When a lead is marked Won (100%) it shows up here.'}</td></tr>`}
 </tbody></table></div>`;
}
function convForm(pid){
 const p=S.projects.find(x=>x.id===pid);if(!p)return;const l=lead(p.lead),was=p.devs||[];
 const f=[{k:'visit',l:'Site visit done?',v:p.visit||'Pending',o:['Pending','Done','Not needed']},{k:'visitOn',l:'Visit date',v:p.visitOn||TODAY,t:'date'},{k:'devs',l:'Development assigned to — pick one or more',v:was,m:AU(was).map(t=>[t.id,t.id===ME.id?t.n+' (me)':t.n]),w:1}];
 if(isOwner())f.push({k:'pm',l:'Project manager',v:p.pm,o:AU(p.pm).map(t=>[t.id,t.n])},{k:'contract',l:`Contract value (₹, total the client pays${pNoGst(p)?'':' incl. GST'})`,v:pGross(p),t:'number'});
 f.push({k:'remark',l:'Description / remarks',v:p.remark||'',t:'area',w:1});
 const g0=pGross(p);
 modal('Converted deal — '+l.company,f,'Save',v=>{
  p.visit=v.visit;p.visitOn=v.visit==='Done'?v.visitOn:'';p.devs=v.devs;p.remark=v.remark;if(v.pm)p.pm=v.pm;
  if(isOwner()&&v.contract!==undefined){const c=Math.round(Number(v.contract)||0);if(c<=0){if(p.contract){delete p.contract;if(canEdit(l))log(l.id,'money',`Contract value reset to the quotation: ${inr(pGross(p))}`)}}else if(c!==g0){p.contract=c;if(canEdit(l))log(l.id,'money',`Contract value changed from ${inr(g0)} to ${inr(c)} by ${ME.n}`)}}
  v.devs.filter(u=>!was.includes(u)&&u!==ME.id).forEach(u=>notify(u,'lead',l.id,`${ME.n} assigned you the development of ${p.name} for ${l.company}`));
  if(canEdit(l))log(l.id,'flag',`Converted deal updated — site visit ${v.visit.toLowerCase()}${v.devs.length?', development by '+v.devs.map(u=>um(u).n).join(', '):''}`);
  toast('Saved');
 });
}

/* ---------- invoices ---------- */
const IKIND=['Token money','Advance','Milestone payment','Final payment','Other'];
function invForm(pid){
 const ps=S.projects.filter(p=>lead(p.lead));if(!ps.length){toast('No converted deal yet. Mark a lead Won first.');return}
 const p0=ps.find(p=>p.id===pid)||ps[0];
 const billed=id=>S.invoices.filter(i=>i.project===id).reduce((a,i)=>a+i.amount,0);
 const first=!S.invoices.some(i=>i.project===p0.id);
 modal('New invoice',[{k:'project',l:'Converted deal',v:p0.id,o:ps.map(p=>[p.id,`${lead(p.lead).company} — ${p.name} (contract ${sh(pGross(p))} ${pGL(p)}, billed ${sh(billed(p.id))})`]),w:1},{k:'kind',l:'Invoice for',v:first?'Token money':'Milestone payment',o:IKIND},{k:'amount',l:'Amount (₹, total the client pays)',v:'',t:'number',r:1},{k:'gst',l:'GST',v:pNoGst(p0)?'no':'yes',o:[['yes','With GST — 18% included in the amount'],['no','Without GST — no tax on this invoice']]},{k:'label',l:'Description on invoice',v:'',w:1},{k:'date',l:'Invoice date',v:TODAY,t:'date',r:1},{k:'due',l:'Due date',v:dd(7),t:'date'},{k:'got',l:'Payment status',v:'Received',o:[['Received','Payment received — paid invoice'],['Pending','Payment pending — send for payment']]},{k:'mode',l:'Received via',v:'UPI',o:['UPI','Bank transfer','Cheque','Cash']},{k:'remark',l:'Remarks (UTR / cheque no. / note)',v:'',t:'area',w:1}],'Create invoice',v=>{
  const amt=Number(v.amount)||0;if(amt<=0){toast('Enter the amount');$('#m_amount').focus();return false}
  const p=S.projects.find(x=>x.id===v.project),l=lead(p.lead),got=v.got==='Received';
  const id='INV-'+(++S.seq.I);
  S.invoices.push({id,project:p.id,kind:v.kind,label:v.label||`${v.kind} — ${p.name}`,amount:amt,date:v.date,due:got?v.date:v.due,paid:got?amt:0,paidOn:got?v.date:'',mode:got?v.mode:'',remark:v.remark,nogst:v.gst==='no'});
  if(canEdit(l))log(l.id,'money',`Invoice ${id} — ${v.kind} ${inr(amt)}${got?' received via '+v.mode:' raised'}`);
  if(got)USERS.filter(u=>u.role==='owner'&&u.id!==ME.id).forEach(u=>notify(u.id,'lead',l.id,`${v.kind} of ${inr(amt)} received from ${l.company}`));
  toast(`Invoice ${id} created`);setTimeout(()=>viewInv(id),80);
 },{after:'<p class="note-s" style="margin:4px 0 0">Make one invoice each time money comes in: first the token money, then every next payment. The invoice opens ready to print or save as PDF.</p>'});
}
function idoc(i){
 const p=S.projects.find(x=>x.id===i.project),l=lead(p.lead),mode=i.nogst?'none':l.city==='Dubai'?'exp':UPC.includes(l.city)?'intra':'inter';
 const tax=mode==='exp'||mode==='none'?i.amount:Math.round(i.amount/1.18),g=i.amount-tax;
 const all=S.invoices.filter(x=>x.project===p.id).sort((a,b)=>(a.date+a.id).localeCompare(b.date+b.id));
 const upto=all.slice(0,all.findIndex(x=>x.id===i.id)+1),recd=upto.reduce((a,x)=>a+x.paid,0),shown=upto.slice(-3),hid=upto.length-shown.length;
 const by=um(l.owner);
 const taxRows=mode==='none'?`<tr><td>GST</td><td class="r">Not applicable</td></tr>`:mode==='intra'?`<tr><td>CGST @ 9%</td><td class="r">${inr(g/2)}</td></tr><tr><td>SGST @ 9%</td><td class="r">${inr(g-Math.round(g/2))}</td></tr>`:mode==='inter'?`<tr><td>IGST @ 18%</td><td class="r">${inr(g)}</td></tr>`:`<tr><td>GST — export of services under LUT</td><td class="r">${inr(0)}</td></tr>`;
 const paid=i.paid>=i.amount;
 return `<section class="pg inv"><div class="lh">${LOGO_SVG}<div class="co"><b>${CO.name}</b>${CO.addr}<br>${CO.email} · ${CO.phone} · ${CO.web}<br>CIN: ${CO.cin}<br><span style="white-space:nowrap">GSTIN: <span style="font-weight:700;color:#0f1f3d">${CO.gstin}</span></span></div></div>
 <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:12px;gap:12px;flex-wrap:wrap"><div><h1>${mode==='none'?'INVOICE':'TAX INVOICE'}</h1><div style="color:#6b7689">${esc(i.kind||'Payment')} · ${esc(p.name)}</div></div><div class="kv"><span>Invoice no.</span><b>${esc(i.id)}</b><span>Invoice date</span><b>${fd(i.date)} ${pd(i.date).getFullYear()}</b><span>${paid?'Paid on':'Due date'}</span><b>${fd(paid?i.paidOn:i.due)} ${pd(paid?i.paidOn:i.due).getFullYear()}</b><span>Project</span><b>${esc(p.id)}</b></div></div>
 <div class="meta"><div class="box"><span class="k">Bill to</span><b style="font-size:14px">${esc(l.company)}</b><br>${esc(l.contact)}${l.role?', '+esc(l.role):''}<br>${esc(l.city)}<br>${esc(l.email)} · ${esc(l.phone)}<br>GSTIN: <span class="blank" style="min-width:110px"></span></div><div class="box"><span class="k">Place of supply</span><b style="font-size:14px">${esc(l.city)}</b><br>${mode==='intra'?'Uttar Pradesh (intra-state)':mode==='inter'?'Inter-state supply':'Export of services'}<br><br><span class="k">Account manager</span>${esc(by.n)} · ${esc(by.email)}</div></div>
 <table style="margin-top:12px"><thead><tr><th style="width:36px">#</th><th>Description</th><th style="width:80px">SAC</th><th class="r" style="width:130px">Amount (₹)</th></tr></thead><tbody><tr><td>1</td><td><b>${esc(i.label||i.kind)}</b><br><span style="color:#6b7689">${esc(i.kind||'Payment')} towards ${esc(p.name)} · contract value ${inr(pGross(p))} ${pGL(p)}</span></td><td>998314</td><td class="r">${tax.toLocaleString('en-IN')}</td></tr></tbody></table>
 <table class="tot" style="width:min(340px,100%);margin:10px 0 0 auto"><tbody><tr><td>Taxable value</td><td class="r">${inr(tax)}</td></tr>${taxRows}<tr class="gt"><td>Invoice total</td><td class="r">${inr(i.amount)}</td></tr></tbody></table>
 <div class="wrd"><b>Amount in words:</b> Rupees ${words(i.amount)} only</div>
 <div class="stamp ${paid?'ok':''}">${paid?`PAID · ${fd(i.paidOn)} ${pd(i.paidOn).getFullYear()}${i.mode?' · '+esc(i.mode):''}`:i.paid?`PART PAID · ${inr(i.paid)} received · balance ${inr(i.amount-i.paid)} due by ${fd(i.due)}`:`PAYMENT DUE BY ${fd(i.due)} ${pd(i.due).getFullYear()}`}</div>
 ${i.remark?`<p style="margin-top:10px"><b>Remarks:</b> ${esc(i.remark)}</p>`:''}
 <h2>Payment summary — ${esc(p.name)}</h2>
 <table><thead><tr><th>Invoice</th><th>For</th><th>Date</th><th class="r">Amount (₹)</th><th class="r">Received (₹)</th></tr></thead><tbody>${hid?`<tr><td colspan="5" style="color:#6b7689">${hid} earlier invoice${hid>1?'s':''} — ${inr(upto.slice(0,hid).reduce((a,x)=>a+x.paid,0))} received</td></tr>`:''}${shown.map(x=>`<tr><td>${esc(x.id)}</td><td>${esc(x.kind||x.label)}</td><td>${fd(x.date)}</td><td class="r">${x.amount.toLocaleString('en-IN')}</td><td class="r">${x.paid.toLocaleString('en-IN')}</td></tr>`).join('')}<tr><td colspan="4"><b>Total received so far</b> (contract value ${inr(pGross(p))} ${pGL(p)})</td><td class="r"><b>${recd.toLocaleString('en-IN')}</b></td></tr><tr><td colspan="4">Balance on contract</td><td class="r">${Math.max(0,pGross(p)-recd).toLocaleString('en-IN')}</td></tr></tbody></table>
 <div style="display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:24px;align-items:end;margin-top:6px"><div><h2>Bank details</h2>
 <div class="kv" style="row-gap:4px"><span>Account name</span><b>${CO.name}</b><span>Bank</span><span class="blank"></span><span>Account no.</span><span class="blank"></span><span>IFSC</span><span class="blank"></span></div></div>
 <div style="text-align:right;border-top:1px solid #cbd3df;padding-top:8px">For <b>${CO.name}</b><br><br>Authorised Signatory<br><small style="color:#6b7689">Computer-generated invoice</small></div></div>
 <div class="pf"><span>${CO.name} · GSTIN ${CO.gstin} · CIN ${CO.cin}</span><span>Invoice ${esc(i.id)}</span></div></section>`;
}
function delInv(id){if(!isOwner())return;const i=S.invoices.find(x=>x.id===id);if(!i)return;const p=S.projects.find(x=>x.id===i.project),l=p&&lead(p.lead);
 modal('Delete invoice '+i.id+'?',[],'Delete invoice',()=>{
  S.invoices=S.invoices.filter(x=>x.id!==id);if(l)log(l.id,'money',`Invoice ${id} (${i.kind||'payment'} ${inr(i.amount)}) deleted by ${ME.n}`);
  if(openQ===id)closeQuote();toast('Invoice '+id+' deleted');
 },{html:`<p style="margin:0">${l?`<b>${esc(l.company)}</b> · `:''}${esc(i.kind||'Payment')} · ${inr(i.amount)}${i.paid?` · <b>${inr(i.paid)} received</b> — this payment will also be removed from billed and received totals`:''}.<br>This cannot be undone.</p>`});
}
function viewInv(id){
 const i=S.invoices.find(x=>x.id===id);if(!i)return;const p=S.projects.find(x=>x.id===i.project);if(!p||!lead(p.lead))return;openQ=id;
 $('#qtitle').textContent=`${i.id} · ${lead(p.lead).company}`;
 $('#qacts').innerHTML=`${i.paid<i.amount&&(isOwner()||canPage('payments'))?`<button class="btn ok" data-pay="${i.id}">Record payment</button>`:''}${isOwner()?`<button class="btn" data-idel="${i.id}" style="color:var(--bad)">Delete</button>`:''}<button class="btn pri" data-act="qprint">Print / Save PDF</button>`;
 $('#qpages').innerHTML=idoc(i);$('#qview').hidden=false;$('#qpages').scrollTop=0;
}


/* ---------- private notes: only the person who writes them can see them ---------- */
let nq='';
const myNotes=()=>(S.pnotes||[]).filter(n=>n.uid===ME.id);
const NCOL=['#ffffff','#fff7ed','#eff6ff','#f0fdf4','#fdf2f8','#fefce8'];
function notes(){
 const q=nq.trim().toLowerCase(),list=myNotes().filter(n=>!q||(n.title+' '+n.text).toLowerCase().includes(q)).sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||b.updated-a.updated);
 return `<div class="hd"><div><h1>My notes</h1><p>🔒 Private — only you can see these notes. Founders and admins cannot open them.</p></div><div class="acts"><button class="btn pri" data-act="newNote">+ New note</button></div></div>
 <div class="tools"><input class="xq" id="xq_notes" data-nq="1" type="search" placeholder="Search my notes…" value="${esc(nq)}" aria-label="Search notes"></div>
 <div class="notes">${list.map(n=>`<article class="note-c" style="background:${esc(n.color||'#fff')}"><div class="nh"><b>${n.pin?'📌 ':''}${esc(n.title||'Untitled')}</b><span>${new Date(n.updated).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</span></div><p>${esc(n.text)}</p><div class="na"><button class="btn sm ghost" data-npin="${n.id}">${n.pin?'Unpin':'Pin'}</button><button class="btn sm ghost" data-nedit="${n.id}">Edit</button><button class="btn sm ghost danger" data-ndel="${n.id}">Delete</button></div></article>`).join('')||`<div class="empty" style="grid-column:1/-1;padding:40px 10px">${q?'No notes match your search.':'No notes yet. Write down call points, ideas, to-dos — they stay private to you.'}</div>`}</div>`;
}
function noteForm(n0){
 modal(n0?'Edit note':'New private note',[{k:'title',l:'Title',v:n0?n0.title:'',w:1},{k:'text',l:'Note',v:n0?n0.text:'',t:'area',r:1,w:1},{k:'color',l:'Colour',v:n0?n0.color:'#ffffff',o:[['#ffffff','White'],['#fff7ed','Orange'],['#eff6ff','Blue'],['#f0fdf4','Green'],['#fdf2f8','Pink'],['#fefce8','Yellow']]}],n0?'Save note':'Add note',v=>{
  S.pnotes=S.pnotes||[];const now=Date.now();
  if(n0)Object.assign(n0,{title:v.title,text:v.text,color:v.color,updated:now});
  else S.pnotes.push({id:'PN-'+ME.id+'-'+now.toString(36)+Math.random().toString(36).slice(2,6),uid:ME.id,title:v.title,text:v.text,color:v.color,pin:false,created:now,updated:now});
  toast(n0?'Note saved':'Note added');
 },{after:'<p class="note-s" style="margin:4px 0 0">🔒 Only you can see this note.</p>'});
}


/* ---------- follow-ups ---------- */
let fuwho='me';
/* a scheduled meeting is also the lead's next follow-up */
const MTAG='📅 Meeting: ';
const FU_BEFORE=2; /* follow-up call this many hours before a meeting */
const fuBefore=t=>{const [a,b]=(t||'12:00').split(':').map(Number),m=Math.max(0,a*60+b-FU_BEFORE*60);return pad(Math.floor(m/60))+':'+pad(m%60)};
const isMeetFu=(l,m)=>l&&l.nextNote&&l.nextNote.startsWith(MTAG)&&l.next===m.date&&(l.nextTime||'')===fuBefore(m.time);
/* scheduling a meeting replaces the lead's follow-up with one on the meeting day, 2 hours before the meeting */
function meetToFu(m){
 const l=lead(m.lead);if(!l||!canEdit(l)||!OPEN.includes(l.stage)||m.status!=='Scheduled')return;
 const nx=S.meets.filter(x=>x.lead===l.id&&x.status==='Scheduled'&&x.date>=TODAY).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))[0]||m;
 l.next=nx.date;l.nextTime=fuBefore(nx.time);l.nextNote=`${MTAG}${t12(nx.time)} — ${nx.title}${nx.mode?' ('+nx.mode+')':''}. Call to confirm.`;
}
function meetFuClear(m){const l=lead(m.lead);if(l&&canEdit(l)&&isMeetFu(l,m)){const nx=S.meets.filter(x=>x.lead===l.id&&x.id!==m.id&&x.status==='Scheduled'&&x.date>=TODAY).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))[0];if(nx)meetToFu(nx);else{l.next='';l.nextTime='';l.nextNote=''}}}
/* meetings I attend on leads that are not mine also show up in my follow-ups */
const fuMeets=()=>{const who=isOwner()?(fuwho==='me'?ME.id:fuwho):ME.id;return S.meets.filter(m=>{const l=lead(m.lead);if(m.status!=='Scheduled'||!l||!OPEN.includes(l.stage))return false;if(isMeetFu(l,m)&&(who==='all'||l.owner===who))return false;return who==='all'||inMeet(m,who)||l.owner===who})};
function fuMeetRow(m){const l=lead(m.lead),d=diff(m.date);return `<div class="furow"><div class="t click" data-lead="${l.id}"><b>${esc(l.company)} <span class="pill nv" style="font-size:11px">📅 Meeting</span></b><small>${esc(l.contact)}${l.phone?' · '+esc(l.phone):''} · lead owner ${esc(um(l.owner).n)}</small><small class="fun">${esc(m.title)} · ${esc(m.mode)} · with ${esc(mTeam(m).map(u=>um(u).n).join(', '))}</small></div><div class="fud ${d<0?'od':''}"><b>${fd(m.date)} <span class="fut">${t12(m.time)}</span></b><small>${rel(m.date)}</small></div><div class="fua">${l.phone?`<a class="btn sm ghost" href="tel:${esc(l.phone.replace(/\s/g,''))}">Call</a>`:''}${canMeet(m)?`<button class="btn sm ghost" data-mres="${m.id}">Reschedule</button><button class="btn sm pri" data-done="${m.id}">Mark done</button>`:''}</div></div>`}
const fuList=()=>S.leads.filter(l=>OPEN.includes(l.stage)&&(isOwner()?(fuwho==='all'||(fuwho==='me'?l.owner===ME.id:l.owner===fuwho)):l.owner===ME.id));
const FUG=[['over','Overdue','bad'],['today','Today','acc'],['tom','Tomorrow',''],['week','This week',''],['later','Later',''],['none','No follow-up date','mut']];
const fuGroup=l=>{if(!l.next)return'none';const d=diff(l.next);return d<0?'over':d===0?'today':d===1?'tom':d<=7?'week':'later'};
function fuRow(l){const d=l.next?diff(l.next):null;return `<div class="furow"><div class="t click" data-lead="${l.id}"><b>${esc(l.company)}</b><small>${esc(l.contact)}${l.phone?' · '+esc(l.phone):''} · ${esc(SL(l.stage))}${isOwner()?' · '+esc(um(l.owner).n):''}</small>${l.nextNote?`<small class="fun">📝 ${esc(l.nextNote)}</small>`:''}</div><div class="fud ${d!==null&&d<0?'od':''}">${l.next?`<b>${fd(l.next)}${l.nextTime?` <span class="fut">${t12(l.nextTime)}</span>`:''}</b><small>${rel(l.next)}</small>`:'<small>not set</small>'}</div><div class="fua">${l.phone?`<a class="btn sm ghost" href="tel:${esc(l.phone.replace(/\s/g,''))}">Call</a>`:''}<button class="btn sm ghost" data-fudate="${l.id}">Change date</button><button class="btn sm pri" data-nstep="${l.id}">Done · next step</button></div></div>`}
function followups(){
 const all=fuList(),g=Object.fromEntries(FUG.map(([k])=>[k,[]]));
 all.forEach(l=>g[fuGroup(l)].push({k:fuKey(l),v:l.value,h:fuRow(l)}));
 fuMeets().forEach(m=>g[fuGroup({next:m.date})].push({k:m.date+' '+m.time,v:0,h:fuMeetRow(m)}));
 Object.values(g).forEach(a=>a.sort((x,y)=>x.k.localeCompare(y.k)||y.v-x.v));
 const due=g.over.length+g.today.length;
 return `<div class="hd"><div><h1>Follow-ups</h1><p>${due?`<b style="color:var(--bad)">${due} due now</b> · `:''}${all.filter(l=>l.next).length+fuMeets().length} scheduled · meetings you schedule show up here automatically · after every call choose the next step: move the lead ahead (even skip a stage) or set the next follow-up</p></div>${isOwner()?`<div class="acts"><select id="fuwho" aria-label="Whose follow-ups"><option value="me" ${fuwho==='me'?'selected':''}>My follow-ups</option><option value="all" ${fuwho==='all'?'selected':''}>Everyone</option>${USERS.filter(u=>u.id!==ME.id).map(u=>`<option value="${u.id}" ${fuwho===u.id?'selected':''}>${esc(u.n)}</option>`).join('')}</select></div>`:''}</div>
 <section class="kpis"><div class="kpi hi"><span>Overdue</span><b style="color:var(--bad)">${g.over.length}</b><small>missed dates</small></div><div class="kpi"><span>Today</span><b>${g.today.length}</b><small>call today</small></div><div class="kpi"><span>Next 7 days</span><b>${g.tom.length+g.week.length}</b><small>coming up</small></div><div class="kpi"><span>No date set</span><b>${g.none.length}</b><small>open leads without a follow-up</small></div></section>
 ${FUG.map(([k,t,c])=>g[k].length?`<div class="card fug"><h2><span class="${c}">${t}</span> <small>${g[k].length}</small></h2><div class="list">${g[k].map(x=>x.h).join('')}</div></div>`:'').join('')||'<div class="card"><p class="empty">No open leads to follow up. Add a lead to get started.</p></div>'}`;
}
/* after every step: decide where the lead goes next — any stage, or stay and set a follow-up */
function wireStage(){const st=$('#m_stage');if(!st)return;const box=k=>{const el=$('#m_'+k);return el?(el.closest('label')||el.parentElement):null};
 const f=()=>{const closed=st.value==='Lost'||st.value==='Won';['next','nextTime','nextNote'].forEach(k=>{const b=box(k);if(b)b.hidden=closed});const lo=box('lost');if(lo)lo.hidden=st.value!=='Lost'};st.addEventListener('change',f);f()}
function nextStep(id,pre){
 const l=lead(id);if(!l||!canEdit(l))return;
 const cur=l.stage,opts=STAGES.map(st=>[st,(st===cur?'Stay at ':'')+SL(st)+(STAGES.indexOf(st)>STAGES.indexOf(cur)+1&&st!=='Lost'&&st!=='Won'?' (skip ahead)':'')]);
 modal('Next step — '+l.company,[{k:'what',l:'What happened? (call / meeting notes)',v:'',t:'area',w:1},{k:'stage',l:`Move lead to (now: ${SL(cur)})`,v:pre||cur,o:opts,w:1},{k:'next',l:'Next follow-up date',v:l.next&&diff(l.next)>0?l.next:dd(2),t:'date'},{k:'nextTime',l:'Time',v:l.nextTime||'12:30',t:'time'},{k:'nextNote',l:'Follow-up about',v:'',w:1},{k:'lost',l:'Reason, if lost',v:l.lost&&l.lost!=='Marked lost'?l.lost:'',w:1}],'Save next step',v=>{
  if(v.what)log(l.id,'note',v.what);
  if(v.stage!==cur){if(v.stage==='Lost')l.lost=v.lost||'Marked lost';setStage(l.id,v.stage)}
  if(OPEN.includes(l.stage)){l.next=v.next;l.nextTime=v.nextTime||'';l.nextNote=v.nextNote;if(v.next)log(l.id,'flag',`Follow-up set for ${fd(v.next)}${v.nextTime?', '+t12(v.nextTime):''}${v.nextNote?' — '+v.nextNote:''}`)}else{l.next='';l.nextNote=''}
  toast(v.stage!==cur?`${l.company} → ${SL(l.stage)}`:`Follow-up set for ${fd(v.next)}${v.nextTime?', '+t12(v.nextTime):''}`);
  if(openLead)setTimeout(()=>drawer(openLead),60);
 },{after:'<p class="note-s" style="margin:4px 0 0">Pick any stage — e.g. from 20% straight to 60% if the proposal goes out without a meeting. Leave the stage as it is to just schedule the next follow-up. Lost or Won leads need no follow-up.</p>'});
 wireStage();
}


/* ---------- office expenses: everyone adds, everyone sees ---------- */
const OCAT=['Tea & snacks','Travel & fuel','Stationery & printing','Courier','Internet & phone','Electricity & rent','Repairs & maintenance','Cleaning & supplies','Software & subscriptions','Other'];
let omonth=TODAY.slice(0,7),owho='',ocat='',oq='';
const oList=()=>(S.oexp||[]);
const canOx=x=>isOwner()||x.by===ME.id;
function office(){
 const mon=oList().filter(x=>x.date.startsWith(omonth));
 const rows=mon.filter(x=>(!owho||x.by===owho)&&(!ocat||x.cat===ocat)&&(!oq||[x.desc,x.cat,um(x.by).n,x.mode].join(' ').toLowerCase().includes(oq.toLowerCase()))).sort((a,b)=>b.date.localeCompare(a.date)||b.at-a.at);
 const tot=mon.reduce((a,x)=>a+x.amount,0),mine=mon.filter(x=>x.by===ME.id).reduce((a,x)=>a+x.amount,0),prev=oList().filter(x=>x.date.startsWith(mshift(omonth,-1))).reduce((a,x)=>a+x.amount,0);
 const byP=USERS.map(u=>[u,mon.filter(x=>x.by===u.id).reduce((a,x)=>a+x.amount,0),mon.filter(x=>x.by===u.id).length]).filter(r=>r[1]).sort((a,b)=>b[1]-a[1]);
 const byC=OCAT.map(c=>[c,mon.filter(x=>x.cat===c).reduce((a,x)=>a+x.amount,0)]).filter(r=>r[1]).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,...byC.map(r=>r[1]));
 return `<div class="hd"><div><h1>Office expenses</h1><p>Everyone can add what they spend for the office, and everyone can see all entries · ${mname(omonth)}</p></div><div class="acts" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button class="btn sm" data-omon="-1" aria-label="Previous month">‹</button><b style="min-width:90px;text-align:center">${mname(omonth)}</b><button class="btn sm" data-omon="1" aria-label="Next month">›</button><button class="btn pri" data-act="newOx">+ Add expense</button></div></div>
 <section class="kpis"><div class="kpi hi"><span>Spent this month</span><b>${inr(tot)}</b><small>${mon.length} ${mon.length===1?'entry':'entries'}</small></div><div class="kpi"><span>Last month</span><b>${inr(prev)}</b><small>${prev?(tot>=prev?'+':'')+Math.round((tot-prev)/prev*100)+'% this month':'—'}</small></div><div class="kpi"><span>Paid by you</span><b>${inr(mine)}</b><small>this month</small></div><div class="kpi"><span>Biggest head</span><b style="font-size:18px">${byC[0]?esc(byC[0][0]):'—'}</b><small>${byC[0]?inr(byC[0][1]):''}</small></div></section>
 <div class="grid"><div class="card c5"><h2>Who spent how much</h2><div class="list">${byP.map(([u,a,n])=>`<div class="row"><div style="display:flex;gap:10px;align-items:center;flex:1;min-width:0">${av(u.id)}<div class="t"><b>${esc(u.n)}${u.id===ME.id?' <small style="display:inline">(you)</small>':''}</b><small>${n} ${n===1?'entry':'entries'}</small></div></div><b>${inr(a)}</b></div>`).join('')||'<p class="empty">Nothing spent this month.</p>'}</div></div>
 <div class="card c7"><h2>By category</h2>${byC.map(([c,a])=>`<div class="ocb"><span>${esc(c)}</span><u><s style="width:${a/mx*100}%"></s></u><b>${inr(a)}</b></div>`).join('')||'<p class="empty">No expenses yet.</p>'}</div></div>
 <div class="tools"><input class="xq" id="xq_office" data-oq="1" type="search" placeholder="Search description, person, category…" value="${esc(oq)}" aria-label="Search expenses"><select id="owho" aria-label="Paid by"><option value="">Everyone</option>${USERS.map(u=>`<option value="${u.id}" ${owho===u.id?'selected':''}>${esc(u.n)}</option>`).join('')}</select><select id="ocat" aria-label="Category"><option value="">All categories</option>${OCAT.map(c=>`<option ${ocat===c?'selected':''}>${esc(c)}</option>`).join('')}</select></div>
 <div class="tbl scroll"><table class="stack"><thead><tr><th>Date</th><th>Paid by</th><th>Category</th><th>Description</th><th>Mode</th><th class="num">Amount</th><th></th></tr></thead><tbody>
 ${rows.map(x=>`<tr><td><b>${fd(x.date)}</b></td><td>${whoTag(x.by)}</td><td>${esc(x.cat)}</td><td>${esc(x.desc)||'—'}</td><td>${esc(x.mode)}</td><td class="num"><b>${inr(x.amount)}</b></td><td style="white-space:nowrap">${canOx(x)?`<button class="btn sm ghost" data-oxedit="${x.id}">Edit</button><button class="btn sm ghost danger" data-oxdel="${x.id}">Delete</button>`:''}</td></tr>`).join('')||`<tr><td colspan="7" class="empty">${owho||ocat||oq?'No expenses match these filters.':'No office expenses this month. Use + Add expense.'}</td></tr>`}
 ${rows.length?`<tr class="tot-row"><td colspan="5"><b>Total${owho||ocat||oq?' (filtered)':''}</b></td><td class="num"><b>${inr(rows.reduce((a,x)=>a+x.amount,0))}</b></td><td></td></tr>`:''}
 </tbody></table></div>`;
}
function oxForm(x0){
 modal(x0?'Edit office expense':'Add office expense',[{k:'date',l:'Date',v:x0?x0.date:TODAY,t:'date',r:1},{k:'amount',l:'Amount (₹)',v:x0?x0.amount:'',t:'number',r:1},{k:'cat',l:'Category',v:x0?x0.cat:'Tea & snacks',o:OCAT},{k:'mode',l:'Paid via',v:x0?x0.mode:'UPI',o:['UPI','Cash','Card','Bank transfer']},{k:'desc',l:'Description / remarks',v:x0?x0.desc:'',t:'area',w:1}],x0?'Save':'Add expense',v=>{
  const amt=Math.round(Number(v.amount)||0);if(amt<=0){toast('Enter the amount');$('#m_amount').focus();return false}
  if(x0)Object.assign(x0,{date:v.date,amount:amt,cat:v.cat,mode:v.mode,desc:v.desc});
  else{S.oexp=S.oexp||[];S.oexp.push({id:'OX-'+ME.id+'-'+Date.now().toString(36),date:v.date,by:ME.id,cat:v.cat,amount:amt,mode:v.mode,desc:v.desc,at:Date.now()})}
  if(v.date.slice(0,7)!==omonth)omonth=v.date.slice(0,7);
  toast(x0?'Expense updated':`${inr(amt)} added to office expenses`);
 });
}


/* ---------- Excel export (.xlsx built in the browser, no library) ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zipStore(files){
 const enc=new TextEncoder(),parts=[],cen=[];let off=0;
 const u16=v=>[v&255,(v>>8)&255],u32=v=>[v&255,(v>>8)&255,(v>>16)&255,(v>>>24)&255];
 files.forEach(([name,txt])=>{const nm=enc.encode(name),d=enc.encode(txt),c=crc32(d);
  const h=new Uint8Array([...u32(0x04034b50),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(d.length),...u32(d.length),...u16(nm.length),...u16(0)]);
  parts.push(h,nm,d);
  cen.push(new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(d.length),...u32(d.length),...u16(nm.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]),nm);
  off+=h.length+nm.length+d.length});
 const cs=cen.reduce((a,x)=>a+x.length,0);
 const end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(cs),...u32(off),...u16(0)]);
 const all=[...parts,...cen,end],out=new Uint8Array(all.reduce((a,x)=>a+x.length,0));let p=0;all.forEach(x=>{out.set(x,p);p+=x.length});return out;
}
/* sheets: [{name, cols:[{h,w,num}], rows:[[...]]}] */
function xlsx(sheets){
 const x=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'');
 const col=n=>{let s='';n++;while(n){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s};
 const sheetXml=sh=>{const last=col(sh.cols.length-1)+(sh.rows.length+1);
  const cell=(v,c,r,st)=>{const ref=col(c)+r;if(typeof v==='number'&&isFinite(v))return `<c r="${ref}" s="${st||2}"><v>${v}</v></c>`;return `<c r="${ref}" t="inlineStr"${st?` s="${st}"`:''}><is><t xml:space="preserve">${x(v)}</t></is></c>`};
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${sh.cols.map((c,i)=>`<col min="${i+1}" max="${i+1}" width="${c.w||16}" customWidth="1"/>`).join('')}</cols><sheetData><row r="1">${sh.cols.map((c,i)=>cell(c.h,i,1,1)).join('')}</row>${sh.rows.map((r,ri)=>`<row r="${ri+2}">${r.map((v,ci)=>v===''||v==null?'':cell(v,ci,ri+2,sh.cols[ci].num?2:0)).join('')}</row>`).join('')}</sheetData><autoFilter ref="A1:${last}"/></worksheet>`};
 const files=[
  ['[Content_Types].xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
  ['_rels/.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
  ['xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((sh,i)=>`<sheet name="${x(sh.name).slice(0,31)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
  ['xl/styles.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##,##0"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0F1F3D"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf fontId="0" fillId="0" borderId="0"/><xf fontId="1" fillId="2" borderId="0" applyFont="1" applyFill="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
  ...sheets.map((sh,i)=>[`xl/worksheets/sheet${i+1}.xml`,sheetXml(sh)])];
 return zipStore(files);
}
async function saveFile(fname,bytes,mime){
 const dl=window.claude&&window.claude.use?await window.claude.use('downloads').catch(()=>null):null;
 if(dl){try{await dl.save({filename:fname,data:bytes});return true}catch(e){toast(e&&e.code==='declined'?'Download cancelled':'Could not save the file here');return false}}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:mime}));a.download=fname;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);return true;
}
async function exportLeads(){
 const ls=S.leads.slice().sort((a,b)=>(b.created||'').localeCompare(a.created||'')||b.id.localeCompare(a.id));
 const lastAct=id=>{const a=S.acts.filter(x=>x.lead===id).sort((p,q)=>q.date.localeCompare(p.date))[0];return a?`${a.date}: ${a.text}`:''};
 const q=id=>S.quotes.filter(x=>x.lead===id).map(x=>`${x.id} (${x.status}, ${x.amount})`).join('; ');
 const leads={name:'Leads',cols:[{h:'Lead ID',w:10},{h:'Company',w:30},{h:'Contact',w:22},{h:'Designation',w:16},{h:'Phone',w:17},{h:'Email',w:28},{h:'City',w:14},{h:'Source',w:14},{h:'Service',w:22},{h:'Value (₹)',w:13,num:1},{h:'Stage',w:20},{h:'Lead owner',w:20},{h:'Created on',w:12},{h:'Next follow-up',w:14},{h:'Follow-up time',w:12},{h:'Follow-up about',w:30},{h:'Lost reason',w:24},{h:'Remarks',w:36},{h:'Quotations',w:30},{h:'Last activity',w:50}],
  rows:ls.map(l=>[l.id,l.company,l.contact,l.role,l.phone,l.email,l.city,l.source,l.service,hv(l)?'':Number(l.value)||0,SL(l.stage),um(l.owner).n,l.created,l.next,l.nextTime?t12(l.nextTime):'',l.nextNote||'',l.stage==='Lost'?l.lost:'',l.remark||'',q(l.id),lastAct(l.id)])};
 const meets={name:'Meetings',cols:[{h:'Meeting ID',w:11},{h:'Lead',w:30},{h:'Agenda',w:28},{h:'Date',w:12},{h:'Time',w:10},{h:'Where',w:18},{h:'Meeting by',w:28},{h:'Scheduled by',w:20},{h:'Status',w:11},{h:'Outcome',w:36},{h:'Remarks',w:30}],
  rows:S.meets.slice().sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time)).map(m=>[m.id,(lead(m.lead)||{}).company||m.lead,m.title,m.date,t12(m.time),m.mode,mTeam(m).map(u=>um(u).n).join(', '),m.by?um(m.by).n:'',m.status,m.outcome||'',m.remark||''])};
 const acts={name:'Activity',cols:[{h:'Date',w:12},{h:'Lead',w:30},{h:'Type',w:10},{h:'By',w:20},{h:'Details',w:80}],
  rows:S.acts.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(a=>[a.date,(lead(a.lead)||{}).company||a.lead,a.type,um(a.by).n,a.text])};
 const bytes=xlsx([leads,meets,acts]);
 const ok=await saveFile(`CrudStudio-leads-backup-${TODAY}.xlsx`,bytes,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
 if(ok)toast(`${ls.length} leads exported to Excel`);
}

function delLead(id){if(!isOwner())return;const l=lead(id);if(!l)return;const p=prjOf(l.id),inv=p?S.invoices.filter(i=>i.project===p.id):[];
  if(inv.length){modal('This lead cannot be deleted',[],'OK',()=>{},{html:`<p style="margin:0"><b>${esc(l.company)}</b> is a converted deal with ${inv.length} invoice${inv.length>1?'s':''} (${inr(inv.reduce((a,i)=>a+i.paid,0))} received). Deleting it would remove money records, so it is kept. Mark it Lost instead if the deal is off.</p>`});return}
  const n={m:S.meets.filter(x=>x.lead===l.id).length,q:S.quotes.filter(x=>x.lead===l.id).length,t:S.tasks.filter(x=>x.lead===l.id).length,a:S.acts.filter(x=>x.lead===l.id).length};
  modal('Delete this lead?',[{k:'ok',l:`Type the company name to confirm: ${l.company}`,v:'',w:1}],'Delete lead',v=>{
   if(v.ok.trim().toLowerCase()!==l.company.trim().toLowerCase()){toast('Type the company name exactly to confirm');$('#m_ok').focus();return false}
   const pid=p?p.id:null;
   S.leads=S.leads.filter(x=>x.id!==l.id);S.meets=S.meets.filter(x=>x.lead!==l.id);S.quotes=S.quotes.filter(x=>x.lead!==l.id);S.tasks=S.tasks.filter(x=>x.lead!==l.id);S.acts=S.acts.filter(x=>x.lead!==l.id);
   if(pid){S.projects=S.projects.filter(x=>x.id!==pid);S.expenses=S.expenses.filter(x=>x.project!==pid)}
   if(l.owner!==ME.id)notify(l.owner,'lead',l.id,`${ME.n} deleted the lead ${l.company}`);
   closeDrawer();toast(`${l.company} deleted`);
  },{html:`<p style="margin:0"><b>${esc(l.company)}</b> (${esc(l.contact)}${l.phone?', '+esc(l.phone):''}) · lead owner ${esc(um(l.owner).n)}</p><p class="od" style="margin:8px 0 0">This also deletes its ${n.m} meeting${n.m===1?'':'s'}, ${n.q} quotation${n.q===1?'':'s'}, ${n.t} task${n.t===1?'':'s'} and ${n.a} activity note${n.a===1?'':'s'}${p?' and its project':''}. This cannot be undone — take an Excel backup first if you may need it.</p>`});}
/* ---------- administration ---------- */
function admin(){
 const lab=Object.fromEntries(VIEWS.map(v=>[v[0],v[1]]));
 return `<div class="hd"><div><h1>Administration</h1><p>Set each person's monthly target and choose which pages they can open. Owners always have full access. Each person gets a WhatsApp message on their number when one of their follow-ups is due.</p></div></div>
 <div class="card"><h2>Targets &amp; page access</h2><div class="tbl scroll" style="border:0"><table class="adm"><thead><tr><th>Person</th><th class="num">Monthly target (₹)</th><th>WhatsApp no. <small style="display:block;font-weight:400">follow-up reminders</small></th>${PAGE_KEYS.map(k=>`<th class="pc">${esc(lab[k])}</th>`).join('')}</tr></thead><tbody>
 ${USERS.map(u=>{const own=u.role==='owner',pg=pagesOf(u);return `<tr data-urow="${u.id}"><td><div style="display:flex;gap:10px;align-items:center">${av(u.id)}<div><b>${esc(u.n)}</b><small style="display:block;color:var(--mut)">${own?esc(u.title)+' · Owner':'Employee'}</small>${u.locked?pill('Locked','bad'):''}<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button class="btn sm pri" data-usave="${u.id}">Save</button>${lockBtn(u)}</div></div></div></td><td class="num"><input type="number" min="0" step="5000" class="tgt" value="${u.t||0}" aria-label="Target for ${esc(u.n)}"></td><td><input type="tel" class="tgt wa" style="width:128px;text-align:left" placeholder="91 98765 43210" value="${esc(u.wa||'')}" aria-label="WhatsApp number for ${esc(u.n)}"></td>${PAGE_KEYS.map(k=>`<td class="pc">${own?'<span class="ck on">✓</span>':`<label class="ck"><input type="checkbox" data-pg="${k}" ${pg.includes(k)?'checked':''} aria-label="${esc(lab[k])} for ${esc(u.n)}"></label>`}</td>`).join('')}</tr>`}).join('')}
 </tbody></table></div><p class="note-s">Lock access when someone leaves the company: they cannot sign in any more and are signed out at once. Their leads, meetings and history stay in the CRM. Unlock gives access back with the same password.<br>Dashboard is always on. Team &amp; targets and Administration are for owners only. Invoices &amp; payments lets a person raise invoices and record payments; Project P&amp;L shows company spend. A person who loses a page stops seeing it the next time their screen refreshes.</p></div>`;
}

/* ---------- drawer ---------- */
let openLead=null;
function drawer(id){
 const l=lead(id);if(!l){closeDrawer();return}
 const ro=!canEdit(l);
 openLead=id;
 const si=STAGES.indexOf(l.stage),ms=S.meets.filter(m=>m.lead===id).sort((a,b)=>b.date.localeCompare(a.date)),qs=S.quotes.filter(q=>q.lead===id),p=prjOf(id),acts=S.acts.filter(a=>a.lead===id),tk=S.tasks.filter(t=>t.lead===id);
 $('#drawer').innerHTML=`<div class="dh"><div><h2>${esc(l.company)}</h2><p>${esc(l.id)} · ${esc(l.service)}${hv(l)?'':` · ${inr(l.value)}${l.nogst?' · without GST':' + GST'}`}</p></div><button class="x" data-act="close" aria-label="Close">×</button></div>
 <div class="db">
 ${ro?`<p class="rob">View only — this lead belongs to <b>${esc(um(l.owner).n)}</b>. Only they or a founder can update it.</p>`:''}
 <div class="steps">${STAGES.map((s,k)=>`<button ${ro?'disabled':''} data-setstage="${s}" class="${s===l.stage?(s==='Lost'?'lost':'cur'):l.stage!=='Lost'&&k<si&&s!=='Lost'?'done':''}">${s==='Lost'?'Lost':PCT[s]+'%'}<br><small style="font-weight:500;opacity:.85">${SNAME[s]}</small></button>`).join('')}</div>
 <div class="facts"><div><span>Contact</span><b>${esc(l.contact)}</b><br><small>${esc(l.role)}</small></div><div><span>Phone</span><b>${esc(l.phone)}</b></div><div><span>Email</span><b>${esc(l.email)}</b></div><div><span>City</span><b>${esc(l.city)}</b></div><div><span>Source</span><b>${esc(l.source)}</b></div><div><span>Created</span><b>${fd(l.created)}</b></div>
 <div><span>Lead owner</span>${isOwner()?`<select id="downer">${AU(l.owner).map(t=>`<option value="${t.id}" ${t.id===l.owner?'selected':''}>${t.n}</option>`).join('')}</select>`:`<b>${esc(um(l.owner).n)}</b>`}</div>
 <div ${OPEN.includes(l.stage)?'':'hidden'}><span>Next follow-up${l.nextNote?` <i style="font-style:normal;color:var(--mut)">· ${esc(l.nextNote)}</i>`:''}</span>${ro?`<b>${l.next?fuWhen(l):'—'}</b>`:`<span style="display:flex;gap:6px"><input id="dnext" type="date" value="${esc(l.next)}"><input id="dnexttime" type="time" value="${esc(l.nextTime||'')}" aria-label="Follow-up time"></span>`}</div>
 <div class="wide"><span>Description / remarks</span><b style="white-space:pre-wrap;font-weight:500">${l.remark?esc(l.remark):'—'}</b></div></div>
 ${ro?'':`<div class="dacts">${OPEN.includes(l.stage)?`<button class="btn sm pri" data-nstep="${l.id}">Next step</button>`:''}<button class="btn sm" data-act="meetFor">${ic('meet',15)} Schedule meeting</button><button class="btn sm" data-act="quoteFor">${ic('quotes',15)} Create quote</button>${isOwner()?`<button class="btn sm nav2" data-act="taskFor">${ic('tasks',15)} Assign task</button>`:''}<button class="btn sm" data-act="editLead">Edit lead</button>${isOwner()?`<button class="btn sm ghost danger" data-act="delLead">Delete lead</button>`:''}</div>
 <div class="sec"><h3>Add a note or call log</h3><div class="note"><input id="dnote" placeholder="e.g. Called, wants a demo next week" aria-label="Note"><button class="btn sm pri" data-act="addNote">Add</button></div></div>`}
 ${tk.length?`<div class="sec"><h3>Tasks</h3><div class="list">${tk.map(taskRow).join('')}</div></div>`:''}
 ${ms.length?`<div class="sec"><h3>Meetings</h3><div class="list">${ms.map(m=>`<div class="row"><div class="when"><b>${pd(m.date).getDate()}</b>${MON[pd(m.date).getMonth()]}</div><div class="t"><b>${esc(m.title)}</b><small>${esc(t12(m.time))} · ${esc(m.mode)} · by ${esc(mTeam(m).map(u=>um(u).n).join(', '))}${m.outcome?' · '+esc(m.outcome):''}${m.remark?' · '+esc(m.remark):''}</small></div>${m.status==='Scheduled'&&canMeet(m)?`<button class="btn sm ghost" data-medit="${m.id}">Edit</button><button class="btn sm ghost" data-mres="${m.id}">Reschedule</button>`:''}${canDelM(m)?`<button class="btn sm ghost danger" data-mdel="${m.id}" aria-label="Delete meeting">Delete</button>`:''}${pill(m.status,m.status==='Done'?'ok':'nv')}</div>`).join('')}</div></div>`:''}
 ${qs.length?`<div class="sec"><h3>Quotations</h3><div class="list">${qs.map(q=>`<div class="row click" data-q="${q.id}"><div class="t"><b>${esc(q.id)} · ${inr(q.amount)}</b><small>Sent ${fd(q.date)} · valid till ${fd(q.valid)}</small></div>${pill(q.status)}</div>`).join('')}</div></div>`:''}
 ${p?`<div class="sec"><h3>Project</h3><div class="row"><div class="t"><b>${esc(p.name)} · ${progOf(p)}% complete</b><small>Due ${fd(p.due)} · received ${sh(S.invoices.filter(i=>i.project===p.id).reduce((a,i)=>a+i.paid,0))} of ${sh(pGross(p))}</small></div>${pill(...prjSt(p))}</div></div>`:''}
 <div class="sec"><h3>Activity</h3><div class="list">${ro&&!acts.length?'<p class="empty">Notes and calls are visible to the lead owner and founders.</p>':''}${acts.map(a=>`<div class="row"><span class="dot">${ic(a.type)}</span><div class="t"><b style="white-space:normal;font-weight:500">${esc(a.text)}</b><small>${fd(a.date)} · ${esc(um(a.by).n)}</small></div></div>`).join('')}</div></div>
 </div>`;
 $('#drawer').classList.add('on');$('#scrim').classList.add('on');
}
const closeDrawer=()=>{openLead=null;$('#drawer').classList.remove('on');if(!$('#modal').classList.contains('on'))$('#scrim').classList.remove('on')};

/* ---------- forms ---------- */
let onSubmit=null,onCancel=null;
function modal(title,fields,btn,fn,o={}){
 $('#mform').innerHTML=`<h2>${esc(title)}</h2>${o.html||''}${fields.length?`<div class="f">${fields.map(f=>`<label class="${f.w?'w':''}">${esc(f.l)}${f.m?`<div class="msel" id="m_${f.k}">${f.m.map(([v,t])=>`<label class="mopt"><input type="checkbox" value="${esc(v)}" ${(f.v||[]).includes(v)?'checked':''}><span>${esc(t)}</span></label>`).join('')}</div>`:f.o?`<select id="m_${f.k}">${f.o.map(x=>{const[v,t]=Array.isArray(x)?x:[x,x];return `<option value="${esc(v)}" ${String(v)===String(f.v)?'selected':''}>${esc(t)}</option>`}).join('')}</select>`:f.t==='area'?`<textarea id="m_${f.k}">${esc(f.v||'')}</textarea>`:`<input id="m_${f.k}" type="${f.t||'text'}" value="${esc(f.v??'')}">`}</label>`).join('')}</div>`:''}${o.after||''}<div class="mf">${o.extra||''}<button type="button" class="btn" data-act="mclose">${esc(o.cancel||'Cancel')}</button><button class="btn pri" type="submit">${esc(btn)}</button></div>`;
 onCancel=o.onCancel||null;
 onSubmit=()=>{const v={};fields.forEach(f=>v[f.k]=f.m?[...document.querySelectorAll('#m_'+f.k+' input:checked')].map(x=>x.value):$('#m_'+f.k).value.trim());const miss=fields.find(f=>f.r&&(f.m?!v[f.k].length:!v[f.k]));if(miss&&miss.m){toast('Pick at least one: '+miss.l);return}if(miss){$('#m_'+miss.k).focus();toast(miss.l+' is required');return}if(fn(v)===false)return;closeModal(true);save();render()};
 $('#modal').classList.add('on');$('#scrim').classList.add('on');setTimeout(()=>$('#mform input,#mform select,#mform textarea,#mform button[type=submit]')?.focus(),60);
}
function closeModal(done){$('#modal').classList.remove('on');if(!done&&onCancel){const c=onCancel;onCancel=null;c()}onCancel=null;if(!openLead)$('#scrim').classList.remove('on');setTimeout(checkPops,250);if(stale)setTimeout(()=>refresh(false),400)}
const leadOpts=(blank)=>(blank?[['','No lead']]:[]).concat(myLeads().filter(l=>l.stage!=='Lost').map(l=>[l.id,l.company]));

/* same phone number = same lead (compares the last 10 digits, so +91 / spaces / dashes do not matter) */
const fuWhen=l=>l.next?`${fd(l.next)}${l.nextTime?', '+t12(l.nextTime):''}`:'';
const fuKey=l=>(l.next||'9')+' '+(l.nextTime||'99');
const phKey=p=>{const d=String(p||'').replace(/\D/g,'');return d.length>=10?d.slice(-10):''};
const dupLead=(ph,except)=>{const k=phKey(ph);return k?S.leads.find(x=>x.id!==except&&phKey(x.phone)===k):null};
const dupMsg=d=>`⚠ This phone number already exists — <b>${esc(d.company)}</b> (${esc(d.contact)}) · lead owner <b>${esc(um(d.owner).n)}</b> · ${esc(SL(d.stage))} <button type="button" class="btn sm" data-duplead="${d.id}">Open that lead</button>`;
function leadForm(l){
 const e=!!l,cp=e?prjOf(l.id):null,cg0=cp?pGross(cp):0;l=l||{company:'',contact:'',role:'',phone:'',email:'',city:'Noida',source:'Website',service:SERVICES[0][0],value:'',owner:ME.id,next:dd(1)};
 const f=[{k:'company',l:'Company',v:l.company,r:1,w:1},{k:'contact',l:'Contact person',v:l.contact,r:1},{k:'role',l:'Designation',v:l.role},{k:'phone',l:'Phone',v:l.phone,t:'tel'},{k:'email',l:'Email',v:l.email,t:'email'},{k:'service',l:'Service',v:l.service,o:SERVICES.map(s=>s[0])},(hv(l)?null:cp&&isOwner()?{k:'value',l:'Contract value (₹, total the client pays)',v:pGross(cp),t:'number',r:1}:{k:'value',l:'Deal value (₹)',v:l.value,t:'number',r:1}),{k:'gst',l:'GST on deal value',v:l.nogst?'no':'yes',o:[['yes','With GST customer (18% GST extra)'],['no','Without GST customer']]},{k:'source',l:'Source',v:l.source,o:SOURCES},{k:'city',l:'City',v:l.city}].filter(Boolean);
 if(isOwner())f.push({k:'owner',l:'Lead owner',v:l.owner,o:AU(l.owner).map(t=>[t.id,t.n])});
 if(!e||OPEN.includes(l.stage)){f.push({k:'next',l:'Next follow-up',v:l.next,t:'date'});
 f.push({k:'nextTime',l:'Follow-up time',v:l.nextTime||'',t:'time'})}
 f.push({k:'remark',l:'Description / remarks',v:l.remark||'',t:'area',w:1});
 modal(e?'Edit lead':'New lead',f,e?'Save changes':'Add lead',v=>{
  v.value=Number(v.value)||0;if(!isOwner())v.owner=l.owner||ME.id;v.nogst=v.gst==='no';delete v.gst;
  const dup=dupLead(v.phone,e?l.id:null);if(dup){const w=$('#dupw');if(w){w.innerHTML=dupMsg(dup);w.hidden=false}toast(`Lead already exists with this number: ${dup.company} (${um(dup.owner).n})`);$('#m_phone').focus();return false}
  if(e&&cp&&isOwner()&&v.value>0&&v.value!==cg0){cp.contract=v.value;log(l.id,'money',`Contract value changed from ${inr(cg0)} to ${inr(v.value)} by ${ME.n}`)}
  if(e){const was=l.owner;Object.assign(l,v);log(l.id,'note','Lead details updated');if(v.owner!==was&&v.owner!==ME.id)notify(v.owner,'lead',l.id,`${ME.n} assigned you the lead ${l.company}`);toast('Lead updated')}
  else{const id='L-'+(++S.seq.L);S.leads.unshift({id,...v,stage:'Lead',created:TODAY,lost:''});log(id,'flag','Lead created from '+v.source);if(v.owner!==ME.id)notify(v.owner,'lead',id,`${ME.n} assigned you a new lead: ${v.company}`);toast('Lead added: '+v.company);setTimeout(()=>drawer(id),60)}
 });
 const ph=$('#m_phone');if(ph){const box=ph.closest('.fld,label,div')||ph.parentElement,w=document.createElement('div');w.id='dupw';w.className='dupw';w.hidden=true;box.after(w);
  const chk=()=>{const d=dupLead(ph.value,e?l.id:null);w.hidden=!d;if(d)w.innerHTML=dupMsg(d)};ph.addEventListener('input',chk);chk()}
}
function meetForm(id,m0){
 const e=!!m0,l=lead(e?m0.lead:id);
 const f=[{k:'lead',l:'Lead',v:e?m0.lead:(id||''),o:e?[[m0.lead,l?l.company:m0.lead]]:leadOpts(),w:1},{k:'title',l:'Agenda',v:e?m0.title:'Requirement discussion',r:1,w:1},{k:'date',l:'Date',v:e?m0.date:dd(1),t:'date',r:1},{k:'time',l:'Time (12 PM – 7 PM)',v:e?m0.time:'14:00',t:'time',r:1},{k:'mode',l:'Where',v:e?m0.mode:'Google Meet',o:['Google Meet','Zoom','At client office','At CrudStudio office','Site visit','Phone call']}];
 if(!e||isOwner()||m0.by===ME.id)f.push({k:'team',l:'Meeting by (who will attend) — pick one or more',v:e?mTeam(m0):[l?.owner||ME.id],m:AU(e?mTeam(m0):[]).map(t=>[t.id,t.id===ME.id?t.n+' (me)':t.n]),r:1,w:1});
 f.push({k:'remark',l:'Description / remarks',v:e?(m0.remark||''):'',t:'area',w:1});
 modal(e?'Edit meeting':'Schedule meeting',f,e?'Save changes':'Schedule',v=>{
  if(!inOffice(v.time)){toast(`Pick a time between ${t12(OFFICE_IN)} and ${t12(OFFICE_OUT)} (office hours)`);$('#m_time').focus();return false}
  const ll=lead(v.lead);
  if(e){
   const was=mTeam(m0),moved=m0.date!==v.date||m0.time!==v.time,prev={...m0};
   Object.assign(m0,{title:v.title,date:v.date,time:v.time,mode:v.mode,remark:v.remark});
   if(v.team){m0.team=v.team;m0.owner=v.team[0]}
   meetToFu(m0,prev);
   if(canEdit(ll))log(m0.lead,'meet',`Meeting ${moved?'rescheduled to '+fd(v.date)+', '+t12(v.time):'updated'} — ${v.title}`);
   mTeam(m0).filter(u=>u!==ME.id).forEach(u=>notify(u,'meet',m0.lead,was.includes(u)?`${ME.n} ${moved?'rescheduled':'updated'} the meeting with ${ll.company}: ${fd(v.date)} at ${t12(v.time)}`:`${ME.n} added you to a meeting: ${ll.company}, ${fd(v.date)} at ${t12(v.time)}`));
   toast('Meeting updated');
  }else{
   S.meets.push({id:'M-'+(++S.seq.M),...v,owner:v.team[0],by:ME.id,status:'Scheduled',outcome:''});meetToFu(S.meets[S.meets.length-1]);
   log(v.lead,'meet',`Meeting scheduled for ${fd(v.date)}, ${t12(v.time)} — ${v.title}`);
   v.team.filter(u=>u!==ME.id).forEach(u=>notify(u,'meet',v.lead,`${ME.n} scheduled a meeting for you: ${ll.company}, ${fd(v.date)} at ${t12(v.time)}`));
   toast('Meeting scheduled');
  }
  if(openLead)setTimeout(()=>drawer(openLead),60);
 });
}
function quoteForm(id,q0){
 const l=lead(id),e=!!q0;if(e)ensureQ(q0);
 const items=e?q0.items.map(x=>({...x})):tmplItems(l?.service||SERVICES[0][0],l?.value||100000);
 const row=(it={d:'',q:1,r:0})=>`<tr><td><input class="qi-d" value="${esc(it.d)}" placeholder="Description" aria-label="Description"></td><td style="width:64px"><input class="qi-q" type="number" min="0" value="${esc(it.q)}" aria-label="Quantity"></td><td style="width:120px"><input class="qi-r" type="number" min="0" value="${esc(it.r)}" aria-label="Rate"></td><td style="width:40px"><button type="button" class="x2" data-act="rmItem" aria-label="Remove item">×</button></td></tr>`;
 quoteForm.row=row;
 const after=`<div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:4px 0 6px"><b style="font-size:14px">Line items</b><span style="display:flex;gap:6px"><button type="button" class="btn sm" data-act="fillTpl">Fill from service</button><button type="button" class="btn sm" data-act="addItem">+ Add item</button></span></div><div class="scroll"><table class="qi"><thead><tr><th>Description</th><th>Qty</th><th>Rate (₹)</th><th></th></tr></thead><tbody id="qitems">${items.map(row).join('')}</tbody></table></div><div class="qsum" id="qsum" style="margin-top:8px"></div></div>`;
 modal(e?'Edit quotation '+q0.id:'New quotation',[{k:'lead',l:'Client',v:id||'',o:leadOpts(),w:1},{k:'item',l:'Service',v:e?q0.item:(l?.service||SERVICES[0][0]),o:SERVICES.map(s=>s[0])},{k:'weeks',l:'Timeline (weeks)',v:e?q0.weeks:(WEEKS[l?.service]||10),t:'number'},{k:'date',l:'Quotation date',v:e?q0.date:TODAY,t:'date'},{k:'valid',l:'Valid till',v:e?q0.valid:dd(15),t:'date'},{k:'disc',l:'Discount (%)',v:e?q0.disc:0,t:'number'},{k:'gst',l:'GST',v:(e?q0.nogst:l?.nogst)?'no':'yes',o:[['yes','With GST (18%)'],['no','Without GST']]},{k:'support',l:'Free support after go-live',v:e?q0.support:'3 months',o:['1 month','3 months','6 months','12 months']},{k:'notes',l:'Notes for the client (optional)',v:e?q0.notes:'',t:'area',w:1}],e?'Save quotation':'Create quotation',v=>{
  const its=[...document.querySelectorAll('#qitems tr')].map(tr=>({d:tr.querySelector('.qi-d').value.trim(),q:+tr.querySelector('.qi-q').value||0,r:+tr.querySelector('.qi-r').value||0})).filter(x=>x.d&&x.q*x.r>0);
  if(!its.length){toast('Add at least one line item with an amount');return false}
  if(!v.lead){toast('Choose a client');return false}
  const base={lead:v.lead,item:v.item,weeks:+v.weeks||10,date:v.date||TODAY,valid:v.valid||dd(15),disc:Math.min(50,Math.max(0,+v.disc||0)),support:v.support,notes:v.notes,items:its,nogst:v.gst==='no'};
  let q;
  if(e){q=Object.assign(q0,base);log(q.lead,'mail',`Quotation ${q.id} revised`)}
  else{q={id:'Q-2026-'+String(++S.seq.Q).padStart(3,'0'),...base,status:'Sent',by:ME.id};S.quotes.push(q);
   const ll=lead(v.lead);if(ll&&STAGES.indexOf(ll.stage)<2)ll.stage='Proposal';
   log(v.lead,'mail',`Quotation ${q.id} created and sent`);
   if(!isOwner())OWN.forEach(o=>notify(o.id,'lead',v.lead,`${ME.n} sent quotation ${q.id} to ${ll.company}`));}
  q.amount=qCalc(q).tax;
  {const ql=lead(q.lead);if(ql&&canEdit(ql)&&ql.stage!=='Lost'){ql.value=q.amount;const pp=prjOf(ql.id);if(pp&&(q.status==='Accepted'||!S.quotes.some(x=>x.lead===ql.id&&x.status==='Accepted'&&x.id!==q.id)))pp.budget=q.amount}}
  toast(q.id+(e?' updated':' created'));setTimeout(()=>viewQuote(q.id),80);
 },{after});
 setTimeout(qRecalc,30);
}
function qRecalc(){
 const b=$('#qsum');if(!b)return;
 const sub=[...document.querySelectorAll('#qitems tr')].reduce((a,tr)=>a+(+tr.querySelector('.qi-q').value||0)*(+tr.querySelector('.qi-r').value||0),0);
 const disc=Math.round(sub*(+($('#m_disc')?.value)||0)/100),tax=sub-disc,l=lead($('#m_lead')?.value),g=$('#m_gst')?.value==='no'||l&&l.city==='Dubai'?0:Math.round(tax*.18);
 b.innerHTML=`<span>Sub-total <b>${inr(sub)}</b></span>${disc?`<span>Discount <b>− ${inr(disc)}</b></span>`:''}<span>GST <b>${inr(g)}</b></span><span>Grand total <b>${inr(tax+g)}</b></span>`;
}
function taskForm(o={}){
 if(!isOwner()){toast('Only owners can assign tasks');return}
 const l=lead(o.lead);
 modal('Assign a task',[{k:'title',l:'Task',v:'',r:1,w:1},{k:'assignee',l:'Assign to',v:o.to||l?.owner&&um(l.owner).role==='employee'&&l.owner||EMP[0].id,o:EMP.concat(OWN.filter(u=>u.id!==ME.id)).map(u=>[u.id,u.n+' — '+u.title])},{k:'lead',l:'Related lead',v:o.lead||'',o:leadOpts(true)},{k:'due',l:'Due date',v:dd(1),t:'date',r:1},{k:'priority',l:'Priority',v:'Medium',o:['High','Medium','Low']},{k:'desc',l:'Details for the assignee',v:'',t:'area',w:1}],'Assign task',v=>{
  const t={id:'T-'+(++S.seq.T),...v,by:ME.id,status:'To do',created:Date.now(),updated:Date.now()};S.tasks.push(t);
  notify(v.assignee,'task',t.id,`${ME.n} assigned you a task: ${v.title}`);
  if(v.lead)log(v.lead,'task',`Task assigned to ${um(v.assignee).n}: ${v.title}`);
  toast(`Task sent to ${um(v.assignee).n}. It pops up when they sign in.`);if(openLead)setTimeout(()=>drawer(openLead),60);
 });
}
function setTask(id,st){
 const t=S.tasks.find(x=>x.id===id);if(!t)return;
 t.status=st;t.updated=Date.now();
 S.notifs.filter(n=>n.ref===id&&n.to===ME.id).forEach(n=>n.read=true);
 if(t.lead)log(t.lead,'task',`${st==='Done'?'Completed':'Started'} task: ${t.title}`);
 if(t.by!==ME.id)notify(t.by,'task',t.id,`${ME.n} ${st==='Done'?'completed':'started'}: ${t.title}`);
 toast(st==='Done'?'Task completed. '+fn(um(t.by))+' has been notified.':'Task started');save();
}
function setStage(id,s){
 const l=lead(id);if(!l||l.stage===s)return;
 const was=l.stage;l.stage=s;
 if(s==='Won'){
  if(!prjOf(id)){const pid='P-'+(++S.seq.P);S.projects.push({id:pid,lead:id,name:l.service,start:TODAY,due:dd(75),pm:um(l.owner).role==='employee'?l.owner:'u3',budget:(S.quotes.filter(q=>q.lead===id&&q.status!=='Rejected'&&q.amount).sort((a,b)=>(b.date+b.id).localeCompare(a.date+a.id))[0]||{}).amount||l.value,ms:['Discovery & scope','UI/UX design','Development','Testing & UAT','Go-live & training'].map(n=>({n,d:false})),visit:'Pending',visitOn:'',devs:[],remark:''});}
  S.quotes.filter(q=>q.lead===id&&q.status!=='Rejected').forEach(q=>q.status='Accepted');
  l.next='';log(id,'flag','Deal won — moved to Converted');
  USERS.filter(u=>u.id!==ME.id&&(u.role==='owner'||u.id===l.owner)).forEach(u=>notify(u.id,'won',id,`${l.company} is won${u.role==='owner'?' — '+inr(l.value):''}`));
  toast(l.company+' won · project started');
 }else if(s==='Lost'){l.lost=l.lost||'Marked lost';l.next='';S.quotes.filter(q=>q.lead===id&&q.status!=='Accepted').forEach(q=>q.status='Rejected');log(id,'flag','Marked lost');toast(l.company+' marked lost')}
 else{if(!l.next)l.next=dd(2);log(id,'flag',`Stage moved from ${SL(was)} to ${SL(s)}`);toast(`${l.company} moved to ${SL(s)}`)}
 save();
}

function pwForm(first){
 modal(first?'Set your own password':'Change password',[{k:'cur',l:'Current password',t:'password',r:1,w:1},{k:'np',l:'New password',t:'password',r:1},{k:'np2',l:'Confirm new password',t:'password',r:1}],'Save password',v=>{
  if(!pwOk(v.np)){toast('Use at least 8 characters with letters and a number');$('#m_np').focus();return false}
  if(v.np!==v.np2){toast('The new passwords do not match');$('#m_np2').focus();return false}
  api('/api/auth/password',{current:v.cur,next:v.np}).then(()=>{ME.mustChange=false;closeModal(true);toast('Password updated. Use it next time you sign in.');render()}).catch(e=>{if(!e.quiet){toast(e.message);$('#m_cur').focus()}});
  return false;
 },{html:`<p style="margin:0;color:var(--mut)">${first?'You are using the temporary password your admin gave you. Set a password only you know.':'Use at least 8 characters with letters and a number.'}</p>`,cancel:first?'Later':'Cancel'});
}
/* ---------- notifications & popups ---------- */
const shown=new Set();
function checkPops(){
 if(!ME||$('#modal').classList.contains('on'))return;
 const un=S.notifs.filter(n=>n.to===ME.id&&!n.read&&!shown.has(n.id)).sort((a,b)=>a.at-b.at);
 const tk=un.filter(n=>n.kind==='task'&&S.tasks.find(t=>t.id===n.ref&&t.assignee===ME.id&&t.status==='To do'));
 if(tk.length){
  tk.forEach(n=>shown.add(n.id));
  const ts=tk.map(n=>S.tasks.find(t=>t.id===n.ref));
  const html=`<p style="margin:0;color:var(--mut)">${ts.length>1?`You have ${ts.length} new tasks from the founders.`:'You have a new task from '+esc(um(ts[0].by).n)+'.'}</p>${ts.map(t=>{const l=lead(t.lead);return `<div class="tpop"><b>${esc(t.title)}</b>${t.desc?`<span style="font-size:13.5px">${esc(t.desc)}</span>`:''}<div class="tmeta"><div><span>Assigned by</span>${esc(um(t.by).n)}</div><div><span>Due</span><span class="${diff(t.due)<0?'od':''}" style="display:inline;color:inherit">${fd(t.due)} · ${rel(t.due)}</span></div><div><span>Priority</span><span class="pr pr-${t.priority}" style="display:inline-block">${t.priority}</span></div><div><span>Lead</span>${l?esc(l.company):'—'}</div></div></div>`}).join('')}`;
  modal(ts.length>1?'New tasks assigned to you':'New task assigned to you',[],ts.length>1?'Start all':'Start now',()=>{ts.forEach(t=>setTask(t.id,'In progress'))},{html,cancel:'Later',onCancel:()=>{tk.forEach(n=>n.read=true);save();render()}});
  return;
 }
 un.forEach(n=>{shown.add(n.id);popCard(n)});
}
/* at follow-up time: pop up on the screen of the lead owner (WhatsApp is sent by the server) */
const fuFired=new Set(),fuSnooze=new Map();
function fuAlarm(){
 if(!ME||!S||$('#modal').classList.contains('on'))return;
 const now=new Date(),hm=`${pad(now.getHours())}:${pad(now.getMinutes())}`;
 const due=S.leads.filter(l=>l.owner===ME.id&&OPEN.includes(l.stage)&&l.next===TODAY&&l.nextTime&&l.nextTime<=hm&&!fuFired.has(l.id+'|'+l.next+'|'+l.nextTime)&&!(Date.now()-(fuSnooze.get(l.id)||0)<15*60e3));
 if(!due.length)return;
 due.forEach(l=>fuFired.add(l.id+'|'+l.next+'|'+l.nextTime));
 const l=due[0];
 modal('⏰ Follow-up time — '+l.company,[],'Done · next step',()=>{setTimeout(()=>nextStep(l.id),80)},{html:`<div class="tpop"><b>${esc(l.company)}</b><span style="font-size:13.5px">${esc(l.contact)}${l.phone?` · <a href="tel:${esc(l.phone.replace(/\s/g,''))}">${esc(l.phone)}</a>`:''}</span>${l.nextNote?`<span style="font-size:13.5px">📝 ${esc(l.nextNote)}</span>`:''}<div class="tmeta"><div><span>Time</span>${t12(l.nextTime)}</div><div><span>Stage</span>${esc(SL(l.stage))}</div></div></div>${due.length>1?`<p class="note-s" style="margin:8px 0 0">+${due.length-1} more follow-up${due.length>2?'s':''} due — see Follow-ups.</p>`:''}`,cancel:'Remind me in 15 min',onCancel:()=>{fuFired.delete(l.id+'|'+l.next+'|'+l.nextTime);fuSnooze.set(l.id,Date.now())}});
}
setInterval(fuAlarm,30000);
setTimeout(()=>fuAlarm(),4000);
function popCard(n){
 const d=document.createElement('div');d.className='pop';d.dataset.nid=n.id;
 d.innerHTML=`<span class="dot">${ic(n.kind==='task'?'task':n.kind==='won'?'flag':n.kind==='meet'?'meet':'leads')}</span><div style="flex:1;cursor:pointer" data-nopen="${n.id}">${esc(n.text)}<small>${ago(n.at)}</small></div><button aria-label="Dismiss" data-ndis="${n.id}">×</button>`;
 $('#pops').appendChild(d);setTimeout(()=>d.remove(),9000);
}
function bellMenu(){
 const ns=S.notifs.filter(n=>n.to===ME.id).sort((a,b)=>b.at-a.at).slice(0,15);
 const m=$('#menu');m.innerHTML=`<h3>Notifications <button data-act="readAll">Mark all read</button></h3><div class="nl">${ns.map(n=>`<div class="ni ${n.read?'':'un'}" data-nopen="${n.id}"><span class="dot">${ic(n.kind==='task'?'task':n.kind==='won'?'flag':n.kind==='meet'?'meet':'leads')}</span><div>${esc(n.text)}<small>${ago(n.at)}</small></div></div>`).join('')||'<p class="empty" style="padding:14px 16px">No notifications yet.</p>'}</div>`;
 m.hidden=false;
}
function meMenu(){
 const m=$('#menu');m.innerHTML=`<div style="padding:14px 16px;border-bottom:1px solid var(--line);display:flex;gap:10px;align-items:center">${av(ME.id)}<div><b>${esc(ME.n)}</b><small style="display:block;color:var(--mut)">${esc(ME.email)} · ${esc(roleName(ME))}</small></div></div>
 <button class="mi" data-act="chpw">${ic('swap',18)} Change password</button>
 ${isOwner()&&canDemo()?`<button class="mi" data-act="reset" style="border-top:1px solid var(--line)">${ic('swap',18)} Load demo data</button>`:''}
 <button class="mi" data-act="logout" style="border-top:1px solid var(--line);color:var(--bad)">${ic('out',18)} Sign out</button>`;
 m.hidden=false;
}
function openNotif(id){
 const n=S.notifs.find(x=>x.id===id);if(!n)return;n.read=true;save();$('#menu').hidden=true;
 document.querySelector(`.pop[data-nid="${id}"]`)?.remove();
 if(n.kind==='task'){if(location.hash!=='#tasks')location.hash='tasks';else render()}
 else if(n.kind==='leave'){if(location.hash!=='#attendance')location.hash='attendance';else render()}
 else if(lead(n.ref)&&vis(lead(n.ref))){render();drawer(n.ref)}else render();
}

/* ---------- login ---------- */
function showLogin(){
 ME=null;$('#app').hidden=true;$('#login').hidden=false;$('#pops').innerHTML='';
}
function signIn(u){
 ME=u;
 $('#login').hidden=true;$('#app').hidden=false;
 if(!allowed().some(v=>v[0]===location.hash.slice(1)))location.hash='dashboard';
 F=F0();towner='';shown.clear();
 render();setTimeout(checkPops,400);
}
$('#lform').addEventListener('submit',async e=>{
 e.preventDefault();const em=$('#lemail').value.trim().toLowerCase(),pw=$('#lpass').value;
 if(!em||!pw){$('#lerr').textContent='Enter your work email and password.';return}
 const btn=$('#lform button[type=submit]');btn.disabled=true;$('#lerr').textContent='';
 try{const r=await api('/api/auth/login',{email:em,password:pw});$('#lpass').value='';SQ=[];setUsers(r.users);S=r.state;S.att=S.att||{};BASE=snap(S);signIn({...r.me})}
 catch(x){$('#lerr').textContent=x.message}
 finally{btn.disabled=false}
});

/* ---------- render & events ---------- */
const R={office,followups,notes,dashboard,leads,pipeline,meetings,tasks,quotes,converted,projects,payments,finance,attendance,team,admin};
function cur(){const h=location.hash.slice(1);return R[h]&&allowed().some(v=>v[0]===h)?h:'dashboard'}
function render(){
 if(!ME)return;
 applyUcfg();
 const v=cur();nav(v);
 const fx=document.activeElement?.id,sel=document.activeElement?.selectionStart;
 $('#view').innerHTML=R[v]();
 if(fx==='lq'||String(fx).startsWith('xq_')){const i=$('#'+fx);if(i){i.focus();try{i.setSelectionRange(sel,sel)}catch(e){}}}
 if(openLead)drawer(openLead);
}
addEventListener('hashchange',()=>{if(!ME)return;closeDrawer();$('#menu').hidden=true;render();scrollTo(0,0)});

document.addEventListener('click',e=>{
 if(!e.target.closest('#menu,#bell,#meBtn'))$('#menu').hidden=true;
 const t=e.target.closest('[data-ulock],[data-idel],[data-ldel],[data-omon],[data-oxedit],[data-oxdel],[data-duplead],[data-mcal],[data-mday],[data-nstep],[data-fudate],[data-mres],[data-mdel],[data-nedit],[data-ndel],[data-npin],[data-medit],[data-newinv],[data-inv],[data-conv],[data-usave],[data-tgt],[data-attrm],[data-act],[data-lead],[data-stage],[data-mtab],[data-ttab],[data-done],[data-qa],[data-qr],[data-q],[data-amon],[data-lvok],[data-lvno],[data-expfor],[data-expdel],[data-fp],[data-pay],[data-bill],[data-setstage],[data-tstart],[data-tdone],[data-task],[data-login],[data-resetpw],[data-q],[data-nopen],[data-ndis],[data-taskfor]');
 if(!t||e.target.closest('select,input,label.q'))return;
 const d=t.dataset;
 if(!ME)return;
 if(d.ndis){S.notifs.find(n=>n.id===d.ndis).read=true;save();t.closest('.pop').remove();nav(cur());return}
 if(d.nopen){openNotif(d.nopen);return}
 if(d.act==='chpw'){$('#menu').hidden=true;pwForm();return}
 if(d.resetpw){const u=um(d.resetpw);api('/api/admin/reset-password',{userId:u.id}).then(r=>{const np=r.password;modal('Password reset for '+u.n,[],'Done',()=>{},{html:`<p style="margin:0;color:var(--mut)">Share this temporary password with ${esc(u.n)} privately. They will be asked to set their own after signing in. Their old password stops working now.</p><div class="tpop"><span style="font-size:13px;color:var(--mut)">Email</span><b>${esc(u.email)}</b><span style="font-size:13px;color:var(--mut)">Temporary password</span><b style="font-size:20px;letter-spacing:.04em">${esc(np)}</b></div>`,cancel:'Close'})}).catch(x=>{if(!x.quiet)toast(x.message)});return}
 if(d.act==='bell'){if(!$('#menu').hidden&&$('#menu .nl')){$('#menu').hidden=true;return}bellMenu();return}
 if(d.act==='meMenu'){if(!$('#menu').hidden&&$('#menu .mi')){$('#menu').hidden=true;return}meMenu();return}
 if(d.act==='readAll'){S.notifs.filter(n=>n.to===ME.id).forEach(n=>n.read=true);save();$('#menu').hidden=true;render();return}
 if(d.act==='logout'){$('#menu').hidden=true;closeDrawer();closeQuote();SQ=[];api('/api/auth/logout',{}).catch(()=>{});S=null;BASE=null;showLogin();return}
 if(d.act==='reset'){$('#menu').hidden=true;modal('Load demo data?',[],'Load demo data',()=>{const b=$('#mform button[type=submit]');b.disabled=true;b.textContent='Loading…';api('/api/admin/demo',{state:seed()}).then(r=>{closeModal(true);closeDrawer();shown.clear();applyServer(r,true);toast('Demo data loaded')}).catch(x=>{b.disabled=false;b.textContent='Load demo data';if(!x.quiet)toast(x.message)});return false},{html:'<p style="margin:0;color:var(--mut)">This replaces everything in the CRM with the sample leads, meetings, projects and tasks. Anything you entered yourself will be removed.</p>'});return}

 if(d.act==='checkin'){if(attOf(ME.id,TODAY))return;const t0=nowHM();modal('Check in now?',[],'Yes, check in',()=>{if(attOf(ME.id,TODAY))return;const t=nowHM();S.att[attKey(ME.id,TODAY)]={in:t,out:'',st:t>LATE?'Late':'Present'};toast(`Checked in at ${t12(t)}${t>LATE?' · marked late':''}`)},{html:`<p style="margin:0;font-size:15px">Are you sure you want to check in at <b>${t12(t0)}</b> today?</p>${t0>LATE?`<p class="od" style="margin:8px 0 0">It is after ${t12(LATE)}, so this check-in will be marked <b>late</b>.</p>`:''}<p class="note-s" style="margin:8px 0 0">Check-in time cannot be changed later by you.</p>`,cancel:'Cancel'});return}
 if(d.act==='checkout'){const a0=attOf(ME.id,TODAY);if(!a0||a0.out)return;const t0=nowHM(),h0=Math.max(0,(hm2m(t0)-hm2m(a0.in))/60);modal('Check out now?',[],'Yes, check out',()=>{const a=attOf(ME.id,TODAY);if(!a||a.out)return;a.out=nowHM();if(hrs(a)<HALF&&a.st!=='Leave')a.st='Half day';toast(`Checked out at ${t12(a.out)} · ${hrs(a).toFixed(1)} hours`)},{html:`<p style="margin:0;font-size:15px">Are you sure you want to check out at <b>${t12(t0)}</b>? You checked in at ${t12(a0.in)} — <b>${h0.toFixed(1)} hours</b> today.</p>${h0<HALF?`<p class="od" style="margin:8px 0 0">That is under ${HALF} hours, so today will count as a <b>half day</b>.</p>`:t0<OFFICE_OUT?`<p class="note-s" style="margin:8px 0 0">Office closes at ${t12(OFFICE_OUT)}.</p>`:''}<p class="note-s" style="margin:8px 0 0">You cannot check in again today after checking out.</p>`,cancel:'Cancel'});return}
 if(d.act==='leaveReq'){leaveForm();return}
 if(d.act==='arcsv'){attCsv();return}
 if(d.amon){amonth=mshift(amonth,+d.amon);render();return}
 if(d.nedit){const n=myNotes().find(x=>x.id===d.nedit);if(n)noteForm(n);return}
 if(d.npin){const n=myNotes().find(x=>x.id===d.npin);if(n){n.pin=!n.pin;n.updated=Date.now();save();render()}return}
 if(d.ndel){const n=myNotes().find(x=>x.id===d.ndel);if(!n)return;modal('Delete this note?',[],'Delete note',()=>{S.pnotes=S.pnotes.filter(x=>x.id!==n.id);toast('Note deleted')},{after:`<p style="margin:0"><b>${esc(n.title||'Untitled')}</b> will be deleted. This cannot be undone.</p>`});return}
 if(d.mres){const m=S.meets.find(x=>x.id===d.mres);if(!m)return;const ml=lead(m.lead);modal('Reschedule meeting — '+(ml?ml.company:''),[{k:'date',l:'New date',v:m.date<TODAY?dd(1):m.date,t:'date',r:1},{k:'time',l:'New time (12 PM – 7 PM)',v:m.time,t:'time',r:1},{k:'why',l:'Reason (optional)',v:'',t:'area',w:1}],'Reschedule',v=>{
  if(!inOffice(v.time)){toast(`Pick a time between ${t12(OFFICE_IN)} and ${t12(OFFICE_OUT)} (office hours)`);$('#m_time').focus();return false}
  const old=`${fd(m.date)} ${t12(m.time)}`,prev={...m};m.date=v.date;m.time=v.time;meetToFu(m,prev);if(v.why)m.remark=(m.remark?m.remark+' · ':'')+'Rescheduled: '+v.why;
  if(ml&&canEdit(ml))log(m.lead,'meet',`Meeting rescheduled from ${old} to ${fd(v.date)}, ${t12(v.time)}${v.why?' — '+v.why:''}`);
  mTeam(m).filter(u=>u!==ME.id).forEach(u=>notify(u,'meet',m.lead,`${ME.n} rescheduled the meeting with ${ml?ml.company:''} to ${fd(v.date)} at ${t12(v.time)}`));
  toast('Meeting rescheduled');if(openLead)setTimeout(()=>drawer(openLead),60)});return}
 if(d.mdel){const m=S.meets.find(x=>x.id===d.mdel);if(!m)return;const ml=lead(m.lead);modal('Delete this meeting?',[{k:'why',l:'Reason (optional, shared with the people in the meeting)',v:'',t:'area',w:1}],'Delete meeting',v=>{
  meetFuClear(m);S.meets=S.meets.filter(x=>x.id!==m.id);
  if(ml&&canEdit(ml))log(m.lead,'meet',`Meeting on ${fd(m.date)} deleted${v.why?' — '+v.why:''}`);
  if(m.status==='Scheduled')mTeam(m).filter(u=>u!==ME.id).forEach(u=>notify(u,'meet',m.lead,`${ME.n} cancelled the meeting with ${ml?ml.company:''} on ${fd(m.date)}${v.why?': '+v.why:''}`));
  toast('Meeting deleted');if(openLead)setTimeout(()=>drawer(openLead),60)},{after:`<p style="margin:0"><b>${esc(m.title)}</b> with ${esc(ml?ml.company:'')} on ${fd(m.date)}, ${t12(m.time)}. This cannot be undone.</p>`});return}
 if(d.medit){const m=S.meets.find(x=>x.id===d.medit);if(m)meetForm(m.lead,m);return}
 if(d.newinv!==undefined){invForm(d.newinv);return}
 if(d.bill){invForm(d.bill);return}
 if(d.idel){delInv(d.idel);return}
 if(d.inv){viewInv(d.inv);return}
 if(d.conv){convForm(d.conv);return}
 if(d.tgt){const u=um(d.tgt);modal('Monthly target — '+u.n,[{k:'t',l:'Target (₹ collected per month)',v:u.t||0,t:'number',r:1}],'Save target',v=>{const b=$('#mform button[type=submit]');b.disabled=true;updUser(u.id,{t:Math.max(0,Math.round(+v.t||0))},()=>{closeModal(true);toast('Target saved for '+u.n)});return false});return}
 if(d.ulock){const u=um(d.ulock),on=t.dataset.on==='1';
  if(!on){modal('Unlock '+u.n+'?',[],'Unlock access',()=>{updUser(u.id,{lock:false},()=>toast(u.n+' can sign in again'))},{html:`<p style="margin:0">${esc(u.n)} will be able to sign in again with their old password.</p>`});return}
  const open=S.leads.filter(l=>l.owner===u.id&&OPEN.includes(l.stage));
  modal('Lock access — '+u.n+'?',open.length?[{k:'to',l:`Move their ${open.length} open lead${open.length>1?'s':''} to (optional)`,v:'',o:[['','Keep with '+u.n],...AU().filter(x=>x.id!==u.id).map(x=>[x.id,x.n])]}]:[],'Lock access',v=>{
   if(v.to){open.forEach(l=>{l.owner=v.to;log(l.id,'note',`Lead moved from ${u.n} to ${um(v.to).n} (access locked)`)})}
   updUser(u.id,{lock:true},()=>toast(u.n+'\'s access is locked'+(v.to?` · ${open.length} lead${open.length>1?'s':''} moved to ${um(v.to).n}`:'')));
  },{html:`<p style="margin:0 0 10px"><b>${esc(u.n)}</b> will not be able to sign in, and will be signed out right away. Nothing is deleted — their leads, meetings, attendance and history stay. You can unlock them any time.</p>`});return}
 if(d.usave){const row=t.closest('tr'),u=um(d.usave),patch={t:Math.max(0,Math.round(+row.querySelector('.tgt:not(.wa)').value||0)),wa:row.querySelector('.wa').value.trim()};if(u.role!=='owner')patch.pages=[...row.querySelectorAll('[data-pg]:checked')].map(x=>x.dataset.pg);t.disabled=true;updUser(u.id,patch,()=>toast('Saved for '+u.n));return}
 if(d.attrm){const a=attOf(d.attrm,d.attday);if(!a)return;modal('Attendance remark — '+um(d.attrm).n+', '+fd(d.attday),[{k:'rm',l:'Description / remarks',v:a.rm||'',t:'area',w:1}],'Save remark',v=>{a.rm=v.rm;toast('Remark saved')});return}
 if(d.lvok||d.lvno){const x=S.leaves.find(v=>v.id===(d.lvok||d.lvno));x.status=d.lvok?'Approved':'Rejected';if(d.lvok)applyLeave(x);S.notifs.filter(n=>n.ref===x.id).forEach(n=>n.read=true);notify(x.uid,'leave',x.id,`${ME.n} ${d.lvok?'approved':'rejected'} your ${x.type.toLowerCase()} for ${fd(x.from)}${x.to!==x.from?' – '+fd(x.to):''}`);save();toast('Leave '+x.status.toLowerCase());render();return}
 if(d.act==='fall'){fall=!fall;render();return}
 if(d.act==='newExp'){expForm(fproj);return}
 if(d.expfor){expForm(d.expfor);return}
 if(d.expdel){const e=S.expenses.find(x=>x.id===d.expdel);modal('Delete this expense?',[],'Delete',()=>{S.expenses=S.expenses.filter(x=>x!==e);toast('Expense deleted')},{html:`<p style="margin:0;color:var(--mut)">${esc(e.desc)} · ${inr(e.amount)} · ${fd(e.date)}</p>`});return}
 if(d.fp&&!e.target.closest('button')){fproj=d.fp;render();setTimeout(()=>document.getElementById('fproj')?.scrollIntoView({block:'center'}),50);return}
 if(d.act==='qclose'){closeQuote();render();return}
 if(d.act==='qprint'){try{window.print()}catch(x){}toast('If the print window does not open here, download the HTML file and open it in Chrome to print or save as PDF.');return}
 if(d.act==='qedit'){const q=S.quotes.find(x=>x.id===openQ);closeQuote();quoteForm(q.lead,q);return}
 if(d.act==='addItem'){$('#qitems').insertAdjacentHTML('beforeend',quoteForm.row());qRecalc();return}
 if(d.act==='rmItem'){t.closest('tr').remove();qRecalc();return}
 if(d.act==='fillTpl'){const l=lead($('#m_lead').value),svc=$('#m_item').value;$('#qitems').innerHTML=tmplItems(svc,l?.value||100000).map(x=>quoteForm.row(x)).join('');$('#m_weeks').value=WEEKS[svc]||10;qRecalc();return}
 if(d.q&&!d.qa){viewQuote(d.q);return}
 if(d.act==='close'){closeDrawer();return}
 if(d.act==='mclose'){closeModal();return}
 if(d.act==='newLead'){leadForm();return}
 if(d.act==='newNote'){noteForm();return}
 if(d.act==='newOx'){oxForm();return}
 if(d.act==='xlsLeads'){exportLeads();return}
 if(d.act==='clrF'){const st=F.stage,so=F.sort;F=F0();F.stage=st;F.sort=so;const g=$('#gq');if(g)g.value='';render();return}
 if(d.act==='togLost'){showLost=!showLost;render();return}
 if(d.act==='editLead'){leadForm(lead(openLead));return}
 if(d.act==='delLead'){delLead(openLead);return}
 if(d.ldel){delLead(d.ldel);return}

 if(d.act==='newMeet'){meetForm(myLeads().find(l=>OPEN.includes(l.stage))?.id);return}
 if(d.act==='meetFor'){meetForm(openLead);return}
 if(d.act==='newQuote'){const L=myLeads();if(!L.length){toast('Add a lead first');return}quoteForm((L.find(l=>l.stage==='Meeting')||L[0])?.id);return}
 if(d.act==='quoteFor'){quoteForm(openLead);return}
 if(d.act==='newTask'){taskForm();return}
 if(d.act==='taskFor'){taskForm({lead:openLead});return}
 if(d.taskfor){taskForm({to:d.taskfor});return}
 if(d.act==='addNote'){const v=$('#dnote').value.trim();if(!v)return;log(openLead,'note',v);save();drawer(openLead);toast('Note added');return}
 if(d.tstart){setTask(d.tstart,'In progress');render();return}
 if(d.tdone){setTask(d.tdone,'Done');render();return}
 if(d.setstage){nextStep(openLead,d.setstage);return}
 if(d.nstep){nextStep(d.nstep);return}
 if(d.omon){omonth=mshift(omonth,+d.omon);render();return}
 if(d.oxedit){const x=oList().find(y=>y.id===d.oxedit);if(x&&canOx(x))oxForm(x);return}
 if(d.oxdel){const x=oList().find(y=>y.id===d.oxdel);if(!x||!canOx(x))return;modal('Delete this expense?',[],'Delete',()=>{S.oexp=S.oexp.filter(y=>y.id!==x.id);toast('Expense deleted')},{after:`<p style="margin:0">${inr(x.amount)} · ${esc(x.cat)} · ${fd(x.date)}${x.desc?' — '+esc(x.desc):''}</p>`});return}
 if(d.duplead){closeModal(true);drawer(d.duplead);return}
 if(d.mcal!==undefined){if(d.mcal==='0'){mcal=TODAY.slice(0,7);mday=TODAY}else{mcal=mshift(mcal,+d.mcal);mday=mcal===TODAY.slice(0,7)?TODAY:mcal+'-01'}render();return}
 if(d.mday){mday=d.mday;render();setTimeout(()=>document.querySelector('.calc')?.nextElementSibling?.scrollIntoView({behavior:'smooth',block:'nearest'}),50);return}
 if(d.fudate){const l=lead(d.fudate);if(!l||!canEdit(l))return;modal('Follow-up date — '+l.company,[{k:'next',l:'Next follow-up',v:l.next||dd(1),t:'date',r:1},{k:'nextTime',l:'Time',v:l.nextTime||'12:30',t:'time'},{k:'nextNote',l:'Follow-up about',v:l.nextNote||'',w:1}],'Save',v=>{l.next=v.next;l.nextTime=v.nextTime||'';l.nextNote=v.nextNote;log(l.id,'flag',`Follow-up moved to ${fd(v.next)}${v.nextTime?', '+t12(v.nextTime):''}${v.nextNote?' — '+v.nextNote:''}`);toast('Follow-up set for '+fd(v.next))});return}
 if(d.stage!==undefined){F.stage=d.stage;render();return}
 if(d.mtab){mtab=d.mtab;render();return}
 if(d.ttab){ttab=d.ttab;render();return}
 if(d.task){const tk=S.tasks.find(x=>x.id===d.task);if(tk?.lead&&vis(lead(tk.lead)))drawer(tk.lead);return}
 if(d.done){const m=S.meets.find(x=>x.id===d.done);const ml=lead(m.lead),ed=ml&&canEdit(ml)&&OPEN.includes(ml.stage);modal('Meeting outcome',[{k:'outcome',l:'What was decided?',v:'Requirements clear, send proposal',t:'area',w:1},...(ed?[{k:'stage',l:`Move lead to (now: ${SL(ml.stage)})`,v:ml.stage==='Lead'?'Meeting':ml.stage,o:STAGES.map(st=>[st,(st===ml.stage?'Stay at ':'')+SL(st)]),w:1},{k:'next',l:'Next follow-up',v:dd(2),t:'date'},{k:'nextTime',l:'Time',v:'12:30',t:'time'},{k:'nextNote',l:'Follow-up about',v:'',w:1}]:[])],'Mark done',v=>{m.status='Done';m.outcome=v.outcome;log(m.lead,'meet','Meeting done — '+v.outcome);if(ed){const was=ml.stage;if(v.stage!==was){if(v.stage==='Lost')ml.lost=v.outcome||'Marked lost';if(v.stage==='Won'||v.stage==='Lost')setStage(ml.id,v.stage);else{ml.stage=v.stage;log(ml.id,'flag',`Moved from ${SL(was)} to ${SL(v.stage)}`)}}if(OPEN.includes(ml.stage)){ml.next=v.next;ml.nextTime=v.nextTime||'';ml.nextNote=v.nextNote}else{ml.next='';ml.nextTime='';ml.nextNote=''}}toast('Meeting marked done')});wireStage();return}
 if(d.qa){const q=S.quotes.find(x=>x.id===d.qa);q.status='Accepted';setStage(q.lead,'Won');if(openQ)viewQuote(q.id);render();return}
 if(d.qr){const q=S.quotes.find(x=>x.id===d.qr);q.status='Rejected';log(q.lead,'mail',q.id+' rejected by client');save();toast(q.id+' marked rejected');render();return}
 if(d.pay){const i=S.invoices.find(x=>x.id===d.pay);modal('Record payment — '+i.id,[{k:'amt',l:'Amount received (₹)',v:i.amount-i.paid,t:'number',r:1},{k:'on',l:'Received on',v:TODAY,t:'date'},{k:'mode',l:'Mode',v:'Bank transfer',o:['Bank transfer','UPI','Cheque','Cash']},{k:'remark',l:'Remarks (UTR / cheque no. / note)',v:'',t:'area',w:1}],'Save payment',v=>{const a=Math.min(Number(v.amt)||0,i.amount-i.paid);i.paid+=a;i.paidOn=v.on;i.mode=v.mode;if(v.remark)i.remark=(i.remark?i.remark+' · ':'')+`${fd(v.on)}: ${v.remark}`;const p=S.projects.find(x=>x.id===i.project);log(p.lead,'money',`Payment ${inr(a)} received via ${v.mode} for ${i.id}`);const ow=lead(p.lead).owner;if(ow!==ME.id)USERS.filter(u=>u.role==='owner'&&u.id!==ME.id).forEach(u=>notify(u.id,'lead',p.lead,`Payment of ${inr(a)} received from ${lead(p.lead).company}`));toast(inr(a)+' recorded');if(openQ===i.id)setTimeout(()=>viewInv(i.id),60)});return}
 if(d.bill){const p=S.projects.find(x=>x.id===d.bill);const billed=S.invoices.filter(i=>i.project===p.id).reduce((a,i)=>a+i.amount,0);if(billed>=p.budget){toast('The full contract value is already billed');return}modal('Raise invoice — '+p.name,[{k:'label',l:'Milestone',v:'Milestone payment',r:1,w:1},{k:'amount',l:'Amount (₹)',v:Math.min(p.budget-billed,Math.round(p.budget*.4)),t:'number',r:1},{k:'due',l:'Due date',v:dd(15),t:'date'},{k:'remark',l:'Description / remarks',v:'',t:'area',w:1}],'Raise invoice',v=>{S.invoices.push({id:'INV-'+(++S.seq.I),project:p.id,label:v.label,amount:Math.min(Number(v.amount),p.budget-billed),date:TODAY,due:v.due,paid:0,paidOn:'',remark:v.remark});log(p.lead,'money','Invoice raised — '+v.label);toast('Invoice raised')});return}
 if(d.lead){drawer(d.lead);return}
});
$('#scrim').addEventListener('click',()=>{if($('#modal').classList.contains('on'))closeModal();else closeDrawer()});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
$('#mform').addEventListener('submit',e=>{e.preventDefault();onSubmit&&onSubmit()});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#qview').hidden&&!$('#modal').classList.contains('on')){closeQuote();render()}else if(!$('#menu').hidden)$('#menu').hidden=true;else if($('#modal').classList.contains('on'))closeModal();else closeDrawer()}});
document.addEventListener('input',e=>{
 if(e.target.closest('#qitems')||e.target.id==='m_disc')qRecalc();
 if(e.target.id==='lq'){F.q=e.target.value;render()}
 if(e.target.id==='gq'){F.q=e.target.value;F.stage='all';if(cur()!=='leads')location.hash='leads';else render()}
 if(e.target.dataset.oq){oq=e.target.value;render();return}
 if(e.target.dataset.nq){nq=e.target.value;render();return}
 if(e.target.dataset.xq){XQ[e.target.dataset.xq]=e.target.value;render()}
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='lo'){F.owner=t.value;render()}
 if(t.id==='ls'){F.source=t.value;render()}
 if(t.id==='lsv'){F.service=t.value;render()}
 if(t.id==='lct'){F.city=t.value;render()}
 if(t.id==='lfu'){F.fu=t.value;render()}
 if(t.id==='lsort'){F.sort=t.value;render()}
 if(t.id==='mwho'){mwho=t.value;render()}
 if(t.id==='cvis'){cvis=t.value;render()}
 if(t.id==='fuwho'){fuwho=t.value;render()}
 if(t.id==='arwho'){arWho=t.value;render()}
 if(t.id==='owho'){owho=t.value;render()}
 if(t.id==='ocat'){ocat=t.value;render()}
 if(t.id==='arst'){arSt=t.value;render()}
 if(t.id==='tow'){towner=t.value;render()}
 if(t.id==='adate'){adate=t.value||TODAY;amonth=adate.slice(0,7);render()}
 if(t.id==='fproj'){fproj=t.value;render()}
 if(t.dataset.attset){const u=t.dataset.attset,k=attKey(u,adate);if(!t.value)delete S.att[k];else S.att[k]={...(S.att[k]||{in:'',out:''}),st:t.value};save();toast(um(u).n+': '+(t.value||'cleared')+' on '+fd(adate));render()}
 if(t.id==='m_lead'&&$('#qitems')&&$('#m_gst')&&!/^Edit/.test($('#modal h2,#modal h3')?.textContent||'')){const ll=lead(t.value);if(ll)$('#m_gst').value=ll.nogst?'no':'yes'}
 if((t.id==='m_lead'||t.id==='m_gst')&&$('#qitems'))qRecalc();
 if(t.id==='m_project'&&$('#m_gst')&&!$('#qitems')){const p=S.projects.find(x=>x.id===t.value);if(p)$('#m_gst').value=pNoGst(p)?'no':'yes'}
 if(t.dataset.move){setStage(t.dataset.move,t.value);render()}
 if(t.dataset.ms){const[pid,k]=t.dataset.ms.split(':');const p=S.projects.find(x=>x.id===pid);p.ms[k].d=t.checked;log(p.lead,'flag',`${p.ms[k].n} ${t.checked?'completed':'reopened'} (${progOf(p)}%)`);save();render()}
 if(t.id==='downer'){const l=lead(openLead);l.owner=t.value;log(openLead,'note','Lead owner changed to '+um(t.value).n);if(t.value!==ME.id)notify(t.value,'lead',l.id,`${ME.n} assigned you the lead ${l.company}`);save();render();toast('Lead assigned to '+um(t.value).n)}
 if(t.id==='dnext'){lead(openLead).next=t.value;save();render()}
 if(t.id==='dnexttime'){lead(openLead).nextTime=t.value;save();render()}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='dnote'){e.preventDefault();document.querySelector('[data-act=addNote]').click()}});
let drag=null;
document.addEventListener('dragstart',e=>{const c=e.target.closest?.('[data-deal]');if(c){drag=c.dataset.deal;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',drag)}catch(x){}}});
document.addEventListener('dragover',e=>{const c=e.target.closest?.('[data-col]');if(c&&drag){e.preventDefault();document.querySelectorAll('.col.over').forEach(x=>x!==c&&x.classList.remove('over'));c.classList.add('over')}});
document.addEventListener('drop',e=>{const c=e.target.closest?.('[data-col]');if(c&&drag){e.preventDefault();setStage(drag,c.dataset.col);drag=null;render()}});
document.addEventListener('dragend',()=>{drag=null;document.querySelectorAll('.col.over').forEach(x=>x.classList.remove('over'))});

async function start(){
 try{const r=await api('/api/state');setUsers(r.users);S=r.state;S.att=S.att||{};BASE=snap(S);signIn({...r.me})}
 catch(e){showLogin()}
}
start();
}
