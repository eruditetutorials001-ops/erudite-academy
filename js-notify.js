/* Erudite Academy · js-notify.js · bell count, Notifications page, Notification Preferences page */
const NF=(()=>{
const CAT={classes:["Classes","Class times and changes"],quizzes:["Quizzes","New quizzes and reminders"],results:["Results","Scores and leaderboard updates"],announcements:["Announcements","News from your tutors"]},
I={bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',back:'<path d="M15 5l-7 7 7 7"/>',set:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',classes:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',quizzes:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',results:'<path d="M6 20V11M12 20V5M18 20v-7"/>',announcements:'<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'};
let U=null,L=null,P=null,tab="all",bad=0,pbad=0,from="notif",uid="",last=0,PH={s:"chk",e:""},PE="",PEND=/[?&]ean=1/.test(location.search)?Date.now():0;
/* public push key (the private half lives only in Supabase) */
const VAPID="BBFO5GhQbr5nsM1yhawHNv4i24nJ9bhk3f7Sm_nZg03ta58sjBc20mhm291mEQL0Xb2jeNXI6ZJMM5LTWj6OuHU";
const ic=(k,z)=>XI(I[k],z||22),
ago=t=>{const s=(Date.now()-new Date(t))/1e3;if(isNaN(s))return"";if(s<60)return"Just now";if(s<3600)return Math.floor(s/60)+" min ago";if(s<86400)return Math.floor(s/3600)+" h ago";if(s<172800)return"Yesterday";if(s<604800)return Math.floor(s/86400)+" days ago";return new Date(t).toLocaleDateString(undefined,{day:"numeric",month:"short"})},
unreadN=()=>L?L.filter(x=>!x.r).length:0,
bell=()=>`<button class="zav zlo nbell" data-a="nopen" aria-label="${U>0?"Notifications, "+U+" unread":"Notifications"}">${ic("bell",20)}${U>0?`<i class="nb">${U>99?"99+":U}</i>`:""}</button>`,
hdr=(t,back,right)=>`<div class="nh"><button class="nib" data-a="${back}" aria-label="Back">${ic("back",22)}</button><h1>${t}</h1>${right||'<span class="nbs"></span>'}</div>`,
empty=(t,p)=>`<div class="nem"><i>${ic("bell",36)}</i><b>${t}</b><p>${p}</p></div>`,
card=x=>{const c=CAT[x.c]?x.c:"announcements";return `<button class="nci${x.r?"":" un"}" data-a="nitem" data-q="${esc(x.id)}"><i class="nic">${ic(c,20)}</i><span class="nct"><b>${esc(x.t)}</b><em>${esc(x.b)}</em><small>${ago(x.at)} · ${CAT[c][0]}</small></span>${x.r?"":'<u class="ndt"></u>'}</button>`},
page=()=>{const n=unreadN(),list=!L?[]:tab=="u"?L.filter(x=>!x.r):L;let body;
if(!L&&bad)body=`<div class="nem"><i>${ic("bell",36)}</i><b>Couldn’t load notifications</b><p>Check your internet connection and try again.</p><button class="nbt nbs2" data-a="nreload">Try again</button></div>`;
else if(!L)body='<p class="nld">Loading…</p>';
else if(!list.length)body=tab=="u"&&L.length?empty("You’re all caught up","You have no unread notifications."):empty("No notifications yet","When your tutors send an update, it will show up here.");
else body=list.map(card).join("");
return `<div class="np">${hdr("Notifications","tab0",`<button class="nib" data-a="nprefs" aria-label="Notification preferences">${ic("set",20)}</button>`)}<div class="ntb"><button class="${tab=="all"?"on":""}" data-a="ntab" data-q="all">All</button><button class="${tab=="u"?"on":""}" data-a="ntab" data-q="u">Unread${n>0?`<i>${n}</i>`:""}</button></div>${n>0?`<div class="nmr"><span>${n} unread</span><button class="nma" data-a="nall">Mark all as read</button></div>`:""}${body}</div>`},
phoneCard=()=>{const s=PH.s,H=t=>`<p class="nhint">${t}</p>`,B=(l,a,c,d)=>`<button class="nbt${c?" "+c:""}"${a?` data-a="${a}"`:""}${d?" disabled":""}>${l}</button>`,T="Turn on phone notifications";let x;
if(s=="on")x=`<p class="nst">Phone notifications are on for this phone.</p>`+B("Turn off phone notifications","phoff","nbo")+(isAdmin?B("Send a test to this phone","phtest","nbo"):"")+(PH.e?H(PH.e):"");
else if(s=="work")x=B("Please wait…","",0,1);
else if(s=="chk")x=B("Checking…","",0,1);
else if(s=="denied")x=B(T,"",0,1)+H("Notifications are blocked for this app on your phone. Open your phone’s Settings, allow notifications for Erudite Academy (or for Chrome), then come back here.");
else if(s=="ios")x=B(T,"",0,1)+H("On iPhone, first tap Share, then Add to Home Screen. Open Erudite Academy from your Home Screen and come back here. This needs iOS 16.4 or newer.");
else if(s=="no")x=B(T,"",0,1)+H("This browser can’t show phone notifications. Try Chrome on Android, or add the app to your Home Screen.");
else x=B(T,"phon")+(PH.e?H(PH.e):"");
return `<div class="pc"><b>Phone notifications</b><p>Get alerts on your phone, even when the app is closed.</p>${x}</div>`},
prefsPage=()=>`<div class="np">${hdr("Preferences","nback")}<div class="pc"><b>Categories</b><p>Choose which updates you want to receive.</p>${Object.keys(CAT).map(k=>{const on=!(P&&P[k]===false);return `<div class="pr"><div><b>${CAT[k][0]}</b><small>${CAT[k][1]}</small></div><button class="sw${on?" on":""}${P?"":" ld"}" role="switch" aria-checked="${on}" aria-label="${CAT[k][0]}" data-a="ncat" data-q="${k}"${P?"":" disabled"}></button></div>`}).join("")}${pbad?'<p class="nhint">Couldn’t load your settings. <button class="nma" data-a="npretry">Try again</button></p>':""}</div>${phoneCard()}</div>`;
function badge(){document.querySelectorAll(".nbell").forEach(b=>{const o=b.querySelector(".nb");if(o)o.remove();if(U>0){const i=document.createElement("i");i.className="nb";i.textContent=U>99?"99+":String(U);b.appendChild(i)}b.setAttribute("aria-label",U>0?"Notifications, "+U+" unread":"Notifications")})}
async function count(){if(!sb||!me)return;try{const r=await sb.from("notification_recipients").select("notification_id",{count:"exact",head:true}).is("read_at",null);if(!r.error&&typeof r.count=="number"){U=r.count;badge()}}catch(_){}}
async function fetchList(){if(!sb||!me)return;try{const r=await sb.from("notification_recipients").select("read_at,notifications(id,title,body,category,link,created_at)").limit(500);if(r.error||!r.data){bad=1;return}bad=0;const rows=r.data.filter(x=>x.notifications).map(x=>({id:x.notifications.id,t:x.notifications.title,b:x.notifications.body,c:x.notifications.category,k:x.notifications.link,at:x.notifications.created_at,r:x.read_at}));rows.sort((a,b)=>a.at<b.at?1:a.at>b.at?-1:0);L=rows;U=unreadN()}catch(_){bad=1}}
const reload=()=>fetchList().then(()=>{if(v=="notif")draw(1)});
async function markOne(x){if(x.r)return;x.r=new Date().toISOString();U=Math.max(0,(U||0)-1);let ok=false;try{const r=await sb.from("notification_recipients").update({read_at:x.r}).eq("notification_id",x.id).is("read_at",null);ok=!r.error}catch(_){}if(!ok){x.r=null;U=(U||0)+1;if(v=="notif")draw(1);toast("Couldn’t update. Check your internet.")}}
async function markAll(){const had=(L||[]).filter(x=>!x.r);if(!had.length)return;const t=new Date().toISOString();had.forEach(x=>x.r=t);U=0;draw(1);let ok=false;try{const r=await sb.from("notification_recipients").update({read_at:t}).eq("user_id",me.id).is("read_at",null);ok=!r.error}catch(_){}if(!ok){had.forEach(x=>x.r=null);U=had.length;if(v=="notif")draw(1);toast("Couldn’t update. Check your internet.")}}
function go(k){if(!k)return;if(k.startsWith("tab:")){const w=k.slice(4);if(TABS.includes(w)){history.replaceState(null,"",location.pathname+location.search);(w=="home"&&typeof loadHist=="function"?loadHist():Promise.resolve()).then(()=>{v=w;draw()})}}else if(k.startsWith("quiz:")){const id=k.slice(5),q=QZ.find(z=>z.id==id);if(!q||(q.acc=="hidden"&&!isAdmin))return toast("That quiz isn’t available right now.");if(typeof openQ=="function")openQ(id)}}
async function loadPrefs(){if(!sb||!me)return;pbad=0;try{const r=await sb.from("notification_prefs").select("cats").maybeSingle();if(r.error)throw 0;P=Object.assign({classes:true,quizzes:true,results:true,announcements:true},r.data&&r.data.cats||{})}catch(_){pbad=1}if(v=="nprefs")draw(1)}
async function flip(k){if(!P)return toast(pbad?"Couldn’t load your settings. Try again.":"Loading…");const was=P[k]!==false;P={...P,[k]:!was};draw(1);let ok=false;try{const r=await sb.from("notification_prefs").upsert({user_id:me.id,cats:P,updated_at:new Date().toISOString()},{onConflict:"user_id"});ok=!r.error}catch(_){}if(!ok){P={...P,[k]:was};if(v=="nprefs")draw(1);toast("Couldn’t save. Check your internet.")}}
function bootN(){if(!sb||!me)return;if(uid!=me.id){uid=me.id;U=null;L=null;P=null;last=0;PH={s:"chk",e:""};phChk()}if(PEND)setTimeout(deep,150);if(Date.now()-last<30000)return;last=Date.now();count()}
/* phone notifications (Web Push): check state, turn on, turn off, admin test, open from a tapped notification */
const u8=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";return Uint8Array.from(atob(s),c=>c.charCodeAt(0))},
tmo=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error("timeout")),ms))]),
phReg=()=>tmo(navigator.serviceWorker.ready,5000),
phRedraw=()=>{if(v=="nprefs")draw(1)},
sameKey=s=>{try{return btoa(String.fromCharCode(...new Uint8Array(s.options.applicationServerKey))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")==VAPID}catch(_){return false}};
async function phSave(sub){const j=sub.toJSON();if(!j.keys)return false;const r=await sb.rpc("save_push_subscription",{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_ua:navigator.userAgent.slice(0,200)});if(r.error)return false;try{localStorage.setItem("ea_pu",me.id)}catch(_){}PE=j.endpoint;return true}
async function phChk(){if(!me||!sb||PH.s=="work")return;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1),sa=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
if(!("serviceWorker" in navigator)||!("PushManager" in window)||!("Notification" in window)){PH.s=ios&&!sa?"ios":"no";return phRedraw()}
if(Notification.permission=="denied"){PH.s="denied";return phRedraw()}
let s="off";
try{const sub=await(await phReg()).pushManager.getSubscription();
if(sub&&Notification.permission=="granted"){PE=sub.endpoint;const r=await sb.from("push_subscriptions").select("endpoint").eq("endpoint",sub.endpoint).maybeSingle();
if(r.data)s="on";else if(!r.error&&localStorage.getItem("ea_pu")==me.id&&await phSave(sub))s="on"}}catch(_){}
if(PH.s!="work"){PH.s=s;phRedraw()}}
async function phOn(){if(PH.s=="work")return;PH.s="work";PH.e="";phRedraw();
try{const p=await Notification.requestPermission();
if(p!="granted"){PH.s=p=="denied"?"denied":"off";PH.e=p=="denied"?"":"Permission wasn’t given, so nothing was turned on.";return phRedraw()}
const reg=await phReg();let sub=await reg.pushManager.getSubscription();
if(sub&&!sameKey(sub)){await sub.unsubscribe();sub=null}
if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(VAPID)});
if(!(await phSave(sub)))throw 0;
PH.s="on";phRedraw();toast("Phone notifications are on ✓")}
catch(_){PH.s="off";PH.e="Couldn’t turn on phone notifications. Check your internet and try again.";phRedraw()}}
async function phOff(){if(PH.s=="work")return;PH.s="work";PH.e="";phRedraw();
try{const sub=await(await phReg()).pushManager.getSubscription();
if(sub){const r=await sb.rpc("remove_push_endpoint",{p_endpoint:sub.endpoint});if(r.error)throw 0;await sub.unsubscribe()}
try{localStorage.removeItem("ea_pu")}catch(_){}
PH.s="off";phRedraw();toast("Phone notifications turned off")}
catch(_){PH.s="on";PH.e="Couldn’t turn off. Check your internet and try again.";phRedraw()}}
async function phTest(){if(PH.s!="on")return;toast("Sending test…");
try{const r=await sb.functions.invoke("send-push",{body:{action:"test"}});
if(r.error){let m="";try{m=(await r.error.context.json()).error}catch(_){}throw new Error(m||"The push function isn’t set up yet.")}
const n=(r.data&&r.data.sent)|0;toast(n>0?"Test sent. It should show up in a few seconds.":"No phone found. Turn notifications on first.",3200)}
catch(e){toast(e.message||"Couldn’t send the test.",5000)}}
/* when this person signs out, stop sending to this phone (it is re-linked on their next login) */
async function phLogout(){uid="";PH={s:"chk",e:""};try{if(!sb||!("serviceWorker" in navigator)||!("PushManager" in window))return;const sub=await(await phReg()).pushManager.getSubscription();if(sub)await sb.rpc("remove_push_endpoint",{p_endpoint:sub.endpoint})}catch(_){}}
/* a tapped phone notification opens the Notifications page (waits for login and never interrupts an exam) */
function deep(){if(!PEND||!me||!sb)return;if(Date.now()-PEND>90000||v=="exam"||v=="maker"){PEND=0;return}if(!(TABS.includes(v)||v=="notif"||v=="nprefs"||v=="qa"))return;PEND=0;try{if(/[?&]ean=/.test(location.search))history.replaceState(null,"",location.pathname)}catch(_){}tab="all";v="notif";draw();reload()}
function act(a,b){
if(a=="nopen"){tab="all";v="notif";draw();reload();return 1}
if(a=="nreload"){L=null;bad=0;draw(1);reload();return 1}
if(a=="ntab"){tab=b.dataset.q=="u"?"u":"all";draw(1);return 1}
if(a=="nall"){markAll();return 1}
if(a=="nitem"){const x=(L||[]).find(z=>String(z.id)==b.dataset.q);if(x){markOne(x);draw(1);go(x.k)}return 1}
if(a=="nprefs"){from=v=="profile"?"profile":"notif";v="nprefs";draw();if(!P)loadPrefs();phChk();return 1}
if(a=="npretry"){loadPrefs();return 1}
if(a=="nback"){v=from=="profile"?"profile":"notif";draw();return 1}
if(a=="ncat"){flip(b.dataset.q);return 1}
if(a=="phon"){phOn();return 1}
if(a=="phoff"){phOff();return 1}
if(a=="phtest"){phTest();return 1}
return 0}
document.addEventListener("visibilitychange",()=>{if(document.hidden||!me)return;last=0;bootN();if(v=="notif")reload()});
setInterval(()=>{if(!document.hidden&&me&&(TABS.includes(v)||v=="notif"||v=="nprefs")){last=0;bootN()}},60000);
if("serviceWorker" in navigator)navigator.serviceWorker.addEventListener("message",e=>{const d=e.data||{};if(d.type=="ea-open"){PEND=Date.now();deep()}else if(d.type=="ea-push"&&me){last=0;bootN();if(v=="notif")reload()}});
if(sb)sb.auth.onAuthStateChange(e=>{if(e=="SIGNED_OUT")setTimeout(phLogout,0)});
return{bell,page,prefsPage,act,boot:bootN}})();
