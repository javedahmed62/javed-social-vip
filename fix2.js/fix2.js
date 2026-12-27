(function(){
var css=document.createElement('style');
css.textContent=`
img{object-fit:cover!important;object-position:center top!important}
input[type=file]{display:none!important}
.f2plus{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:#1877f2;color:#fff;font-size:28px;font-weight:bold;cursor:pointer;border:none}
.f2cover{position:relative;width:100%;height:190px;background:linear-gradient(135deg,#1877f2,#7b2ff7);overflow:hidden}
.f2cover img{width:100%;height:100%}
.f2cam{position:absolute;width:38px;height:38px;border-radius:50%;background:#fff;border:1px solid #ccc;font-size:18px;cursor:pointer;z-index:5}
.f2cover .f2cam{right:12px;bottom:12px}
.f2profwrap{position:relative;width:150px;height:150px;margin:-70px auto 0;z-index:6}
.f2profwrap img{width:150px;height:150px;border-radius:50%;border:5px solid #fff}
.f2profwrap .f2cam{right:4px;bottom:8px}
.f2modal{position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;padding:16px}
.f2modal img{max-width:92vw;max-height:55vh;border-radius:12px}
.f2modal input[type=range]{width:85vw}
.f2btn{background:#1877f2;color:#fff;border:none;padding:12px 22px;border-radius:8px;font-size:16px;margin:6px;cursor:pointer}
.f2card{background:#fff;color:#111;border-radius:14px;padding:16px;margin:10px;width:92vw;max-width:520px;box-sizing:border-box}
.f2card input,.f2card select{width:100%;padding:12px;margin:6px 0;border:1px solid #ccc;border-radius:8px;box-sizing:border-box;font-size:16px}
.f2grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.f2stat{background:#eef4ff;border-radius:12px;padding:14px;text-align:center}
.f2stat b{font-size:24px;display:block;color:#1877f2}
#f2storybar{position:fixed;left:0;right:0;bottom:0;z-index:99998;background:rgba(0,0,0,.65);display:flex;gap:10px;align-items:center;padding:10px}
#f2storybar input{flex:1;padding:12px;border-radius:24px;border:none;font-size:16px}
#f2storyx{position:fixed;top:14px;right:14px;z-index:99999;width:42px;height:42px;border-radius:50%;border:none;background:rgba(0,0,0,.6);color:#fff;font-size:20px}
`;
document.head.appendChild(css);
window.F2={};
F2.get=function(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
F2.set=function(k,v){localStorage.setItem(k,JSON.stringify(v))};
F2.toast=function(m){var t=document.createElement('div');t.textContent=m;t.style.cssText='position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:#111;color:#fff;padding:12px 18px;border-radius:24px;z-index:100000';document.body.appendChild(t);setTimeout(function(){t.remove()},2500)};
F2.pick=function(cb){var i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=function(){var f=i.files[0];if(!f)return;var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(f)};i.click()};
F2.adjust=function(src,round,cb){
 var m=document.createElement('div');m.className='f2modal';
 m.innerHTML='<h3>Photo Adjust Karo</h3><img src="'+src+'" style="'+(round?'border-radius:50%;width:260px;height:260px':'width:92vw;height:220px')+'"><p>Upar Neeche</p><input type="range" id="f2y" min="0" max="100" value="20"><p>Bara Chota</p><input type="range" id="f2z" min="100" max="220" value="100"><div><button class="f2btn" id="f2save">Save</button><button class="f2btn" id="f2cancel" style="background:#555">Cancel</button></div>';
 document.body.appendChild(m);
 var img=m.querySelector('img'),y=m.querySelector('#f2y'),z=m.querySelector('#f2z');
 function up(){img.style.objectPosition='center '+y.value+'%';img.style.transform='scale('+(z.value/100)+')'}
 y.oninput=up;z.oninput=up;up();
 m.querySelector('#f2cancel').onclick=function(){m.remove()};
 m.querySelector('#f2save').onclick=function(){var v={src:src,y:y.value,z:z.value};m.remove();cb(v)};
};
F2.applyPhoto=function(el,v){if(!el||!v)return;el.src=v.src;el.style.objectPosition='center '+v.y+'%';el.style.transform='scale('+(v.z/100)+')'};
  F2.scanPlus=function(){
 document.querySelectorAll('label,button,span,div').forEach(function(el){
  var t=(el.textContent||'').trim().toLowerCase();
  if(el.dataset.f2done)return;
  if(t==='upload file'||t==='choose file'||t==='upload'||t==='📷 upload'||t.indexOf('upload file')===0){
   el.dataset.f2done=1;el.textContent='+';el.className+=' f2plus';el.title='Photo lagao';
  }
 });
 document.querySelectorAll('input[type=file]').forEach(function(inp){
  if(inp.dataset.f2done)return;inp.dataset.f2done=1;
  var lab=inp.closest('label');
  if(lab){lab.dataset.f2done=1;lab.childNodes.forEach(function(n){if(n.nodeType===3)n.textContent=''});if(!lab.querySelector('.f2plus')){var s=document.createElement('span');s.textContent='+';s.className='f2plus';lab.appendChild(s)}}
 });
};
F2.scanProfile=function(){
 var txt=document.body.innerText||'';
 if(!/profile|followers|following|edit profile|logout/i.test(txt))return;
 var imgs=[].slice.call(document.querySelectorAll('img')).filter(function(i){var r=i.getBoundingClientRect();return r.width>=60&&r.width<=220&&r.height>=60&&r.height<=220});
 if(!imgs.length)return;
 imgs.sort(function(a,b){return b.getBoundingClientRect().width-a.getBoundingClientRect().width});
 var img=imgs[0];
 if(img.dataset.f2prof)return;img.dataset.f2prof=1;
 var parent=img.parentElement;parent.style.position='relative';parent.style.textAlign='center';
 img.style.width='150px';img.style.height='150px';img.style.borderRadius='50%';img.style.border='5px solid #fff';img.style.marginTop='-70px';img.style.position='relative';img.style.zIndex='6';img.style.background='#ddd';
 var saved=F2.get('f2profile',null);if(saved)F2.applyPhoto(img,saved);
 var cover=document.createElement('div');cover.className='f2cover';cover.id='f2coverbox';
 var cv=F2.get('f2cover',null);
 cover.innerHTML=(cv?'<img id="f2coverimg">':'')+'<button class="f2cam" id="f2covercam">📷</button>';
 parent.insertBefore(cover,parent.firstChild);
 if(cv)F2.applyPhoto(cover.querySelector('img'),cv);
 cover.querySelector('#f2covercam').onclick=function(e){e.stopPropagation();F2.pick(function(src){F2.adjust(src,false,function(v){F2.set('f2cover',v);location.reload()})})};
 var cam=document.createElement('button');cam.className='f2cam';cam.textContent='📷';cam.style.cssText='position:absolute;left:calc(50% + 38px);top:38px;z-index:7';
 parent.appendChild(cam);
 cam.onclick=function(e){e.stopPropagation();F2.pick(function(src){F2.adjust(src,true,function(v){F2.set('f2profile',v);F2.applyPhoto(img,v);F2.toast('Profile photo lag gayi')})})};
 if(!document.getElementById('f2dashbtn')){
  var b=document.createElement('button');b.id='f2dashbtn';b.className='f2btn';b.textContent='📊 Professional Dashboard';
  b.onclick=function(){F2.dashboard()};
  parent.appendChild(document.createElement('br'));parent.appendChild(b);
 }
};
F2.scanStory=function(){
 var big=[].slice.call(document.querySelectorAll('img,video')).find(function(i){var r=i.getBoundingClientRect();return r.height>innerHeight*0.75&&r.width>innerWidth*0.7});
 var bar=document.getElementById('f2storybar'),x=document.getElementById('f2storyx');
 if(!big){if(bar)bar.remove();if(x)x.remove();return}
 if(bar)return;
 x=document.createElement('button');x.id='f2storyx';x.textContent='✕';
 x.onclick=function(){var p=big;for(var i=0;i<6&&p;i++){p=p.parentElement;if(p&&/fixed|absolute/.test(getComputedStyle(p).position)){p.style.display='none';break}}if(bar)bar.remove();x.remove();history.back()};
 document.body.appendChild(x);
 bar=document.createElement('div');bar.id='f2storybar';
 bar.innerHTML='<button class="f2btn" id="f2like" style="border-radius:50%;width:48px;height:48px;padding:0">❤️</button><input id="f2reply" placeholder="Reply likho..."><button class="f2btn" id="f2send">Send</button>';
 document.body.appendChild(bar);
 bar.querySelector('#f2like').onclick=function(){var n=F2.get('f2storylikes',0)+1;F2.set('f2storylikes',n);this.textContent='💖';F2.toast('Story Like ho gayi ❤️')};
 bar.querySelector('#f2send').onclick=function(){var v=bar.querySelector('#f2reply').value.trim();if(!v)return;var a=F2.get('f2storyreplies',[]);a.push(v);F2.set('f2storyreplies',a);bar.querySelector('#f2reply').value='';F2.toast('Reply bhej diya')};
};
  F2.stats=function(){
 var s={posts:0,likes:0,comments:0,followers:0};
 function walk(v){
  if(!v||typeof v!=='object')return;
  if(Array.isArray(v)){v.forEach(walk);return}
  if(v.text||v.caption||v.image||v.photo){if(v.likes!==undefined||v.comments!==undefined||v.author||v.user)s.posts++}
  if(Array.isArray(v.likes))s.likes+=v.likes.length;else if(typeof v.likes==='number')s.likes+=v.likes;
  if(Array.isArray(v.comments))s.comments+=v.comments.length;else if(typeof v.comments==='number')s.comments+=v.comments;
  if(Array.isArray(v.followers))s.followers=Math.max(s.followers,v.followers.length);
  Object.keys(v).forEach(function(k){walk(v[k])});
 }
 for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('f2')===0)continue;try{walk(JSON.parse(localStorage.getItem(k)))}catch(e){}}
 s.likes+=F2.get('f2storylikes',0);
 s.comments+=F2.get('f2storyreplies',[]).length;
 return s;
};
F2.dashboard=function(){
 var today=new Date().toDateString();
 if(F2.get('f2viewday','')!==today){F2.set('f2viewday',today);F2.set('f2views',F2.get('f2views',0)+1)}
 var s=F2.stats(),pages=F2.get('f2pages',[]);
 var m=document.createElement('div');m.className='f2modal';m.style.justifyContent='flex-start';m.style.overflowY='auto';
 var pageHtml=pages.map(function(p,i){return '<div style="border-top:1px solid #eee;padding:10px 0"><b>'+p.name+'</b> · '+p.category+'<br><small>'+(p.followers||0)+' followers · '+(p.posts?p.posts.length:0)+' posts</small><br><button class="f2btn" data-page="'+i+'">Page Kholo</button></div>'}).join('')||'<p>Abhi koi Page nahi hai</p>';
 m.innerHTML='<div class="f2card"><h2>📊 Professional Dashboard</h2><div class="f2grid">'
 +'<div class="f2stat"><b>'+s.posts+'</b>Posts</div><div class="f2stat"><b>'+s.likes+'</b>Likes</div>'
 +'<div class="f2stat"><b>'+s.comments+'</b>Comments</div><div class="f2stat"><b>'+s.followers+'</b>Followers</div>'
 +'<div class="f2stat"><b>'+F2.get('f2views',0)+'</b>Profile Views</div><div class="f2stat"><b>'+pages.length+'</b>Pages</div></div>'
 +'<h3>Analytics</h3><p>Har post par average likes: <b>'+(s.posts?(s.likes/s.posts).toFixed(1):0)+'</b></p><p>Har post par average comments: <b>'+(s.posts?(s.comments/s.posts).toFixed(1):0)+'</b></p>'
 +'<h3>Mere Pages</h3>'+pageHtml
 +'<h3>Naya Page Banao</h3><input id="f2pname" placeholder="Page ka naam"><select id="f2pcat"><option>Business</option><option>Creator</option><option>Shop</option><option>News</option><option>Entertainment</option><option>Education</option></select><button class="f2btn" id="f2pcreate">Page Banao</button>'
 +'<br><button class="f2btn" id="f2close" style="background:#555">Band Karo</button></div>';
 document.body.appendChild(m);
 m.querySelector('#f2close').onclick=function(){m.remove()};
 m.querySelector('#f2pcreate').onclick=function(){
  var name=m.querySelector('#f2pname').value.trim();if(!name){F2.toast('Page ka naam likho');return}
  pages.push({name:name,category:m.querySelector('#f2pcat').value,followers:0,posts:[]});
  F2.set('f2pages',pages);m.remove();F2.toast('Page ban gaya 🎉');F2.dashboard();
 };
 m.querySelectorAll('[data-page]').forEach(function(b){b.onclick=function(){m.remove();F2.openPage(+b.dataset.page)}});
};
F2.openPage=function(idx){
 var pages=F2.get('f2pages',[]),p=pages[idx];if(!p)return;
 var m=document.createElement('div');m.className='f2modal';m.style.justifyContent='flex-start';m.style.overflowY='auto';
 var posts=(p.posts||[]).map(function(x){return '<div style="border-top:1px solid #eee;padding:10px 0"><b>'+p.name+'</b><p>'+x.text+'</p><small>❤️ '+(x.likes||0)+' · '+x.date+'</small></div>'}).join('')||'<p>Abhi page par koi post nahi</p>';
 m.innerHTML='<div class="f2card"><h2>'+p.name+'</h2><p>'+p.category+' · '+(p.followers||0)+' followers</p>'
 +'<input id="f2posttext" placeholder="Page ke naam se post likho..."><button class="f2btn" id="f2postbtn">Post Karo</button>'
 +'<button class="f2btn" id="f2follow" style="background:#42b883">Follow +1</button>'+posts
 +'<br><button class="f2btn" id="f2close" style="background:#555">Band Karo</button></div>';
 document.body.appendChild(m);
 m.querySelector('#f2close').onclick=function(){m.remove()};
 m.querySelector('#f2follow').onclick=function(){p.followers=(p.followers||0)+1;pages[idx]=p;F2.set('f2pages',pages);m.remove();F2.openPage(idx)};
 m.querySelector('#f2postbtn').onclick=function(){var t=m.querySelector('#f2posttext').value.trim();if(!t)return;p.posts=p.posts||[];p.posts.unshift({text:t,likes:0,date:new Date().toLocaleDateString()});pages[idx]=p;F2.set('f2pages',pages);m.remove();F2.toast('Page post ho gayi');F2.openPage(idx)};
};
  F2.findAccount=function(id,newPass){
 id=(id||'').trim().toLowerCase();var found=false;
 var acc=F2.get('f2accounts',[]);
 acc.forEach(function(a){if([a.name,a.email,a.phone,a.username].some(function(x){return x&&x.toLowerCase()===id})){found=true;if(newPass)a.password=newPass}});
 if(found&&newPass)F2.set('f2accounts',acc);
 for(var i=0;i<localStorage.length;i++){
  var k=localStorage.key(i);if(k.indexOf('f2')===0)continue;
  try{var data=JSON.parse(localStorage.getItem(k)),changed=false;
   (function walk(v){
    if(!v||typeof v!=='object')return;
    if(Array.isArray(v)){v.forEach(walk);return}
    var vals=[v.name,v.email,v.phone,v.mobile,v.username,v.id].map(function(x){return x?String(x).toLowerCase():''});
    if(vals.indexOf(id)>=0&&(v.password!==undefined||v.pass!==undefined)){found=true;if(newPass){if(v.password!==undefined)v.password=newPass;if(v.pass!==undefined)v.pass=newPass;changed=true}}
    Object.keys(v).forEach(function(key){walk(v[key])});
   })(data);
   if(changed)localStorage.setItem(k,JSON.stringify(data));
  }catch(e){}
 }
 return found;
};
F2.forgot=function(){
 var m=document.createElement('div');m.className='f2modal';
 m.innerHTML='<div class="f2card"><h2>Password Bhool Gaye?</h2><p>Apna mobile number, email ya naam likho</p><input id="f2fid" placeholder="Mobile / Email / Naam"><input id="f2fpass" type="password" placeholder="Naya password"><button class="f2btn" id="f2fgo">Naya Password Banao</button><br><button class="f2btn" id="f2fclose" style="background:#555">Band Karo</button></div>';
 document.body.appendChild(m);
 m.querySelector('#f2fclose').onclick=function(){m.remove()};
 m.querySelector('#f2fgo').onclick=function(){
  var id=m.querySelector('#f2fid').value.trim(),p=m.querySelector('#f2fpass').value;
  if(!id||p.length<4){F2.toast('Number/email aur kam se kam 4 harf ka password likho');return}
  if(F2.findAccount(id,p)){m.remove();F2.toast('Password change ho gaya, ab login karo ✅')}
  else F2.toast('Ye account is mobile mein nahi mila');
 };
};
F2.scanAuth=function(){
 document.querySelectorAll('input[type=password]').forEach(function(p){
  if(p.dataset.f2done)return;p.dataset.f2done=1;
  var box=p.parentElement;
  var inputs=box?box.querySelectorAll('input'):[];
  inputs.forEach(function(inp){if(inp.type==='text'||inp.type==='email'||inp.type==='tel')inp.placeholder='Mobile number, email ya naam'});
  var eye=document.createElement('button');eye.type='button';eye.textContent='👁';eye.className='f2btn';eye.style.padding='6px 10px';
  eye.onclick=function(){p.type=p.type==='password'?'text':'password'};
  p.insertAdjacentElement('afterend',eye);
  var f=document.createElement('div');f.innerHTML='<a href="#" style="color:#1877f2">Password bhool gaye?</a>';f.style.margin='10px 0';
  f.querySelector('a').onclick=function(e){e.preventDefault();F2.forgot()};
  eye.insertAdjacentElement('afterend',f);
 });
};
document.addEventListener('click',function(e){
 var b=e.target.closest('button,a');if(!b)return;
 var t=(b.textContent||'').toLowerCase();
 if(!/login|sign in|signup|sign up|register|create account|account banao/.test(t))return;
 var box=b.closest('form')||document.body;
 var inputs=[].slice.call(box.querySelectorAll('input')).filter(function(i){return i.type!=='file'&&i.offsetParent!==null});
 var pass=inputs.find(function(i){return i.type==='password'||i.dataset.f2done});
 var texts=inputs.filter(function(i){return i!==pass&&i.value.trim()});
 if(/signup|sign up|register|create|banao/.test(t)&&pass&&texts.length){
  var acc=F2.get('f2accounts',[]);
  var id=texts[texts.length-1].value.trim();
  acc.push({name:texts[0].value.trim(),username:texts[0].value.trim(),email:id.indexOf('@')>=0?id:'',phone:id.indexOf('@')<0?id:'',password:pass.value});
  F2.set('f2accounts',acc);
 }
 if(/login|sign in/.test(t)&&texts.length){
  var val=texts[0].value.trim().toLowerCase();
  var found=F2.get('f2accounts',[]).find(function(a){return [a.name,a.email,a.phone].some(function(x){return x&&x.toLowerCase()===val})});
  if(found&&found.username&&texts[0].value!==found.username)texts[0].value=found.username;
 }
},true);
setInterval(function(){F2.scanPlus();F2.scanProfile();F2.scanStory();F2.scanAuth()},1000);
window.addEventListener('popstate',function(){var b=document.getElementById('f2storybar');if(b)b.remove();var x=document.getElementById('f2storyx');if(x)x.remove()});

F2.applyPhoto=function(el,v){if(!el||!v)return;el.src=v.src;el.style.setProperty('object-position','center '+v.y+'%','important');el.style.transform='scale('+(v.z/100)+')'};
F2.adjust=function(src,round,cb){
 var m=document.createElement('div');m.className='f2modal';
 m.innerHTML='<h3>Photo Adjust Karo</h3><div style="overflow:hidden;'+(round?'width:260px;height:260px;border-radius:50%':'width:92vw;height:220px;border-radius:12px')+'"><img src="'+src+'" style="width:100%;height:100%"></div><p>Upar Neeche</p><input type="range" id="f2y" min="0" max="100" value="20"><p>Bara Chota</p><input type="range" id="f2z" min="100" max="220" value="100"><div><button class="f2btn" id="f2save">Save</button><button class="f2btn" id="f2cancel" style="background:#555">Cancel</button></div>';
 document.body.appendChild(m);
 var img=m.querySelector('img'),y=m.querySelector('#f2y'),z=m.querySelector('#f2z');
 function up(){img.style.setProperty('object-position','center '+y.value+'%','important');img.style.transform='scale('+(z.value/100)+')'}
 y.oninput=up;z.oninput=up;up();
 m.querySelector('#f2cancel').onclick=function(){m.remove()};
 m.querySelector('#f2save').onclick=function(){var v={src:src,y:y.value,z:z.value};m.remove();cb(v)};
};
setInterval(function(){
 document.querySelectorAll('.f2cam').forEach(function(c){if(!c.closest('.f2cover')){c.style.top='228px';c.style.left='calc(50% + 38px)'}});
 var p=F2.get('f2profile',null);
 if(false)document.querySelectorAll('img').forEach(function(i){if(i.complete&&i.naturalWidth===0&&i.getBoundingClientRect().width<90){i.src=p.src;i.style.setProperty('object-position','center '+p.y+'%','important')}});
},800);
setInterval(function(){
 var p=F2.get('f2profile',null);
var khali='about:blank';
 document.querySelectorAll('img').forEach(function(i){
  if(i.getBoundingClientRect().width>=90)return;
  var box=i.closest('div');var txt=box?box.textContent:'';
  var mera=/javed|abbasi/i.test(txt);
  if(p&&i.src===p.src&&!mera){i.src=khali;i.style.transform='none'}
  else if(i.complete&&i.naturalWidth===0){i.src=(mera&&p)?p.src:khali}
 });
(function(){
var SI=window.setInterval;
SI(function(){
 var rows=[].filter.call(document.querySelectorAll('div'),function(d){
  var t=d.textContent;
  return d.children.length>=3&&t.indexOf('Like')>-1&&t.indexOf('Comment')>-1&&t.indexOf('Share')>-1&&t.length<60&&d.offsetParent;
 });
 var seen=[];
 rows.forEach(function(r){
  var card=r;while(card&&!card.querySelector('video'))card=card.parentNode;
  if(!card){r.style.setProperty('display','none','important');return}
  if(seen.indexOf(card)>-1)r.style.setProperty('display','none','important');
  else seen.push(card);
 });
 var prof=[].find.call(document.querySelectorAll('*'),function(el){
  return !el.children.length&&el.textContent.trim()==='Profile photo badlo'&&el.offsetParent;
 });
 if(prof){
  var head=prof;while(head&&head.textContent.indexOf('4 Friends')<0)head=head.parentNode;
  if(head)head.querySelectorAll('div').forEach(function(d){
   var t=d.textContent.trim();
   if(/^\d{1,2} \w{3} \d{4},/.test(t)&&t.indexOf('Public')>-1)d.style.setProperty('display','none','important');
  });
 }
 var bar=document.getElementById('fbprofiletabs');
 if(bar){
  bar.style.cssText='display:flex;gap:8px;overflow-x:auto;padding:10px 8px;background:#fff;height:auto';
  bar.querySelectorAll('button').forEach(function(b,i){
   b.style.cssText='height:38px;padding:8px 16px;border:0;border-radius:20px;font-weight:bold;font-size:15px;white-space:nowrap;'
    +(i===0?'background:#1877f2;color:#fff':'background:#e7f3ff;color:#1877f2');
  });
 }
 document.querySelectorAll('video').forEach(function(v){
  if(!v.offsetParent)return;
  var card=v;while(card&&card.textContent.indexOf('Javed Ahmed')<0)card=card.parentNode;
  if(!card||card===document.body||card.querySelector('.fbdate1'))return;
  var visibleDate=[].find.call(card.querySelectorAll('div'),function(d){
   return /^\d{1,2} \w{3} \d{4},/.test(d.textContent.trim())&&d.offsetParent;
  });
  if(visibleDate)return;
  var name=[].find.call(card.querySelectorAll('*'),function(e){return !e.children.length&&e.textContent.trim()==='Javed Ahmed'});
  if(!name)return;
  var ts=localStorage.getItem('fbpubtime')||Date.now();
  var d=document.createElement('div');d.className='fbdate1';
  d.textContent=new Date(+ts).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})+' · 🌐 Public';
  d.style.cssText='color:#65676b;font-size:13px';
  name.parentNode.insertBefore(d,name.nextSibling);
 });
},800);
})();(function(){
if(!document.getElementById('fbkilldebug')){
 var st=document.createElement('style');st.id='fbkilldebug';
 st.textContent='#fbdebug{display:none!important}';
 document.head.appendChild(st);
}
document.addEventListener('click',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Publish'||t==='Post'){
  localStorage.setItem('fbpubtime',String(Date.now()));
 }
},true);
function fmt(ts){
 return new Date(+ts).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
}
var SI=window.setInterval;
SI(function(){
 var dbg=document.getElementById('fbdebug');if(dbg)dbg.remove();
 if(!localStorage.getItem('fbpubtime'))localStorage.setItem('fbpubtime',String(Date.now()));
 var when=fmt(localStorage.getItem('fbpubtime'));
 document.querySelectorAll('div').forEach(function(d){
  if(d.children.length>2)return;
  var t=d.textContent.trim();
  if(/^\d{1,2} \w{3} \d{4},/.test(t)&&t.indexOf('Public')>-1){
   if(d.dataset.fbfixed)return;
   var card=d;while(card&&!card.querySelector('video'))card=card.parentNode;
   if(card){
    var same=[].filter.call(card.querySelectorAll('div'),function(x){
     return /^\d{1,2} \w{3} \d{4},/.test(x.textContent.trim())&&x.textContent.indexOf('Public')>-1&&x.children.length<=2;
    });
    same.forEach(function(x,i){
     if(i===0){x.innerHTML=when+' · 🌐 Public';x.dataset.fbfixed=1}
     else x.style.setProperty('display','none','important');
    });
   }
  }
 });
 var prof=[].find.call(document.querySelectorAll('*'),function(el){
  return !el.children.length&&el.textContent.trim()==='Profile photo badlo'&&el.offsetParent;
 });
 if(prof&&!document.getElementById('fbprofiletabs')){
  var bar=document.createElement('div');bar.id='fbprofiletabs';
  bar.style.cssText='display:flex;gap:8px;overflow-x:auto;padding:12px 8px;background:#fff';
  ['All','Reels','Photos','Friends','Dashboard'].forEach(function(name){
   var b=document.createElement('button');b.textContent=name;
   b.style.cssText='padding:9px 16px;border:0;border-radius:20px;background:#e7f3ff;color:#1877f2;font-weight:bold;font-size:15px;white-space:nowrap';
   b.onclick=function(){
    bar.querySelectorAll('button').forEach(function(x){x.style.background='#e7f3ff'});
    b.style.background='#1877f2';b.style.color='#fff';
    document.querySelectorAll('video').forEach(function(v){
     var c=v;while(c&&c.textContent.indexOf('Javed Ahmed')<0)c=c.parentNode;
     if(c&&c!==document.body)c.style.display=(name==='Photos'||name==='Friends'||name==='Dashboard')?'none':'block';
    });
    if(name==='Reels'||name==='All')window.scrollBy(0,400);
   };
   bar.appendChild(b);
  });
  var box=prof;
  while(box.parentNode&&box.parentNode!==document.body&&box.offsetWidth<document.body.offsetWidth*0.9)box=box.parentNode;
  box.parentNode.insertBefore(bar,box.nextSibling);
 }
},800);
})();(function(){
var SI=window.setInterval;
SI(function(){
 var dbg=document.getElementById('fbdebug');if(dbg)dbg.remove();
 document.querySelectorAll('.fbpp2,.fbpp').forEach(function(im){
  var c=im;while(c&&c.textContent.indexOf('Profile photo')<0)c=c.parentNode;
  if(c)im.style.setProperty('display','none','important');
 });
 var mind=[].find.call(document.querySelectorAll('*'),function(el){return !el.children.length&&el.textContent.indexOf("What's on your mind")>-1&&el.offsetParent});
 var reels=[].find.call(document.querySelectorAll('*'),function(el){return !el.children.length&&el.textContent.trim()==='Reels'&&el.offsetParent});
 var anchor=mind||reels;
 if(!anchor)return;
 if(document.getElementById('fbshownvideos'))return;
 var srcs=[];
 document.querySelectorAll('video').forEach(function(v){
  var s=v.currentSrc||v.src;
  if(s&&srcs.indexOf(s)<0)srcs.push(s);
 });
 if(!srcs.length)return;
 var holder=document.createElement('div');holder.id='fbshownvideos';
 var title=localStorage.getItem('f2title')||'';
 var pic=localStorage.getItem('f2profile')||'';
 srcs.forEach(function(u){
  var card=document.createElement('div');
  card.style.cssText='background:#fff;border-radius:12px;margin:12px 8px;padding:12px;position:relative;display:block';
  card.innerHTML=(pic?'<img src="'+pic+'" style="width:44px;height:44px;border-radius:50%;object-fit:cover;float:left;margin-right:10px">':'')
   +'<div style="font-weight:bold;font-size:17px">Javed Ahmed</div>'
   +'<div style="color:#65676b;font-size:13px">'+new Date().toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})+' · 🌐 Public</div>'
   +'<div style="clear:both;height:10px"></div>'
   +(title?'<div style="font-weight:bold;font-size:17px;margin-bottom:10px">'+title+'</div>':'')
   +'<video src="'+u+'" controls playsinline style="width:100%;border-radius:10px;display:block;background:#000"></video>'
   +'<div style="display:flex;justify-content:space-around;padding:12px 0 4px;font-size:16px"><span>👍 Like</span><span>💬 Comment</span><span>↗ Share</span></div>';
  var dots=document.createElement('div');dots.textContent='...';
  dots.style.cssText='position:absolute;right:14px;top:8px;font-size:26px;font-weight:bold;cursor:pointer';
  dots.onclick=function(){
   var m=document.createElement('div');
   m.style.cssText='position:fixed;right:16px;top:180px;background:#fff;border-radius:12px;box-shadow:0 4px 24px rgba(0,0,0,.25);z-index:9999;padding:8px;width:210px';
   m.innerHTML='<div style="padding:12px;font-size:16px;cursor:pointer">🗑️ Delete</div><div style="padding:12px;font-size:16px;cursor:pointer">🔒 Private / Public</div>';
   document.body.appendChild(m);
   m.children[0].onclick=function(){card.remove();m.remove()};
   m.children[1].onclick=function(){m.remove()};
  };
  card.appendChild(dots);
  holder.appendChild(card);
 });
 var box=anchor;
 while(box.parentNode&&box.parentNode!==document.body&&box.offsetWidth<document.body.offsetWidth*0.9)box=box.parentNode;
 box.parentNode.insertBefore(holder,box.nextSibling);
},1000);
})();(function(){
var SI=window.setInterval;
SI(function(){
 var vids=[].slice.call(document.querySelectorAll('video'));
 var info='Videos: '+vids.length;
 vids.forEach(function(v,i){
  var s=v.currentSrc||v.src||'';
  info+=' | '+i+': '+s.slice(0,30)+' len '+s.length;
 });
 var keys=[];for(var k in localStorage)keys.push(k+'('+(localStorage.getItem(k)||'').length+')');
 info+=' || Keys: '+keys.join(', ').slice(0,300);
 var d=document.getElementById('fbdebug');
 if(!d){d=document.createElement('div');d.id='fbdebug';
  d.style.cssText='position:fixed;left:0;right:0;bottom:0;background:#000;color:#0f0;font-size:11px;padding:8px;z-index:99999;word-break:break-all';
  document.body.appendChild(d);}
 if(d.textContent!==info)d.textContent=info;
},1000);
})();(function(){
var SI=window.setInterval;
SI(function(){
 document.querySelectorAll('video').forEach(function(v){
  if(!v.offsetParent)return;
  var src=v.currentSrc||v.src;
  if(!src)return;
  var saved=[];try{saved=JSON.parse(localStorage.getItem('fbvideourls')||'[]')}catch(e){}
  if(src.indexOf('blob:')===0){
   if(v.dataset.fbsaved)return;v.dataset.fbsaved=1;
   fetch(src).then(function(r){return r.blob()}).then(function(b){
    var fr=new FileReader();
    fr.onload=function(){
     var a=[];try{a=JSON.parse(localStorage.getItem('fbvideourls')||'[]')}catch(e){}
     if(a.indexOf(fr.result)<0){a.unshift(fr.result);try{localStorage.setItem('fbvideourls',JSON.stringify(a.slice(0,5)))}catch(e){}}
    };fr.readAsDataURL(b);
   }).catch(function(){});
  }else if(saved.indexOf(src)<0){
   saved.unshift(src);
   try{localStorage.setItem('fbvideourls',JSON.stringify(saved.slice(0,10)))}catch(e){}
  }
 });
 var mind=[].find.call(document.querySelectorAll('*'),function(el){return !el.children.length&&el.textContent.indexOf("What's on your mind")>-1&&el.offsetParent});
 var reelsTab=[].find.call(document.querySelectorAll('*'),function(el){return !el.children.length&&el.textContent.trim()==='Reels'&&el.offsetParent});
 var visibleVideo=[].find.call(document.querySelectorAll('video'),function(v){return v.offsetParent});
 if((mind||reelsTab)&&!visibleVideo&&!document.getElementById('fbhomevideos2')){
  var vids=[];try{vids=JSON.parse(localStorage.getItem('fbvideourls')||'[]')}catch(e){}
  if(!vids.length)return;
  var holder=document.createElement('div');holder.id='fbhomevideos2';
  vids.forEach(function(u){
   var card=document.createElement('div');
   card.style.cssText='background:#fff;border-radius:12px;margin:12px 8px;padding:12px;position:relative';
   card.innerHTML='<div style="font-weight:bold;font-size:17px">Javed Ahmed</div>'
    +'<div style="color:#65676b;font-size:13px">'+new Date().toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})+' · 🌐 Public</div>'
    +'<div style="height:10px"></div>'
    +'<video src="'+u+'" controls playsinline style="width:100%;border-radius:10px;display:block"></video>'
    +'<div style="display:flex;justify-content:space-around;padding:12px 0 4px;font-size:16px"><span>👍 Like</span><span>💬 Comment</span><span>↗ Share</span></div>';
   holder.appendChild(card);
  });
  var anchor=mind||reelsTab,box=anchor;
  while(box.parentNode&&box.parentNode!==document.body&&box.offsetWidth<document.body.offsetWidth*0.9)box=box.parentNode;
  box.parentNode.insertBefore(holder,box.nextSibling);
 }
},1000);
})();(function(){
function picSrc(){
 var imgs=[].slice.call(document.querySelectorAll('img'));
 var p=imgs.find(function(i){return i.src&&i.naturalWidth>0&&i.width>40&&i.width<220});
 if(p)return p.src;
 for(var k in localStorage){var v=localStorage.getItem(k)||'';var m=v.match(/data:image[^"']+/);if(m)return m[0]}
 return '';
}
function videos(){
 var out=[];
 for(var k in localStorage){
  var v=localStorage.getItem(k)||'';
  var ms=v.match(/data:video[^"']+|https?:[^"']+\.mp4[^"']*/g);
  if(ms)ms.forEach(function(u){if(out.indexOf(u)<0)out.push(u)});
 }
 return out;
}
function deleted(){try{return JSON.parse(localStorage.getItem('fbdeleted')||'[]')}catch(e){return[]}}
function addMenu(c,title){
 var dots=document.createElement('div');dots.textContent='...';dots.className='fbdots';
 dots.style.cssText='position:absolute;right:14px;top:8px;font-size:26px;font-weight:bold;cursor:pointer;z-index:5';
 dots.onclick=function(e){e.stopPropagation();
  var old=document.getElementById('fbmenu2');if(old)old.remove();
  var m=document.createElement('div');m.id='fbmenu2';
  m.style.cssText='position:fixed;right:16px;top:180px;background:#fff;border-radius:12px;box-shadow:0 4px 24px rgba(0,0,0,.25);z-index:9999;padding:8px;width:210px';
  m.innerHTML='<div id="d2" style="padding:12px;font-size:16px;cursor:pointer">🗑️ Delete</div><div id="p2" style="padding:12px;font-size:16px;cursor:pointer">🔒 Private / Public</div>';
  document.body.appendChild(m);
  m.querySelector('#d2').onclick=function(){
   var a=deleted();if(title&&a.indexOf(title)<0)a.push(title);
   localStorage.setItem('fbdeleted',JSON.stringify(a));
   c.style.setProperty('display','none','important');m.remove();};
  m.querySelector('#p2').onclick=function(){
   var pub=[].find.call(c.querySelectorAll('*'),function(x){return !x.children.length&&(x.textContent.trim()==='Public'||x.textContent.trim()==='Only me')});
   if(pub)pub.textContent=pub.textContent.trim()==='Public'?'Only me':'Public';m.remove();};
 };
 c.style.position='relative';c.appendChild(dots);
}
var SI=window.setInterval;
SI(function(){
 var mind=[].find.call(document.querySelectorAll('*'),function(el){return !el.children.length&&el.textContent.indexOf("What's on your mind")>-1&&el.offsetParent});
 var tabs=[].find.call(document.querySelectorAll('*'),function(el){return !el.children.length&&el.textContent.trim()==='Dashboard'&&el.offsetParent});
 var visibleVideo=[].find.call(document.querySelectorAll('video'),function(v){return v.offsetParent});
 if((mind||tabs)&&!visibleVideo&&!document.getElementById('fbhomevideos')){
  var vids=videos();
  if(vids.length){
   var holder=document.createElement('div');holder.id='fbhomevideos';
   vids.slice(0,10).forEach(function(u,i){
    var card=document.createElement('div');card.className='fbvideocard';
    card.style.cssText='background:#fff;border-radius:12px;margin:12px 8px;padding:12px;position:relative';
    var src=picSrc();
    card.innerHTML=(src?'<img src="'+src+'" style="width:44px;height:44px;border-radius:50%;object-fit:cover;float:left;margin-right:10px">':'')
     +'<div style="font-weight:bold;font-size:17px">Javed Ahmed</div>'
     +'<div style="color:#65676b;font-size:13px">'+new Date().toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})+' · 🌐 Public</div>'
     +'<div style="clear:both;height:10px"></div>'
     +'<video src="'+u+'" controls playsinline style="width:100%;border-radius:10px;display:block"></video>'
     +'<div style="display:flex;justify-content:space-around;padding:12px 0 4px;font-size:16px"><span>👍 Like</span><span>💬 Comment</span><span>↗ Share</span></div>';
    holder.appendChild(card);addMenu(card,'video'+i);
   });
   var anchor=mind||tabs;
   var box=anchor;while(box.parentNode&&box.parentNode!==document.body&&box.offsetWidth<document.body.offsetWidth*0.9)box=box.parentNode;
   box.parentNode.insertBefore(holder,box.nextSibling);
  }
 }
 document.querySelectorAll('video,img').forEach(function(media){
  if(media.width<200)return;
  var c=media;
  while(c&&c.textContent.indexOf('Javed Ahmed')<0)c=c.parentNode;
  if(!c||c===document.body||c.dataset.fbhead2)return;
  c.dataset.fbhead2=1;c.style.position='relative';
  var name=[].find.call(c.querySelectorAll('*'),function(e){return !e.children.length&&e.textContent.trim()==='Javed Ahmed'});
  if(name&&!c.querySelector('.fbpp2')){
   var src=picSrc();
   if(src){var im=document.createElement('img');im.src=src;im.className='fbpp2';
    im.style.cssText='width:44px;height:44px;border-radius:50%;object-fit:cover;float:left;margin-right:10px';
    name.parentNode.insertBefore(im,name);}
   var d=document.createElement('div');
   d.textContent=new Date().toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})+' · 🌐 Public';
   d.style.cssText='color:#65676b;font-size:13px';
   name.parentNode.insertBefore(d,name.nextSibling);
  }
  if(!c.querySelector('.fbdots'))addMenu(c,c.textContent.trim().slice(0,60));
 });
},1000);
})();(function(){
function picSrc(){
 var imgs=[].slice.call(document.querySelectorAll('img'));
 var p=imgs.find(function(i){return i.src&&i.width>40&&i.width<220&&Math.abs(i.width-i.height)<30});
 if(p)return p.src;
 for(var k in localStorage){var v=localStorage.getItem(k);if(v&&v.indexOf('data:image')===0)return v}
 return '';
}
function deleted(){try{return JSON.parse(localStorage.getItem('fbdeleted')||'[]')}catch(e){return[]}}
function cardOf(el){
 var c=el;
 while(c&&!(c.textContent.indexOf('Public')>-1&&c.querySelector('video,img')))c=c.parentNode;
 return c;
}
function titleOf(c){
 var t='';c.querySelectorAll('*').forEach(function(el){
  if(!el.children.length&&el.textContent.trim().length>8&&el.textContent.trim()!=='Javed Ahmed'&&!t)t=el.textContent.trim();
 });return t;
}
var SI=window.setInterval;
SI(function(){
 document.querySelectorAll('video').forEach(function(v){
  v.controls=true;v.playsInline=true;v.setAttribute('playsinline','');
  if(!v.src&&v.dataset.src)v.src=v.dataset.src;
  var s=v.querySelector('source');if(!v.src&&s&&s.src)v.src=s.src;
  v.style.display='block';v.style.width='100%';
  if(!v.dataset.fbplay){v.dataset.fbplay=1;v.onclick=function(){v.paused?v.play():v.pause()}}
 });
 var del=deleted();
 document.querySelectorAll('*').forEach(function(el){
  if(el.children.length||el.textContent.trim()!=='...')return;
  var c=cardOf(el);if(!c)return;
  var title=titleOf(c);
  if(title&&del.indexOf(title)>-1){c.style.setProperty('display','none','important');return}
  if(!c.dataset.fbhead){
   c.dataset.fbhead=1;
   var name=[].find.call(c.querySelectorAll('*'),function(e){return !e.children.length&&e.textContent.trim()==='Javed Ahmed'});
   if(name){
    var src=picSrc();
    if(src){var im=document.createElement('img');im.src=src;im.className='fbpp';
     im.style.cssText='width:44px;height:44px;border-radius:50%;object-fit:cover;float:left;margin-right:10px';
     name.parentNode.insertBefore(im,name);}
    var d=document.createElement('div');d.className='fbtime';
    d.textContent=new Date().toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
    d.style.cssText='color:#65676b;font-size:13px';
    var pub=[].find.call(c.querySelectorAll('*'),function(e){return !e.children.length&&e.textContent.trim()==='Public'});
    if(pub)pub.parentNode.insertBefore(d,pub);
   }
  }
  if(!el.dataset.fbmenu){
   el.dataset.fbmenu=1;el.style.cursor='pointer';el.style.fontSize='22px';
   el.onclick=function(e){
    e.stopPropagation();
    var old=document.getElementById('fbmenu');if(old)old.remove();
    var m=document.createElement('div');m.id='fbmenu';
    m.style.cssText='position:fixed;right:16px;top:180px;background:#fff;border-radius:12px;box-shadow:0 4px 24px rgba(0,0,0,.25);z-index:9999;padding:8px;width:200px';
    m.innerHTML='<div id="fbdel" style="padding:12px;font-size:16px;cursor:pointer">🗑️ Delete</div><div id="fbpriv" style="padding:12px;font-size:16px;cursor:pointer">🔒 Private / Public</div>';
    document.body.appendChild(m);
    m.querySelector('#fbdel').onclick=function(){
     var a=deleted();if(title)a.push(title);
     localStorage.setItem('fbdeleted',JSON.stringify(a));
     c.style.setProperty('display','none','important');m.remove();
    };
    m.querySelector('#fbpriv').onclick=function(){
     var pub=[].find.call(c.querySelectorAll('*'),function(x){return !x.children.length&&(x.textContent.trim()==='Public'||x.textContent.trim()==='Only me')});
     if(pub)pub.textContent=pub.textContent.trim()==='Public'?'Only me':'Public';
     m.remove();
    };
   };
  }
 });
 document.querySelectorAll('*').forEach(function(el){
  if(el.children.length||el.textContent.indexOf("What's on your mind")<0)return;
  if(el.dataset.fbmind)return;el.dataset.fbmind=1;el.style.cursor='pointer';
  el.onclick=function(){
   var old=document.getElementById('fbmindbox');if(old)old.remove();
   var box=document.createElement('div');box.id='fbmindbox';
   box.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding-top:80px';
   box.innerHTML='<div style="background:#fff;width:92%;border-radius:14px;padding:16px"><div style="font-size:19px;font-weight:bold;margin-bottom:12px">Create post</div><textarea id="fbmindtext" placeholder="What\'s on your mind, Javed?" style="width:100%;height:110px;font-size:17px;border:0;outline:0;resize:none"></textarea><button id="fbmindpost" style="width:100%;padding:13px;background:#1877f2;color:#fff;border:0;border-radius:8px;font-size:16px;font-weight:bold">Post</button><div id="fbmindclose" style="text-align:center;padding:12px;color:#1877f2;font-weight:bold;cursor:pointer">Back</div></div>';
   document.body.appendChild(box);
   box.querySelector('#fbmindclose').onclick=function(){box.remove()};
   box.querySelector('#fbmindpost').onclick=function(){
    var txt=box.querySelector('#fbmindtext').value.trim();if(!txt)return;
    var posts=JSON.parse(localStorage.getItem('fbmindposts')||'[]');posts.unshift(txt);
    localStorage.setItem('fbmindposts',JSON.stringify(posts));box.remove();location.reload();
   };
  };
 });
},1000);
})();(function(){
var SI=window.setInterval;
SI(function(){
 var btn=[].find.call(document.querySelectorAll('button'),function(b){
  return b.textContent.trim()==='Ruko...'&&b.offsetParent;
 });
 if(!btn)return;
 var box=btn;
 while(box.parentNode&&!box.parentNode.querySelector('img'))box=box.parentNode;
 if(box&&box!==document.body){
  box.style.setProperty('display','none','important');
 }
 var heads=[].filter.call(document.querySelectorAll('*'),function(el){
  return !el.children.length&&el.textContent.trim()==='Log in'&&el.offsetParent&&el.tagName!=='BUTTON';
 });
 heads.forEach(function(h){
  var p=h;
  while(p.parentNode&&!p.parentNode.querySelector('img'))p=p.parentNode;
  if(p&&p!==document.body)p.style.setProperty('display','none','important');
 });
},500);
})();(function(){
if(!document.getElementById('fbfreeze')){
 var st=document.createElement('style');st.id='fbfreeze';
 st.textContent='.fbhide{display:none!important}.fbshowforce{display:block!important}';
 document.head.appendChild(st);
}
var SI=window.setInterval;
SI(function(){
 var heads=[].filter.call(document.querySelectorAll('*'),function(el){
  return !el.children.length&&(el.textContent.trim()==='Log in'||el.textContent.trim()==='Create account')&&el.offsetParent&&el.tagName!=='BUTTON';
 });
 if(!heads.length)return;
 var head=heads[0],isCreate=head.textContent.trim()==='Create account';
 var card=head;
 while(card&&card.querySelectorAll('input').length<2)card=card.parentNode;
 if(!card)return;
 var ins=[].slice.call(card.querySelectorAll('input'));
 var pass=ins[ins.length-1];
 ins.forEach(function(i){
  if(i!==ins[0]&&i!==pass)i.classList.add('fbhide');
  else i.classList.remove('fbhide');
 });
 card.querySelectorAll('a,div,span').forEach(function(el){
  if(el.children.length)return;
  var t=el.textContent.trim();
  if(t==='Password bhool gaye?'||t==='👁️'||t==='👁')el.classList.add('fbhide');
  if(t==='Forgot password?'&&!isCreate){el.classList.remove('fbhide');el.classList.add('fbshowforce')}
  if(t==='← Back'){
   if(isCreate){el.classList.remove('fbhide');el.classList.add('fbshowforce')}
   else{el.classList.add('fbhide');el.classList.remove('fbshowforce')}
  }
 });
},1000);
})();(function(){
var SI=window.setInterval;
SI(function(){
 var heads=[].filter.call(document.querySelectorAll('*'),function(el){
  return !el.children.length&&(el.textContent.trim()==='Log in'||el.textContent.trim()==='Create account')&&el.offsetParent&&el.tagName!=='BUTTON';
 });
 if(!heads.length)return;
 var head=heads[0],isCreate=head.textContent.trim()==='Create account';
 var card=head;
 while(card&&card.querySelectorAll('input').length<2)card=card.parentNode;
 if(!card)return;
 var ins=[].slice.call(card.querySelectorAll('input'));
 var pass=ins[ins.length-1];
 ins.forEach(function(i){
  if(i!==ins[0]&&i!==pass)i.style.setProperty('display','none','important');
 });
 ins[0].style.setProperty('display','block','important');
 pass.style.setProperty('display','block','important');
 var forgot=null;
 card.querySelectorAll('a,div,span').forEach(function(el){
  if(el.children.length)return;
  var t=el.textContent.trim();
  if(t==='Forgot password?')forgot=el;
  if(t==='Password bhool gaye?')el.style.setProperty('display','none','important');
  if(t==='← Back')el.style.setProperty('display',isCreate?'block':'none','important');
 });
 if(forgot&&!isCreate){
  forgot.style.setProperty('display','block','important');
  forgot.style.cssText+=';color:#1877f2;margin:12px 0;cursor:pointer';
  var wrap=pass.closest('.fbpasswrap2');
  if(wrap&&forgot.previousElementSibling!==wrap)wrap.parentNode.insertBefore(forgot,wrap.nextSibling);
 }
 card.querySelectorAll('button').forEach(function(b){
  var t=b.textContent.trim();
  if(t==='Log in'&&!isCreate)b.style.cssText='width:100%;padding:14px;background:#1877f2;color:#fff;border:0;border-radius:8px;font-size:17px;font-weight:bold;display:block;margin-top:12px';
  if(t==='Create account'&&isCreate)b.style.cssText='width:100%;padding:14px;background:#1877f2;color:#fff;border:0;border-radius:8px;font-size:17px;font-weight:bold;display:block;margin-top:12px';
 });
 if(isCreate&&!card.querySelector('.fbback2')){
  var back=document.createElement('div');back.className='fbback2';back.textContent='← Back';
  back.style.cssText='font-size:18px;font-weight:bold;color:#1877f2;cursor:pointer;margin-bottom:12px;display:block';
  back.onclick=function(){
   var login=[].find.call(card.querySelectorAll('button,a,div,span'),function(el){
    return !el.children.length&&el.textContent.trim()==='Log in'&&el!==back;
   });
   if(login)login.click();
  };
  head.parentNode.insertBefore(back,head);
 }
},100);
})();(function(){
var SI=window.setInterval;
SI(function(){
 var heads=[].filter.call(document.querySelectorAll('*'),function(el){
  return !el.children.length&&(el.textContent.trim()==='Login'||el.textContent.trim()==='Log in'||el.textContent.trim()==='Create account')&&el.offsetParent;
 });
 if(!heads.length)return;
 var head=heads[0];
 var card=head;
 while(card&&card.querySelectorAll('input').length<2)card=card.parentNode;
 if(!card)return;
 var isCreate=head.textContent.trim()==='Create account';
 if(!isCreate)head.textContent='Log in';
 var ins=[].slice.call(card.querySelectorAll('input'));
 ins[0].placeholder='Mobile number, email or name';ins[0].type='text';ins[0].style.display='block';
 var pass=ins[ins.length-1];
 ins.forEach(function(i){if(i!==ins[0]&&i!==pass){i.style.display='none';if(i.parentNode&&i.parentNode!==card)i.parentNode.style.display='none'}});
 pass.placeholder='Password';pass.style.display='block';
 if(pass.parentNode)pass.parentNode.style.display='block';
 card.querySelectorAll('button,span,div,a').forEach(function(el){
  var t=el.textContent.trim();
  if(t==='👁️'||t==='👁'||t==='🙈')el.style.display='none';
  if(!el.children.length){
   if(t==='Password bhool gaye?')el.style.display='none';
   if(t==='Login Karo'||t==='Login karo')el.textContent='Log in';
   if(t==='Naya account banao'||t==='Naya Account')el.textContent='Create account';
   if(t==='← Back'&&!isCreate)el.style.display='none';
  }
 });
 var wrap=pass.parentNode;
 if(!wrap||wrap.className!=='fbpasswrap2'){
  wrap=document.createElement('div');wrap.className='fbpasswrap2';
  wrap.style.cssText='position:relative;display:block;width:100%;margin-top:12px';
  ins[0].parentNode.insertBefore(wrap,ins[0].nextSibling);
  wrap.appendChild(pass);
 }
 pass.style.cssText='width:100%;box-sizing:border-box;padding:14px 64px 14px 14px;border:1px solid #ddd;border-radius:8px;font-size:16px;display:block';
 if(!wrap.querySelector('.fbshow2')){
  var b=document.createElement('button');b.className='fbshow2';b.type='button';b.textContent='Show';
  b.style.cssText='position:absolute;right:10px;top:50%;transform:translateY(-50%);border:0;background:none;color:#1877f2;font-weight:bold;font-size:14px;cursor:pointer;z-index:9;padding:6px';
  b.onclick=function(e){e.preventDefault();e.stopPropagation();
   if(pass.type==='password'){pass.type='text';b.textContent='Hide'}
   else{pass.type='password';b.textContent='Show'}};
  wrap.appendChild(b);
 }
},300);
})();(function(){
var SI=window.setInterval;
SI(function(){
 var btn=[].find.call(document.querySelectorAll('button'),function(b){
  return b.textContent.trim()==='Create account'&&b.offsetParent;
 });
 if(!btn)return;
 var card=btn;
 while(card&&card.querySelectorAll('input').length<3)card=card.parentNode;
 if(!card)return;
 var ins=card.querySelectorAll('input');
 ins[0].placeholder='Mobile number, email or name';
 ins[1].style.display='none';
 if(ins[1].parentNode&&ins[1].parentNode!==card)ins[1].parentNode.style.display='none';
 var pass=ins[2];
 pass.placeholder='Password';
 if(!pass.dataset.fbeye2){
  pass.dataset.fbeye2=1;pass.type='password';
  pass.style.cssText='width:100%;box-sizing:border-box;padding:14px 48px 14px 14px;border:1px solid #ddd;border-radius:8px;font-size:16px;display:block';
  var wrap=document.createElement('div');
  wrap.style.cssText='position:relative;margin-top:12px;display:block';
  ins[0].parentNode.insertBefore(wrap,ins[0].nextSibling);
  wrap.appendChild(pass);
  var eye=document.createElement('span');eye.className='fbeye1';eye.textContent='👁️';
  eye.style.cssText='position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:20px;cursor:pointer;z-index:5';
  eye.onclick=function(){
   if(pass.type==='password'){pass.type='text';eye.textContent='🙈'}
   else{pass.type='password';eye.textContent='👁️'}
  };
  wrap.appendChild(eye);
 }
 pass.style.display='block';
 if(pass.parentNode)pass.parentNode.style.display='block';
 card.querySelectorAll('span').forEach(function(s){
  var t=s.textContent.trim();
  if((t==='👁️'||t==='👁'||t==='🙈')&&!s.classList.contains('fbeye1'))s.style.display='none';
 });
 if(!card.querySelector('.fbback')){
  var head=[].find.call(card.querySelectorAll('*'),function(el){
   return !el.children.length&&el.textContent.trim()==='Create account';
  });
  if(head){
   var back=document.createElement('div');back.className='fbback';
   back.textContent='← Back';
   back.style.cssText='font-size:18px;font-weight:bold;color:#1877f2;cursor:pointer;margin-bottom:12px';
   back.onclick=function(){
    var login=[].find.call(card.querySelectorAll('button'),function(b){
     return b.textContent.trim()==='Log in';
    });
    if(login)login.click();
   };
   head.parentNode.insertBefore(back,head);
  }
 }
},800);
})();(function(){
var SI=window.setInterval;
SI(function(){
 var btn=[].find.call(document.querySelectorAll('button'),function(b){
  var t=b.textContent.trim();
  return t==='Log in'||t==='Account Banao'||t==='Create account';
 });
 if(!btn)return;
 var card=btn;
 while(card&&card.querySelectorAll('input').length<2)card=card.parentNode;
 if(!card)return;
 var ins=card.querySelectorAll('input');
 var user=ins[0],pass=ins[1];
 user.type='text';user.placeholder='Mobile number, email or name';
 user.style.display='block';
 pass.placeholder='Password';
 if(!pass.dataset.fbeye){
  pass.dataset.fbeye=1;pass.type='password';
  pass.style.cssText='width:100%;box-sizing:border-box;padding:14px 48px 14px 14px;border:1px solid #ddd;border-radius:8px;font-size:16px;display:block';
  var wrap=document.createElement('div');
  wrap.style.cssText='position:relative;margin-top:12px;display:block';
  user.parentNode.insertBefore(wrap,user.nextSibling);
  wrap.appendChild(pass);
  var eye=document.createElement('span');eye.textContent='👁️';
  eye.style.cssText='position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:20px;cursor:pointer;z-index:5';
  eye.onclick=function(){
   if(pass.type==='password'){pass.type='text';eye.textContent='🙈'}
   else{pass.type='password';eye.textContent='👁️'}
  };
  wrap.appendChild(eye);
 }
 pass.style.display='block';
 if(pass.parentNode)pass.parentNode.style.display='block';
 card.querySelectorAll('*').forEach(function(el){
  if(el.children.length)return;
  var t=el.textContent.trim();
  if(t==='Naya Account')el.textContent='Create account';
  if(t==='Account Banao')el.textContent='Create account';
  if(t==='Login karo')el.textContent='Log in';
 });
},800);
})();(function(){
var SI=window.setInterval;
SI(function(){
 var user=document.querySelector('input[placeholder*="Mobile number"]');
 var pass=document.querySelector('input[placeholder="Password"],input[type=password]');
 if(!user||!pass)return;
 if(pass.dataset.fbshown)return;
 pass.dataset.fbshown=1;
 pass.type='password';pass.placeholder='Password';
 pass.style.cssText='width:100%;box-sizing:border-box;padding:14px 48px 14px 14px;border:1px solid #ddd;border-radius:8px;font-size:16px;display:block';
 var wrap=document.createElement('div');
 wrap.style.cssText='position:relative;margin-top:12px;display:block';
 user.parentNode.insertBefore(wrap,user.nextSibling);
 wrap.appendChild(pass);
 var eye=document.createElement('span');eye.textContent='👁️';
 eye.style.cssText='position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:20px;cursor:pointer;z-index:5';
 eye.onclick=function(){
  if(pass.type==='password'){pass.type='text';eye.textContent='🙈'}
  else{pass.type='password';eye.textContent='👁️'}
 };
 wrap.appendChild(eye);
 document.querySelectorAll('input').forEach(function(i){
  if(i.placeholder&&i.placeholder.toLowerCase().indexOf('naam')>-1)i.placeholder='Name';
  if(i.placeholder&&i.placeholder.toLowerCase().indexOf('email')>-1&&i!==user)i.placeholder='Email';
 });
},800);
})();(function(){
var SI=window.setInterval;
SI(function(){
 var btn=[].find.call(document.querySelectorAll('button'),function(b){return b.textContent.trim()==='Log in'});
 if(!btn)return;
 var card=btn;while(card&&card.querySelectorAll('input').length<1)card=card.parentNode;
 if(!card)return;
 var inputs=card.querySelectorAll('input');
 var user=inputs[0];
 var pass=null;
 inputs.forEach(function(i){if(i!==user)pass=i});
 if(!pass)return;
 if(document.getElementById('fbpasswrap'))return;
 pass.type='password';pass.placeholder='Password';
 pass.style.cssText='width:100%;box-sizing:border-box;padding:14px 48px 14px 14px;border:1px solid #ddd;border-radius:8px;font-size:16px;display:block';
 var wrap=document.createElement('div');wrap.id='fbpasswrap';
 wrap.style.cssText='position:relative;margin-top:12px;display:block';
 user.parentNode.insertBefore(wrap,user.nextSibling);
 wrap.appendChild(pass);
 var eye=document.createElement('span');eye.id='fbeye';eye.textContent='👁️';
 eye.style.cssText='position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:20px;cursor:pointer;z-index:5';
 eye.onclick=function(){
  if(pass.type==='password'){pass.type='text';eye.textContent='🙈'}
  else{pass.type='password';eye.textContent='👁️'}
 };
 wrap.appendChild(eye);
},800);
})();(function(){
var SI=window.setInterval,lastCard=null;
document.addEventListener('click',function(e){
 if(e.target.className==='fbdots')lastCard=e.target.parentNode;
 if(e.target.id==='fbdel'){
  ['fbsavedvideo','fbreelvideo','fbprofilereel'].forEach(function(id){
   var el=document.getElementById(id);if(el)el.remove();
  });
  localStorage.removeItem('fbvideopost');
 }
},true);
SI(function(){
 var homeV=document.querySelector('#fbsavedvideo video');
 if(homeV&&homeV.src){
  document.querySelectorAll('#videosBox video,#fbprofilereel video').forEach(function(v){
   if(!v.src){v.src=homeV.src;v.controls=true;v.load()}
   v.onclick=function(){if(v.paused){v.muted=false;v.play()}else v.pause()};
  });
 }
 var pass=document.querySelector('input[type=password],input[placeholder="Password"]');
 if(pass&&!pass.dataset.fbfixed){
  pass.dataset.fbfixed=1;
  var card=pass;while(card&&card.textContent.indexOf('Login')<0)card=card.parentNode;
  if(!card)return;
  card.querySelectorAll('input').forEach(function(i){
   if(i.placeholder.indexOf('Mobile')>-1)i.placeholder='Mobile number, email or name';
  });
  var wrap=document.createElement('div');
  wrap.style.cssText='position:relative';
  pass.parentNode.insertBefore(wrap,pass);wrap.appendChild(pass);
  pass.style.width='100%';pass.style.boxSizing='border-box';
  var eye=document.createElement('span');eye.textContent='👁️';
  eye.style.cssText='position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:20px;cursor:pointer';
  eye.onclick=function(){pass.type=pass.type==='password'?'text':'password'};
  wrap.appendChild(eye);
  var forgot=0;
  card.querySelectorAll('a,button,span,div').forEach(function(el){
   var t=el.textContent.trim();
   if(t==='👁'||t==='👁️'&&el!==eye){if(el!==eye)el.style.display='none'}
   if(t.indexOf('Password bhool gaye')>-1&&el.children.length===0){
    forgot++;
    if(forgot>1)el.style.display='none';
    else el.textContent='Forgot password?';
   }
   if(t==='Login Karo'&&el.children.length===0){
    el.textContent='Log in';
    el.style.cssText='width:100%;background:#1877f2;color:#fff;border:0;border-radius:8px;padding:14px;font-size:18px;font-weight:700;margin-top:12px';
   }
   if(t==='Naya account banao'&&el.children.length===0){
    el.textContent='Create account';
    el.style.cssText='display:block;text-align:center;border:1px solid #42b883;color:#42b883;border-radius:8px;padding:12px;font-size:17px;font-weight:700;margin-top:14px;text-decoration:none';
   }
   if(t==='Logout ho gaya'&&el.children.length===0)el.style.display='none';
  });
 }
},800);
})();(function(){
var SI=window.setInterval;
function idb(cb){
 var r=indexedDB.open('fbdb2',1);
 r.onupgradeneeded=function(){r.result.createObjectStore('files')};
 r.onsuccess=function(){cb(r.result)};
}
document.addEventListener('change',function(e){
 var f=e.target.files&&e.target.files[0];
 if(f&&f.type.indexOf('video')===0){
  idb(function(db){
   db.transaction('files','readwrite').objectStore('files').put(f,'lastVideo');
  });
 }
},true);
SI(function(){
 document.querySelectorAll('#profileBox>div').forEach(function(c){
  if(c.textContent.indexOf('Profile photo badlo')>-1||c.textContent.indexOf('Dashboard')>-1&&c.querySelector('#fbtabs')){
   c.querySelectorAll('.fblcs,.fbdots').forEach(function(e){e.remove()});
  }
 });
 document.querySelectorAll('video').forEach(function(v){
  if(v.src&&v.readyState>0)return;
  if(v.dataset.trying)return;v.dataset.trying=1;
  idb(function(db){
   var g=db.transaction('files').objectStore('files').get('lastVideo');
   g.onsuccess=function(){
    if(g.result){v.src=URL.createObjectURL(g.result);v.controls=true;v.load()}
    v.dataset.trying='';
   };
   g.onerror=function(){v.dataset.trying=''};
  });
 });
},800);
})();(function(){
var SI=window.setInterval;
function idb(cb){
 var r=indexedDB.open('fbdb',1);
 r.onupgradeneeded=function(){r.result.createObjectStore('files')};
 r.onsuccess=function(){cb(r.result)};
}
function setVideo(v){
 if(v.src)return;
 idb(function(db){
  var g=db.transaction('files').objectStore('files').get('lastVideo');
  g.onsuccess=function(){if(g.result){v.src=URL.createObjectURL(g.result);v.load()}};
 });
}
function cloneVideo(id,parent){
 if(!parent||document.getElementById(id))return;
 var src=document.getElementById('fbsavedvideo');if(!src)return;
 var c=src.cloneNode(true);c.id=id;
 c.querySelectorAll('.fbdots,.fblcs').forEach(function(e){e.remove()});
 var v=c.querySelector('video');v.removeAttribute('src');
 parent.appendChild(c);setVideo(v);
}
window.fbComment=function(btn){
 var card=btn.closest('div[data-fbcard]')||btn.parentNode.parentNode;
 var old=document.getElementById('fbcomments');if(old)old.remove();
 var p=document.createElement('div');p.id='fbcomments';
 p.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:10008;font-family:Arial';
 p.innerHTML='<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:18px 18px 0 0;padding:16px;max-height:70vh;overflow:auto"><b style="font-size:19px">Comments</b><div id="fbclist" style="margin:12px 0"></div><div style="display:flex;gap:8px"><input id="fbcinput" placeholder="Write a comment..." style="flex:1;border:1px solid #ddd;border-radius:24px;padding:12px 16px"><button id="fbcsend" style="background:#1877f2;color:#fff;border:0;border-radius:24px;padding:0 20px;font-weight:700">Send</button></div></div>';
 document.body.appendChild(p);
 p.onclick=function(e){if(e.target===p)p.remove()};
 var key='fbc_'+card.textContent.trim().slice(0,40);
 var list=[];try{list=JSON.parse(localStorage[key]||'[]')}catch(e){}
 function draw(){
  p.querySelector('#fbclist').innerHTML=list.map(function(c){return '<div style="padding:8px 0;border-bottom:1px solid #eee"><b>Javed Ahmed</b><br>'+c+'</div>'}).join('')||'<span style="color:#777">No comments yet</span>';
 }
 draw();
 p.querySelector('#fbcsend').onclick=function(){
  var v=p.querySelector('#fbcinput').value.trim();if(!v)return;
  list.push(v);localStorage[key]=JSON.stringify(list);draw();
  p.querySelector('#fbcinput').value='';
 };
};
SI(function(){
 var saved=document.getElementById('fbsavedvideo');
 if(saved)setVideo(saved.querySelector('video'));
 cloneVideo('fbreelvideo',document.getElementById('videosBox'));
 cloneVideo('fbprofilereel',document.getElementById('profileBox'));
 document.querySelectorAll('#homeBox>div,#profileBox>div,#videosBox>div').forEach(function(c){
  if(c.id==='fbmind'||c.querySelector('#fbtabs'))return;
  if(!c.querySelector('img,video')&&c.textContent.trim().length<10)return;
  if(c.textContent.indexOf('Create Story')>-1)return;
  c.dataset.fbcard=1;c.style.position='relative';
  if(!c.querySelector('.fbdots')){
   var d=document.createElement('span');d.className='fbdots';d.textContent='⋯';
   d.style.cssText='position:absolute;top:8px;right:14px;font-size:26px;font-weight:700;z-index:5';
   c.appendChild(d);
  }
  if(!c.querySelector('.fblcs')){
   var bar=document.createElement('div');bar.className='fblcs';
   bar.style.cssText='display:flex;justify-content:space-around;border-top:1px solid #eee;margin-top:10px;padding-top:10px;font-family:Arial;font-size:16px;color:#555';
   bar.innerHTML='<span class="fblike">👍 Like</span><span class="fbcomment">💬 Comment</span><span class="fbshare">↗ Share</span>';
   c.appendChild(bar);
   bar.querySelector('.fblike').onclick=function(){
    var on=this.dataset.on==='1';
    this.dataset.on=on?'0':'1';
    this.textContent=on?'👍 Like':'👍 Liked 1';
    this.style.color=on?'#555':'#1877f2';this.style.fontWeight=on?'400':'700';
   };
   bar.querySelector('.fbcomment').onclick=function(){fbComment(this)};
   bar.querySelector('.fbshare').onclick=function(){
    if(navigator.share)navigator.share({title:'Javed Social VIP',url:location.href});
    else alert('Link copy ho gaya');
   };
  }
 });
 document.querySelectorAll('video').forEach(function(v){
  v.controls=true;v.setAttribute('playsinline','');
 });
},800);
})();(function(){
var SI=window.setInterval,lastCard=null;
function sig(c){
 var img=c.querySelector('img:not([src=""])');
 var v=c.querySelector('video');
 return (c.textContent.trim().slice(0,80))+'|'+(img?img.src.slice(-60):'')+'|'+(v?'video':'');
}
function deleted(){try{return JSON.parse(localStorage.fbdeleted||'[]')}catch(e){return[]}}
document.addEventListener('click',function(e){
 if(e.target.className==='fbdots')lastCard=e.target.parentNode;
 if(e.target.id==='fbdel'&&lastCard){
  var list=deleted();list.push(sig(lastCard));
  localStorage.fbdeleted=JSON.stringify(list);
 }
 if(e.target.textContent.trim()==='Publish'){
  var t=document.getElementById('fbtitle2')||document.getElementById('fbtitle');
  var d=document.getElementById('fbdesc2')||document.getElementById('fbdesc');
  if(t)localStorage.fbvideopost=JSON.stringify({title:t.value,desc:d?d.value:''});
 }
},true);
function idb(cb){
 var r=indexedDB.open('fbdb',1);
 r.onupgradeneeded=function(){r.result.createObjectStore('files')};
 r.onsuccess=function(){cb(r.result)};
}
SI(function(){
 document.querySelectorAll('span,button,div').forEach(function(el){
  var t=el.textContent.trim();
  if((t==='✕'||t==='×'||t==='X')&&el.children.length===0){
   var r=el.getBoundingClientRect();
   if(r.top<160&&r.right>window.innerWidth-90)el.style.display='none';
  }
 });
 var list=deleted();
 document.querySelectorAll('#homeBox>div,#profileBox>div').forEach(function(c){
  if(list.indexOf(sig(c))>-1)c.style.display='none';
 });
 var home=document.getElementById('homeBox'),mind=document.getElementById('fbmind');
 if(home&&mind&&localStorage.fbvideopost&&!document.getElementById('fbsavedvideo')){
  var data=JSON.parse(localStorage.fbvideopost);
  var card=document.createElement('div');card.id='fbsavedvideo';
  card.style.cssText='background:#fff;margin:10px;border-radius:12px;padding:12px;font-family:Arial;position:relative';
  card.innerHTML='<b>Javed Ahmed</b><div style="color:#777;font-size:13px">🌍 Public</div><h3>'+data.title+'</h3><p>'+data.desc+'</p><video controls playsinline style="width:100%;height:420px;object-fit:cover;background:#000;border-radius:10px"></video>';
  mind.parentNode.insertBefore(card,mind.nextSibling);
  idb(function(db){
   var g=db.transaction('files').objectStore('files').get('lastVideo');
   g.onsuccess=function(){
    if(g.result)card.querySelector('video').src=URL.createObjectURL(g.result);
   };
  });
 }
},800);
})();(function(){
var SI=window.setInterval;
var st=document.createElement('style');
st.textContent='#homeBox video{width:100%!important;height:420px!important;object-fit:cover!important;background:#000}';
document.head.appendChild(st);
function idb(cb){
 var r=indexedDB.open('fbdb',1);
 r.onupgradeneeded=function(){r.result.createObjectStore('files')};
 r.onsuccess=function(){cb(r.result)};
}
document.addEventListener('change',function(e){
 var f=e.target.files&&e.target.files[0];
 if(f&&f.type.indexOf('video')===0){
  idb(function(db){
   db.transaction('files','readwrite').objectStore('files').put(f,'lastVideo');
  });
 }
},true);
function restore(v){
 if(v.dataset.restored)return;v.dataset.restored=1;
 idb(function(db){
  var g=db.transaction('files').objectStore('files').get('lastVideo');
  g.onsuccess=function(){
   if(g.result){v.src=URL.createObjectURL(g.result);v.controls=true;v.load()}
  };
 });
}
function openStory(img,name){
 var old=document.getElementById('fbstoryview');if(old)old.remove();
 var p=document.createElement('div');p.id='fbstoryview';
 p.style.cssText='position:fixed;inset:0;background:#000;z-index:10007;font-family:Arial';
 p.innerHTML='<img src="'+img+'" style="width:100%;height:100%;object-fit:cover">'
 +'<div style="position:absolute;top:0;left:0;right:0;padding:14px;color:#fff;display:flex;align-items:center"><b style="flex:1;font-size:18px">'+name+'</b><span id="fbstoryx" style="font-size:30px">✕</span></div>'
 +'<div style="position:absolute;left:0;right:0;bottom:0;padding:12px;display:flex;gap:8px"><input placeholder="Reply..." style="flex:1;border-radius:24px;border:1px solid #fff;background:transparent;color:#fff;padding:12px 16px"><button style="background:#1877f2;color:#fff;border:0;border-radius:24px;padding:0 20px;font-weight:700">Send</button></div>';
 document.body.appendChild(p);
 p.querySelector('#fbstoryx').onclick=function(){p.remove()};
}
document.addEventListener('click',function(e){
 var img=e.target.closest?e.target.closest('img'):null;
 if(!img)return;
 var home=document.getElementById('homeBox');
 if(!home||!home.contains(img))return;
 var card=img.parentNode;
 if(card&&card.textContent&&(card.textContent.indexOf('M__')>-1||card.textContent.indexOf('Javed Ahmed')>-1)&&card.textContent.length<40){
  e.preventDefault();e.stopPropagation();
  openStory(img.src,card.textContent.trim());
 }
},true);
SI(function(){
 var home=document.getElementById('homeBox'),mind=document.getElementById('fbmind');
 if(home&&mind){
  [].slice.call(home.children).forEach(function(c){
   if(c===mind)return;
   if(c.querySelector&&c.querySelector('video')&&home.firstElementChild===c){
    mind.parentNode.insertBefore(c,mind.nextSibling);
   }
  });
 }
 document.querySelectorAll('#homeBox video,#profileBox video').forEach(function(v){
  v.controls=true;v.setAttribute('playsinline','');
  if(!v.src||v.error||v.networkState===3)restore(v);
 });
},800);
})();(function(){
var SI=window.setInterval;
function cards(){
 var prof=document.getElementById('profileBox');if(!prof)return[];
 return [].filter.call(prof.children,function(d){
  return !d.querySelector('#fbtabs')&&d.textContent.indexOf('Javed')>-1;
 });
}
function section(){
 var s=document.getElementById('fbprofsec');
 if(!s){
  s=document.createElement('div');s.id='fbprofsec';
  s.style.cssText='background:#fff;margin:10px;border-radius:12px;padding:14px;font-family:Arial;display:none';
  var tabs=document.getElementById('fbtabs');
  var card=tabs;while(card&&card.parentNode.id!=='profileBox')card=card.parentNode;
  if(card&&card.nextSibling)card.parentNode.insertBefore(s,card.nextSibling);
  else document.getElementById('profileBox').appendChild(s);
 }
 return s;
}
function showTab(t){
 var s=section();s.style.display='none';s.innerHTML='';
 cards().forEach(function(c){c.style.display=''});
 if(t==='Reels')cards().forEach(function(c){if(!c.querySelector('video'))c.style.display='none'});
 if(t==='Photos')cards().forEach(function(c){if(!c.querySelector('img'))c.style.display='none'});
 if(t==='Friends'){
  cards().forEach(function(c){c.style.display='none'});
  s.style.display='block';
  var fb=document.getElementById('friendsBox');
  s.innerHTML='<b style="font-size:19px">Friends</b>'+(fb?fb.innerHTML:'');
 }
 if(t==='Dashboard'){
  cards().forEach(function(c){c.style.display='none'});
  var reels=cards().filter(function(c){return c.querySelector('video')}).length;
  var photos=cards().filter(function(c){return c.querySelector('img')}).length;
  s.style.display='block';
  s.innerHTML='<b style="font-size:19px">Dashboard</b><p>Posts: '+cards().length+'</p><p>Reels: '+reels+'</p><p>Photos: '+photos+'</p><p>Friends: 4</p>';
 }
}
document.addEventListener('click',function(e){
 var b=e.target.closest?e.target.closest('.fbtab'):null;
 if(b){
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  document.querySelectorAll('.fbtab').forEach(function(x){x.style.background='#fff';x.style.color='#555'});
  b.style.background='#e7f3ff';b.style.color='#1877f2';
  showTab(b.textContent.trim());
 }
},true);
function menu(card){
 var old=document.getElementById('fbpostmenu');if(old)old.remove();
 var p=document.createElement('div');p.id='fbpostmenu';
 p.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:10006;font-family:Arial';
 p.innerHTML='<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:18px 18px 0 0;padding:16px">'
 +'<div id="fbdel" style="padding:15px 4px;border-bottom:1px solid #eee;font-size:17px;color:#d93025">🗑️ Delete</div>'
 +'<div id="fbpriv" style="padding:15px 4px;border-bottom:1px solid #eee;font-size:17px">🔒 Make private (Only me)</div>'
 +'<div id="fbpub" style="padding:15px 4px;font-size:17px">🌍 Make public</div></div>';
 document.body.appendChild(p);
 p.onclick=function(e){if(e.target===p)p.remove()};
 p.querySelector('#fbdel').onclick=function(){card.remove();p.remove()};
 p.querySelector('#fbpriv').onclick=function(){
  if(!card.querySelector('.fbonlyme')){
   var tag=document.createElement('div');tag.className='fbonlyme';tag.textContent='🔒 Only me';tag.style.color='#777';
   card.appendChild(tag);
  }
  var prof=document.getElementById('profileBox');
  if(card.parentNode!==prof)prof.appendChild(card);
  p.remove();
 };
 p.querySelector('#fbpub').onclick=function(){
  var tag=card.querySelector('.fbonlyme');if(tag)tag.remove();p.remove();
 };
}
SI(function(){
 document.querySelectorAll('#profileBox>div,#homeBox>div').forEach(function(c){
  if(c.querySelector('#fbtabs'))return;
  if(c.textContent.indexOf('Javed Ahmed')<0)return;
  if(c.querySelector('.fbdots'))return;
  c.style.position='relative';
  var d=document.createElement('span');d.className='fbdots';d.textContent='⋯';
  d.style.cssText='position:absolute;top:8px;right:14px;font-size:26px;font-weight:700;cursor:pointer;z-index:5';
  d.onclick=function(e){e.stopPropagation();menu(c)};
  c.appendChild(d);
 });
},800);
})();(function(){
var SI=window.setInterval;
window.fbAudience='Public';
var st=document.createElement('style');
st.textContent='#viewer{display:none!important}';
document.head.appendChild(st);
function audienceSheet(){
 var old=document.getElementById('fbaudsheet');if(old)old.remove();
 var p=document.createElement('div');p.id='fbaudsheet';
 p.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:10005;font-family:Arial';
 p.innerHTML='<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:18px 18px 0 0;padding:16px"><b style="font-size:20px">Who can see this?</b><div id="fbauditems"></div></div>';
 document.body.appendChild(p);
 p.onclick=function(e){if(e.target===p)p.remove()};
 var items=[['🌍','Public','Sab dekh sakte hain'],['👥','Friends','Sirf dost dekh sakte hain'],['🔒','Only me','Sirf tum dekh sakte ho']];
 var box=p.querySelector('#fbauditems');
 items.forEach(function(it){
  var d=document.createElement('div');
  d.style.cssText='display:flex;align-items:center;padding:15px 4px;border-bottom:1px solid #eee';
  d.innerHTML='<span style="width:44px;font-size:24px">'+it[0]+'</span><span style="flex:1"><b style="font-size:17px">'+it[1]+'</b><br><small style="color:#777">'+it[2]+'</small></span>'+(window.fbAudience===it[1]?'🔵':'⚪');
  d.onclick=function(){
   window.fbAudience=it[1];
   ['fbaud','fbaud2'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=it[1]});
   p.remove();
  };
  box.appendChild(d);
 });
}
document.addEventListener('click',function(e){
 var d=e.target.closest?e.target.closest('div'):null;
 if(d&&d.textContent.indexOf('Audience')>-1&&d.textContent.length<40){
  e.preventDefault();e.stopPropagation();audienceSheet();return;
 }
 if(e.target.id==='fbpub2'||e.target.textContent.trim()==='Publish'){
  if(window.fbAudience==='Only me'){
   setTimeout(function(){
    var home=document.getElementById('homeBox'),prof=document.getElementById('profileBox');
    if(home&&prof&&home.firstElementChild){
     var card=home.firstElementChild;
     var tag=document.createElement('div');tag.textContent='🔒 Only me';tag.style.color='#777';
     card.appendChild(tag);prof.appendChild(card);
    }
   },300);
  }
 }
},true);
SI(function(){
 document.querySelectorAll('div').forEach(function(d){
  if(d.querySelector&&d.querySelector('input[placeholder*="Reply"]'))d.style.display='none';
 });
 var home=document.getElementById('homeBox');
 if(home&&home.offsetParent!==null){
  home.querySelectorAll('div').forEach(function(d){
   if(d.textContent.indexOf('Create Post')>-1&&d.querySelector('input')&&d.textContent.length<300)d.style.display='none';
  });
  if(!document.getElementById('fbmind')){
   var bar=document.createElement('div');bar.id='fbmind';
   bar.style.cssText='background:#fff;margin:10px;border-radius:12px;padding:12px;display:flex;align-items:center;gap:10px;font-family:Arial';
   bar.innerHTML='<span style="width:42px;height:42px;border-radius:50%;background:#e4e6eb;display:flex;align-items:center;justify-content:center;font-size:22px">👤</span><span style="flex:1;border:1px solid #ddd;border-radius:24px;padding:11px 16px;color:#555">What\'s on your mind, Javed?</span>';
   bar.onclick=function(){if(window.fbCreateMenu)fbCreateMenu()};
   var stories=home.querySelector('div');
   if(stories&&stories.nextSibling)home.insertBefore(bar,stories.nextSibling);
   else home.insertBefore(bar,home.firstChild);
  }
 }
},800);
})();(function(){
function fixVideoPage(){
 setTimeout(function(){
  var box=document.getElementById('videosBox');if(!box)return;
  box.querySelectorAll('div').forEach(function(d){
   if(d.textContent.indexOf('Video Upload Karo')>-1&&d.querySelector('input'))d.style.display='none';
  });
  if(document.getElementById('fbreels'))return;
  var srcs=[];
  document.querySelectorAll('#homeBox video,#profileBox video').forEach(function(v){if(v.src&&srcs.indexOf(v.src)<0)srcs.push(v.src)});
  var list=document.createElement('div');list.id='fbreels';
  if(!srcs.length){
   list.innerHTML='<div style="background:#fff;margin:10px;border-radius:12px;padding:18px;font-family:Arial">No reels yet. Upar + dabaa kar pehli reel lagao.</div>';
  }else{
   srcs.forEach(function(s){
    var v=document.createElement('video');
    v.src=s;v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');
    v.style.cssText='width:100%;height:78vh;object-fit:cover;background:#000;display:block;margin-bottom:8px';
    v.onclick=function(){if(v.paused){v.muted=false;v.play()}else v.pause()};
    list.appendChild(v);
   });
  }
  box.appendChild(list);
  var first=list.querySelector('video');if(first)first.play().catch(function(){});
 },700);
}
document.addEventListener('click',function(e){
 var s=e.target.closest?e.target.closest('span'):null;
 if(!s)return;
 var t=s.textContent.trim();
 if(t==='+'){e.preventDefault();e.stopPropagation();if(window.fbUpload)fbUpload();return}
 if(t.indexOf('🔔')>-1){e.preventDefault();e.stopPropagation();if(window.fbNotif)fbNotif();return}
 if(t.indexOf('🎬')>-1){fixVideoPage()}
},true);
window.fbFixVideoPage=fixVideoPage;
})();(function(){
var SI=window.setInterval,file=null,url='';
function row(icon,text,id){
 return '<div style="display:flex;align-items:center;padding:15px 4px;border-bottom:1px solid #eee;font-size:17px"><span style="width:38px;font-size:22px">'+icon+'</span><span style="flex:1">'+text+'</span><span id="'+id+'" style="color:#777"></span><span style="color:#999;margin-left:8px">›</span></div>';
}
function sheet(){
 var p=document.getElementById('fbedit');
 if(p)p.remove();
 p=document.createElement('div');p.id='fbedit';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:10001;overflow:auto;font-family:Arial;padding-bottom:80px';
 p.innerHTML='<div style="display:flex;align-items:center;padding:12px"><span style="font-size:26px;margin-right:14px" onclick="document.getElementById(\'fbedit\').remove()">←</span><b style="font-size:21px;flex:1">New reel</b><span>⚙️</span></div>'
 +'<video src="'+url+'" controls playsinline style="width:100%;height:300px;object-fit:cover;background:#000"></video>'
 +'<div style="padding:14px">'
 +'<input id="fbtitle" placeholder="Add a title..." style="width:100%;border:0;border-bottom:1px solid #ddd;padding:14px 2px;font-size:18px;outline:0;box-sizing:border-box">'
 +'<textarea id="fbdesc" placeholder="Describe your reel... #hashtags" rows="3" style="width:100%;border:0;border-bottom:1px solid #ddd;padding:14px 2px;font-size:17px;outline:0;box-sizing:border-box"></textarea>'
 +'<div onclick="fbPick(\'Location\',\'fbloc\')">'+row('📍','Add location','fbloc')+'</div>'
 +'<div onclick="fbPick(\'Tags\',\'fbtags\')">'+row('#','Add tags','fbtags')+'</div>'
 +'<div onclick="fbPick(\'Music\',\'fbmusic\')">'+row('🎵','Add music','fbmusic')+'</div>'
 +row('👥','Audience','fbaud')
 +'<div style="display:flex;align-items:center;padding:15px 4px;border-bottom:1px solid #eee;font-size:17px"><span style="width:38px;font-size:22px">⭕</span><span style="flex:1">Share to story</span><input type="checkbox" id="fbstory" style="width:24px;height:24px"></div>'
 +'<div style="display:flex;align-items:center;padding:15px 4px;border-bottom:1px solid #eee;font-size:17px"><span style="width:38px;font-size:22px">🤖</span><span style="flex:1">AI label</span><input type="checkbox" id="fbai" style="width:24px;height:24px"></div>'
 +'<div style="display:flex;align-items:center;padding:15px 4px;border-bottom:1px solid #eee;font-size:17px"><span style="width:38px;font-size:22px">🕐</span><span style="flex:1">Schedule</span><input type="datetime-local" id="fbsched" style="border:0;font-size:15px"></div>'
 +'</div>'
 +'<div style="position:fixed;left:0;right:0;bottom:0;background:#fff;padding:12px;border-top:1px solid #ddd"><button onclick="fbPublish()" style="width:100%;background:#1877f2;color:#fff;border:0;border-radius:8px;padding:14px;font-size:18px;font-weight:700">Publish</button></div>';
 document.body.appendChild(p);
 document.getElementById('fbaud').textContent='Public';
}
window.fbPick=function(name,id){
 var v=prompt(name+' likho');if(v)document.getElementById(id).textContent=v;
};
window.fbPublish=function(){
 var title=document.getElementById('fbtitle').value;
 var desc=document.getElementById('fbdesc').value;
 if(window.uploadReel){uploadReel(file,title,desc)}
 var home=document.getElementById('homeBox');
 if(home){
  var card=document.createElement('div');
  card.style.cssText='background:#fff;margin:10px;border-radius:12px;padding:12px;font-family:Arial';
  card.innerHTML='<b>'+(title||'New reel')+'</b><p>'+desc+'</p><video src="'+url+'" controls playsinline style="width:100%;border-radius:10px;background:#000"></video>';
  home.insertBefore(card,home.firstChild);
 }
 document.getElementById('fbedit').remove();
 go('homeBox');
 alert('Publish ho gaya');
};
function myUpload(){
 var f=document.createElement('input');f.type='file';f.accept='video/*';
 f.onchange=function(){file=f.files[0];if(!file)return;url=URL.createObjectURL(file);sheet()};
 f.click();
}
SI(function(){window.fbUpload=myUpload},800);
})();(function(){
var SI=window.setInterval;
window.fbUpload=function(){
 var f=document.querySelector('input[type=file]');
 if(f){f.accept='video/*,image/*';f.click();return}
 f=document.createElement('input');f.type='file';f.accept='video/*,image/*';f.style.display='none';
 f.onchange=function(){
  var file=f.files[0];if(!file)return;
  if(window.openReelEditor)return openReelEditor(file);
  if(window.startReelUpload)return startReelUpload(file);
  if(window.uploadReel)return uploadReel(file);
  if(window.handleReelFile)return handleReelFile(file);
  alert('Video select ho gayi: '+file.name);
 };
 document.body.appendChild(f);f.click();
};
window.fbNotif=function(){
 var p=document.getElementById('fbnotif');
 if(!p){
  p=document.createElement('div');p.id='fbnotif';
  p.style.cssText='position:fixed;top:105px;left:0;right:0;bottom:0;background:#fff;z-index:9998;padding:16px;font-family:Arial;overflow:auto';
  p.innerHTML='<div style="display:flex;align-items:center"><span style="font-size:26px;margin-right:12px" onclick="document.getElementById(\'fbnotif\').style.display=\'none\'">←</span><b style="font-size:24px">Notifications</b></div><p style="color:#555;margin-top:24px">No notifications yet</p>';
  document.body.appendChild(p);
 }
 p.style.display='block';
};
window.fbTab=function(t,btn){
 document.querySelectorAll('.fbtab').forEach(function(b){b.style.background='#fff';b.style.color='#555'});
 btn.style.background='#e7f3ff';btn.style.color='#1877f2';
 if(t==='Reels'){go('videosBox');loadVideos();setTimeout(fbFixVideo,600)}
 if(t==='Friends'){go('friendsBox');loadFriends()}
 if(t==='Dashboard'){var d=[].find.call(document.querySelectorAll('button'),function(b){return b.textContent.indexOf('Dashboard')>-1});if(d)d.click()}
 if(t==='All'||t==='Photos')window.scrollTo(0,document.body.scrollHeight);
};
SI(function(){
 var top=document.getElementById('fbtop');
 if(top&&!top.dataset.fix2){
  top.dataset.fix2=1;
  top.querySelectorAll('span').forEach(function(s){
   if(s.textContent.trim()==='+')s.onclick=fbUpload;
   if(s.textContent.indexOf('🔔')>-1)s.onclick=fbNotif;
  });
 }
 var prof=document.getElementById('profileBox');
 if(prof&&prof.offsetParent!==null&&!document.getElementById('fbtabs')){
  var dash=[].find.call(prof.querySelectorAll('button'),function(b){return b.textContent.indexOf('Dashboard')>-1});
  if(!dash)return;
  dash.textContent='📊 Dashboard';
  var row=document.createElement('div');
  row.style.cssText='display:flex;gap:8px;margin:10px 14px';
  dash.parentNode.insertBefore(row,dash);
  dash.style.cssText='flex:1;background:#1877f2;color:#fff;border:0;border-radius:8px;padding:12px;font-size:17px;font-weight:700';
  row.appendChild(dash);
  var cr=document.createElement('button');
  cr.textContent='+ Create';
  cr.style.cssText='flex:1;background:#e4e6eb;border:0;border-radius:8px;padding:12px;font-size:17px;font-weight:700';
  cr.onclick=fbUpload;row.appendChild(cr);
  var tabs=document.createElement('div');tabs.id='fbtabs';
  tabs.style.cssText='display:flex;gap:6px;overflow-x:auto;padding:8px 14px;white-space:nowrap';
  ['All','Reels','Photos','Friends','Dashboard'].forEach(function(t){
   var b=document.createElement('button');b.className='fbtab';b.textContent=t;
   b.style.cssText='border:0;border-radius:20px;padding:9px 18px;font-size:17px;background:#fff;color:#555;font-weight:600';
   b.onclick=function(){fbTab(t,b)};tabs.appendChild(b);
  });
  row.parentNode.insertBefore(tabs,row.nextSibling);
 }
},800);
})();(function(){
window.setInterval=function(){return 0};
var old=document.getElementById('f2topplus');if(old)old.remove();
var nav=document.querySelector('nav');if(nav)nav.style.display='none';
var bar=document.createElement('div');
bar.id='fbtop';
bar.style.cssText='position:fixed;top:0;left:0;right:0;background:#fff;z-index:9999;border-bottom:1px solid #ddd;font-family:Arial';
bar.innerHTML='<div style="display:flex;align-items:center;padding:8px 12px"><span style="font-size:26px;margin-right:8px" onclick="go(\'menuBox\');loadMenu()">☰</span><span style="color:#1877f2;font-size:28px;font-weight:800;flex:1">javed</span><span style="font-size:24px;border:2px solid #000;border-radius:8px;width:34px;height:34px;text-align:center;line-height:32px;margin-right:14px" onclick="document.getElementById(\'f2file\')?document.getElementById(\'f2file\').click():alert(\'Upload\')">+</span><span style="font-size:26px;margin-right:14px">⌕</span><span style="font-size:24px" onclick="go(\'chatBox\');loadChat()">💬</span></div>'
+'<div style="display:flex;justify-content:space-around;padding:6px 0;font-size:26px">'
+'<span onclick="go(\'homeBox\');loadAll()">🏠</span>'
+'<span onclick="go(\'videosBox\');loadVideos();setTimeout(fbFixVideo,600)">🎬</span>'
+'<span onclick="go(\'friendsBox\');loadFriends()">👥</span>'
+'<span>🔔</span>'
+'<span onclick="go(\'profileBox\');loadProfile()">👤</span></div>';
document.body.appendChild(bar);
document.body.style.paddingTop='105px';
window.fbFixVideo=function(){
 document.querySelectorAll('#videosBox video,#f2reellist video').forEach(function(v){
  if(v.dataset.fb)return;
  var n=document.createElement('video');
  n.src=v.src;n.muted=true;n.loop=true;n.playsInline=true;n.setAttribute('playsinline','');
  n.style.cssText='width:100%;height:78vh;object-fit:cover;background:#000;display:block';
  n.dataset.fb=1;
  n.onclick=function(){if(n.paused){n.muted=false;n.play()}else n.pause()};
  v.parentNode.replaceChild(n,v);
  n.play().catch(function(){});
 });
 var viewer=document.getElementById('viewer');
 if(viewer)viewer.style.display='none';
};
})();setInterval(function(){
 var tp=document.getElementById('f2topplus');
 if(tp&&!tp.dataset.fixedpos){
  tp.dataset.fixedpos=1;
  tp.style.bottom='auto';
  tp.style.top=(window.innerHeight-62)+'px';
 }
 document.querySelectorAll('#f2reellist video').forEach(function(v,i){
  if(v.dataset.clean)return;
  var nv=document.createElement('video');
  nv.src=v.src;
  nv.muted=true;nv.loop=true;nv.playsInline=true;
  nv.setAttribute('playsinline','');
  nv.style.cssText='width:100%;height:100%;object-fit:cover';
  nv.dataset.clean=1;
  nv.onclick=function(){if(nv.paused){nv.muted=false;nv.play()}else nv.pause()};
  v.parentNode.replaceChild(nv,v);
  if(i===0)nv.play().catch(function(){});
 });
},700);
setInterval(function(){
 var tp=document.getElementById('f2topplus');
 if(tp&&!tp.dataset.stable){
  tp.dataset.stable=1;
  tp.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:5px;width:50px;height:50px;border:0;border-radius:50%;background:#1877f2;color:#fff;font-size:32px;font-weight:700;box-shadow:0 2px 10px rgba(0,0,0,.35);z-index:10000;line-height:1';
 }
 var viewer=document.getElementById('viewer');
 if(viewer){
  var img=viewer.querySelector('img,video');
  var hasMedia=img&&(img.src&&img.src!==location.href);
  if(!hasMedia&&viewer.style.display!=='none')viewer.style.display='none';
 }
},800);
setInterval(function(){
 var tp=document.getElementById('f2topplus');
 if(tp)tp.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:5px;width:50px;height:50px;border:0;border-radius:50%;background:#1877f2;color:#fff;font-size:32px;font-weight:700;box-shadow:0 2px 10px rgba(0,0,0,.35);z-index:10000;line-height:1';
 document.querySelectorAll('input').forEach(function(x){
  if(x.placeholder&&x.placeholder.indexOf('Reply likho')!==-1){
   var bar=x;
   while(bar.parentNode&&bar!==document.body){
    if(getComputedStyle(bar).position==='fixed')break;
    bar=bar.parentNode;
   }
   if(bar&&bar!==document.body)bar.style.display='none';
   document.querySelectorAll('button,div,span').forEach(function(el){
    var t=el.textContent.trim();
    if((t==='✕'||t==='×'||t==='X')&&el.children.length===0){
     var r=el.getBoundingClientRect();
     if(r.top<120&&r.right>window.innerWidth-80)el.style.display='none';
    }
   });
  }
 });
},500);
setInterval(function(){
 var tp=document.getElementById('f2topplus');
 if(tp)tp.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:82px;width:56px;height:56px;border:0;border-radius:50%;background:#1877f2;color:#fff;font-size:34px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.35);z-index:10000;line-height:1';
 var reels=document.getElementById('f2reels');
 if(reels){
  reels.style.paddingLeft='0';
  reels.style.marginLeft='0';
  reels.style.width='100%';
  var head=reels.children[0];
  if(head)head.style.paddingLeft='52px';
 }
 var list=document.getElementById('f2reellist');
 if(list){
  list.style.width='100%';
  Array.prototype.forEach.call(list.children,function(card){
   card.style.width='100%';
   card.style.marginLeft='0';
   card.style.marginRight='0';
  });
 }
 var vbox=document.getElementById('videosBox');
 if(vbox&&vbox.offsetParent!==null){
  vbox.style.paddingLeft='8px';
  vbox.style.paddingRight='8px';
  document.querySelectorAll('input').forEach(function(x){
   if(x.placeholder&&x.placeholder.indexOf('Reply likho')!==-1){
    x.placeholder='Reply...';
    var bar=x;
    for(var i=0;i<4&&bar.parentNode;i++)bar=bar.parentNode;
    if(bar!==document.body)bar.style.display='none';
   }
  });
 }
},500);
setInterval(function(){
 var oldPlus=document.querySelector('#f2reels #f2plus');
 if(oldPlus)oldPlus.style.display='none';
 var reels=document.getElementById('f2reels');
 if(reels)reels.style.paddingLeft='52px';
 if(!document.getElementById('f2topplus')){
  var tp=document.createElement('button');tp.id='f2topplus';tp.textContent='+';
  tp.style.cssText='position:fixed;top:9px;right:158px;width:38px;height:38px;border:0;border-radius:50%;background:#fff;color:#1877f2;font-size:26px;font-weight:700;z-index:10000;line-height:1';
  tp.onclick=function(){
   var up=document.getElementById('f2upbtn');
   if(up){up.textContent='Video Upload Karo';up.click();return}
   if(window.go)go('videosBox');
   setTimeout(function(){
    var up2=document.getElementById('f2upbtn');
    if(up2){up2.textContent='Video Upload Karo';up2.click()}
   },500);
  };
  document.body.appendChild(tp);
 }
 var list=document.getElementById('f2reellist');
 if(!list||list.children.length||list.dataset.loading)return;
 if(Date.now()-(+list.dataset.tried||0)<3000)return;
 list.dataset.tried=Date.now();list.dataset.loading=1;
 var r=indexedDB.open('f2vid',1);
 r.onerror=function(){list.dataset.loading=''};
 r.onsuccess=function(){
  try{
   var s=r.result.transaction('v').objectStore('v');
   s.openCursor().onsuccess=function(ev){
    var c=ev.target.result;
    if(!c){list.dataset.loading='';return}
    var card=document.createElement('div');
    card.style.cssText='position:relative;background:#000;border-radius:16px;overflow:hidden;margin:0 0 14px;height:calc(100vh - 210px);min-height:420px';
    card.innerHTML='<video autoplay muted loop playsinline style="width:100%;height:100%;object-fit:cover"></video><div style="position:absolute;left:12px;right:76px;bottom:14px;color:#fff;text-shadow:0 1px 4px #000"><b>Javed Ahmed</b><div class="t" style="font-weight:700"></div><div class="m"></div></div><div style="position:absolute;right:10px;bottom:14px;display:flex;flex-direction:column;gap:14px"><button class="lk" style="width:48px;height:48px;border:0;border-radius:50%;background:rgba(255,255,255,.9);font-size:20px">👍</button><button style="width:48px;height:48px;border:0;border-radius:50%;background:rgba(255,255,255,.9);font-size:20px">💬</button><button style="width:48px;height:48px;border:0;border-radius:50%;background:rgba(255,255,255,.9);font-size:20px">↗</button></div>';
    card.querySelector('.t').textContent=c.value.title||localStorage.getItem('f2title')||'My Reel';
    var desc=localStorage.getItem('f2desc')||'',loc=localStorage.getItem('f2loc')||'',tags=localStorage.getItem('f2tags')||'';
    card.querySelector('.m').textContent=[desc,loc?'📍 '+loc:'',tags].filter(Boolean).join('  ');
    var v=card.querySelector('video');
    v.src=URL.createObjectURL(c.value.blob);
    v.onclick=function(){if(v.paused){v.muted=false;v.play()}else v.pause()};
    var lk=card.querySelector('.lk');
    lk.onclick=function(){lk.textContent=lk.textContent==='👍'?'❤️':'👍'};
    list.prepend(card);
    v.play().catch(function(){});
    c.continue();
   };
  }catch(e){list.dataset.loading=''}
 };
},600);
setInterval(function(){
 document.querySelectorAll('button').forEach(function(b){
  var t=b.textContent.trim();
  if(t==='Upload Video'||t==='Video Upload Karo'){b.id='f2upbtn';b.style.display='none'}
 });
 var vbox=document.getElementById('videosBox');
 if(vbox&&vbox.offsetParent!==null&&!document.getElementById('f2reels')){
  var oldPlus=document.getElementById('f2plus');if(oldPlus)oldPlus.remove();
  Array.prototype.forEach.call(vbox.children,function(ch){ch.style.display='none'});
  var wrap=document.createElement('div');wrap.id='f2reels';
  wrap.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;padding:6px 2px 10px"><b style="font-size:22px">Reels</b><button id="f2plus" style="width:44px;height:44px;border:0;border-radius:50%;background:#1877f2;color:#fff;font-size:28px;font-weight:700">+</button></div><div id="f2reellist"></div>';
  vbox.appendChild(wrap);
  document.getElementById('f2plus').onclick=function(){
   var up=document.getElementById('f2upbtn');
   if(up){up.textContent='Video Upload Karo';up.click()}
  };
  var r=indexedDB.open('f2vid',1);
  r.onsuccess=function(){
   try{
    var s=r.result.transaction('v').objectStore('v');
    s.openCursor().onsuccess=function(ev){
     var c=ev.target.result;if(!c)return;
     var card=document.createElement('div');
     card.style.cssText='position:relative;background:#000;border-radius:16px;overflow:hidden;margin:0 0 14px;height:calc(100vh - 210px);min-height:420px';
     card.innerHTML='<video autoplay muted loop playsinline style="width:100%;height:100%;object-fit:cover"></video><div style="position:absolute;left:12px;right:76px;bottom:14px;color:#fff;text-shadow:0 1px 4px #000"><b>Javed Ahmed</b><div class="t" style="font-weight:700"></div><div class="m"></div></div><div style="position:absolute;right:10px;bottom:14px;display:flex;flex-direction:column;gap:14px;text-align:center;color:#fff"><button class="lk" style="width:48px;height:48px;border:0;border-radius:50%;background:rgba(255,255,255,.9);font-size:20px">👍</button><button style="width:48px;height:48px;border:0;border-radius:50%;background:rgba(255,255,255,.9);font-size:20px">💬</button><button style="width:48px;height:48px;border:0;border-radius:50%;background:rgba(255,255,255,.9);font-size:20px">↗</button></div>';
     card.querySelector('.t').textContent=c.value.title||localStorage.getItem('f2title')||'My Reel';
     var desc=localStorage.getItem('f2desc')||'',loc=localStorage.getItem('f2loc')||'',tags=localStorage.getItem('f2tags')||'';
     card.querySelector('.m').textContent=[desc,loc?'📍 '+loc:'',tags].filter(Boolean).join('  ');
     var v=card.querySelector('video');
     v.src=URL.createObjectURL(c.value.blob);
     v.onclick=function(){if(v.paused){v.muted=false;v.play()}else v.pause()};
     var lk=card.querySelector('.lk');
     lk.onclick=function(){lk.textContent=lk.textContent==='👍'?'❤️':'👍'};
     document.getElementById('f2reellist').prepend(card);
     v.play().catch(function(){});
     c.continue();
    };
   }catch(e){}
  };
 }
 var home=document.getElementById('homeBox');
 if(!home||home.offsetParent===null||document.getElementById('f2home'))return;
 var bar=null;
 home.querySelectorAll('div').forEach(function(d){
  if(!bar&&d.textContent.indexOf("What's on your mind, Javed?")!==-1&&d.children.length>=2&&d.children.length<=4)bar=d;
 });
 if(!bar)return;
 var hw=document.createElement('div');hw.id='f2home';
 bar.parentNode.insertBefore(hw,bar.nextSibling);
 var r2=indexedDB.open('f2vid',1);
 r2.onsuccess=function(){
  try{
   var s2=r2.result.transaction('v').objectStore('v');
   s2.openCursor().onsuccess=function(ev){
    var c=ev.target.result;if(!c)return;
    var card=document.createElement('div');
    card.style.cssText='background:#fff;border-radius:14px;padding:12px;margin:10px 0';
    card.innerHTML='<b>Javed Ahmed</b><div class="t" style="font-weight:700;margin:4px 0"></div><div class="m" style="color:#333"></div><video controls playsinline style="width:100%;border-radius:12px;margin-top:8px"></video><div style="display:flex;gap:8px;margin-top:8px"><button style="flex:1;padding:10px;border:0;border-radius:8px;background:#eef3ff;font-weight:700">👍 Like</button><button style="flex:1;padding:10px;border:0;border-radius:8px;background:#eef3ff;font-weight:700">💬 Comment</button><button style="flex:1;padding:10px;border:0;border-radius:8px;background:#eef3ff;font-weight:700">↗ Share</button></div>';
    card.querySelector('.t').textContent=c.value.title||localStorage.getItem('f2title')||'My Reel';
    var desc=localStorage.getItem('f2desc')||'',loc=localStorage.getItem('f2loc')||'',tags=localStorage.getItem('f2tags')||'';
    card.querySelector('.m').textContent=[desc,loc?'📍 '+loc:'',tags].filter(Boolean).join('  ');
    card.querySelector('video').src=URL.createObjectURL(c.value.blob);
    var like=card.querySelectorAll('button')[0];
    like.onclick=function(){like.textContent=like.textContent.indexOf('❤️')===-1?'❤️ Liked':'👍 Like'};
    hw.prepend(card);
    c.continue();
   };
  }catch(e){}
 };
},600);
document.addEventListener('click',function(ev){
 if(ev.target.textContent.trim()==='Upload Video')ev.target.textContent='Video Upload Karo';
},true);
setInterval(function(){
 var map=[
  ['Description / Kya soch rahy ho?',"What's on your mind?"],
  ['Kya soch rahe ho?',"What's on your mind?"],
  ['Location, jes y Quetta','Location, e.g. Quetta'],
  ['Location, jesy Quetta','Location, e.g. Quetta'],
  ['Post Karo','Post'],
  ['Video Upload Karo','Upload Video'],
  ['Reel Publish Karo','Publish Reel'],
  ['Video Kaato','Trim Video'],
  ['Shuru se kaato','Trim from start'],
  ['Aakhir yahan tak rakho','Keep until'],
  ['Title likho','Write a title'],
  ['Description likho','Write a description'],
  ['Location, maslan Quetta','Location, e.g. Quetta'],
  ['Tags, maslan #bike #race','Tags, e.g. #bike #race'],
  ['Publish ho rahi hai...','Publishing...'],
  ['Save ho rahi hai...','Publishing...'],
  ['Video pakar raha hon...','Publishing...'],
  ['Publish ho gayi','Published'],
  ['Meri Reel','My Reel'],
  ['Password bhool gaye?','Forgot password?'],
  [' second',' seconds']
 ];
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){
  var t=n.nodeValue;
  map.forEach(function(m){if(t.indexOf(m[0])!==-1)t=t.split(m[0]).join(m[1])});
  if(t!==n.nodeValue)n.nodeValue=t;
 });
 document.querySelectorAll('input,textarea').forEach(function(x){
  if(!x.placeholder)return;
  var p=x.placeholder;
  map.forEach(function(m){if(p.indexOf(m[0])!==-1)p=p.split(m[0]).join(m[1])});
  x.placeholder=p;
 });
 if(!document.getElementById('f2back')){
  var bk=document.createElement('button');bk.id='f2back';bk.textContent='←';
  bk.style.cssText='position:fixed;left:10px;top:64px;width:42px;height:42px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.3);font-size:22px;font-weight:700;z-index:9998;display:none';
  bk.onclick=function(){
   var ed=document.getElementById('f2editor');
   if(ed){ed.remove();return}
   if(window.go)go('homeBox');
   if(window.loadAll)loadAll();
   window.scrollTo(0,0);
  };
  document.body.appendChild(bk);
 }
 var home=document.getElementById('homeBox');
 var homeOn=home&&home.offsetParent!==null;
 var ed2=document.getElementById('f2editor');
 document.getElementById('f2back').style.display=(homeOn&&!ed2)?'none':'block';
 var heads=document.querySelectorAll('h1,h2,h3,div,b');
 for(var i=0;i<heads.length;i++){
  if(heads[i].textContent.trim()!=='Create Post')continue;
  var card=heads[i].parentNode;
  for(var j=0;j<6&&card;j++){
   if((card.textContent.indexOf('Post Karo')!==-1||card.textContent.indexOf('Photo')!==-1)&&card.textContent.indexOf('Create Story')===-1&&card.querySelector('textarea'))break;
   card=card.parentNode;
  }
  if(!card||card.dataset.fbbar)break;
  card.dataset.fbbar=1;
  var bar=document.createElement('div');
  bar.style.cssText='background:#fff;border-radius:14px;padding:12px;margin:10px 0;display:flex;align-items:center;gap:10px';
  bar.innerHTML='<div style="width:42px;height:42px;border-radius:50%;background:#1877f2;color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px">👤</div><div style="flex:1;background:#f0f2f5;border-radius:22px;padding:12px 16px;color:#555">What\'s on your mind, Javed?</div><div style="font-size:24px">🖼️</div>';
  card.parentNode.insertBefore(bar,card);
  card.style.display='none';
  bar.onclick=function(){
   card.style.cssText='display:block;position:fixed;inset:0;background:#fff;z-index:9997;overflow:auto;padding:60px 14px 90px;box-sizing:border-box;margin:0;border-radius:0';
   if(!card.querySelector('.f2close')){
    var cl=document.createElement('button');cl.className='f2close';cl.textContent='← Back';
    cl.style.cssText='position:absolute;left:12px;top:12px;padding:10px 16px;border:0;border-radius:20px;background:#f0f2f5;font-weight:700;font-size:16px';
    cl.onclick=function(ev){ev.stopPropagation();card.style.cssText='display:none'};
    card.appendChild(cl);
   }
  };
  break;
 }
},600);
setInterval(function(){
 var pub=document.getElementById('f2pub');
 if(!pub||pub.dataset.fixed3)return;pub.dataset.fixed3=1;pub.dataset.fixed2=1;pub.dataset.fixed=1;
 pub.onclick=function(){
  var ed=document.getElementById('f2editor');
  var prev=document.getElementById('f2prev');
  pub.textContent='Video pakar raha hon...';
  var title=document.getElementById('f2t').value||'Meri Reel';
  localStorage.setItem('f2title',title);
  localStorage.setItem('f2desc',document.getElementById('f2d').value);
  localStorage.setItem('f2loc',document.getElementById('f2l').value);
  localStorage.setItem('f2tags',document.getElementById('f2g').value);
  localStorage.setItem('f2start',document.getElementById('f2start').value);
  localStorage.setItem('f2end',document.getElementById('f2end').value);
  function save(blob){
   pub.textContent='Save ho rahi hai...';
   var r=indexedDB.open('f2vid',1);
   r.onerror=function(){pub.textContent='Error: '+r.error.name};
   r.onsuccess=function(){
    try{
     var tx=r.result.transaction('v','readwrite');
     var store=tx.objectStore('v');
     tx.oncomplete=function(){
      ed.innerHTML='<h3 style="text-align:center;margin-top:40vh">✅ Publish ho gayi</h3>';
      setTimeout(function(){location.reload()},1200);
     };
     tx.onerror=function(){pub.textContent='Error: '+tx.error.name};
     tx.onabort=function(){pub.textContent='Error: '+(tx.error?tx.error.name:'abort')};
     try{store.add({title:title,blob:blob})}
     catch(e1){
      try{store.put({title:title,blob:blob},Date.now())}
      catch(e2){store.put({id:Date.now(),title:title,blob:blob})}
     }
    }catch(e){pub.textContent='Error: '+e.name}
   };
  }
  if(window.f2file){save(window.f2file);return}
  var xhr=new XMLHttpRequest();
  xhr.open('GET',prev.src,true);
  xhr.responseType='blob';
  xhr.onload=function(){save(xhr.response)};
  xhr.onerror=function(){pub.textContent='Video nahi mili, Cancel karke dobara select karo'};
  xhr.send();
 };
},400);
document.addEventListener('change',function(ev){
 if(ev.target.type==='file'&&ev.target.files&&ev.target.files[0])window.f2file=ev.target.files[0];
},true);
setInterval(function(){
 var pub=document.getElementById('f2pub');
 if(!pub||pub.dataset.fixed2)return;pub.dataset.fixed2=1;pub.dataset.fixed=1;
 pub.onclick=function(){
  var ed=document.getElementById('f2editor');
  if(!window.f2file){pub.textContent='Video nahi mili, Cancel karke dobara select karo';return}
  pub.textContent='Save ho rahi hai...';
  var title=document.getElementById('f2t').value||'Meri Reel';
  localStorage.setItem('f2title',title);
  localStorage.setItem('f2desc',document.getElementById('f2d').value);
  localStorage.setItem('f2loc',document.getElementById('f2l').value);
  localStorage.setItem('f2tags',document.getElementById('f2g').value);
  localStorage.setItem('f2start',document.getElementById('f2start').value);
  localStorage.setItem('f2end',document.getElementById('f2end').value);
  var r=indexedDB.open('f2vid',1);
  r.onerror=function(){pub.textContent='Error: '+r.error.name};
  r.onblocked=function(){pub.textContent='Ruka hua hai, app band karke dobara kholo'};
  r.onsuccess=function(){
   try{
    var tx=r.result.transaction('v','readwrite');
    var store=tx.objectStore('v');
    tx.oncomplete=function(){
     ed.innerHTML='<h3 style="text-align:center;margin-top:40vh">✅ Publish ho gayi</h3>';
     setTimeout(function(){location.reload()},1200);
    };
    tx.onerror=function(){pub.textContent='Error: '+tx.error.name};
    tx.onabort=function(){pub.textContent='Error: '+(tx.error?tx.error.name:'abort')};
    try{store.add({title:title,blob:window.f2file})}
    catch(e1){
     try{store.put({title:title,blob:window.f2file},Date.now())}
     catch(e2){store.put({id:Date.now(),title:title,blob:window.f2file})}
    }
   }catch(e){pub.textContent='Error: '+e.name}
  };
 };
},400);
setInterval(function(){
 var pub=document.getElementById('f2pub');
 if(!pub||pub.dataset.fixed)return;pub.dataset.fixed=1;
 pub.onclick=function(){
  var ed=document.getElementById('f2editor');
  var prev=document.getElementById('f2prev');
  pub.textContent='Publish ho rahi hai...';
  var title=document.getElementById('f2t').value||'Meri Reel';
  localStorage.setItem('f2title',title);
  localStorage.setItem('f2desc',document.getElementById('f2d').value);
  localStorage.setItem('f2loc',document.getElementById('f2l').value);
  localStorage.setItem('f2tags',document.getElementById('f2g').value);
  localStorage.setItem('f2start',document.getElementById('f2start').value);
  localStorage.setItem('f2end',document.getElementById('f2end').value);
  fetch(prev.src).then(function(res){return res.blob()}).then(function(blob){
   var r=indexedDB.open('f2vid',1);
   r.onerror=function(){pub.textContent='Phir Publish dabao'};
   r.onsuccess=function(){
    var db=r.result;
    var tx=db.transaction('v','readwrite');
    var store=tx.objectStore('v');
    var done=false;
    tx.oncomplete=function(){
     if(done)return;done=true;
     ed.innerHTML='<h3 style="text-align:center;margin-top:40vh">✅ Publish ho gayi</h3>';
     setTimeout(function(){location.reload()},1200);
    };
    tx.onerror=function(){pub.textContent='Phir Publish dabao'};
    try{store.add({title:title,blob:blob})}
    catch(e1){
     try{store.put({title:title,blob:blob},Date.now())}
     catch(e2){store.put({id:Date.now(),title:title,blob:blob})}
    }
   };
  }).catch(function(){pub.textContent='Phir Publish dabao'});
 };
},500);
if(!window.f2ed){window.f2ed=1;
document.addEventListener('click',function(ev){
 if(ev.target.textContent.trim()!=='Video Upload Karo')return;
 ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
 var inp=document.createElement('input');inp.type='file';inp.accept='video/*';
 inp.onchange=function(){
  var file=inp.files[0];if(!file)return;
  var old=document.getElementById('f2editor');if(old)old.remove();
  var ed=document.createElement('div');ed.id='f2editor';
  ed.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow:auto;padding:14px;box-sizing:border-box';
  ed.innerHTML='<h3 style="margin:4px 0 10px">Reel Publish Karo</h3><video id="f2prev" controls playsinline style="width:100%;max-height:45vh;background:#000;border-radius:12px"></video><div style="margin-top:10px;font-weight:700">✂️ Video Kaato</div><label>Shuru se kaato: <b id="f2sl">0</b> second</label><input id="f2start" type="range" min="0" value="0" step="0.5" style="width:100%"><label>Aakhir yahan tak rakho: <b id="f2el">0</b> second</label><input id="f2end" type="range" min="0" value="0" step="0.5" style="width:100%"><input id="f2t" placeholder="Title likho" style="width:100%;padding:12px;margin:6px 0;border:1px solid #ccc;border-radius:10px;box-sizing:border-box"><input id="f2d" placeholder="Description likho" style="width:100%;padding:12px;margin:6px 0;border:1px solid #ccc;border-radius:10px;box-sizing:border-box"><input id="f2l" placeholder="Location, maslan Quetta" style="width:100%;padding:12px;margin:6px 0;border:1px solid #ccc;border-radius:10px;box-sizing:border-box"><input id="f2g" placeholder="Tags, maslan #bike #race" style="width:100%;padding:12px;margin:6px 0;border:1px solid #ccc;border-radius:10px;box-sizing:border-box"><button id="f2pub" style="width:100%;padding:14px;border:0;border-radius:10px;background:#1877f2;color:#fff;font-size:17px;font-weight:700;margin-top:8px">Publish</button><button id="f2cancel" style="width:100%;padding:12px;border:0;border-radius:10px;background:#eee;font-weight:700;margin-top:8px">Cancel</button>';
  document.body.appendChild(ed);
  var prev=document.getElementById('f2prev');prev.src=URL.createObjectURL(file);
  var st=document.getElementById('f2start'),en=document.getElementById('f2end');
  prev.onloadedmetadata=function(){st.max=prev.duration;en.max=prev.duration;en.value=prev.duration;document.getElementById('f2el').textContent=Math.round(prev.duration)};
  st.oninput=function(){document.getElementById('f2sl').textContent=st.value;prev.currentTime=+st.value};
  en.oninput=function(){document.getElementById('f2el').textContent=en.value;prev.currentTime=+en.value};
  document.getElementById('f2cancel').onclick=function(){ed.remove()};
  document.getElementById('f2pub').onclick=function(){
   var title=document.getElementById('f2t').value||'Meri Reel';
   localStorage.setItem('f2title',title);
   localStorage.setItem('f2desc',document.getElementById('f2d').value);
   localStorage.setItem('f2loc',document.getElementById('f2l').value);
   localStorage.setItem('f2tags',document.getElementById('f2g').value);
   localStorage.setItem('f2start',st.value);
   localStorage.setItem('f2end',en.value);
   var r=indexedDB.open('f2vid',1);
   r.onsuccess=function(){
    r.result.transaction('v','readwrite').objectStore('v').add({title:title,blob:file});
    ed.innerHTML='<h3 style="text-align:center;margin-top:40vh">✅ Publish ho gayi</h3>';
    setTimeout(function(){location.reload()},1200);
   };
  };
 };
 inp.click();
},true);
}
setInterval(function(){
 document.querySelectorAll('video').forEach(function(v){
  if(v.id==='f2prev'||v.dataset.trim)return;v.dataset.trim=1;
  var s=+localStorage.getItem('f2start')||0,e=+localStorage.getItem('f2end')||0;
  v.addEventListener('loadedmetadata',function(){if(s)v.currentTime=s});
  v.addEventListener('timeupdate',function(){if(e&&v.currentTime>=e){v.pause();v.currentTime=s}});
 });
},1000);
setInterval(function(){
 var up=null;document.querySelectorAll('button').forEach(function(b){if(b.textContent.trim()==='Video Upload Karo')up=b});
 if(up&&!document.getElementById('f2fields')){
  var d=document.createElement('div');d.id='f2fields';
  d.innerHTML='<input id="f2desc" placeholder="Description likho" style="width:100%;padding:12px;margin:6px 0;border:1px solid #ccc;border-radius:10px;box-sizing:border-box"><input id="f2loc" placeholder="Location likho, maslan Quetta" style="width:100%;padding:12px;margin:6px 0;border:1px solid #ccc;border-radius:10px;box-sizing:border-box"><input id="f2tags" placeholder="Tags likho, maslan #bike #race" style="width:100%;padding:12px;margin:6px 0;border:1px solid #ccc;border-radius:10px;box-sizing:border-box">';
  up.parentNode.insertBefore(d,up);
  ['f2desc','f2loc','f2tags'].forEach(function(id){var el=document.getElementById(id);el.value=localStorage.getItem(id)||'';el.oninput=function(){localStorage.setItem(id,el.value)}});
 }
 var title='';document.querySelectorAll('input').forEach(function(x){if(!title&&x.value&&x.id.indexOf('f2')!==0)title=x.value});
 if(title)localStorage.setItem('f2title',title);
 document.querySelectorAll('#f2vids > div').forEach(function(card){
  var b=card.querySelector('b');if(b&&b.textContent==='Meri Reel'&&localStorage.getItem('f2title'))b.textContent=localStorage.getItem('f2title');
 });
 var mind=null;document.querySelectorAll('input,textarea').forEach(function(x){if(x.placeholder&&x.placeholder.indexOf('soch')!==-1)mind=x});
 if(!mind||document.getElementById('f2home'))return;
 var home=document.createElement('div');home.id='f2home';
 var anchor=mind.closest('div');while(anchor.parentNode&&anchor.parentNode.children.length<3)anchor=anchor.parentNode;
 anchor.parentNode.insertBefore(home,anchor.nextSibling);
 var r=indexedDB.open('f2vid',1);
 r.onsuccess=function(){
  var s=r.result.transaction('v').objectStore('v');
  s.openCursor().onsuccess=function(ev){
   var c=ev.target.result;if(!c)return;
   var card=document.createElement('div');
   card.style.cssText='background:#fff;border-radius:14px;padding:12px;margin:10px 0';
   card.innerHTML='<b>Javed Ahmed</b><div class="t" style="font-weight:700;margin:4px 0"></div><div class="m" style="color:#333"></div><video controls playsinline style="width:100%;border-radius:12px;margin-top:8px"></video><div style="display:flex;gap:8px;margin-top:8px"><button style="flex:1;padding:10px;border:0;border-radius:8px;background:#eef3ff;font-weight:700">👍 Like</button><button style="flex:1;padding:10px;border:0;border-radius:8px;background:#eef3ff;font-weight:700">💬 Comment</button><button style="flex:1;padding:10px;border:0;border-radius:8px;background:#eef3ff;font-weight:700">↗ Share</button></div>';
   card.querySelector('.t').textContent=c.value.title||localStorage.getItem('f2title')||'Meri Reel';
   var desc=localStorage.getItem('f2desc')||'',loc=localStorage.getItem('f2loc')||'',tags=localStorage.getItem('f2tags')||'';
   card.querySelector('.m').textContent=[desc,loc?'📍 '+loc:'',tags].filter(Boolean).join('  ');
   card.querySelector('video').src=URL.createObjectURL(c.value.blob);
   var like=card.querySelectorAll('button')[0];
   like.onclick=function(){like.textContent=like.textContent.indexOf('❤️')===-1?'❤️ Liked':'👍 Like'};
   home.prepend(card);
   c.continue();
  };
 };
},800);
setInterval(function(){
 var f=[];document.querySelectorAll('*').forEach(function(x){if(x.children.length===0&&x.textContent.trim()==='Password bhool gaye?')f.push(x)});
 for(var i=0;i<f.length-1;i++)f[i].remove();
 var e=[];document.querySelectorAll('button').forEach(function(b){if(b.textContent.indexOf('👁')!==-1)e.push(b)});
 for(var j=1;j<e.length;j++)e[j].remove();
 document.querySelectorAll('*').forEach(function(x){if(x.children.length===0&&x.textContent.indexOf('10 second')!==-1)x.textContent='Jitni bhi lambi ho, upload ho jayegi'});
 var up=null;document.querySelectorAll('button').forEach(function(b){if(b.textContent.trim()==='Video Upload Karo')up=b});
 if(!up||up.dataset.ok)return;up.dataset.ok=1;
 var box=document.createElement('div');box.id='f2vids';
 up.closest('div').parentNode.insertBefore(box,up.closest('div').nextSibling);
 function show(title,blob){
  var d=document.createElement('div');d.style.cssText='background:#fff;border-radius:14px;padding:12px;margin:10px 0';
  d.innerHTML='<b></b><video controls playsinline style="width:100%;border-radius:12px;margin-top:8px"></video>';
  d.querySelector('b').textContent=title||'Meri Reel';
  d.querySelector('video').src=URL.createObjectURL(blob);
  box.prepend(d);
  document.querySelectorAll('*').forEach(function(x){if(x.children.length===0&&x.textContent.trim()==='Abhi video nahi hai')x.remove()});
 }
 function db(cb){var r=indexedDB.open('f2vid',1);r.onupgradeneeded=function(){r.result.createObjectStore('v',{autoIncrement:true})};r.onsuccess=function(){cb(r.result)}}
 db(function(d){var s=d.transaction('v').objectStore('v');s.openCursor().onsuccess=function(ev){var c=ev.target.result;if(c){show(c.value.title,c.value.blob);c.continue()}}});
 up.onclick=function(ev){
  ev.preventDefault();ev.stopPropagation();
  var inp=document.createElement('input');inp.type='file';inp.accept='video/*';
  inp.onchange=function(){
   var file=inp.files[0];if(!file)return;
   var t='';document.querySelectorAll('input').forEach(function(x){if(x.placeholder&&x.placeholder.indexOf('Video ka title')!==-1)t=x.value});
   show(t,file);
   db(function(d){d.transaction('v','readwrite').objectStore('v').add({title:t,blob:file})});
  };
  inp.click();
 };
},800);setInterval(function(){
 var fb=document.querySelector('#f2tabs button:nth-child(3)');
 if(fb&&!fb.dataset.ok2){fb.dataset.ok2=1;fb.onclick=function(){
  var el=document.elementFromPoint(window.innerWidth*0.25,window.innerHeight-35);
  if(el)el.click();
 }}
},800);setInterval(function(){
 var cover=F2.get('f2cover',null);
 document.querySelectorAll('img').forEach(function(i){
  var box=i.closest('div');var txt=box?box.textContent.trim():'';
  if(cover&&i.src===cover.src&&txt.length<40&&txt.indexOf('Javed')===-1&&i.getBoundingClientRect().height>90){i.src='about:blank';i.style.background='#cfd8dc'}
 });
 if(document.getElementById('f2tabs'))return;
 var el=null;
 document.querySelectorAll('*').forEach(function(x){if(x.children.length===0&&x.textContent.trim()==='Profile photo badlo')el=x});
 if(!el)return;
 var tabs=document.createElement('div');tabs.id='f2tabs';
 tabs.style.cssText='display:flex;gap:6px;overflow-x:auto;padding:10px 4px;border-top:1px solid #ddd;border-bottom:1px solid #ddd;margin:10px 0';
 tabs.innerHTML=['Posts','About','Friends','Photos','Reels','Dashboard'].map(function(t){return '<button data-t="'+t+'" style="border:0;background:#eef3ff;color:#1877f2;font-weight:700;padding:9px 14px;border-radius:20px;white-space:nowrap">'+t+'</button>'}).join('');
 el.parentNode.insertBefore(tabs,el.nextSibling);
 var panel=document.createElement('div');panel.style.cssText='padding:6px 2px';
 tabs.parentNode.insertBefore(panel,tabs.nextSibling);
 tabs.querySelectorAll('button').forEach(function(b){b.onclick=function(){
  var t=b.getAttribute('data-t');
  if(t==='Posts'){panel.innerHTML='';window.scrollBy(0,400);return}
  if(t==='Friends'){document.querySelectorAll('button').forEach(function(x){if(x.textContent.trim()==='Friends')x.click()});return}
  if(t==='About'){var a=F2.get('f2about','');panel.innerHTML='<h3>About</h3><p>'+(a||'Abhi kuch nahi likha')+'</p><button id="f2ea" style="background:#1877f2;color:#fff;border:0;padding:9px 16px;border-radius:8px;font-weight:700">About Likho</button>';panel.querySelector('#f2ea').onclick=function(){var v=prompt('Apne baare mein likho',a||'');if(v!==null){F2.set('f2about',v);b.click()}};return}
  if(t==='Photos'){var seen={},html='<h3>Photos</h3><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px">';document.querySelectorAll('img').forEach(function(i){if(i.src&&i.src.indexOf('about')!==0&&!seen[i.src]){seen[i.src]=1;html+='<img src="'+i.src+'" style="width:100%;height:110px;object-fit:cover;border-radius:8px">'}});panel.innerHTML=html+'</div>';return}
  if(t==='Reels'){var h='<h3>Reels</h3>';var vs=document.querySelectorAll('video');if(!vs.length)h+='<p>Abhi koi reel nahi hai</p>';vs.forEach(function(v){h+='<video src="'+v.src+'" controls style="width:100%;border-radius:12px;margin:6px 0"></video>'});panel.innerHTML=h;return}
  if(t==='Dashboard'){if(F2.dashboard){F2.dashboard();return}panel.innerHTML='<h3>Professional Dashboard</h3><p>Photos: '+document.querySelectorAll('img').length+'</p><p>Videos: '+document.querySelectorAll('video').length+'</p>'}
 }});
},900);setInterval(function(){
 if(document.getElementById('f2tabs'))return;
 var btn=null;
 document.querySelectorAll('button').forEach(function(b){if(b.textContent.indexOf('Profile photo')>-1)btn=b});
 if(!btn)return;
 var tabs=document.createElement('div');tabs.id='f2tabs';
 tabs.style.cssText='display:flex;gap:6px;overflow-x:auto;padding:10px 4px;border-top:1px solid #ddd;border-bottom:1px solid #ddd;margin:10px 0';
 tabs.innerHTML=['Posts','About','Friends','Photos','Reels','Dashboard'].map(function(t){return '<button data-t="'+t+'" style="border:0;background:#eef3ff;color:#1877f2;font-weight:700;padding:9px 14px;border-radius:20px;white-space:nowrap">'+t+'</button>'}).join('');
 btn.parentNode.insertBefore(tabs,btn.nextSibling);
 var panel=document.createElement('div');panel.id='f2panel';panel.style.cssText='padding:6px 2px';
 tabs.parentNode.insertBefore(panel,tabs.nextSibling);
 tabs.querySelectorAll('button').forEach(function(b){b.onclick=function(){
  var t=b.getAttribute('data-t');
  if(t==='Posts'){panel.innerHTML='';window.scrollBy(0,400);return}
  if(t==='Friends'){document.querySelectorAll('button').forEach(function(x){if(x.textContent.trim()==='Friends')x.click()});return}
  if(t==='About'){var a=F2.get('f2about','');panel.innerHTML='<h3>About</h3><p>'+(a||'Abhi kuch nahi likha')+'</p><button id="f2editabout" style="background:#1877f2;color:#fff;border:0;padding:9px 16px;border-radius:8px;font-weight:700">About Likho</button>';panel.querySelector('#f2editabout').onclick=function(){var v=prompt('Apne baare mein likho',a||'');if(v!==null){F2.set('f2about',v);b.click()}};return}
  if(t==='Photos'){var seen={},html='<h3>Photos</h3><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px">';document.querySelectorAll('img').forEach(function(i){if(i.src&&i.src.indexOf('about')!==0&&!seen[i.src]){seen[i.src]=1;html+='<img src="'+i.src+'" style="width:100%;height:110px;object-fit:cover;border-radius:8px">'}});panel.innerHTML=html+'</div>';return}
  if(t==='Reels'){var html2='<h3>Reels</h3>';var vs=document.querySelectorAll('video');if(!vs.length)html2+='<p>Abhi koi reel nahi hai</p>';vs.forEach(function(v){html2+='<video src="'+v.src+'" controls style="width:100%;border-radius:12px;margin:6px 0"></video>'});panel.innerHTML=html2;return}
  if(t==='Dashboard'){if(F2.dashboard){F2.dashboard();return}panel.innerHTML='<h3>Professional Dashboard</h3><p>Photos: '+document.querySelectorAll('img').length+'</p><p>Videos: '+document.querySelectorAll('video').length+'</p>'}
 }});
setInterval(function(){
 var cover=F2.get('f2cover',null);
 document.querySelectorAll('img').forEach(function(i){
  var box=i.closest('div');var txt=box?box.textContent:'';
  if(cover&&i.src===cover.src&&txt.indexOf('Javed')===-1&&i.getBoundingClientRect().height>90){i.src='about:blank';i.style.background='#cfd8dc'}
 });
 if(document.getElementById('f2tabs'))return;
 var el=null;
 document.querySelectorAll('*').forEach(function(x){if(x.children.length===0&&x.textContent.trim()==='Profile photo badlo')el=x});
 if(!el)return;
 var tabs=document.createElement('div');tabs.id='f2tabs';
 tabs.style.cssText='display:flex;gap:6px;overflow-x:auto;padding:10px 4px;border-top:1px solid #ddd;border-bottom:1px solid #ddd;margin:10px 0';
 tabs.innerHTML=['Posts','About','Friends','Photos','Reels','Dashboard'].map(function(t){return '<button data-t="'+t+'" style="border:0;background:#eef3ff;color:#1877f2;font-weight:700;padding:9px 14px;border-radius:20px;white-space:nowrap">'+t+'</button>'}).join('');
 el.parentNode.insertBefore(tabs,el.nextSibling);
 var panel=document.createElement('div');panel.style.cssText='padding:6px 2px';
 tabs.parentNode.insertBefore(panel,tabs.nextSibling);
 tabs.querySelectorAll('button').forEach(function(b){b.onclick=function(){
  var t=b.getAttribute('data-t');
  if(t==='Posts'){panel.innerHTML='';window.scrollBy(0,400);return}
  if(t==='Friends'){document.querySelectorAll('button').forEach(function(x){if(x.textContent.trim()==='Friends')x.click()});return}
  if(t==='About'){var a=F2.get('f2about','');panel.innerHTML='<h3>About</h3><p>'+(a||'Abhi kuch nahi likha')+'</p><button id="f2ea" style="background:#1877f2;color:#fff;border:0;padding:9px 16px;border-radius:8px;font-weight:700">About Likho</button>';panel.querySelector('#f2ea').onclick=function(){var v=prompt('Apne baare mein likho',a||'');if(v!==null){F2.set('f2about',v);b.click()}};return}
  if(t==='Photos'){var seen={},html='<h3>Photos</h3><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px">';document.querySelectorAll('img').forEach(function(i){if(i.src&&i.src.indexOf('about')!==0&&!seen[i.src]){seen[i.src]=1;html+='<img src="'+i.src+'" style="width:100%;height:110px;object-fit:cover;border-radius:8px">'}});panel.innerHTML=html+'</div>';return}
  if(t==='Reels'){var h='<h3>Reels</h3>';var vs=document.querySelectorAll('video');if(!vs.length)h+='<p>Abhi koi reel nahi hai</p>';vs.forEach(function(v){h+='<video src="'+v.src+'" controls style="width:100%;border-radius:12px;margin:6px 0"></video>'});panel.innerHTML=h;return}
  if(t==='Dashboard'){if(F2.dashboard){F2.dashboard();return}panel.innerHTML='<h3>Professional Dashboard</h3><p>Photos: '+document.querySelectorAll('img').length+'</p><p>Videos: '+document.querySelectorAll('video').length+'</p>'}
 }});
},900);},900);},500);})();
