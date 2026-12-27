document.body.classList.add('jv-real');window.__jvAllow=true;setInterval(function(){document.querySelectorAll('[data-jv-hide]').forEach(function(x){x.style.display='';delete x.dataset.jvHide})},200);(function(){document.addEventListener('pointerdown',function(e){if((e.target.textContent||'').trim()==='Log in'){setTimeout(function(){var l=document.getElementById('loginBox'),a=document.getElementById('appBox');if(l)l.style.display='none';if(a)a.style.display='block';document.body.classList.add('jv-real')},900)}},true)})();(function(){var s=document.createElement('style');s.textContent='body:not(.jv-real) #appBox{display:none!important}';document.head.appendChild(s);document.addEventListener('pointerdown',function(e){var t=(e.target.textContent||'').trim();if(t==='Log in'||t==='Sign up'||t==='Login karo'||t==='Naya account banao'){document.body.classList.add('jv-real');window.__jvAllow=true;document.querySelectorAll('[data-jv-hide]').forEach(function(x){x.style.display='';delete x.dataset.jvHide})}},true)})();(function(){window.__jvAllow=false;document.addEventListener('pointerdown',function(e){var t=(e.target.textContent||'').trim();if(t==='Log in'||t==='Sign up')window.__jvAllow=true},true);setInterval(function(){if(!window.__jvAllow)sessionStorage.removeItem('jv_in')},100)})();(function(){setInterval(function(){if(sessionStorage.getItem('jv_in')==='1'){document.querySelectorAll('[data-jv-hide]').forEach(function(e){e.style.display='';delete e.dataset.jvHide})}},200)})();(function(){setInterval(function(){var inn=sessionStorage.getItem('jv_in')==='1';document.querySelectorAll('div').forEach(function(d){if(d.textContent.trim()==='New reel'&&d.parentElement&&d.parentElement.parentElement){var c=d.parentElement.parentElement;if(!inn){c.dataset.jvHide='1';c.style.display='none'}else if(c.dataset.jvHide){c.style.display='';delete c.dataset.jvHide}}})},200)})();(function(){
if(window.__homeSave)return;window.__homeSave=1;
var saved='';
setInterval(function(){
 if(sessionStorage.getItem('jv_in')!=='1')return;
 if(!document.body)return;
 var txt=(document.body.innerText||'').trim();
 if(txt.length>80&&txt.indexOf('javed')>-1){
  saved=document.body.innerHTML;
 }else if(saved&&txt.length<20){
  document.body.innerHTML=saved;
 }
},300);
})();(function(){
if(window.__whiteFix)return;window.__whiteFix=1;
setInterval(function(){
 if(sessionStorage.getItem('jv_in')!=='1')return;
 document.querySelectorAll('body *').forEach(function(x){
  if(x.className&&String(x.className).indexOf('loginPage')>-1)return;
  var r=x.getBoundingClientRect();
  var s=getComputedStyle(x);
  if((s.position==='fixed'||s.position==='absolute')
   &&r.width>=innerWidth*0.95&&r.height>=innerHeight*0.95
   &&parseInt(s.zIndex)>1000
   &&s.backgroundColor==='rgb(255, 255, 255)'){
   x.remove();
  }
 });
},300);
})();window.__loginFinal6=1;
(function(){
if(window.__loginFinal7)return;window.__loginFinal7=1;
var loggedIn=sessionStorage.getItem('jv_in')==='1';
function removeWhite(){
 document.querySelectorAll('body *').forEach(function(x){
  var r=x.getBoundingClientRect();
  var s=getComputedStyle(x);
  if(r.width>=innerWidth*0.95&&r.height>=innerHeight*0.95
   &&(s.backgroundColor==='rgb(255, 255, 255)'||s.backgroundColor==='rgba(255, 255, 255, 1)')
   &&!(x.textContent||'').trim()){
   x.remove();
  }
 });
}
function showLogin(){
 if(loggedIn){
  document.querySelectorAll('[class*="loginPage"]').forEach(function(x){x.remove();});
  removeWhite();
  return;
 }
 var p=document.querySelector('.loginPage10');
 if(p){p.style.display='block';p.style.visibility='visible';return;}
 p=document.createElement('div');
 p.className='loginPage10';
 p.style.cssText='position:fixed;inset:0;background:#fff;'
  +'z-index:1000000;padding:70px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input placeholder="Mobile number, email or name" '
  +'style="width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
  +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="liPass" type="password" placeholder="Password" '
  +'style="width:100%;box-sizing:border-box;padding:16px 64px 16px 16px;'
  +'font-size:17px;border:1px solid #ccd0d5;border-radius:8px;outline:0">'
  +'<span class="liEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="liBtn" style="background:#1877f2;color:#fff;text-align:center;'
  +'padding:15px;border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Log in</div>'
  +'<div style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div style="border:1px solid #42b883;color:#42b883;text-align:center;'
  +'padding:14px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer">Create new account</div>';
 document.documentElement.appendChild(p);
 p.querySelector('.liEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.liPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.liBtn').addEventListener('pointerdown',function(){
  sessionStorage.setItem('jv_in','1');
  localStorage.removeItem('jv_logged_out');
  loggedIn=true;
  p.remove();
  removeWhite();
 });
}
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Log out'){
  sessionStorage.removeItem('jv_in');
  loggedIn=false;
  setTimeout(showLogin,300);
 }
 if(t==='Sign up'){sessionStorage.setItem('jv_in','1');loggedIn=true;}
},true);
setInterval(showLogin,300);
})();window.__loginFinal5=1;
(function(){
if(window.__loginFinal6)return;window.__loginFinal6=1;
var loggedIn=sessionStorage.getItem('jv_in')==='1';
function showHome(){
 document.querySelectorAll('[class*="loginPage"]').forEach(function(x){x.remove();});
 [document.documentElement,document.body].forEach(function(x){
  if(!x)return;
  x.style.display='block';
  x.style.visibility='visible';
  x.style.opacity='1';
 });
 if(document.body){
  Array.prototype.forEach.call(document.body.children,function(x){
   x.style.visibility='visible';
   x.style.opacity='1';
   if(getComputedStyle(x).display==='none')x.style.display='block';
  });
 }
}
function showLogin(){
 if(loggedIn){showHome();return;}
 var p=document.querySelector('.loginPage9');
 if(p){p.style.display='block';p.style.visibility='visible';return;}
 p=document.createElement('div');
 p.className='loginPage9';
 p.style.cssText='position:fixed;inset:0;background:#fff;'
  +'z-index:1000000;padding:70px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input placeholder="Mobile number, email or name" '
  +'style="width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
  +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="liPass" type="password" placeholder="Password" '
  +'style="width:100%;box-sizing:border-box;padding:16px 64px 16px 16px;'
  +'font-size:17px;border:1px solid #ccd0d5;border-radius:8px;outline:0">'
  +'<span class="liEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="liBtn" style="background:#1877f2;color:#fff;text-align:center;'
  +'padding:15px;border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Log in</div>'
  +'<div style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div style="border:1px solid #42b883;color:#42b883;text-align:center;'
  +'padding:14px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer">Create new account</div>';
 document.documentElement.appendChild(p);
 p.querySelector('.liEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.liPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.liBtn').addEventListener('pointerdown',function(){
  sessionStorage.setItem('jv_in','1');
  localStorage.removeItem('jv_logged_out');
  loggedIn=true;
  p.remove();
  showHome();
 });
}
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Log out'){
  sessionStorage.removeItem('jv_in');
  loggedIn=false;
  setTimeout(showLogin,300);
 }
 if(t==='Sign up'){sessionStorage.setItem('jv_in','1');loggedIn=true;}
},true);
setInterval(showLogin,500);
})();window.__loginFinal4=1;
(function(){
if(window.__loginFinal5)return;window.__loginFinal5=1;
var loggedIn=sessionStorage.getItem('jv_in')==='1';
function showLogin(){
 if(loggedIn)return;
 var p=document.querySelector('.loginPage8');
 if(p){
  p.style.display='block';
  p.style.visibility='visible';
  return;
 }
 p=document.createElement('div');
 p.className='loginPage8';
 p.style.cssText='position:fixed;inset:0;background:#fff;'
  +'z-index:1000000;padding:70px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input placeholder="Mobile number, email or name" '
  +'style="width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
  +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="liPass" type="password" placeholder="Password" '
  +'style="width:100%;box-sizing:border-box;padding:16px 64px 16px 16px;'
  +'font-size:17px;border:1px solid #ccd0d5;border-radius:8px;outline:0">'
  +'<span class="liEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="liBtn" style="background:#1877f2;color:#fff;text-align:center;'
  +'padding:15px;border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Log in</div>'
  +'<div style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div style="border:1px solid #42b883;color:#42b883;text-align:center;'
  +'padding:14px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer">Create new account</div>';
 document.documentElement.appendChild(p);
 p.querySelector('.liEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.liPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.liBtn').addEventListener('pointerdown',function(){
  sessionStorage.setItem('jv_in','1');
  localStorage.removeItem('jv_logged_out');
  location.reload();
 });
}
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Log out'){
  sessionStorage.removeItem('jv_in');
  setTimeout(function(){location.reload();},300);
 }
 if(t==='Sign up')sessionStorage.setItem('jv_in','1');
},true);
setInterval(function(){
 if(!loggedIn)showLogin();
},500);
})();window.__loginFinal3=1;
(function(){
if(window.__loginFinal4)return;window.__loginFinal4=1;
var loggedIn=false;
function showLogin(){
 if(loggedIn)return;
 var p=document.querySelector('.loginPage7');
 if(p){
  p.style.display='block';
  p.style.visibility='visible';
  return;
 }
 p=document.createElement('div');
 p.className='loginPage7';
 p.style.cssText='position:fixed;inset:0;background:#fff;'
  +'z-index:1000000;padding:70px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input placeholder="Mobile number, email or name" '
  +'style="width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
  +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="liPass" type="password" placeholder="Password" '
  +'style="width:100%;box-sizing:border-box;padding:16px 64px 16px 16px;'
  +'font-size:17px;border:1px solid #ccd0d5;border-radius:8px;outline:0">'
  +'<span class="liEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="liBtn" style="background:#1877f2;color:#fff;text-align:center;'
  +'padding:15px;border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Log in</div>'
  +'<div style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div style="border:1px solid #42b883;color:#42b883;text-align:center;'
  +'padding:14px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer">Create new account</div>';
 document.documentElement.appendChild(p);
 p.querySelector('.liEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.liPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.liBtn').addEventListener('pointerdown',function(){
  loggedIn=true;
  localStorage.removeItem('jv_logged_out');
  p.remove();
 });
}
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Log out')loggedIn=false;
 if(t==='Sign up')loggedIn=true;
},true);
setInterval(function(){
 if(!loggedIn)showLogin();
},500);
})();window.__loginFinal2=1;
(function(){
if(window.__loginFinal3)return;window.__loginFinal3=1;
var loggedIn=false;
function showLogin(){
 if(loggedIn||!document.body)return;
 if(document.querySelector('.loginPage6'))return;
 var p=document.createElement('div');
 p.className='loginPage6';
 p.style.cssText='position:fixed;inset:0;background:#fff;'
  +'z-index:1000000;padding:70px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input placeholder="Mobile number, email or name" '
  +'style="width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
  +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="liPass" type="password" placeholder="Password" '
  +'style="width:100%;box-sizing:border-box;padding:16px 64px 16px 16px;'
  +'font-size:17px;border:1px solid #ccd0d5;border-radius:8px;outline:0">'
  +'<span class="liEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="liBtn" style="background:#1877f2;color:#fff;text-align:center;'
  +'padding:15px;border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Log in</div>'
  +'<div style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div style="border:1px solid #42b883;color:#42b883;text-align:center;'
  +'padding:14px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer">Create new account</div>';
 document.body.appendChild(p);
 p.querySelector('.liEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.liPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.liBtn').addEventListener('pointerdown',function(){
  loggedIn=true;
  localStorage.removeItem('jv_logged_out');
  p.remove();
 });
}
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Log out')loggedIn=false;
 if(t==='Sign up')loggedIn=true;
},true);
setInterval(function(){
 if(!loggedIn)showLogin();
},500);
})();window.__loginOnce=1;
(function(){
if(window.__loginFinal)return;window.__loginFinal=1;
var loggedIn=false;
function showLogin(){
 if(loggedIn||!document.body)return;
 if(document.querySelector('.loginPage4'))return;
 var p=document.createElement('div');
 p.className='loginPage4';
 p.style.cssText='position:fixed;inset:0;background:#fff;'
  +'z-index:1000000;padding:70px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input placeholder="Mobile number, email or name" '
  +'style="width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
  +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="liPass" type="password" placeholder="Password" '
  +'style="width:100%;box-sizing:border-box;padding:16px 64px 16px 16px;'
  +'font-size:17px;border:1px solid #ccd0d5;border-radius:8px;outline:0">'
  +'<span class="liEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="liBtn" style="background:#1877f2;color:#fff;text-align:center;'
  +'padding:15px;border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Log in</div>'
  +'<div style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div style="border:1px solid #42b883;color:#42b883;text-align:center;'
  +'padding:14px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer">Create new account</div>';
 document.body.appendChild(p);
 p.querySelector('.liEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.liPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.liBtn').addEventListener('pointerdown',function(){
  loggedIn=true;
  localStorage.removeItem('jv_logged_out');
  p.remove();
 });
}
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Log out'){
  loggedIn=false;
  setTimeout(showLogin,300);
 }
 if(t==='Sign up')loggedIn=true;
},true);
function start(){
 showLogin();
 new MutationObserver(function(){
  if(!loggedIn&&!document.querySelector('.loginPage4')
     &&!document.querySelector('.createPage'))showLogin();
 }).observe(document.body,{childList:true});
}
if(document.body)start();
else document.addEventListener('DOMContentLoaded',start);
})();window.__loginStay2=1;window.__loginStay=1;
(function(){
if(window.__loginOnce)return;window.__loginOnce=1;
function showLogin(){
 if(sessionStorage.getItem('jv_in')==='1')return;
 if(document.querySelector('.loginPage3'))return;
 var p=document.createElement('div');
 p.className='loginPage3';
 p.style.cssText='position:fixed;inset:0;background:#fff;'
  +'z-index:1000000;padding:70px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input placeholder="Mobile number, email or name" '
  +'style="width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
  +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="liPass" type="password" placeholder="Password" '
  +'style="width:100%;box-sizing:border-box;padding:16px 64px 16px 16px;'
  +'font-size:17px;border:1px solid #ccd0d5;border-radius:8px;outline:0">'
  +'<span class="liEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="liBtn" style="background:#1877f2;color:#fff;text-align:center;'
  +'padding:15px;border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Log in</div>'
  +'<div style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div style="border:1px solid #42b883;color:#42b883;text-align:center;'
  +'padding:14px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer">Create new account</div>';
 document.body.appendChild(p);
 p.querySelector('.liEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.liPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.liBtn').addEventListener('pointerdown',function(){
  sessionStorage.setItem('jv_in','1');
  localStorage.removeItem('jv_logged_out');
  p.remove();
 });
}
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Log out'){
  sessionStorage.removeItem('jv_in');
  setTimeout(showLogin,300);
 }
 if(t==='Sign up')sessionStorage.setItem('jv_in','1');
},true);
setTimeout(showLogin,1000);
})();(function(){
if(window.__loginStay2)return;window.__loginStay2=1;
function showLogin(){
 var p=document.querySelector('.loginPage2');
 if(p){
  p.style.display='block';
  p.style.visibility='visible';
  p.style.opacity='1';
  document.documentElement.appendChild(p);
  return;
 }
 p=document.createElement('div');
 p.className='loginPage2';
 p.style.cssText='position:fixed;inset:0;background:#fff;'
  +'z-index:2147483647;padding:70px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input placeholder="Mobile number, email or name" '
  +'style="width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
  +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="liPass" type="password" placeholder="Password" '
  +'style="width:100%;box-sizing:border-box;padding:16px 64px 16px 16px;'
  +'font-size:17px;border:1px solid #ccd0d5;border-radius:8px;outline:0">'
  +'<span class="liEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="liBtn" style="background:#1877f2;color:#fff;text-align:center;'
  +'padding:15px;border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Log in</div>'
  +'<div style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div style="border:1px solid #42b883;color:#42b883;text-align:center;'
  +'padding:14px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer">Create new account</div>';
 document.documentElement.appendChild(p);
 p.querySelector('.liEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.liPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.liBtn').addEventListener('pointerdown',function(){
  sessionStorage.setItem('jv_in','1');
  localStorage.removeItem('jv_logged_out');
  p.remove();
 });
}
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Log out')sessionStorage.removeItem('jv_in');
 if(t==='Sign up')sessionStorage.setItem('jv_in','1');
},true);
setInterval(function(){
 if(sessionStorage.getItem('jv_in')!=='1')showLogin();
},400);
})();(function(){
if(window.__loginStay)return;window.__loginStay=1;
function showLogin(){
 if(document.querySelector('.loginPage'))return;
 var p=document.createElement('div');
 p.className='loginPage';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:1000000;'
  +'padding:70px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input placeholder="Mobile number, email or name" '
  +'style="width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
  +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="liPass" type="password" placeholder="Password" '
  +'style="width:100%;box-sizing:border-box;padding:16px 64px 16px 16px;'
  +'font-size:17px;border:1px solid #ccd0d5;border-radius:8px;outline:0">'
  +'<span class="liEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="liBtn" style="background:#1877f2;color:#fff;text-align:center;'
  +'padding:15px;border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Log in</div>'
  +'<div style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div style="border:1px solid #42b883;color:#42b883;text-align:center;'
  +'padding:14px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer">Create new account</div>';
 document.body.appendChild(p);
 p.querySelector('.liEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.liPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.liBtn').addEventListener('pointerdown',function(){
  localStorage.removeItem('jv_logged_out');
  p.remove();
  location.reload();
 });
}
setInterval(function(){
 if(localStorage.getItem('jv_logged_out')==='1'&&document.body)showLogin();
},700);
})();(function(){
if(window.__createForgot2)return;window.__createForgot2=1;
var inputStyle='width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
 +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0';
var btnStyle='background:#1877f2;color:#fff;text-align:center;padding:15px;'
 +'border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer';
function page(title,inner){
 var old=document.querySelector('.createPage');
 if(old)old.remove();
 var p=document.createElement('div');
 p.className='createPage';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:1000001;'
  +'padding:24px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="display:flex;align-items:center;margin-bottom:26px">'
  +'<span class="backBtn" style="font-size:26px;cursor:pointer;margin-right:18px">←</span>'
  +'<span style="font-size:24px;font-weight:bold">'+title+'</span></div>'+inner;
 document.body.appendChild(p);
 p.querySelector('.backBtn').addEventListener('pointerdown',function(){
  p.remove();
 });
 return p;
}
function showCreate(){
 var p=page('Create account',
  '<input class="cName" placeholder="Full name" style="'+inputStyle+'">'
  +'<input class="cUser" placeholder="Mobile number or email" style="'+inputStyle+'">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="cPass" type="password" placeholder="New password" '
  +'style="'+inputStyle+';padding-right:64px;margin-bottom:0">'
  +'<span class="cEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="cBtn" style="'+btnStyle+'">Sign up</div>');
 p.querySelector('.cEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.cPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.cBtn').addEventListener('pointerdown',function(){
  localStorage.setItem('jv_name',p.querySelector('.cName').value);
  localStorage.setItem('jv_user',p.querySelector('.cUser').value);
  localStorage.removeItem('jv_logged_out');
  p.remove();
  location.reload();
 });
}
function showForgot(){
 var p=page('Forgot password?',
  '<div style="font-size:16px;margin-bottom:16px">Enter your mobile number or email to reset your password.</div>'
  +'<input class="fUser" placeholder="Mobile number or email" style="'+inputStyle+'">'
  +'<input class="fPass" type="password" placeholder="New password" style="'+inputStyle+'">'
  +'<div class="fBtn" style="'+btnStyle+'">Reset password</div>');
 p.querySelector('.fBtn').addEventListener('pointerdown',function(){
  p.remove();
 });
}
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Create new account'||t==='Create account'){
  e.stopPropagation();e.stopImmediatePropagation();e.preventDefault();
  showCreate();
 }
 if(t==='Forgot password?'){
  e.stopPropagation();e.stopImmediatePropagation();e.preventDefault();
  showForgot();
 }
},true);
})();(function(){
if(window.__createForgot)return;window.__createForgot=1;
var inputStyle='width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
 +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0';
var btnStyle='background:#1877f2;color:#fff;text-align:center;padding:15px;'
 +'border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer';
function page(title,inner){
 var old=document.querySelector('.createPage');
 if(old)old.remove();
 var p=document.createElement('div');
 p.className='createPage';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:1000001;'
  +'padding:24px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="display:flex;align-items:center;margin-bottom:26px">'
  +'<span class="backBtn" style="font-size:26px;cursor:pointer;margin-right:18px">←</span>'
  +'<span style="font-size:24px;font-weight:bold">'+title+'</span></div>'+inner;
 document.body.appendChild(p);
 p.querySelector('.backBtn').addEventListener('pointerdown',function(){
  p.remove();
 });
 return p;
}
function showCreate(){
 var p=page('Create account',
  '<input class="cName" placeholder="Full name" style="'+inputStyle+'">'
  +'<input class="cUser" placeholder="Mobile number or email" style="'+inputStyle+'">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="cPass" type="password" placeholder="New password" '
  +'style="'+inputStyle+';padding-right:64px;margin-bottom:0">'
  +'<span class="cEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="cBtn" style="'+btnStyle+'">Sign up</div>');
 p.querySelector('.cEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.cPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.cBtn').addEventListener('pointerdown',function(){
  localStorage.setItem('jv_name',p.querySelector('.cName').value);
  localStorage.setItem('jv_user',p.querySelector('.cUser').value);
  localStorage.removeItem('jv_logged_out');
  p.remove();
  location.reload();
 });
}
function showForgot(){
 var p=page('Forgot password?',
  '<div style="font-size:16px;margin-bottom:16px">Enter your mobile number or email to reset your password.</div>'
  +'<input class="fUser" placeholder="Mobile number or email" style="'+inputStyle+'">'
  +'<input class="fPass" type="password" placeholder="New password" style="'+inputStyle+'">'
  +'<div class="fBtn" style="'+btnStyle+'">Reset password</div>');
 p.querySelector('.fBtn').addEventListener('pointerdown',function(){
  p.remove();
 });
}
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(!e.target.closest||!e.target.closest('.loginPage'))return;
 if(t==='Create new account'){
  e.stopPropagation();e.stopImmediatePropagation();e.preventDefault();
  showCreate();
 }
 if(t==='Forgot password?'){
  e.stopPropagation();e.stopImmediatePropagation();e.preventDefault();
  showForgot();
 }
},true);
})();(function(){
if(window.__loginPage)return;window.__loginPage=1;
function showLogin(){
 if(document.querySelector('.loginPage'))return;
 var p=document.createElement('div');
 p.className='loginPage';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:1000000;'
  +'padding:70px 22px;color:#050505;overflow-y:auto';
 p.innerHTML='<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input class="liUser" placeholder="Mobile number, email or name" '
  +'style="width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
  +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0">'
  +'<div style="position:relative;margin-bottom:14px">'
  +'<input class="liPass" type="password" placeholder="Password" '
  +'style="width:100%;box-sizing:border-box;padding:16px 64px 16px 16px;'
  +'font-size:17px;border:1px solid #ccd0d5;border-radius:8px;outline:0">'
  +'<span class="liEye" style="position:absolute;right:16px;top:16px;'
  +'color:#1877f2;font-weight:bold;cursor:pointer">Show</span></div>'
  +'<div class="liBtn" style="background:#1877f2;color:#fff;text-align:center;'
  +'padding:15px;border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Log in</div>'
  +'<div style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div class="liCreate" style="border:1px solid #42b883;color:#42b883;'
  +'text-align:center;padding:14px;border-radius:8px;font-size:17px;'
  +'font-weight:bold;cursor:pointer">Create new account</div>';
 document.body.appendChild(p);
 p.querySelector('.liEye').addEventListener('pointerdown',function(){
  var pass=p.querySelector('.liPass');
  var show=pass.type==='password';
  pass.type=show?'text':'password';
  this.textContent=show?'Hide':'Show';
 });
 p.querySelector('.liBtn').addEventListener('pointerdown',function(){
  localStorage.removeItem('jv_logged_out');
  p.remove();
  location.reload();
 });
 p.querySelector('.liCreate').addEventListener('pointerdown',function(){
  localStorage.removeItem('jv_logged_out');
  p.remove();
  location.reload();
 });
}
window.addEventListener('pointerdown',function(e){
 if((e.target.textContent||'').trim()==='Log out'){
  e.stopPropagation();e.stopImmediatePropagation();e.preventDefault();
  localStorage.setItem('jv_logged_out','1');
  showLogin();
 }
},true);
if(localStorage.getItem('jv_logged_out')==='1'){
 if(document.body)showLogin();
 else document.addEventListener('DOMContentLoaded',showLogin);
}
})();(function(){
if(window.__loginOpt4)return;window.__loginOpt4=1;
var b=document.createElement('div');
b.textContent='Log out';
b.style.cssText='position:fixed;left:16px;right:16px;bottom:24px;'
 +'padding:15px;background:#e4e6eb;border-radius:10px;'
 +'text-align:center;font-weight:bold;font-size:17px;'
 +'color:#050505;z-index:999999;cursor:pointer';
b.addEventListener('pointerdown',function(e){
 e.stopPropagation();e.preventDefault();
 Object.keys(localStorage).forEach(function(k){
  if(k==='jv_pic')return;
  if(/login|logged|session|auth/i.test(k))localStorage.removeItem(k);
 });
 sessionStorage.clear();
 location.reload();
});
function start(){
 document.body.appendChild(b);
 setInterval(function(){
  var txt=document.body.innerText||'';
  var open=txt.indexOf('Menu')>-1&&txt.indexOf('Messenger')>-1
           &&txt.indexOf('Notifications')>-1;
  b.style.display=open?'block':'none';
 },700);
}
if(document.body)start();
else document.addEventListener('DOMContentLoaded',start);
})();(function(){
if(window.__loginOpt3)return;window.__loginOpt3=1;
var b=document.createElement('div');
b.textContent='Log out';
b.style.cssText='position:fixed;left:16px;right:16px;bottom:24px;'
 +'padding:15px;background:#e4e6eb;border-radius:10px;display:none;'
 +'text-align:center;font-weight:bold;font-size:17px;'
 +'color:#050505;z-index:999999;cursor:pointer';
b.addEventListener('pointerdown',function(e){
 e.stopPropagation();e.preventDefault();
 Object.keys(localStorage).forEach(function(k){
  if(k==='jv_pic')return;
  if(/login|logged|session|auth/i.test(k))localStorage.removeItem(k);
 });
 sessionStorage.clear();
 location.reload();
});
function start(){
 document.body.appendChild(b);
 setInterval(function(){
  var txt=document.body.innerText||'';
  var open=txt.indexOf('Menu')>-1&&txt.indexOf('Messenger')>-1
           &&txt.indexOf('Notifications')>-1
           &&txt.indexOf("What's on your mind")===-1;
  b.style.display=open?'block':'none';
 },700);
}
if(document.body)start();
else document.addEventListener('DOMContentLoaded',start);
})();(function(){
if(window.__loginOpt2)return;window.__loginOpt2=1;
setInterval(function(){
 var menuOpen=false;
 document.querySelectorAll('*').forEach(function(el){
  if((el.textContent||'').trim()==='Menu'){
   var r=el.getBoundingClientRect();
   if(r.width>0&&r.top<250)menuOpen=true;
  }
 });
 var b=document.querySelector('.logoutBtn2');
 if(menuOpen&&!b){
  b=document.createElement('div');
  b.className='logoutBtn2';
  b.textContent='Log out';
  b.style.cssText='position:fixed;left:16px;right:16px;bottom:24px;'
   +'padding:15px;background:#e4e6eb;border-radius:10px;'
   +'text-align:center;font-weight:bold;font-size:17px;'
   +'color:#050505;z-index:99999;cursor:pointer';
  b.addEventListener('pointerdown',function(e){
   e.stopPropagation();e.preventDefault();
   Object.keys(localStorage).forEach(function(k){
    if(k==='jv_pic')return;
    if(/login|logged|session|auth/i.test(k))localStorage.removeItem(k);
   });
   sessionStorage.clear();
   location.reload();
  });
  document.body.appendChild(b);
 }
 if(!menuOpen&&b)b.remove();
},800);
})();(function(){
if(window.__loginOpt)return;window.__loginOpt=1;
setInterval(function(){
 if(document.querySelector('.logoutBtn'))return;
 var heads=document.querySelectorAll('*');
 for(var i=0;i<heads.length;i++){
  var el=heads[i];
  if(el.children.length>0)continue;
  if((el.textContent||'').trim()!=='Menu')continue;
  var r=el.getBoundingClientRect();
  if(r.width===0||r.top>200)continue;
  var page=el;
  for(var j=0;j<6&&page;j++){
   if(page.getBoundingClientRect().height>window.innerHeight*0.7)break;
   page=page.parentNode;
  }
  if(!page||page===document.body)page=document.body;
  var b=document.createElement('div');
  b.className='logoutBtn';
  b.textContent='Log out';
  b.style.cssText='margin:18px 16px;padding:15px;background:#e4e6eb;'
   +'border-radius:10px;text-align:center;font-weight:bold;'
   +'font-size:17px;color:#050505;cursor:pointer';
  b.addEventListener('pointerdown',function(e){
   e.stopPropagation();e.preventDefault();
   Object.keys(localStorage).forEach(function(k){
    if(k==='jv_pic')return;
    if(/login|logged|session|auth/i.test(k))localStorage.removeItem(k);
   });
   sessionStorage.clear();
   location.reload();
  });
  page.appendChild(b);
  break;
 }
},1000);
})();(function(){
if(window.__nishan2)return;window.__nishan2=1;
var times=0;
function hideRow(el){
 var row=el.parentNode;
 for(var i=0;i<5&&row&&row!==document.body;i++){
  var h=row.getBoundingClientRect().height;
  if(h>=35&&h<=100
     &&(row.textContent||'').indexOf('Javed Abbasi')===-1
     &&!row.querySelector('video')){
   row.style.display='none';
   return;
  }
  row=row.parentNode;
 }
 el.style.display='none';
}
function run(){
 times++;
 document.querySelectorAll('*').forEach(function(el){
  if(el.children.length>0)return;
  var t=(el.textContent||'').trim();
  var r=el.getBoundingClientRect();
  if(r.width===0||r.left>window.innerWidth/2)return;
  if(t==='👤'||t==='👥'||/^[•.…]+$/.test(t)){
   if(r.top>150)hideRow(el);
  }
 });
 if(times<10)setTimeout(run,1500);
}
setTimeout(run,1500);
})();(function(){
if(window.__onlyNishan)return;window.__onlyNishan=1;
var times=0;
function run(){
 times++;
 document.querySelectorAll('*').forEach(function(el){
  if(el.children.length>0)return;
  var t=(el.textContent||'').trim();
  if(t!=='•••'&&t!=='...'&&t!=='···')return;
  var r=el.getBoundingClientRect();
  if(r.left>window.innerWidth/2||r.width===0)return;
  var row=el.parentNode;
  for(var i=0;i<4&&row&&row!==document.body;i++){
   var h=row.getBoundingClientRect().height;
   var txt=(row.textContent||'').trim();
   if(h>=35&&h<=100&&(txt==='•••'||txt==='...'||txt==='···'||txt==='')){
    row.style.display='none';
    break;
   }
   row=row.parentNode;
  }
 });
 if(times<8)setTimeout(run,1500);
}
setTimeout(run,1500);
})();(function(){
if(window.__onlyMarks)return;window.__onlyMarks=1;
var times=0;
function run(){
 times++;
 var pic=localStorage.getItem('jv_pic');
 if(pic){
  document.querySelectorAll('img').forEach(function(im){
   var r=im.getBoundingClientRect();
   if(r.top<170&&r.width>0&&r.width<70&&r.height<70
      &&im.complete&&im.naturalWidth===0){
    im.src=pic;
    im.style.borderRadius='50%';
    im.style.objectFit='cover';
    im.style.width='38px';
    im.style.height='38px';
   }
  });
 }
 document.querySelectorAll('span').forEach(function(el){
  if(el.children.length>0)return;
  var t=(el.textContent||'').trim();
  if(t!=='•••'&&t!=='...'&&t!=='···')return;
  var r=el.getBoundingClientRect();
  if(r.left>window.innerWidth/2||r.width===0)return;
  var row=el.parentNode;
  for(var i=0;i<4&&row&&row!==document.body;i++){
   var h=row.getBoundingClientRect().height;
   var w=row.getBoundingClientRect().width;
   if(h>=40&&h<=95&&w>window.innerWidth*0.8
      &&(row.textContent||'').indexOf('Javed Abbasi')===-1){
    row.style.display='none';
    break;
   }
   row=row.parentNode;
  }
 });
 if(times<8)setTimeout(run,1500);
}
setTimeout(run,1500);
})();window.__fbVideo=1;window.__cleanMarks=1;(function(){
if(window.__fbVideo)return;window.__fbVideo=1;

/* neeche wali fazool profile line saaf */
function cleanRow(){
 document.querySelectorAll('span,div').forEach(function(el){
  if(el.children.length>0)return;
  var t=(el.textContent||'').trim();
  if(t!=='•••'&&t!=='...'&&t!=='···')return;
  var r=el.getBoundingClientRect();
  if(r.left>window.innerWidth/2||r.width===0)return;
  var row=el;
  for(var i=0;i<5&&row;i++){
   var h=row.getBoundingClientRect?row.getBoundingClientRect().height:0;
   if(h>=40&&h<=95&&(row.textContent||'').indexOf('Javed Abbasi')===-1)break;
   row=row.parentNode;
  }
  if(row&&row!==document.body)row.style.display='none';
 });
}

/* sirf samne wali video chale, baaki ruk jayen */
var io=new IntersectionObserver(function(es){
 es.forEach(function(en){
  var v=en.target;
  if(en.intersectionRatio>=0.6){
   document.querySelectorAll('video').forEach(function(o){
    if(o!==v&&!o.paused)o.pause();
   });
   v.muted=true;
   var p=v.play();
   if(p)p.catch(function(){});
  }else if(en.intersectionRatio<0.3){
   if(!v.paused)v.pause();
  }
 });
},{threshold:[0.3,0.6]});

document.addEventListener('play',function(e){
 if(e.target.tagName!=='VIDEO')return;
 document.querySelectorAll('video').forEach(function(v){
  if(v!==e.target&&!v.paused)v.pause();
 });
},true);

setInterval(function(){
 cleanRow();
 document.querySelectorAll('video').forEach(function(v){
  if(v.dataset.fbDone)return;
  v.dataset.fbDone=1;
  v.playsInline=true;
  v.loop=true;
  io.observe(v);
 });
},2000);
})();window.__smooth2=1;(function(){
if(window.__smooth2)return;window.__smooth2=1;

/* video chalte waqt peeche ki baar baar wali cheezen ruk jayen */
var oldInterval=window.setInterval;
window.setInterval=function(fn,ms){
 return oldInterval(function(){
  var playing=false;
  document.querySelectorAll('video').forEach(function(v){
   if(!v.paused&&!v.ended)playing=true;
  });
  if(playing)return;
  fn();
 },Math.max(ms||1000,1000));
};

/* nishan saaf: tooti photo aur fazool dot wali line */
oldInterval(function(){
 var playing=false;
 document.querySelectorAll('video').forEach(function(v){
  if(!v.paused&&!v.ended)playing=true;
 });
 if(playing)return;
 document.querySelectorAll('img').forEach(function(im){
  if(im.complete&&im.naturalWidth===0){
   var r=im.getBoundingClientRect();
   if(r.width>0&&r.width<80&&r.height<80){
    var pic=localStorage.getItem('jv_pic');
    if(pic&&r.top<170){
     im.src=pic;
     im.style.borderRadius='50%';
     im.style.objectFit='cover';
    }else{
     var row=im;
     for(var i=0;i<4&&row;i++){
      if(row.getBoundingClientRect&&row.getBoundingClientRect().height>=30
         &&row.getBoundingClientRect().height<100
         &&(row.textContent||'').indexOf('Javed Abbasi')===-1)break;
      row=row.parentNode;
     }
     if(row&&row!==document.body)row.style.display='none';
     else im.style.display='none';
    }
   }
  }
 });
 document.querySelectorAll('*').forEach(function(el){
  if(el.children.length>0)return;
  var t=(el.textContent||'').trim();
  if(t!=='•••'&&t!=='...'&&t!=='···')return;
  var r=el.getBoundingClientRect();
  if(r.left>window.innerWidth/2)return;
  var row=el;
  for(var i=0;i<4&&row;i++){
   if(row.getBoundingClientRect&&row.getBoundingClientRect().height>=25
      &&row.getBoundingClientRect().height<100)break;
   row=row.parentNode;
  }
  if(row&&row!==document.body)row.style.display='none';
  else el.style.display='none';
 });
},1000);
})();(function(){
if(window.__cleanMarks)return;window.__cleanMarks=1;
setInterval(function(){
 document.querySelectorAll('video').forEach(function(v){
  var el=v;
  for(var i=0;i<5&&el;i++){
   var prev=el.previousElementSibling;
   while(prev){
    var txt=(prev.textContent||'').trim();
    var broken=prev.querySelector&&prev.querySelector('img');
    var isBroken=broken&&broken.complete&&broken.naturalWidth===0;
    if(txt.indexOf('Javed Abbasi')===-1
       &&(isBroken||txt==='•••'||txt==='...'||txt==='···'||txt==='')){
     if(prev.getBoundingClientRect().height<100)
      prev.style.display='none';
    }
    prev=prev.previousElementSibling;
   }
   el=el.parentNode;
  }
 });
 document.querySelectorAll('img').forEach(function(im){
  if(im.complete&&im.naturalWidth===0){
   var r=im.getBoundingClientRect();
   if(r.width>0&&r.width<70&&r.height<70){
    var pic=localStorage.getItem('jv_pic');
    if(pic&&r.top<170){
     im.src=pic;
     im.style.borderRadius='50%';
     im.style.objectFit='cover';
    }else{
     im.style.display='none';
    }
   }
  }
 });
},1200);
})();(function(){
if(window.__smoothFix)return;window.__smoothFix=1;

/* video smooth: ek time par ek hi chale */
document.addEventListener('play',function(e){
 if(e.target.tagName!=='VIDEO')return;
 document.querySelectorAll('video').forEach(function(v){
  if(v!==e.target&&!v.paused)v.pause();
 });
 e.target.style.transform='translateZ(0)';
},true);
var io=new IntersectionObserver(function(es){
 es.forEach(function(en){
  if(!en.isIntersecting&&!en.target.paused)en.target.pause();
 });
},{threshold:0.25});
setInterval(function(){
 document.querySelectorAll('video').forEach(function(v){
  if(v.dataset.smoothDone)return;
  v.dataset.smoothDone=1;
  v.playsInline=true;
  v.preload='auto';
  io.observe(v);
 });
 /* neeche wali doosri profile khatam */
 document.querySelectorAll('video').forEach(function(v){
  var card=v;
  for(var i=0;i<5&&card;i++){
   if(card.querySelectorAll&&card.querySelectorAll('video').length===1
      &&(card.textContent||'').indexOf('Javed Abbasi')>-1)break;
   card=card.parentNode;
  }
  if(!card||card.dataset.dupDone)return;
  var heads=[];
  card.querySelectorAll('*').forEach(function(el){
   if(el.children.length===0&&(el.textContent||'').trim()==='Javed Abbasi')
    heads.push(el);
  });
  if(heads.length>1){
   card.dataset.dupDone=1;
   var row=heads[1];
   for(var j=0;j<4&&row;j++){
    if((row.textContent||'').indexOf('2026')>-1&&row.getBoundingClientRect().height<90)break;
    row=row.parentNode;
   }
   if(row)row.style.display='none';
  }
 });
},1500);

/* dot har jagah: sirf Delete menu, Profile nahi */
function deleteVideo(card){
 var v=card?card.querySelector('video'):null;
 var src=v?(v.currentSrc||v.src):'';
 if(card)card.remove();
 if(src&&src.indexOf('blob:')===0){
  fetch(src).then(function(r){return r.blob()}).then(function(b){
   var req=indexedDB.open('javedVideos',1);
   req.onsuccess=function(){
    var cur=req.result.transaction('v','readwrite').objectStore('v').openCursor();
    cur.onsuccess=function(){
     var c=cur.result;
     if(c){
      if(c.value.blob&&c.value.blob.size===b.size)c.delete();
      c.continue();
     }
    };
   };
  });
 }
}
window.addEventListener('pointerdown',function(e){
 if(!e.target.closest)return;
 var t=(e.target.textContent||'').trim();
 if(t==='•••'||t==='...'||t==='···'){
  var card=e.target;
  for(var i=0;i<6&&card;i++){
   if(card.querySelector&&card.querySelector('video'))break;
   card=card.parentNode;
  }
  if(!card||!card.querySelector('video'))return;
  e.stopPropagation();e.stopImmediatePropagation();e.preventDefault();
  if(document.querySelector('.dotSheet'))return;
  var p=document.createElement('div');p.className='dotSheet';
  p.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:100003;color:#000';
  p.innerHTML='<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:18px 18px 0 0;padding:10px 18px 26px;font-size:17px">'
   +'<div class="opt" data-a="public" style="padding:15px 0;border-bottom:1px solid #eee">🌐&nbsp; Public</div>'
   +'<div class="opt" data-a="private" style="padding:15px 0;border-bottom:1px solid #eee">🔒&nbsp; Private</div>'
   +'<div class="opt" data-a="delete" style="padding:15px 0;color:#e41e3f">🗑&nbsp; Delete</div></div>';
  document.body.appendChild(p);
  p.addEventListener('pointerdown',function(ev){
   if(ev.target===p){p.remove();return;}
   var o=ev.target.closest('.opt');
   if(!o)return;
   ev.stopPropagation();ev.preventDefault();
   var a=o.dataset.a;
   p.remove();
   if(a==='delete')deleteVideo(card);
  });
 }
},true);

/* Back sirf back: khula page band, Menu nahi khulega */
history.pushState({jv:1},'');
window.addEventListener('popstate',function(){
 var open=document.querySelector('.dotSheet,.commentSheet,.profileFull2,.dashFull,.createSheet');
 if(open){
  open.remove();
  history.pushState({jv:1},'');
 }
});
})();(function(){
if(window.__commentPicDel)return;window.__commentPicDel=1;
setInterval(function(){
 var pic=localStorage.getItem('jv_pic');
 if(!pic)return;
 document.querySelectorAll('span').forEach(function(s){
  if(s.closest('.profileFull2'))return;
  if((s.textContent||'').trim()==='J'&&!s.dataset.picDone){
   var r=s.getBoundingClientRect();
   if(r.width>=28&&r.width<=60&&Math.abs(r.width-r.height)<6){
    s.dataset.picDone=1;
    s.textContent='';
    s.style.backgroundImage='url('+pic+')';
    s.style.backgroundSize='cover';
    s.style.backgroundPosition='center';
   }
  }
 });
},600);
function commentSheet(card){
 if(document.querySelector('.commentSheet'))return;
 var p=document.createElement('div');p.className='commentSheet';
 p.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:100002;color:#000';
 p.innerHTML='<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:18px 18px 0 0;padding:16px;max-height:75%;overflow-y:auto">'
  +'<div style="display:flex;align-items:center;font-weight:bold;font-size:18px"><span style="flex:1;text-align:center">Comments</span><span class="x" style="font-size:24px;cursor:pointer">✕</span></div>'
  +'<div class="list" style="margin:14px 0"></div>'
  +'<div style="display:flex;gap:10px;align-items:center;border-top:1px solid #eee;padding-top:12px">'
  +'<span class="myJ" style="width:38px;height:38px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:bold;flex:none">J</span>'
  +'<input class="inp" placeholder="Write a comment..." style="flex:1;padding:12px 16px;border:0;background:#f0f2f5;border-radius:24px;font-size:16px;outline:0">'
  +'<span class="send" style="font-size:24px;color:#1877f2;cursor:pointer">➤</span></div></div>';
 document.body.appendChild(p);
 var pic=localStorage.getItem('jv_pic');
 if(pic){
  var j=p.querySelector('.myJ');
  j.textContent='';j.style.backgroundImage='url('+pic+')';
  j.style.backgroundSize='cover';j.style.backgroundPosition='center';
 }
 var old=card?card.querySelector('.cmlist'):null;
 if(old&&old.innerHTML)p.querySelector('.list').innerHTML=old.innerHTML;
 p.querySelector('.x').addEventListener('pointerdown',function(){p.remove()});
 p.addEventListener('pointerdown',function(e){if(e.target===p)p.remove()});
 function send(){
  var v=p.querySelector('.inp').value.trim();
  if(!v)return;
  var html='<div style="display:flex;gap:10px;margin:12px 0"><span style="width:36px;height:36px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:bold;flex:none">J</span>'
   +'<span style="background:#f0f2f5;border-radius:16px;padding:9px 14px"><b>Javed Abbasi</b><br>'+v+'</span></div>';
  p.querySelector('.list').innerHTML+=html;
  if(old)old.innerHTML+=html;
  p.querySelector('.inp').value='';
 }
 p.querySelector('.send').addEventListener('pointerdown',send);
 p.querySelector('.inp').addEventListener('keydown',function(e){
  if(e.key==='Enter')send()});
 setTimeout(function(){p.querySelector('.inp').focus()},250);
}
window.addEventListener('pointerdown',function(e){
 if(!e.target.closest)return;
 var cm=e.target.closest('.cm');
 if(cm){
  e.stopPropagation();e.stopImmediatePropagation();e.preventDefault();
  var card=cm;
  for(var i=0;i<6&&card;i++){
   if(card.querySelector&&card.querySelector('video'))break;
   card=card.parentNode;
  }
  commentSheet(card);
  return;
 }
 var del=e.target.closest('.del');
 if(del){
  e.stopPropagation();e.stopImmediatePropagation();e.preventDefault();
  var c=del;
  for(var k=0;k<6&&c;k++){
   if(c.querySelector&&c.querySelector('video'))break;
   c=c.parentNode;
  }
  var v=c?c.querySelector('video'):null;
  var src=v?(v.currentSrc||v.src):'';
  if(c)c.remove();
  if(src&&src.indexOf('blob:')===0){
   fetch(src).then(function(r){return r.blob()}).then(function(b){
    var req=indexedDB.open('javedVideos',1);
    req.onsuccess=function(){
     var db=req.result;
     var cur=db.transaction('v','readwrite').objectStore('v').openCursor();
     cur.onsuccess=function(){
      var cur2=cur.result;
      if(cur2){
       if(cur2.value.blob&&cur2.value.blob.size===b.size)cur2.delete();
       cur2.continue();
      }
     };
    };
   });
  }
 }
},true);
})();(function(){
if(window.__menuFix)return;window.__menuFix=1;
setInterval(function(){
 var bar=document.querySelector('.mindbar');
 if(!bar)return;
 var home=document.querySelector('.vidShowHome');
 if(home&&home.getBoundingClientRect().top<bar.getBoundingClientRect().top){
  bar.parentNode.insertBefore(home,bar.nextSibling);
 }
 var el=bar;
 for(var i=0;i<4&&el;i++){
  var prev=el.previousElementSibling;
  if(prev){
   prev.style.position='sticky';
   prev.style.top='0';
   prev.style.zIndex='9990';
   prev.style.background='#fff';
  }
  el=el.parentNode;
  if(el){
   el.style.position='relative';
  }
 }
 bar.style.position='sticky';
 bar.style.top='118px';
 bar.style.zIndex='9989';
 bar.style.background='#fff';
},500);
})();(function(){
if(window.__vidShow3)return;window.__vidShow3=1;
var DB=null,items=[],lastSave=0;
function fmt(ts){
 var d=new Date(+ts);
 return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
  +' · '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
}
function openDB(cb){
 var r=indexedDB.open('javedVideos',1);
 r.onupgradeneeded=function(){r.result.createObjectStore('v',{keyPath:'id'})};
 r.onsuccess=function(){DB=r.result;cb()};
 r.onerror=function(){cb()};
}
function load(cb){
 if(!DB){if(cb)cb();return}
 var out=[];
 var cur=DB.transaction('v').objectStore('v').openCursor();
 cur.onsuccess=function(){
  var c=cur.result;
  if(c){out.push(c.value);c.continue()}
  else{items=out.sort(function(a,b){return b.time-a.time});if(cb)cb()}
 };
 cur.onerror=function(){if(cb)cb()};
}
function saveBlob(blob){
 if(!DB||!blob)return;
 if(Date.now()-lastSave<3000)return;
 lastSave=Date.now();
 DB.transaction('v','readwrite').objectStore('v')
  .put({id:'v'+Date.now(),blob:blob,time:Date.now()});
 setTimeout(function(){load(render)},700);
}
function del(id){
 if(DB)DB.transaction('v','readwrite').objectStore('v').delete(id);
 items=items.filter(function(x){return x.id!==id});
 render();
}
function card(it){
 var c=document.createElement('div');
 c.style.cssText='background:#fff;margin:10px 0;padding:12px;color:#000;border-top:8px solid #f0f2f5;border-bottom:8px solid #f0f2f5';
 c.innerHTML='<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">'
  +'<span style="width:44px;height:44px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold">J</span>'
  +'<span style="flex:1;line-height:1.25"><b>Javed Abbasi</b><br><small style="color:#65676b">'+fmt(it.time)+' · 🌐</small></span>'
  +'<span class="dots" style="font-size:24px;color:#65676b;cursor:pointer;padding:4px 8px">•••</span></div>'
  +'<div class="menu" style="display:none;background:#f0f2f5;border-radius:10px;margin-bottom:10px">'
  +'<div class="del" style="padding:12px;font-size:16px;cursor:pointer">🗑️ Delete video</div></div>'
  +'<video src="'+URL.createObjectURL(it.blob)+'" controls playsinline loop style="width:100%;background:#000;border-radius:10px"></video>'
  +'<div style="display:flex;justify-content:space-around;padding-top:12px;font-weight:bold;color:#65676b">'
  +'<span class="lk" style="cursor:pointer">👍 Like</span><span class="cm" style="cursor:pointer">💬 Comment</span><span class="sh" style="cursor:pointer">↗ Share</span></div><div class="cmlist"></div>';
 c.querySelector('.dots').addEventListener('pointerdown',function(e){
  e.stopPropagation();
  var m=c.querySelector('.menu');
  m.style.display=m.style.display==='none'?'block':'none';});
 c.querySelector('.del').addEventListener('pointerdown',function(){del(it.id)});
 c.querySelector('.lk').addEventListener('pointerdown',function(){
  this.textContent=this.textContent.indexOf('Liked')>-1?'👍 Like':'👍 Liked';});
 c.querySelector('.cm').addEventListener('pointerdown',function(){
  var v=prompt('Write a comment');
  if(v)c.querySelector('.cmlist').innerHTML+='<div style="margin-top:10px"><b>Javed Abbasi</b> '+v+'</div>';});
 c.querySelector('.sh').addEventListener('pointerdown',function(){alert('Shared ✓')});
 return c;
}
function fill(box){
 box.innerHTML='';
 items.forEach(function(it){box.appendChild(card(it))});
}
function render(){
 document.querySelectorAll('.myVidsHome,.myVidsPage').forEach(function(x){x.remove()});
 var bar=document.querySelector('.mindbar');
 if(bar&&items.length){
  var home=document.querySelector('.vidShowHome');
  if(!home){
   home=document.createElement('div');home.className='vidShowHome';
   bar.parentNode.insertBefore(home,bar.nextSibling);
  }
  fill(home);
 }
 var tb=document.querySelector('.profileFull2 .tb');
 if(tb&&tb.dataset.showReels3)fill(tb);
 document.querySelectorAll('.vidShowPage').forEach(function(b){fill(b)});
}
document.addEventListener('change',function(e){
 var i=e.target;
 if(i&&i.type==='file'&&i.files&&i.files.length){
  var f=i.files[0];
  var name=(f.name||'').toLowerCase();
  if(f.type.indexOf('video')===0||name.match(/\.(mp4|mov|webm|mkv)$/)
   ||(i.accept&&i.accept.indexOf('video')>-1)){
   openDB(function(){saveBlob(f)});
  }
 }
},true);
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(t==='Share now'||t==='Publish'||t==='Post'){
  document.querySelectorAll('video').forEach(function(v){
   var s=v.currentSrc||v.src;
   if(s&&s.indexOf('blob:')===0){
    fetch(s).then(function(r){return r.blob()})
     .then(function(b){openDB(function(){saveBlob(b)})});
   }
  });
 }
 if(e.target.closest){
  var tab=e.target.closest('.profileFull2 .tab');
  if(tab){
   setTimeout(function(){
    var tb=document.querySelector('.profileFull2 .tb');
    if(!tb)return;
    if(tab.textContent.trim()==='Reels'){tb.dataset.showReels3=1;fill(tb)}
    else delete tb.dataset.showReels3;
   },350);
  }
 }
},true);
setInterval(function(){
 document.querySelectorAll('h1,h2,h3').forEach(function(h){
  var t=(h.textContent||'').trim();
  if((t==='Video'||t==='Videos'||t==='Reels')
   &&!h.closest('.profileFull2')&&h.parentNode
   &&!h.parentNode.querySelector('.vidShowPage')){
   var box=document.createElement('div');box.className='vidShowPage';
   h.parentNode.appendChild(box);fill(box);
  }
 });
 if(items.length&&document.querySelector('.mindbar')
  &&!document.querySelector('.vidShowHome'))render();
},900);
openDB(function(){load(render)});
})();(function(){
if(window.__vidFixPos)return;window.__vidFixPos=1;
setInterval(function(){
 var bar=document.querySelector('.mindbar');
 if(!bar)return;
 var barTop=bar.getBoundingClientRect().top;
 document.querySelectorAll('.myVidsPage,.myVidsHome').forEach(function(box){
  var t=box.textContent||'';
  if(t.indexOf('No videos yet')>-1){
   box.style.display='none';
   return;
  }
  box.style.display='';
  if(box.getBoundingClientRect().top<barTop){
   bar.parentNode.insertBefore(box,bar.nextSibling);
  }
 });
},500);
})();(function(){
if(window.__vidAll)return;window.__vidAll=1;
var DB=null,items=[];
function fmt(ts){
 var d=new Date(+ts);
 return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
  +' · '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
}
function openDB(cb){
 var r=indexedDB.open('javedVideos',1);
 r.onupgradeneeded=function(){r.result.createObjectStore('v',{keyPath:'id'})};
 r.onsuccess=function(){DB=r.result;cb()};
 r.onerror=function(){cb()};
}
function load(cb){
 if(!DB){cb();return}
 var out=[];
 var cur=DB.transaction('v').objectStore('v').openCursor();
 cur.onsuccess=function(){
  var c=cur.result;
  if(c){out.push(c.value);c.continue()}
  else{items=out.sort(function(a,b){return b.time-a.time});cb()}
 };
 cur.onerror=function(){cb()};
}
function save(file){
 if(!DB)return;
 var id='v'+Date.now();
 DB.transaction('v','readwrite').objectStore('v')
  .put({id:id,blob:file,time:Date.now()});
 setTimeout(function(){load(renderAll)},600);
}
function del(id){
 if(DB)DB.transaction('v','readwrite').objectStore('v').delete(id);
 items=items.filter(function(x){return x.id!==id});
 renderAll();
}
function card(it){
 var url=URL.createObjectURL(it.blob);
 var c=document.createElement('div');
 c.style.cssText='background:#fff;margin:10px 0;padding:12px;border-top:8px solid #f0f2f5;border-bottom:8px solid #f0f2f5;color:#000';
 c.innerHTML='<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">'
  +'<span style="width:44px;height:44px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold">J</span>'
  +'<span style="flex:1;line-height:1.25"><b>Javed Abbasi</b><br><small style="color:#65676b">'+fmt(it.time)+' · 🌐</small></span>'
  +'<span class="dots" style="font-size:24px;color:#65676b;cursor:pointer;padding:4px 8px">•••</span></div>'
  +'<div class="menu" style="display:none;background:#f0f2f5;border-radius:10px;padding:6px;margin-bottom:10px">'
  +'<div class="del" style="padding:12px;font-size:16px;cursor:pointer">🗑️ Delete video</div></div>'
  +'<video src="'+url+'" controls playsinline loop style="width:100%;background:#000;border-radius:10px"></video>'
  +'<div style="display:flex;justify-content:space-around;padding-top:12px;font-weight:bold;color:#65676b">'
  +'<span class="lk" style="cursor:pointer">👍 Like</span><span class="cm" style="cursor:pointer">💬 Comment</span><span class="sh" style="cursor:pointer">↗ Share</span></div><div class="cmlist"></div>';
 c.querySelector('.dots').addEventListener('pointerdown',function(e){
  e.stopPropagation();
  var m=c.querySelector('.menu');
  m.style.display=m.style.display==='none'?'block':'none';});
 c.querySelector('.del').addEventListener('pointerdown',function(){del(it.id)});
 c.querySelector('.lk').addEventListener('pointerdown',function(){
  this.textContent=this.textContent.indexOf('Liked')>-1?'👍 Like':'👍 Liked';
  this.style.color=this.textContent.indexOf('Liked')>-1?'#1877f2':'#65676b';});
 c.querySelector('.cm').addEventListener('pointerdown',function(){
  var v=prompt('Write a comment');
  if(v)c.querySelector('.cmlist').innerHTML+='<div style="margin-top:10px"><b>Javed Abbasi</b> '+v+'</div>';});
 c.querySelector('.sh').addEventListener('pointerdown',function(){alert('Shared ✓')});
 return c;
}
function fill(box){
 box.innerHTML='';
 if(!items.length){
  box.innerHTML='<div style="color:#65676b;text-align:center;padding:24px">🎬<br>No videos yet</div>';
  return;
 }
 items.forEach(function(it){box.appendChild(card(it))});
}
function renderAll(){
 var bar=document.querySelector('.mindbar');
 if(bar&&bar.parentNode){
  var home=document.querySelector('.myVidsHome');
  if(!home){
   home=document.createElement('div');home.className='myVidsHome';
   bar.parentNode.insertBefore(home,bar.nextSibling);
  }
  fill(home);
 }
 var prof=document.querySelector('.profileFull2 .tb');
 if(prof&&prof.dataset.showReels)fill(prof);
 document.querySelectorAll('.myVidsPage').forEach(function(b){fill(b)});
}
document.addEventListener('change',function(e){
 var i=e.target;
 if(i&&i.type==='file'&&i.files){
  for(var k=0;k<i.files.length;k++){
   if(i.files[k].type.indexOf('video')===0)save(i.files[k]);
  }
 }
},true);
window.addEventListener('pointerdown',function(e){
 if(!e.target.closest)return;
 var tab=e.target.closest('.profileFull2 .tab');
 if(tab&&tab.textContent.trim()==='Reels'){
  setTimeout(function(){
   var tb=document.querySelector('.profileFull2 .tb');
   if(tb){tb.dataset.showReels=1;fill(tb)}
  },350);
 }
 if(tab&&tab.textContent.trim()!=='Reels'){
  var tb2=document.querySelector('.profileFull2 .tb');
  if(tb2)delete tb2.dataset.showReels;
 }
},true);
setInterval(function(){
 var heads=document.querySelectorAll('h1,h2,h3,div,span');
 heads.forEach(function(h){
  if(h.children.length)return;
  var t=(h.textContent||'').trim();
  if((t==='Video'||t==='Videos'||t==='Reels')
   &&!h.closest('.profileFull2')&&!h.closest('.dashPage')){
   var parent=h.parentNode;
   if(parent&&!parent.querySelector('.myVidsPage')){
    var box=document.createElement('div');box.className='myVidsPage';
    parent.appendChild(box);fill(box);
   }
  }
 });
 if(document.querySelector('.mindbar')&&!document.querySelector('.myVidsHome'))renderAll();
},900);
openDB(function(){load(renderAll)});
})();(function(){
if(window.__topBlock)return;window.__topBlock=1;
function openNew(){
 var bar=document.querySelector('.mindbar');
 if(bar&&bar.children[0]){
  bar.children[0].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
 }
}
setInterval(function(){
 document.querySelectorAll('div').forEach(function(d){
  if(d.children.length<3)return;
  var t=d.textContent||'';
  if(t.indexOf('All posts yahan ayengi')>-1
   &&t.indexOf('Javed Abbasi')>-1
   &&!d.closest('.profileFull2')){
   d.style.display='none';
  }
 });
},400);
window.addEventListener('pointerdown',function(e){
 if(e.target.closest&&(
  e.target.closest('.profileFull2')||
  e.target.closest('.dashPage')||
  e.target.closest('.toolPage')||
  e.target.closest('.mindbar')))return;
 if(e.clientX>window.innerWidth*0.82&&e.clientY>70&&e.clientY<215){
  e.stopPropagation();e.stopImmediatePropagation();
  e.preventDefault();
  openNew();
 }
},true);
window.addEventListener('click',function(e){
 if(e.target.closest&&(
  e.target.closest('.profileFull2')||
  e.target.closest('.dashPage')||
  e.target.closest('.toolPage')||
  e.target.closest('.mindbar')))return;
 if(e.clientX>window.innerWidth*0.82&&e.clientY>70&&e.clientY<215){
  e.stopPropagation();e.stopImmediatePropagation();
  e.preventDefault();
 }
},true);
})();(function(){
if(window.__topPic)return;window.__topPic=1;
setInterval(function(){
 document.querySelectorAll('img').forEach(function(im){
  var r=im.getBoundingClientRect();
  if(r.top>60&&r.top<220&&r.left>window.innerWidth*0.75
   &&im.naturalWidth===0&&!im.dataset.fixedPic){
   im.dataset.fixedPic=1;
   im.style.display='none';
   var s=document.createElement('span');
   s.className='topRoundJ';
   s.textContent='J';
   s.style.cssText='width:34px;height:34px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;cursor:pointer;vertical-align:middle';
   im.parentNode.insertBefore(s,im);
  }
 });
},500);
window.addEventListener('pointerdown',function(e){
 if(e.target.classList&&e.target.classList.contains('topRoundJ')){
  e.stopPropagation();e.stopImmediatePropagation();
  var bar=document.querySelector('.mindbar');
  if(bar&&bar.children[0]){
   bar.children[0].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
  }
 }
},true);
})();(function(){
if(window.__dashTools)return;window.__dashTools=1;
function page(title,body){
 if(document.querySelector('.toolPage'))return;
 var p=document.createElement('div');p.className='toolPage';
 p.style.cssText='position:fixed;inset:0;background:#f0f2f5;z-index:100001;overflow-y:auto;color:#000;padding:16px';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:21px;font-weight:bold">'
  +'<span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span>'
  +'<span style="flex:1;text-align:center">'+title+'</span><span style="width:28px"></span></div>'
  +'<div style="margin-top:18px">'+body+'</div>';
 document.body.appendChild(p);
 p.querySelector('.b2').addEventListener('pointerdown',function(e){
  e.stopPropagation();p.remove()});
}
function card(inner){
 return '<div style="background:#fff;border-radius:14px;padding:18px;margin-bottom:12px">'+inner+'</div>';
}
function row(icon,name,sub,right){
 return '<div style="display:flex;align-items:center;gap:14px;padding:13px 0;border-bottom:1px solid #eee">'
  +'<span style="font-size:30px">'+icon+'</span>'
  +'<span style="flex:1"><b>'+name+'</b><br><small style="color:#65676b">'+sub+'</small></span>'
  +'<b>'+right+'</b></div>';
}
function openTool(name){
 if(name==='Insights'){
  var bars=[30,45,38,60,52,78,95];
  page('Insights',
   card('<b>Views</b><div style="font-size:30px;font-weight:bold">1,240</div>'
    +'<small style="color:#42b883">▲ 24% vs previous 28 days</small>'
    +'<div style="display:flex;align-items:flex-end;gap:8px;height:130px;margin-top:16px">'
    +bars.map(function(h){
      return '<div style="flex:1;background:#1877f2;border-radius:6px 6px 0 0;height:'+h+'%"></div>'}).join('')
    +'</div><div style="display:flex;gap:8px;color:#65676b;font-size:12px;margin-top:6px">'
    +['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(function(d){
      return '<span style="flex:1;text-align:center">'+d+'</span>'}).join('')+'</div>')
   +card('<b>Audience</b>'
    +row('👨','Men','Age 18-34','68%')
    +row('👩','Women','Age 18-34','32%')
    +row('🇵🇰','Pakistan','Top country','54%')
    +row('🇺🇸','United States','Second country','21%')));
 }else if(name==='Content'){
  var vids=[];
  document.querySelectorAll('video').forEach(function(v){
   var s=v.currentSrc||v.src;
   if(s&&vids.indexOf(s)<0)vids.push(s);});
  page('Content',
   card('<b>Your content</b><br><small style="color:#65676b">'
    +(vids.length?vids.length+' video(s) published':'No videos yet')+'</small>')
   +(vids.length?vids.map(function(s,i){
      return card('<b>Reel '+(i+1)+'</b>'
       +'<video src="'+s+'" controls playsinline loop style="width:100%;background:#000;border-radius:10px;margin:10px 0"></video>'
       +'<small style="color:#65676b">👀 1,240 views · ❤️ 318 likes · 💬 46 comments</small>')}).join('')
     :card('🎬<br><b>No content yet</b><br><small style="color:#65676b">Publish a reel and it will appear here</small>')));
 }else if(name==='Monetisation'){
  page('Monetisation',
   card('<small style="color:#65676b">Estimated earnings</small>'
    +'<div style="font-size:34px;font-weight:bold">$0.00</div>'
    +'<small style="color:#65676b">Last 28 days</small>')
   +card('<b>Eligibility</b>'
    +row('👥','Followers','10,000 needed','152')
    +row('⏱️','Watch time','600,000 minutes needed','38 hours')
    +row('🎬','Active videos','5 needed','✓')
    +row('🛡️','Policy','No violations','✓'))
   +card('💰 <b>Set up payouts</b><br><small style="color:#65676b">Add your payout account when you become eligible</small>'));
 }else if(name==='Stars'){
  page('Stars',
   card('<div style="text-align:center"><div style="font-size:52px">⭐</div>'
    +'<div style="font-size:30px;font-weight:bold">0 Stars</div>'
    +'<small style="color:#65676b">Fans can send you Stars on your reels</small></div>')
   +card('<b>How it works</b>'
    +row('⭐','1 Star','Fan sends you a Star','$0.01')
    +row('🎬','On reels','Stars appear on your videos','✓')
    +row('💰','Payout','Paid with your earnings','✓')));
 }else if(name==='Page quality'){
  page('Page quality',
   card('<div style="text-align:center"><div style="font-size:56px">✅</div>'
    +'<b style="font-size:20px">Your page has no issues</b><br>'
    +'<small style="color:#65676b">You are following Community Standards</small></div>')
   +card(row('🛡️','Community Standards','No violations','✓')
    +row('©️','Copyright','No claims','✓')
    +row('💰','Monetisation policy','Following the rules','✓')));
 }
}
window.addEventListener('pointerdown',function(e){
 if(!e.target.closest||!e.target.closest('.dashPage'))return;
 if(e.target.closest('.toolPage'))return;
 var t=(e.target.textContent||'');
 var names=['Insights','Content','Monetisation','Stars','Page quality'];
 for(var i=0;i<names.length;i++){
  if(t.indexOf(names[i])>-1&&t.length<60){
   e.stopPropagation();e.stopImmediatePropagation();openTool(names[i]);return;
  }
 }
},true);
})();(function(){
if(window.__dashPage)return;window.__dashPage=1;
setInterval(function(){
 document.querySelectorAll('.profileFull2 *').forEach(function(el){
  if(el.children.length)return;
  var t=el.textContent;
  if(t.indexOf('Kaam')>-1)el.textContent=t.replace('Kaam','Work');
  if(t==='All posts, reels aur photos yahan ayengi')
   el.textContent='All posts, reels and photos will appear here';
  if(t.indexOf('yahan ayega')>-1)
   el.textContent=t.replace('yahan ayega','will appear here');
 });
},400);
function dashboard(){
 if(document.querySelector('.dashPage'))return;
 var p=document.createElement('div');p.className='dashPage';
 p.style.cssText='position:fixed;inset:0;background:#f0f2f5;z-index:100000;overflow-y:auto;color:#000;padding:16px';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:21px;font-weight:bold">'
  +'<span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span>'
  +'<span style="flex:1;text-align:center">Professional dashboard</span><span style="width:28px"></span></div>'
  +'<div style="display:flex;align-items:center;gap:12px;background:#fff;border-radius:14px;padding:16px;margin:18px 0">'
  +'<span style="width:56px;height:56px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:27px;font-weight:bold">J</span>'
  +'<span><b style="font-size:18px">Javed Abbasi</b><br><small style="color:#65676b">Last 28 days</small></span></div>'
  +'<h3>Performance</h3>'
  +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
  +[['👀 Views','1,240'],['❤️ Likes','318'],['💬 Comments','46'],['↗ Shares','29'],
    ['👥 Followers','152'],['⏱️ Watch time','38 hours']].map(function(x){
     return '<div style="background:#fff;border-radius:14px;padding:18px;text-align:center"><div style="color:#65676b">'+x[0]+'</div><div style="font-size:26px;font-weight:bold">'+x[1]+'</div></div>'}).join('')
  +'</div><h3 style="margin-top:24px">Tools</h3>'
  +['📈 Insights','🎬 Content','💰 Monetisation','⭐ Stars','🛡️ Page quality'].map(function(x){
    return '<div style="background:#fff;border-radius:14px;padding:17px;margin-bottom:10px;font-size:17px;cursor:pointer">'+x+'<span style="float:right;color:#65676b">›</span></div>'}).join('');
 document.body.appendChild(p);
 p.querySelector('.b2').addEventListener('pointerdown',function(e){
  e.stopPropagation();p.remove()});
}
window.addEventListener('pointerdown',function(e){
 if(!e.target.closest)return;
 var prof=e.target.closest('.profileFull2');
 if(!prof)return;
 var btn=e.target.closest('.dash');
 var tab=e.target.closest('.tab');
 if(btn||(tab&&tab.textContent.trim()==='Dashboard')){
  e.stopPropagation();e.stopImmediatePropagation();dashboard();
 }
},true);
})();(function(){
if(window.__profileFull2)return;window.__profileFull2=1;
function get(k,d){return localStorage.getItem('jv_'+k)||d}
function set(k,v){localStorage.setItem('jv_'+k,v)}
function pick(cb){
 var i=document.createElement('input');
 i.type='file';i.accept='image/*';
 i.onchange=function(){
  var f=i.files[0];if(!f)return;
  var r=new FileReader();
  r.onload=function(){cb(r.result)};
  r.readAsDataURL(f);
 };
 i.click();
}
function profile(){
 document.querySelectorAll('.mindprofile,.mindprofile2,.profileVIP,.profileFull,.profileFull2')
  .forEach(function(x){x.remove()});
 var p=document.createElement('div');p.className='profileFull2';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;color:#000';
 var cover=get('cover',''),pic=get('pic','');
 p.innerHTML=
  '<div style="height:190px;position:relative;background:'
  +(cover?'url('+cover+') center/cover':'linear-gradient(135deg,#1877f2,#42b883)')+'">'
  +'<span class="b2" style="position:absolute;top:12px;left:14px;background:rgba(0,0,0,.45);color:#fff;width:38px;height:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:22px;cursor:pointer">←</span>'
  +'<span class="covcam" style="position:absolute;bottom:12px;right:14px;background:#e4e6eb;width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:20px;cursor:pointer">📷</span></div>'
  +'<div style="padding:0 16px 40px">'
  +'<div style="position:relative;width:132px;margin-top:-66px">'
  +(pic?'<img src="'+pic+'" style="width:132px;height:132px;border-radius:50%;object-fit:cover;border:5px solid #fff">'
       :'<span style="width:132px;height:132px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:62px;font-weight:bold;border:5px solid #fff">J</span>')
  +'<span class="piccam" style="position:absolute;bottom:4px;right:4px;background:#e4e6eb;width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:20px;cursor:pointer;border:3px solid #fff">📷</span></div>'
  +'<h2 style="margin:8px 0 2px;font-size:28px">Javed Abbasi</h2>'
  +'<div style="font-size:16px;margin:4px 0">'+get('bio','Alhamdulillah ❤️')+'</div>'
  +'<div style="display:flex;gap:10px;margin:16px 0">'
  +'<button class="dash" style="flex:1;background:#1877f2;color:#fff;border:0;border-radius:8px;padding:13px;font-weight:bold;font-size:16px">Dashboard</button>'
  +'<button class="editd" style="flex:1;background:#e4e6eb;border:0;border-radius:8px;padding:13px;font-weight:bold;font-size:16px">✏️ Edit details</button></div>'
  +'<div style="font-size:16px;line-height:1.5">'
  +[['💼','Kaam','work','Video Creator'],['🎓','Education','edu',''],['🏠','Address','addr','Quetta, Balochistan'],
    ['📍','From','from','Quetta'],['📱','Number','num',''],['📧','Email','email',''],
    ['❤️','Relationship','rel','Single'],['🎂','Birthday','dob',''],['🌐','Website','web','']]
   .map(function(x){
     var v=get(x[2],x[3]);
     return v?'<div style="padding:7px 0">'+x[0]+' <b>'+x[1]+':</b> '+v+'</div>':''}).join('')
  +'</div>'
  +'<div style="display:flex;gap:8px;overflow-x:auto;padding:14px 0 12px;border-bottom:1px solid #eee">'
  +['All','Reels','Photos','Friends','Dashboard'].map(function(x){
    return '<span class="tab" style="background:#e4e6eb;border-radius:20px;padding:9px 18px;font-weight:bold;cursor:pointer;white-space:nowrap">'+x+'</span>'}).join('')
  +'</div><div class="tb" style="padding:16px 0"></div></div>';
 document.body.appendChild(p);
 var tb=p.querySelector('.tb');
 tb.innerHTML='<div style="color:#65676b">All posts, reels aur photos yahan ayengi</div>';
 p.querySelector('.b2').addEventListener('pointerdown',function(e){e.stopPropagation();p.remove()});
 p.querySelector('.covcam').addEventListener('pointerdown',function(){
  pick(function(src){set('cover',src);profile()})});
 p.querySelector('.piccam').addEventListener('pointerdown',function(){
  pick(function(src){set('pic',src);profile()})});
 p.querySelector('.dash').addEventListener('pointerdown',function(){
  tb.innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
   +[['👀 Views','1,240'],['❤️ Likes','318'],['💬 Comments','46'],['↗ Shares','29']].map(function(x){
     return '<div style="background:#f0f2f5;border-radius:12px;padding:18px;text-align:center"><div style="color:#65676b">'+x[0]+'</div><div style="font-size:26px;font-weight:bold">'+x[1]+'</div></div>'}).join('')
   +'</div>'});
 p.querySelector('.editd').addEventListener('pointerdown',function(){
  var fields=[['bio','Bio'],['work','Kaam'],['edu','Education'],['addr','Address'],
   ['from','From'],['num','Number'],['email','Email'],['rel','Relationship'],
   ['dob','Birthday'],['web','Website']];
  tb.innerHTML='<h3>Edit details</h3>'
   +fields.map(function(x){
     return '<label style="font-weight:bold">'+x[1]+'</label>'
      +'<input class="f_'+x[0]+'" value="'+get(x[0],'')+'" placeholder="'+x[1]+'" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin:6px 0 14px">'}).join('')
   +'<button class="save" style="width:100%;padding:15px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:17px;font-weight:bold">Save</button>';
  tb.querySelector('.save').addEventListener('pointerdown',function(){
   fields.forEach(function(x){set(x[0],tb.querySelector('.f_'+x[0]).value.trim())});
   profile();
  });
 });
 p.querySelectorAll('.tab').forEach(function(t){
  t.addEventListener('pointerdown',function(){
   p.querySelectorAll('.tab').forEach(function(x){x.style.background='#e4e6eb';x.style.color='#000'});
   t.style.background='#1877f2';t.style.color='#fff';
   tb.innerHTML='<div style="color:#65676b;text-align:center;padding:24px">'+t.textContent+' yahan ayega</div>';
  })});
}
window.addEventListener('pointerdown',function(e){
 if(!e.target.closest)return;
 var bar=e.target.closest('.mindbar');
 if(bar&&!e.target.closest('.mindbox')&&!e.target.closest('.mindphoto')){
  e.stopPropagation();e.stopImmediatePropagation();profile();
 }
},true);
})();(function(){
if(window.__profileFull)return;window.__profileFull=1;
function get(k,d){return localStorage.getItem('jv_'+k)||d}
function set(k,v){localStorage.setItem('jv_'+k,v)}
function pick(cb){
 var i=document.createElement('input');
 i.type='file';i.accept='image/*';
 i.onchange=function(){
  var f=i.files[0];if(!f)return;
  var r=new FileReader();
  r.onload=function(){cb(r.result)};
  r.readAsDataURL(f);
 };
 i.click();
}
function profile(){
 document.querySelectorAll('.mindprofile,.mindprofile2,.profileVIP,.profileFull')
  .forEach(function(x){x.remove()});
 var p=document.createElement('div');p.className='profileFull';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;color:#000';
 var cover=get('cover',''),pic=get('pic','');
 p.innerHTML=
  '<div class="cov" style="height:190px;position:relative;background:'
  +(cover?'url('+cover+') center/cover':'linear-gradient(135deg,#1877f2,#42b883)')+'">'
  +'<span class="b2" style="position:absolute;top:12px;left:14px;background:rgba(0,0,0,.45);color:#fff;width:38px;height:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:22px;cursor:pointer">←</span>'
  +'<span class="covcam" style="position:absolute;bottom:12px;right:14px;background:#e4e6eb;width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:20px;cursor:pointer">📷</span></div>'
  +'<div style="padding:0 16px 40px">'
  +'<div style="position:relative;width:132px;margin-top:-66px">'
  +(pic?'<img class="ppic" src="'+pic+'" style="width:132px;height:132px;border-radius:50%;object-fit:cover;border:5px solid #fff">'
       :'<span class="ppic" style="width:132px;height:132px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:62px;font-weight:bold;border:5px solid #fff">J</span>')
  +'<span class="piccam" style="position:absolute;bottom:4px;right:4px;background:#e4e6eb;width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:20px;cursor:pointer;border:3px solid #fff">📷</span></div>'
  +'<h2 style="margin:8px 0 2px;font-size:28px">Javed Abbasi</h2>'
  +'<div class="bio" style="font-size:16px;margin:4px 0">'+get('bio','Alhamdulillah ❤️')+'</div>'
  +'<div style="display:flex;gap:10px;margin:16px 0">'
  +'<button class="dash" style="flex:1;background:#1877f2;color:#fff;border:0;border-radius:8px;padding:13px;font-weight:bold;font-size:16px">Dashboard</button>'
  +'<button class="editd" style="flex:1;background:#e4e6eb;border:0;border-radius:8px;padding:13px;font-weight:bold;font-size:16px">✏️ Edit details</button></div>'
  +'<div class="details" style="font-size:16px;line-height:1.5">'
  +[['💼','Kaam','work','Video Creator'],['🎓','Education','edu',''],['🏠','Address','addr','Quetta, Balochistan'],
    ['📍','From','from','Quetta'],['📱','Number','num',''],['📧','Email','email',''],
    ['❤️','Relationship','rel','Single'],['🎂','Birthday','dob',''],['🌐','Website','web','']]
   .map(function(x){
     var v=get(x[2],x[3]);
     return v?'<div style="padding:7px 0">'+x[0]+' <b>'+x[1]+':</b> '+v+'</div>':''}).join('')
  +'</div>'
  +'<div style="display:flex;gap:8px;overflow-x:auto;padding:14px 0 12px;border-bottom:1px solid #eee">'
  +['All','Reels','Photos','Friends','Dashboard'].map(function(x){
    return '<span class="tab" style="background:#e4e6eb;border-radius:20px;padding:9px 18px;font-weight:bold;cursor:pointer;white-space:nowrap">'+x+'</span>'}).join('')
  +'</div><div class="tb" style="padding:16px 0"></div></div>';
 document.body.appendChild(p);
 var tb=p.querySelector('.tb');
 tb.innerHTML='<div style="color:#65676b">All posts, reels aur photos yahan ayengi</div>';
 p.querySelector('.b2').addEventListener('pointerdown',function(e){e.stopPropagation();p.remove()});
 p.querySelector('.covcam').addEventListener('pointerdown',function(){
  pick(function(src){set('cover',src);profile()})});
 p.querySelector('.piccam').addEventListener('pointerdown',function(){
  pick(function(src){set('pic',src);profile()})});
 p.querySelector('.dash').addEventListener('pointerdown',function(){
  tb.innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
   +[['👀 Views','1,240'],['❤️ Likes','318'],['💬 Comments','46'],['↗ Shares','29']].map(function(x){
     return '<div style="background:#f0f2f5;border-radius:12px;padding:18px;text-align:center"><div style="color:#65676b">'+x[0]+'</div><div style="font-size:26px;font-weight:bold">'+x[1]+'</div></div>'}).join('')
   +'</div>'});
 p.querySelector('.editd').addEventListener('pointerdown',function(){
  var fields=[['bio','Bio'],['work','Kaam'],['edu','Education'],['addr','Address'],
   ['from','From'],['num','Number'],['email','Email'],['rel','Relationship'],
   ['dob','Birthday'],['web','Website']];
  tb.innerHTML='<h3>Edit details</h3>'
   +fields.map(function(x){
     return '<label style="font-weight:bold">'+x[1]+'</label>'
      +'<input class="f_'+x[0]+'" value="'+get(x[0],'')+'" placeholder="'+x[1]+'" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin:6px 0 14px">'}).join('')
   +'<button class="save" style="width:100%;padding:15px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:17px;font-weight:bold">Save</button>';
  tb.querySelector('.save').addEventListener('pointerdown',function(){
   fields.forEach(function(x){set(x[0],tb.querySelector('.f_'+x[0]).value.trim())});
   profile();
  });
 });
 p.querySelectorAll('.tab').forEach(function(t){
  t.addEventListener('pointerdown',function(){
   p.querySelectorAll('.tab').forEach(function(x){x.style.background='#e4e6eb';x.style.color='#000'});
   t.style.background='#1877f2';t.style.color='#fff';
   tb.innerHTML='<div style="color:#65676b;text-align:center;padding:24px">'+t.textContent+' yahan ayega</div>';
  })});
}
window.addEventListener('pointerdown',function(e){
 if(e.target.closest&&e.target.closest('.mindbar')
  &&(e.target.textContent||'').trim()==='J'){
  e.stopPropagation();e.stopImmediatePropagation();profile();
 }
},true);
})();(function(){
if(window.__profileVIP)return;window.__profileVIP=1;
function fmt(ts){
 var d=new Date(+ts);
 return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
  +' · '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
}
function editor(){
 if(document.querySelector('.mindeditor3'))return;
 var p=document.createElement('div');p.className='mindeditor3';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold"><span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span><span style="flex:1;text-align:center">Create post</span><span style="width:28px"></span></div>'
  +'<div style="display:flex;align-items:center;gap:10px;margin:16px 0">'
  +'<span style="width:46px;height:46px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:23px;font-weight:bold">J</span>'
  +'<span><b>Javed Abbasi</b><br><small style="background:#e4e6eb;border-radius:6px;padding:2px 8px">🌐 Public</small></span></div>'
  +'<textarea class="cap" placeholder="Kuch likho..." style="width:100%;height:120px;border:0;font-size:20px;outline:0;resize:none"></textarea>'
  +'<div style="display:flex;gap:10px;margin:14px 0"><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">📍 Location</span><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">👥 Tag/collaborate</span></div>'
  +'<input placeholder="Location, e.g. Quetta" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:10px">'
  +'<input placeholder="Tags" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px">'
  +'<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">🌐 Who can see this?<br><small>Public</small><span style="float:right">›</span></div>'
  +'<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">➕ Share to story<span style="float:right">›</span></div>'
  +'<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">🎵 Add audio<span style="float:right">›</span></div>'
  +'<button class="pub" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:18px;font-weight:bold;margin:18px 0 30px">Post</button>';
 document.body.appendChild(p);
 p.querySelector('.b2').addEventListener('pointerdown',function(e){e.stopPropagation();p.remove()});
 p.querySelector('.pub').addEventListener('pointerdown',function(){
  var cap=p.querySelector('.cap').value.trim();
  if(!cap){alert('Pehle kuch likho');return}
  p.remove();
  var bar=document.querySelector('.mindbar');
  var card=document.createElement('div');
  card.style.cssText='background:#fff;margin:10px 0;padding:12px;border-top:8px solid #f0f2f5;border-bottom:8px solid #f0f2f5';
  card.innerHTML='<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">'
   +'<span style="width:44px;height:44px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold">J</span>'
   +'<span style="flex:1;line-height:1.25"><b>Javed Abbasi</b><br><small style="color:#65676b">'+fmt(Date.now())+' · 🌐</small></span>'
   +'<span style="font-size:22px;color:#65676b">•••</span></div>'
   +'<div style="font-size:17px">'+cap+'</div>'
   +'<div style="display:flex;justify-content:space-around;padding-top:12px;font-weight:bold;color:#65676b">'
   +'<span class="lk" style="cursor:pointer">👍 Like</span><span class="cm" style="cursor:pointer">💬 Comment</span><span class="sh" style="cursor:pointer">↗ Share</span></div><div class="cmlist"></div>';
  card.querySelector('.lk').addEventListener('pointerdown',function(){
   this.textContent=this.textContent.indexOf('Liked')>-1?'👍 Like':'👍 Liked';
   this.style.color=this.textContent.indexOf('Liked')>-1?'#1877f2':'#65676b';});
  card.querySelector('.cm').addEventListener('pointerdown',function(){
   var v=prompt('Comment likho');
   if(v)card.querySelector('.cmlist').innerHTML+='<div style="margin-top:10px"><b>Javed Abbasi</b> '+v+'</div>';});
  card.querySelector('.sh').addEventListener('pointerdown',function(){alert('Share ho gaya ✓')});
  if(bar&&bar.parentNode)bar.parentNode.insertBefore(card,bar.nextSibling);
  window.scrollTo({top:0,behavior:'smooth'});
 });
}
function profile(){
 if(document.querySelector('.profileVIP'))return;
 var vids=[],pics=[];
 document.querySelectorAll('video').forEach(function(v){
  var s=v.currentSrc||v.src;
  if(s&&vids.indexOf(s)<0)vids.push(s);});
 document.querySelectorAll('img').forEach(function(im){
  if(im.src&&im.naturalWidth>200&&pics.indexOf(im.src)<0)pics.push(im.src);});
 var p=document.createElement('div');p.className='profileVIP';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99998;overflow-y:auto;color:#000';
 p.innerHTML='<div style="height:170px;background:linear-gradient(135deg,#1877f2,#42b883);position:relative">'
  +'<span class="b2" style="position:absolute;top:12px;left:14px;background:rgba(0,0,0,.45);color:#fff;width:38px;height:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:22px;cursor:pointer">←</span></div>'
  +'<div style="padding:0 16px">'
  +'<span style="width:120px;height:120px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:58px;font-weight:bold;border:5px solid #fff;margin-top:-60px;position:relative">J</span>'
  +'<h2 style="margin:8px 0 2px;font-size:27px">Javed Abbasi</h2>'
  +'<div style="color:#65676b">Quetta · Balochistan</div>'
  +'<div style="display:flex;gap:10px;margin:16px 0">'
  +'<button class="dash" style="flex:1;background:#1877f2;color:#fff;border:0;border-radius:8px;padding:13px;font-weight:bold;font-size:16px">Dashboard</button>'
  +'<button class="cre" style="flex:1;background:#e4e6eb;border:0;border-radius:8px;padding:13px;font-weight:bold;font-size:16px">+ Create</button></div>'
  +'<div style="display:flex;gap:8px;overflow-x:auto;padding:6px 0 12px;border-bottom:1px solid #eee">'
  +['All','Reels','Photos','Friends','Dashboard'].map(function(x){
    return '<span class="tab" style="background:#e4e6eb;border-radius:20px;padding:9px 18px;font-weight:bold;cursor:pointer;white-space:nowrap">'+x+'</span>'}).join('')
  +'</div><div class="tb" style="padding:16px 0 40px"></div></div>';
 document.body.appendChild(p);
 var tb=p.querySelector('.tb');
 function show(name){
  if(name==='Reels'){
   tb.innerHTML=vids.length?vids.map(function(s){
    return '<div style="margin-bottom:14px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">'
     +'<span style="width:40px;height:40px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:bold">J</span>'
     +'<span><b>Javed Abbasi</b><br><small style="color:#65676b">'+fmt(localStorage.getItem('fbpubtime')||Date.now())+' · 🌐</small></span></div>'
     +'<video src="'+s+'" controls playsinline loop style="width:100%;background:#000;border-radius:10px"></video></div>'}).join('')
    :'<div style="color:#65676b;text-align:center;padding:30px">🎬<br>Abhi koi reel nahi</div>';
  }else if(name==='Photos'){
   tb.innerHTML=pics.length?'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px">'
    +pics.map(function(s){return '<img src="'+s+'" style="width:100%;height:110px;object-fit:cover;border-radius:6px">'}).join('')+'</div>'
    :'<div style="color:#65676b;text-align:center;padding:30px">📷<br>Abhi koi photo nahi</div>';
  }else if(name==='Friends'){
   tb.innerHTML=['Irfan','Ahmed','Ali','Usman'].map(function(n){
    return '<div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #eee"><span style="font-size:36px">👨</span><b style="flex:1">'+n+'</b><button style="background:#e4e6eb;border:0;border-radius:8px;padding:9px 14px;font-weight:bold">Friends ✓</button></div>'}).join('');
  }else if(name==='Dashboard'){
   tb.innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
    +[['👀 Views','1,240'],['❤️ Likes','318'],['💬 Comments','46'],['↗ Shares','29']].map(function(x){
      return '<div style="background:#f0f2f5;border-radius:12px;padding:18px;text-align:center"><div style="font-size:15px;color:#65676b">'+x[0]+'</div><div style="font-size:26px;font-weight:bold">'+x[1]+'</div></div>'}).join('')
    +'</div>';
  }else{
   tb.innerHTML='<div style="color:#65676b">All posts, reels aur photos yahan ayengi</div>'
    +(vids.length?'<video src="'+vids[0]+'" controls playsinline loop style="width:100%;background:#000;border-radius:10px;margin-top:14px"></video>':'');
  }
 }
 show('All');
 p.querySelector('.b2').addEventListener('pointerdown',function(e){e.stopPropagation();p.remove()});
 p.querySelector('.cre').addEventListener('pointerdown',function(){p.remove();editor()});
 p.querySelector('.dash').addEventListener('pointerdown',function(){show('Dashboard')});
 p.querySelectorAll('.tab').forEach(function(t){
  t.addEventListener('pointerdown',function(){
   p.querySelectorAll('.tab').forEach(function(x){x.style.background='#e4e6eb';x.style.color='#000'});
   t.style.background='#1877f2';t.style.color='#fff';
   show(t.textContent);
  })});
}
window.addEventListener('pointerdown',function(e){
 if(e.target.closest&&e.target.closest('.mindbox')){
  e.stopPropagation();e.stopImmediatePropagation();editor();
 }
 if(e.target.closest&&e.target.closest('.mindbar')
  &&(e.target.textContent||'').trim()==='J'){
  e.stopPropagation();e.stopImmediatePropagation();profile();
 }
},true);
})();setInterval(function(){
 var box=document.querySelector('.mindbox');
 if(box&&box.textContent.indexOf('VIP')<0){
  box.childNodes[0].textContent="What's on your mind? VIP";
 }
},500);
window.addEventListener('pointerdown',function(e){
 if(e.target.closest&&e.target.closest('.mindbox')){
  alert('Box dab gaya, code chal raha hai');
 }
 if(e.target.closest&&e.target.closest('.mindbar')
  &&(e.target.textContent||'').trim()==='J'){
  alert('Gol J dab gaya, code chal raha hai');
 }
},true);(function(){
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
(function(){
if(window.__sabBtn)return;window.__sabBtn=1;
function toast(m){
 var t=document.createElement('div');t.textContent=m;
 t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#111;color:#fff;padding:12px 20px;border-radius:24px;z-index:100002';
 document.body.appendChild(t);setTimeout(function(){t.remove()},2200);
}
function sheet(title,items,cb){
 var s=document.createElement('div');
 s.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100001;display:flex;align-items:flex-end';
 s.innerHTML='<div style="background:#fff;width:100%;border-radius:18px 18px 0 0;padding:18px;color:#000;max-height:80%;overflow-y:auto"><div style="font-size:19px;font-weight:bold;margin-bottom:10px">'+title+'</div>'
  +items.map(function(x){return '<div class="it" style="padding:15px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">'+x+'</div>'}).join('')
  +'<div class="cl" style="padding:15px;text-align:center;color:#1877f2;font-weight:bold;cursor:pointer">Back</div></div>';
 document.body.appendChild(s);
 s.querySelector('.cl').onclick=function(){s.remove()};
 s.querySelectorAll('.it').forEach(function(el){
  el.onclick=function(){var v=el.textContent.trim();s.remove();cb(v)}});
}
function page(title,html){
 var old=document.querySelector('.fbpage2');if(old)old.remove();
 var p=document.createElement('div');p.className='fbpage2';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99998;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold;margin-bottom:14px"><span class="bk" style="font-size:28px;cursor:pointer;margin-right:16px">←</span>'+title+'</div>'+html;
 document.body.appendChild(p);
 p.querySelector('.bk').onclick=function(){p.remove()};
 return p;
}
function row(icon,name,sub,btn){
 return '<div style="display:flex;align-items:center;gap:12px;padding:13px 2px;border-bottom:1px solid #eee"><span style="font-size:32px">'+icon+'</span><span style="flex:1"><b>'+name+'</b>'+(sub?'<br><small style="color:#65676b">'+sub+'</small>':'')+'</span>'+(btn?'<button class="act" style="background:#1877f2;color:#fff;border:0;border-radius:8px;padding:9px 14px;font-weight:bold">'+btn+'</button>':'')+'</div>';
}
function music(video){
 sheet('Add audio',['🎵 Phone se music select karo','🔇 Music band karo'],function(v){
  if(v.indexOf('band')>-1){if(window.__mus)window.__mus.pause();toast('Music band');return}
  var inp=document.createElement('input');inp.type='file';inp.accept='audio/*';
  inp.onchange=function(){
   if(!inp.files[0])return;
   if(window.__mus)window.__mus.pause();
   window.__mus=new Audio(URL.createObjectURL(inp.files[0]));
   window.__mus.loop=true;window.__mus.play();
   if(video)video.muted=true;
   toast('🎵 '+inp.files[0].name);
  };
  inp.click();
 });
}
function friends(){
 var p=page('Friends',row('👨','Irfan','Advocate','Add friend')+row('👨','Ahmed','','Add friend')+row('👨','Ali','','Add friend'));
 p.querySelectorAll('.act').forEach(function(b){b.onclick=function(){
  b.textContent=b.textContent==='Add friend'?'Request sent ✓':'Add friend'}});
}
function notifs(){
 page('Notifications',row('❤️','Kisi ne apki reel like ki','2 min pehle')+row('💬','Naya comment aya hai','10 min pehle')+row('👥','Nayi friend request','1 ghanta pehle'));
}
function messenger(){
 var p=page('Messenger',row('👨','Irfan','Assalam o alaikum','Chat')+row('👨','Ahmed','Kya haal hai?','Chat'));
 p.querySelectorAll('.act').forEach(function(b){b.onclick=function(){
  var name=b.parentNode.querySelector('b').textContent;
  var c=page(name,'<div class="msgs" style="min-height:55vh"></div><div style="display:flex;gap:8px"><input class="mi" placeholder="Message likho..." style="flex:1;padding:13px;border:1px solid #ddd;border-radius:24px;outline:0"><button class="send" style="background:#1877f2;color:#fff;border:0;border-radius:24px;padding:0 20px;font-weight:bold">Send</button></div>');
  c.querySelector('.send').onclick=function(){
   var v=c.querySelector('.mi').value.trim();if(!v)return;
   c.querySelector('.msgs').innerHTML+='<div style="text-align:right;margin:8px 0"><span style="background:#1877f2;color:#fff;padding:10px 15px;border-radius:18px;display:inline-block">'+v+'</span></div>';
   c.querySelector('.mi').value='';
  };
 }});
}
function search(){
 var p=page('Search','<input class="si" placeholder="Search javed" style="width:100%;padding:14px;border:0;border-radius:24px;background:#f0f2f5;font-size:16px;outline:0"><div class="res">'+row('👤','Javed Abbasi','Profile')+row('🎬','Reels','')+row('👥','Friends','')+'</div>');
 p.querySelector('.si').oninput=function(){
  var q=this.value.toLowerCase();
  p.querySelectorAll('.res > div').forEach(function(r){
   r.style.display=r.textContent.toLowerCase().indexOf(q)>-1?'flex':'none'})};
 setTimeout(function(){p.querySelector('.si').focus()},100);
}
function profile(){
 var p=page('Profile','<div style="text-align:center"><div style="font-size:84px">👤</div><h2 style="margin:4px">Javed Abbasi</h2></div>'
  +'<div style="display:flex;gap:8px;overflow-x:auto;padding:10px 0">'+['All','Reels','Photos','Friends','Dashboard'].map(function(x){return '<span class="tab" style="background:#e4e6eb;border-radius:20px;padding:9px 18px;font-weight:bold;cursor:pointer;white-space:nowrap">'+x+'</span>'}).join('')+'</div>'
  +'<div class="tb" style="padding:14px 2px;color:#65676b">All posts yahan ayengi</div>');
 p.querySelectorAll('.tab').forEach(function(t){t.onclick=function(){
  p.querySelectorAll('.tab').forEach(function(x){x.style.background='#e4e6eb';x.style.color='#000'});
  t.style.background='#1877f2';t.style.color='#fff';
  p.querySelector('.tb').textContent=t.textContent+' yahan ayega';
 }});
}
function menu(){
 var p=page('Menu',row('👤','Javed Abbasi','Profile','Open')+row('👥','Friends','','Open')+row('🔔','Notifications','','Open')+row('💬','Messenger','','Open')+row('🔍','Search','','Open'));
 var f=[profile,friends,notifs,messenger,search];
 p.querySelectorAll('.act').forEach(function(b,i){b.onclick=function(){p.remove();f[i]()}});
}
document.addEventListener('click',function(e){
 var t=(e.target.textContent||'').trim();
 var video=document.querySelector('video');
 var andar=document.body.textContent.indexOf('New reel')>-1&&e.clientY>120;
 if(andar||t.indexOf('Audio')>-1||t.indexOf('Stickers')>-1||t.indexOf('Effects')>-1){
  if(t.indexOf('Audio')>-1){music(video);return}
  if(t.indexOf('Edit')>-1&&t.length<12){
   sheet('Edit',['⏩ Speed 1.5x','⏩ Speed 2x','🐢 Speed 0.5x','▶️ Normal speed'],function(v){
    if(video){video.playbackRate=v.indexOf('1.5')>-1?1.5:v.indexOf('2x')>-1?2:v.indexOf('0.5')>-1?0.5:1;video.play()}toast(v)});
   return}
  if(t.indexOf('Effects')>-1){
   sheet('Effects',['✨ Normal','🌅 Warm','❄️ Cool','⚫ Black and white','🔆 Bright'],function(v){
    if(video)video.style.filter=v.indexOf('Warm')>-1?'sepia(.5) saturate(1.4)':v.indexOf('Cool')>-1?'hue-rotate(30deg)':v.indexOf('Black')>-1?'grayscale(1)':v.indexOf('Bright')>-1?'brightness(1.3)':'none';
    toast(v)});
   return}
  if(t==='Aa'||t==='AaText'||t.indexOf('Text')>-1&&t.length<10){
   var w=prompt('Video par kya likhna hai?');
   if(w)toast('Text: '+w);
   return}
  if(t.indexOf('Stickers')>-1){
   sheet('Stickers',['😀','❤️','🔥','👑','🏍️','😱','👍','⭐'],function(v){toast(v+' sticker lag gaya')});
   return}
  if(t.indexOf('Location')>-1&&t.length<16){
   sheet('Location',['📍 Quetta','📍 Rahimyar Khan','📍 Karachi','📍 Lahore'],function(v){
    var inp=document.querySelector('input[placeholder^="Location,"]');
    if(inp)inp.value=v.replace('📍 ','');toast(v)});
   return}
  if(t.indexOf('Tag/collaborate')>-1){
   var name=prompt('Kis ko tag karna hai?');
   if(name){var tg=document.querySelector('input[placeholder="Tags"]');
    if(tg)tg.value=(tg.value?tg.value+' ':'')+'@'+name;toast('@'+name+' tag ho gaya')}
   return}
  if(t.indexOf('Share to story')>-1){
   sheet('Share to story',['✅ On, story par bhi jayegi','❌ Off'],function(v){toast(v)});return}
  if(t.indexOf('Share to groups')>-1){
   sheet('Share to groups',['✅ On','❌ Off'],function(v){toast(v)});return}
  if(t.indexOf('Scheduling')>-1){
   sheet('Scheduling',['▶️ Abhi publish karo','🕐 1 ghante baad','🕐 Kal isi time'],function(v){toast(v)});return}
  if(t.indexOf('Who can see')>-1){
   sheet('Who can see',['🌐 Public','👥 Friends','🔒 Only me'],function(v){toast(v)});return}
  if(t.indexOf('Instagram')>-1||t.indexOf('Monetization')>-1){
   sheet(t.slice(0,24),['✅ On','❌ Off'],function(v){toast(v)});return}
 }
 if(e.target.closest&&e.target.closest('.fbpage2'))return;
 var x=e.clientX/window.innerWidth,y=e.clientY;
 if(y<68){
  if(x<0.16){e.preventDefault();menu()}
  else if(x>0.70&&x<0.86){e.preventDefault();search()}
  else if(x>=0.86){e.preventDefault();messenger()}
 }else if(y<132){
  if(x<0.20){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});toast('Home')}
  else if(x<0.40){e.preventDefault();if(video){video.scrollIntoView({behavior:'smooth'});video.play().catch(function(){})}else toast('Video section')}
  else if(x<0.60){e.preventDefault();friends()}
  else if(x<0.80){e.preventDefault();notifs()}
  else{e.preventDefault();profile()}
 }
},true);
})();
(function(){
if(window.__fixMenu)return;window.__fixMenu=1;
function fmt(ts){
 var d=new Date(+ts);
 return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
  +' · '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
}
function videoPage(){
 var old=document.querySelector('.vidpage');if(old)old.remove();
 var srcs=[];
 document.querySelectorAll('video').forEach(function(v){
  var s=v.currentSrc||v.src;
  if(s&&srcs.indexOf(s)<0)srcs.push(s);
 });
 var p=document.createElement('div');p.className='vidpage';
 p.style.cssText='position:fixed;inset:0;background:#f0f2f5;z-index:99998;overflow-y:auto;color:#000';
 var ts=localStorage.getItem('fbpubtime')||Date.now();
 p.innerHTML='<div style="background:#fff;padding:14px 16px;font-size:20px;font-weight:bold;position:sticky;top:0;z-index:2"><span class="bk" style="cursor:pointer;margin-right:16px">←</span>Video</div>'
  +(srcs.length?srcs.map(function(s){
     return '<div style="background:#fff;margin-bottom:10px">'
      +'<div style="display:flex;align-items:center;gap:10px;padding:12px">'
      +'<span style="width:44px;height:44px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold">J</span>'
      +'<span style="flex:1;line-height:1.25"><b>Javed Abbasi</b><br><small style="color:#65676b">'+fmt(ts)+' · 🌐</small></span>'
      +'<span style="font-size:22px;color:#65676b">•••</span></div>'
      +'<video src="'+s+'" controls playsinline loop style="width:100%;background:#000;display:block"></video>'
      +'<div style="display:flex;justify-content:space-around;padding:13px;font-weight:bold;color:#65676b"><span class="lk" style="cursor:pointer">👍 Like</span><span>💬 Comment</span><span>↗ Share</span></div></div>';
    }).join('')
   :'<div style="text-align:center;padding:60px 20px;color:#65676b;font-size:17px">🎬<br><br>Abhi koi video nahi hai.<br>+ dabaa kar Reel banao.</div>');
 document.body.appendChild(p);
 p.querySelector('.bk').onclick=function(){p.remove()};
 p.querySelectorAll('.lk').forEach(function(b){
  b.onclick=function(){
   b.textContent=b.textContent.indexOf('Liked')>-1?'👍 Like':'👍 Liked';
   b.style.color=b.textContent.indexOf('Liked')>-1?'#1877f2':'#65676b';
  }});
 var first=p.querySelector('video');
 if(first){first.muted=true;first.play().catch(function(){})}
}
window.addEventListener('click',function(e){
 var t=(e.target.textContent||'').trim();
 var createKhula=document.body.textContent.indexOf('Create')>-1
  &&document.body.textContent.indexOf('Back')>-1
  &&(t.indexOf('Reel')>-1||t.indexOf('Video')>-1||t.indexOf('Photo')>-1||t.indexOf('Story')>-1||t.indexOf('Post')>-1);
 if(createKhula){
  setTimeout(function(){
   document.querySelectorAll('.fbpage2').forEach(function(p){p.remove()});
  },50);
  return;
 }
 var x=e.clientX/window.innerWidth,y=e.clientY;
 var koiPage=document.querySelector('.fbpage2,.vidpage');
 if(!koiPage&&y>=68&&y<132&&x>=0.20&&x<0.40){
  e.preventDefault();e.stopPropagation();
  videoPage();
 }
},true);
})();
(function(){
if(window.__fixReel2)return;window.__fixReel2=1;
function findFile(){
 return [].find.call(document.querySelectorAll('input[type=file]'),function(i){
  var c=i;while(c&&c.textContent.indexOf('Video / Reels')<0)c=c.parentNode;
  return c&&c!==document.body;});
}
function scene1(url,file){
 var p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;background:#000;z-index:99999;color:#fff;display:flex;flex-direction:column';
 p.innerHTML='<div style="padding:14px;font-size:22px"><span class="b1" style="cursor:pointer">←</span></div>'
  +'<video src="'+url+'" controls autoplay playsinline loop style="flex:1;width:100%;min-height:0;background:#000"></video>'
  +'<div style="display:flex;justify-content:space-around;text-align:center;padding:16px 4px;font-size:14px">'
  +'<span>🎵<br>Audio</span><span>✂️<br>Edit</span><span>✨<br>Effects</span><span>Aa<br>Text</span><span>😀<br>Stickers</span>'
  +'<span class="n1" style="cursor:pointer"><span style="display:inline-block;background:#1877f2;border-radius:50%;width:52px;height:52px;line-height:52px;font-size:26px">→</span><br>Next</span></div>';
 document.body.appendChild(p);
 p.querySelector('.b1').onclick=function(){p.remove()};
 p.querySelector('.n1').onclick=function(){p.remove();scene2(url,file)};
}
function scene2(url,file){
 var p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold"><span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span><span style="flex:1;text-align:center">New reel</span><span style="width:28px"></span></div>'
  +'<video src="'+url+'" controls playsinline style="width:55%;display:block;margin:18px auto;border-radius:12px;background:#000"></video>'
  +'<input class="t2" placeholder="Add a title..." style="width:100%;padding:14px 0;border:0;border-bottom:1px solid #ddd;font-size:17px;outline:0">'
  +'<textarea placeholder="Add a caption / description..." style="width:100%;height:70px;padding:14px 0;border:0;border-bottom:1px solid #ddd;font-size:17px;outline:0;resize:none"></textarea>'
  +'<div style="display:flex;gap:10px;margin:16px 0"><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">📍 Location</span><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">👥 Tag/collaborate</span></div>'
  +'<input placeholder="Location, e.g. Quetta" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:10px">'
  +'<input placeholder="Tags" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px">'
  +['🌐 Who can see this reel?<br><small>Public</small>','🕐 Scheduling options','➕ Share to story','👥 Share to groups','↗ Sharing to Instagram','💰 Monetization','🎵 Add audio'].map(function(x){
    return '<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">'+x+'<span style="float:right">›</span></div>'}).join('')
  +'<div style="display:flex;align-items:center;padding:16px 4px;border-bottom:1px solid #eee"><span style="flex:1;font-size:17px">✨ Add AI label</span><input type="checkbox" style="width:26px;height:26px"></div>'
  +'<button class="share2" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:18px;font-weight:bold;margin:18px 0 30px">Share now</button>';
 document.body.appendChild(p);
 p.querySelector('.b2').onclick=function(){p.remove();scene1(url,file)};
 p.querySelector('.share2').onclick=function(){
  var t=p.querySelector('.t2').value.trim()||'Meri Reel';
  localStorage.setItem('f2title',t);
  localStorage.setItem('fbpubtime',String(Date.now()));
  var card=file;while(card&&card.textContent.indexOf('Video / Reels')<0)card=card.parentNode;
  if(card){
   var ti=card.querySelector('input:not([type=file])');
   if(ti)ti.value=t;
   var up=[].find.call(card.querySelectorAll('button'),function(b){
    return b.textContent.indexOf('Upload')>-1});
   p.remove();
   if(up)up.click();
  }else p.remove();
 };
}
window.addEventListener('click',function(e){
 var t=(e.target.textContent||'').trim();
 var page=e.target.closest?e.target.closest('.fbpage2,.vidpage'):null;
 if(page&&(t==='←'||e.target.className==='bk')){
  e.preventDefault();e.stopPropagation();page.remove();return;
 }
 var createKhula=document.body.textContent.indexOf('Create')>-1
  &&document.body.textContent.indexOf('Back')>-1;
 if(createKhula&&(t.indexOf('Reel')>-1||t.indexOf('Video')>-1)&&t.length<14){
  e.preventDefault();e.stopPropagation();
  var file=findFile();
  if(!file)return;
  file.onchange=function(){
   if(file.files&&file.files[0])scene1(URL.createObjectURL(file.files[0]),file);
  };
  file.click();
 }
},true);
})();
(function(){
if(window.__noJhatka)return;window.__noJhatka=1;
var blockUntil=0;
window.addEventListener('pointerdown',function(e){
 var t=(e.target.textContent||'').trim();
 if(document.body.textContent.indexOf('Create')>-1
  &&document.body.textContent.indexOf('Back')>-1){
  blockUntil=Date.now()+3000;
 }
 if(t.indexOf('Reel')>-1||t.indexOf('Video')>-1){
  blockUntil=Date.now()+3000;
 }
},true);
function rokMenu(node){
 if(Date.now()>blockUntil)return;
 if(node&&node.classList&&node.classList.contains('fbpage2')
  &&node.textContent.indexOf('Menu')>-1){
  node.remove();
 }
}
new MutationObserver(function(muts){
 muts.forEach(function(m){
  m.addedNodes.forEach(function(n){rokMenu(n)});
 });
}).observe(document.body,{childList:true});
setInterval(function(){
 if(Date.now()<blockUntil){
  document.querySelectorAll('.fbpage2').forEach(function(p){
   if(p.textContent.indexOf('Menu')>-1)p.remove();
  });
 }
},30);
})();
(function(){
if(window.__reelDirect)return;window.__reelDirect=1;
function origFile(){
 return [].find.call(document.querySelectorAll('input[type=file]'),function(i){
  var c=i;while(c&&c.textContent.indexOf('Video / Reels')<0)c=c.parentNode;
  return c&&c!==document.body;});
}
function scene1(url,own){
 var p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;background:#000;z-index:99999;color:#fff;display:flex;flex-direction:column';
 p.innerHTML='<div style="padding:14px;font-size:22px"><span class="b1" style="cursor:pointer">←</span></div>'
  +'<video src="'+url+'" controls autoplay playsinline loop style="flex:1;width:100%;min-height:0;background:#000"></video>'
  +'<div style="display:flex;justify-content:space-around;text-align:center;padding:16px 4px;font-size:14px">'
  +'<span>🎵<br>Audio</span><span>✂️<br>Edit</span><span>✨<br>Effects</span><span>Aa<br>Text</span><span>😀<br>Stickers</span>'
  +'<span class="n1" style="cursor:pointer"><span style="display:inline-block;background:#1877f2;border-radius:50%;width:52px;height:52px;line-height:52px;font-size:26px">→</span><br>Next</span></div>';
 document.body.appendChild(p);
 p.querySelector('.b1').onclick=function(){p.remove()};
 p.querySelector('.n1').onclick=function(){p.remove();scene2(url,own)};
}
function scene2(url,own){
 var p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold"><span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span><span style="flex:1;text-align:center">New reel</span><span style="width:28px"></span></div>'
  +'<video src="'+url+'" controls playsinline style="width:55%;display:block;margin:18px auto;border-radius:12px;background:#000"></video>'
  +'<input class="t2" placeholder="Add a title..." style="width:100%;padding:14px 0;border:0;border-bottom:1px solid #ddd;font-size:17px;outline:0">'
  +'<textarea placeholder="Add a caption / description..." style="width:100%;height:70px;padding:14px 0;border:0;border-bottom:1px solid #ddd;font-size:17px;outline:0;resize:none"></textarea>'
  +'<div style="display:flex;gap:10px;margin:16px 0"><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">📍 Location</span><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">👥 Tag/collaborate</span></div>'
  +'<input placeholder="Location, e.g. Quetta" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:10px">'
  +'<input placeholder="Tags" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px">'
  +['🌐 Who can see this reel?<br><small>Public</small>','🕐 Scheduling options','➕ Share to story','👥 Share to groups','↗ Sharing to Instagram','💰 Monetization','🎵 Add audio'].map(function(x){
    return '<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">'+x+'<span style="float:right">›</span></div>'}).join('')
  +'<div style="display:flex;align-items:center;padding:16px 4px;border-bottom:1px solid #eee"><span style="flex:1;font-size:17px">✨ Add AI label</span><input type="checkbox" style="width:26px;height:26px"></div>'
  +'<button class="share2" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:18px;font-weight:bold;margin:18px 0 30px">Share now</button>';
 document.body.appendChild(p);
 p.querySelector('.b2').onclick=function(){p.remove();scene1(url,own)};
 p.querySelector('.share2').onclick=function(){
  var t=p.querySelector('.t2').value.trim()||'Meri Reel';
  localStorage.setItem('f2title',t);
  localStorage.setItem('fbpubtime',String(Date.now()));
  var orig=origFile();
  p.remove();
  if(orig&&own.files&&own.files[0]){
   try{
    var dt=new DataTransfer();
    dt.items.add(own.files[0]);
    orig.files=dt.files;
   }catch(err){}
   var card=orig;while(card&&card.textContent.indexOf('Video / Reels')<0)card=card.parentNode;
   if(card){
    var ti=card.querySelector('input:not([type=file])');
    if(ti)ti.value=t;
    var up=[].find.call(card.querySelectorAll('button'),function(b){
     return b.textContent.indexOf('Upload')>-1});
    if(up)up.click();
   }
  }
 };
}
window.addEventListener('click',function(e){
 var t=(e.target.textContent||'').trim();
 var createKhula=document.body.textContent.indexOf('Create')>-1
  &&document.body.textContent.indexOf('Back')>-1;
 if(createKhula&&(t==='🎬 Reel'||t==='Reel'||t==='🎥 Video'||t==='Video')){
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  var own=document.createElement('input');
  own.type='file';own.accept='video/*';
  own.style.display='none';
  document.body.appendChild(own);
  own.onchange=function(){
   if(own.files&&own.files[0])scene1(URL.createObjectURL(own.files[0]),own);
  };
  own.click();
 }
},true);
})();
(function(){
if(window.__reelUper)return;window.__reelUper=1;
function scene1(url){
 var p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;background:#000;z-index:99999;color:#fff;display:flex;flex-direction:column';
 p.innerHTML='<div style="padding:14px;font-size:22px"><span class="b1" style="cursor:pointer">←</span></div>'
  +'<video src="'+url+'" controls autoplay playsinline loop style="flex:1;width:100%;min-height:0;background:#000"></video>'
  +'<div style="display:flex;justify-content:space-around;text-align:center;padding:16px 4px;font-size:14px">'
  +'<span>🎵<br>Audio</span><span>✂️<br>Edit</span><span>✨<br>Effects</span><span>Aa<br>Text</span><span>😀<br>Stickers</span>'
  +'<span class="n1" style="cursor:pointer"><span style="display:inline-block;background:#1877f2;border-radius:50%;width:52px;height:52px;line-height:52px;font-size:26px">→</span><br>Next</span></div>';
 document.body.appendChild(p);
 p.querySelector('.b1').onclick=function(){p.remove()};
 p.querySelector('.n1').onclick=function(){
  p.remove();
  var q=document.createElement('div');
  q.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;padding:16px;color:#000';
  q.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold"><span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span><span style="flex:1;text-align:center">New reel</span><span style="width:28px"></span></div>'
   +'<video src="'+url+'" controls playsinline style="width:55%;display:block;margin:18px auto;border-radius:12px;background:#000"></video>'
   +'<input class="t2" placeholder="Add a title..." style="width:100%;padding:14px 0;border:0;border-bottom:1px solid #ddd;font-size:17px;outline:0">'
   +'<textarea placeholder="Add a caption / description..." style="width:100%;height:70px;padding:14px 0;border:0;border-bottom:1px solid #ddd;font-size:17px;outline:0;resize:none"></textarea>'
   +'<div style="display:flex;gap:10px;margin:16px 0"><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">📍 Location</span><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">👥 Tag/collaborate</span></div>'
   +'<input placeholder="Location, e.g. Quetta" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:10px">'
   +'<input placeholder="Tags" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px">'
   +['🌐 Who can see this reel?<br><small>Public</small>','🕐 Scheduling options','➕ Share to story','👥 Share to groups','↗ Sharing to Instagram','💰 Monetization','🎵 Add audio'].map(function(x){
     return '<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">'+x+'<span style="float:right">›</span></div>'}).join('')
   +'<div style="display:flex;align-items:center;padding:16px 4px;border-bottom:1px solid #eee"><span style="flex:1;font-size:17px">✨ Add AI label</span><input type="checkbox" style="width:26px;height:26px"></div>'
   +'<button class="share2" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:18px;font-weight:bold;margin:18px 0 30px">Share now</button>';
  document.body.appendChild(q);
  q.querySelector('.b2').onclick=function(){q.remove();scene1(url)};
  q.querySelector('.share2').onclick=function(){
   localStorage.setItem('f2title',q.querySelector('.t2').value.trim()||'Meri Reel');
   localStorage.setItem('fbpubtime',String(Date.now()));
   q.remove();
   alert('Reel publish ho gayi ✓');
  };
 };
}
setInterval(function(){
 document.querySelectorAll('div,button,span,li').forEach(function(el){
  var t=(el.textContent||'').trim();
  if((t==='🎬 Reel'||t==='🎥 Video')&&el.offsetParent&&!el.dataset.uper){
   el.dataset.uper=1;
   el.style.position='relative';
   var inp=document.createElement('input');
   inp.type='file';inp.accept='video/*';
   inp.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;z-index:5';
   inp.onchange=function(){
    if(inp.files&&inp.files[0])scene1(URL.createObjectURL(inp.files[0]));
   };
   el.appendChild(inp);
  }
 });
},400);
})();
(function(){
if(window.__bakiTeeno)return;window.__bakiTeeno=1;
function fmt(ts){
 var d=new Date(+ts);
 return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
  +' · '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
}
function homeParLagao(html){
 var anchor=[].find.call(document.querySelectorAll('*'),function(el){
  return (el.textContent||'').indexOf("What's on your mind")>-1&&el.children.length<3;});
 var card=document.createElement('div');
 card.style.cssText='background:#fff;margin:10px 0;padding:12px;border-top:8px solid #f0f2f5;border-bottom:8px solid #f0f2f5';
 card.innerHTML='<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">'
  +'<span style="width:44px;height:44px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold">J</span>'
  +'<span style="flex:1;line-height:1.25"><b>Javed Abbasi</b><br><small style="color:#65676b">'+fmt(Date.now())+' · 🌐</small></span>'
  +'<span style="font-size:22px;color:#65676b">•••</span></div>'+html
  +'<div style="display:flex;justify-content:space-around;padding-top:12px;font-weight:bold;color:#65676b">'
  +'<span class="lk" style="cursor:pointer">👍 Like</span><span class="cm" style="cursor:pointer">💬 Comment</span><span class="sh" style="cursor:pointer">↗ Share</span></div>'
  +'<div class="cmlist"></div>';
 card.querySelector('.lk').onclick=function(){
  this.textContent=this.textContent.indexOf('Liked')>-1?'👍 Like':'👍 Liked';
  this.style.color=this.textContent.indexOf('Liked')>-1?'#1877f2':'#65676b';};
 card.querySelector('.cm').onclick=function(){
  var v=prompt('Comment likho');
  if(v)card.querySelector('.cmlist').innerHTML+='<div style="margin-top:10px"><b>Javed Abbasi</b> '+v+'</div>';};
 card.querySelector('.sh').onclick=function(){alert('Share ho gaya ✓')};
 if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(card,anchor.nextSibling);
 else document.body.insertBefore(card,document.body.firstChild);
 window.scrollTo({top:0,behavior:'smooth'});
}
function editScene(url,kind){
 var p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold"><span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span><span style="flex:1;text-align:center">New '+kind+'</span><span style="width:28px"></span></div>'
  +(url?'<img src="'+url+'" style="width:100%;border-radius:12px;margin:16px 0">':'')
  +'<textarea class="cap" placeholder="What\'s on your mind?" style="width:100%;height:90px;border:0;border-bottom:1px solid #ddd;font-size:18px;outline:0;resize:none"></textarea>'
  +'<div style="display:flex;gap:10px;margin:16px 0"><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">📍 Location</span><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">👥 Tag/collaborate</span></div>'
  +'<input placeholder="Location, e.g. Quetta" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:10px">'
  +'<input placeholder="Tags" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px">'
  +['🌐 Who can see this?<br><small>Public</small>','🕐 Scheduling options','➕ Share to story','👥 Share to groups','🎵 Add audio'].map(function(x){
    return '<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">'+x+'<span style="float:right">›</span></div>'}).join('')
  +'<div style="display:flex;align-items:center;padding:16px 4px;border-bottom:1px solid #eee"><span style="flex:1;font-size:17px">✨ Add AI label</span><input type="checkbox" style="width:26px;height:26px"></div>'
  +'<button class="share2" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:18px;font-weight:bold;margin:18px 0 30px">'+(kind==='post'?'Post':'Share now')+'</button>';
 document.body.appendChild(p);
 p.querySelector('.b2').onclick=function(){p.remove()};
 p.querySelector('.share2').onclick=function(){
  var cap=p.querySelector('.cap').value.trim();
  p.remove();
  homeParLagao((cap?'<div style="font-size:17px;margin-bottom:10px">'+cap+'</div>':'')
   +(url?'<img src="'+url+'" style="width:100%;border-radius:8px">':''));
 };
}
function storyScene(url,isVideo){
 var p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;background:#000;z-index:99999;color:#fff;display:flex;flex-direction:column';
 p.innerHTML='<div style="padding:14px;font-size:22px"><span class="b1" style="cursor:pointer">←</span></div>'
  +(isVideo?'<video src="'+url+'" controls autoplay playsinline loop style="flex:1;width:100%;min-height:0"></video>'
           :'<img src="'+url+'" style="flex:1;width:100%;min-height:0;object-fit:contain">')
  +'<div style="display:flex;justify-content:space-around;text-align:center;padding:14px 4px;font-size:14px">'
  +'<span style="cursor:pointer">🎵<br>Audio</span><span style="cursor:pointer">✨<br>Effects</span><span style="cursor:pointer">Aa<br>Text</span><span style="cursor:pointer">😀<br>Stickers</span></div>'
  +'<button class="shstory" style="margin:0 16px 22px;padding:15px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:17px;font-weight:bold">Share to story</button>';
 document.body.appendChild(p);
 p.querySelector('.b1').onclick=function(){p.remove()};
 p.querySelector('.shstory').onclick=function(){
  p.remove();alert('Story lag gayi ✓');};
}
setInterval(function(){
 document.querySelectorAll('div,button,span,li').forEach(function(el){
  var t=(el.textContent||'').trim();
  if(!el.offsetParent||el.dataset.uper2)return;
  if(t==='🖼️ Photo'||t==='🖼 Photo'||t==='📷 Photo'){
   el.dataset.uper2=1;el.style.position='relative';
   var inp=document.createElement('input');
   inp.type='file';inp.accept='image/*';
   inp.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;z-index:5';
   inp.onchange=function(){
    if(inp.files&&inp.files[0])editScene(URL.createObjectURL(inp.files[0]),'photo');};
   el.appendChild(inp);
  }
  if(t==='⭕ Story'||t==='🔴 Story'||t==='⭕️ Story'){
   el.dataset.uper2=1;el.style.position='relative';
   var inp2=document.createElement('input');
   inp2.type='file';inp2.accept='image/*,video/*';
   inp2.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;z-index:5';
   inp2.onchange=function(){
    if(inp2.files&&inp2.files[0])
     storyScene(URL.createObjectURL(inp2.files[0]),inp2.files[0].type.indexOf('video')===0);};
   el.appendChild(inp2);
  }
  if(t==='✏️ Post'||t==='✏ Post'){
   el.dataset.uper2=1;el.style.position='relative';
   var btn=document.createElement('button');
   btn.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;z-index:5';
   btn.onclick=function(e){e.stopPropagation();editScene('','post')};
   el.appendChild(btn);
  }
 });
},400);
})();
(function(){
if(window.__andarSab)return;window.__andarSab=1;
function toast(m){
 var t=document.createElement('div');t.textContent=m;
 t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#111;color:#fff;padding:12px 20px;border-radius:24px;z-index:100010';
 document.body.appendChild(t);setTimeout(function(){t.remove()},2200);
}
function sheet(title,items,cb){
 var s=document.createElement('div');
 s.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100009;display:flex;align-items:flex-end';
 s.innerHTML='<div style="background:#fff;width:100%;border-radius:18px 18px 0 0;padding:18px;color:#000;max-height:80%;overflow-y:auto"><div style="font-size:19px;font-weight:bold;margin-bottom:10px">'+title+'</div>'
  +items.map(function(x){return '<div class="it" style="padding:15px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">'+x+'</div>'}).join('')
  +'<div class="cl" style="padding:15px;text-align:center;color:#1877f2;font-weight:bold;cursor:pointer">Back</div></div>';
 document.body.appendChild(s);
 s.querySelector('.cl').onclick=function(){s.remove()};
 s.querySelectorAll('.it').forEach(function(el){
  el.onclick=function(){var v=el.textContent.trim();s.remove();cb(v)}});
}
function music(media){
 sheet('Add audio',['🎵 Phone se music select karo','🔇 Music band karo'],function(v){
  if(v.indexOf('band')>-1){if(window.__mus)window.__mus.pause();toast('Music band');return}
  var inp=document.createElement('input');
  inp.type='file';inp.accept='audio/*';
  inp.style.cssText='position:fixed;inset:0;opacity:0;z-index:100011';
  document.body.appendChild(inp);
  inp.onchange=function(){
   inp.remove();
   if(!inp.files[0])return;
   if(window.__mus)window.__mus.pause();
   window.__mus=new Audio(URL.createObjectURL(inp.files[0]));
   window.__mus.loop=true;window.__mus.play();
   if(media&&media.tagName==='VIDEO')media.muted=true;
   toast('🎵 '+inp.files[0].name);
  };
  inp.click();
 });
}
window.addEventListener('click',function(e){
 var el=e.target;
 var t=(el.textContent||'').trim();
 if(t.length>60)return;
 var scene=el;
 while(scene&&!(scene.style&&scene.style.position==='fixed'))scene=scene.parentNode;
 if(!scene||scene===document.body)return;
 var media=scene.querySelector('video,img');
 function rok(){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()}
 if(t.indexOf('Location')>-1&&t.length<18){
  rok();
  sheet('Location',['📍 Quetta','📍 Rahimyar Khan','📍 Karachi','📍 Lahore','📍 Islamabad'],function(v){
   var inp=scene.querySelector('input[placeholder^="Location,"]');
   if(inp)inp.value=v.replace('📍 ','');
   toast(v)});
 }else if(t.indexOf('Tag/collaborate')>-1){
  rok();
  var name=prompt('Kis ko tag karna hai? Naam likho');
  if(name){
   var tg=scene.querySelector('input[placeholder="Tags"]');
   if(tg)tg.value=(tg.value?tg.value+' ':'')+'@'+name;
   toast('@'+name+' tag ho gaya');
  }
 }else if(t.indexOf('Who can see')>-1){
  rok();
  sheet('Who can see this?',['🌐 Public, sab dekhenge','👥 Friends, sirf dost','🔒 Only me, sirf main'],function(v){
   var sm=el.querySelector('small')||scene.querySelector('small');
   if(sm)sm.textContent=v.split(',')[0].replace(/^[^A-Za-z]+/,'');
   toast(v)});
 }else if(t.indexOf('Scheduling')>-1){
  rok();
  sheet('Scheduling options',['▶️ Abhi publish karo','🕐 1 ghante baad','🕐 Kal isi time'],function(v){toast(v)});
 }else if(t.indexOf('Share to story')>-1&&t.length<30){
  rok();
  sheet('Share to story',['✅ On, story par bhi jayegi','❌ Off'],function(v){toast(v)});
 }else if(t.indexOf('Share to groups')>-1){
  rok();
  sheet('Share to groups',['✅ On','❌ Off'],function(v){toast(v)});
 }else if(t.indexOf('Sharing to Instagram')>-1){
  rok();
  sheet('Sharing to Instagram',['✅ On','❌ Off'],function(v){toast(v)});
 }else if(t.indexOf('Monetization')>-1){
  rok();
  sheet('Monetization',['💰 On','❌ Off'],function(v){toast(v)});
 }else if(t.indexOf('Add audio')>-1||t==='🎵Audio'||t.indexOf('Audio')>-1&&t.length<12){
  rok();music(media);
 }else if(t.indexOf('Add AI label')>-1){
  rok();
  var cb=scene.querySelector('input[type=checkbox]');
  if(cb){cb.checked=!cb.checked;toast(cb.checked?'AI label On':'AI label Off')}
 }else if(t.indexOf('Effects')>-1&&t.length<14){
  rok();
  sheet('Effects',['✨ Normal','🌅 Warm','❄️ Cool','⚫ Black and white','🔆 Bright'],function(v){
   if(media)media.style.filter=v.indexOf('Warm')>-1?'sepia(.5) saturate(1.4)':v.indexOf('Cool')>-1?'hue-rotate(30deg) saturate(1.2)':v.indexOf('Black')>-1?'grayscale(1)':v.indexOf('Bright')>-1?'brightness(1.3) contrast(1.1)':'none';
   toast(v)});
 }else if(t.indexOf('Edit')>-1&&t.length<12){
  rok();
  sheet('Edit',['⏩ Speed 1.5x','⏩ Speed 2x','🐢 Speed 0.5x','▶️ Normal speed','⏮ Shuru se chalao'],function(v){
   if(media&&media.tagName==='VIDEO'){
    media.playbackRate=v.indexOf('1.5')>-1?1.5:v.indexOf('2x')>-1?2:v.indexOf('0.5')>-1?0.5:1;
    if(v.indexOf('Shuru')>-1)media.currentTime=0;
    media.play();
   }
   toast(v)});
 }else if(t==='Aa'||t==='AaText'||t.indexOf('Text')>-1&&t.length<10){
  rok();
  var w=prompt('Uper kya likhna hai?');
  if(w){
   var d=document.createElement('div');d.textContent=w;
   d.style.cssText='position:absolute;left:0;right:0;top:32%;text-align:center;color:#fff;font-size:30px;font-weight:bold;text-shadow:2px 2px 6px #000;z-index:6;pointer-events:none';
   scene.appendChild(d);toast('Text lag gaya');
  }
 }else if(t.indexOf('Stickers')>-1&&t.length<16){
  rok();
  sheet('Stickers',['😀','❤️','🔥','👑','🏍️','😱','👍','⭐'],function(v){
   var d=document.createElement('div');d.textContent=v;
   d.style.cssText='position:absolute;right:24px;top:20%;font-size:56px;z-index:6;pointer-events:none';
   scene.appendChild(d);toast('Sticker lag gaya')});
 }
},true);
})();
(function(){
if(window.__mindBar)return;window.__mindBar=1;
function fmt(ts){
 var d=new Date(+ts);
 return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
  +' · '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
}
function homeParLagao(html){
 var bar=document.querySelector('.mindbar');
 var card=document.createElement('div');
 card.style.cssText='background:#fff;margin:10px 0;padding:12px;border-top:8px solid #f0f2f5;border-bottom:8px solid #f0f2f5';
 card.innerHTML='<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">'
  +'<span style="width:44px;height:44px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold">J</span>'
  +'<span style="flex:1;line-height:1.25"><b>Javed Abbasi</b><br><small style="color:#65676b">'+fmt(Date.now())+' · 🌐</small></span>'
  +'<span style="font-size:22px;color:#65676b">•••</span></div>'+html
  +'<div style="display:flex;justify-content:space-around;padding-top:12px;font-weight:bold;color:#65676b">'
  +'<span class="lk" style="cursor:pointer">👍 Like</span><span class="cm" style="cursor:pointer">💬 Comment</span><span class="sh" style="cursor:pointer">↗ Share</span></div>'
  +'<div class="cmlist"></div>';
 card.querySelector('.lk').onclick=function(){
  this.textContent=this.textContent.indexOf('Liked')>-1?'👍 Like':'👍 Liked';
  this.style.color=this.textContent.indexOf('Liked')>-1?'#1877f2':'#65676b';};
 card.querySelector('.cm').onclick=function(){
  var v=prompt('Comment likho');
  if(v)card.querySelector('.cmlist').innerHTML+='<div style="margin-top:10px"><b>Javed Abbasi</b> '+v+'</div>';};
 card.querySelector('.sh').onclick=function(){alert('Share ho gaya ✓')};
 if(bar&&bar.parentNode)bar.parentNode.insertBefore(card,bar.nextSibling);
 else document.body.insertBefore(card,document.body.firstChild);
 window.scrollTo({top:0,behavior:'smooth'});
}
function editor(url){
 var p=document.createElement('div');
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold"><span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span><span style="flex:1;text-align:center">Create post</span><span style="width:28px"></span></div>'
  +'<div style="display:flex;align-items:center;gap:10px;margin:16px 0">'
  +'<span style="width:46px;height:46px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:23px;font-weight:bold">J</span>'
  +'<span><b>Javed Abbasi</b><br><small style="background:#e4e6eb;border-radius:6px;padding:2px 8px">🌐 Public ▾</small></span></div>'
  +'<textarea class="cap" placeholder="What\'s on your mind?" style="width:100%;height:110px;border:0;font-size:20px;outline:0;resize:none"></textarea>'
  +(url?'<img src="'+url+'" style="width:100%;border-radius:12px;margin:10px 0">':'')
  +'<div style="display:flex;gap:10px;margin:14px 0"><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">📍 Location</span><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">👥 Tag/collaborate</span></div>'
  +'<input placeholder="Location, e.g. Quetta" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:10px">'
  +'<input placeholder="Tags" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px">'
  +['🌐 Who can see this?<br><small>Public</small>','➕ Share to story','🎵 Add audio'].map(function(x){
    return '<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">'+x+'<span style="float:right">›</span></div>'}).join('')
  +'<div style="display:flex;align-items:center;padding:16px 4px;border-bottom:1px solid #eee"><span style="flex:1;font-size:17px">✨ Add AI label</span><input type="checkbox" style="width:26px;height:26px"></div>'
  +'<button class="pub" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:18px;font-weight:bold;margin:18px 0 30px">Post</button>';
 document.body.appendChild(p);
 p.querySelector('.b2').onclick=function(){p.remove()};
 setTimeout(function(){p.querySelector('.cap').focus()},150);
 p.querySelector('.pub').onclick=function(){
  var cap=p.querySelector('.cap').value.trim();
  if(!cap&&!url){alert('Pehle kuch likho');return}
  p.remove();
  homeParLagao((cap?'<div style="font-size:17px;margin-bottom:10px">'+cap+'</div>':'')
   +(url?'<img src="'+url+'" style="width:100%;border-radius:8px">':''));
 };
}
setInterval(function(){
 if(document.querySelector('.mindbar'))return;
 var purana=[].find.call(document.querySelectorAll('*'),function(el){
  return (el.textContent||'').trim()==="What's on your mind?"&&el.offsetParent;});
 if(purana){purana.dataset.mindpurana=1}
 var bar=document.createElement('div');
 bar.className='mindbar';
 bar.style.cssText='display:flex;align-items:center;gap:10px;background:#fff;padding:10px 12px;border-bottom:8px solid #f0f2f5;position:sticky;top:0;z-index:50';
 bar.innerHTML='<span style="width:42px;height:42px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:21px;font-weight:bold;flex:none">J</span>'
  +'<span class="mindbox" style="flex:1;border:1px solid #ccd0d5;border-radius:24px;padding:11px 16px;color:#65676b;font-size:16px;cursor:pointer">What\'s on your mind?</span>'
  +'<span class="mindphoto" style="position:relative;font-size:30px;cursor:pointer;flex:none">🖼️</span>';
 var header=[].find.call(document.querySelectorAll('*'),function(el){
  return (el.textContent||'').trim()==='javed'&&el.offsetParent;});
 var jagah=null;
 if(header){
  jagah=header;
  for(var i=0;i<3&&jagah.parentNode;i++)jagah=jagah.parentNode;
 }
 if(jagah&&jagah.parentNode)jagah.parentNode.insertBefore(bar,jagah.nextSibling);
 else document.body.insertBefore(bar,document.body.firstChild);
 bar.querySelector('.mindbox').onclick=function(){editor('')};
 var ph=bar.querySelector('.mindphoto');
 var inp=document.createElement('input');
 inp.type='file';inp.accept='image/*';
 inp.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;z-index:5';
 inp.onchange=function(){
  if(inp.files&&inp.files[0])editor(URL.createObjectURL(inp.files[0]));};
 ph.appendChild(inp);
},500);
})();
(function(){
if(window.__mindFix)return;window.__mindFix=1;
window.addEventListener('click',function(e){
 var t=(e.target.textContent||'').trim();
 if(e.target.closest&&e.target.closest('.mindbar')){
  e.stopPropagation();e.stopImmediatePropagation();
  return;
 }
 if(t==='←'){
  var scene=e.target;
  while(scene&&!(scene.style&&scene.style.position==='fixed'))scene=scene.parentNode;
  if(scene&&scene!==document.body){
   e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
   scene.remove();
  }
 }
},true);
setInterval(function(){
 var bar=document.querySelector('.mindbar');
 if(!bar)return;
 var header=[].find.call(document.querySelectorAll('*'),function(el){
  return (el.textContent||'').trim()==='javed'&&el.offsetParent;});
 if(!header)return;
 var hr=header.getBoundingClientRect();
 var br=bar.getBoundingClientRect();
 if(br.top>=hr.bottom+30)return;
 var jagah=header;
 while(jagah.parentNode&&jagah.getBoundingClientRect().height<95){
  jagah=jagah.parentNode;
 }
 if(jagah.parentNode&&jagah!==bar){
  jagah.parentNode.insertBefore(bar,jagah.nextSibling);
 }
},500);
})();
(function(){
if(window.__mindWork)return;window.__mindWork=1;
function fmt(ts){
 var d=new Date(+ts);
 return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
  +' · '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
}
function editor(){
 if(document.querySelector('.mindeditor'))return;
 var p=document.createElement('div');p.className='mindeditor';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold"><span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span><span style="flex:1;text-align:center">Create post</span><span style="width:28px"></span></div>'
  +'<div style="display:flex;align-items:center;gap:10px;margin:16px 0">'
  +'<span style="width:46px;height:46px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:23px;font-weight:bold">J</span>'
  +'<span><b>Javed Abbasi</b><br><small style="background:#e4e6eb;border-radius:6px;padding:2px 8px">🌐 Public ▾</small></span></div>'
  +'<textarea class="cap" placeholder="What\'s on your mind?" style="width:100%;height:120px;border:0;font-size:20px;outline:0;resize:none"></textarea>'
  +'<div style="display:flex;gap:10px;margin:14px 0"><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">📍 Location</span><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">👥 Tag/collaborate</span></div>'
  +'<input placeholder="Location, e.g. Quetta" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:10px">'
  +'<input placeholder="Tags" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px">'
  +['🌐 Who can see this?<br><small>Public</small>','➕ Share to story','🎵 Add audio'].map(function(x){
    return '<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">'+x+'<span style="float:right">›</span></div>'}).join('')
  +'<div style="display:flex;align-items:center;padding:16px 4px;border-bottom:1px solid #eee"><span style="flex:1;font-size:17px">✨ Add AI label</span><input type="checkbox" style="width:26px;height:26px"></div>'
  +'<button class="pub" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:18px;font-weight:bold;margin:18px 0 30px">Post</button>';
 document.body.appendChild(p);
 p.querySelector('.b2').onclick=function(){p.remove()};
 setTimeout(function(){p.querySelector('.cap').focus()},200);
 p.querySelector('.pub').onclick=function(){
  var cap=p.querySelector('.cap').value.trim();
  if(!cap){alert('Pehle kuch likho');return}
  p.remove();
  var bar=document.querySelector('.mindbar');
  var card=document.createElement('div');
  card.style.cssText='background:#fff;margin:10px 0;padding:12px;border-top:8px solid #f0f2f5;border-bottom:8px solid #f0f2f5';
  card.innerHTML='<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">'
   +'<span style="width:44px;height:44px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold">J</span>'
   +'<span style="flex:1;line-height:1.25"><b>Javed Abbasi</b><br><small style="color:#65676b">'+fmt(Date.now())+' · 🌐</small></span>'
   +'<span style="font-size:22px;color:#65676b">•••</span></div>'
   +'<div style="font-size:17px">'+cap+'</div>'
   +'<div style="display:flex;justify-content:space-around;padding-top:12px;font-weight:bold;color:#65676b">'
   +'<span class="lk" style="cursor:pointer">👍 Like</span><span class="cm" style="cursor:pointer">💬 Comment</span><span class="sh" style="cursor:pointer">↗ Share</span></div><div class="cmlist"></div>';
  card.querySelector('.lk').onclick=function(){
   this.textContent=this.textContent.indexOf('Liked')>-1?'👍 Like':'👍 Liked';
   this.style.color=this.textContent.indexOf('Liked')>-1?'#1877f2':'#65676b';};
  card.querySelector('.cm').onclick=function(){
   var v=prompt('Comment likho');
   if(v)card.querySelector('.cmlist').innerHTML+='<div style="margin-top:10px"><b>Javed Abbasi</b> '+v+'</div>';};
  card.querySelector('.sh').onclick=function(){alert('Share ho gaya ✓')};
  if(bar&&bar.parentNode)bar.parentNode.insertBefore(card,bar.nextSibling);
  window.scrollTo({top:0,behavior:'smooth'});
 };
}
function profile(){
 if(document.querySelector('.mindprofile'))return;
 var p=document.createElement('div');p.className='mindprofile';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99998;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="font-size:28px;cursor:pointer" class="b2">←</div>'
  +'<div style="text-align:center"><span style="width:110px;height:110px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:54px;font-weight:bold">J</span>'
  +'<h2 style="margin:10px 0 4px">Javed Abbasi</h2><div style="color:#65676b">Quetta</div>'
  +'<div style="display:flex;gap:10px;justify-content:center;margin:16px 0">'
  +'<button class="dash" style="background:#1877f2;color:#fff;border:0;border-radius:8px;padding:12px 20px;font-weight:bold">Dashboard</button>'
  +'<button class="cre" style="background:#e4e6eb;border:0;border-radius:8px;padding:12px 20px;font-weight:bold">+ Create</button></div></div>'
  +'<div style="display:flex;gap:8px;overflow-x:auto;padding:8px 0">'
  +['All','Reels','Photos','Friends','Dashboard'].map(function(x){
    return '<span class="tab" style="background:#e4e6eb;border-radius:20px;padding:9px 18px;font-weight:bold;cursor:pointer;white-space:nowrap">'+x+'</span>'}).join('')
  +'</div><div class="tb" style="padding:16px 2px;color:#65676b">All posts yahan ayengi</div>';
 document.body.appendChild(p);
 p.querySelector('.b2').onclick=function(){p.remove()};
 p.querySelector('.cre').onclick=function(){p.remove();editor()};
 p.querySelector('.dash').onclick=function(){
  p.querySelector('.tb').textContent='Dashboard: views aur watch time yahan ayega';};
 p.querySelectorAll('.tab').forEach(function(t){
  t.onclick=function(){
   p.querySelectorAll('.tab').forEach(function(x){x.style.background='#e4e6eb';x.style.color='#000'});
   t.style.background='#1877f2';t.style.color='#fff';
   p.querySelector('.tb').textContent=t.textContent==='Reels'?'Apni reels yahan ayengi'
    :t.textContent==='Photos'?'Apni photos yahan ayengi'
    :t.textContent==='Friends'?'Friends list yahan ayegi'
    :t.textContent==='Dashboard'?'Dashboard: views aur watch time yahan ayega'
    :'All posts yahan ayengi';
  }});
}
window.addEventListener('pointerdown',function(e){
 var bar=e.target.closest?e.target.closest('.mindbar'):null;
 if(!bar)return;
 if(e.target.closest('.mindbox')){editor()}
 else if(e.target.closest('.mindphoto')){return}
 else if((e.target.textContent||'').trim()==='J'){profile()}
},true);
})();
(function(){
if(window.__mindUper)return;window.__mindUper=1;
function editor(){
 if(document.querySelector('.mindeditor2'))return;
 var p=document.createElement('div');p.className='mindeditor2';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99999;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="display:flex;align-items:center;font-size:20px;font-weight:bold"><span class="b2" style="font-size:28px;cursor:pointer;margin-right:16px">←</span><span style="flex:1;text-align:center">Create post</span><span style="width:28px"></span></div>'
  +'<div style="display:flex;align-items:center;gap:10px;margin:16px 0">'
  +'<span style="width:46px;height:46px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:23px;font-weight:bold">J</span>'
  +'<span><b>Javed Abbasi</b><br><small style="background:#e4e6eb;border-radius:6px;padding:2px 8px">🌐 Public</small></span></div>'
  +'<textarea class="cap" placeholder="Kuch likho..." style="width:100%;height:120px;border:0;font-size:20px;outline:0;resize:none"></textarea>'
  +'<div style="display:flex;gap:10px;margin:14px 0"><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">📍 Location</span><span style="border:1px solid #ccd0d5;border-radius:22px;padding:9px 16px;cursor:pointer">👥 Tag/collaborate</span></div>'
  +'<input placeholder="Location, e.g. Quetta" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;margin-bottom:10px">'
  +'<input placeholder="Tags" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:8px">'
  +'<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">🌐 Who can see this?<br><small>Public</small><span style="float:right">›</span></div>'
  +'<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">➕ Share to story<span style="float:right">›</span></div>'
  +'<div style="padding:16px 4px;border-bottom:1px solid #eee;font-size:17px;cursor:pointer">🎵 Add audio<span style="float:right">›</span></div>'
  +'<button class="pub" style="width:100%;padding:16px;background:#1877f2;color:#fff;border:0;border-radius:10px;font-size:18px;font-weight:bold;margin:18px 0 30px">Post</button>';
 document.body.appendChild(p);
 p.querySelector('.b2').addEventListener('pointerdown',function(){p.remove()});
 p.querySelector('.pub').addEventListener('pointerdown',function(){
  var cap=p.querySelector('.cap').value.trim();
  if(!cap){alert('Pehle kuch likho');return}
  p.remove();
  alert('Post ho gayi: '+cap);
 });
}
function profile(){
 if(document.querySelector('.mindprofile2'))return;
 var p=document.createElement('div');p.className='mindprofile2';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:99998;overflow-y:auto;padding:16px;color:#000';
 p.innerHTML='<div style="font-size:28px;cursor:pointer" class="b2">←</div>'
  +'<div style="text-align:center"><span style="width:110px;height:110px;border-radius:50%;background:#1877f2;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:54px;font-weight:bold">J</span>'
  +'<h2 style="margin:10px 0 4px">Javed Abbasi</h2><div style="color:#65676b">Quetta</div>'
  +'<div style="display:flex;gap:10px;justify-content:center;margin:16px 0">'
  +'<button class="dash" style="background:#1877f2;color:#fff;border:0;border-radius:8px;padding:12px 20px;font-weight:bold">Dashboard</button>'
  +'<button class="cre" style="background:#e4e6eb;border:0;border-radius:8px;padding:12px 20px;font-weight:bold">+ Create</button></div></div>'
  +'<div style="display:flex;gap:8px;overflow-x:auto;padding:8px 0">'
  +['All','Reels','Photos','Friends','Dashboard'].map(function(x){
    return '<span class="tab" style="background:#e4e6eb;border-radius:20px;padding:9px 18px;font-weight:bold;cursor:pointer;white-space:nowrap">'+x+'</span>'}).join('')
  +'</div><div class="tb" style="padding:16px 2px;color:#65676b">All posts yahan ayengi</div>';
 document.body.appendChild(p);
 p.querySelector('.b2').addEventListener('pointerdown',function(){p.remove()});
 p.querySelector('.cre').addEventListener('pointerdown',function(){p.remove();editor()});
 p.querySelectorAll('.tab').forEach(function(t){
  t.addEventListener('pointerdown',function(){
   p.querySelectorAll('.tab').forEach(function(x){x.style.background='#e4e6eb';x.style.color='#000'});
   t.style.background='#1877f2';t.style.color='#fff';
   p.querySelector('.tb').textContent=t.textContent+' yahan ayega';
  })});
}
setInterval(function(){
 var bar=document.querySelector('.mindbar');
 if(!bar||bar.dataset.uperDone)return;
 var box=bar.querySelector('.mindbox');
 var gol=bar.children[0];
 if(!box||!gol)return;
 bar.dataset.uperDone=1;
 box.style.position='relative';
 var b1=document.createElement('button');
 b1.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;z-index:6';
 b1.addEventListener('pointerdown',function(e){e.preventDefault();editor()});
 box.appendChild(b1);
 gol.style.position='relative';
 var b2=document.createElement('button');
 b2.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;z-index:6;border-radius:50%';
 b2.addEventListener('pointerdown',function(e){e.preventDefault();profile()});
 gol.appendChild(b2);
},400);
})();
