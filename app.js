(function(){
const C=window.FAREWELL;
// text placeholders
document.querySelectorAll('[data-c]').forEach(e=>e.textContent=C[e.dataset.c]);
document.title=document.title.replace('{name}',C.name);
// photos with graceful fallback
function ph(el,src,pos){el.classList.add('ph');const i=new Image();i.alt=C.name;i.onerror=()=>el.classList.add('empty');if(pos)i.style.objectPosition=pos;i.src=src;el.prepend(i)}
document.querySelectorAll('[data-her]').forEach(e=>{const k=+e.dataset.her;ph(e,C.her[k]||C.her[0],(C.herPos||[])[k])});
const g=document.getElementById('gallery');
if(g)C.memories.forEach(m=>{const f=document.createElement('figure');const d=document.createElement('div');ph(d,m.src);f.appendChild(d);f.append(m.cap||'');f.onclick=()=>{const im=d.querySelector('img');if(im&&!d.classList.contains('empty')){lb.firstChild.src=im.src;lb.classList.add('on')}};g.appendChild(f)});
const lb=document.createElement('div');lb.id='lb';lb.innerHTML='<img>';lb.onclick=()=>lb.classList.remove('on');document.body.appendChild(lb);
const w=document.getElementById('wishes');
if(w)C.wishes.forEach(x=>{const d=document.createElement('div');d.className='wish rv';d.innerHTML=`<i></i><b></b>`;d.firstChild.textContent='“'+x.text+'”';d.lastChild.textContent='— '+x.who;w.appendChild(d)});
// typewriter
document.querySelectorAll('[data-type]').forEach(e=>{const t=e.dataset.type.replace('{name}',C.name);e.classList.add('caret');let i=0;(function s(){e.firstChild&&e.removeChild(e.firstChild);e.prepend(t.slice(0,++i));if(i<t.length)setTimeout(s,95)})()});
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.15});
const obs=()=>document.querySelectorAll('.rv:not(.in)').forEach((e,i)=>{e.style.transitionDelay=(i%6)*.12+'s';io.observe(e)});obs();
// nav active + page transitions
const here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')===here)a.classList.add('active')});
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,1000)}));
requestAnimationFrame(()=>document.body.classList.add('ready'));
// falling hearts / petals / sparkles
const cv=document.getElementById('fx'),x=cv.getContext('2d');let W,H,P=[];
const sz=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};sz();addEventListener('resize',sz);
const ch=['🤍','💙','✨','🕊️','🌸','🦋'];
const mk=()=>({x:Math.random()*W,y:-30,s:10+Math.random()*18,v:.15+Math.random()*.45,sw:Math.random()*.6,a:Math.random()*6,c:ch[Math.random()*ch.length|0],o:.2+Math.random()*.3});
for(let i=0;i<16;i++){const p=mk();p.y=Math.random()*H;P.push(p)}
(function f(){x.clearRect(0,0,W,H);P.forEach((p,i)=>{p.y+=p.v;p.a+=.006;p.x+=Math.sin(p.a)*p.sw;x.globalAlpha=p.o;x.font=p.s+'px serif';x.fillText(p.c,p.x,p.y);if(p.y>H+30)P[i]=mk()});if(P.length<22&&Math.random()<.01)P.push(mk());requestAnimationFrame(f)})();
addEventListener('click',e=>{for(let i=0;i<5;i++){const p=mk();p.x=e.clientX;p.y=e.clientY;p.v=-.6-Math.random()*.8;p.sw=1;P.push(p);setTimeout(()=>{p.v=.4},1600)}});
// music (only if file exists)
if(C.music){const a=new Audio(C.music);a.loop=true;a.addEventListener('canplaythrough',()=>{const b=document.getElementById('music');b.style.display='block';let on=sessionStorage.m==='1';const u=()=>{b.textContent=on?'🔊':'🔇';on?a.play().catch(()=>{on=false;b.textContent='🔇'}):a.pause()};b.onclick=()=>{on=!on;sessionStorage.m=on?'1':'0';u()};a.currentTime=+sessionStorage.t||0;u()},{once:true});addEventListener('beforeunload',()=>sessionStorage.t=a.currentTime)}
})();
// ===== v2: progress bar, confetti =====
(function(){
const order=['index.html','beautiful.html','memories.html','goodbye.html','thanks.html'];
const here=location.pathname.split('/').pop()||'index.html';
const b=document.createElement('div');b.id='bar';b.style.width='0';document.body.appendChild(b);
setTimeout(()=>b.style.width=((Math.max(0,order.indexOf(here))+1)/order.length*100)+'%',100);
const r=document.createElement('div');r.className='ribbon';
const t='Thank you ✦ You are beautiful ✦ We will miss you ✦ Best wishes ✦ Friends forever ✦ ';
r.innerHTML='<span>'+t.repeat(8)+'</span>';document.body.appendChild(r);
document.querySelectorAll('[data-letters]').forEach(e=>{const s=e.textContent;e.textContent='';[...s].forEach((c,i)=>{const sp=document.createElement('span');sp.textContent=c===' '?' ':c;sp.style.animationDelay=(i*.12+.3)+'s';e.appendChild(sp)})});
if(document.body.dataset.confetti!==undefined){
 const cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;z-index:35;pointer-events:none';document.body.appendChild(cv);
 const x=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
 const cols=['#7cc4ff','#ffe6b3','#b4b9ff','#cfe8ff','#9ff0ff','#fff'];let q=[];
 const burst=()=>{for(let i=0;i<60;i++)q.push({x:Math.random()*cv.width,y:-20-Math.random()*200,w:6+Math.random()*8,h:4+Math.random()*6,vy:.8+Math.random()*1.4,vx:-.5+Math.random(),r:Math.random()*6,vr:Math.random()*.06,c:cols[Math.random()*cols.length|0]})};
 burst();setTimeout(burst,3500);
 (function f(){x.clearRect(0,0,cv.width,cv.height);q=q.filter(p=>p.y<cv.height+20);q.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=.7;x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});requestAnimationFrame(f)})();
}
})();

// ===== v3: curtain, stars, sparkle trail, tilt =====
(function(){
const c=document.createElement('div');c.id='curtain';document.body.appendChild(c);
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',()=>{},{}));
// twinkling stars + cursor trail
const cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;z-index:2;pointer-events:none';document.body.appendChild(cv);
const x=cv.getContext('2d');let W,H;const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener('resize',rs);
const stars=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.5+.4,p:Math.random()*6,s:.004+Math.random()*.012}));
let tr=[];const _t=e=>{tr.push({x:e.clientX,y:e.clientY,l:1,vx:(Math.random()-.5)*1.2,vy:Math.random()*1.2,c:'#fff'})};
(function f(){x.clearRect(0,0,W,H);
 stars.forEach(s=>{s.p+=s.s;x.globalAlpha=.25+.55*Math.abs(Math.sin(s.p));x.fillStyle='#fff';x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,6.3);x.fill()});
 tr=tr.filter(p=>p.l>0);tr.forEach(p=>{p.l-=.03;p.x+=p.vx;p.y+=p.vy;x.globalAlpha=p.l;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2+p.l*3,0,6.3);x.fill()});
 requestAnimationFrame(f)})();
// photo tilt
document.querySelectorAll('.arch-wrap,.collage,.portrait,.trio').forEach(el=>{el.classList.add('tilt');
 el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(800px) rotateY(${dx*4}deg) rotateX(${-dy*4}deg)`});
 el.addEventListener('mouseleave',()=>el.style.transform='')});
})();
