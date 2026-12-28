import {setOverlayLock} from './overlay-lock.js';
import React from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import './base.css';
import PhaseTwo from './PhaseTwo.jsx';
import Header from './Header.jsx';
import './typography.css';
import {installExpertise} from './expertise.js';
import './responsive.css';
import './theme.css';

document.documentElement.classList.add('eg-boot','eg-intro');
document.body.classList.add('eg-home','eg-register-in-header');
flushSync(()=>createRoot(document.getElementById('eg-header-root')).render(<Header/>));
createRoot(document.getElementById('eg-mount')).render(<PhaseTwo/>);
// One continuous liquid mask for both reveals: the travelling bubble pulls
// a short neck from inside the real button, then the neck pinches away.
// There is no stationary seed, extra circle or cutout around either control.
const liquidEase=t=>{t=Math.max(0,Math.min(1,t));return t*t*t*(t*(t*6-15)+10)};
function drawLiquidNeck(path,p,ax,ay,x,y,rx,ry,buttonHeight){
 const dx=x-ax,dy=y-ay,d=Math.hypot(dx,dy);
 const release=1-liquidEase((p-.33)/.25);
 if(p<=0||p>=.58||d<.5||release<.005){path.setAttribute('d','');return;}
 const ux=dx/d,uy=dy/d,nx=-uy,ny=ux;
 const grow=liquidEase((p-.045)/.17),width=grow*release;
 const root=Math.min(13,buttonHeight*.36)*width;
 const tip=Math.min(17,Math.min(rx,ry)*.47)*width;
 const waist=Math.min(root,tip)*(.30+.42*release);
 const pt=(t,w)=>`${ax+dx*t+nx*w} ${ay+dy*t+ny*w}`;
 path.setAttribute('d',`M${pt(0,root)} C${pt(.18,root)} ${pt(.29,waist)} ${pt(.48,waist)} C${pt(.70,waist)} ${pt(.83,tip)} ${pt(1,tip)} L${pt(1,-tip)} C${pt(.83,-tip)} ${pt(.70,-waist)} ${pt(.48,-waist)} C${pt(.29,-waist)} ${pt(.18,-root)} ${pt(0,-root)} Z`);
}
// A restrained elongation along the travel vector gives the moving drop
// surface tension, then returns to the existing panel geometry without a jump.
function liquidStretch(p,dx,dy){
 const d=Math.hypot(dx,dy),u=d>0?dx/d:0,v=d>0?dy/d:1;
 const stretch=.19*liquidEase((p-.09)/.19)*(1-liquidEase((p-.39)/.25));
 return (x,y)=>{const along=x*u+y*v,across=-x*v+y*u;
  return [x+stretch*(along*u+across*v*.42),y+stretch*(along*v-across*u*.42)];};
}
// The homepage has one Register control, independent of the inherited floating modal.
{
 const actions=document.getElementById('h-actions'), toggle=document.getElementById('h-toggle');
 if(actions){
  const contact=document.createElement('div');contact.id='eg-header-contact';
  const phoneIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z"/></svg>';
  const mailIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>';
  contact.innerHTML='<a href="tel:+14162460024" aria-label="Contact office">'+phoneIcon+'<span>416-246-0024</span></a><a href="mailto:kevin@electricgroup.ca" aria-label="Email enquiries">'+mailIcon+'<span>kevin@electricgroup.ca</span></a>';
  const tools=document.createElement('div');tools.id='eg-header-tools';
  const theme=document.createElement('button');theme.id='eg-theme-toggle';theme.type='button';
  theme.innerHTML='<svg class="eg-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg><svg class="eg-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z"/></svg>';
  const syncTheme=()=>{const dark=document.documentElement.dataset.egTheme==='dark';theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');theme.title=dark?'Light mode':'Dark mode';};
  let themeFadeTimer=0;
  theme.addEventListener('click',()=>{
   const root=document.documentElement,next=root.dataset.egTheme==='dark'?'light':'dark';
   clearTimeout(themeFadeTimer);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    // Only theme changes should ease. Keep the existing scroll scheduler,
    // loader and video playback independent of this short transition.
    root.classList.add('eg-theme-fading');
    themeFadeTimer=setTimeout(()=>root.classList.remove('eg-theme-fading'),850);
   }else root.classList.remove('eg-theme-fading');
   root.dataset.egTheme=next;
   document.querySelector('meta[name="theme-color"]')?.setAttribute("content",next==="dark"?"#141414":"#EDEAED");
   try{localStorage.setItem('eg-theme',next)}catch{}
   syncTheme();
  });
  theme.addEventListener('pointermove',e=>{const r=theme.getBoundingClientRect();theme.style.setProperty('--eg-hover-x',(e.clientX-r.left)+'px');theme.style.setProperty('--eg-hover-y',(e.clientY-r.top)+'px');});
  syncTheme();tools.append(theme);actions.append(tools,contact);
  const register=document.createElement('button');
  register.type='button';register.id='eg-header-register';register.textContent='Register'; 
  register.setAttribute('aria-controls','eg-register-panel');register.setAttribute('aria-expanded','false');
  actions.prepend(register);
  const panel=document.createElement('div');
  panel.id='eg-register-panel';panel.setAttribute('role','region');panel.setAttribute('aria-label','Registration');
  panel.setAttribute('aria-hidden','true');panel.inert=true;
  panel.innerHTML='<div class="eg-register-material" aria-hidden="true"></div><div class="eg-register-message"><span>Registration</span><h2>Coming soon</h2><p>2027</p></div>';
  document.body.append(panel);
  panel.insertAdjacentHTML('afterbegin',`<svg class="eg-liquid-surface" aria-hidden="true"><defs><filter id="eg-water-filter" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="8" result="blur"/><feColorMatrix in="blur" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 24 -11"/></filter><mask id="eg-water-mask"><g fill="white" filter="url(#eg-water-filter)"><path class="eg-water-neck"/><path class="eg-water-drop"/></g></mask><linearGradient id="eg-water-glass" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="#08090e" stop-opacity=".43"/><stop offset=".45" stop-color="#060c17" stop-opacity=".34"/><stop offset="1" stop-color="#050a12" stop-opacity=".38"/></linearGradient></defs><g mask="url(#eg-water-mask)"><rect class="eg-water-animated-panel" width="100%" height="100%" fill="url(#eg-water-glass)"/></g></svg>`);
  const svg=panel.querySelector('svg'),water=svg.querySelector('.eg-water-drop'),neck=svg.querySelector('.eg-water-neck'),material=panel.querySelector('.eg-register-material'),message=panel.querySelector('.eg-register-message');
  let opened=false,frame=0,p=0,last=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*x*(x*(x*6-15)+10)},mix=(a,b,t)=>a+(b-a)*t;
  function draw(){
   const r=register.getBoundingClientRect(),W=innerWidth,H=innerHeight,cx=r.left+r.width/2;
   svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
   const grow=ease(p/.40),expand=ease((p-.36)/.64),wobble=Math.sin(expand*Math.PI*3)*Math.pow(1-expand,2)*grow;
   const half=Math.min(168,(W-30)/2),height=Math.max(35,Math.min(150,(H-r.bottom-35)/2));
   // A pill is much wider than it is tall. Size the first drop by its
   // height, and grow down from its lower edge, never out of its top.
   const seedX=Math.min(31,r.width*.30),seedY=Math.min(24,r.height*.68);
   const rx=mix(3,seedX,grow)+(half-seedX)*expand+3*wobble,ry=mix(3,seedY,grow)+(height-seedY)*expand-2*wobble;
   const endX=Math.max(half+15,Math.min(W-half-15,cx)),x=mix(cx,endX,expand);
   const anchorY=r.bottom-Math.min(6,r.height*.18);
   const dropTop=mix(r.bottom-9,r.bottom+13,ease((p-.10)/.44));
   const endTop=Math.min(r.top+r.height/2+82,H-2*height-12);
   const y=Math.min(mix(dropTop,endTop,expand)+ry,H-ry-12),n=2+3.8*expand,pts=[],stretch=liquidStretch(p,x-cx,y-anchorY);
   drawLiquidNeck(neck,p,cx,anchorY,x,y,rx,ry,r.height);
   for(let i=0;i<128;i++){const a=i*Math.PI*2/128,c=Math.cos(a),s=Math.sin(a),wave=1+.037*Math.sin(3*a+expand*5)*Math.sin(Math.PI*p)+.018*Math.cos(2*a)*wobble;
    const [ox,oy]=stretch(rx*Math.sign(c)*Math.pow(Math.abs(c),2/n)*wave,ry*Math.sign(s)*Math.pow(Math.abs(s),2/n)*wave);pts.push([x+ox,y+oy]);}
   let d=`M${(pts[127][0]+pts[0][0])/2} ${(pts[127][1]+pts[0][1])/2}`;
   for(let i=0;i<128;i++){const a=pts[i],b=pts[(i+1)%128];d+=` Q${a[0]} ${a[1]} ${(a[0]+b[0])/2} ${(a[1]+b[1])/2}`;}water.setAttribute('d',d+' Z');
   // Retain the liquid trajectory and blend into the reflective film only
   // once the registration surface is approaching its final dimensions.
   const glass=ease((p-.72)/.28);
   // The button itself supplies the original pill. The moving film stays
   // under the header with no stationary seed or pill-shaped knockout.
   svg.querySelector('.eg-water-animated-panel').style.opacity=String(1-glass);
   svg.style.visibility=p>0&&glass<1?'visible':'hidden';
   Object.assign(material.style,{left:(x-rx)+'px',top:(y-ry)+'px',width:rx*2+'px',height:ry*2+'px',opacity:glass});
   message.style.left=x+'px';message.style.top=y+'px';message.style.opacity=ease((p-.76)/.24);message.style.pointerEvents=opened&&p>.9?'auto':'none';
   panel.style.visibility=p>0?'visible':'hidden';panel.style.opacity=p>0?'1':'0';
  }
  function tick(now){const dt=last?Math.min(40,now-last):16;last=now;const target=opened?1:0;p=reduced.matches?target:opened?Math.min(1,p+dt/920):Math.max(0,p-dt/720);draw();if(p!==target)frame=requestAnimationFrame(tick);else{frame=0;last=0;if(!opened)setOverlayLock(panel,false);}}
  function setOpen(next){if(next===opened)return;if(next)setOverlayLock(panel,true);opened=next;register.setAttribute('aria-expanded',String(next));panel.setAttribute('aria-hidden',String(!next));panel.inert=!next;document.body.classList.toggle('eg-register-expanded',next);panel.classList.toggle('is-open',next);if(!frame)frame=requestAnimationFrame(tick);}
  register.addEventListener('click',()=>setOpen(!opened));
  addEventListener('resize',()=>{if(opened)draw();});
  document.addEventListener('pointerdown',e=>{
   if(opened&&!register.contains(e.target)&&!message.contains(e.target))setOpen(false);
  },true);
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&opened){e.preventDefault();setOpen(false);register.focus({preventScroll:true});}
  },true);
  const menu=document.getElementById('h-menu');
  menu?.addEventListener('toggle',()=>{if(menu.open)setOpen(false);});
 }
 for(const control of [toggle,document.getElementById('eg-header-register')]){
  if(!control)continue;
  control.addEventListener('pointermove',e=>{const r=control.getBoundingClientRect();control.style.setProperty('--eg-hover-x',`${e.clientX-r.left}px`);control.style.setProperty('--eg-hover-y',`${e.clientY-r.top}px`);});
 }
}



