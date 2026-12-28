import {isOverlayLocked,isPagePlaybackPaused} from './overlay-lock.js';
// Only the user's reduced-motion preference uses the non-animated layout.
// Small and short windows keep exactly the same pinned scroll choreography.
export const usesFlowReel=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// Match the shortened pinned travel in responsive.css. Using the original
// distance scale keeps all choreography before the fully focused outlook intact.
export const reelTravelFactor=.59;
// One frame scheduler for all homepage scroll-linked effects.
export function installMotion(){
 const hero=document.querySelector('.eg-hero'), stage=document.querySelector('.eg-stage'), header=document.querySelector('#h'); if(!hero||!stage)return ()=>{};
 const cue=hero.querySelector('.eg-scroll-cue');
 let atEnd=false;
 const panel=document.querySelector('.eg-center-panel'), projects=[...panel.querySelectorAll('.eg-project-rise')]; const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const mobile=matchMedia("(hover: none) and (pointer: coarse)");
 const pin=stage.querySelector('.eg-center-pin');
 const matte=panel.querySelector('.eg-aperture-matte');
 const mobileBulb=panel.querySelector('.eg-mobile-bulb');
 const bulbSprite=mobileBulb?.querySelector('.eg-bulb-sprite');
 const bulbPulse=mobileBulb?.querySelector('.eg-mobile-bulb-pulse');
 const headingLines=[...panel.querySelectorAll('.eg-reel-heading-line>span')];
 const supportsNativeTimeline=typeof CSS!=='undefined'&&CSS.supports('animation-timeline:scroll(root block)')&&CSS.supports('animation-range:0px 100px');
 const nativeReel=()=>mobile.matches&&!reduced.matches&&supportsNativeTimeline;
 let heroMostlyCovered=false, nativeActive=false, nativeNavActive=false, stageInView=true;
 const stageObserver=new IntersectionObserver(([entry])=>{stageInView=entry.isIntersecting;queue();});stageObserver.observe(stage);
 const reelHeading=panel.querySelector('.eg-reel-heading'), reelBulb=panel.querySelector('.eg-reel-bulb');
 let geometryDirty=true, geometry=null;
 function invalidateGeometry(){geometryDirty=true;queue();}
 function resetDeviceMode(){
  for(const el of [header,progressBadge,reelHeading,reelBulb,mobileBulb,...headingLines])if(el){for(const key of ['--eg-nav-exit','--eg-nav-position','--eg-reel-line-one','--eg-reel-line-two','--eg-reel-type-clear',...(el===mobileBulb||headingLines.includes(el)?['opacity','transform']:[])])el.style.removeProperty(key);cache.delete(el);}
  heroMostlyCovered=false;hero.classList.remove('eg-logo-obscured');
  invalidateGeometry();
 }
 const cache=new WeakMap();
 function css(el,key,value){value=String(value);let m=cache.get(el);if(!m){m=new Map();cache.set(el,m);}if(m.get(key)!==value){m.set(key,value);el.style.setProperty(key,value);}}
 const clamp=x=>Math.max(0,Math.min(1,x));
 // Small non-interactive page position indicator. Its ring uses the entire
 // document's scroll range, not just the pinned outlook reel.
 const progressBadge=document.createElement('div');
 progressBadge.className='eg-scroll-progress';
 progressBadge.setAttribute('role','progressbar');
 progressBadge.setAttribute('aria-label','Page scroll progress');
 progressBadge.setAttribute('aria-valuemin','0');
 progressBadge.setAttribute('aria-valuemax','100');
 progressBadge.setAttribute('aria-valuenow','0');
 progressBadge.setAttribute('aria-hidden','true');
 progressBadge.innerHTML='<svg viewBox="0 0 44 44" aria-hidden="true"><circle class="eg-scroll-ring-track" cx="22" cy="22" r="18.5"/><circle class="eg-scroll-ring-fill" cx="22" cy="22" r="18.5" pathLength="100"/></svg><span aria-hidden="true">0%</span>';
 document.body.append(progressBadge);
 const progressLabel=progressBadge.querySelector('span');
 const lightChapter=document.querySelector('.eg-light-chapters');
 const pageFooter=document.querySelector('.eg-site-footer');
 const whiteChapter=document.querySelector('.eg-white-chapter');
 const footerVisibility=new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('eg-footer-offscreen',!entry.isIntersecting);
 });
 if(pageFooter)footerVisibility.observe(pageFooter);
 let progressLastY=scrollY,progressLastValue=-1,progressLastExact='',progressLastVisible=false,progressOnLight=false,progressIdleTimer=0;
 function updateScrollProgress(){
  const available=Math.max(0,(mobile.matches&&geometry?geometry.pageHeight:document.scrollingElement.scrollHeight)-innerHeight);
  const value=available?clamp(scrollY/available)*100:0;
  const rounded=value>=99.95?100:Math.floor(value);
  // The badge follows the actual surface and the selected theme.
  let onLight=false;
  if(scrollY>4&&lightChapter&&document.documentElement.dataset.egTheme!=='dark'){
   if(mobile.matches&&geometry){
    const center=scrollY+geometry.badgeTop+geometry.badgeHeight*.5+(1-clamp(navPosition))*geometry.headerHeight;
    onLight=geometry.lightTop<=center&&geometry.footerTop>center;
   }else{
    const bounds=progressBadge.getBoundingClientRect(),center=bounds.top+bounds.height*.5;
    onLight=lightChapter.getBoundingClientRect().top<=center&&(!pageFooter||pageFooter.getBoundingClientRect().top>center);
   }
  }
  if(onLight!==progressOnLight){progressOnLight=onLight;progressBadge.classList.toggle('is-on-light',onLight);}
  const exact=value.toFixed(mobile.matches?1:2);
  if(exact!==progressLastExact){progressLastExact=exact;progressBadge.style.setProperty('--eg-scroll-percent',exact);}
  if(rounded!==progressLastValue){
   progressLastValue=rounded;progressLabel.textContent=rounded+'%';
   progressBadge.setAttribute('aria-valuenow',String(rounded));
  }
  const show=scrollY>4&&available>0&&!isOverlayLocked()&&!document.documentElement.classList.contains('eg-intro')&&!document.documentElement.classList.contains('eg-boot');
  if(show!==progressLastVisible){
   progressLastVisible=show;progressBadge.classList.toggle('is-visible',show);
   progressBadge.setAttribute('aria-hidden',String(!show));
  }
  if(Math.abs(scrollY-progressLastY)>.1){
   progressLastY=scrollY;progressBadge.classList.add('is-moving');
   clearTimeout(progressIdleTimer);
   progressIdleTimer=setTimeout(()=>progressBadge.classList.remove('is-moving'),360);
  }
 }
 let raf=0, hoverTop=false, pointerY=Infinity, navPosition=0, navVelocity=0, navLast=0;
 const menuOpen=()=>isOverlayLocked()||document.body.classList.contains('eg-diagonal-open')||document.body.classList.contains('eg-register-expanded');
 function hover(e){if(e.pointerType==='touch')return;pointerY=e.clientY;const next=pointerY<28||(hoverTop&&pointerY<Math.max(145,(header?.offsetHeight||0)+45));if(next!==hoverTop){hoverTop=next;queue();}}
 function leave(){pointerY=Infinity;hoverTop=false;queue();}
 addEventListener('pointermove',hover,{passive:true});document.documentElement.addEventListener('pointerleave',leave);addEventListener('blur',leave);document.addEventListener('focusin',queue);document.addEventListener('focusout',queue);
 const observer=new MutationObserver(records=>{const relevant=v=>(v||'').split(/\s+/).filter(x=>!['eg-nav-hover','eg-nav-offscreen'].includes(x)).sort().join(' ');if(records.some(r=>relevant(r.oldValue)!==relevant(document.body.className)))queue();});observer.observe(document.body,{attributes:true,attributeOldValue:true,attributeFilter:['class']});
 // Wheel-only inertia; native touch, keyboard and scrollbar navigation remain intact.
 let wheelFrame=0,target=scrollY,current=scrollY,written=scrollY,wheelLast=0;
 const locked=()=>isOverlayLocked()||reduced.matches||document.hidden||document.documentElement.classList.contains('eg-intro')||document.documentElement.classList.contains('eg-boot')||getComputedStyle(document.body).overflowY==='hidden'||getComputedStyle(document.documentElement).overflowY==='hidden';
 const stopWheel=()=>{cancelAnimationFrame(wheelFrame);wheelFrame=0;wheelLast=0;target=current=written=scrollY;};
 const maxScroll=()=>Math.max(0,document.scrollingElement.scrollHeight-innerHeight);
 function wheelTick(now){wheelFrame=0;if(locked()||Math.abs(scrollY-written)>2){stopWheel();return;}
  const dt=Math.min(40,Math.max(1,now-(wheelLast||now-16.67)));wheelLast=now;
  target=Math.max(0,Math.min(maxScroll(),target));
  // A longer time constant lets wheel and trackpad motion settle gradually.
  current+=(target-current)*(1-Math.exp(-dt/190));
  if(Math.abs(target-current)<.5)current=target;
  window.scrollTo({top:current,behavior:'instant'});written=scrollY;
  if(current!==target)wheelFrame=requestAnimationFrame(wheelTick);else wheelLast=0;
 }
 function wheel(e){if(locked()||e.defaultPrevented||!e.cancelable||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||!Number.isFinite(e.deltaY)||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY)){stopWheel();return;}
  for(const el of e.composedPath()){if(!(el instanceof HTMLElement)||el===document.body||el===document.documentElement)continue;const css=getComputedStyle(el);if(el.matches('input,textarea,select,[contenteditable=true]')||(/auto|scroll/.test(css.overflowY)&&el.scrollHeight>el.clientHeight+1)){stopWheel();return;}}
  if(!wheelFrame||Math.abs(scrollY-written)>2)stopWheel();
  const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)*.66;
  // Reverse immediately on a change of direction; never accumulate a long
  // backlog of wheel movement from a fast trackpad flick.
  if((target-current)*delta<0)target=current;
  const lead=Math.max(180,innerHeight*.85);
  const next=Math.max(0,Math.min(maxScroll(),Math.max(current-lead,Math.min(current+lead,target+delta))));if(next===target&&!wheelFrame)return;
  e.preventDefault();target=next;if(!wheelFrame)wheelFrame=requestAnimationFrame(wheelTick);
 }
 addEventListener('wheel',wheel,{passive:false});
 for(const event of ['pointerdown','keydown','touchstart','blur'])addEventListener(event,stopWheel,{passive:true});
 document.addEventListener('visibilitychange',stopWheel);
 reduced.addEventListener('change',stopWheel);
 const backdrop=hero.querySelector('.eg-hero-film');
 const cards=projects.map(node=>({node,film:node.querySelector('video'),poster:node.querySelector('.eg-outlook-poster'),playing:null,frameId:null,ready:false,pending:false,retryAt:0,retryTimer:0}));
 // Safari may permit muted play before an offscreen frame is actually decoded.
 // Never expose the video texture until the browser confirms a real frame.
 function markReady(card){
  if(!card.playing)return;
  card.ready=true;card.node.classList.add('eg-film-ready');
 }
 function awaitFrame(card){
  const film=card.film;if(!film||!card.playing||card.ready||card.frameId!==null)return;
  if(typeof film.requestVideoFrameCallback==='function'){
   card.frameId=film.requestVideoFrameCallback((_,metadata)=>{card.frameId=null;if(metadata.mediaTime>.015||film.currentTime>.015)markReady(card);else awaitFrame(card);});
  }else if(film.readyState>=2&&!film.paused&&film.currentTime>0)markReady(card);
 }
 function tryCardPlay(card,force=false){
  const film=card.film;if(!film||!card.playing||(!force&&performance.now()<card.retryAt))return;
  awaitFrame(card);
  if(!film.paused||card.pending)return;
  card.retryAt=performance.now()+650;
  film.muted=true;film.defaultMuted=true;film.playsInline=true;
  card.pending=true;
  try{Promise.resolve(film.play()).then(()=>{card.pending=false;if(!card.playing)film.pause();else awaitFrame(card);},()=>{card.pending=false;});}catch{card.pending=false;}
 }
 function setCardPlayback(card,wanted){
  const film=card.film;
  if(card.playing!==wanted){
   clearTimeout(card.retryTimer);card.retryTimer=0;card.playing=wanted;card.ready=false;card.node.classList.remove('eg-film-ready');
   if(card.frameId!==null){film?.cancelVideoFrameCallback?.(card.frameId);card.frameId=null;}
   if(wanted){card.retryAt=0;tryCardPlay(card,true);}else film?.pause();
  }else if(wanted)tryCardPlay(card);
 }
 const cardMediaHandlers=cards.map(card=>{
  const onPlaying=()=>{if(card.playing){awaitFrame(card);if(!card.film.requestVideoFrameCallback&&card.film.readyState>=2&&card.film.currentTime>.015)markReady(card);}else card.film.pause();};
  const onReady=()=>{if(card.playing)tryCardPlay(card,true);};
  const onTime=()=>{if(!card.film?.requestVideoFrameCallback&&card.film?.readyState>=2&&!card.film.paused&&card.film.currentTime>.015)markReady(card);};
  const onPause=()=>{if(card.playing&&!document.hidden&&!isPagePlaybackPaused()&&!card.retryTimer){card.retryTimer=setTimeout(()=>{card.retryTimer=0;if(card.playing&&!document.hidden&&!isPagePlaybackPaused())tryCardPlay(card,true);},700);}};
  const onEmpty=()=>{card.ready=false;card.node.classList.remove('eg-film-ready');if(card.frameId!==null){card.film?.cancelVideoFrameCallback?.(card.frameId);card.frameId=null;}};
  for(const [event,fn] of [['playing',onPlaying],['canplay',onReady],['timeupdate',onTime],['pause',onPause],['emptied',onEmpty],['error',onEmpty]])card.film?.addEventListener(event,fn);
  return()=>{clearTimeout(card.retryTimer);for(const [event,fn] of [['playing',onPlaying],['canplay',onReady],['timeupdate',onTime],['pause',onPause],['emptied',onEmpty],['error',onEmpty]])card.film?.removeEventListener(event,fn);if(card.frameId!==null)card.film?.cancelVideoFrameCallback?.(card.frameId);};
 });
 // A further tap/swipe also retries if iOS suspended the muted prewarm.
 const retryVisibleFilms=()=>{for(const card of cards)if(card.playing)tryCardPlay(card,true);};
 addEventListener('touchend',retryVisibleFilms,{passive:true});
 addEventListener('pointerup',retryVisibleFilms,{passive:true});
 let covered=false, heroPlaying=null, panelHeight=panel.clientHeight;
 const measure=new ResizeObserver(()=>{panelHeight=panel.clientHeight;invalidateGeometry();});
 measure.observe(panel);
 const pageMeasure=new ResizeObserver(invalidateGeometry);pageMeasure.observe(document.body);pageMeasure.observe(stage);if(lightChapter)pageMeasure.observe(lightChapter);if(pageFooter)pageMeasure.observe(pageFooter);if(whiteChapter)pageMeasure.observe(whiteChapter);
 // Header dimensions follow font loading, rotation and breakpoint changes.
 const syncHeader=()=>{if(header)css(document.documentElement,'--eg-header-height',`${header.offsetHeight}px`);invalidateGeometry();};
 const headerMeasure=new ResizeObserver(syncHeader);if(header)headerMeasure.observe(header);syncHeader();
 const outlook=projects[0]?.querySelector('.eg-outlook-content');
 const counters=[...(outlook?.querySelectorAll('[data-eg-count]')||[])].map(el=>({el,value:Number(el.dataset.egCount),decimals:Number(el.dataset.egDecimals||0),last:null}));
 let countStart=null, countProgress=-1, lastCount=0, countTimer=0;
 function updateOutlook(focus,now,still){
  if(!outlook)return;
  let amount=0;
  if(still){amount=1;countStart=null;}
  else if(focus<.14){countStart=null;}
  else {
   if(countStart===null&&focus>=.32)countStart=now;
   if(countStart!==null){const t=clamp((now-countStart)/18000);amount=t;if(t<1){if(mobile.matches){if(!countTimer)countTimer=setTimeout(()=>{countTimer=0;queue();},100);}else queue();}}
  }
  if(mobile.matches&&amount>0&&amount<1&&now-lastCount<95)return;
  lastCount=now;
  if(amount===countProgress)return;
  countProgress=amount;
  outlook.style.setProperty('--eg-count-progress',amount);
  for(const item of counters){
   const value=(item.value*amount).toFixed(item.decimals);
   if(value!==item.last){item.el.textContent=value;item.last=value;}
  }
 }
 function renderReel(p,t,now){
  const still=reduced.matches,flow=still;
  const stageVisible=stageInView&&(!mobile.matches||!geometry||(scrollY<geometry.stageTop+geometry.stageHeight&&scrollY+innerHeight>geometry.stageTop));
  const opaque=!flow && t===1;
  const opening=t*t*(3-2*t);
  // Avoid overlapping hardware video compositors under a near-closed curtain:
  // only the tiny remaining strips of the hero freeze, never its resolution.
  if(mobile.matches&&!flow){
   if(opening>=.88)heroMostlyCovered=true;
   else if(opening<=.82)heroMostlyCovered=false;
   hero.classList.toggle('eg-logo-obscured',opening>.44);
  }else{heroMostlyCovered=false;hero.classList.remove('eg-logo-obscured');}
  if(opaque!==covered){
   covered=opaque;
   hero.classList.toggle('eg-covered',covered);
  }
  const filmRect=flow?hero.querySelector('.eg-film-frame')?.getBoundingClientRect():null;
  const heroVisible=!flow||!!filmRect&&filmRect.bottom>0&&filmRect.top<innerHeight;
  // One visible background plays continuously through the loader and hero.
  const playHero=!document.documentElement.classList.contains('eg-boot')&&stageVisible&&!opaque&&!heroMostlyCovered&&!still&&heroVisible&&!document.hidden&&!isPagePlaybackPaused();
  if(heroPlaying!==playHero){
   heroPlaying=playHero;
   if(playHero)backdrop?.play().catch(()=>{});else backdrop?.pause();
  }
  // Respect the platform reduced-motion preference without changing normal scroll animation.
  if(flow){
   for(const surface of [panel,reelHeading,reelBulb].filter(Boolean)){css(surface,'--eg-reel-line-one',1);css(surface,'--eg-reel-line-two',1);css(surface,'--eg-reel-type-clear',1);}
   cards.forEach(({node,film},i)=>{
    node.style.transform='';if(film)film.style.transform='';node.style.setProperty('--eg-slide-focus',1);
    const content=node.querySelector('.eg-outlook-content');if(content)content.inert=false;
    const r=node.getBoundingClientRect(),visible=Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top));
    const focus=clamp(visible/Math.max(1,Math.min(r.height,innerHeight)));
    const playing=!still&&!document.hidden&&!isPagePlaybackPaused()&&focus>.05;
    setCardPlayback(cards[i],playing);
    if(i===0)updateOutlook(focus,now,still);
   });
   return;
  }
  // Restore the reference handoff: the outlook rises into the aperture,
  // stays full-size, and leaves with the unpinning stage as the light chapter
  // scrolls up. Do not reverse the foreground title on forward scroll.
  const smooth=x=>{const u=clamp(x);return u*u*(3-2*u);};
  const arrival=smooth((p-.22)/.27);
  const reel=arrival;
  // The introductory lines fade as the card approaches and reappear only
  // when the visitor genuinely reverses back toward the introductory title.
  const nearest=Math.min(...cards.map((_,i)=>Math.abs(1+2*i-reel)));
  const clearance=smooth((nearest-.48)/.48);
  const lineOne=smooth((opening-.58)/.34),lineTwo=smooth((opening-.70)/.30);
  if(mobile.matches){
   // Native scroll-timeline controls the fade/transform where available;
   // fallback writes directly to the small composited heading layers.
   panel.classList.toggle('eg-reel-intro-active',stageVisible&&opening>.56&&clearance>0);
   panel.classList.toggle('eg-outlook-warm',opaque);
   panel.classList.toggle('eg-outlook-active',opaque&&arrival>0);
   if(!nativeReel()){
    headingLines.forEach((el,i)=>{const line=i===0?lineOne:lineTwo;css(el,'opacity',line*clearance);css(el,'transform',`translate3d(0,${(1-line)*18-(1-clearance)*14}%,0)`);});
    if(mobileBulb)css(mobileBulb,'opacity',lineOne*clearance*.68);
   }
   // One pre-rasterised texture follows scroll; tiny guides/pulse keep their
   // original animation paths inside independent SVG images.
   const index=Math.round(lineTwo*31);
   if(bulbSprite)css(bulbSprite,'transform',`translate3d(${-(index%8)*12.5}%,${-Math.floor(index/8)*25}%,0)`);
   if(bulbPulse)css(bulbPulse,'opacity',clamp((lineTwo-.98)*30)*.6);
  }else{
   css(panel,'--eg-reel-line-one',lineOne);
   css(panel,'--eg-reel-line-two',lineTwo);
   css(panel,'--eg-reel-type-clear',clearance);
  }
  cards.forEach(({node,film},i)=>{
   const offset=1+2*i-reel;
   const distance=Math.abs(offset);
   // Keep the surface mounted and its transform current even offscreen.
   // Prewarm before entry; hysteresis prevents repeated play/pause at edges.
   // As soon as the hero is almost concealed we can warm the next video
   // without running two active hardware decoders. It stays playing through
   // the whole card entrance and for as long as the statistics are visible.
   const playing=stageVisible&&!still&&!document.hidden&&!isPagePlaybackPaused()&&(mobile.matches?heroMostlyCovered:p>.11)&&(cards[i].playing?distance<1.42:distance<1.18);
   setCardPlayback(cards[i],playing);
   // Grow from a narrow entrance to the full aperture at the midpoint.
   // Counter-scale the film to keep its pixels square while the frame changes shape.
   const u=clamp(1-distance/.82);
   const focus=u*u*(3-2*u);
   if(!nativeReel())css(node,'--eg-slide-focus',focus);
   const content=node.querySelector('.eg-outlook-content');
   if(content&&content.inert!==(focus<.85))content.inert=focus<.85;
   if(i===0&&stageVisible)updateOutlook(focus,now,false);
   const sx=.635+.365*focus, sy=.73+.27*focus;
   const dy=offset*panelHeight*.99;
   if(!nativeReel()){
    css(node,"transform",`translate3d(-50%,calc(-50% + ${dy}px),0) scale(${sx},${sy})`);
    if(film)css(film,"transform",`scaleX(${sy/sx})`);
    if(cards[i].poster)css(cards[i].poster,'transform',`scaleX(${sy/sx})`);
   }
  });
 }
 function frame(now){
  raf=0;
  const flow=reduced.matches;
  if(mobile.matches&&geometryDirty){
   const y=scrollY;
   geometry={
    stageTop:stage.offsetTop,stageHeight:stage.offsetHeight,pinHeight:pin?.offsetHeight||innerHeight,
    pageHeight:document.scrollingElement.scrollHeight,
    lightTop:lightChapter?lightChapter.getBoundingClientRect().top+y:Infinity,
    footerTop:pageFooter?pageFooter.getBoundingClientRect().top+y:Infinity,
    whiteTop:whiteChapter?whiteChapter.getBoundingClientRect().top+y:Infinity,
    badgeTop:parseFloat(getComputedStyle(progressBadge).top)||14,badgeHeight:progressBadge.offsetHeight,
    headerHeight:header?.offsetHeight||90,
   };
   geometryDirty=false;
  }
  const timeline=nativeReel();
  if(timeline!==nativeActive){
   nativeActive=timeline;stage.classList.toggle('eg-native-reel',timeline);
   if(timeline){
    for(const el of [matte,mobileBulb,...headingLines,...projects,...cards.flatMap(c=>[c.film,c.poster])])if(el){el.style.removeProperty('transform');el.style.removeProperty('opacity');cache.delete(el);}
   }
  }
  if(timeline&&geometry){
   const travel=Math.max(1,geometry.stageHeight-geometry.pinHeight)/reelTravelFactor;
   css(panel,'--eg-matte-start',`${geometry.stageTop+travel*.005}px`);
   css(panel,'--eg-matte-end',`${geometry.stageTop+travel*.175}px`);
   css(panel,'--eg-title-start',`${geometry.stageTop}px`);
   css(panel,'--eg-title-end',`${geometry.stageTop+travel*.49}px`);
   css(panel,'--eg-card-start',`${geometry.stageTop+travel*.22}px`);
   css(panel,'--eg-card-height',`${panelHeight}px`);
   for(const surface of [header,progressBadge].filter(Boolean)){
    css(surface,'--eg-nav-start',`${geometry.stageTop+travel*.075}px`);
    css(surface,'--eg-nav-end',`${geometry.stageTop+travel*.325}px`);
   }
  }
  const range=Math.max(1,flow?innerHeight:mobile.matches&&geometry?geometry.stageHeight-geometry.pinHeight:stage.offsetHeight-(pin?.offsetHeight||innerHeight));
  const progress=clamp((scrollY-(mobile.matches&&geometry?geometry.stageTop:stage.offsetTop))/range);
  // The reel keeps its original exit. Restore the navbar as the editorial
  // chapters reach its position, including on touch devices.
  const boundary=(node,key)=>mobile.matches&&geometry?geometry[key]:node?node.getBoundingClientRect().top+scrollY:Infinity;
  const sample=scrollY+Math.min((mobile.matches&&geometry?geometry.headerHeight:header?.offsetHeight||90)*.5,innerHeight*.15);
  const lightTop=boundary(lightChapter,'lightTop'),footerTop=boundary(pageFooter,'footerTop'),whiteTop=boundary(whiteChapter,'whiteTop');
  const editorialReached=sample>=lightTop;
  const surface=sample>=footerTop?'footer':sample>=whiteTop?'white':editorialReached?'grey':'reel';
  if(header&&header.dataset.egSurface!==surface)header.dataset.egSurface=surface;
  updateScrollProgress();
  // The original entrance distance is unchanged. Remove unused scroll
  // travel after the outlook so the next chapter arrives sooner.
  const p=progress*reelTravelFactor;
  const closing=0;
  // The final closed frame becomes a return-to-top control.
  const end=!flow && progress>=.999;
  if(end!==atEnd){
   atEnd=end;
   hero.classList.toggle('eg-reel-end',end);
   cue?.setAttribute('aria-label',end?'Continue exploring':'Scroll to the next section');
   cue?.setAttribute('href',end?'#eg-light':'#eg-next');
  }
  const t=flow?0:Math.min(clamp((p-.005)/.17),1-closing);
  renderReel(p,t,now);
  const open=t*t*(3-2*t);
  if(mobile.matches&&!flow&&matte){
   if(!timeline)css(matte,'transform',`scaleY(${open})`);
  }else css(panel,'--eg-center-open',open);
  css(panel,'visibility',flow||timeline||t>0?'visible':'hidden');
  if(panel.inert!==(!flow&&t===0))panel.inert=!flow&&t===0;
  const keyboardFocus=header?.contains(document.activeElement)&&document.activeElement.matches(':focus-visible');
 const holdNav=reduced.matches||hoverTop||keyboardFocus||menuOpen()||editorialReached;
 const targetExit=holdNav?0:Math.min(clamp((p-.075)/.25),1-closing);
 // The header and badge are sampled by the same native root scroll timeline
 // as the reel, rather than jumping to stale scroll events on iOS.
 const useNativeNav=timeline&&!holdNav;
 // Keep the native timeline registered while a menu is open. WebKit can
 // otherwise leave a newly reattached scroll animation unsampled until
 // the next swipe. Override its sampled properties just while held.
 if(timeline!==nativeNavActive){
  nativeNavActive=timeline;header?.classList.toggle('eg-native-nav',timeline);
  progressBadge.classList.toggle('eg-native-nav',timeline);
 }
 header?.classList.toggle('eg-nav-hold',timeline&&holdNav);
 progressBadge.classList.toggle('eg-nav-hold',timeline&&holdNav);
 const dt=Math.min(.032,Math.max(.001,(now-(navLast||now-16.67))/1000));navLast=now;
 if(useNativeNav){navPosition=targetExit*targetExit*(3-2*targetExit);navVelocity=0;}
 else if(reduced.matches){navPosition=targetExit;navVelocity=0;}else{
  // Damped spring, integrated in small steps so reversals retain momentum.
  const steps=Math.ceil(dt/.008),h=dt/steps;
  for(let i=0;i<steps;i++){navVelocity+=(210*(targetExit-navPosition)-20*navVelocity)*h;navPosition+=navVelocity*h;}
  if(Math.abs(navPosition-targetExit)<.001&&Math.abs(navVelocity)<.01){navPosition=targetExit;navVelocity=0;}
 }
 const hidden=targetExit===1&&navPosition>=.995;
 document.body.classList.toggle('eg-nav-hover',hoverTop);
 if(mobile.matches){
  // Native animations need no per-frame header style changes. The fallback
  // uses the same damped spring as desktop on just the header/badge.
  if(!useNativeNav){
   if(header){css(header,'--eg-nav-exit',clamp(navPosition));css(header,'--eg-nav-position',Math.max(-.075,Math.min(1.05,navPosition)));}
   css(progressBadge,'--eg-nav-exit',clamp(navPosition));
  }
 }else{
  css(document.body,'--eg-nav-exit',clamp(navPosition));
  css(document.body,'--eg-nav-position',Math.max(-.075,Math.min(1.05,navPosition)));
 }
 document.body.classList.toggle('eg-nav-offscreen',hidden);
 if(header&&header.inert!==hidden)header.inert=hidden;
 if(!useNativeNav&&(navPosition!==targetExit||navVelocity!==0))queue();else navLast=0;
 }
 function queue(){if(!raf)raf=requestAnimationFrame(frame);}
 const onOverlayLock=()=>{stopWheel();heroPlaying=null;queue();};document.addEventListener('eg-overlay-lock-change',onOverlayLock);
 const themeObserver=new MutationObserver(queue);themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-eg-theme']});
 document.addEventListener('eg-intro-ready',queue);document.addEventListener('visibilitychange',queue);addEventListener('scroll',queue,{passive:true});addEventListener('resize',invalidateGeometry);reduced.addEventListener('change',invalidateGeometry);mobile.addEventListener('change',resetDeviceMode);queue();return()=>{removeEventListener('pointermove',hover);document.documentElement.removeEventListener('pointerleave',leave);removeEventListener('blur',leave);document.removeEventListener('focusin',queue);document.removeEventListener('focusout',queue);observer.disconnect();themeObserver.disconnect();measure.disconnect();pageMeasure.disconnect();footerVisibility.disconnect();stageObserver.disconnect();header?.classList.remove('eg-native-nav','eg-nav-hold');clearTimeout(progressIdleTimer);clearTimeout(countTimer);progressBadge.remove();removeEventListener('touchend',retryVisibleFilms);removeEventListener('pointerup',retryVisibleFilms);cardMediaHandlers.forEach(dispose=>dispose());document.removeEventListener('eg-overlay-lock-change',onOverlayLock);document.removeEventListener('eg-intro-ready',queue);document.removeEventListener('visibilitychange',queue);projects.forEach(project=>project.querySelector("video")?.pause());stopWheel();removeEventListener('wheel',wheel);for(const event of ['pointerdown','keydown','touchstart','blur'])removeEventListener(event,stopWheel);document.removeEventListener('visibilitychange',stopWheel);reduced.removeEventListener('change',stopWheel);cancelAnimationFrame(raf);removeEventListener('scroll',queue);removeEventListener('resize',invalidateGeometry);reduced.removeEventListener('change',invalidateGeometry);mobile.removeEventListener('change',resetDeviceMode);headerMeasure.disconnect()};
}
