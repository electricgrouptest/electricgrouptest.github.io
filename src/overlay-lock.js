// Shared ownership of the background while any navigation surface is visible.
// Keep the lock through closing animations and through menu-to-window handoffs.
const owners=new Set();
const playbackOwners=new Set();
const films='#eg-mount .eg-hero-film,#eg-mount .eg-project-film';
let savedX=0,savedY=0,mount=null,mountWasInert=false;
export const isOverlayLocked=()=>owners.size>0;
// A dropdown locks scrolling but does not stop the main-page films.
export const isPagePlaybackPaused=()=>playbackOwners.size>0;
function pausePageFilms(){document.querySelectorAll(films).forEach(video=>video.pause());}
function restorePosition(){
 if(isOverlayLocked()&&(window.scrollX!==savedX||window.scrollY!==savedY))
  window.scrollTo({left:savedX,top:savedY,behavior:'instant'});
}
function isWindowScroll(event){
 return event.composedPath().some(el=>el instanceof HTMLElement&&el.matches('.eg-expertise-window.is-visible .eg-expertise-inner,#eg-diagonal-menu .eg-diagonal-links,#eg-register-panel .eg-register-message'));
}
function preventPageGesture(event){
 if(!isOverlayLocked()||event.ctrlKey||event.metaKey||isWindowScroll(event))return;
 if(event.cancelable)event.preventDefault();
}
function preventPageKey(event){
 if(!isOverlayLocked()||isWindowScroll(event)||event.altKey||event.ctrlKey||event.metaKey)return;
 if(!['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key))return;
 const tag=event.target;
 if(tag instanceof HTMLElement&&(tag.matches('input,textarea,select,[contenteditable=true]')||event.key===' '&&tag.closest('button,a,summary,[role=button]')))return;
 event.preventDefault();
}
// A late autoplay response may race a lock; never let a page film restart behind a window.
document.addEventListener('play',event=>{if(isPagePlaybackPaused()&&event.target instanceof Element&&event.target.matches(films))event.target.pause();},true);
window.addEventListener('scroll',restorePosition,{passive:true});
// A non-passive touchmove handler on the normal homepage makes WebKit wait
// for JavaScript before scrolling. Install these guards only for an active
// overlay; native touch scrolling remains compositor-driven everywhere else.
function enableGestureGuards(){
 window.addEventListener('wheel',preventPageGesture,{passive:false,capture:true});
 window.addEventListener('touchmove',preventPageGesture,{passive:false,capture:true});
 document.addEventListener('keydown',preventPageKey,true);
}
function disableGestureGuards(){
 window.removeEventListener('wheel',preventPageGesture,true);
 window.removeEventListener('touchmove',preventPageGesture,true);
 document.removeEventListener('keydown',preventPageKey,true);
}
export function setOverlayLock(owner,open,{pauseFilms=true}={}){
 const before=isOverlayLocked(),wasPaused=isPagePlaybackPaused();
 if(open){
  owners.add(owner);
  if(pauseFilms)playbackOwners.add(owner);else playbackOwners.delete(owner);
 }else{
  owners.delete(owner);playbackOwners.delete(owner);
 }
 const locked=isOverlayLocked(),paused=isPagePlaybackPaused();
 if(before!==locked){
  if(locked){
   enableGestureGuards();
   savedX=window.scrollX;savedY=window.scrollY;
   mount=document.getElementById('eg-mount');mountWasInert=!!mount?.inert;
   if(mount)mount.inert=true;
   document.documentElement.classList.add('eg-overlay-locked');
   document.body.classList.add('eg-overlay-locked');
  }else{
   disableGestureGuards();
   document.documentElement.classList.remove('eg-overlay-locked');
   document.body.classList.remove('eg-overlay-locked');
   if(mount)mount.inert=mountWasInert;
   mount=null;
   window.scrollTo({left:savedX,top:savedY,behavior:'instant'});
  }
 }
 if(!wasPaused&&paused)pausePageFilms();
 // Playback ownership can change even while scroll ownership stays locked,
 // for example during the dropdown-to-card transition. Notify the reel of both.
 if(before!==locked||wasPaused!==paused)document.dispatchEvent(new Event('eg-overlay-lock-change'));
}
