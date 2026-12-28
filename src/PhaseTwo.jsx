import LightChapters from './LightChapters.jsx';
import {installMotion,usesFlowReel,reelTravelFactor} from './motion.js';
import React,{useEffect,useLayoutEffect,useState,useRef} from 'react';
import './phase-two.css';
import './loader-cube.css';
const asset=name=>`${import.meta.env.BASE_URL}eg/${name}`;
// Select one native video rendition at page entry. Keeping the source fixed
// during scroll avoids decoder swaps and black frames when Safari's chrome moves.
const heroPortrait=matchMedia('(max-aspect-ratio: 3/4)').matches;
const heroMedia=heroPortrait?'toronto-continuous-mobile.mp4':'toronto-continuous-desktop.mp4';
const heroPoster=heroPortrait?'toronto-continuous-mobile.webp':'toronto-continuous-desktop.webp';
function EnergizedLogo({active}){
 const image=useRef(null),canvas=useRef(null);
 useEffect(()=>{
  if(!active||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const img=image.current,c=canvas.current,ctx=c.getContext('2d');let frame=0,sleep=0,points=[],particles=[],flash=null,next=0,last=0,w=0,h=0;const hero=c.closest('.eg-hero'),touch=matchMedia('(hover: none) and (pointer: coarse)');
  function resize(){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;c.width=Math.round(w*d);c.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);particles=[];}
  function sample(){if(!img.naturalWidth)return;const a=document.createElement('canvas');a.width=100;a.height=100;const x=a.getContext('2d');x.drawImage(img,0,0,100,100);const data=x.getImageData(0,0,100,100).data;points=[];const alpha=(i,j)=>data[(j*100+i)*4+3];for(let j=1;j<99;j++)for(let i=1;i<99;i++)if(alpha(i,j)>180&&(alpha(i+1,j)<80||alpha(i-1,j)<80||alpha(i,j+1)<80||alpha(i,j-1)<80))points.push([i/100,j/100]);}
  resize();sample();img.addEventListener('load',sample);const observer=new ResizeObserver(resize);observer.observe(c);
  function tick(t){if(hero?.classList.contains('eg-covered')||hero?.classList.contains('eg-logo-obscured')||document.hidden){sleep=setTimeout(()=>{frame=requestAnimationFrame(tick);},100);return;}if(touch.matches&&t-last<33){frame=requestAnimationFrame(tick);return;}const dt=Math.min(2,(t-last)/16.67||1);last=t;ctx.clearRect(0,0,w,h);if(!next)next=t+900;if(t>=next&&points.length){const r=img.getBoundingClientRect(),b=c.getBoundingClientRect(),p=points[Math.floor(Math.random()*points.length)],x=r.left-b.left+p[0]*r.width,y=r.top-b.top+p[1]*r.height;flash={x,y,life:1};for(let i=0;i<12;i++){const angle=Math.random()*Math.PI*2,speed=.5+Math.random()*2.5;particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1,decay:.018+Math.random()*.025});}next=t+1500+Math.random()*2500;}
  ctx.globalCompositeOperation='lighter';if(flash&&flash.life>0){const {x,y,life}=flash,g=ctx.createRadialGradient(x,y,0,x,y,12);g.addColorStop(0,`rgba(255,250,210,${life})`);g.addColorStop(.25,`rgba(255,185,45,${life*.65})`);g.addColorStop(1,'rgba(255,130,0,0)');ctx.fillStyle=g;ctx.fillRect(x-12,y-12,24,24);flash.life-=.13*dt;}
  particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.075*dt;p.life-=p.decay*dt;const a=Math.max(0,p.life);ctx.shadowColor='#ff9e22';ctx.shadowBlur=5;ctx.strokeStyle=`rgba(255,${Math.round(145+100*a)},${Math.round(25+180*a)},${a})`;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*3,p.y-p.vy*3);ctx.stroke();}ctx.shadowBlur=0;ctx.globalCompositeOperation='source-over';frame=requestAnimationFrame(tick);}
  frame=requestAnimationFrame(tick);return()=>{clearTimeout(sleep);cancelAnimationFrame(frame);observer.disconnect();img.removeEventListener('load',sample);ctx.clearRect(0,0,w,h);};
 },[active]);
 return <div className="eg-energized-logo"><img ref={image} className="eg-static-mark" src={asset('favicon-transparent.png')} alt="Electric Group"/><canvas ref={canvas} aria-hidden="true"/></div>;
}
const electricityDemand={startYear:2026,endYear:2050,startTWh:152,endTWh:250};
const electricityGrowth=(electricityDemand.endTWh-electricityDemand.startTWh)/electricityDemand.startTWh*100;
function ElectricityOutlook(){
 const {startYear,endYear,startTWh,endTWh}=electricityDemand;
 const growth=electricityGrowth.toFixed(1);
 return <div className="eg-outlook-content">
  <div className="eg-outlook-copy">
   <p className="eg-outlook-kicker">2026 ONTARIO ELECTRICITY OUTLOOK</p>
   <h2>Built for a world<br className="eg-outlook-break"/> that needs <em>more power.</em></h2>
   <p className="eg-outlook-intro">From electrical infrastructure to connected systems, we're building for Ontario's next chapter.</p>
  </div>
  <div className="eg-outlook-glass">
   <div className="eg-outlook-charthead"><span>Ontario net electricity demand</span><span>{startYear}–{endYear}</span></div>
   <div className="eg-outlook-stat"><strong aria-label={growth+" percent"}><span className="eg-outlook-value" data-eg-count={electricityGrowth} data-eg-decimals="1">{growth}</span><span className="eg-outlook-percent">%</span></strong><span>Projected demand growth<br/>by {endYear}</span></div>
   <div className="eg-outlook-chart" role="img" aria-label={`IESO reference forecast: Ontario annual electricity demand, ${startTWh} terawatt-hours in ${startYear} and ${endTWh} terawatt-hours in ${endYear}.`}>
    <div className="eg-outlook-datarow"><span>{startYear}</span><strong><span data-eg-count={startTWh}>{startTWh}</span> <small>TWh</small></strong></div>
    <div className="eg-outlook-track"><div className="eg-outlook-fill eg-outlook-base" style={{width:`${startTWh/endTWh*100}%`}}/></div>
    <div className="eg-outlook-datarow"><span>{endYear}</span><strong><span data-eg-count={endTWh}>{endTWh}</span> <small>TWh</small></strong></div>
    <div className="eg-outlook-track"><div className="eg-outlook-fill eg-outlook-future"/></div>
   </div>
   <div className="eg-outlook-source"><span>Reference scenario · Forecast</span><a href="https://ieso.ca/en/~/media/Files/IESO/Document-Library/planning-forecasts/apo/2026/2026-Annual-Planning-Outlook.pdf#page=18" target="_blank" rel="noopener noreferrer">IESO 2026 outlook</a></div>
  </div>
  <div className="eg-combined-details"><div><small>INDUSTRIES WE SERVE</small><p>Manufacturing · Healthcare · Construction · Food &amp; beverage · OEM · Property management</p></div><div><small>COMING TO YOU</small><p>Markham · Toronto · GTA &amp; beyond</p></div></div>
 </div>
}
const industrySectors=[
 ['Food & beverage','Production facilities'],
 ['Manufacturing','Industrial operations'],
 ['Healthcare','Healthcare facilities'],
 ['Construction','Building projects'],
 ['Equipment manufacturers','OEM systems'],
 ['Property management','Building systems']
];
function IndustriesSlide(){
 return <div className="eg-outlook-content eg-industry-content">
  <div className="eg-outlook-copy">
   <p className="eg-outlook-kicker">OUR EXPERTISE</p>
   <h2>Industries <em>we serve.</em></h2>
   <p className="eg-outlook-intro">Electrical, communications and controls expertise for the systems that keep businesses moving.</p>
  </div>
  <div className="eg-outlook-glass eg-industry-glass">
   <div className="eg-outlook-charthead"><span>Our industries</span></div>
   <div className="eg-industry-matrix">{industrySectors.map(([name,detail])=><div className="eg-industry-cell" key={name}><strong>{name}</strong><span>{detail}</span></div>)}</div>
   <div className="eg-outlook-source"><span>Design · Installation · Maintenance</span></div>
  </div>
 </div>
}
function ServiceAreaSlide(){
 return <div className="eg-outlook-content eg-service-area-content">
  <div className="eg-outlook-copy">
   <p className="eg-outlook-kicker">OUR SERVICE AREA</p>
   <h2>Coming <em>to you.</em></h2>
   <p className="eg-outlook-intro">On-site service and technical expertise for businesses and projects across the Greater Toronto Area and beyond.</p>
  </div>
  <div className="eg-outlook-glass eg-service-area-glass">
   <div className="eg-outlook-charthead"><span>Where we work</span><span>Ontario, Canada</span></div>
   <div className="eg-service-area-title">GTA <em>&amp; beyond.</em></div>
   <div className="eg-service-locations">
    <div><strong>Markham</strong><span>166 Torbay Road</span></div>
    <div><strong>Toronto</strong><span>100 St Regis Crescent</span></div>
   </div>
   <div className="eg-outlook-source eg-service-area-footer"><span>On-site service &amp; project support</span><a href="https://www.electricgroup.ca/contactus.html" target="_blank" rel="noopener noreferrer">Contact us</a></div>
  </div>
 </div>
}

