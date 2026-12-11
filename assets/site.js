/* INST 798/808 course site: shared design and behaviour.
   Everything semester-specific lives in semesters/<term>/semester.js.
   You should not need to edit this file to add a semester. */
window.buildSite=function(S){

/* ---- fill the page from the semester file ---- */
const $=id=>document.getElementById(id);
const esc0=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.title=`${S.code} ${S.title}`;
$('brandText').innerHTML=`${esc0(S.code)}<small>${esc0(S.catalogTitle)}</small>`;
S.phases.forEach((p,i)=>{$('nav'+(i+3)).textContent=`${['I','II','III'][i]} · ${p.nav}`});
$('t-start').textContent=S.title;$('padSub').textContent=S.subtitle;
$('padMeta').textContent=`${S.code} · ${S.term}`;$('padWho').textContent=S.instructor.name;$('padWho').href=S.instructor.url;
$('bitQ').innerHTML=esc0(S.landingQuestion).replace(/\n/g,'<br>');
$('bitTime').innerHTML=`${esc0(S.meeting.day)}<br>${esc0(S.meeting.time)}<small>${esc0(S.meeting.room)}</small>`;
$('t-about').textContent=S.about.tag;{const L=S.about.lead,H=S.about.highlight||'',i=H?L.indexOf(H):-1;$('aboutLead').innerHTML=i<0?esc0(L):esc0(L.slice(0,i))+'<mark>'+esc0(H)+'</mark>'+esc0(L.slice(i+H.length))}$('aboutSub').textContent=S.about.sub;
const CHAIN=[['var(--lem)',''],['var(--t)',''],['var(--y)',''],['var(--o)','#fff'],['var(--k)','#fff']];
$('chain').setAttribute('aria-label',S.about.chain.join(', '));
$('chain').innerHTML=S.about.chain.map((t,i)=>{const c=CHAIN[Math.min(i,CHAIN.length-1)];return `<li class="note lift" style="--c:${c[0]};${c[1]?'--fg:'+c[1]+';':''}--r:${[-3,2,-2,2,-1][i%5]}deg;--mt:${i*22}px">${esc0(t)}</li>`+(i<S.about.chain.length-1?`<li class="ar" aria-hidden="true" style="--mt:${i*22}px">→</li>`:'')}).join('');
$('semTag').textContent=S.semester.tag;$('t-project').textContent=S.semester.heading;
$('learn').innerHTML=S.semester.learn.map(t=>`<li>${esc0(t)}</li>`).join('');
$('ends').innerHTML=`<span class="hand">it ends in →</span>`+S.semester.outputs.map((t,i)=>`<span class="note" style="--c:var(--lem);--r:${[-2,2,-1][i%3]}deg">${esc0(t)}</span>`).join('');
$('nb').innerHTML=S.semester.notJustBut.map(([a,b],i)=>`<li style="--r:${[-2,1.5,-1,2,-1.5][i%5]}deg"><div class="flip" role="button" tabindex="0" aria-pressed="false" aria-label="Not just ${esc0(a)}. Flip to see what instead">
  <div class="face front note" style="--c:var(--t)"><span>not just</span><b>${esc0(a)}</b></div>
  <div class="face back note" style="--c:var(--k);--fg:#fff"><span>but</span><b>${esc0(b)}</b></div></div></li>`).join('');
$('t-posters').textContent=S.showcase.heading;$('boardMeta').textContent=S.showcase.meta;
$('closing').textContent=S.closing;
const LIST=window.SEMESTER_LIST||[];
if(LIST.length>1)$('terms').innerHTML='other semesters: '+LIST.filter(t=>t.id!==S.id).map(t=>`<a href="?term=${encodeURIComponent(t.id)}">${esc0(t.label)}</a>`).join(' · ');

/* ============================================================
   INST 798/808, one semester's content.
   ============================================================ */
const COLORS=[['var(--y)',''],['var(--o)','#fff'],['var(--k)','#fff']];
const IDS=['frame','study','case'];
const PHASES=S.phases.map((p,i)=>({id:IDS[i],name:p.name,range:p.range,key:p.key,c:COLORS[i][0],fg:COLORS[i][1]}));
const WEEKS=S.weeks.map(w=>({n:w.week,d:w.date,ph:w.phase-1,off:w.noClass?1:0,t:w.noClass?('no class · '+w.noClass):w.topic,q:w.question,m:w.milestone,link:w.link}));
/* Where each area sits on the wall, in screens */
const SPOTS=[[0,0],[.12,1.16],[1.3,1.24],[1.22,2.42],[.04,2.5],[.1,3.68],[1.3,3.62]];

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer: fine)').matches;
const root=document.documentElement;root.classList.toggle('coarse',!fine);
const tilt=k=>[-2,1.5,-1,2,-1.5,1][k%6];

