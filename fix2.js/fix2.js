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
