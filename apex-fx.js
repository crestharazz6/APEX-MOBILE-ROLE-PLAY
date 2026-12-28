/* APEX FX: add-on only. It does not change your text, links or theme colours. */
(function(){
var css=`
*{-webkit-tap-highlight-color:transparent}
img{max-width:100%}
.ax-grid{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))!important;gap:14px!important;align-items:stretch!important}
.ax-card{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:8px;box-sizing:border-box!important;min-width:0!important;width:100%!important;height:auto!important;margin:0!important;overflow:hidden;overflow-wrap:anywhere}
.ax-time{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;width:100%!important;max-width:480px;margin-left:auto!important;margin-right:auto!important}
.ax-time>*{box-sizing:border-box!important;min-width:0!important;width:auto!important;margin:0!important;padding-left:2px!important;padding-right:2px!important;text-align:center}
.ax-ico{display:inline-grid;place-items:center;flex:none;width:46px;height:46px;border-radius:14px 4px 14px 4px;color:#fff;background:linear-gradient(135deg,#ff3d54,#7b2cff);box-shadow:0 0 16px rgba(255,61,84,.45),inset 0 0 0 1px rgba(255,255,255,.3);vertical-align:middle;transition:transform .35s cubic-bezier(.3,1.8,.5,1)}
.ax-ico svg{width:58%;height:58%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ax-mini{width:24px;height:24px;border-radius:8px 2px 8px 2px;margin-right:6px;box-shadow:none}
a,button{touch-action:manipulation}
.ax-tap{transition:scale .18s,filter .18s}
.ax-down{scale:.95;filter:brightness(1.3)}
.ax-down .ax-ico{transform:rotate(-12deg) scale(1.18)}
.ax-ripple{position:fixed;z-index:2147483647;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;border:2px solid #ff3d54;box-shadow:0 0 12px #7b2cff;pointer-events:none;animation:axr .55s ease-out forwards}
@keyframes axr{to{transform:scale(5);opacity:0}}
@media (prefers-reduced-motion:reduce){.ax-ripple{display:none}.ax-tap,.ax-ico{transition:none}}
`;
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);

var P={
home:'<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
city:'<path d="M3 21h18M5 21V9l5-3v15M10 21V3h9v18M13 7h3M13 11h3M13 15h3"/>',
rules:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',
shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6"/>',
rocket:'<path d="M12 2c5 3 6 9 3 14H9C6 11 7 5 12 2zM9 13l-4 3v4l4-2M15 13l4 3v4l-4-2M12 19v3"/><circle cx="12" cy="9" r="2"/>',
news:'<path d="M3 10v4h4l9 5V5l-9 5zM19 9a4 4 0 010 6"/>',
chat:'<path d="M4 4h16v13H10l-5 4v-4H4zM8 10h.01M12 10h.01M16 10h.01"/>',
down:'<path d="M12 3v12M7 11l5 5 5-5M4 21h16"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
car:'<path d="M3 17v-5l3-6h12l3 6v5zM3 12h18M7 17v3M17 17v3"/>',
cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
party:'<path d="M4 21l5-13 7 7zM14 4v3M20 10h-3M19 5l-3 3"/>',
star:'<path d="M12 3l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z"/>'
};
function icon(k,mini){var e=document.createElement('span');e.className='ax-ico'+(mini?' ax-mini':'');e.setAttribute('aria-hidden','true');if(P[k])e.innerHTML='<svg viewBox="0 0 24 24">'+P[k]+'</svg>';else{e.textContent=k;e.style.fontSize=mini?'13px':'24px'}return e}

/* emoji -> custom icon */
var E={'🏠':'home','🌇':'city','🏙':'city','🌆':'city','📜':'rules','📋':'rules','🛡':'shield','👮':'shield','🚓':'shield','🚀':'rocket','📢':'news','📣':'news','💬':'chat','⬇':'down','📥':'down','👤':'user','👥':'user','🚗':'car','🚕':'car','🚑':'cross','🏥':'cross','⭐':'star','🏛':'city','🚘':'car','💰':'money','🎉':'party'};
var re=new RegExp('('+Object.keys(E).join('|')+'|\\p{Emoji_Presentation})\\uFE0F?','u');
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],n;
while((n=w.nextNode()))if(!/SCRIPT|STYLE|TEXTAREA|OPTION/.test(n.parentNode.nodeName)&&re.test(n.nodeValue))nodes.push(n);
nodes.forEach(function(t){var m;while(t&&(m=t.nodeValue.match(re))){var rest=t.splitText(m.index);var after=rest.splitText(m[0].length);rest.replaceWith(icon(E[m[1]]||m[1]));t=after}});

/* nav icons */
var NAV={'home':'home','about game':'city','rp rules':'rules','organisations':'shield','how to join':'rocket','announcements':'news','join community':'chat','sign in':'user','staff':'shield','players':'user','report':'news','administrator':'star','leadership':'star','faq':'chat','admin':'shield'};
document.querySelectorAll('a,button').forEach(function(a){
 var k=NAV[a.textContent.trim().toLowerCase()];
 if(k&&!a.querySelector('.ax-ico'))a.prepend(icon(k,true));
});

/* feature cards */
document.querySelectorAll('a').forEach(function(a){
 if(!/OPEN/.test(a.textContent))return;
 a.classList.add('ax-card');a.parentElement.classList.add('ax-grid');
});

/* countdown boxes */
var d=[].find.call(document.body.querySelectorAll('*'),function(e){return !e.children.length&&e.textContent.trim()==='DAYS'});
if(d&&d.parentElement.parentElement.children.length===4)d.parentElement.parentElement.classList.add('ax-time');

/* touch animation */
var last=null;
function up(){if(last){last.classList.remove('ax-down');last=null}}
addEventListener('pointerdown',function(e){
 var r=document.createElement('span');r.className='ax-ripple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';
 document.body.appendChild(r);setTimeout(function(){r.remove()},600);
 up();last=e.target.closest('a,button,.ax-card');
 if(last)last.classList.add('ax-tap','ax-down');
},{passive:true});
addEventListener('pointerup',up);addEventListener('pointercancel',up);
})();
