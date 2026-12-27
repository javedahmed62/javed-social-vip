(function(){
setInterval(function(){
 var head=[].find.call(document.querySelectorAll('div'),function(d){
  return d.textContent.indexOf('Javed Social VIP')>-1&&d.offsetParent&&d.offsetHeight<90;});
 if(head&&!head.dataset.fbhome){
  head.dataset.fbhome=1;
  head.innerHTML='<span style="color:#1877f2;font-size:32px;font-weight:bold">javed</span>'
   +'<span style="margin-left:auto;border:2px solid #111;border-radius:8px;padding:0 10px;font-size:24px">+</span>'
   +'<span style="font-size:24px">🔍</span><span style="font-size:24px">💬</span>';
  head.style.cssText='background:#fff;display:flex;align-items:center;gap:16px;padding:10px 14px;position:sticky;top:0;z-index:99';
  var icons=document.createElement('div');
  icons.style.cssText='display:flex;justify-content:space-around;background:#fff;padding:10px 0;border-bottom:1px solid #ddd;font-size:27px;position:sticky;top:56px;z-index:99';
  icons.innerHTML='<span onclick="go(\'homeBox\');loadAll()">🏠</span>'
   +'<span onclick="go(\'videosBox\');loadVideos()">🎬</span>'
   +'<span onclick="go(\'friendsBox\');loadFriends()">👥</span>'
   +'<span onclick="go(\'chatBox\');loadChat()">🔔</span>'
   +'<span onclick="go(\'profileBox\');loadProfile()">👤</span>';
  head.parentNode.insertBefore(icons,head.nextSibling);
 }
 var nav=document.querySelector('nav');
 if(nav)nav.style.display='none';
 var create=[].find.call(document.querySelectorAll('*'),function(el){
  return !el.children.length&&el.textContent.trim()==='Create Post'&&el.offsetParent;});
 if(create){
  var card=create;while(card&&!card.querySelector('textarea'))card=card.parentNode;
  if(card&&card!==document.body){
   card.style.display='none';
   if(!document.getElementById('fbmindbar')){
    var bar=document.createElement('div');bar.id='fbmindbar';
    bar.style.cssText='background:#fff;border-radius:12px;margin:12px 8px;padding:15px 16px;font-size:17px;color:#65676b;cursor:pointer';
    bar.textContent="What's on your mind, Javed?";
    card.parentNode.insertBefore(bar,card);
   }
  }
 }
},700);
})();
(function(){
setInterval(function(){
 var head=document.querySelector('[data-fbhome]');
 if(!head)return;
 head.style.cssText='background:#fff;display:flex;align-items:center;gap:16px;padding:10px 14px;width:100%;box-sizing:border-box';
 if(head.parentNode){head.parentNode.style.background='#fff';head.parentNode.style.padding='0'}
 head.querySelectorAll('span').forEach(function(s){
  if(s.textContent.trim()==='+'||s.textContent.trim()==='')
   s.style.cssText='margin-left:auto;border:2px solid #111;border-radius:8px;padding:0 10px;font-size:24px;color:#111;line-height:1.2';
 });
 var icons=head.nextElementSibling;
 if(icons&&icons.textContent.indexOf('🏠')>-1){
  icons.style.cssText='display:flex;justify-content:space-around;background:#fff;padding:10px 0;border-bottom:1px solid #ddd;font-size:27px;width:100%;box-sizing:border-box;clear:both';
 }
},500);
})();
(function(){
var st=document.createElement('style');
st.textContent='html,body{overflow-x:hidden!important;max-width:100vw!important;margin:0!important}'
+'*{box-sizing:border-box!important}';
document.head.appendChild(st);
setInterval(function(){
 var head=document.querySelector('[data-fbhome]');
 if(!head)return;
 var p=head.parentNode;
 while(p&&p!==document.body){p.style.display='block';p.style.width='100%';p.style.padding='0';p.style.margin='0';p=p.parentNode}
 if(!head.dataset.fb2){
  head.dataset.fb2=1;
  head.innerHTML='<span style="font-size:26px;color:#111">☰</span>'
   +'<span style="color:#1877f2;font-size:30px;font-weight:bold">javed</span>'
   +'<span style="margin-left:auto;border:2px solid #111;border-radius:8px;padding:0 9px;font-size:22px;color:#111;line-height:1.25">+</span>'
   +'<span style="font-size:24px;color:#111">🔍</span>'
   +'<span style="font-size:24px;color:#111">💬</span>';
 }
 head.style.cssText='background:#fff;display:flex;align-items:center;gap:14px;padding:8px 14px;width:100%';
 var icons=head.nextElementSibling;
 if(icons&&icons.textContent.indexOf('🏠')>-1){
  if(!icons.dataset.fb2){
   icons.dataset.fb2=1;
   var pic=localStorage.getItem('f2profile')||'';
   icons.innerHTML='<span onclick="go(\'homeBox\');loadAll()" style="flex:1;text-align:center">🏠</span>'
    +'<span onclick="go(\'videosBox\');loadVideos()" style="flex:1;text-align:center">🎬</span>'
    +'<span onclick="go(\'friendsBox\');loadFriends()" style="flex:1;text-align:center">👥</span>'
    +'<span onclick="go(\'chatBox\');loadChat()" style="flex:1;text-align:center">🔔</span>'
    +'<span onclick="go(\'profileBox\');loadProfile()" style="flex:1;text-align:center">'
    +(pic?'<img src="'+pic+'" style="width:30px;height:30px;border-radius:50%;object-fit:cover;vertical-align:middle">':'👤')+'</span>';
  }
  icons.style.cssText='display:flex;background:#fff;padding:8px 0;border-bottom:1px solid #ddd;font-size:26px;width:100%';
 }
 var bar=document.getElementById('fbmindbar');
 if(bar&&!bar.dataset.fb2){
  bar.dataset.fb2=1;
  var pic2=localStorage.getItem('f2profile')||'';
  bar.innerHTML=(pic2?'<img src="'+pic2+'" style="width:42px;height:42px;border-radius:50%;object-fit:cover">':'<span style="font-size:34px">👤</span>')
   +'<span style="flex:1;border:1px solid #ccd0d5;border-radius:24px;padding:11px 16px;color:#65676b;font-size:16px">What\'s on your mind?</span>'
   +'<span style="font-size:24px">🖼️</span>';
  bar.style.cssText='background:#fff;display:flex;align-items:center;gap:10px;padding:10px 12px;margin:0;width:100%;cursor:pointer';
 }
},500);
})();