// Independent liquid navigation: no legacy full-screen menu or media timers.
{
 const toggle=document.getElementById('h-toggle'),menu=document.getElementById('h-menu');
 const panel=document.createElement('div');panel.id='eg-diagonal-menu';panel.inert=true;panel.setAttribute('aria-hidden','true');
 const sections=[['Our mission','Safety. Quality. Exceptional customer service.'],['What we offer','Electrical construction · Communications · Controls & automation · Maintenance · Lighting · Thermography'],['Service area','Greater Toronto Area and beyond.'],['Contact','Contact office · Email enquiries'],['News & testimonials','Client feedback and historical milestones'],['Employment','Career enquiries']];
 panel.innerHTML=`<svg class="eg-diagonal-surface" aria-hidden="true"><defs><filter id="eg-nav-goo" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 23 -10"/></filter><mask id="eg-nav-mask"><g fill="white" filter="url(#eg-nav-goo)"><path class="eg-nav-neck"/><path class="eg-nav-drop"/></g></mask><linearGradient id="eg-nav-glass" x2=".5" y2="1"><stop stop-color="#08090e" stop-opacity=".43"/><stop offset="1" stop-color="#050a12" stop-opacity=".38"/></linearGradient></defs><g mask="url(#eg-nav-mask)"><rect class="eg-nav-animated-panel" width="100%" height="100%" fill="url(#eg-nav-glass)"/></g></svg><div class="eg-diagonal-material" aria-hidden="true"></div><nav class="eg-diagonal-links" aria-label="Explore Electric Group">${sections.map(([label],i)=>`<button type="button" data-section="${i}"><span class="eg-nav-roll"><span>${label}</span><span aria-hidden="true">${label}</span></span><svg class="eg-link-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 12 L12 3 M6 3 H12 V9"/></svg></button>`).join('')}<div class="eg-diagonal-detail" hidden></div></nav>`;
 document.body.append(panel);const svg=panel.querySelector('svg'),drop=panel.querySelector('.eg-nav-drop'),neck=panel.querySelector('.eg-nav-neck'),material=panel.querySelector('.eg-diagonal-material'),links=panel.querySelector('nav'),detail=panel.querySelector('.eg-diagonal-detail');
 // The travelling liquid is its own, non-interactive layer directly below
 // the header. No circular knockout is needed: the original icon and its
 // click light are naturally painted above the continuous moving surface.
 document.body.insertBefore(svg,panel);

 const matchNavType=()=>{const ref=document.querySelector('#h-links a .button-text')||document.querySelector('#h-links a');if(!ref)return;const cs=getComputedStyle(ref);for(const prop of ['fontFamily','fontSize','fontWeight','letterSpacing','lineHeight','fontStyle'])links.style[prop]=cs[prop];};matchNavType();document.fonts?.ready.then(matchNavType);addEventListener('resize',matchNavType);
 toggle.setAttribute('aria-controls',panel.id);toggle.setAttribute('aria-expanded','false');
 // A light pass belongs inside the real circular control, not in the
 // oversized SVG mask. It fades naturally and can never paint a second rim.
 const clickLight=document.createElement('span');clickLight.className='eg-menu-click-light';clickLight.setAttribute('aria-hidden','true');toggle.append(clickLight);
 let lightAnimation=null;
 function illuminateMenu(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!clickLight.animate)return;
  const current=Number(getComputedStyle(clickLight).opacity)||0;
  lightAnimation?.cancel();
  lightAnimation=clickLight.animate([{opacity:current},{opacity:1,offset:.22},{opacity:.62,offset:.48},{opacity:0}],{duration:820,easing:'ease-in-out',fill:'none'});
 }

 let p=0,target=0,raf=0,last=0;const compact=matchMedia('(max-width: 600px), (max-height: 480px)');const reduced=matchMedia('(prefers-reduced-motion: reduce)');const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(x*(x*6-15)+10)},mix=(a,b,t)=>a+(b-a)*t;
 const overlapSelector='#h-links a,#eg-header-contact,#eg-header-register,#eg-header-tools,.eg-hero .eg-content > *, .eg-hero .eg-scroll-cue,.eg-hero-licence,.eg-hero-copyright,.eg-center-panel .eg-reel-heading,.eg-center-panel .eg-outlook-content,.eg-editorial-top,.eg-editorial-services,.eg-editorial-aside,.eg-editorial-values,.eg-site-footer .eg-footer-content';
 function updateMenuOverlap(left,top,right,bottom,active){
  document.querySelectorAll(overlapSelector).forEach(el=>{
   if(el.contains(toggle))return;
   const r=el.getBoundingClientRect();
   const hit=active&&r.width>0&&r.height>0&&r.right>left-6&&r.left<right+6&&r.bottom>top-6&&r.top<bottom+6;
   el.classList.toggle('eg-menu-overlapped',hit);
  });
 }
 function draw(){const r=toggle.getBoundingClientRect(),W=innerWidth,H=innerHeight,x=r.left+r.width/2,y=r.top+r.height/2;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);const small=compact.matches,edge=small?12:16,side=small?12:16,vertical=small?10:14;
  const rw=Math.max(0,Math.min(small?Math.max(82,Math.min(105,W*.25)):145,(W-2*edge)/2));
  // Measure the actual compact link stack at its final width; very short
  // landscape windows can scroll the links inside the liquid surface.
  links.style.width=Math.max(0,rw*2-2*side)+'px';
  const rh=small?Math.max(0,Math.min((links.scrollHeight+2*vertical)/2,(H-r.bottom-2*edge)/2)):Math.max(35,Math.min((links.scrollHeight+28)/2,(H-r.bottom-40)/2));
  const g=ease(p/.42),e=ease((p-.35)/.65),f=ease(p/.75),rx=mix(2,30,g)+(rw-30)*e,ry=mix(2,28,g)+(rh-28)*e,endX=Math.max(rw+edge,Math.min(W-rw-edge,x-rw+18)),endY=Math.min(H-rh-(small?edge:12),r.bottom+(small?edge:24)+rh),cx=x-35*f+(endX-x+35)*e,cy=y+47*f+(endY-y-47)*e,n=2+4*e,pts=[],stretch=liquidStretch(p,cx-x,cy-y);
  drawLiquidNeck(neck,p,x,y,cx,cy,rx,ry,r.height);
  for(let i=0;i<96;i++){let a=i*Math.PI/48,c=Math.cos(a),s=Math.sin(a),v=1+.029*Math.sin(3*a+e*5)*Math.sin(Math.PI*p);
   const [ox,oy]=stretch(rx*Math.sign(c)*Math.pow(Math.abs(c),2/n)*v,ry*Math.sign(s)*Math.pow(Math.abs(s),2/n)*v);pts.push([cx+ox,cy+oy]);}let d=`M${(pts[95][0]+pts[0][0])/2} ${(pts[95][1]+pts[0][1])/2}`;for(let i=0;i<96;i++){let a=pts[i],b=pts[(i+1)%96];d+=` Q${a[0]} ${a[1]} ${(a[0]+b[0])/2} ${(a[1]+b[1])/2}`;}drop.setAttribute('d',d+'Z');
  // Purely decorative: retain the original liquid opening, then blend into
  // a transparent glass rim at the existing menu geometry.
  const glass=ease((p-.72)/.28);
  svg.style.opacity=String(1-glass);
  svg.style.visibility=p>0&&glass<1?'visible':'hidden';
  Object.assign(material.style,{left:(cx-rx)+'px',top:(cy-ry)+'px',width:rx*2+'px',height:ry*2+'px',opacity:glass});
  Object.assign(links.style,{left:(endX-rw+side)+'px',top:(endY-rh+vertical)+'px',width:Math.max(0,rw*2-2*side)+'px',maxHeight:Math.max(0,rh*2-2*vertical)+'px',opacity:ease((p-.76)/.24),pointerEvents:target&&p>.95?'auto':'none'});updateMenuOverlap(endX-rw,endY-rh,endX+rw,endY+rh,!!target||p>0);panel.style.visibility=p>0?'visible':'hidden';}
 function tick(now){const dt=last?Math.min(40,now-last):16;last=now;p=reduced.matches?target:target>p?Math.min(target,p+dt/920):Math.max(target,p-dt/720);draw();if(p!==target)raf=requestAnimationFrame(tick);else{raf=0;last=0;if(!target){document.body.classList.remove('eg-diagonal-visible');setOverlayLock(panel,false);}}}
 function setOpen(v){if(v){document.body.classList.add('eg-diagonal-visible');setOverlayLock(panel,true,{pauseFilms:false});}target=v?1:0;menu.open=false;toggle.setAttribute('aria-expanded',String(!!target));panel.inert=!target;panel.setAttribute('aria-hidden',String(!target));document.body.classList.toggle('eg-diagonal-open',!!target);if(!target){detail.hidden=true;links.querySelectorAll('button').forEach(b=>b.setAttribute('aria-expanded','false'));}if(!raf)raf=requestAnimationFrame(tick);}
 document.addEventListener('click',ev=>{if(toggle.contains(ev.target)){ev.preventDefault();ev.stopImmediatePropagation();illuminateMenu();setOpen(!target);}},true);
 document.addEventListener('pointerdown',ev=>{if(target&&!toggle.contains(ev.target)&&!links.contains(ev.target))setOpen(false);},true);
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&target){ev.preventDefault();setOpen(false);toggle.focus({preventScroll:true});}},true);
 // Open a matching homepage window for every dropdown item.
 links.querySelectorAll('button').forEach(b=>{
  const openWindow=installExpertise(b,['story','offer','area','contact','testimonials','employment'][Number(b.dataset.section)],toggle);
  b.addEventListener('click',()=>{setOpen(false);openWindow();});
 });
 links.addEventListener('pointermove',ev=>{const r=links.getBoundingClientRect();links.style.setProperty('--eg-hover-x',`${ev.clientX-r.left}px`);links.style.setProperty('--eg-hover-y',`${ev.clientY-r.top}px`);});
 addEventListener('resize',()=>{if(p)draw();});draw();
}

{
 document.querySelectorAll('#h-links a').forEach(a=>{
  const expertise=a.textContent.toLowerCase().includes('expertise');
  const openWindow=installExpertise(a,expertise?'expertise':'story');
  a.addEventListener('click',e=>{e.preventDefault();openWindow();});
 });
 const skip=document.querySelector('.skip-link');if(skip){skip.href='#eg-heading';skip.addEventListener('click',e=>{e.preventDefault();document.getElementById('eg-heading')?.focus({preventScroll:true})});}
}

// Shared cursor-following neutral illumination for interactive controls.
{
 const selector='#h-toggle,#eg-header-register,#eg-theme-toggle,.eg-editorial-top a,.eg-footer-cta';
 document.addEventListener('pointermove',e=>{const el=e.target.closest?.(selector);if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--eg-hover-x',`${e.clientX-r.left}px`);el.style.setProperty('--eg-hover-y',`${e.clientY-r.top}px`);},{passive:true});
}
