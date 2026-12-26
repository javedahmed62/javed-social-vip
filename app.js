var DB="https://abbasi-social-default-rtdb.firebaseio.com",me=null,mode="login",posts=[],stories=[],comments=[],users={};
function e(id){return document.getElementById(id)}
function key(n){return n.toLowerCase().replace(/[^a-z0-9]/g,"_")}
function get(p,cb){fetch(DB+p).then(r=>r.json()).then(d=>cb(d||{})).catch(()=>cb({}))}
function put(p,d,cb){fetch(DB+p,{method:"PUT",body:JSON.stringify(d)}).then(()=>cb&&cb())}
function post(p,d,cb){fetch(DB+p,{method:"POST",body:JSON.stringify(d)}).then(()=>cb&&cb())}
function notify(to,t){post("/notifications/"+key(to)+".json",{text:t})}
try{me=JSON.parse(localStorage.getItem("me6"))}catch(x){}
if(localStorage.getItem("dark")=="1")document.body.className="dark";
function saveMe(){localStorage.setItem("me6",JSON.stringify(me))}
function go(id){if(!me)return;["homeBox","friendsBox","videosBox","chatBox","bellBox","profileBox","menuBox","settingsBox"].forEach(x=>e(x).className=x==id?"":"hide");scrollTo(0,0)}
function toggleDark(){document.body.className=document.body.className=="dark"?"":"dark";localStorage.setItem("dark",document.body.className=="dark"?"1":"0")}
function doLogout(){localStorage.removeItem("me6");me=null;e("appBox").className="hide";e("loginBox").className="card";setMode("login");e("msg").innerText="Logout ho gaya"}
function setMode(m){mode=m;e("msg").innerText="";e("gmailI").className=m=="login"?"hide":"";e("passI").className=m=="forgot"?"hide":"";e("newPassI").className=m=="forgot"?"":"hide";
e("lt").innerText=m=="login"?"Login":m=="signup"?"Naya Account":"Password Reset";
e("startBtn").innerText=m=="login"?"Login Karo":m=="signup"?"Account Banao":"Naya Password Lagao";
e("modeBtn").innerText=m=="signup"?"Login karo":"Naya account banao"}
function toggleMode(){setMode(mode=="signup"?"login":"signup")}
function start(){
 var n=e("nameI").value.trim(),g=e("gmailI").value.trim().toLowerCase(),p=e("passI").value.trim(),np=e("newPassI").value.trim();
 if(!n)return e("msg").innerText="Name likho";
 if(mode!="login"&&g.indexOf("@")<1)return e("msg").innerText="Sahi Gmail likho";
 if(mode!="forgot"&&p.length<4)return e("msg").innerText="Password 4 harf se bara likho";
 if(mode=="forgot"&&np.length<4)return e("msg").innerText="Naya password 4 harf se bara likho";
 e("startBtn").innerText="Ruko...";
 get("/users/"+key(n)+".json",function(u){
  if(mode=="signup"){
   if(u.pass){setMode("login");return e("msg").innerText="Ye naam pehle se hai, Login karo"}
   me={name:n,gmail:g,pass:p,avatar:"",profilePrivacy:"🌍 Public",postPrivacy:"🌍 Public",requestPrivacy:"🌍 Everyone"};
   put("/users/"+key(n)+".json",me,function(){saveMe();startApp()});return;
  }
  if(!u.pass){e("startBtn").innerText="Login Karo";return e("msg").innerText="Account nahi hai, Naya account banao"}
  if(mode=="forgot"){
   if(u.gmail!=g){e("startBtn").innerText="Naya Password Lagao";return e("msg").innerText="Gmail ghalat hai"}
   put("/users/"+key(n)+"/pass.json",np,function(){setMode("login");e("msg").innerText="Password badal gaya, Login karo"});return;
  }
  if(u.pass!=p){e("startBtn").innerText="Login Karo";return e("msg").innerText="Password ghalat hai"}
  me=u;saveMe();startApp();
 });
}
function startApp(){if(!me)return;e("loginBox").className="hide";e("appBox").className="";
 if(me.postPrivacy){e("privI").value=me.postPrivacy;e("postPriv").value=me.postPrivacy}
 if(me.profilePrivacy)e("profPriv").value=me.profilePrivacy;
 if(me.requestPrivacy)e("reqPriv").value=me.requestPrivacy;
 loadAll()}