/* Phase areas */
PHASES.forEach((p,g)=>{
  const sec=document.getElementById(p.id),wk=WEEKS.filter(w=>w.ph===g),fg=p.fg?'--fg:'+p.fg+';':'';
  const prev=PHASES[g-1],next=PHASES[g+1];
  sec.innerHTML=`<div class="ph-head"><span class="tag" style="--c:${p.c};${fg}--r:${g%2?3:-3}deg"><i class="mag" style="--mc:var(--k)"></i>${['I','II','III'][g]} · ${p.range}</span>
    <h2 class="mk" id="t-${p.id}">${esc(p.name)}</h2><p class="key">${esc(p.key)}</p></div>
    <ol class="wk" style="--n:${wk.length}">${wk.map((w,k)=>w.off
      ?`<li class="off">${esc(w.t)}<br>week ${w.n}</li>`
      :`<li style="--r:${tilt(k)*.6}deg"><div class="flip" role="button" tabindex="0" aria-pressed="false" aria-label="Week ${w.n}, ${esc(w.t)}. Show question and milestone">
         <div class="face front note" style="--c:${p.c};${fg}"><span class="when">week ${w.n}</span><span class="t">${esc(w.t)}</span></div>
         <div class="face back note" style="--c:${p.c};${fg}"><span class="q">${esc(w.q)}</span><span class="m">${w.m?esc(w.m):`<a href="${w.link}">Book a slot →</a>`}</span></div>
       </div></li>`).join('')}</ol>
    <div class="ph-nav">${prev?`<a class="note" href="#${prev.id}" data-go="${g+2}" style="--c:${prev.c};${prev.fg?'--fg:'+prev.fg+';':''}--r:-2deg">← ${esc(prev.name)}</a>`:'<span></span>'}
      <span class="hint2">flip a note</span>
      ${next?`<a class="note" href="#${next.id}" data-go="${g+4}" style="--c:${next.c};${next.fg?'--fg:'+next.fg+';':''}--r:2deg">${esc(next.name)} →</a>`:`<a class="note" href="#posters" data-go="6" style="--r:2deg">see the posters →</a>`}</div>`;
});
document.querySelectorAll('.flip').forEach(f=>{
  const t=e=>{if(e.target.closest('a'))return;f.classList.toggle('on');f.setAttribute('aria-pressed',f.classList.contains('on'))};
  f.addEventListener('click',t);f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t(e)}});
});


/* Landing: notes you can pick up */
const desk=document.getElementById('desk');
const drags=[...desk.querySelectorAll('.drag')];
let flat=false;
const pad=document.getElementById('pad'),bits=drags.filter(d=>d!==pad),GAP=34;
function sizePad(){
  if(flat){pad.style.width='';return}
  const side=Math.max(...bits.map(b=>b.offsetWidth))+GAP+12;
  const dw=desk.clientWidth,dh=desk.clientHeight;
  pad.style.width=Math.max(280,Math.min(innerWidth>=1500?Math.min(760,innerWidth*.3):520,dw-2*side-40,(dh-40)*.8*1.12))+'px';
}
function home(d){const pw=pad.offsetWidth,ph=pad.offsetHeight,w=d.offsetWidth,h=d.offsetHeight;
  return {pad:[-pw/2,-ph/2],left:[-pw/2-GAP-w,ph/2-h-ph*.18],right:[pw/2+GAP,-ph/2+ph*.18],bottom:[pw/2+GAP,ph/2-h-ph*.04]}[d.dataset.at]}
