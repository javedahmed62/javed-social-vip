document.body.insertAdjacentHTML('afterbegin','<div style="background:red;color:#fff;padding:12px;font-size:20px">TEST 48</div>');(function(){
var st=document.createElement('style');
st.textContent='#fbdebug{display:none!important}.fbhide{display:none!important}';
document.head.appendChild(st);
document.addEventListener('click',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Publish'||t==='Post')localStorage.setItem('fbpubtime',String(Date.now()));
},true);
function fmt(ts){return new Date(+ts).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})}
function deleted(){try{return JSON.parse(localStorage.getItem('fbdeleted')||'[]')}catch(e){return[]}}
function menu(card,title){
 var m=document.createElement('div');
 m.style.cssText='position:fixed;right:16px;top:180px;background:#fff;border-radius:12px;box-shadow:0 4px 24px rgba(0,0,0,.25);z-index:9999;padding:8px;width:210px';
 m.innerHTML='<div style="padding:12px;font-size:16px;cursor:pointer">🗑️ Delete</div><div style="padding:12px;font-size:16px;cursor:pointer">🔒 Private / Public</div>';
 document.body.appendChild(m);
 m.children[0].onclick=function(){
  var a=deleted();if(title&&a.indexOf(title)<0)a.push(title);
  localStorage.setItem('fbdeleted',JSON.stringify(a));card.remove();m.remove();};
 m.children[1].onclick=function(){
  var p=card.querySelector('.fbpub');
  if(p)p.textContent=p.textContent.indexOf('Public')>-1?fmt(localStorage.getItem('fbpubtime')||Date.now())+' · 🔒 Only me':fmt(localStorage.getItem('fbpubtime')||Date.now())+' · 🌐 Public';
  m.remove();};
}
function actionRow(){
 var r=document.createElement('div');
 r.style.cssText='display:flex;justify-content:space-around;padding:12px 0 4px;font-size:16px;border-top:1px solid #eee;margin-top:10px';
 r.innerHTML='<span style="cursor:pointer">👍 Like</span><span style="cursor:pointer">💬 Comment</span><span style="cursor:pointer">↗ Share</span>';
 r.children[0].onclick=function(){this.style.color=this.style.color==='rgb(24, 119, 242)'?'':'#1877f2';this.style.fontWeight=this.style.fontWeight==='bold'?'':'bold'};
 r.children[1].onclick=function(){
  var box=document.createElement('div');
  box.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:flex;align-items:flex-end';
  box.innerHTML='<div style="background:#fff;width:100%;border-radius:16px 16px 0 0;padding:16px"><div style="font-weight:bold;font-size:18px;margin-bottom:12px">Comments</div><div class="fbcmtlist" style="margin-bottom:12px"></div><div style="display:flex;gap:8px"><input placeholder="Write a comment..." style="flex:1;padding:12px;border:1px solid #ddd;border-radius:20px;font-size:16px"><button style="padding:12px 18px;background:#1877f2;color:#fff;border:0;border-radius:20px;font-weight:bold">Send</button></div><div class="fbcmtback" style="text-align:center;padding:14px;color:#1877f2;font-weight:bold;cursor:pointer">Back</div></div>';
  document.body.appendChild(box);
  box.querySelector('.fbcmtback').onclick=function(){box.remove()};
  box.querySelector('button').onclick=function(){
   var i=box.querySelector('input');if(!i.value.trim())return;
   var d=document.createElement('div');d.style.cssText='background:#f0f2f5;border-radius:14px;padding:10px 14px;margin-bottom:8px';
   d.innerHTML='<b>Javed Ahmed</b><br>'+i.value;box.querySelector('.fbcmtlist').appendChild(d);i.value='';};
 };
 r.children[2].onclick=function(){
  if(navigator.share)navigator.share({title:'Javed Social VIP',url:location.href}).catch(function(){});
  else alert('Link copied');
 };
 return r;
}
setInterval(function(){
 document.querySelectorAll('*').forEach(function(el){
  if(el.children.length)return;
  var t=el.textContent.trim();
  if(t==='Profile photo badlo')el.textContent='Change profile photo';
  if(t==='Login'||t==='Login Kar
(function(){
function txt(oldT,newT){
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(w.nextNode()){if(w.currentNode.nodeValue.trim()===oldT)w.currentNode.nodeValue=newT}
}
setInterval(function(){
 txt('Profile photo badlo','Change profile photo');
 txt('Post Karo','Post');
 txt('Javed Social VIP 👑','javed');
 document.querySelectorAll('input,textarea').forEach(function(i){
  if(i.placeholder==='Description / Kya soch rahy ho?')i.placeholder="What's on your mind, Javed?";
  if(i.placeholder==='Location, jesy Quetta')i.placeholder='Add location';
 });
 var blue=[].find.call(document.querySelectorAll('div'),function(d){
  return d.textContent.indexOf('javed')===0&&d.querySelectorAll('span,button').length>=2&&d.offsetParent&&d.offsetHeight<80;});
 if(blue&&!blue.dataset.fbh){
  blue.dataset.fbh=1;
  blue.style.cssText='background:#fff;color:#1877f2;display:flex;align-items:center;gap:14px;padding:10px 14px;font-size:30px;font-weight:bold;position:sticky;top:0;z-index:99';
  var icons=document.createElement('div');
  icons.style.cssText='display:flex;justify-content:space-around;background:#fff;padding:8px 0;border-bottom:1px solid #ddd;font-size:26px;position:sticky;top:54px;z-index:99';
  icons.innerHTML='<span>🏠</span><span>🎬</span><span>👥</span><span>🔔</span><span>👤</span>';
  blue.parentNode.insertBefore(icons,blue.nextSibling);
  var plus=document.createElement('span');plus.textContent='+';
  plus.style.cssText='margin-left:auto;border:2px solid #111;border-radius:8px;padding:0 10px;color:#111;font-size:24px;cursor:pointer';
  blue.appendChild(plus);
 }
 var create=[].find.call(document.querySelectorAll('*'),function(el){
  return !el.children.length&&el.textContent.trim()==='Create Post'&&el.offsetParent;});
 if(create){
  var card=create;while(card&&!card.querySelector('textarea'))card=card.parentNode;
  if(card&&card!==document.body){
   card.style.display='none';
   if(!document.getElementById('fbmindbar')){
    var bar=document.createElement('div');bar.id='fbmindbar';
    bar.style.cssText='background:#fff;border-radius:12px;margin:12px 8px;padding:14px 16px;font-size:17px;color:#65676b;cursor:pointer';
    bar.textContent="What's on your mind, Javed?";
    card.parentNode.insertBefore(bar,card);
   }
  }
 }
 var prof=[].find.call(document.querySelectorAll('*'),function(el){
  return el.textContent.trim()==='Change profile photo'&&el.offsetParent;});
 if(prof){
  var pcard=prof;while(pcard&&pcard.textContent.indexOf('4 Friends')<0)pcard=pcard.parentNode;
  if(pcard&&pcard!==document.body){
   pcard.querySelectorAll('input[type=file]').forEach(function(i){i.style.display='none'});
   if(!pcard.querySelector('.fbdash')){
    var dash=document.createElement('button');dash.className='fbdash';
    dash.textContent='📊 Professional Dashboard';
    dash.style.cssText='display:block;margin:12px auto;padding:13px 22px;background:#1877f2;color:#fff;border:0;border-radius:8px;font-size:16px;font-weight:bold';
    prof.parentNode.insertBefore(dash,prof.nextSibling);
   }
  }
 }
 document.querySelectorAll('img').forEach(function(img){
  if(!img.offsetParent||img.offsetWidth<200)return;
  var card=img;while(card&&card.textContent.indexOf('Public')<0)card=card.parentNode;
  if(!card||card===document.body||card.querySelector('.fbpostrow'))return;
  card.style.position='relative';
  var dots=document.createElement('div');dots.textContent='...';
  dots.style.cssText='position:absolute;right:16px;top:10px;font-size:26px;font-weight:bold;cursor:pointer;z-index:5';
  dots.onclick=function(){
   if(confirm('Delete this post?'))card.remove();};
  card.appendChild(dots);
  var row=document.createElement('div');row.className='fbpostrow';
  row.style.cssText='display:flex;justify-content:space-around;padding:12px 0 4px;font-size:16px';
  row.innerHTML='<span>👍 Like</span><span>💬 Comment</span><span>↗ Share</span>';
  card.appendChild(row);
 });
},700);
})();