// The alpha-bearing loop is foreground artwork only. Keeping it separate
// from the film preserves the continuous Toronto loader-to-hero playback.
function LoaderCube({released}){
 const [ready,setReady]=useState(false);
 if(released)return null;
 const mobile=matchMedia('(max-width:759px), (hover:none) and (pointer:coarse)').matches;
 const poster=asset(mobile?'loader-cube-mobile-poster.webp':'loader-cube-poster.webp');
 return <div className={'eg-loader-cube'+(ready?' is-ready':'')} style={ready?undefined:{backgroundImage:'url('+poster+')'}} aria-hidden="true">
  <picture>
   <source media="(prefers-reduced-motion: reduce)" srcSet={poster}/>
   <img src={asset(mobile?'loader-cube-mobile.webp':'loader-cube.webp')} alt="" width={832} height={832} loading="eager" fetchPriority="auto" decoding="async" onLoad={()=>setReady(true)}/>
  </picture>
 </div>;
}
export default function PhaseTwo(){
 const [progress,setProgress]=useState(1);
 const film=useRef(null);
 const loaderRef=useRef(null);
 const [finished,setFinished]=useState(false);
 const [loaderReleased,setLoaderReleased]=useState(false);
 // Begin with the desktop film filling the loader's viewport, then
 // settle the same video surface into its normal rounded aperture.
 useLayoutEffect(()=>{
  const root=document.documentElement;
  const frame=film.current?.closest('.eg-film-frame');
  const hero=frame?.closest('.eg-hero');
  const measure=()=>{
   if(!frame||!hero||!root.classList.contains('eg-intro'))return;
   const box=hero.getBoundingClientRect(),w=frame.offsetWidth,h=frame.offsetHeight;
   if(!w||!h)return;
   const vw=root.clientWidth,vh=window.innerHeight;
   const dx=vw/2-(box.left+frame.offsetLeft+w/2);
   const dy=vh/2-(box.top+frame.offsetTop+h/2);
   frame.style.setProperty('--eg-intro-x',dx+'px');
   frame.style.setProperty('--eg-intro-y',dy+'px');
   frame.style.setProperty('--eg-intro-sx',String(vw/w));
   frame.style.setProperty('--eg-intro-sy',String(vh/h));
  };
  window.scrollTo({top:0,left:0,behavior:'instant'});
  measure();
  root.classList.remove('eg-boot');
  window.addEventListener('resize',measure,{passive:true});
  const stop=()=>window.removeEventListener('resize',measure);
  document.addEventListener('eg-intro-ready',stop,{once:true});
  return()=>{stop();document.removeEventListener('eg-intro-ready',stop);};
 },[]);
 useEffect(()=>installMotion(),[]);
 // Measure the visible signature, not the full-screen video overlay.
 useLayoutEffect(()=>{
  const signature=loaderRef.current?.querySelector('.eg-signature');
  const groups=[...document.querySelectorAll('#h-links,#eg-header-contact')];
  if(!signature||!groups.length)return;
  let frame=0;
  const clear=el=>{if(el.classList.contains('eg-loader-collision')){el.classList.remove('eg-loader-collision');el.classList.add('eg-loader-cleared');}};
  const tick=()=>{
   const intro=document.documentElement.classList.contains('eg-intro');
   const visible=intro&&Number(getComputedStyle(signature).opacity)>.03&&Number(getComputedStyle(signature.parentElement).opacity)>.03;
   const b=signature.getBoundingClientRect();
   for(const el of groups){
    const a=el.getBoundingClientRect();
    const hit=visible&&a.width>0&&a.height>0&&a.left<b.right+8&&a.right>b.left-8&&a.top<b.bottom+8&&a.bottom>b.top-8;
    if(hit){el.classList.remove('eg-loader-cleared');el.classList.add('eg-loader-collision');}else clear(el);
   }
   if(intro)frame=requestAnimationFrame(tick);
  };
  tick();
  return()=>{cancelAnimationFrame(frame);for(const el of groups)el.classList.remove('eg-loader-collision','eg-loader-cleared');};
 },[]);
 // Restore the early parent-opacity reveal: begin at 70% instead of 80%.
 const navEarly=progress>=70;
 useLayoutEffect(()=>{
  if(!navEarly)return;
  const html=document.documentElement;
  html.classList.add('eg-nav-reveal','eg-nav-ready');
 },[navEarly]);
 // The loader now contains only foreground UI. The same visible hero video
 // continues underneath, so revealing the hero never changes media or seeks.
 useLayoutEffect(()=>{
  if(!finished)return;
  const loader=loaderRef.current,html=document.documentElement;
  let released=false;
  const release=()=>{
   if(released)return;
   released=true;
   window.scrollTo({top:0,left:0,behavior:'instant'});
   html.classList.remove('eg-intro');
   document.dispatchEvent(new Event('eg-intro-ready'));
   setLoaderReleased(true);
  };
  const onEnd=e=>{if(e.target===loader&&e.animationName==='eg-loader-handoff')release();};
  loader?.addEventListener('animationend',onEnd);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t=setTimeout(release,reduced?0:1050);
  return()=>{clearTimeout(t);loader?.removeEventListener('animationend',onEnd);};
 },[finished]);
 useEffect(()=>{const video=film.current;let frame=0,start=null,disposed=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const deadline=performance.now()+2500;let lastProgress=1;video.muted=true;video.defaultMuted=true;video.play().catch(()=>{});const tick=now=>{if(disposed)return;if(start===null&&(reduced||video.currentTime>0.05||now>=deadline))start=now;const p=start===null?1:Math.min(100,Math.max(1,Math.floor((now-start)/60)));if(p!==lastProgress){lastProgress=p;setProgress(p);}if(p<100)frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);return()=>{disposed=true;cancelAnimationFrame(frame)}},[]);
 useEffect(()=>{if(progress===100){const t=setTimeout(()=>setFinished(true),matchMedia('(prefers-reduced-motion: reduce)').matches?0:380);return()=>clearTimeout(t)}},[progress]);
 return <div className={"eg-phase "+(finished?"eg-arriving":"eg-awaiting")}><div ref={loaderRef} className={'eg-loader '+(finished?'eg-loader-out':'')} aria-hidden={finished}><div className={'eg-signature '+(progress===100?'eg-signature-ready':'')}><div className="eg-cube-progress" role="progressbar" aria-label="Website introduction" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><LoaderCube released={loaderReleased}/><div className="eg-cube-readout"><div className="eg-signature-number">{String(progress).padStart(2,'0')}<small>%</small></div><div className="eg-signature-status">{progress<30?'INITIALIZING':progress<70?'ENERGIZING':progress<100?'CONNECTING':'SYSTEM READY'}</div></div></div><div className="eg-signature-company">ELECTRIC GROUP <small>LTD.</small></div><div className="eg-signature-tagline">Powering what comes next.</div><div className="eg-signature-line"/><div className="eg-signature-foot">ELECTRICAL <b>•</b> COMMUNICATIONS <b>•</b> CONTROLS</div></div></div><div className="eg-stage"><div className="eg-center-pin"><section className="eg-hero" id="eg-top" aria-labelledby="eg-heading"><div className="eg-film-frame"><div className="eg-film-layer"><div className="eg-bg"/><video ref={film} className="eg-footage eg-hero-film" autoPlay muted loop playsInline preload="auto" poster={asset(heroPoster)} src={asset(heroMedia)} aria-hidden="true"/><div className="eg-shade"/></div></div><div className="eg-content"><EnergizedLogo active={finished}/><div className="eg-kicker">ELECTRIC GROUP LTD. / EST. 2004</div><h1 id="eg-heading" tabIndex={-1}>Powering <span className="eg-headline-energy">what comes next.</span></h1><p className="eg-service-line"><span>Electrical</span><span>Communications</span><span>Controls</span></p></div><div className="eg-hero-licence"><span>Electrical contractor licence</span><span>ECRA/ESA licence: 7003402</span></div><div className="eg-hero-copyright"><span>© {new Date().getFullYear()} Electric Group Ltd. &amp; Jsolutions.</span><span>All rights reserved.</span></div><a className="eg-scroll-cue" href="#eg-next" aria-label="Scroll to the next section" onClick={e=>{e.preventDefault();if(e.currentTarget.closest('.eg-reel-end')){document.getElementById('eg-light')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}const next=document.getElementById('eg-next');next?.focus({preventScroll:true});const behavior=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';if(usesFlowReel()){next?.scrollIntoView({behavior,block:'start'});return;}window.scrollTo({top:(document.querySelector('.eg-stage').offsetHeight-(document.querySelector('.eg-center-pin')?.offsetHeight||innerHeight))*(.20/reelTravelFactor),behavior});}}><span className="eg-scroll-down-label">SCROLL TO EXPLORE</span><span className="eg-scroll-up-label">CONTINUE EXPLORING</span><span className="eg-scroll-tracer" aria-hidden="true"/></a><section className="eg-center-panel" id="eg-next" tabIndex={-1} aria-labelledby="eg-next-heading"><div className="eg-aperture-matte" aria-hidden="true"/><div className="eg-mobile-bulb" aria-hidden="true"><img className="eg-mobile-bulb-draft" src={asset('reel-bulb-draft.svg')} alt=""/><div className="eg-bulb-sprite-window"><img className="eg-bulb-sprite" src={asset('reel-bulb-draw.png')} alt=""/></div><img className="eg-mobile-bulb-pulse" src={asset('reel-bulb-pulse.svg')} alt=""/></div><svg className="eg-reel-bulb" viewBox="0 0 160 144" fill="none" aria-hidden="true" focusable="false"><g className="eg-bulb-construction"><circle pathLength="100" cx="80" cy="47" r="38"/><circle pathLength="100" cx="80" cy="47" r="44" strokeDasharray="2 4"/><path pathLength="100" d="M80 -5 V139 M28 47 H132 M36 10 H22 V95 H36 M18 10 H26 M18 95 H26 M42 4 V-2 M118 4 V-2 M42 0 H118 M38 4 L46 -4 M114 4 L122 -4 M18 14 L26 6 M18 99 L26 91 M122 95 H137 V122 H110 M132 95 H142 M132 122 H142"/><path pathLength="100" d="M76 47 H84 M80 43 V51 M76 10 H84 M76 95 H84"/><g className="eg-bulb-draft-labels"><text x="80" y="-5" textAnchor="middle">Ø</text><text x="17" y="55" textAnchor="middle" transform="rotate(-90 17 55)">PROFILE</text><text x="140" y="110" textAnchor="middle" transform="rotate(-90 140 110)">BASE</text></g></g><path className="eg-bulb-line" pathLength="100" d="M8 132 C24 132 36 122 50 122 H92 Q103 122 103 114 Q103 108 95 108 H65 Q57 108 57 101 Q57 95 65 95 H96 C96 81 118 72 118 47 C118 25 101 10 80 10 C59 10 42 25 42 47 C42 72 64 81 64 95 L73 95 L73 64 L64 54 Q61 49 66 48 L80 58 L94 48 Q99 49 96 54 L87 64 V88"/><path className="eg-bulb-pulse" pathLength="100" d="M8 132 C24 132 36 122 50 122 H92 Q103 122 103 114 Q103 108 95 108 H65 Q57 108 57 101 Q57 95 65 95 H96 C96 81 118 72 118 47 C118 25 101 10 80 10 C59 10 42 25 42 47 C42 72 64 81 64 95 L73 95 L73 64 L64 54 Q61 49 66 48 L80 58 L94 48 Q99 49 96 54 L87 64 V88"/><path className="eg-bulb-rays" d="M25 18 L18 11 M135 18 L142 11 M20 48 H10 M140 48 H150"/></svg><h2 id="eg-next-heading" className="eg-reel-heading"><span className="eg-reel-heading-line"><span>Powering possibilities.</span></span><span className="eg-reel-heading-line"><span><em>Connecting the future.</em></span></span></h2><figure className="eg-project-rise eg-outlook-slide" aria-label="Ontario electrical infrastructure outlook"><video className="eg-project-film" muted loop playsInline preload="none" poster={asset('statistics-construction.webp')} src={asset('statistics-construction.mp4')} aria-hidden="true"/><img className="eg-outlook-poster" src={asset('statistics-construction.webp')} alt="" aria-hidden="true"/><div className="eg-outlook-shade" aria-hidden="true"/><ElectricityOutlook/></figure></section></section></div></div><LightChapters/></div>
}