function placeOne(d){const hm=home(d),x=hm[0]+(+d.dataset.dx||0),y=hm[1]+(+d.dataset.dy||0)-14;d.style.transform=`translate(${x}px,${y}px) rotate(${(+d.dataset.r)+(+d.dataset.dr||0)}deg)`}
function placeDesk(){
  if(flat){drags.forEach(d=>d.style.transform='');return}
  sizePad();
  drags.forEach(d=>{const hm=home(d),x=hm[0]+(+d.dataset.dx||0),y=hm[1]+(+d.dataset.dy||0)-14;
    d.style.transform=`translate(${x}px,${y}px) rotate(${(+d.dataset.r)+(+d.dataset.dr||0)}deg)`});
}
let zTop=10;
if(fine)drags.forEach(d=>{
  let sx,sy,ox,oy,z=1,moved=false,tx=0,ty=0,cx=0,cy=0,rot=0,raf=0,held=false;
  const loop=()=>{
    cx+=(tx-cx)*.35;cy+=(ty-cy)*.35;
    const vx=tx-cx;rot+=((held?Math.max(-6,Math.min(6,vx*.25)):0)-rot)*.18;
    d.dataset.dx=cx;d.dataset.dy=cy;d.dataset.dr=rot;placeOne(d);
    if(held||Math.abs(tx-cx)>.3||Math.abs(ty-cy)>.3||Math.abs(rot)>.05)raf=requestAnimationFrame(loop);else{raf=0;d.dataset.dr=0;placeOne(d)}
  };
  d.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation()}},true);
  d.addEventListener('pointerdown',e=>{if(flat||e.button||e.target.closest('a'))return;moved=false;held=true;e.preventDefault();d.setPointerCapture(e.pointerId);d.classList.add('held');d.style.zIndex=++zTop;
    sx=e.clientX;sy=e.clientY;ox=cx=tx=+d.dataset.dx||0;oy=cy=ty=+d.dataset.dy||0;
    const r=world.getBoundingClientRect();z=r.width/world.offsetWidth||1;if(!raf)raf=requestAnimationFrame(loop)});
  d.addEventListener('pointermove',e=>{if(!held)return;
    if(Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)>4)moved=true;
    tx=ox+(e.clientX-sx)/z;ty=oy+(e.clientY-sy)/z});
  const up=()=>{if(!held)return;held=false;d.classList.remove('held');if(!raf)raf=requestAnimationFrame(loop)};
  d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);
});

/* Posters on the whiteboard */
const hang=document.getElementById('hang');let POSTERS=[];
const mags=['#bccdeb','#5677bd','#2d4579'];
function hangPosters(list){
  POSTERS=list;
  hang.innerHTML=list.map((p,i)=>`<button class="poster" type="button" data-i="${i}" style="--r:${[-2,1.5,-1,2.2,-1.6][i%5]}deg;--c:${mags[i%3]}" aria-label="${esc(p.title)}, by ${esc(p.authors)}. Open poster">
    <img src="${esc(p.thumbnail||p.image)}" alt="${esc(p.alt||p.title)}" loading="lazy"><span class="mag"></span><span class="who">${esc(p.authors)}</span></button>`).join('');
  hang.querySelectorAll('img').forEach(img=>{const fix=()=>{const b=img.closest('.poster');b.style.setProperty('--mt',(img.offsetTop+3)+'px')};img.complete?fix():img.addEventListener('load',fix)});
  hang.querySelectorAll('.poster').forEach(b=>b.addEventListener('click',()=>openLB(+b.dataset.i)));
}
hangPosters((S.showcase.posters||[]).map(p=>({...p,image:S.base+p.image,thumbnail:p.thumbnail?S.base+p.thumbnail:'' ,alt:p.alt||('Research poster: '+p.title)})));setTimeout(initSmiley,0);