if(me)startApp();
function upd(f,v,cb){put("/users/"+key(me.name)+"/"+f+".json",v,cb)}
function savePrivacy(){me.profilePrivacy=e("profPriv").value;me.postPrivacy=e("postPriv").value;me.requestPrivacy=e("reqPriv").value;e("privI").value=me.postPrivacy;saveMe();
 upd("profilePrivacy",me.profilePrivacy);upd("postPrivacy",me.postPrivacy);upd("requestPrivacy",me.requestPrivacy,()=>e("smsg").innerText="Privacy save ho gayi")}
function changePass(){if(e("oldPassI").value.trim()!=me.pass)return e("smsg").innerText="Purana password ghalat hai";
 var np=e("chgPassI").value.trim();if(np.length<4)return e("smsg").innerText="Naya password chota hai";
 me.pass=np;saveMe();upd("pass",np,()=>e("smsg").innerText="Password badal gaya")}
function changeName(){var nn=e("newNameI").value.trim();if(!nn)return;
 get("/users/"+key(nn)+".json",function(u){if(u.pass)return e("smsg").innerText="Ye name pehle se hai";
 var old=me.name;me.name=nn;put("/users/"+key(nn)+".json",me,function(){
 fetch(DB+"/users/"+key(old)+".json",{method:"DELETE"});saveMe();e("smsg").innerText="Name badal gaya"})})}
function deleteAcc(){if(e("delPassI").value.trim()!=me.pass)return e("smsg").innerText="Password ghalat hai";
 if(!confirm("Pakka delete karna hai?"))return;
 fetch(DB+"/users/"+key(me.name)+".json",{method:"DELETE"}).then(()=>{doLogout();e("msg").innerText="Account delete ho gaya"})}
function img(file,cb){if(!file)return cb("");var r=new FileReader();r.onload=function(ev){var i=new Image();
 i.onload=function(){var c=document.createElement("canvas"),s=Math.min(1,700/i.width);c.width=i.width*s;c.height=i.height*s;
 c.getContext("2d").drawImage(i,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.65))};i.src=ev.target.result};r.readAsDataURL(file)}
function changePhoto(inp){img(inp.files[0],function(a){if(a){me.avatar=a;saveMe();e("pava").src=a;upd("avatar",a)}})}
function makeStory(inp){img(inp.files[0],function(a){if(a)post("/stories.json",{name:me.name,img:a},loadAll)})}
function makePost(){img(e("postImgI").files[0],function(im){
 var t=e("titleI").value.trim(),x=e("textI").value.trim();if(!t&&!x&&!im)return;
 post("/posts.json",{name:me.name,avatar:me.avatar||"",title:t,text:x,img:im,location:e("locI").value.trim(),
 feeling:e("feelI").value,tag:e("tagI").value.trim(),privacy:e("privI").value,likes:0},loadAll);
 e("titleI").value="";e("textI").value="";e("locI").value="";e("tagI").value=""})}
function loadAll(){loadStories();loadPosts()}
function loadStories(){get("/stories.json",function(d){stories=Object.values(d).reverse();
 e("storiesBox").innerHTML='<div class="story" onclick="e(\'storyI\').click()"><div class="plus">+</div><b>Create Story</b></div>'+
 stories.map((s,i)=>'<div class="story" onclick="viewStory('+i+')"><img src="'+s.img+'"><b>'+s.name+'</b></div>').join("")})}
function viewStory(i){e("vname").innerText=stories[i].name;e("vimg").src=stories[i].img;e("viewer").style.display="block"}
function postHTML(p){var ex=(p.feeling?" is feeling "+p.feeling:"")+(p.tag?" with <b>"+p.tag+"</b>":"")+(p.location?" at 📍 <b>"+p.location+"</b>":"");
 var cm=comments.filter(c=>c.postId==p.id).map(c=>"<p class='small'><b>"+c.name+":</b> "+c.text+"</p>").join("");
 return '<div class="card"><img class="ava" src="'+(p.avatar||"")+'"> <b>'+p.name+'</b>'+ex+
 '<div class="small">'+(p.privacy||"🌍 Public")+'</div>'+(p.title?"<h3>"+p.title+"</h3>":"")+(p.text?"<p>"+p.text+"</p>":"")+
 (p.img?'<img class="main" src="'+p.img+'">':"")+
 '<div><button class="grey" onclick="likePost(\''+p.id+'\','+(p.likes||0)+',\''+p.name+'\')">❤️ Like '+(p.likes||0)+'</button>'+
 '<button class="grey" onclick="savePost(\''+p.id+'\')">🔖 Save</button>'+
 '<button class="grey" onclick="sharePost()">↗️ Share</button></div>'+cm+
 '<input id="c_'+p.id+'" placeholder="Comment likho"><button onclick="addComment(\''+p.id+'\',\''+p.name+'\')">Comment</button></div>'}
