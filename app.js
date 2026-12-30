const DB="https://abbasi-social-default-rtdb.firebaseio.com",$=id=>document.getElementById(id);
let me=null;try{me=JSON.parse(localStorage.getItem("jaUser"))}catch(e){}
if(!me||!me.number)location.href="login.html";if(!me.name)me.name="Javed Social User";
let users={},posts=[],photo="",chatWith=null;
const toast=t=>{$("toast").textContent=t;$("toast").style.display="block";setTimeout(()=>$("toast").style.display="none",2200)};
const get=p=>fetch(DB+p+".json").then(r=>r.json());
const put=(p,v)=>fetch(DB+p+".json",{method:"PUT",body:JSON.stringify(v)});
const post=(p,v)=>fetch(DB+p+".json",{method:"POST",body:JSON.stringify(v)});
const dp=u=>u&&u.profilePic?`<img src="${u.profilePic}">`:(u&&u.name?u.name[0].toUpperCase():"?");
function show(id){document.querySelectorAll(".sec").forEach(s=>s.classList.remove("on"));$(id).classList.add("on");
document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.s===id));scrollTo(0,0)}
$("tabs").onclick=e=>{if(e.target.dataset.s)show(e.target.dataset.s)};
document.addEventListener("click",e=>{if(e.target.dataset.c)$(e.target.dataset.c).style.display="none"});
$("searchBtn").onclick=()=>$("searchOv").style.display="block";
$("chatBtn").onclick=()=>{$("chatListOv").style.display="block";chatPeople()};
$("menuBtn").onclick=()=>$("menu").style.display=$("menu").style.display==="block"?"none":"block";
if(localStorage.getItem("jaLight"))document.body.classList.add("light");
$("darkBtn").onclick=()=>{document.body.classList.toggle("light");localStorage.setItem("jaLight",document.body.classList.contains("light")?"1":"");$("menu").style.display="none"};
$("outBtn").onclick=()=>{localStorage.removeItem("jaUser");location.href="login.html"};
$("profBtn").onclick=()=>{$("menu").style.display="none";show("profileSec")};
const openPost=()=>$("postOv").style.display="block";
$("mind").onclick=openPost;$("mindPhoto").onclick=openPost;$("plusBtn").onclick=openPost;
$("editBtn").onclick=()=>$("editOv").style.display="block";
$("coverBtn").onclick=()=>$("coverFile").click();$("bigDp").onclick=()=>$("dpFile").click();
function shrink(f,cb,m=800){let i=new Image;i.onload=()=>{let w=i.width,h=i.height;if(w>m){h=h*m/w;w=m}
let c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(i,0,0,w,h);cb(c.toDataURL("image/jpeg",.72))};i.src=URL.createObjectURL(f)}
$("photoFile").onchange=e=>{if(e.target.files[0])shrink(e.target.files[0],d=>{photo=d;$("prev").src=d;$("prev").style.display="block"})};
$("dpFile").onchange=e=>{if(e.target.files[0])shrink(e.target.files[0],d=>saveF("profilePic",d),400)};
$("coverFile").onchange=e=>{if(e.target.files[0])shrink(e.target.files[0],d=>saveF("coverPic",d),1000)};
$("storyFile").onchange=e=>{if(e.target.files[0])shrink(e.target.files[0],d=>post("/stories",{name:me.name,number:me.number,photo:d,time:Date.now()}).then(()=>{toast("Story lag gayi");stories()}))};
function saveF(k,v){me[k]=v;localStorage.setItem("jaUser",JSON.stringify(me));put("/users/"+me.number+"/"+k,v).then(()=>{toast("Save ho gaya");renderMe();load()})}
$("saveProf").onclick=()=>{me.name=$("eName").value.trim()||me.name;me.bio=$("eBio").value.trim();
localStorage.setItem("jaUser",JSON.stringify(me));
fetch(DB+"/users/"+me.number+".json",{method:"PATCH",body:JSON.stringify({name:me.name,bio:me.bio})})
.then(()=>{$("editOv").style.display="none";toast("Profile save ho gaya");renderMe()})};
function renderMe(){$("mindDp").innerHTML=dp(me);$("postDp").innerHTML=dp(me);$("bigDp").innerHTML=dp(me);
$("postName").textContent=me.name;$("pName").textContent=me.name;$("pBio").textContent=me.bio||"";
$("eName").value=me.name;$("eBio").value=me.bio||"";
if(me.coverPic){$("coverBox").innerHTML=`<img src="${me.coverPic}"><button class="cam" id="cb2">📷</button>`;$("cb2").onclick=()=>$("coverFile").click()}}
const notify=(to,t)=>{if(to&&to!==me.number)post("/notifications/"+to,{text:t,time:Date.now()})};
$("publish").onclick=()=>{let c=$("cap").value.trim();if(!c&&!photo)return toast("Photo ya kuch likho pehle");
post("/posts",{name:me.name,number:me.number,caption:c,photo:photo,likes:0,time:Date.now()})
.then(()=>{$("postOv").style.display="none";$("cap").value="";photo="";$("prev").style.display="none";toast("Post ho gaya");load()})};
function postHtml(p){let u=users[p.number]||{name:p.name};
return `<div class="post"><div class="head"><div class="dp">${dp(u)}</div><div><div class="name">${p.name||""}</div><div class="time">${p.time?new Date(p.time).toLocaleString():""} · 🌐</div></div></div>
<p>${p.caption||""}</p>${p.photo?`<img class="main" src="${p.photo}">`:""}
<div class="actions"><button data-like="${p.id}">👍 Like ${p.likes||0}</button><button data-com="${p.id}">💬 Comment</button><button data-share="1">↗ Share</button></div>
<div class="comments" id="c-${p.id}"><div id="list-${p.id}"></div><div class="row"><input id="in-${p.id}" placeholder="Comment likho"><button class="gold" data-send="${p.id}" style="flex:none">Bhejo</button></div></div></div>`}
document.addEventListener("click",e=>{let t=e.target,d=t.dataset;
if(d.like){let p=posts.find(x=>x.id===d.like);put("/posts/"+p.id+"/likes",(p.likes||0)+1).then(()=>{notify(p.number,me.name+" ne tumhari post like ki");load()})}
if(d.com){let b=$("c-"+d.com);b.style.display=b.style.display==="block"?"none":"block";if(b.style.display==="block")comments(d.com)}
if(d.send){let inp=$("in-"+d.send),tx=inp.value.trim();if(!tx)return;let p=posts.find(x=>x.id===d.send);
post("/posts/"+d.send+"/comments",{name:me.name,text:tx,time:Date.now()}).then(()=>{inp.value="";notify(p.number,me.name+" ne comment kiya");comments(d.send)})}
if(d.share){if(navigator.share)navigator.share({title:"Javed Social J.A",url:location.href});
else if(navigator.clipboard){navigator.clipboard.writeText(location.href);toast("Link copy ho gaya")}}
if(d.add)addFriend(d.add,t);if(d.accept)accept(d.accept);if(d.chat)openChat(d.chat,d.chatname)});
function comments(id){get("/posts/"+id+"/comments").then(x=>{
$("list-"+id).innerHTML=x?Object.values(x).map(c=>`<div class="comment"><b>${c.name}</b><br>${c.text}</div>`).join(""):"<p>Abhi koi comment nahi</p>"})}
function load(){get("/users").then(u=>{users=u||{};
if(users[me.number]){Object.assign(me,users[me.number]);localStorage.setItem("jaUser",JSON.stringify(me));renderMe()}
people();chatPeople();return get("/posts")}).then(x=>{
posts=x?Object.keys(x).map(k=>({...x[k],id:k})):[];
posts=posts.filter(p=>p.caption||p.photo).sort((a,b)=>(b.time||0)-(a.time||0));
$("feed").innerHTML=posts.length?posts.map(postHtml).join(""):"<div class='card'>Abhi koi post nahi</div>";
let mine=posts.filter(p=>p.number===me.number);
$("myPosts").innerHTML=mine.length?mine.map(postHtml).join(""):"<div class='card'>Tumhari koi post nahi</div>";
$("stP").textContent=mine.length;$("stL").textContent=mine.reduce((s,p)=>s+(p.likes||0),0);
}).catch(()=>$("feed").innerHTML="<div class='card'>Internet slow hai, dobara kholo</div>");
stories();friends();notifs()}
function stories(){get("/stories").then(x=>{
let h=`<div class="story" id="myStory">${me.profilePic?`<img src="${me.profilePic}">`:""}<div class="plus">+</div><b>Create story</b></div>`;
if(x)Object.values(x).filter(s=>s.photo&&s.photo.startsWith("data:")).slice(-12).reverse()
.forEach(s=>h+=`<div class="story"><img src="${s.photo}"><b>${s.name}</b></div>`);
$("stories").innerHTML=h;$("myStory").onclick=()=>$("storyFile").click();
document.querySelectorAll(".story img").forEach(i=>i.onclick=()=>view(i.src))})}
function view(src){let d=document.createElement("div");
d.style.cssText="position:fixed;inset:0;background:#000;z-index:99;display:flex;align-items:center;justify-content:center";
d.innerHTML=`<img src="${src}" style="max-width:100%;max-height:100%">`;d.onclick=()=>d.remove();document.body.appendChild(d)}
const person=(u,b)=>`<div class="person"><div class="dp">${dp(u)}</div><div class="grow"><div class="name">${u.name}</div><div class="time">${u.bio||""}</div></div>${b}</div>`;
const others=()=>Object.values(users).filter(u=>u.number&&u.number!==me.number);
function people(){let l=others();$("people").innerHTML=l.length?l.map(u=>person(u,`<button class="gold" data-add="${u.number}">Add Friend</button>`)).join(""):"Abhi koi aur banda nahi"}
function addFriend(to,btn){put("/friendRequests/"+to+"/"+me.number,{name:me.name,number:me.number,time:Date.now()})
.then(()=>{btn.textContent="Request Bhej Di";btn.disabled=true;notify(to,me.name+" ne friend request bheji")})}
function friends(){get("/friendRequests/"+me.number).then(r=>{
$("reqs").innerHTML=r?"<h4>Friend Requests</h4>"+Object.values(r).map(u=>person(u,`<button class="gold" data-accept="${u.number}">Accept</button>`)).join(""):""});
get("/friends/"+me.number).then(f=>{let n=f?Object.keys(f).length:0;$("stF").textContent=n;$("stFo").textContent=n})}
function accept(n){let u=users[n]||{name:n};
put("/friends/"+me.number+"/"+n,{name:u.name,number:n})
.then(()=>put("/friends/"+n+"/"+me.number,{name:me.name,number:me.number}))
.then(()=>fetch(DB+"/friendRequests/"+me.number+"/"+n+".json",{method:"DELETE"}))
.then(()=>{notify(n,me.name+" ne request accept ki");toast("Dost ban gaya");friends()})}
function notifs(){get("/notifications/"+me.number).then(x=>{
let l=x?Object.values(x).sort((a,b)=>b.time-a.time):[];
$("notifs").innerHTML=l.length?l.map(n=>`<div class="person"><div class="dp">🔔</div><div class="grow">${n.text}<div class="time">${new Date(n.time).toLocaleString()}</div></div></div>`).join(""):"Abhi koi notification nahi"})}
$("doSearch").onclick=()=>{let q=$("sIn").value.trim().toLowerCase();
let f=Object.values(users).filter(u=>u.name&&u.name.toLowerCase().includes(q));
$("sRes").innerHTML=f.length?f.map(u=>person(u,u.number===me.number?"":`<button class="gold" data-add="${u.number}">Add Friend</button>`)).join(""):"Koi nahi mila"};
function chatPeople(){let l=others();
$("chatPeople").innerHTML=l.length?l.map(u=>`<div class="person" data-chat="${u.number}" data-chatname="${u.name}"><div class="dp">${dp(u)}</div><div class="grow"><div class="name">${u.name}</div><div class="time">Chat karne ke liye dabao</div></div>💬</div>`).join(""):"Abhi koi aur banda nahi"}
const chatId=()=>[me.number,chatWith].sort().join("_");
function openChat(n,name){chatWith=n;$("chatName").textContent=name;$("chatListOv").style.display="none";$("chatOv").style.display="block";loadChat()}
function loadChat(){get("/chats/"+chatId()).then(x=>{
let l=x?Object.values(x).sort((a,b)=>a.time-b.time):[];
$("chatBody").innerHTML=l.length?l.map(m=>`<div class="msg ${m.from===me.number?"me":""}">${m.text}</div>`).join(""):"<p style='text-align:center'>Pehla message bhejo</p>"})}
$("sendChat").onclick=()=>{let t=$("chatIn").value.trim();if(!t||!chatWith)return;
post("/chats/"+chatId(),{from:me.number,text:t,time:Date.now()})
.then(()=>{$("chatIn").value="";notify(chatWith,me.name+" ne message bheja");loadChat()})};
function dash(){let mine=posts.filter(p=>p.number===me.number),d=$("dash");d.style.display="block";
d.innerHTML=`<h3>📊 Dashboard</h3><p>Posts: <b>${mine.length}</b></p><p>Likes: <b>${$("stL").textContent}</b></p><p>Friends: <b>${$("stF").textContent}</b></p><p>Followers: <b>${$("stFo").textContent}</b></p>`}
$("dashBtn").onclick=dash;
$("ptabs").onclick=e=>{if(e.target.tagName!=="BUTTON")return;
document.querySelectorAll("#ptabs button").forEach(b=>b.classList.remove("on"));e.target.classList.add("on");
let t=e.target.textContent;if(t==="Friends")show("friendsSec");if(t==="Dashboard")dash();
if(t==="About")toast(me.bio||"About khali hai, Edit Profile se likho");
if(t==="Photos")toast("Photos neeche tumhari post me hain")};
$("cleanBtn").onclick=()=>{$("menu").style.display="none";toast("Delete ho raha hai...");
get("/posts").then(x=>{if(!x)return;
Promise.all(Object.keys(x).filter(k=>!x[k].caption&&!x[k].photo)
.map(k=>fetch(DB+"/posts/"+k+".json",{method:"DELETE"})))
.then(()=>{toast("Purani khali post delete ho gayi");load()})})};
renderMe();load();
