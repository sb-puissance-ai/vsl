/* Bandeau cookies + suivi.
   Rien ne se charge avant l'accord du visiteur :
   - « mesure »    : Microsoft Clarity et statistiques nominatives de Wistia
   - « publicite » : pixel Meta
   Le choix est gardé 6 mois, puis redemandé. Le lien « Gérer les cookies » (pied de page) le rouvre.
   Les identifiants se règlent dans config.js. */
(function(){
  var c = window.PUISSANCE_CONFIG || {}, d = document, KEY = 'pai_cookies', SIX_MOIS = 182*864e5;
  var PIXEL = String(c.metaPixel||'').trim(), CLARITY = String(c.clarity||'').trim();
  window.dataLayer = window.dataLayer || [];

  /* ---------- Choix enregistré ---------- */
  function lire(){
    try{ var o=JSON.parse(localStorage.getItem(KEY)); if(o && o.date && Date.now()-o.date<SIX_MOIS) return o; }catch(e){}
    return null;
  }
  var choix = lire(), charge = {};

  /* ---------- Outils, chargés seulement après accord ---------- */
  function chargerClarity(){
    if(!CLARITY || charge.clarity) return; charge.clarity=true;
    window.clarity = window.clarity || function(){ (window.clarity.q=window.clarity.q||[]).push(arguments); };
    window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
    var s=d.createElement('script'); s.async=true; s.src='https://www.clarity.ms/tag/'+CLARITY; d.head.appendChild(s);
  }
  function chargerPixel(){
    if(!PIXEL || charge.pixel) return; charge.pixel=true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL);
    window.fbq('track', 'PageView');
    // Page merci : la réservation est comptée dès que la publicité est acceptée
    if(window.PAI_CONVERSION) window.fbq('track', window.PAI_CONVERSION);
  }
  function wistia(ok){ (window._wq=window._wq||[]).push(function(W){ try{ W.consent(!!ok); }catch(e){} }); }
  function appliquer(){
    wistia(choix && choix.mesure);          // sans accord : lecture anonyme
    if(choix && choix.mesure) chargerClarity();
    if(choix && choix.publicite) chargerPixel();
  }
  function effacerCookies(){
    var h=location.hostname.split('.');
    ['_clck','_clsk','_fbp','_fbc'].forEach(function(n){
      var fin=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'; d.cookie=fin;
      for(var i=0;i<h.length-1;i++) d.cookie=fin+';domain=.'+h.slice(i).join('.');
    });
  }
  function enregistrer(mesure, publicite){
    var retrait = (charge.clarity && !mesure) || (charge.pixel && !publicite);
    choix={mesure:mesure, publicite:publicite, date:Date.now()};
    try{ localStorage.setItem(KEY, JSON.stringify(choix)); }catch(e){}
    fermer();
    if(retrait){
      if(charge.clarity) window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});
      if(charge.pixel) window.fbq('consent','revoke');
      effacerCookies(); wistia(mesure);
      setTimeout(function(){ location.reload(); },150);   // repart sans les outils refusés
      return;
    }
    appliquer();
  }

  appliquer();

  /* ---------- Bandeau ---------- */
  var css = '.ck{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:60;max-width:460px;margin:0 auto;background:#fff;color:#171B20;border-radius:20px;padding:14px;box-shadow:0 0 0 1px #E4E7EC,0 18px 48px -8px rgba(23,27,32,.3);font-size:14px;line-height:1.4;animation:ckin .35s cubic-bezier(.2,.8,.2,1) both}'
    +'@keyframes ckin{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}'
    +'.ck p{margin:0;color:#353B45}.ck p b{color:#171B20}'
    +'.ck-t{display:flex;gap:12px;align-items:flex-start}.ck-i{flex:none;width:40px;height:40px;margin-top:2px}.ck-j{color:#6B7280}'
    +'.ck-l{background:none;border:0;padding:0;font:inherit;font-weight:600;color:#0052CC;text-decoration:underline;text-underline-offset:2px;cursor:pointer}'
    +'.ck-b{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}'
    +'.ck-b button{min-height:46px;border:0;border-radius:13px;background:#EBF2FD;color:#0052CC;font:inherit;font-size:16px;font-weight:700;cursor:pointer}'
    +'.ck-b button:hover{background:#DCE8FC}.ck button:active{transform:scale(.98)}'
    +'.ck-d{margin-top:12px;border-top:1px solid #E4E7EC}.ck-d[hidden]{display:none}'
    +'.ck-d label{display:grid;grid-template-columns:1fr 24px;gap:12px;align-items:center;padding:11px 0;border-bottom:1px solid #E4E7EC;cursor:pointer}'
    +'.ck-d label b{display:block;font-size:15px}.ck-d label span span{display:block;font-size:13px;color:#6B7280}'
    +'.ck-d input{width:22px;height:22px;margin:0;accent-color:#0068FF}'
    +'.ck-d .ck-b{grid-template-columns:1fr}.ck-d a{color:#0052CC}.ck-n{margin-top:10px!important;font-size:13px;color:#6B7280!important}'
    +'.ck{max-height:calc(100vh - 24px);overflow:auto}'
    +'.sticky{transition:transform .3s cubic-bezier(.2,.8,.2,1),bottom .25s}.ck-open .sticky.on{bottom:var(--ck-h,0px)}'
    +'.ck-g{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}'
    +'@media (min-width:700px){.ck{left:20px;right:20px;bottom:20px;max-width:none;padding:16px 20px;display:grid;grid-template-columns:1fr auto;gap:0 28px;align-items:center}'
    +'.ck-t{align-items:center}.ck-t p{max-width:820px}.ck>.ck-b{margin-top:0;grid-template-columns:auto auto}.ck>.ck-b button{padding:0 22px;white-space:nowrap}'
    +'.ck-d{grid-column:1/-1}.ck-d .ck-b{justify-content:end}.ck-d .ck-b button{padding:0 22px}}'
    +'@media (prefers-reduced-motion:reduce){.ck{animation:none}}';
  var COOKIE = '<svg class="ck-i" viewBox="0 0 48 48" aria-hidden="true">'
    +'<path d="M24 4a20 20 0 1 0 20 20.6 6 6 0 0 1-7.4-5.2 6.5 6.5 0 0 1-7.2-7.6A6 6 0 0 1 24 4z" fill="#E3A766" stroke="#B9783A" stroke-width="2" stroke-linejoin="round"/>'
    +'<g fill="#6B3F1D"><circle cx="17" cy="16" r="2.8"/><circle cx="13" cy="27" r="2.4"/><circle cx="24" cy="25" r="3"/><circle cx="21" cy="36" r="2.6"/><circle cx="33" cy="31" r="2.8"/></g>'
    +'<g fill="#B9783A"><circle cx="39" cy="8" r="1.7"/><circle cx="43.5" cy="13" r="1.2"/></g></svg>';
  var boite=null, retour=null;

  function hauteur(){ if(boite) d.documentElement.style.setProperty('--ck-h',(boite.offsetHeight+(window.innerWidth>=700?10:14))+'px'); }
  function fermer(){
    if(!boite) return; boite.remove(); boite=null;
    d.documentElement.classList.remove('ck-open');
    if(retour){ retour.focus({preventScroll:true}); retour=null; }
  }
  function ouvrir(detail){
    if(boite) fermer();
    boite=d.createElement('div'); boite.className='ck';
    boite.setAttribute('role','dialog'); boite.setAttribute('aria-label','Choix des cookies');
    boite.innerHTML='<div class="ck-t">'+COOKIE+'<p>Nous utilisons des cookies pour améliorer votre expérience, mesurer l\'audience et personnaliser nos publicités. <span class="ck-j">(Nous, en tout cas, on adore manger des cookies 😋)</span> <button type="button" class="ck-l" data-ck="detail" aria-expanded="false">Personnaliser</button></p></div>'
      +'<div class="ck-b" data-ck="simple"><button type="button" data-ck="non">Tout refuser</button><button type="button" data-ck="oui">Tout accepter</button></div>'
      +'<div class="ck-d" hidden>'
      +'<label><span><b>Mesure d\'audience</b><span>Microsoft Clarity enregistre la navigation sur la page (clics, défilement). Wistia compte les lectures de la vidéo.</span></span><input type="checkbox" id="ck-mesure"></label>'
      +'<label><span><b>Publicité</b><span>Meta (Facebook, Instagram) mesure et personnalise nos publicités.</span></span><input type="checkbox" id="ck-pub"></label>'
      +'<p class="ck-n">Votre choix est gardé 6 mois. Vous pouvez le changer avec « Gérer les cookies », en bas de page. <a href="https://www.puissance.ai/confidentialite" target="_blank" rel="noopener">Confidentialité</a></p>'
      +'<div class="ck-b"><button type="button" data-ck="ok">Enregistrer mon choix</button></div></div>';
    d.body.appendChild(boite);
    var m=boite.querySelector('#ck-mesure'), p=boite.querySelector('#ck-pub'), lien=boite.querySelector('.ck-l');
    m.checked=!!(choix&&choix.mesure); p.checked=!!(choix&&choix.publicite);
    function deplier(){ var z=boite.querySelector('.ck-d'); z.hidden=!z.hidden; lien.setAttribute('aria-expanded',String(!z.hidden)); hauteur(); }
    boite.addEventListener('click',function(e){
      var b=e.target.closest('button[data-ck]'); if(!b) return;
      var a=b.getAttribute('data-ck');
      if(a==='detail') deplier();
      else if(a==='oui') enregistrer(true,true);
      else if(a==='non') enregistrer(false,false);
      else if(a==='ok') enregistrer(m.checked,p.checked);
    });
    if(detail) deplier();
    d.documentElement.classList.add('ck-open'); hauteur();
  }

  function demarrer(){
    var s=d.createElement('style'); s.textContent=css; d.head.appendChild(s);
    d.querySelectorAll('[data-cookies]').forEach(function(b){
      b.addEventListener('click',function(){ ouvrir(true); retour=b; boite.querySelector('input').focus({preventScroll:true}); });
    });
    window.addEventListener('resize',hauteur);
    if(!choix) ouvrir(false);
  }
  if(d.readyState==='loading') d.addEventListener('DOMContentLoaded',demarrer); else demarrer();
})();