function loadPosts(){get("/comments.json",function(cd){comments=Object.values(cd);
 get("/posts.json",function(d){posts=Object.entries(d).map(en=>{var p=en[1];p.id=en[0];return p}).reverse()
 .filter(p=>p.privacy!="🔒 Only Me"||p.name==me.name);
 e("postsBox").innerHTML=posts.map(postHTML).join("")||'<div class="card">Abhi post nahi hai</div>'})})}
function likePost(id,n,owner){fetch(DB+"/posts/"+id+".json",{method:"PATCH",body:JSON.stringify({likes:n+1})}).then(loadPosts);
 if(owner!=me.name)notify(owner,me.name+" ne tumhari post like ki")}
function addComment(id,owner){var t=e("c_"+id).value.trim();if(!t)return;
 post("/comments.json",{postId:id,name:me.name,text:t},loadPosts);
 if(owner!=me.name)notify(owner,me.name+" ne comment kiya")}
function savePost(id){var s=JSON.parse(localStorage.getItem("saved")||"[]");if(s.indexOf(id)<0)s.push(id);
 localStorage.setItem("saved",JSON.stringify(s));alert("Save ho gayi, Menu mein milegi")}
function loadSaved(){var s=JSON.parse(localStorage.getItem("saved")||"[]");
 e("savedBox").innerHTML=posts.filter(p=>s.indexOf(p.id)>=0).map(postHTML).join("")||'<div class="card">Saved post nahi hai</div>'}
function sharePost(){if(navigator.share)navigator.share({title:"Javed Social VIP",url:location.href});else alert(location.href)}
function person(u,btn){return '<div class="row"><img class="ava" src="'+(u.avatar||"")+'"><div><b>'+u.name+'</b></div>'+btn+'</div>'}
function loadFriends(){get("/users.json",function(us){users=us;
 get("/friends/"+key(me.name)+".json",function(myF){get("/requests/"+key(me.name)+".json",function(reqs){
 var q=e("searchI").value.trim().toLowerCase(),fn=Object.values(myF).map(f=>f.name);
 e("reqBox").innerHTML=Object.entries(reqs).map(en=>person(us[key(en[1].from)]||{name:en[1].from},
 '<button onclick="acceptF(\''+en[0]+'\',\''+en[1].from+'\')">Accept</button><button class="grey" onclick="rejectF(\''+en[0]+'\')">Reject</button>')).join("")||'<p class="small">Request nahi hai</p>';
 e("myFBox").innerHTML=fn.map(n=>person(us[key(n)]||{name:n},'<button class="grey" onclick="go(\'chatBox\');loadChat()">Message</button>')).join("")||'<p class="small">Friend nahi hai</p>';
 e("peopleBox").innerHTML=Object.values(us).filter(u=>u.name&&u.name!=me.name&&fn.indexOf(u.name)<0&&(!q||u.name.toLowerCase().indexOf(q)>=0))
 .map(u=>person(u,'<button onclick="addF(\''+u.name+'\')">Add Friend</button>')).join("")||'<p class="small">Koi nahi mila</p>';
 })})})}
function addF(name){var u=users[key(name)];if(u&&u.requestPrivacy=="🔒 No One")return alert("Request band hai");
 post("/requests/"+key(name)+".json",{from:me.name},()=>{notify(name,me.name+" ne friend request bheji");alert("Request bhej di")})}
function acceptF(id,name){post("/friends/"+key(me.name)+".json",{name:name});
 post("/friends/"+key(name)+".json",{name:me.name});
 fetch(DB+"/requests/"+key(me.name)+"/"+id+".json",{method:"DELETE"}).then(()=>{notify(name,me.name+" ne request accept ki");loadFriends()})}
function rejectF(id){fetch(DB+"/requests/"+key(me.name)+"/"+id+".json",{method:"DELETE"}).then(loadFriends)}
function uploadVideo(){var f=e("vidI").files[0];if(!f)return e("vidMsg").innerText="Video select karo";
 if(f.size>2500000)return e("vidMsg").innerText="Video bari hai, choti lagao";
 e("vidMsg").innerText="Upload ho rahi hai...";var r=new FileReader();
 r.onload=function(ev){post("/videos.json",{name:me.name,avatar:me.avatar||"",title:e("vidTitle").value.trim(),src:ev.target.result,likes:0},
 function(){e("vidMsg").innerText="Video lag gayi";loadVideos()})};r.readAsDataURL(f)}