/* Smiley magnet: one per visitor, dropped on a favorite poster */
const smiley=document.getElementById('smiley'),favTag=document.getElementById('favTag'),dock=document.getElementById('smileDock'),board=smiley.closest('.board');
let favI=-1,sx0=0,sy0=0,ox0=0,oy0=0,sz=1,held=false,pos={x:0,y:0};
const KEY='inst798-fav-poster-'+S.id;
function dockPos(){const b=board.getBoundingClientRect(),k=b.width/board.offsetWidth||1,w=smiley.offsetWidth;return{x:board.clientWidth-w-Math.max(14,board.clientWidth*.015)+10,y:board.clientHeight-w*.55}}
function posterSpot(i){const img=hang.querySelector(`.poster[data-i="${i}"] img`);if(!img)return null;const b=board.getBoundingClientRect(),r=img.getBoundingClientRect(),k=b.width/board.offsetWidth||1,w=smiley.offsetWidth;
  return{x:(r.right-b.left)/k-w*.7,y:(r.top-b.top)/k-w*.3,tx:(r.left-b.left)/k,ty:(r.bottom-b.top)/k}}
function placeDock(){}
function setPos(p,anim){pos=p;smiley.style.transition=anim?'':'none';smiley.style.transform=`translate(${p.x}px,${p.y}px)`;if(!anim){smiley.offsetWidth;smiley.style.transition=''}}
function setFav(i,anim){
  hang.querySelectorAll('.poster.fav').forEach(p=>p.classList.remove('fav'));favI=i;
  try{i>=0?localStorage.setItem(KEY,String(i)):localStorage.removeItem(KEY)}catch(e){}
  placeDock();dock.classList.toggle('off',i>=0);
  if(i<0){setPos(dockPos(),anim);favTag.classList.remove('on');return}
  const sp=posterSpot(i);if(!sp){setPos(dockPos(),anim);return}
  hang.querySelector(`.poster[data-i="${i}"]`).classList.add('fav');
  setPos({x:sp.x,y:sp.y},anim);favTag.style.left=sp.tx+'px';favTag.style.top=(sp.ty+4)+'px';favTag.classList.add('on');
  smiley.setAttribute('aria-label',`Smiley magnet on ${POSTERS[i].title}. Drag it to another poster, press Enter for the next poster, Escape to put it back.`);
}
function initSmiley(){
  let saved=-1;try{saved=parseInt(localStorage.getItem(KEY)??'-1',10)}catch(e){}
  const go=()=>setFav(saved>=0&&saved<POSTERS.length?saved:-1,false);
  const imgs=[...hang.querySelectorAll('img')];Promise.all(imgs.map(im=>im.complete?1:new Promise(r=>im.addEventListener('load',r,{once:true})))).then(go);go();
}
smiley.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();e.stopPropagation();held=true;smiley.setPointerCapture(e.pointerId);smiley.classList.add('held');
  const b=board.getBoundingClientRect();sz=b.width/board.offsetWidth||1;sx0=e.clientX;sy0=e.clientY;ox0=pos.x;oy0=pos.y;favTag.classList.remove('on');dock.classList.add('off')});
smiley.addEventListener('pointermove',e=>{if(!held)return;setPos({x:ox0+(e.clientX-sx0)/sz,y:oy0+(e.clientY-sy0)/sz},false)});
const drop=e=>{if(!held)return;held=false;smiley.classList.remove('held');
  const r=smiley.getBoundingClientRect();smiley.style.visibility='hidden';
  const under=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);smiley.style.visibility='';
  const p=under&&under.closest('.poster');setFav(p?+p.dataset.i:-1,true)};
smiley.addEventListener('pointerup',drop);smiley.addEventListener('pointercancel',drop);
smiley.addEventListener('click',e=>e.stopPropagation());
smiley.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setFav(POSTERS.length?(favI+1)%POSTERS.length:-1,true)}if(e.key==='Escape'){e.preventDefault();setFav(-1,true)}});
addEventListener('resize',()=>setTimeout(()=>setFav(favI,false),200));

