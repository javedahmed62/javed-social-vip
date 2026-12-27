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
(function(){
function overlay(html){
 var box=document.createElement('div');
 box.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding-top:70px';
 box.innerHTML='<div style="background:#fff;width:92%;border-radius:14px;padding:16px">'+html
  +'<div class="fbback2" style="text-align:center;padding:12px;color:#1877f2;font-weight:bold;cursor:pointer">Back</div></div>';
 document.body.appendChild(box);
 box.querySelector('.fbback2').onclick=function(){box.remove()};
 return box;
}
setInterval(function(){
 document.querySelectorAll('div').forEach(function(d){
  var t=d.textContent.trim();
  if(d.children.length===3&&t.indexOf('🔍')>-1&&t.indexOf('🔔')>-1&&t.indexOf('⚙')>-1&&d.offsetHeight<60)
   d.style.display='none';
 });
 var head=document.querySelector('[data-fbhome]');
 if(head&&!head.dataset.fbclick){
  head.dataset.fbclick=1;
  var spans=head.querySelectorAll('span');
  spans[2].style.cursor='pointer';
  spans[2].onclick=function(){
   var box=overlay('<div style="font-size:19px;font-weight:bold;margin-bottom:10px">Create</div>'
    +['🎬 Reel','🎥 Video','🖼️ Photo','⭕ Story','✏️ Post'].map(function(x){
      return '<div class="fbcreateopt" style="padding:14px 6px;font-size:17px;border-bottom:1px solid #eee;cursor:pointer">'+x+'</div>'}).join(''));
   box.querySelectorAll('.fbcreateopt').forEach(function(o){
    o.onclick=function(){
     box.remove();
     if(o.textContent.indexOf('Reel')>-1||o.textContent.indexOf('Video')>-1){go('videosBox');loadVideos()}
     else if(o.textContent.indexOf('Post')>-1){var b=document.getElementById('fbmindbar');if(b)b.click()}
     else{go('profileBox');loadProfile()}
    };});
  };
  spans[3].style.cursor='pointer';
  spans[3].onclick=function(){
   var box=overlay('<input placeholder="Search" style="width:100%;padding:13px;border:1px solid #ddd;border-radius:24px;font-size:16px">');
   var input=box.querySelector('input');input.focus();
   input.oninput=function(){
    var q=input.value.toLowerCase();
    document.querySelectorAll('div').forEach(function(d){
     if(d.textContent.indexOf('Javed Ahmed')>-1&&d.querySelector('img')&&d.offsetHeight>150&&d.offsetHeight<900)
      d.style.display=d.textContent.toLowerCase().indexOf(q)>-1?'':'none';});
   };
  };
  spans[4].style.cursor='pointer';
  spans[4].onclick=function(){go('chatBox');loadChat()};
 }
 var bar=document.getElementById('fbmindbar');
 if(bar&&!bar.dataset.fbclick){
  bar.dataset.fbclick=1;
  bar.onclick=function(){
   var box=overlay('<div style="font-size:19px;font-weight:bold;margin-bottom:12px">Create post</div>'
    +'<textarea placeholder="What\'s on your mind, Javed?" style="width:100%;height:110px;font-size:17px;border:0;outline:0;resize:none"></textarea>'
    +'<button style="width:100%;padding:13px;background:#1877f2;color:#fff;border:0;border-radius:8px;font-size:16px;font-weight:bold">Post</button>');
   box.querySelector('button').onclick=function(){
    var txt=box.querySelector('textarea').value.trim();if(!txt)return;
    var old=[].find.call(document.querySelectorAll('textarea'),function(t){return t!==box.querySelector('textarea')});
    if(old){old.value=txt;old.dispatchEvent(new Event('input',{bubbles:true}))}
    var btn=[].find.call(document.querySelectorAll('button'),function(b){return b.textContent.trim()==='Post Karo'||b.textContent.trim()==='Post'});
    box.remove();
    if(btn&&btn!==box.querySelector('button'))btn.click();
    else location.reload();
   };
  };
 }
},500);
})();
(function(){
setInterval(function(){
 var file=[].find.call(document.querySelectorAll('input[type=file]'),function(i){
  var c=i;while(c&&c.textContent.indexOf('Video / Reels')<0)c=c.parentNode;
  return c&&c!==document.body&&i.offsetParent;});
 if(!file)return;
 var card=file;while(card&&card.textContent.indexOf('Video / Reels')<0)card=card.parentNode;
 if(card.dataset.fbreel)return;
 card.dataset.fbreel=1;
 var titleInput=card.querySelector('input:not([type=file])');
 var uploadBtn=[].find.call(card.querySelectorAll('button'),function(b){
  return b.textContent.indexOf('Upload')>-1;});
 card.querySelectorAll('*').forEach(function(el){
  if(el!==card&&el.tagName!=='VIDEO')el.style.display='none';});
 file.style.display='none';
 var ui=document.createElement('div');
 ui.innerHTML='<div style="font-size:20px;font-weight:bold;text-align:center;margin-bottom:14px">New reel</div>'
  +'<video controls playsinline style="width:100%;max-height:420px;background:#000;border-radius:12px;display:none"></video>'
  +'<button class="fbsel" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:17px;font-weight:bold">Select video</button>'
  +'<div style="display:flex;justify-content:space-around;text-align:center;margin-top:18px;font-size:14px">'
  +'<span>🎵<br>Audio</span><span>✂️<br>Edit</span><span>✨<br>Effects</span><span>Aa<br>Text</span><span>😀<br>Stickers</span>'
  +'<span class="fbnext" style="cursor:pointer"><span style="display:inline-block;background:#1877f2;color:#fff;border-radius:50%;width:52px;height:52px;line-height:52px;font-size:26px">→</span><br>Next</span></div>';
 card.appendChild(ui);
 var preview=ui.querySelector('video');
 ui.querySelector('.fbsel').onclick=function(){file.click()};
 file.addEventListener('change',function(){
  if(file.files&&file.files[0]){
   preview.src=URL.createObjectURL(file.files[0]);
   preview.style.display='block';
   ui.querySelector('.fbsel').textContent='Change video';
  }});
 ui.querySelector('.fbnext').onclick=function(){
  if(!file.files||!file.files[0]){file.click();return}
  var page=document.createElement('div');
  page.style.cssText='position:fixed;inset:0;background:#fff;z-index:9999;overflow-y:auto;padding:16px';
  page.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold"><span class="fbback3" style="font-size:28px;cursor:pointer;margin-right:16px">←</span><span style="flex:1;text-align:center">New reel</span><span style="width:28px"></span></div>'
   +'<video src="'+preview.src+'" controls playsinline style="width:55%;display:block;margin:18px auto;border-radius:12px;background:#000"></video>'
   +'<input class="fbtitle" placeholder="Add a title..." style="width:100%;padding:14px 0;border:0;border-bottom:1px solid #ddd;font-size:17px;outline:0">'
   +'<textarea class="fbdesc" placeholder="Add a caption / description..." style="width:100%;height:70px;padding:14px 0;border:0;border-bottom:1px solid #ddd;font-size:17px;outline:0;resize:none"></textarea>'
   +'<div style="display:flex;gap:10px;margin:16px 0"><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px">📍 Location</span><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px">👥 Tag/collaborate</span></div>'
   +'<input class="fbloc" placeholder="Location, e.g. Quetta" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:10px">'
   +'<input class="fbtags" placeholder="Tags" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:6px">'
   +['🌐 Who can see this reel?<br><small class="fbaud">Public</small>',
      '🕐 Scheduling options',
      '➕ Share to story<br><small>Story privacy is set to Public.</small>',
      '👥 Share to groups<br><small>Off</small>',
      '↗ Sharing to Instagram',
      '💰 Monetization',
      '🎵 Add audio'].map(function(x){
       return '<div class="fbrow" style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">'+x+'<span style="float:right">›</span></div>'}).join('')
   +'<div style="display:flex;align-items:center;padding:16px 4px;border-bottom:1px solid #eee"><span style="flex:1;font-size:17px">✨ Add AI label<br><small style="color:#65676b">People will see it on your content.</small></span><input type="checkbox" class="fbai" style="width:26px;height:26px"></div>'
   +'<div style="color:#2e7d32;margin:16px 0">✅ No copyright issues found. Your reel is OK to post.</div>'
   +'<button class="fbshare" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:18px;font-weight:bold;margin-bottom:30px">Share now</button>';
  document.body.appendChild(page);
  page.querySelector('.fbback3').onclick=function(){page.remove()};
  page.querySelectorAll('.fbrow')[0].onclick=function(){
   var a=page.querySelector('.fbaud');
   a.textContent=a.textContent==='Public'?'Only me':'Public';};
  page.querySelector('.fbshare').onclick=function(){
   var t=page.querySelector('.fbtitle').value.trim();
   if(titleInput&&t)titleInput.value=t;
   localStorage.setItem('f2title',t||'Meri Reel');
   localStorage.setItem('fbpubtime',String(Date.now()));
   page.remove();
   if(uploadBtn)uploadBtn.click();
  };
 };
},500);
})();
(function(){
if(window.__stepReel)return;window.__stepReel=1;
var file=null,titleInput=null,uploadBtn=null,card=null;
function findCard(){
 file=[].find.call(document.querySelectorAll('input[type=file]'),function(i){
  var c=i;while(c&&c.textContent.indexOf('Video / Reels')<0)c=c.parentNode;
  return c&&c!==document.body;});
 if(!file)return false;
 card=file;while(card&&card.textContent.indexOf('Video / Reels')<0)card=card.parentNode;
 titleInput=card.querySelector('input:not([type=file])');
 uploadBtn=[].find.call(card.querySelectorAll('button'),function(b){
  return b.textContent.indexOf('Upload')>-1;});
 return true;
}
setInterval(function(){
 if(!findCard())return;
 card.style.display='none';
},400);
function scene1(url){
 var p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;background:#000;z-index:99999;color:#fff;display:flex;flex-direction:column';
 p.innerHTML='<div style="padding:14px;font-size:20px"><span class="b1" style="cursor:pointer">←</span></div>'
  +'<video src="'+url+'" controls autoplay playsinline loop style="flex:1;width:100%;min-height:0;background:#000"></video>'
  +'<div style="display:flex;justify-content:space-around;text-align:center;padding:16px 4px;font-size:14px">'
  +'<span>🎵<br>Audio</span><span>✂️<br>Edit</span><span>✨<br>Effects</span><span>Aa<br>Text</span><span>😀<br>Stickers</span>'
  +'<span class="n1" style="cursor:pointer"><span style="display:inline-block;background:#1877f2;border-radius:50%;width:52px;height:52px;line-height:52px;font-size:26px">→</span><br>Next</span></div>';
 document.body.appendChild(p);
 p.querySelector('.b1').onclick=function(){p.remove()};
 p.querySelector('.n1').onclick=function(){p.remove();scene2(url)};
}
function scene2(url){
 var p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold"><span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span><span style="flex:1;text-align:center">New reel</span><span style="width:28px"></span></div>'
  +'<video src="'+url+'" controls playsinline style="width:55%;display:block;margin:18px auto;border-radius:12px;background:#000"></video>'
  +'<input class="t2" placeholder="Add a title..." style="width:100%;padding:14px 0;border:0;border-bottom:1px solid #ddd;font-size:17px;outline:0">'
  +'<textarea placeholder="Add a caption / description..." style="width:100%;height:70px;padding:14px 0;border:0;border-bottom:1px solid #ddd;font-size:17px;outline:0;resize:none"></textarea>'
  +'<div style="display:flex;gap:10px;margin:16px 0"><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px">📍 Location</span><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px">👥 Tag/collaborate</span></div>'
  +'<input placeholder="Location, e.g. Quetta" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:10px">'
  +'<input placeholder="Tags" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px">'
  +['🌐 Who can see this reel?<br><small class="aud">Public</small>','🕐 Scheduling options','➕ Share to story<br><small>Story privacy is set to Public.</small>','👥 Share to groups<br><small>Off</small>','↗ Sharing to Instagram','💰 Monetization','🎵 Add audio'].map(function(x){
    return '<div class="row2" style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">'+x+'<span style="float:right">›</span></div>'}).join('')
  +'<div style="display:flex;align-items:center;padding:16px 4px;border-bottom:1px solid #eee"><span style="flex:1;font-size:17px">✨ Add AI label<br><small style="color:#65676b">People will see it on your content.</small></span><input type="checkbox" style="width:26px;height:26px"></div>'
  +'<div style="color:#2e7d32;margin:16px 0">✅ No copyright issues found. Your reel is OK to post.</div>'
  +'<button class="share2" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:18px;font-weight:bold;margin-bottom:30px">Share now</button>';
 document.body.appendChild(p);
 p.querySelector('.b2').onclick=function(){p.remove();scene1(url)};
 p.querySelectorAll('.row2')[0].onclick=function(){
  var a=p.querySelector('.aud');
  a.textContent=a.textContent==='Public'?'Only me':'Public';};
 p.querySelector('.share2').onclick=function(){
  var t=p.querySelector('.t2').value.trim();
  if(titleInput)titleInput.value=t||'Meri Reel';
  localStorage.setItem('f2title',t||'Meri Reel');
  localStorage.setItem('fbpubtime',String(Date.now()));
  p.remove();
  if(uploadBtn)uploadBtn.click();
 };
}
document.addEventListener('click',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='🎬 Reel'||t==='Reel'||t==='🎥 Video'||t==='Video'){
  if(!findCard())return;
  e.preventDefault();e.stopPropagation();
  file.onchange=function(){
   if(file.files&&file.files[0])scene1(URL.createObjectURL(file.files[0]));
  };
  file.click();
 }
},true);
})();
(function(){
if(window.__vidFix)return;window.__vidFix=1;
function profPic(){
 var imgs=document.querySelectorAll('img');
 for(var i=0;i<imgs.length;i++){
  var r=imgs[i].getBoundingClientRect();
  if(r.top<230&&r.left>window.innerWidth-110&&imgs[i].src)return imgs[i].src;
 }
 return localStorage.getItem('fbprof')||'';
}
function fmt(ts){
 var d=new Date(+ts);
 return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
  +' · '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
}
setInterval(function(){
 document.querySelectorAll('video').forEach(function(v){
  if(v.closest&&v.closest('div[style*="9999"]'))return;
  v.setAttribute('playsinline','');
  v.setAttribute('controls','');
  v.preload='auto';
  if(!v.dataset.playfix){
   v.dataset.playfix=1;
   v.addEventListener('click',function(){
    if(v.paused){v.muted=false;v.play().catch(function(){v.muted=true;v.play()})}
    else v.pause();
   });
  }
  var head=v.previousElementSibling;
  if(head&&head.className==='vidhead')return;
  var key='fbvidtime_'+(v.currentSrc||v.src||'').slice(-40);
  var ts=localStorage.getItem(key);
  if(!ts){
   ts=localStorage.getItem('fbpubtime')||Date.now();
   localStorage.setItem(key,ts);
  }
  var pic=profPic();
  var h=document.createElement('div');
  h.className='vidhead';
  h.style.cssText='display:flex;align-items:center;gap:10px;padding:12px 4px 8px;background:inherit';
  h.innerHTML=(pic
    ?'<img src="'+pic+'" style="width:44px;height:44px;border-radius:50%;object-fit:cover">'
    :'<span style="width:44px;height:44px;border-radius:50%;background:#e4e6eb;display:inline-flex;align-items:center;justify-content:center;font-size:26px">👤</span>')
   +'<span style="flex:1;line-height:1.25"><b style="font-size:16px">Javed Abbasi</b><br>'
   +'<small style="color:#65676b">'+fmt(ts)+' · 🌐</small></span>'
   +'<span style="font-size:22px;color:#65676b;cursor:pointer;padding:0 6px">•••</span>';
  v.parentNode.insertBefore(h,v);
 });
},600);
})();
