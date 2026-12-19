/* Basic ConsentMode: the container loads only after an enabled purpose is accepted. */
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
const denied={analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
window.gtag('consent','default',denied);
const key='pai_igor_privacy_v1', lifetime=180*86400000;
// Enable only when the corresponding Google tags and consent checks are configured.
const active={analytics:true,ads:true};
let record=null;
try{record=JSON.parse(localStorage.getItem(key)||'null')}catch{}
if(!record||typeof record.analytics!=='boolean'||typeof record.ads!=='boolean'||!Number.isFinite(record.at)||Date.now()-record.at>lifetime||record.at>Date.now())record=null;
const panel=document.querySelector('#privacy-panel');
const settings=document.querySelector('#privacy-settings');
const analytics=document.querySelector('#privacy-analytics');
const ads=document.querySelector('#privacy-ads');
let loaded=false;
function apply(){const a=!!(active.analytics&&record?.analytics),b=!!(active.ads&&record?.ads);window.gtag('consent','update',{analytics_storage:a?'granted':'denied',ad_storage:b?'granted':'denied',ad_user_data:b?'granted':'denied',ad_personalization:'denied'});window.paiIgorMeasurementAllowed=a||b;if((a||b)&&!loaded){loaded=true;window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtm.js?id=GTM-5KT2PMST';document.head.appendChild(script);}}

function openPanel(custom=false){if(!panel)return;panel.hidden=false;settings.hidden=!custom;analytics.checked=!!record?.analytics;ads.checked=!!record?.ads;analytics.disabled=!active.analytics;ads.disabled=!active.ads;document.body.classList.add('privacy-open');}
function closePanel(){panel.hidden=true;document.body.classList.remove('privacy-open');}
function save(a,b){record={analytics:active.analytics&&a,ads:active.ads&&b,at:Date.now(),version:1};try{localStorage.setItem(key,JSON.stringify(record))}catch{}const wasLoaded=loaded;apply();closePanel();if(wasLoaded)location.reload();}
apply();
if(panel){panel.querySelector('[data-privacy="accept"]').addEventListener('click',()=>save(true,true));panel.querySelector('[data-privacy="reject"]').addEventListener('click',()=>save(false,false));panel.querySelector('[data-privacy="custom"]').addEventListener('click',()=>openPanel(true));panel.querySelector('[data-privacy="save"]').addEventListener('click',()=>save(analytics.checked,ads.checked));}
document.querySelectorAll('[data-privacy-open]').forEach(b=>b.addEventListener('click',()=>openPanel(true)));
if((active.analytics||active.ads)&&!record)openPanel();
document.querySelectorAll('[data-privacy-open]').forEach(b=>b.hidden=!(active.analytics||active.ads));

document.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&(a.href.indexOf('wa.me/')>-1||a.href.indexOf('api.whatsapp.com')>-1))window.dataLayer.push({event:'whatsapp_click'});});
