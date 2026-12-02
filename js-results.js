/* Erudite Academy · js-results.js · saving the score, attempt history and the Results screen */
/* history: last 30 attempts with the saved answers, so a student can reopen any attempt later (Home > My history) */
let haL=[],haAll=0,haBz=0;
async function loadHist(){let rows=[];try{for(const c of["quiz,score,total,points,seconds,answers,created_at","quiz,score,total,points,seconds,created_at","quiz,score,total,points,created_at"]){const{data,error}=await sb.from("results").select(c).order("created_at",{ascending:false}).limit(30);if(!error){rows=data||[];break}}}catch(_){rows=[]}const ok=r=>!held((QZ.find(q=>q.id==r.quiz)||{}).hold);hist=rows.slice(0,5).filter(ok);haL=rows.filter(r=>ok(r)&&QZ.some(q=>q.id==r.quiz))}
function haBox(){if(!haL.length)return"";const n=haAll?haL.length:5,rows=haL.slice(0,n).map((r,k)=>{const z=QZ.find(q=>q.id==r.quiz)||{},d=new Date(r.created_at),ds=isNaN(d)?"":d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});return `<button class="hax-r" data-a="haopen" data-k="${k}"><i class="hax-i">${XI('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/>',20)}</i><span class="hax-t"><b>${esc(z.t||"Quiz")}</b><small>${ds}${ds?" · ":""}${+r.score||0}/${+r.total||0} correct${Array.isArray(r.answers)?"":" · score only"}</small></span><em class="hax-m">${Math.round(+r.points||0)} marks</em><span class="hax-c">›</span></button>`}).join("");return `<div class="hax"><small class="hax-n">Tap an attempt to see your corrections</small>${rows}${haL.length>5?`<button class="hax-more" data-a="haall">${haAll?"Show less":"See all ("+haL.length+")"}</button>`:""}</div>`}
async function haOpen(k){const r=haL[k];if(!r||haBz)return;if(!Array.isArray(r.answers)){toast("No corrections were saved for this older attempt");return}haBz=1;
try{await openQ(r.quiz);for(let t=0;t<60&&!(v=="intro"&&cur==r.quiz&&Q.length);t++)await new Promise(x=>setTimeout(x,100));if(!(cur==r.quiz&&Q.length))throw 0;
const a=r.answers;if(a.length!=Q.length||!a.every(x=>x===null||Number.isInteger(x)))throw 1;
const keep=A;A=a.slice();let pt=NaN;try{pt=Math.round(+ptsOf())}catch(_){}if(pt!=Math.round(+r.points)){A=keep;throw 1}
let h=0;try{lbq=cur;lbs="";lbsh=0;await loadAtt();const tt=+new Date(r.created_at);h=att.filter(x=>+new Date(x.created_at)<=tt).length}catch(_){}
if(!h)h=Math.max(1,haL.filter(x=>x.quiz==r.quiz&&+new Date(x.created_at)<=+new Date(r.created_at)).length);
RV=[];FL=[];SV=[];jmp=0;cfm=0;lv=0;ci=0;corJ=0;svst=0;lbFrom="";FIN={q:cur,synced:1,pt,sec:r.seconds==null?null:+r.seconds,at:+new Date(r.created_at),h};v="res";draw()}
catch(e){toast(e===1?"This quiz was changed after you took it, so its corrections can't be shown.":"Could not open this attempt. Check your internet and try again.");if(v=="load"||v=="intro"){v="home";draw()}}
haBz=0}
let svst=0,svid=0;
const svq=[],svh=()=>svst==1?'<span class="sv1">Saving your score…</span>':svst==2?'<span class="sv2">✓ Score saved</span>':'',svshow=()=>{const e=$("#sv");if(e)e.innerHTML=svh()};
async function save(){if(!sb||!me)return;const id=++svid,s=A.filter((a,k)=>a===Q[k].a).length,row={quiz:cur,score:s,total:N,points:Math.round(ptsOf())},secs=TL-left,ans=A.slice(),one=async()=>{try{let r=await sb.from("results").insert({...row,seconds:secs,answers:ans});if(r.error)r=await sb.from("results").insert({...row,seconds:secs});if(r.error)r=await sb.from("results").insert(row);return!r.error}catch(_){return false}},done=()=>{if(id==svid){svst=2;svshow();if(v=="lb"&&FIN&&!FIN.synced)refLb()}};svst=1;svshow();for(const d of[0,1500,4000,9000]){if(d)await new Promise(r=>setTimeout(r,d));if(await one())return done()}if(id==svid){svst=0;svshow()}svq.push(()=>one().then(ok=>{if(ok)done();return ok}))}