/* Lightbox: the poster zooms up from where it hangs */
const lb=document.getElementById('lb'),lbImg=document.getElementById('lb-img'),cap=document.getElementById('lb-cap');let li=-1,lastFocus=null;
function fitRect(nw,nh){const mw=innerWidth*.86,mh=innerHeight-150,s=Math.min(mw/nw,mh/nh);const w=nw*s,h=nh*s;return{x:(innerWidth-w)/2,y:Math.max(20,(innerHeight-120-h)/2),w,h}}
function setImg(rect,anim){lbImg.style.transition=anim?'':'none';lbImg.style.width=rect.w+'px';lbImg.style.height=rect.h+'px';lbImg.style.transform=`translate(${rect.x}px,${rect.y}px)`}
function show(i,fromEl){
  li=(i+POSTERS.length)%POSTERS.length;const p=POSTERS[li];
  cap.innerHTML=`<b>${esc(p.title)}</b><span>${esc(p.authors)}</span><small>${esc(p.summary||'')}</small>`;
  const thumb=hang.querySelector(`.poster[data-i="${li}"] img`);
  const go=()=>{const nw=lbImg.naturalWidth||thumb.naturalWidth,nh=lbImg.naturalHeight||thumb.naturalHeight;const end=fitRect(nw,nh);
    if(fromEl&&!still){const r=fromEl.getBoundingClientRect();setImg({x:r.left,y:r.top,w:end.w,h:end.h},false);
      lbImg.style.transform=`translate(${r.left}px,${r.top}px) scale(${r.width/end.w},${r.height/end.h})`;lbImg.offsetWidth;lbImg.style.transition='';lbImg.style.transform=`translate(${end.x}px,${end.y}px)`}
    else setImg(end,false)};
  lbImg.alt=p.alt||p.title;
  lbImg.src=thumb.src;go();
  const full=new Image();full.onload=()=>{if(POSTERS[li]===p){lbImg.src=full.src}};full.src=p.image;
}
function openLB(i){lastFocus=document.activeElement;lb.hidden=false;requestAnimationFrame(()=>lb.classList.add('on'));show(i,hang.querySelector(`.poster[data-i="${i}"] img`));document.getElementById('lb-x').focus()}
function closeLB(){const t=hang.querySelector(`.poster[data-i="${li}"] img`);lb.classList.remove('on');
  if(t&&!still){const r=t.getBoundingClientRect(),w=parseFloat(lbImg.style.width),h=parseFloat(lbImg.style.height);lbImg.style.transform=`translate(${r.left}px,${r.top}px) scale(${r.width/w},${r.height/h})`;setTimeout(()=>lb.hidden=true,480)}else lb.hidden=true;
  lastFocus&&lastFocus.focus()}
document.getElementById('lb-x').onclick=closeLB;
document.getElementById('lb-prev').onclick=()=>show(li-1);
document.getElementById('lb-next').onclick=()=>show(li+1);
lb.addEventListener('click',e=>{if(e.target===lb)closeLB()});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')closeLB();if(e.key==='ArrowRight'){show(li+1);e.preventDefault()}if(e.key==='ArrowLeft'){show(li-1);e.preventDefault()}
  if(e.key==='Tab'){const f=[...lb.querySelectorAll('button')];const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){f[f.length-1].focus();e.preventDefault()}else if(!e.shiftKey&&i===f.length-1){f[0].focus();e.preventDefault()}}},true);
addEventListener('resize',()=>{if(!lb.hidden&&li>=0)setImg(fitRect(lbImg.naturalWidth,lbImg.naturalHeight),false)});

