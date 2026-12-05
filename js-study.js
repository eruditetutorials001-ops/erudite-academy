/* Erudite Academy · js-study.js · Study tab: novel chapter list and chapter reader (summary, key events, characters, themes) */
/* Chapter notes come from /novel-1.json … /novel-12.json (one file per chapter, next to index.html). A missing file just shows "on the way". */
const SDY=(()=>{
const BOOK={t:"The Lekki Headmaster",a:"Kabir Alabi Garba",ch:[["Dusk…","5–9"],["The Enticement","10–13"],["Migration Tales","14–18"],["A Case of Visa Denied","19–23"],["Snake in the Roof","24–26"],["Ade as Well as Jide COMES vs. COME","27–33"],["Ritualists","34–40"],["Missions Unaccomplished","41–43"],["Laughing Waterfalls","44–47"],["Passport Pains","48–53"],["Point of No Return","54–58"],["…Dawn","59–63"]]};
const P={bk:'<path d="M15 5l-7 7 7 7"/>',nx:'<path d="M9 5l7 7-7 7"/>',book:'<path d="M12 6.5C10.3 5 7.7 4.2 4 4.2v13c3.7 0 6.3.8 8 2.3 1.7-1.5 4.3-2.3 8-2.3v-13c-3.7 0-6.3.8-8 2.3z"/><path d="M12 6.5v13"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',ev:'<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',who:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',tg:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'};
const num=(k,d)=>{try{const x=localStorage.getItem(k);return x===null?d:+x||0}catch(_){return d}},put=(k,x)=>{try{localStorage.setItem(k,String(x))}catch(_){}};
const S={n:1,d:{},st:{},fs:Math.max(0,Math.min(2,num("ea_sdfs",1))),dk:num("ea_sddk",0)};
const T=x=>esc(x==null?"":String(x)),L=a=>Array.isArray(a)?a:[],ok=()=>typeof stu=="function"&&!!stu();
function load(n){
  if(S.d[n]||S.st[n])return;
  S.st[n]="ld";
  fetch("/novel-"+n+".json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw 404;return r.json()}).then(j=>{if(!j||!Array.isArray(j.summary))throw 0;S.d[n]=j;S.st[n]="ok"})
  .catch(e=>{S.st[n]=(e===404||e===0||e instanceof SyntaxError)?"no":"off"}).then(()=>{if(v=="strd"&&S.n==n)draw(1)})
}
function qz(n){const A=typeof QZ!="undefined"&&Array.isArray(QZ)?QZ:[],re=new RegExp("chapter\\s*0*"+n+"(?!\\d)","i");return A.filter(z=>z&&/lekki/i.test(z.t||"")&&re.test(z.t||""))}
const hdr=(back,ico,t,s,right)=>`<header class="sdy-h"><button class="sdy-bk" data-a="${back}" aria-label="Back">${XI(P.bk,20)}</button>${ico?`<span class="sdy-ic">${XI(ico,20)}</span>`:""}<div class="sdy-tt"><b>${T(t)}</b><small>${T(s)}</small></div>${right||""}</header>`;
function tab(){
  if(!ok())return `<div class="sdy-home"><div class="hh">Study</div><div class="sdy-lk"><span class="sdy-li">${XI(P.lock,26)}</span><b>Study notes are for Erudite students</b><p>The novel summaries are only for students who have an access code.</p></div>${typeof codeBox=="function"?codeBox("Enter your access code to unlock Study."):""}</div>`;
  const nov=`<button class="sdy-bn" data-a="stbook"><span class="sdy-bi">${XI(P.book,24)}</span><span class="sdy-bt"><small>UTME novel</small><b>${T(BOOK.t)}</b><em>${T(BOOK.a)} · ${BOOK.ch.length} chapters</em></span>${XI(P.nx,20)}</button>`;
  if(typeof NT!="undefined")return NT.home(nov);
  return `<div class="sdy-home"><div class="hh">Study</div><p class="sdy-lead">Read the summary first, then test yourself with questions.</p>${nov}</div>`
}
function book(){
  const rows=BOOK.ch.map(([t,p],i)=>`<button class="sdy-r" data-a="stch" data-k="${i+1}"><span class="sdy-n">${i+1}</span><span class="sdy-x"><b>${T(t)}</b><small>Novel pages ${p}</small></span><i>${XI(P.nx,18)}</i></button>`).join("");
  return `<div class="sdy" data-fs="1">${hdr("stup",P.book,BOOK.t,BOOK.a+" · UTME novel")}<div class="sdy-in">Pick a chapter, read the summary, then test yourself on it.</div><div class="sdy-lh">Chapters</div><div class="sdy-ls">${rows}</div></div>`
}
function msg(t,s,btn){return `<div class="sdy-ms"><b>${T(t)}</b><p>${T(s)}</p>${btn||""}</div>`}
function full(d){
  const sm=L(d.summary).map(p=>`<p>${T(p)}</p>`).join(""),ev=L(d.keyEvents).map(x=>`<li><span>${T(x)}</span></li>`).join(""),
  ch=L(d.characters).map(c=>`<div class="sdy-it"><b>${T(c&&c.name)}</b><span>${T(c&&c.note)}</span></div>`).join(""),
  th=L(d.themes).map(c=>`<div class="sdy-it"><b>${T(c&&c.title)}</b><span>${T(c&&c.note)}</span></div>`).join(""),
  sec=(ic,t,h)=>h?`<section class="sdy-s"><div class="sdy-sh">${XI(ic,16)}<span>${t}</span></div>${h}</section>`:"";
  return sec(P.doc,"Summary",`<div class="sdy-tx">${sm}</div>`)+sec(P.ev,"Key events",`<ol class="sdy-ev">${ev}</ol>`)+sec(P.who,"Characters in this chapter",ch)+sec(P.bulb,"Themes",th)
}
function practice(n){
  const z=qz(n),b=z.length?z.map(q=>`<button class="sdy-go" data-a="open" data-q="${T(q.id)}">${XI(P.tg,18)}<span>${z.length==1?"Practise Chapter "+n:T(q.t)}</span></button>`).join(""):`<p class="sdy-no">Questions for this chapter have not been added yet.</p>`;
  return `<div class="sdy-pr"><b>Done reading? Test yourself on Chapter ${n}.</b>${b}</div>`
}
function read(){
  const n=S.n,c=BOOK.ch[n-1]||["",""],d=S.d[n];load(n);const st=S.st[n];
  const body=d?full(d):st=="no"?msg("Notes for this chapter are on the way","Check back soon. You can read the other chapters meanwhile."):st=="off"?msg("Could not load this chapter","Check your connection and try again.",`<button class="sdy-go" data-a="sdre">Try again</button>`):`<div class="sdy-sk"><i></i><i></i><i></i><i></i></div>`;
  const tl=`<div class="sdy-tl"><button class="sdy-z s" data-a="sdfd" aria-label="Smaller text"${S.fs<=0?" disabled":""}>A</button><button class="sdy-z" data-a="sdfu" aria-label="Bigger text"${S.fs>=2?" disabled":""}>A</button><button class="sdy-z" data-a="sddk" aria-label="${S.dk?"Light":"Dark"} mode">${XI(S.dk?P.sun:P.moon,18)}</button></div>`;
  const nav=`<div class="sdy-nx">${n>1?`<button data-a="stch" data-k="${n-1}">${XI(P.bk,16)}<span>Chapter ${n-1}</span></button>`:"<span></span>"}${n<BOOK.ch.length?`<button data-a="stch" data-k="${n+1}"><span>Chapter ${n+1}</span>${XI(P.nx,16)}</button>`:"<span></span>"}</div>`;
  return `<div class="sdy${S.dk?" dk":""}" data-fs="${S.fs}">${hdr("stbk",0,"Chapter "+n,c[0],tl)}<article class="sdy-cd"><div class="sdy-k">Chapter ${n} · Novel pages ${c[1]}</div><h2>${T(c[0])}</h2>${body}</article>${d?practice(n):""}${nav}</div>`
}
function act(a,b){
  if((a=="stbook"||a=="stbk"||a=="stch")&&!ok()){v="study";draw();return 1}
  if(a=="stbook"||a=="stbk"){v="stbook";draw();return 1}
  if(a=="stup"){v="study";draw();return 1}
  if(a=="stch"){const n=+b.dataset.k;if(n>=1&&n<=BOOK.ch.length){S.n=n;v="strd";draw()}return 1}
  if(a=="sdfd"||a=="sdfu"){S.fs=Math.max(0,Math.min(2,S.fs+(a=="sdfu"?1:-1)));put("ea_sdfs",S.fs);draw(1);return 1}
  if(a=="sddk"){S.dk=S.dk?0:1;put("ea_sddk",S.dk);draw(1);return 1}
  if(a=="sdre"){delete S.st[S.n];draw(1);return 1}
  return 0
}
return{tab,book,read,act,S}
})();