/* ---- Results screen (v=="res"): shown right after submitting, before the leaderboard ---- */
function rsltOrd(n){const m=n%100,t=n%10;return n+(m>10&&m<14?"th":t==1?"st":t==2?"nd":t==3?"rd":"th")}
/* attempt number of the exam just finished: same counting as the My Attempts row on the leaderboard */
function rsltAtt(){if(FIN&&FIN.h)return FIN.h;const L=att.map(x=>({pt:+x.points||0,sec:x.seconds==null?null:+x.seconds,at:x.created_at}));if(FIN&&FIN.q==lbq&&!FIN.synced&&!L.some(x=>x.pt==FIN.pt&&x.sec==FIN.sec&&Math.abs(new Date(x.at)-FIN.at)<864e5))L.push(0);return Math.max(1,L.length)}
/* marks-based score = exactly what the leaderboard shows (ptsOf = saved points, totOf = quiz total marks); falls back to plain counts only if marks are unavailable */
function rsltMk(){const c=A.filter((a,k)=>Q[k]&&a===Q[k].a).length;let T=0,pt=0;try{T=+totOf(cur)||0;pt=Math.round(+ptsOf()||0)}catch(_){T=0}return T>0?{mk:1,pt,T,c,p:Math.round(pt/T*100)}:{mk:0,pt:c,T:N,c,p:N?Math.round(c/N*100):0}}
/* marks per subject: asks ptsOf for each subject on its own, and shows nothing unless the subjects add up exactly to the total (never a wrong number) */
function rsltSubs(){if(!QD.subs||QD.subs.length<2)return[];const nm=[];Q.forEach(x=>{if(x&&x.s&&!nm.includes(x.s))nm.push(x.s)});if(nm.length<2)return[];
const keep=A,o=[];let sg=0,sm=0,tot=0,T=0;
try{T=+totOf(cur)||0;tot=+ptsOf();for(const n of nm){A=Q.map((x,k)=>x.s===n?keep[k]:null);const g=+ptsOf();A=Q.map(x=>x.s===n?x.a:null);const m=+ptsOf();o.push({n,g,m,t:Q.filter(x=>x.s===n).length,c:Q.filter((x,k)=>x.s===n&&keep[k]===x.a).length});sg+=g;sm+=m}}catch(_){o.length=0}finally{A=keep}
return o.length&&T>0&&Math.abs(sg-tot)<.5&&Math.abs(sm-T)<.5&&o.every(x=>x.m>0&&isFinite(x.g))?o:[]}
function rsltSj(o){const m=Math.round(o.m),g=Math.round(o.g),q=Math.round(o.g/o.m*100),k=q>=70?"g":q>=40?"a":"r";return `<div class="rsx-sj"><div class="rsx-sjh"><b>${esc(o.n)}</b><span><strong>${g}</strong>/${m}</span></div><div class="rsx-sjb"><div class="f ${k}" style="width:${Math.max(0,Math.min(100,q))}%"></div></div><div class="rsx-sjn">${o.c} of ${o.t} correct · ${q}%</div></div>`}
function rsltShare(){const z=QZ.find(q=>q.id==cur)||{},M=rsltMk(),u=location.href.split("#")[0]+"#"+cur,x="I scored "+M.pt+"/"+M.T+(M.mk?" marks":"")+" ("+M.p+"%) on "+(z.t||"a quiz")+" on Erudite Academy 🏆 Can you beat me?";
if(navigator.share)navigator.share({title:"Erudite Academy",text:x,url:u}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(x+" "+u).then(()=>toast("Result copied"),()=>toast(u));else toast(u)}
function rsltView(){
const z=QZ.find(q=>q.id==cur)||{},M=rsltMk(),S=rsltSubs(),c=M.c,s=A.filter(a=>a===null).length,w=Math.max(0,N-c-s),p=M.p,
b=p>=70?["Great Job","g","#5fe0a4"]:p>=40?["Keep Going","a","#ffcb6b"]:["Needs Work","r","#ff8f8f"],
R=46,C=2*Math.PI*R,t=FIN&&FIN.sec!=null?mT(FIN.sec):"",ic=(d,n)=>XI(d,n||24),
st=(n,l,k)=>`<div class="rsx-st"><b>${n}</b><i class="${k}"></i><span>${l}</span></div>`,
sun=ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',20),
moon=ic('<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',20);
return `<div class="rsx"><div class="rsx-top"><button class="rsx-back" data-a="home">← Back to My Academy</button><h1>Results</h1><button class="rsx-th" data-a="dark" aria-label="Switch theme">${DK?moon:sun}</button></div>
<div class="rsx-hero"><div class="rsx-ring"><svg viewBox="0 0 106 106" aria-hidden="true"><circle class="t" cx="53" cy="53" r="${R}"/><circle class="a" cx="53" cy="53" r="${R}" stroke="${b[2]}" stroke-dasharray="${(C*p/100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 53 53)"/></svg><b>${p}%</b></div>
<div class="rsx-inf"><b class="rsx-sc">${M.pt}/${M.T}</b><span class="rsx-sl">${M.mk?"marks scored":"questions correct"}</span><div class="rsx-ch m">${esc(kindWord(z).toUpperCase())} MODE</div><div class="rsx-ch"><i class="${b[1]}"></i>${b[0]}</div><div class="rsx-r2"><div class="rsx-ch">${rsltOrd(rsltAtt())} Attempt</div>${t?`<div class="rsx-ch">${ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',15)}${t}</div>`:""}</div></div></div>
<div class="rsx-stats">${st(c,"Correct","g")}${st(w,"Wrong","r")}${st(s,"Skipped","a")}</div>
${S.length?`<div class="rsx-sb"><div class="rsx-sbt">Score by subject</div>${S.map(rsltSj).join("")}</div>`:""}
<div class="rsx-sv" id="sv">${svh()}</div>${rsltAtt()>1?'<div class="rsx-sv" style="margin-top:2px">Only your first attempt counts on the leaderboard.</div>':""}
<div class="rsx-bot"><div class="rsx-acts"><button data-a="lb">${ic('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v1a3 3 0 0 0 3 3M16 5h3v1a3 3 0 0 1-3 3M12 13v4M9 20h6M10 17h4"/>')}<span>Leaderboard</span></button><button class="ok" data-a="cor">${ic('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12.2l2.4 2.4 4.6-5"/>')}<span>Corrections</span></button></div>
${rtOk(z)?'<button class="rsx-retry" data-a="start">Retry Same Mode</button>':""}<div class="rsx-r3"><button data-a="rshare">Share My Result</button></div></div></div>`}
