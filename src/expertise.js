import {setOverlayLock} from './overlay-lock.js';
import {capabilityContent} from './capability-content.js';
import {missionContent} from './mission-content.js';
import './expertise.css';
import {expanded,standards} from './ontario-content.js';
import {testimonials,milestones} from './testimonials.js';
const section=(title,copy)=>`<section class="eg-depth eg-scroll-reveal"><h3>${title}</h3><p>${copy}</p></section>`;
const entries=(title,items)=>`<section class="eg-depth eg-scroll-reveal"><h3>${title}</h3><div class="eg-depth-grid">${items.map(([heading,copy])=>`<article><h4>${heading}</h4><p>${copy}</p></article>`).join('')}</div></section>`;
const feature=(image,alt,title,copy)=>`<section class="eg-editorial-feature eg-text-feature eg-scroll-reveal"><div class="eg-editorial-statement"><h3>${title}</h3><p>${copy}</p></div></section>`;
const newContent={
 testimonials:`<div class="eg-editorial eg-testimonials-editorial"><section class="eg-review-carousel" aria-label="News and testimonials"><header class="eg-review-header"><span>News &amp; testimonials</span><a href="https://www.electricgroup.ca/testimonials.html" target="_blank" rel="noopener noreferrer">Original feedback ↗</a></header><div class="eg-review-stage" aria-live="off"><span class="eg-review-kind"></span><h3 class="eg-review-news-title" hidden></h3><p class="eg-review-copy"></p><div class="eg-review-person"><span class="eg-review-initials" aria-hidden="true"></span><div><strong></strong><small></small></div></div></div><div class="eg-review-controls"><span class="eg-review-count"></span><div class="eg-review-dots"></div><button type="button" data-review="pause" aria-label="Pause carousel">Ⅱ</button><button type="button" data-review="prev" aria-label="Previous entry">‹</button><button type="button" data-review="next" aria-label="Next entry">›</button></div><div class="eg-review-progress" aria-hidden="true"><i></i></div></section><p class="eg-testimonial-source">Customer feedback summaries and dated news from Electric Group’s company archive.</p></div>`,
 employment:`<div class="eg-editorial">${feature('outdoor-work-banner.webp','Electrical work environment','Build your future.','We welcome enquiries from skilled tradespeople and professionals who value safety, quality workmanship and exceptional customer service. Explore opportunities to contribute to our commercial and industrial electrical contracting team. Field work can involve electrical distribution, communications infrastructure and equipment installations, while office roles support estimating, scheduling and project coordination. Applicants should identify their relevant experience and qualifications; this information is not a listing of current vacancies.')}${entries('Career pathways',[
 ['Business development','Help build customer relationships, understand business needs and identify opportunities for electrical and technical services.'],
 ['Estimating','Review drawings and specifications, prepare quantity takeoffs, define project scopes and coordinate tender submissions.'],
 ['Project management','Coordinate project schedules, resources, documentation and communication with customers, consultants and other trades.'],
 ['IBEW journeypersons and apprentices','Bring your electrical trade experience, qualifications and specialist skills to commercial and industrial projects.']])}${section('Ontario union hiring','Our hiring process for electricians and apprentices in Ontario is through IBEW Local 353. We also welcome enquiries from candidates with specialist skills that may not be readily available through the usual referral process. Please contact us to discuss the appropriate next steps.')}<section class="eg-depth eg-application-details eg-scroll-reveal"><h3>How to apply</h3><p>Send your current resume to <a href="mailto:careers@electricgroup.ca">careers@electricgroup.ca</a>. Include the position you are interested in, your qualifications, relevant work experience and contact information.</p><p>For trade positions, include your trade classification and apprenticeship or certification status, where applicable. For office-based positions, highlight your experience in business development, estimating or project management.</p><p>Contact our team to confirm available opportunities and the appropriate application process.</p><p class="eg-application-link"><a href="https://www.electricgroup.ca/employment.html">Employment information ↗</a></p></section></div>`
};
const content={
 testimonials:['NEWS & TESTIMONIALS','Trust is','earned.','What our customers say about working with Electric Group.',[],'',''],
 employment:['EMPLOYMENT','Work with','purpose.','Explore professional and skilled trade career opportunities with Electric Group.',[],'',''],
 expertise:['OUR EXPERTISE','Powering','possibilities.','Electrical, controls and automation expertise for commercial and industrial businesses, with service at the centre of our work.',[['Integrated planning','Project coordination starts with understanding how equipment, electrical distribution, communications pathways and control interfaces fit into the facility. Establish responsibilities and access requirements with the owner, consultants and other trades before installation.'],['Occupied facilities','In operating commercial and industrial facilities, the scope must account for production schedules, equipment availability and access restrictions. Discuss outage windows, sequencing and restoration requirements with the facility team.'],['Project handover','Define inspection records, functional acceptance checks, identification and documentation requirements early. A coordinated handover helps facility operators understand the completed installation and plan future maintenance.']],'03','CONNECTED DISCIPLINES'],
 story:['OUR STORY','Built on','purpose.','Since 2004, Electric Group has supported businesses across the GTA and beyond. Led by president Kevin Bermingham, our team puts customer priorities at the heart of its work.',[['Safety','Responsible working practices come first.'],['Quality','Experienced technicians and dependable workmanship.'],['Exceptional customer service','We approach your business needs with the care we give our own.']],'2004','ESTABLISHED'],
 offer:['WHAT WE OFFER','From concept','to connection.','Supporting food, manufacturing, healthcare, construction, OEM and property management businesses.',[['Maintenance & service','On-demand support, fault finding and troubleshooting.'],['Electrical design & construction','Electrical systems for commercial and industrial facilities.'],['Voice & data cabling','Communications infrastructure.'],['Control panels','Panel design and fabrication.'],['VFD & PLC integration','Programming and systems integration.'],['Lighting','Maintenance and sales.'],['BAS controls','Building automation controls.'],['Thermography','Thermal inspection services.']],'08','SERVICE GROUPS'],
 area:['SERVICE AREA','Connected to','our communities.','Serving commercial and industrial businesses throughout the Greater Toronto Area and beyond.',[],'GTA','OUR REGION'],
 contact:['CONTACT','Let’s','connect.','Speak with Electric Group about your electrical, communications or automation requirements.',[['Telephone','<a href="tel:+14162460024">416-246-0024</a>'],['Email','<a href="mailto:kevin@electricgroup.ca">kevin@electricgroup.ca</a>'],['Fax','416-246-0048'],['Markham office','166 Torbay Road, Markham, ON L3R 1G6'],['Toronto office','100 St Regis Crescent, Toronto, ON M3J 1Y8'],['ECRA / ESA licence','7003402']],'EG','ELECTRIC GROUP LTD.']
};
let activeClose=null;
export function installExpertise(trigger,kind='expertise',returnFocus=trigger){
 const [label,heading,em,description,items,metric,metricLabel]=content[kind];
 const cinematic=kind==='expertise'||kind==='story';
 const extra=expanded[kind]||{chapters:[]}; const chapters=extra.chapters.length?`<section class="eg-depth eg-scroll-reveal"><h3>${kind==='contact'?'Planning your enquiry.':'Our long-term approach.'}</h3><div class="eg-depth-grid">${extra.chapters.map(([title,copy])=>`<article><h4>${title}</h4><p>${copy}</p></article>`).join('')}</div></section>`:''; const references=kind==='story'?`<section class="eg-depth eg-code-reference eg-scroll-reveal"><h3>Standards that shape the work.</h3><p>Relevant requirements vary with the installation, project date and jurisdiction. These resources are starting points for project planning, not a substitute for the applicable code or professional advice.</p><div class="eg-depth-grid">${standards.map(([title,edition,copy,url])=>`<article><small>${edition}</small><h4>${title}</h4><p>${copy}</p><a href="${url}" target="_blank" rel="noopener noreferrer">Official reference ↗</a></article>`).join('')}</div></section>`:'';
 const root=document.createElement('div');root.className='eg-expertise-window'+(kind==='area'?' eg-area-window':'');root.id='eg-window-'+kind+'-'+document.querySelectorAll('.eg-expertise-window').length;root.inert=true;root.setAttribute('aria-hidden','true');
 const isArea=kind==='area'; const isNew=['testimonials','employment'].includes(kind); root.dataset.section=kind;
 const media={expertise:['expertise-center-wipe-v3.mp4','expertise-poster.webp'],story:['mission-center-wipe.mp4','mission-poster.webp'],offer:['menu-site-progress.mp4','menu-site-progress.webp'],employment:['menu-crane.mp4','menu-crane.webp'],area:['menu-area.mp4','menu-area.webp'],contact:['menu-contact.mp4','menu-contact.webp'],testimonials:['menu-testimonials.mp4','menu-testimonials.webp']}[kind];
 const asset=media[0]?import.meta.env.BASE_URL+'eg/'+media[0]:null;
 const areaRegions=[
  ['Toronto','Toronto, North York, Etobicoke, Scarborough'],
  ['Durham','Pickering, Ajax, Whitby, Oshawa'],
  ['York','Markham, Vaughan, Richmond Hill'],
  ['Peel','Mississauga, Brampton, Caledon'],
  ['Halton','Oakville, Burlington, Milton, Halton Hills']
 ];
 const mapUrl='https://maps.google.com/maps?ll=43.82,-79.40&z=9&output=embed';
 const areaContent=`<div class="eg-area-directory">
 <section class="eg-area-panel" aria-label="Regional coverage">
 <header class="eg-area-panel-head"><div><small>GREATER TORONTO AREA</small><h3>Where we work.</h3></div><a class="eg-area-link" href="https://www.google.com/maps/@43.82,-79.40,9z" target="_blank" rel="noopener noreferrer">Map ↗</a></header>
 <dl class="eg-area-list">${areaRegions.map(([name,places])=>`<div><dt>${name}</dt><dd>${places}</dd></div>`).join('')}</dl>
 <div class="eg-area-offices"><a href="https://www.google.com/maps/search/?api=1&query=100+St+Regis+Crescent+Toronto+Ontario" target="_blank" rel="noopener noreferrer"><strong>Toronto <span>↗</span></strong><small>100 St Regis Crescent<br>Toronto, ON M3J 1Y8</small></a><a href="https://www.google.com/maps/search/?api=1&query=166+Torbay+Road+Markham+Ontario" target="_blank" rel="noopener noreferrer"><strong>Markham <span>↗</span></strong><small>166 Torbay Road<br>Markham, ON L3R 1G6</small></a></div>
 </section>

 </div>
 <section class="eg-area-documentation" aria-label="Service area information">
 <h3>Planning your project.</h3><p>From a service call in an operating facility to a new construction package, share your requirements so we can discuss the appropriate scope and availability.</p>
 <div class="eg-area-doc-grid">
 <details class="eg-area-details"><summary>Industries &amp; facilities <span>+</span></summary><div><p>Our electrical, communications and automation capabilities support a diverse regional economy:</p><ul><li>Food production and manufacturing</li><li>Healthcare and commercial facilities</li><li>Construction and renovation projects</li><li>Original equipment manufacturers</li><li>Property management and building operations</li></ul><p>Discuss the facility's operating hours, equipment, access constraints and any special site requirements.</p></div></details>
 <details class="eg-area-details"><summary>Service &amp; maintenance enquiries <span>+</span></summary><div><p>For existing equipment and infrastructure, please provide:</p><ul><li>Site address and primary contact</li><li>Affected equipment or system and symptoms</li><li>Operating hours, access and acceptable downtime</li><li>Relevant equipment records or photographs, where safe to obtain</li></ul><p>We can then discuss the work required, scheduling and service availability.</p></div></details>
 <details class="eg-area-details"><summary>Construction &amp; tender packages <span>+</span></summary><div><p>For new construction, renovations and fit-outs, assemble your project information:</p><ul><li>Project address, scope and tender deadline</li><li>Drawings, specifications and equipment schedules</li><li>Construction milestones and site access requirements</li><li>Coordination needs, inspections and handover documentation</li></ul><p>Identify the owner, consultant or general contractor and any exclusions from the requested scope.</p></div></details>
 <details class="eg-area-details"><summary>Working beyond the GTA <span>+</span></summary><div><p>Our established service region is the Greater Toronto Area. For locations beyond the region, contact the office with the exact address, project type and schedule.</p><p>Travel, access, local coordination and availability are assessed individually. The municipalities and map above are a regional overview, not a guaranteed service boundary.</p></div></details>
 </div>
 <div class="eg-area-footer"><p>Electric Group Ltd. · ECRA/ESA licence 7003402</p><a href="https://www.electricgroup.ca/contactus.html" target="_blank" rel="noopener noreferrer">Company contact information ↗</a></div>
 </section>`;
 const editorial={
 expertise:{image:'electrical.webp',alt:'Electrical panel work',tag:'01 / CONNECTED DISCIPLINES',title:'Different disciplines. One connected approach.',lead:'From power distribution to communications and building controls, our capabilities support the systems businesses depend on.',end:'Designed to work together.',note:'Early coordination can identify space constraints, equipment access and interfaces before they become installation conflicts.'},
 story:{image:'outdoor-work-banner.webp',alt:'Electrical workers at an industrial facility',tag:'01 / OUR FOUNDATION',title:'Good work starts with the right values.',lead:'Our work begins with understanding the customer’s priorities, the facility and the responsibilities of everyone involved.',end:'Built on trust.',note:'A lasting customer relationship depends on clear expectations, reliable communication and attention to the details that matter after installation.'},
 offer:{image:'plant.webp',alt:'Industrial electrical equipment',tag:'01 / TECHNICAL CAPABILITIES',title:'From installation to ongoing support.',lead:'Our services are tailored to the equipment, site conditions and operational needs of each project.',end:'Supporting your next project.',note:'For a new installation, provide drawings, equipment schedules and the anticipated construction timeline. For an existing facility, identify the equipment affected, operating hours and any restrictions on shutdowns. This information helps establish the appropriate service scope and coordinate the next steps.'},
 contact:{image:'building.webp',alt:'Commercial building exterior',tag:'01 / GET IN TOUCH',title:'Start a conversation.',lead:'Use the directory below to reach the office and direct your enquiry to the appropriate team.',end:'Powering what comes next.',note:'For estimating and construction enquiries, include the project address, tender deadline and available specifications. For maintenance or controls support, describe the affected equipment and operational impact. Include a contact name and preferred callback number so the office can direct your request.'}
 }[kind];
 const secondaryImages={expertise:['network.webp','Communications infrastructure'],story:['building.webp','Commercial facility'],offer:['banner-electrical.webp','Electrical installation'],contact:['outdoor-work-banner.webp','Industrial service environment']};
 const serviceContent=isArea?'':isNew?newContent[kind]:`<div class="eg-editorial"><section class="eg-editorial-feature eg-text-feature eg-scroll-reveal"><div class="eg-editorial-statement"><h3>${editorial.title}</h3><p>${editorial.lead}</p></div></section><section class="eg-editorial-details eg-scroll-reveal"><div class="eg-editorial-kicker"><h3>${kind==='story'?'What guides us.':kind==='contact'?'How to reach us.':kind==='offer'?'Technical services.':'Project delivery.'}</h3><p>${kind==='story'?'The principles behind every project.':kind==='contact'?'Our team and office information, in one place.':kind==='expertise'?'How disciplines work together across a project.':'Explore the capabilities that support your business.'}</p></div><div class="eg-expertise-services">${(kind==='expertise'?items:extra.details||items).map(([item,detail],i)=>`<article style="--i:${i}"><h3>${item}</h3><p>${detail}</p></article>`).join('')}</div></section><section class="eg-editorial-end eg-text-feature eg-scroll-reveal"><div class="eg-editorial-end-copy"><h3>${editorial.end}</h3><p>${editorial.note}</p></div></section></div>`;
 root.innerHTML=`<section class="eg-expertise-card" role="dialog" ${kind==='testimonials'?'aria-label="News and testimonials"':`aria-labelledby="${root.id}-title"`}>${asset?`<div class="eg-window-video" aria-hidden="true"><video muted loop playsinline preload="none" data-src="${asset}"></video></div>`:''}<button class="eg-expertise-close" type="button" aria-label="Close window">×</button><div class="eg-expertise-inner">${`<div class="eg-window-intro"><div><h2 id="${root.id}-title"><span>${heading}</span> <em>${em}</em></h2><p>${extra.intro||description}</p></div>${kind==='story'?`<aside class="eg-window-metric"><strong>${metric}</strong><small>${metricLabel}</small></aside>`:''}</div>`}${isArea?areaContent:serviceContent}${kind==='offer'?chapters:kind==='employment'?section('Working across disciplines','Commercial and industrial projects involve coordination between electrical trades, communications specialists, controls technicians and project teams. Depending on the role, responsibilities may include interpreting drawings, documenting completed work, coordinating access and supporting safe installation practices.'):''}${['story','contact'].includes(kind)?chapters:kind==='area'?section('Industries served','Food production, manufacturing, healthcare, construction, original equipment manufacturers and property management. Contact the office to discuss work outside the GTA.'):''}${references}</div></section>`;
 if(isArea){
  root.querySelector('.eg-expertise-inner').innerHTML=`<div class="eg-area-lead"><h2 id="${root.id}-title">Local roots.<br><em>Regional reach.</em></h2><p>From our Toronto and Markham offices, we support commercial and industrial electrical, communications and automation projects across the Greater Toronto Area.</p><p class="eg-area-lead-note">Have a project outside the GTA? Let's discuss your location and requirements.</p><div class="eg-area-actions"><a href="tel:+14162460024">416-246-0024 <span>↗</span></a><a href="mailto:kevin@electricgroup.ca">Email our team <span>↗</span></a></div><div class="eg-area-map-visible"><div class="eg-area-map"><iframe title="Google Maps — Greater Toronto Area and surrounding regions" data-src="${mapUrl}" referrerpolicy="strict-origin-when-cross-origin" loading="eager" allowfullscreen></iframe></div></div></div>${areaContent}`;
 }
 {const film=root.querySelector('.eg-window-video video');if(film)film.poster=import.meta.env.BASE_URL+'eg/'+media[1];}
 if(kind==='testimonials'){
  root.querySelector('.eg-expertise-inner').innerHTML=`<div class="eg-window-intro eg-testimonial-lead"><div><h2 id="${root.id}-title"><span>Trust is</span><br><em>earned.</em></h2><p>Every project is an opportunity to build a lasting relationship. Explore customer feedback and seven historical company announcements, from workmanship and project delivery to significant milestones.</p><div class="eg-testimonial-values"><span>Workmanship</span><span>Professionalism</span><span>Project delivery</span></div><button class="eg-testimonial-jump" type="button">Explore our project history <span>↓</span></button></div></div>${newContent.testimonials}<section class="eg-testimonial-archive"><header><h3>A history of delivering.</h3><p>Selected milestones from Electric Group's published company archive. These are historical project announcements, not customer endorsements.</p></header><div class="eg-testimonial-featured">${milestones.filter((_,i)=>[0,2,4].includes(i)).map(([name,date,copy])=>`<article><small>${date}</small><h4>${name}</h4><p>${copy}</p></article>`).join('')}</div><details class="eg-testimonial-history"><summary>Explore more company milestones <span>+</span></summary><div class="eg-testimonial-timeline">${milestones.filter((_,i)=>![0,2,4].includes(i)).map(([name,date,copy])=>`<article><small>${date}</small><h3>${name}</h3><p>${copy}</p></article>`).join('')}</div></details><a class="eg-testimonial-archive-link" href="https://www.electricgroup.ca/newsandevents.html" target="_blank" rel="noopener noreferrer">Original company archive ↗</a></section>`;
  root.querySelector('.eg-testimonial-jump').addEventListener('click',()=>{root.querySelector('.eg-testimonial-archive').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});});
 }
 if(kind==='expertise'){root.querySelector('.eg-window-video video').poster=import.meta.env.BASE_URL+'eg/expertise-poster.webp';root.querySelector('.eg-expertise-inner').innerHTML=`<div class="eg-cap-left"><h2 id="${root.id}-title">Expertise that<br><em>powers progress.</em></h2><p>From medium- and low-voltage electrical distribution to communications and industrial controls, we bring the right disciplines together for commercial and industrial facilities across the GTA.</p><button class="eg-cap-explore" type="button">Explore capabilities <span>↗</span></button></div><div class="eg-cap-glass"><div class="eg-cap-stage" aria-live="off" aria-atomic="true"></div><div class="eg-cap-controls"><div class="eg-cap-dots" aria-label="Select a capability"></div><button class="eg-cap-pause" type="button" aria-pressed="false" aria-label="Pause automatic capability rotation">Pause</button></div></div>`;}
 if(kind==='story'){
  const poster=import.meta.env.BASE_URL+'eg/mission-poster.webp';
  root.querySelector('.eg-window-video video').poster=poster;
  root.querySelector('.eg-window-video').style.backgroundImage=`url("${poster}")`;
  root.querySelector('.eg-expertise-inner').innerHTML=`<div class="eg-cap-left"><h2 id="${root.id}-title">Built on<br><em>purpose.</em></h2><p>Since 2004, Electric Group has put safety, quality and exceptional customer service at the centre of our work. We build lasting relationships by listening to our customers and taking pride in the projects we complete.</p><button class="eg-cap-explore" type="button">Explore our mission <span>↗</span></button></div><div class="eg-cap-glass"><div class="eg-cap-stage" aria-live="off" aria-atomic="true"></div><div class="eg-cap-controls"><div class="eg-cap-dots" aria-label="Select a mission principle"></div><button class="eg-cap-pause" type="button" aria-pressed="false" aria-label="Pause automatic mission rotation">Pause</button></div></div>`;
 }
 document.body.append(root);const scrollRoot=root.querySelector('.eg-expertise-inner');const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('eg-revealed');}}},{root:scrollRoot,threshold:.12});root.querySelectorAll('.eg-scroll-reveal').forEach(el=>observer.observe(el));const movingImages=[...root.querySelectorAll('.eg-editorial figure')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let motionFrame=0;
 function updateImageMotion(){motionFrame=0;if(reduced.matches)return;const bounds=scrollRoot.getBoundingClientRect();for(const figure of movingImages){const rect=figure.getBoundingClientRect();const progress=Math.max(-1,Math.min(1,(rect.top+rect.height/2-bounds.top-bounds.height/2)/(bounds.height/2+rect.height/2)));figure.style.setProperty('--photo-shift',`${progress*rect.height*.12}px`);figure.style.setProperty('--frame-shift',`${progress*-22}px`);}}
 function scheduleImageMotion(){if(!motionFrame)motionFrame=requestAnimationFrame(updateImageMotion);}
 scrollRoot.addEventListener('scroll',scheduleImageMotion,{passive:true});window.addEventListener('resize',()=>{if(root.classList.contains('is-visible'))scheduleImageMotion();});
 const review=kind==='testimonials'?setupReviews(root):cinematic?setupCapabilityPanel(root,kind==='story'?missionContent:capabilityContent,kind==='story'?'mission':'capability'):null; const card=root.firstElementChild,close=root.querySelector('.eg-expertise-close');let opened=false,animation=null,version=0;
 trigger.setAttribute('aria-controls',root.id);trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-haspopup','dialog');
 function layout(){
  const header=document.getElementById('h');
  const vw=document.documentElement.clientWidth,vh=document.documentElement.clientHeight;
  const narrow=vw<=759,short=vh<=600,compact=narrow||short;
  const gutter=compact?8:cinematic?12:20;
  // The header may be springing back into view while a window opens.
  const preferredY=Math.max(cinematic?76:100,(header?.offsetHeight||0)+(compact?8:cinematic?12:16));
  const minimumRoom=Math.min(compact?210:180,Math.floor(vh*.53));
  const y=Math.max(gutter,Math.min(preferredY,vh-gutter-minimumRoom));
  const maxH=cinematic?720:850;
  const w=Math.max(1,Math.min(1240,vw-gutter*2));
  const h=Math.max(1,Math.min(maxH,vh-y-gutter));
  const x=(vw-w)/2;
  for(const [k,v] of Object.entries({x,y,w,h}))root.style.setProperty('--expert-'+k,v+'px');
  return {x,y,w,h};
 }
 // The same live geometry is used for both directions. Capture an in-flight
 // transform before cancelling so a quick close/reopen never jumps to full size.
 const fullFrame=()=>({transform:'translate3d(0,0,0) scale(1,1)',borderRadius:matchMedia('(max-width:759px),(max-height:600px)').matches?'22px':'32px',opacity:1});
 // Keep the frosted panel hidden until the cinematic background is in place.
 // A slow or unavailable video must never block access to the information.
 let cancelExpertiseReveal=()=>{};
 const closeCurrent=()=>setOpen(false,false);
 function setOpen(next,restoreFocus=true){
  if(next===opened)return;
  const visible=root.classList.contains('is-visible');
  const current=visible?getComputedStyle(card):null;
  const from=current?{transform:current.transform,borderRadius:current.borderRadius,opacity:Number(current.opacity)}:null;
  const focusWasInside=root.contains(document.activeElement);
  const id=++version;
  cancelExpertiseReveal();
  animation?.cancel();animation=null;
  if(next){
   setOverlayLock(root,true);
   if(activeClose&&activeClose!==closeCurrent)activeClose();
   activeClose=closeCurrent;
   if(!visible){scrollRoot.scrollTop=0;root.classList.remove('is-ready','is-expertise-revealed');}
   const map=root.querySelector('iframe[data-src]');if(map&&!map.hasAttribute('src'))map.src=map.dataset.src;
  }else if(activeClose===closeCurrent)activeClose=null;
  opened=next;
  const video=root.querySelector('.eg-window-video video');
  if(next&&video&&!reduced.matches){if(!video.hasAttribute('src'))video.src=video.dataset.src;if(cinematic&&!visible){try{video.currentTime=0;}catch{}}video.muted=true;video.play().catch(()=>{});}
  if(next)review?.setOpen(true);else review?.stopRotation();
  trigger.setAttribute('aria-expanded',String(next));
  // Keep the outgoing content and scroll position intact until the morph ends.
  root.classList.toggle('is-closing',!next);
  root.classList.add('is-visible','is-morphing');
  if(!next&&focusWasInside)document.activeElement.blur();
  root.inert=!next;root.setAttribute('aria-hidden',String(!next));
  const {x,y,w,h}=visible?{x:parseFloat(root.style.getPropertyValue('--expert-x')),y:parseFloat(root.style.getPropertyValue('--expert-y')),w:card.offsetWidth,h:card.offsetHeight}:layout();
  const r=returnFocus.getBoundingClientRect();
  const rw=Math.max(12,r.width),rh=Math.max(12,r.height);
  const tx=Math.min(innerWidth-rw,Math.max(0,r.left)),ty=Math.min(innerHeight-rh,Math.max(0,r.top));
  const small={transform:`translate3d(${tx-x}px,${ty-y}px,0) scale(${rw/w},${rh/h})`,borderRadius:'50%',opacity:0};
  const full=fullFrame();
  const frames=next?[from||small,full]:[from||full,small];
  const finish=()=>{
   if(id!==version)return;
   if(next){
    root.classList.add('is-ready');root.classList.remove('is-morphing','is-closing');
    layout();scheduleImageMotion();close.focus({preventScroll:true});
    if(cinematic)cancelExpertiseReveal=waitForExpertiseFilm(video,reduced.matches,()=>{
      if(id===version&&opened)root.classList.add('is-expertise-revealed');
    });
   }else{
    root.classList.remove('is-visible','is-ready','is-closing','is-morphing','is-expertise-revealed');
    review?.setOpen(false);video?.pause();setOverlayLock(root,false);
    if(restoreFocus&&focusWasInside&&!activeClose&&document.activeElement===document.body)returnFocus.focus({preventScroll:true});
   }
   animation?.cancel();animation=null;
  };
  if(reduced.matches){finish();return;}
  animation=card.animate(frames,{duration:next?620:640,easing:next?'cubic-bezier(.22,.75,.2,1)':'cubic-bezier(.4,0,.22,1)',fill:'both'});
  animation.finished.then(finish).catch(()=>{});
 }
 close.addEventListener('click',()=>setOpen(false));document.addEventListener('keydown',e=>{if(opened&&e.key==='Escape'){e.preventDefault();setOpen(false);}});document.addEventListener('pointerdown',e=>{if(opened&&!card.contains(e.target)&&!trigger.contains(e.target))setOpen(false,false);});window.addEventListener('resize',()=>{if(opened&&!animation)layout();});return ()=>setOpen(!opened);
}

