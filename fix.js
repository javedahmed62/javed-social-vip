(function(){
const css=document.createElement('style');
css.textContent=`
img{object-position:center top!important}
#jsvCrop{position:fixed;inset:0;background:#000;z-index:99999;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px}
#jsvBox{width:min(88vw,360px);height:min(88vw,360px);border-radius:50%;overflow:hidden;border:3px solid #d4af37;touch-action:none;background:#111;position:relative}
#jsvBox img{position:absolute;max-width:none;user-select:none;-webkit-user-drag:none}
#jsvCrop input[type=range]{width:min(88vw,360px)}
#jsvCrop button{padding:12px 22px;border:0;border-radius:24px;font-size:16px;font-weight:bold}
#jsvSave{background:#d4af37;color:#000}
#jsvCancel{background:#333;color:#fff}
#jsvStoryBar{position:absolute;left:0;right:0;bottom:0;z-index:9999;display:flex;align-items:center;gap:10px;padding:14px;background:linear-gradient(transparent,rgba(0,0,0,.85))}
#jsvStoryBar input{flex:1;padding:12px 16px;border-radius:24px;border:1px solid #fff;background:transparent;color:#fff;font-size:16px;min-width:0}
#jsvStoryBar input::placeholder{color:#ddd}
#jsvLike{background:none;border:0;font-size:34px;line-height:1;padding:0}
#jsvSend{background:#d4af37;color:#000;border:0;border-radius:24px;padding:11px 16px;font-weight:bold}
#jsvToast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#d4af37;color:#000;padding:10px 18px;border-radius:24px;font-weight:bold;z-index:100000}
`;
document.head.appendChild(css);

function toast(t){const d=document.createElement('div');d.id='jsvToast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2200);}

/* Tooti hui profile photo theek karo */
function fixBroken(){
 document.querySelectorAll('img').forEach(im=>{
  if(im.dataset.jsvFixed)return;
  const bad=()=>{im.dataset.jsvFixed=1;im.src='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="#111"/><circle cx="100" cy="100" r="96" fill="none" stroke="#d4af37" stroke-width="6"/><text x="100" y="128" font-size="82" text-anchor="middle" fill="#d4af37" font-family="Arial" font-weight="bold">J</text></svg>');};
  im.addEventListener('error',bad);
  if(im.complete&&im.naturalWidth===0&&im.src)bad();
 });
}
setInterval(fixBroken,1000);fixBroken();

/* Story mein Like aur Reply */
function storyBar(){
 document.querySelectorAll('div').forEach(el=>{
  if(el.querySelector(':scope > #jsvStoryBar'))return;
  const r=el.getBoundingClientRect(),s=getComputedStyle(el);
  if(s.position!=='fixed'||r.width<innerWidth*.92||r.height<innerHeight*.85)return;
  const im=el.querySelector('img');
  if(!im||im.getBoundingClientRect().height<innerHeight*.35)return;
  if(/Home|Friends|Video|Chat|Profile|Menu/.test(el.innerText)&&el.querySelectorAll('button').length>4)return;
  el.style.position='fixed';
  const bar=document.createElement('div');bar.id='jsvStoryBar';
  const key='jsvStoryLike_'+(im.src||'').slice(-80);
  bar.innerHTML='<input placeholder="Reply likho..."><button id="jsvLike">'+(localStorage.getItem(key)?'❤️':'🤍')+'</button><button id="jsvSend">Bhejo</button>';
  el.appendChild(bar);
  bar.querySelector('#jsvLike').onclick=e=>{e.stopPropagation();const on=localStorage.getItem(key);if(on){localStorage.removeItem(key);e.target.textContent='🤍';}else{localStorage.setItem(key,'1');e.target.textContent='❤️';toast('Story
let storyOpen=false;
setInterval(()=>{
let v=document.getElementById('viewer');
if(!v)return;
let open=v.style.display&&v.style.display!=='none';
if(open&&!storyOpen){storyOpen=true;history.pushState({story:1},'');}
if(!open)storyOpen=false;
},300);
window.addEventListener('popstate',()=>{
let v=document.getElementById('viewer');
if(v&&v.style.display!=='none'){v.style.display='none';storyOpen=false;}
});
let xb=document.createElement('button');
xb.textContent='✕';
xb.style.cssText='position:fixed;top:15px;right:15px;z-index:99999;width:45px;height:45px;border-radius:50%;border:2px solid #D4AF37;background:#000;color:#fff;font-size:22px;display:none';
document.body.appendChild(xb);
xb.onclick=()=>{document.getElementById('viewer').style.display='none';xb.style.display='none';};
setInterval(()=>{let v=document.getElementById('viewer');xb.style.display=(v&&getComputedStyle(v).display!=='none')?'block':'none';},300);