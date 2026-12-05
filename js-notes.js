/* Erudite Academy · js-notes.js · Summary notes in the Study tab: subject cards, topic list, note reader */
/* Topics are listed in /notes/index.json, each note is /notes/<id>.json, figures are /notes/figures/<id>-<fig>.svg */
/* Load after js-study.js and before js-app.js. Draws inside the Study tab (v=="study"); the reader is a full-screen layer. */
const NT=(()=>{
const SUB=[["physics","Physics"],["chemistry","Chemistry"],["biology","Biology"],["mathematics","Mathematics"],["english","English"]],SN=Object.fromEntries(SUB);
const IC={physics:'<circle cx="12" cy="12" r="1.7"/><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/>',chemistry:'<path d="M9.5 3h5M10.5 3v6.2L4.8 18.6A1.6 1.6 0 0 0 6.2 21h11.6a1.6 1.6 0 0 0 1.4-2.4L13.5 9.2V3"/><path d="M7.4 15h9.2"/>',biology:'<path d="M5 19C4.5 10.5 9.5 5 20 4c.5 10.5-5 15.5-15 15z"/><path d="M5 19c3.5-5.5 6.5-8.5 11-11"/>',mathematics:'<path d="M12 4v9M7.5 8.5h9M7.5 19h9"/>',english:'<path d="M12 6.5C10.3 5 7.7 4.2 4 4.2v13c3.7 0 6.3.8 8 2.3 1.7-1.5 4.3-2.3 8-2.3v-13c-3.7 0-6.3.8-8 2.3z"/><path d="M12 6.5v13"/>'};
const I={b:'<path d="M15 5l-7 7 7 7"/>',n:'<path d="M9 5l7 7-7 7"/>',a:'<path d="M5 12h14M13 6l6 6-6 6"/>',ls:'<path d="M5 7h14M5 12h14M5 17h9"/>',i:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',s:'<path d="M18 5H7l6 7-6 7h11"/>',w:'<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.2h.01"/>',ck:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',im:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.8"/><path d="M21 15l-5-5L5 21"/>',bk:'<path d="M7 4h10v16l-5-3.6L7 20z"/>',c0:'<circle cx="12" cy="12" r="9"/>',c1:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'};
const ls=k=>{try{return localStorage.getItem(k)}catch(_){return null}},T=x=>esc(x==null?"":String(x)),L=a=>Array.isArray(a)?a:[];
let IDX=null,IST="",NC={},NS={},sw=ls("ea_nt_sw")=="b"?"b":"n",sub=null,cur=null,need=0,px=0,svT=0,U=null;
/* progress is saved on the phone, one record per account: {p:{id:{p,m,s,n,t}},last:id} */
const st=()=>{const k="ea_nt:"+(me&&me.id||"");if(!U||U.k!=k){let d={};try{d=JSON.parse(ls(k)||"{}")||{}}catch(_){}U={k,d}}return U.d},
sv=()=>{if(!U)return;clearTimeout(svT);svT=0;try{localStorage.setItem(U.k,JSON.stringify(U.d))}catch(_){}},
SET=()=>{let o={};try{o=JSON.parse(ls("ea_nt_set")||"{}")||{}}catch(_){}return{dk:o.dk?1:0,fs:Math.min(20,Math.max(14,+o.fs||16))}},
ent=id=>IDX&&IDX.find(x=>x.id==id),
prog=id=>(st().p||{})[id]||{};
const isr=id=>L(st().r).includes(id),isb=id=>L(st().b).includes(id),
nxt=id=>{const e=ent(id);if(!e)return null;const A=IDX.filter(x=>x.subject==e.subject);return A[A.findIndex(x=>x.id==id)+1]||null},
mkh=on=>XI(on?I.c1:I.c0,20)+(on?"Marked as read":"Mark as read");
async function loadIdx(force){
  if(IST=="ld"||(IST=="ok"&&!force))return;IST="ld";
  try{const r=await fetch("/notes/index.json",{cache:"no-cache"});if(r.status==404){IDX=[];IST="ok";return}if(!r.ok)throw 0;const j=await r.json(),a=Array.isArray(j)?j:j&&j.notes;if(!Array.isArray(a))throw 0;
    IDX=a.filter(x=>x&&typeof x.id=="string"&&SN[x.subject]).map(x=>({...x,topic_no:+x.topic_no||0})).sort((x,y)=>x.topic_no-y.topic_no);IST="ok"}
  catch(_){IST="off"}
}
function loadNote(id){
  if(NC[id]||NS[id]=="ld")return;NS[id]="ld";
  fetch("/notes/"+encodeURIComponent(id)+".json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(j=>{if(!j||!Array.isArray(j.sections))throw 0;NC[id]=j;NS[id]="ok"})
  .catch(e=>{NS[id]=(e===404||e===0||e instanceof SyntaxError)?"no":"off"}).then(()=>{if(v=="study"&&cur==id)draw(1)})
}
/* text: escaped first, then _{sub} ^{sup} **bold** */
const fm=s=>T(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/_\{(.*?)\}/g,"<sub>$1</sub>").replace(/\^\{(.*?)\}/g,"<sup>$1</sup>");
const unp=x=>{if(x[0]=="("&&x.slice(-1)==")"){let d=0;for(let i=0;i<x.length;i++){if(x[i]=="(")d++;else if(x[i]==")"){d--;if(!d&&i<x.length-1)return x}}return x.slice(1,-1)}return x};
function frac(e){const s=String(e||""),q=s.indexOf("=");if(q<0)return null;const rh=s.slice(q+1).trim();let d=0,n=0,c=-1;
  for(let i=0;i<rh.length;i++){const ch=rh[i];if("({[".includes(ch))d++;else if(")}]".includes(ch))d--;else if(ch=="/"&&!d){n++;c=i}}
  if(n!=1)return null;const a=unp(rh.slice(0,c).trim()),b=unp(rh.slice(c+1).trim());if(!a||!b)return null;
  return fm(s.slice(0,q+1))+' <span class="nt-fr"><span>'+fm(a)+"</span><span>"+fm(b)+"</span></span>"}
const words=j=>{const t=[],add=x=>{if(typeof x=="string")t.push(x);else if(Array.isArray(x))x.forEach(add)};
  L(j.sections).forEach(s=>{t.push(s&&s.heading||"");L(s&&s.blocks).forEach(b=>{if(!b)return;["text","name","expr","unit","q","ans","items","where","steps","head"].forEach(f=>add(b[f]));L(b.rows).forEach(add)})});add(j.recap);
  return t.join(" ").split(/\s+/).filter(Boolean).length},
mins=j=>Math.max(1,Math.round(words(j)/180));
const msg=(t,s,b)=>`<div class="nt-ms"><b>${T(t)}</b><p>${T(s)}</p>${b||""}</div>`;
function blk(b,id){
  if(!b||typeof b!="object")return"";
  const co=(c,ic,lb,tx)=>`<div class="nt-co ${c}"><div class="nt-ct">${XI(ic,18)}</div><div><div class="nt-lb">${lb}</div>${tx}</div></div>`,tx=x=>`<div class="nt-tx">${fm(x)}</div>`;
  switch(b.t){
    case"p":return`<p class="nt-p">${fm(b.text)}</p>`;
    case"list":return`<ul class="nt-ul">${L(b.items).map(x=>`<li>${fm(x)}</li>`).join("")}</ul>`;
    case"key":return co("k",I.i,"Key point",tx(b.text));
    case"trap":return co("t",I.w,"Exam trap",tx(b.text));
    case"remember":return co("m",I.ck,"Remember",tx(b.text));
    case"formula":return co("f",I.s,"Formula"+(b.name?" · "+T(b.name):""),`<div class="nt-fn">${frac(b.expr)||fm(b.expr)}</div>${L(b.where).length?`<ul class="nt-wh">${L(b.where).map(w=>`<li>${fm(w)}</li>`).join("")}</ul>`:""}${b.unit?`<span class="nt-un">Unit: ${fm(b.unit)}</span>`:""}`);
    case"example":return`<div class="nt-eg"><div class="nt-eh">Worked example</div><div class="nt-eq">${fm(b.q)}</div><ol class="nt-es">${L(b.steps).map(x=>`<li>${fm(x)}</li>`).join("")}</ol>${b.ans?`<div class="nt-ea">Answer: ${fm(b.ans)}</div>`:""}</div>`;
    case"table":{const h=L(b.head);return`<div class="nt-tw"><table>${h.length?`<thead><tr>${h.map(x=>`<th>${fm(x)}</th>`).join("")}</tr></thead>`:""}<tbody>${L(b.rows).map(r=>`<tr>${L(r).map(c=>`<td>${fm(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
    case"figure":return`<div class="nt-fg"><div class="nt-fi"><img src="/notes/figures/${encodeURIComponent(id)}-${encodeURIComponent(b.id||"")}.svg" alt="${T(b.caption)}" loading="lazy" onerror="NT.fe(this)"></div><div class="nt-fc"><span>${T(b.caption)}</span></div></div>`;
  }
  return""}
const sec=(s,i,id)=>`<section class="nt-sec" id="nts${i}"><div class="nt-h2"><span class="nt-n">${i+1}</span><h2>${fm(s&&s.heading)}</h2></div>${L(s&&s.blocks).map(b=>blk(b,id)).join("")}</section>`,
recap=(j,i)=>L(j.recap).length?`<section class="nt-sec" id="nts${i}"><div class="nt-h2"><span class="nt-n">${XI(I.ck,18)}</span><h2>Recap</h2></div><div class="nt-rc"><ul class="nt-ul">${L(j.recap).map(x=>`<li>${fm(x)}</li>`).join("")}</ul></div></section>`:"";
const endb=(e,id)=>{const rd=isr(id),n=nxt(id);return`<div class="nt-end"><button class="nt-mk${rd?" on":""}" id="ntmk" data-a="ntmk" aria-pressed="${rd}">${mkh(rd)}</button>${n?`<button class="nt-nx" data-a="ntnt" data-q="${T(n.id)}"><span><small>Next topic</small><b>${T(n.short_title||n.title)}</b></span>${XI(I.n,20)}</button>`:`<button class="nt-nx" data-a="ntls"><span><b>Back to ${SN[e.subject]} topics</b></span>${XI(I.ls,20)}</button>`}</div>`},
aas=S=>`<div class="nt-ov" id="ntaa"><div class="nt-ss"><h3>Reading settings</h3><div class="nt-row c"><span>Text size</span><div class="nt-seg">${[[14,"Small"],[16,"Normal"],[18,"Large"],[20,"Huge"]].map(x=>`<button class="${S.fs==x[0]?"on":""}" data-a="ntfs" data-q="${x[0]}" aria-label="${x[1]}" style="font-size:${x[0]-1}px">A</button>`).join("")}</div></div><div class="nt-row c"><span>Theme</span><div class="nt-seg">${[[0,"Light"],[1,"Dark"]].map(x=>`<button class="${(S.dk?1:0)==x[0]?"on":""}" data-a="ntth" data-q="${x[0]}">${x[1]}</button>`).join("")}</div></div></div></div>`;
function reader(){
  const e=ent(cur);if(!e)return"";
  const j=NC[cur],S=SET(),s=e.subject,tt=String(j&&j.short_title||e.short_title||j&&j.title||e.title||""),tz=tt.length<=22?25:tt.length<=27?22:tt.length<=34?20:18,secs=j?L(j.sections):[],heads=secs.map(x=>x&&x.heading||"").concat(j&&L(j.recap).length?["Recap"]:[]);
  const body=j?secs.map((x,i)=>sec(x,i,cur)).join("")+recap(j,secs.length)+endb(e,cur):NS[cur]=="no"?msg("This note is on the way","Check back soon. You can read the other topics meanwhile."):NS[cur]=="off"?msg("Could not load this note","Check your connection and try again.",'<button class="nt-rt" data-a="ntrn">Try again</button>'):'<div class="sk" style="height:26px;width:60%;margin:4px 0 16px"></div><div class="sk" style="height:90px;margin-bottom:12px"></div><div class="sk" style="height:90px;margin-bottom:12px"></div><div class="sk" style="height:90px"></div>';
  return`<div class="nt-rd${S.dk?" dk":""}" data-s="${s}" style="--nfs:${S.fs}px"><div class="nt-sc" id="ntsc"><div class="nt-top"><button class="nt-ib" data-a="ntclose" aria-label="Back">${XI(I.b,22)}</button><span class="sp"></span><button class="nt-ib nt-bm${isb(cur)?" on":""}" data-a="ntbm" aria-label="Bookmark" aria-pressed="${isb(cur)}">${XI(I.bk,22)}</button><button class="nt-ib aa" data-a="ntaa" aria-label="Text size and theme">Aa</button><div class="nt-pg" style="--p:0%"><i></i></div></div><header class="nt-hd"><div class="nt-ey">${SN[s]} · Topic ${e.topic_no||(j&&j.topic_no)||""}${j?" · "+mins(j)+" min read":""}</div><h1 class="nt-tt" style="font-size:${tz}px">${T(tt)}</h1>${j&&j.subtitle?`<p class="nt-sbt">${T(j.subtitle)}</p>`:""}</header><div class="nt-sh">${body}</div></div>${j?`<div class="nt-bar"><button class="nt-bs" data-a="ntsheet">${XI(I.ls,18)}Sections</button><button class="nt-bb" id="ntnx" data-a="ntnext">Next section →</button></div><div class="nt-ov" id="ntov"><div class="nt-ss"><h3>Sections</h3>${heads.map((h,i)=>`<button class="nt-si" data-a="ntsec" data-q="${i}"><i>${i+1}</i><span>${fm(h)}</span></button>`).join("")}</div></div>`:""}${aas(S)}</div>`}
/* ---- Study home and topic list ---- */
function card(k,w){
  const A=IDX.filter(x=>x.subject==k),m=A.length,R=st().r||[],rd=A.filter(x=>R.includes(x.id)).length,bg=A.filter(x=>prog(x.id).m>.01).length,
  chip=!m?"Coming soon":rd==m?"All read":rd?rd+" of "+m+" read":bg?"In progress":"Not started";
  return`<button class="nt-sb${w?" w":""}" data-s="${k}" data-a="ntsub" data-q="${k}"><span class="nt-ic">${XI(IC[k],24)}</span><div><b>${SN[k]}</b><em>${m?m+" topic"+(m>1?"s":""):"No topics yet"}</em></div><span class="nt-wm">${XI(IC[k],w?72:88)}</span><span class="nt-ch${m&&rd==m?" ok":""}">${chip}</span></button>`}
function cont(){
  const d=st(),id=d.last,e=ent(id),p=prog(id);
  if(!e||!p.n||p.m>=.97||L(d.r).includes(id))return"";
  return`<button class="nt-cc" data-s="${e.subject}" data-a="ntopen" data-q="${T(id)}"><span class="nt-ic">${XI(IC[e.subject],24)}</span><div><small>Continue reading</small><b>${T(e.short_title||e.title)}</b><em>${SN[e.subject]} · Section ${Math.min(p.n,p.s+1)} of ${p.n}</em></div><span class="nt-go">${XI(I.a,20)}</span></button>`}
function main(nov){
  const c=sw=="n"&&IST=="ok"?cont():"",
  hero=`<div class="nt-hero${c?" ov":""}"><small>UTME · Study</small><h2>Study</h2><div class="nt-sw"><button class="${sw=="n"?"on":""}" data-a="ntsw" data-q="n">Summary notes</button><button class="${sw=="b"?"on":""}" data-a="ntsw" data-q="b">The Lekki Headmaster</button></div></div>`;
  if(sw=="b")return`<div class="nt-home">${hero}${nov}</div>`;
  const g=IST=="ok"?`<div class="nt-grid">${SUB.map((x,i)=>card(x[0],i==4)).join("")}</div>`:IST=="off"?msg("Could not load the notes","Check your connection and try again.",'<button class="nt-rt" data-a="ntre">Try again</button>'):`<div class="nt-grid">${SUB.map((_,i)=>`<div class="sk" style="height:${i==4?84:128}px${i==4?";grid-column:span 2":""}"></div>`).join("")}</div>`;
  return`<div class="nt-home">${hero}${c}<h3 class="nt-hs">Subjects</h3>${g}</div>`}
function list(k){
  const A=IST=="ok"?IDX.filter(x=>x.subject==k):[],bg=A.filter(x=>prog(x.id).m>.01).length,R=st().r||[],
  rows=A.map((x,i)=>{const p=prog(x.id),r=R.includes(x.id),s=r?"Read":p.m>=.97?"Reached the end":p.m>.01?"In progress · "+Math.round(p.m*100)+"%":"Not started";
    return`<button class="nt-ti${r?" rd":""}" data-a="ntopen" data-q="${T(x.id)}"><span class="nt-tn">${x.topic_no||i+1}</span><div><b>${T(x.short_title||x.title)}</b><em>${s}</em></div>${isb(x.id)?`<span class="nt-bk">${XI(I.bk,16)}</span>`:""}${XI(I.n,18)}</button>`}).join("");
  return`<div class="nt-list" data-s="${k}"><div class="nt-lh"><div class="r"><button class="nt-ib" data-a="ntback" aria-label="Back">${XI(I.b,22)}</button><h2>${SN[k]}</h2><span class="nt-ic">${XI(IC[k],22)}</span></div><small>${A.length?A.length+" topic"+(A.length>1?"s":"")+(bg?" · "+bg+" started":""):"No topics yet"}</small></div>${rows||msg("Notes are on the way","Topics for this subject will appear here soon.")}</div>`}
function home(nov){
  if(!IST)loadIdx().then(()=>{if(v=="study")draw(1)});
  if(cur){loadNote(cur);setTimeout(setup,0)}
  return(sub&&sw=="n"?list(sub):main(nov))+(cur?reader():"")}
/* ---- reader behaviour (no redraw while reading, so the scroll place is kept) ---- */
const lm=sc=>sc.getBoundingClientRect().top+(sc.querySelector(".nt-top")||{offsetHeight:0}).offsetHeight+30;
function tick(){
  const sc=$("#ntsc");if(!sc||!cur)return;
  const mx=Math.max(0,sc.scrollHeight-sc.clientHeight),p=mx>0?Math.min(1,sc.scrollTop/mx):0,end=mx>0&&sc.scrollTop>=mx-3;px=sc.scrollTop;
  const pg=sc.querySelector(".nt-pg");if(pg)pg.style.setProperty("--p",(p*100).toFixed(1)+"%");
  const S=[...sc.querySelectorAll(".nt-sec")];if(!S.length)return;
  const li=lm(sc);let k=0;S.forEach((s,i)=>{if(s.getBoundingClientRect().top<=li)k=i});if(end)k=S.length-1;
  const nx=$("#ntnx");if(nx)nx.textContent=S.findIndex(s=>s.getBoundingClientRect().top>li+2)>=0&&!end?"Next section →":end||mx<=3?"Back to top ↑":"Finish ↓";
  document.querySelectorAll(".nt-si").forEach((b,i)=>b.classList.toggle("on",i==k));
  const d=st(),P=d.p||(d.p={}),o=P[cur];if(p>.005||o){P[cur]={p:+p.toFixed(3),m:+Math.max(p,o&&o.m||0).toFixed(3),s:k,n:S.length,t:Date.now()};d.last=cur;if(!svT)svT=setTimeout(sv,700)}}
function setup(){
  const sc=$("#ntsc");if(!sc||!cur)return;
  sc.onscroll=tick;document.querySelectorAll(".nt-ov").forEach(ov=>{ov.onclick=e=>{if(e.target===ov)ov.classList.remove("on")}});
  if(NC[cur]&&need!=null){const mx=sc.scrollHeight-sc.clientHeight;sc.scrollTop=need*Math.max(0,mx);need=null}else if(px)sc.scrollTop=px;
  tick()}
function sheet(o,id){const ov=$(id||"#ntov");if(ov)ov.classList.toggle("on",o==null?!ov.classList.contains("on"):!!o)}
/* Aa: text size + light/dark, saved in ea_nt_set and applied live (no redraw, the scroll place is kept) */
function aset(k,x){
  const o={...SET(),[k]:x};try{localStorage.setItem("ea_nt_set",JSON.stringify(o))}catch(_){}
  const r=$(".nt-rd"),sc=$("#ntsc");if(!r||!sc)return;
  const m0=Math.max(0,sc.scrollHeight-sc.clientHeight),f=m0?sc.scrollTop/m0:0;
  r.classList.toggle("dk",!!o.dk);r.style.setProperty("--nfs",o.fs+"px");
  r.querySelectorAll("#ntaa .nt-seg button").forEach(b=>b.classList.toggle("on",b.dataset.a=="ntfs"?+b.dataset.q==o.fs:(+b.dataset.q)==(o.dk?1:0)));
  if(k=="fs")sc.scrollTop=f*Math.max(0,sc.scrollHeight-sc.clientHeight);
  tick()}
/* bookmark and read marks live in the account record: b = [ids], r = [ids] */
function bm(){const d=st(),B=L(d.b),i=B.indexOf(cur),on=i<0;if(on)B.push(cur);else B.splice(i,1);d.b=B;sv();
  const b=$(".nt-bm");if(b){b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)}}
function mark(){const d=st(),R=L(d.r),i=R.indexOf(cur),on=i<0;if(on)R.push(cur);else R.splice(i,1);d.r=R;sv();
  const b=$("#ntmk");if(b){b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.innerHTML=mkh(on)}}
function go(i){const sc=$("#ntsc"),s=$("#nts"+i);if(!sc||!s)return;const tb=(sc.querySelector(".nt-top")||{offsetHeight:0}).offsetHeight;sc.scrollTo({top:Math.max(0,s.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-tb-10),behavior:"smooth"})}
function next(){const sc=$("#ntsc");if(!sc)return;const S=[...sc.querySelectorAll(".nt-sec")],li=lm(sc),mx=sc.scrollHeight-sc.clientHeight,t=S.findIndex(s=>s.getBoundingClientRect().top>li+2);
  if(mx<=3||sc.scrollTop>=mx-3)sc.scrollTo({top:0,behavior:"smooth"});else if(t<0)sc.scrollTo({top:mx,behavior:"smooth"});else go(t)}
function close(){sv();cur=null;px=0;draw(1)}
function open(id){
  if(!ent(id))return;cur=id;px=0;const p=prog(id);need=p.p>.02&&p.m<.97?p.p:0;loadNote(id);draw(1)}
function act(a,b){
  if(!/^nt/.test(a)){if(cur||sub){cur=null;sub=null;px=0}return 0}
  if(typeof stu=="function"&&!stu())return 1;
  const q=b.dataset.q;
  if(a=="ntsw"){sw=q=="b"?"b":"n";sub=null;try{localStorage.setItem("ea_nt_sw",sw)}catch(_){}draw(1)}
  else if(a=="ntsub"){if(SN[q]){sub=q;draw()}}
  else if(a=="ntback"){sub=null;draw()}
  else if(a=="ntopen")open(q);
  else if(a=="ntclose")close();
  else if(a=="ntsheet")sheet();
  else if(a=="ntsec"){sheet(0);go(+q)}
  else if(a=="ntnext")next();
  else if(a=="ntaa")sheet(null,"#ntaa");
  else if(a=="ntfs")aset("fs",Math.min(20,Math.max(14,+q||16)));
  else if(a=="ntth")aset("dk",+q?1:0);
  else if(a=="ntbm")bm();
  else if(a=="ntmk")mark();
  else if(a=="ntnt"){const n=ent(q);if(n){sv();sub=n.subject;open(q)}}
  else if(a=="ntls"){const e=ent(cur);if(e)sub=e.subject;close()}
  else if(a=="ntre"){IST="";IDX=null;draw(1)}
  else if(a=="ntrn"){delete NS[cur];draw(1)}
  return 1}
/* phone back button: close the sheet, then the reader, then the topic list; false = let the app handle it */
function back(){
  if(v!="study")return false;
  const ov=[...document.querySelectorAll(".nt-ov.on")];if(ov.length){ov.forEach(o=>o.classList.remove("on"));return true}
  if(cur){close();return true}
  if(sub){sub=null;draw();return true}
  return false}
const fe=i=>{const w=i.parentNode;w.classList.add("ph");w.innerHTML=XI(I.im,24)+"<span>Diagram coming soon</span>"};
window.addEventListener("pagehide",sv);document.addEventListener("visibilitychange",()=>{if(document.hidden)sv()});
return{home,act,back,fe}
})();
