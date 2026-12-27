(function(){
var loggedIn=false;
function page(html){
 var p=document.createElement('div');
 p.id='jvLogin';
 p.style.cssText='position:fixed;inset:0;background:#fff;z-index:1000000;'
  +'padding:70px 22px;color:#050505;overflow-y:auto;font-family:sans-serif';
 p.innerHTML=html;
 document.body.appendChild(p);
 return p;
}
var inp='width:100%;box-sizing:border-box;padding:16px;font-size:17px;'
 +'border:1px solid #ccd0d5;border-radius:8px;margin-bottom:12px;outline:0';
var blue='background:#1877f2;color:#fff;text-align:center;padding:15px;'
 +'border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer';
function showLogin(){
 if(document.getElementById('jvLogin'))return;
 var p=page('<div style="text-align:center;font-size:44px;font-weight:bold;'
  +'color:#1877f2;margin-bottom:34px">javed</div>'
  +'<input placeholder="Mobile number, email or name" style="'+inp+'">'
  +'<input type="password" placeholder="Password" style="'+inp+'">'
  +'<div id="jvBtn" style="'+blue+'">Log in</div>'
  +'<div id="jvForgot" style="text-align:center;color:#1877f2;margin:20px 0;cursor:pointer">Forgot password?</div>'
  +'<div id="jvCreate" style="border:1px solid #42b883;color:#42b883;text-align:center;'
  +'padding:14px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer">Create new account</div>');
 p.querySelector('#jvBtn').onclick=function(){loggedIn=true;p.remove();};
 p.querySelector('#jvCreate').onclick=function(){p.remove();showCreate();};
 p.querySelector('#jvForgot').onclick=function(){p.remove();showForgot();};
}
function showCreate(){
 var p=page('<div id="jvBack" style="color:#1877f2;font-size:20px;cursor:pointer;margin-bottom:20px">‹ Back</div>'
  +'<div style="font-size:28px;font-weight:bold;margin-bottom:6px">Create account</div>'
  +'<div style="color:#606770;margin-bottom:24px">It is quick and easy.</div>'
  +'<input placeholder="First name" style="'+inp+'">'
  +'<input placeholder="Surname" style="'+inp+'">'
  +'<input placeholder="Mobile number or email" style="'+inp+'">'
  +'<input type="password" placeholder="New password" style="'+inp+'">'
  +'<div id="jvSign" style="background:#42b883;color:#fff;text-align:center;padding:15px;'
  +'border-radius:8px;font-size:19px;font-weight:bold;cursor:pointer">Sign up</div>');
 p.querySelector('#jvBack').onclick=function(){p.remove();showLogin();};
 p.querySelector('#jvSign').onclick=function(){loggedIn=true;p.remove();};
}
function showForgot(){
 var p=page('<div id="jvBack" style="color:#1877f2;font-size:20px;cursor:pointer;margin-bottom:20px">‹ Back</div>'
  +'<div style="font-size:28px;font-weight:bold;margin-bottom:24px">Find your account</div>'
  +'<input placeholder="Mobile number, email or name" style="'+inp+'">'
  +'<div style="'+blue+'">Search</div>');
 p.querySelector('#jvBack').onclick=function(){p.remove();showLogin();};
}
document.addEventListener('pointerdown',function(e){
 if((e.target.textContent||'').trim()==='Log out'){
  loggedIn=false;
  setTimeout(showLogin,500);
 }
},true);
// menu k andar logout ho, Search k neeche
setInterval(function(){
 if(!loggedIn){showLogin();return;}
 if(document.getElementById('jvLogout'))return;
 var all=document.querySelectorAll('div');
 for(var i=0;i<all.length;i++){
  if((all[i].textContent||'').trim()==='Search'&&all[i].offsetParent!==null){
   var row=all[i].parentElement;
   var b=document.createElement('div');
   b.id='jvLogout';
   b.textContent='Log out';
   b.style.cssText='background:#e4e6eb;color:#050505;text-align:center;'
    +'padding:14px;margin:16px;border-radius:8px;font-size:17px;'
    +'font-weight:bold;cursor:pointer;font-family:sans-serif';
   b.onclick=function(){loggedIn=false;b.remove();showLogin();};
   row.parentElement.insertBefore(b,row.nextSibling);
   break;
  }
 }
},500);
})();
