/**
 * Runs before the first paint, so the splash screen never flashes in late.
 *
 * - `data-motion` on <html> switches the animations on. Without it (no JavaScript, or a visitor who prefers
 *   reduced motion) every element simply shows in its finished state.
 * - `data-splash` is "play" while the logo draws, then "open" while the strips part, then removed.
 *   It plays once per visit. Add ?splash=1 to the address to see it again.
 */
export const SPLASH_MS = 2500;
export const OPEN_MS = 1500;

export const bootScript = `(function(){try{
var d=document.documentElement;
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
d.setAttribute("data-motion","");
addEventListener("load",function(){setTimeout(function(){if(!window.__archerMotion)d.removeAttribute("data-motion")},5000)});
var again=location.search.indexOf("splash=1")>-1,seen=null;
try{seen=sessionStorage.getItem("archer-splash");sessionStorage.setItem("archer-splash","1")}catch(e){}
if(!again&&(seen||location.hash))return;
d.setAttribute("data-splash","play");
var opened=false;
function open(){if(opened)return;opened=true;clearTimeout(t);d.setAttribute("data-splash","open");
setTimeout(function(){d.removeAttribute("data-splash")},${OPEN_MS})}
var t=setTimeout(open,${SPLASH_MS});
addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#splash"))open()});
addEventListener("keydown",function(e){if(e.key==="Escape")open()});
}catch(e){}})();`;