function loadVideos(){get("/videos.json",function(d){
 var vs=Object.entries(d).map(en=>{var v=en[1];v.id=en[0];return v}).reverse();
 e("videoList").innerHTML=vs.map(v=>'<div class="card"><img class="ava" src="'+(v.avatar||"")+'"> <b>'+v.name+'</b>'+
 (v.title?"<h3>"+v.title+"</h3>":"")+'<video class="main" controls playsinline src="'+v.src+'"></video>'+
 '<button class="grey" onclick="likeVideo(\''+v.id+'\','+(v.likes||0)+',\''+v.name+'\')">❤️ Like '+(v.likes||0)+'</button></div>').join("")
 ||'<div class="card">Abhi video nahi hai</div>'})}
function likeVideo(id,n,owner){fetch(DB+"/videos/"+id+".json",{method:"PATCH",body:JSON.stringify({likes:n+1})}).then(loadVideos);
 if(owner!=me.name)notify(owner,me.name+" ne video like ki")}
function loadChat(){get("/chat.json",function(d){e("msgsBox").innerHTML=Object.values(d).map(m=>"<p><b>"+m.name+":</b> "+m.text+"</p>").join("")})}
function sendMsg(){var t=e("msgI").value.trim();if(!t)return;post("/chat.json",{name:me.name,text:t},()=>{e("msgI").value="";loadChat()})}
function loadNoti(){get("/notifications/"+key(me.name)+".json",function(d){
 e("notiBox").innerHTML=Object.values(d).reverse().map(n=>'<div class="menu">🔔 '+n.text+'</div>').join("")||"<p>Notification nahi hai</p>"})}
function loadProfile(){e("pava").src=me.avatar||"";e("pname").innerText=me.name;e("pgmail").innerText=me.gmail||"";
 get("/friends/"+key(me.name)+".json",function(f){e("pfriends").innerText=Object.keys(f).length+" Friends"});
 e("myPosts").innerHTML=posts.filter(p=>p.name==me.name).map(postHTML).join("")||'<div class="card">Tumhari post nahi hai</div>'}
