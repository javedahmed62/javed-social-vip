(function(){
const $=id=>document.getElementById(id);
const DB="https://abbasi-social-default-rtdb.firebaseio.com";
let me=JSON.parse(localStorage.getItem("jaUser")||"{}");
const svg={
home:[STRIPPED 121 bytes],
video:[STRIPPED 216 bytes],
friends:[STRIPPED 281 bytes],
bell:[STRIPPED 219 bytes],
user:[STRIPPED 147 bytes],
search:[STRIPPED 174 bytes],
chat:[STRIPPED 244 bytes],
dots:[STRIPPED 168 bytes],
cam:[STRIPPED 208 bytes]};
let tabs=document.querySelectorAll("#tabs button");
if(tabs.length===5){tabs[0].innerHTML=svg.home;tabs[1].innerHTML=svg.video;tabs[2].innerHTML=svg.friends;tabs[3].innerHTML=svg.bell;tabs[4].innerHTML=svg.user}
$("searchBtn").innerHTML=svg.search;$("chatBtn").innerHTML=svg.chat;$("menuBtn").innerHTML=svg.dots;
$("darkBtn").textContent="Dark / Light Mode";$("profBtn").textContent="My Profile";
$("cleanBtn").textContent="Purani Khali Post Delete";$("outBtn").textContent="Log Out";
let st=document.createElement("style");
st.textContent=`
#tabs button{display:flex;align-items:center;justify-content:center}
.round{display:flex;align-items:center;justify-content:center}
.menu{border:1px solid var(--soft)}
.menu button{border-bottom:1px solid var(--soft);font-weight:600}
.menu button:last-child{border-bottom:0}
.dpWrap{position:relative;width:132px;margin:-66px auto 0}
.dpWrap .bigdp{margin:0}
.dpCam{position:absolute;right:2px;bottom:6px;width:38px;height:38px;border-radius:50%;border:3px solid var(--card);background:var(--soft);color:var(--text);display:flex;align-items:center;justify-content:center;z-index:3}
.cover .cam{display:flex;align-items:center;justify-content:center;z-index:3;box-shadow:0 2px 8px #0007}
.detailRow{display:flex;gap:11px;align-items:center;text-align:left;padding:9px 0;color:var(--text)}
.detailRow span{color:var(--mut)}
.circleBox{display:flex;gap:10px;margin:14px 0}
.circleStat{flex:1;background:var(--soft);border-radius:16px;padding:15px 5px;text-align:center}
.circleStat b{display:block;font-size:22px;color:var(--gold)}
.contentRow{display:flex;gap:11px;align-items:center;background:var(--card);padding:11px;border-radius:13px;margin-bottom:9px;text-align:left}
.contentRow img{width:58px;height:58px;border-radius:10px;object-fit:cover;background:var(--soft)}
`;
document.head.appendChild(st);
let big=$("bigDp");
if(big&&!document.querySelector(".dpWrap")){
 let wrap=document.createElement("div");wrap.className="dpWrap";
 big.parentNode.insertBefore(wrap,big);wrap.appendChild(big);
 let cam=document.createElement("button");cam.className="dpCam";cam.innerHTML=svg.cam;
 cam.onclick=e=>{e.stopPropagation();$("dpFile").click()};wrap.appendChild(cam);
}
let coverBtn=$("coverBtn");if(coverBtn)coverBtn.innerHTML=svg.cam;
new MutationObserver(()=>{let b=$("coverBtn")||$("cb2");if(b&&!b.querySelector("svg"))b.innerHTML=svg.cam})
.observe($("coverBox"),{childList:true});
let about=document.createElement("div");
about.className="card";about.id="aboutCard";
about.innerHTML=`<h3 style="margin-top:0">Details</h3><div id="detailList"></div>
<button class="soft" id="addDetail" style="width:100%;margin-top:9px">Add details</button>
<div id="detailForm" style="display:none;margin-top:12px">
<p>Rehta kahan hai</p><input id="dCity" placeholder="City">
<p>Kaam</p><input id="dWork" placeholder="Work">
<p>Parhai</p><input id="dEdu" placeholder="Education">
<p>Relationship</p><input id="dRel" placeholder="Single / Married">
<br><br><button class="gold" id="saveDetail" style="width:100%">Save Details</button></div>`;
$("profileSec").insertBefore(about,$("myPosts"));
function renderDetails(){
 let rows=[["📍","Rehta hai",me.city],["💼","Kaam",me.work],["🎓","Parhai",me.education],["❤️","Relationship",me.relationship]];
 let h=rows.filter(r=>r[2]).map(r=>`<div class="detailRow">${r[0]}<div><span>${r[1]}</span><br><b>${r[2]}</b></div></div>`).join("");
 $("detailList").innerHTML=h||"<p style='color:var(--mut)'>Abhi koi detail nahi hai</p>";
 $("dCity").value=me.city||"";$("dWork").value=me.work||"";
 $("dEdu").value=me.education||"";$("dRel").value=me.relationship||"";
}
$("addDetail").onclick=()=>$("detailForm").style.display=$("detailForm").style.display==="block"?"none":"block";
$("saveDetail").onclick=()=>{
 me.city=$("dCity").value.trim();me.work=$("dWork").value.trim();
 me.education=$("dEdu").value.trim();me.relationship=$("dRel").value.trim();
 localStorage.setItem("jaUser",JSON.stringify(me));
 fetch(DB+"/users/"+me.number+".json",{method:"PATCH",body:JSON.stringify({city:me.city,work:me.work,education:me.education,relationship:me.relationship})})
 .then(()=>{$("detailForm").style.display="none";renderDetails()});
};
let friendBox=document.createElement("div");
friendBox.className="card";friendBox.id="profileFriends";friendBox.style.display="none";
friendBox.innerHTML="<h3 style='margin-top:0'>Friends</h3><div id='profileFriendList'>Load ho raha hai...</div>";
$("profileSec").insertBefore(friendBox,$("myPosts"));
function loadProfileFriends(){
 fetch(DB+"/friends/"+me.number+".json").then(r=>r.json()).then(f=>{
  let list=f?Object.values(f):[];
  $("profileFriendList").innerHTML=list.length?list.map(u=>
   `<div class="person"><div class="dp">${u.name?u.name[0].toUpperCase():"?"}</div><div class="grow"><div class="name">${u.name}</div></div></div>`).join("")
   :"Abhi koi friend nahi hai";
 });
}
let dashOv=document.createElement("div");
dashOv.className="ov";dashOv.id="dashOv";
dashOv.innerHTML=`<div class="ot"><button class="back" id="dashBack">←</button>Professional dashboard</div>
<div class="card"><h3 style="margin-top:0">Performance</h3>
<div class="circleBox">
<div class="circleStat"><b id="dcPosts">0</b>Posts</div>
<div class="circleStat"><b id="dcStories">0</b>Stories</div>
<div class="circleStat"><b id="dcComments">0</b>Comments</div>
</div>
<p style="color:var(--mut)">Last 28 days</p>
<h2 style="margin:4px 0"><span id="dcViews">0</span> <small style="font-size:15px;color:var(--mut)">total views</small></h2>
<p>Likes: <b id="dcLikes">0</b> &nbsp; Friends: <b id="dcFriends">0</b> &nbsp; Followers: <b id="dcFollowers">0</b></p>
</div>
<div class="card"><h3 style="margin-top:0">Content</h3><div id="dcContent">Load ho raha hai...</div></div>`;
document.body.appendChild(dashOv);
$("dashBack").onclick=()=>dashOv.style.display="none";
async function openDash(){
 dashOv.style.display="block";scrollTo(0,0);
 let posts=await fetch(DB+"/posts.json").then(r=>r.json()).catch(()=>null);
 let stories=await fetch(DB+"/stories.json").then(r=>r.json()).catch(()=>null);
 let mine=posts?Object.values(posts).filter(p=>p.number===me.number&&(p.caption||p.photo)):[];
 let myStories=stories?Object.values(stories).filter(s=>s.number===me.number):[];
 let comments=mine.reduce((s,p)=>s+(p.comments?Object.keys(p.comments).length:0),0);
 let likes=mine.reduce((s,p)=>s+(p.likes||0),0);
 let views=mine.reduce((s,p)=>s+(p.views||0),0);
 $("dcPosts").textContent=mine.length;$("dcStories").textContent=myStories.length;
 $("dcComments").textContent=comments;$("dcViews").textContent=views;$("dcLikes").textContent=likes;
 $("dcFriends").textContent=$("stF").textContent;$("dcFollowers").textContent=$("stFo").textContent;
 $("dcContent").innerHTML=mine.length?mine.sort((a,b)=>(b.time||0)-(a.time||0)).map(p=>
  `<div class="contentRow">${p.photo?`<img src="${p.photo}">`:"<div class='dp'>▣</div>"}
   <div class="grow"><b>${p.caption||"Photo post"}</b><div class="time">${p.time?new Date(p.time).toLocaleDateString():""}</div>
   <div class="time">Views ${p.views||0} · Likes ${p.likes||0} · Comments ${p.comments?Object.keys(p.comments).length:0}</div></div></div>`).join("")
  :"Abhi koi content nahi hai";
}
$("dashBtn").onclick=openDash;
$("ptabs").addEventListener("click",e=>{
 let t=e.target.textContent;
 friendBox.style.display=t==="Friends"?"block":"none";
 if(t==="Friends"){loadProfileFriends();friendBox.scrollIntoView({behavior:"smooth"})}
 if(t==="Dashboard")openDash();
 if(t==="About")about.scrollIntoView({behavior:"smooth"});
},true);
renderDetails();
})();
