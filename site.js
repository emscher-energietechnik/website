(function(){
  var KEY='emscher_anfrage';
  function get(k){try{var x=sessionStorage.getItem(k);return x?JSON.parse(x):null;}catch(e){return null;}}
  function put(k,v){try{sessionStorage.setItem(k,JSON.stringify(v));}catch(e){}}
  function del(k){try{sessionStorage.removeItem(k);}catch(e){}}
  window.EMSCHER={get:get,put:put,del:del,KEY:KEY};

  // Mobile Navigation
  var top=document.querySelector('.top'), t=document.querySelector('.navtgl');
  if(top&&t){t.addEventListener('click',function(){var o=top.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
    top.querySelectorAll('nav.main a').forEach(function(a){a.addEventListener('click',function(){top.classList.remove('open');t.setAttribute('aria-expanded','false');});});}

  // Formular vorbelegen
  var f=document.getElementById('kontaktform');
  function fill(d){
    if(!f||!d) return;
    if(d.thema){var s=f.elements.thema,hit=false;for(var i=0;i<s.options.length;i++){if(s.options[i].text===d.thema){s.selectedIndex=i;hit=true;}}
      if(!hit){var o=document.createElement('option');o.text=d.thema;s.add(o,0);s.selectedIndex=0;}}
    if(d.nachricht&&!f.elements.nachricht.value) f.elements.nachricht.value=d.nachricht;
    if(d.standort&&f.elements.standort&&!f.elements.standort.value) f.elements.standort.value=d.standort;
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('[data-thema]'); if(!a) return;
    var d={thema:a.getAttribute('data-thema')};
    if(f&&a.getAttribute('href')&&a.getAttribute('href').charAt(0)==='#'){fill(d);} else {put(KEY,d);}
  });
  window.EMSCHER.fill=fill;
  if(f){fill(get(KEY));del(KEY);}
})();