/* The camera: scrolling walks the wall */
const journey=document.getElementById('journey'),world=document.getElementById('world');
const frames=[...document.querySelectorAll('.frame')],N=frames.length;
const stopLinks=[...document.querySelectorAll('#stops a')];
let W=0,H=0,SEG=0;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function build(){
  W=innerWidth;H=innerHeight;
  flat=still||W<860||H<560;root.classList.toggle('flat',flat);root.classList.toggle('walk',!flat);
  journey.querySelectorAll('.snap').forEach(x=>x.remove());
  if(flat){journey.style.height='';return}
  SEG=H*1.45;journey.style.height=(H+SEG*(N-1))+'px';
  for(let k=0;k<N;k++){const m=document.createElement('div');m.className='snap';m.style.top=k*SEG+'px';journey.append(m)}
  frames.forEach((f,i)=>{f.style.left=SPOTS[i][0]*W+'px';f.style.top=SPOTS[i][1]*H+'px'});
  world.style.width=(Math.max(...SPOTS.map(p=>p[0]))+1.3)*W+'px';world.style.height=(Math.max(...SPOTS.map(p=>p[1]))+1.3)*H+'px';
}
const frameOf=()=>flat?0:Math.max(0,Math.min(N-1,(scrollY-journey.offsetTop)/SEG));
let fc=null,running=false,lastActive=-1;
function draw(f){
  let i=Math.min(N-2,Math.floor(f)),u=f-i;
  const e=ease(Math.max(0,Math.min(1,(u-.22)/.78)));
  const cx=SPOTS[i][0]+(SPOTS[i+1][0]-SPOTS[i][0])*e,cy=SPOTS[i][1]+(SPOTS[i+1][1]-SPOTS[i][1])*e;
  const z=1-.16*Math.sin(Math.PI*e);
  world.style.transform=`translate3d(${W/2}px,${H/2}px,0) scale(${z}) translate3d(${-(cx+.5)*W}px,${-(cy+.5)*H}px,0)`;
  const pos=i+e;
  frames.forEach((fr,k)=>fr.style.opacity=Math.max(.4,1-Math.abs(pos-k)*.8));
  return Math.round(pos);
}
function setActive(a){if(a!==lastActive){lastActive=a;stopLinks.forEach((l,k)=>k===a?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'))}}
function step(){const t=frameOf();if(fc===null)fc=t;fc+=(t-fc)*.085;if(Math.abs(t-fc)<.0006)fc=t;setActive(draw(fc));if(fc!==t)requestAnimationFrame(step);else running=false}
function render(){
  if(flat){let a=0;frames.forEach((f,i)=>{if(f.getBoundingClientRect().top<H*.5)a=i});setActive(a);return}
  if(!running){running=true;requestAnimationFrame(step)}
}
addEventListener('scroll',render,{passive:true});
function goTo(k){if(flat){frames[k].scrollIntoView({behavior:still?'auto':'smooth'});return}scrollTo({top:journey.offsetTop+k*SEG,behavior:still?'auto':'smooth'})}
stopLinks.forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();goTo(+a.dataset.k);history.replaceState(null,'',a.hash)}));
document.querySelectorAll('.ph-nav a[data-go]').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();goTo(+a.dataset.go);history.replaceState(null,'',a.hash)}));
addEventListener('keydown',ev=>{if(!lb.hidden||flat||ev.target.closest('input,textarea,select')||ev.altKey||ev.metaKey||ev.ctrlKey)return;
  if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){const f=frameOf();const k=ev.key==='ArrowRight'?Math.min(N-1,Math.floor(f+.05)+1):Math.max(0,Math.ceil(f-.05)-1);goTo(k);ev.preventDefault()}});
const hintEl=document.querySelector('.hint');
function setHint(){hintEl.innerHTML=(flat||!fine?'scroll to explore':'drag the notes, or scroll')+' <b>↓</b>'}
function relayout(){build();placeDesk();setHint();fc=null;render();setTimeout(()=>setFav(favI,false),60)}
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(relayout,150)});
build();placeDesk();setHint();render();
if(location.hash){const a=stopLinks.find(x=>x.hash===location.hash);if(a)setTimeout(()=>goTo(+a.dataset.k),50)}
/* landing: notes drop onto the wall one by one */
if(!still&&!flat){drags.forEach((d,i)=>{d.animate([{opacity:0,translate:'0 -40px'},{opacity:1,translate:'0 0'}],{duration:700,delay:120+i*140,easing:'cubic-bezier(.3,1.4,.5,1)',fill:'backwards'})})}
};