// Called only once the outer window has finished its opening morph. Use the
// first available film frame, or a bounded poster fallback on slower devices.
function waitForExpertiseFilm(video,reduced,reveal){
 if(reduced){reveal();return ()=>{};}
 let cancelled=false,timer=0,phase=0;
 const events=['loadeddata','playing','error'];
 const detach=()=>{clearTimeout(timer);events.forEach(event=>video?.removeEventListener(event,ready));};
 function ready(){
  if(cancelled||phase)return;
  detach();
  phase=setTimeout(()=>{if(!cancelled)reveal();},100);
 }
 if(!video||video.readyState>=2||video.error){ready();}
 else{
  events.forEach(event=>video.addEventListener(event,ready));
  timer=setTimeout(ready,1000);
 }
 return ()=>{cancelled=true;detach();clearTimeout(phase);};
}

function setupReviews(root){
 const data=[...testimonials.map(entry=>({entry,type:'testimonial'})),...milestones.map(entry=>({entry,type:'milestone'}))];
 const box=root.querySelector('.eg-review-carousel'),stage=box.querySelector('.eg-review-stage'),dots=box.querySelector('.eg-review-dots'),bar=box.querySelector('.eg-review-progress i'),pause=box.querySelector('[data-review="pause"]');
 let index=0,timer=0,stageAnimation=null,open=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=false,focus=false;const duration=10000;
 dots.innerHTML=data.map(({type},i)=>`<button type="button" aria-label="${type==='testimonial'?'Show feedback from':'Show news about'} ${data[i].entry[0]}" data-index="${i}"></button>`).join('');
 function stop(){clearTimeout(timer);bar.style.animation='none';}
 function schedule(){stop();if(!open||paused||hover||focus||document.hidden)return;void bar.offsetWidth;bar.style.animation=`egReviewProgress ${duration}ms linear forwards`;timer=setTimeout(()=>show(index+1),duration);}
 function show(i){index=(i+data.length)%data.length;const {entry:[name,role,copy,theme],type}=data[index];stage.dataset.entryType=type;const news=type==='milestone';stage.querySelector('.eg-review-kind').textContent=news?'Company news · archived announcement':theme||'Customer testimonial';const headline=stage.querySelector('.eg-review-news-title');headline.hidden=!news;headline.textContent=news?name:'';stage.querySelector('.eg-review-initials').textContent=news?'EG':name.split(' ').map(word=>word[0]).slice(0,2).join('');stage.querySelector('.eg-review-copy').textContent=copy;stage.querySelector('strong').textContent=news?'Electric Group Ltd.':name;stage.querySelector('small').textContent=role;const source=box.querySelector('.eg-review-header a');source.href=news?'https://www.electricgroup.ca/newsandevents.html':'https://www.electricgroup.ca/testimonials.html';source.textContent=news?'Original news ↗':'Original feedback ↗';box.querySelector('.eg-review-count').textContent=`${index+1} / ${data.length}`;dots.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-current',String(j===index)));stageAnimation?.cancel();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)stageAnimation=stage.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'});schedule();}
 function updatePause(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play carousel':'Pause carousel');stage.setAttribute('aria-live',paused?'polite':'off');}
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.index!==undefined)show(Number(b.dataset.index));else if(b.dataset.review==='prev')show(index-1);else if(b.dataset.review==='next')show(index+1);else if(b.dataset.review==='pause'){paused=!paused;updatePause();schedule();}});
 box.addEventListener('mouseenter',()=>{hover=true;stop();});box.addEventListener('mouseleave',()=>{hover=false;schedule();});box.addEventListener('focusin',()=>{focus=true;stop();});box.addEventListener('focusout',e=>{if(!box.contains(e.relatedTarget)){focus=false;schedule();}});document.addEventListener('visibilitychange',schedule);updatePause();show(0);return {stopRotation(){open=false;stop();},setOpen(value){open=value;if(value)show(0);else {stop();stageAnimation?.cancel();}}};
}