function loadMenu(){e("mava").src=me.avatar||"";e("mname").innerText=me.name}
function savePrivacy(){me.profilePrivacy=e("profPriv").value;me.postPrivacy=e("postPriv").value;me.requestPrivacy=e("reqPriv").value;e("privI").value=me.postPrivacy;saveMe();upd("profilePrivacy",me.profilePrivacy);upd("postPrivacy",me.postPrivacy);upd("requestPrivacy",me.requestPrivacy,()=>e("smsg").innerText="Privacy save ho gayi")}
function changePass(){if(e("oldPassI").value.trim()!=me.pass)return e("smsg").innerText="Purana password ghalat hai";var np=e("chgPassI").value.trim();if(np.length<4)return e("smsg").innerText="Naya password chota hai";me.pass=np;saveMe();upd("pass",np,()=>e("smsg").innerText="Password badal gaya")}
function changeName(){var nn=e("newNameI").value.trim();if(!nn)return;get("/users/"+key(nn)+".json",function(u){if(u.pass)return e("smsg").innerText="Ye name pehle se hai";var old=me.name;me.name=nn;put("/users/"+key(nn)+".json",me,function(){fetch(DB+"/users/"+key(old)+".json",{method:"DELETE"});saveMe();e("smsg").innerText="Name badal gaya"})})}
function deleteAcc(){if(e("delPassI").value.trim()!=me.pass)return e("smsg").innerText="Password ghalat hai";if(!confirm("Pakka delete karna hai?"))return;fetch(DB+"/users/"+key(me.name)+".json",{method:"DELETE"}).then(()=>{doLogout();e("msg").innerText="Account delete ho gaya"})}
function loadSaved(){var s=JSON.parse(localStorage.getItem("saved")||"[]");e("savedBox").innerHTML=posts.filter(p=>s.indexOf(p.id)>=0).map(postHTML).join("")||'<div class="card">Saved post nahi hai</div>'}
function person(u,btn){return '<div class="row"><img class="ava" src="'+(u.avatar||"")+'"><div><b>'+u.name+'</b></div>'+btn+'</div>'}
function loadFriends(){get("/users.json",function(us){users=us;get("/friends/"+key(me.name)+".json",function(myF){get("/requests/"+key(me.name)+".json",function(reqs){var q=e("searchI").value.trim().toLowerCase(),fn=Object.values(myF).map(f=>f.name);
e("reqBox").innerHTML=Object.entries(reqs).map(en=>person(us[key(en[1].from)]||{name:en[1].from},'<button onclick="acceptF(\''+en[0]+'\',\''+en[1].from+'\')">Accept</button><button class="grey" onclick="rejectF(\''+en[0]+'\')">Reject</button>')).join("")||'<p class="small">Request nahi hai</p>';
e("myFBox").innerHTML=fn.map(n=>person(us[key(n)]||{name:n},'<button class="grey" onclick="go(\'chatBox\');loadChat()">Message</button>')).join("")||'<p class="small">Friend nahi hai</p>';
e("peopleBox").innerHTML=Object.values(us).filter(u=>u.name&&u.name!=me.name&&fn.indexOf(u.name)<0&&(!q||u.name.toLowerCase().indexOf(q)>=0)).map(u=>person(u,'<button onclick="addF(\''+u.name+'\')">Add Friend</button>')).join("")||'<p class="small">Koi nahi mila</p>'})})})}
function addF(name){var u=users[key(name)];if(u&&u.requestPrivacy=="🔒 No One")return alert("Request band hai");post("/requests/"+key(name)+".json",{from:me.name},()=>{notify(name,me.name+" ne friend request bheji");alert("Request bhej di")})}
function acceptF(id,name){post("/friends/"+key(me.name)+".json",{name:name});post("/friends/"+key(name)+".json",{name:me.name});fetch(DB+"/requests/"+key(me.name)+"/"+id+".json",{method:"DELETE"}).then(()=>{notify(name,me.name+" ne request accept ki");loadFriends()})}
function rejectF(id){fetch(DB+"/requests/"+key(me.name)+"/"+id+".json",{method:"DELETE"}).then(loadFriends)}
function uploadVideo(){var f=e("vidI").files[0];if(!f)return e("vidMsg").innerText="Video select karo";if(f.size>2500000)return e("vidMsg").innerText="Video bari hai, choti lagao";e("vidMsg").innerText="Upload ho rahi hai...";var r=new FileReader();r.onload=function(ev){post("/videos.json",{name:me.name,avatar:me.avatar||"",title:e("vidTitle").value.trim(),src:ev.target.result,likes:0},function(){e("vidMsg").innerText="Video lag gayi";loadVideos()})};r.readAsDataURL(f)}
function loadVideos(){get("/videos.json",function(d){var vs=Object.entries(d).map(en=>{var v=en[1];v.id=en[0];return v}).reverse();
e("videoList").innerHTML=vs.map(v=>'<div class="card"><img class="ava" src="'+(v.avatar||"")+'"> <b>'+v.name+'</b>'+(v.title?"<h3>"+v.title+"</h3>":"")+'<video class="main" controls playsinline src="'+v.src+'"></video><button class="grey" onclick="likeVideo(\''+v.id+'\','+(v.likes||0)+',\''+v.name+'\')">❤️ Like '+(v.likes||0)+'</button></div>').join("")||'<div class="card">Abhi video nahi hai</div>'})}
function likeVideo(id,n,owner){fetch(DB+"/videos/"+id+".json",{method:"PATCH",body:JSON.stringify({likes:n+1})}).then(loadVideos);if(owner!=me.name)notify(owner,me.name+" ne video like ki")}
function loadChat(){get("/chat.json",function(d){e("msgsBox").innerHTML=Object.values(d).map(m=>"<p><b>"+m.name+":</b> "+m.text+"</p>").join("")})}
function sendMsg(){var t=e("msgI").value.trim();if(!t)return;post("/chat.json",{name:me.name,text:t},()=>{e("msgI").value="";loadChat()})}
function loadNoti(){get("/notifications/"+key(me.name)+".json",function(d){e("notiBox").innerHTML=Object.values(d).reverse().map(n=>'<div class="menu">🔔 '+n.text+'</div>').join("")||"<p>Notification nahi hai</p>"})}
function loadProfile(){e("pava").src=me.avatar||"";e("pname").innerText=me.name;e("pgmail").innerText=me.gmail||"";get("/friends/"+key(me.name)+".json",function(f){e("pfriends").innerText=Object.keys(f).length+" Friends"});e("myPosts").innerHTML=posts.filter(p=>p.name==me.name).map(postHTML).join("")||'<div class="card">Tumhari post nahi hai</div>'}
function loadMenu(){e("mava").src=me.avatar||"";e("mname").innerText=me.name}
