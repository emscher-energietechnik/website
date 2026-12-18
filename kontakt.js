(function(){
  var f=document.getElementById('kontaktform'); if(!f) return;
  var en=(document.documentElement.lang||'').indexOf('en')===0;
  var box=document.getElementById('fmsg');
  var MAIL='info@emscher-energietechnik.de', WA='491786612318', TEL='+491786612318';
  var L=en?{subj:'Inquiry via website: ',name:'Name',firma:'Company',email:'E-Mail',tel:'Phone',ort:'Site',thema:'Topic',
    ok:'Thank you – your request has been sent.',okt:'We will usually get back to you within one working day.',
    fb:'Almost done: your email app is opening with the prepared message.',fbt:'Just press “Send” there. If nothing opens, use one of these options:',
    m:'Open email',w:'Send via WhatsApp',c:'Copy text',cd:'Copied',p:'Call',sending:'Sending …'}
   :{subj:'Anfrage über die Webseite: ',name:'Name',firma:'Firma',email:'E-Mail',tel:'Telefon',ort:'Standort',thema:'Thema',
    ok:'Vielen Dank – Ihre Anfrage ist bei uns eingegangen.',okt:'Wir melden uns in der Regel innerhalb eines Werktags.',
    fb:'Fast geschafft: Ihr E-Mail-Programm öffnet sich mit der fertigen Anfrage.',fbt:'Bitte dort nur noch auf „Senden“ klicken. Falls sich nichts öffnet, nutzen Sie einfach einen dieser Wege:',
    m:'E-Mail öffnen',w:'Per WhatsApp senden',c:'Text kopieren',cd:'Kopiert',p:'Anrufen',sending:'Wird gesendet …'};
  function v(n){var el=f.elements[n];return el?String(el.value||'').trim():'';}
  function text(){
    return L.name+': '+v('name')+'\n'+L.firma+': '+v('firma')+'\n'+L.email+': '+v('email')+'\n'+L.tel+': '+v('telefon')+
      (v('standort')?'\n'+L.ort+': '+v('standort'):'')+'\n'+L.thema+': '+v('thema')+'\n\n'+v('nachricht');
  }
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function done(){
    box.innerHTML='<div class="fmsg"><b>'+L.ok+'</b><span>'+L.okt+'</span></div>';
    f.querySelectorAll('input:not([type=hidden]),select,textarea,button').forEach(function(el){el.disabled=true;});
  }
  function fallback(){
    var subj=L.subj+v('thema'), body=text();
    var mail='mailto:'+MAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
    var wa='https://wa.me/'+WA+'?text='+encodeURIComponent(subj+'\n\n'+body);
    box.innerHTML='<div class="fmsg"><b>'+L.fb+'</b><span>'+L.fbt+'</span><div class="act">'+
      '<a class="btn go" href="'+esc(mail)+'">'+L.m+'</a>'+
      '<a class="btn" href="'+esc(wa)+'" target="_blank" rel="noopener">'+L.w+'</a>'+
      '<button class="btn ghost" type="button" id="fcopy">'+L.c+'</button>'+
      '<a class="btn ghost" href="tel:'+TEL+'">'+L.p+'</a></div></div>';
    var c=document.getElementById('fcopy');
    c.addEventListener('click',function(){var t=subj+'\n\n'+body;
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){c.textContent=L.cd;}).catch(function(){
        var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');c.textContent=L.cd;}catch(e){}ta.remove();});});
    window.location.href=mail;
  }
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(f.website && f.website.value){return;}
    if(!f.checkValidity()){ f.reportValidity(); return; }
    var b=f.querySelector('button[type=submit]'), old=b.textContent; b.disabled=true; b.textContent=L.sending;
    var ctl=window.AbortController?new AbortController():null; var tm=setTimeout(function(){if(ctl)ctl.abort();},12000);
    fetch(f.getAttribute('action')||'anfrage.php',{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'},signal:ctl?ctl.signal:undefined})
      .then(function(r){if(!r.ok)throw 0;return r.json();})
      .then(function(j){clearTimeout(tm);if(j&&j.ok){done();}else{throw 0;}})
      .catch(function(){clearTimeout(tm);b.disabled=false;b.textContent=old;fallback();});
  });
})();
