(function(){
  var f=document.getElementById('kontaktform'); if(!f) return;
  var en=(document.documentElement.lang||'').indexOf('en')===0;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(f.website && f.website.value){return;}
    if(!f.checkValidity()){ f.reportValidity(); return; }
    var v=function(n){var el=f.elements[n];return el?String(el.value||'').trim():'';};
    var thema=v('thema');
    var subj=(en?'Inquiry via website: ':'Anfrage über die Webseite: ')+thema;
    var body=(en?'Name: ':'Name: ')+v('name')+'\n'+(en?'Company: ':'Firma: ')+v('firma')+'\n'+'E-Mail: '+v('email')+'\n'+(en?'Phone: ':'Telefon: ')+v('telefon')+'\n'+(en?'Topic: ':'Thema: ')+thema+'\n\n'+v('nachricht');
    window.location.href='mailto:info@emscher-energietechnik.de?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
  });
})();