function setupCapabilityPanel(root,data=capabilityContent,topic='capability'){
 const panel=root.querySelector('.eg-cap-glass'),stage=root.querySelector('.eg-cap-stage'),dots=root.querySelector('.eg-cap-dots'),button=root.querySelector('.eg-cap-explore'),pause=root.querySelector('.eg-cap-pause');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,requested=0,timer=0,active=false,paused=reduced.matches,hover=false,focus=false,panelAnimation=null,stageAnimation=null,serial=0;
 dots.innerHTML=data.map((d,i)=>`<button type="button" aria-label="${d.title}" data-index="${i}"></button>`).join('');
 function render(){
  const item=data[index];
  stage.innerHTML=`<h3>${item.title}</h3><div class="eg-cap-graphic">${item.graphic}</div><p>${item.copy}</p><ul class="eg-cap-detail-list">${item.details.map(detail=>`<li>${detail}</li>`).join('')}</ul>`;
  dots.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));
 }
 function stop(){clearTimeout(timer);timer=0;}
 function schedule(){stop();if(active&&!paused&&!hover&&!focus&&!document.hidden)timer=setTimeout(()=>change(index+1,false),14000);}
 function cancelMotion(){panelAnimation?.cancel();stageAnimation?.cancel();panelAnimation=stageAnimation=null;}
 function updatePause(){pause.textContent=paused?'Play':'Pause';pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',`${paused?'Resume':'Pause'} automatic ${topic} rotation`);}
 async function change(i,manual=true){
  if(!active)return;
  stop();const next=(i+data.length)%data.length;requested=next;
  const token=++serial;
  const panelState=panelAnimation?getComputedStyle(panel):null,stageState=stageAnimation?getComputedStyle(stage):null;
  const fromPanel=panelState?{transform:panelState.transform,borderRadius:panelState.borderRadius}:{transform:'scale(1)',borderRadius:'24px'};
  const fromStage=stageState?{opacity:Number(stageState.opacity),transform:stageState.transform}:{opacity:1,transform:'none'};
  cancelMotion();stage.setAttribute('aria-live',manual||paused?'polite':'off');
  if(!reduced.matches){
   panelAnimation=panel.animate([fromPanel,{transform:'scale(.94,.96)',borderRadius:'38% 26% 34% 24%'}],{duration:210,easing:'cubic-bezier(.4,0,.7,1)',fill:'forwards'});
   stageAnimation=stage.animate([fromStage,{opacity:0,transform:'translateY(5px)'}],{duration:190,easing:'ease-in',fill:'forwards'});
   try{await panelAnimation.finished;}catch{return;}
  }
  if(token!==serial)return;
  index=next;requested=index;render();cancelMotion();
  if(!reduced.matches){
   panelAnimation=panel.animate([{transform:'scale(.94,.96)',borderRadius:'38% 26% 34% 24%'},{transform:'scale(1)',borderRadius:'24px'}],{duration:400,easing:'cubic-bezier(.2,.75,.2,1)'});
   stageAnimation=stage.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:390,easing:'ease-out'});
  }
  schedule();
 }
 button.addEventListener('click',()=>change(requested+1,true));
 button.addEventListener('pointermove',e=>{const r=button.getBoundingClientRect();button.style.setProperty('--cx',`${e.clientX-r.left}px`);button.style.setProperty('--cy',`${e.clientY-r.top}px`);});
 dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b)change(Number(b.dataset.index),true);});
 pause.addEventListener('click',()=>{paused=!paused;updatePause();schedule();});
 panel.addEventListener('mouseenter',()=>{hover=true;stop();});
 panel.addEventListener('mouseleave',()=>{hover=false;schedule();});
 panel.addEventListener('focusin',()=>{focus=true;stop();});
 panel.addEventListener('focusout',e=>{if(!panel.contains(e.relatedTarget)){focus=false;schedule();}});
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{paused=reduced.matches;updatePause();schedule();});
 updatePause();render();
 return {setOpen(v){active=v;if(v){schedule();}else{stop();serial++;cancelMotion();hover=focus=false;requested=index=0;render();}},stopRotation(){active=false;stop();}};
}
