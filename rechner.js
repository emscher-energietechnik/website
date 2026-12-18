(function(){
  var root=document.getElementById('rechner'); if(!root) return;
  var en=document.documentElement.lang==='en';
  var $=function(id){return document.getElementById(id);};
  var loc=en?'en-GB':'de-DE';
  var eur=new Intl.NumberFormat(loc,{style:'currency',currency:'EUR',maximumFractionDigits:0});
  var num=new Intl.NumberFormat(loc,{maximumFractionDigits:0});
  var pct=new Intl.NumberFormat(loc,{maximumFractionDigits:1});
  var T=en?{erl:'Charging revenue (net)',thg:'GHG quota',strom:'Electricity purchase',geb:'Billing and roaming',fix:'Running costs',inv:'Enter investment',yrs:' years',over:'over 10 years',w1:'The assumed utilisation is very high. Good sites typically reach much lower values.',w2:'With these values the charge point does not cover its running costs.',stand:'GHG price updated daily, as of '}
           :{erl:'Ladeerlöse (netto)',thg:'THG-Quote',strom:'Stromeinkauf',geb:'Abrechnung und Roaming',fix:'Laufende Kosten',inv:'Investition eintragen',yrs:' Jahre',over:'über 10 Jahre',w1:'Die Auslastung ist sehr hoch angesetzt. Typisch sind an guten Standorten deutlich niedrigere Werte – bitte prüfen.',w2:'Mit diesen Werten deckt der Ladepunkt seine laufenden Kosten nicht.',stand:'THG-Preis tagesaktuell, Stand '};
  var ids=['lp','kw','vg','kwhv','tage','wachs','vk','bezug','thg','verl','geb','fix','inv','foe'];
  function v(id){var x=parseFloat(String($(id).value).replace(',','.'));return isFinite(x)?x:0;}
  function yr(n){
    var kwh=v('lp')*v('vg')*Math.pow(1+v('wachs')/100,n)*v('kwhv')*v('tage');
    var cap=v('lp')*v('kw')*8760; if(cap>0) kwh=Math.min(kwh,cap*.6);
    var e=kwh*v('vk')/1.19, s=kwh*v('bezug')/(1-Math.min(v('verl'),50)/100), g=e*v('geb')/100, t=kwh*v('thg'), f=v('fix');
    return {kwh:kwh,cap:cap,e:e,t:t,s:s,g:g,f:f,p:e+t-s-g-f};
  }
  function row(l,val,max,col,neg){var w=max>0?Math.max(2,Math.abs(val)/max*100):0;return '<div class="r"><span>'+l+'</span><b>'+(neg?'− ':'+ ')+eur.format(Math.abs(val))+'</b><span class="bar"><i style="width:'+w+'%;background:'+col+'"></i></span></div>';}
  function render(){
    var y=yr(0); $('gewinn').textContent=eur.format(y.p); $('gewinn').style.color=y.p>=0?'#5FD39A':'#FF9B7A';
    var m=Math.max(y.e,y.t,y.s,y.g,y.f,1);
    $('flow').innerHTML=row(T.erl,y.e,m,'#2FA36B')+row(T.thg,y.t,m,'#5FD39A')+row(T.strom,y.s,m,'#F2A066',1)+row(T.geb,y.g,m,'#F2A066',1)+row(T.fix,y.f,m,'#F2A066',1);
    $('kwhJahr').textContent=num.format(y.kwh); $('ausl').textContent=y.cap>0?pct.format(y.kwh/y.cap*100)+' %':'–';
    var inv=Math.max(0,v('inv')-v('foe')),cum=-inv,pb=null,sum=0;
    for(var n=0;n<10;n++){var g=yr(n).p,b=cum;cum+=g;sum+=g;if(pb===null&&inv>0&&b<0&&cum>=0)pb=n+(-b/g);}
    $('sum10').textContent=eur.format(sum);
    $('amort').textContent=!(v('inv')>0)?T.inv:pb!==null?pct.format(pb)+T.yrs:T.over;
    var w=[]; if(y.cap>0&&y.kwh/y.cap>.35)w.push(T.w1); if(y.p<0)w.push(T.w2);
    $('warn').hidden=!w.length; $('warn').textContent=w.join(' ');
  }
  ids.forEach(function(id){$(id).addEventListener('input',function(){render();mark('');});});
  var P={markt:{lp:2,kw:150,vg:8,kwhv:30,tage:310,wachs:10},auto:{lp:2,kw:150,vg:5,kwhv:35,tage:300,wachs:10},log:{lp:2,kw:150,vg:6,kwhv:60,tage:300,wachs:10},
    taxi:{lp:2,kw:150,vg:12,kwhv:25,tage:360,wachs:10},hotel:{lp:2,kw:150,vg:4,kwhv:40,tage:360,wachs:10},fit:{lp:2,kw:150,vg:6,kwhv:30,tage:360,wachs:10}};
  var pills=document.querySelectorAll('[data-preset]');
  function mark(k){pills.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-preset')===k?'true':'false');});}
  function apply(o){Object.keys(o).forEach(function(k){if($(k))$(k).value=o[k];});render();}
  pills.forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-preset');apply(P[k]);mark(k);});});
  try{var h=sessionStorage.getItem('emscher_rechner');if(h){h=JSON.parse(h);sessionStorage.removeItem('emscher_rechner');var pk=h.preset;delete h.preset;apply(h);mark(P[pk]?pk:'');}}catch(e){}
  var ta=$('toAnfrage'),pr=$('doPrint');
  if(pr)pr.addEventListener('click',function(){window.print();});
  if(ta)ta.addEventListener('click',function(){
    var y=yr(0),L=en?['Number of charge points','Power per charge point','Sessions per day per charge point','kWh per session','Operating days','Growth','Selling price','Electricity purchase','GHG revenue','Losses','Billing/roaming','Running costs','Investment','Subsidy']
      :['Ladepunkte','Leistung je Ladepunkt (kW)','Ladevorgänge je Ladepunkt/Tag','kWh je Vorgang','Betriebstage','Wachstum (%/Jahr)','Verkaufspreis (€/kWh brutto)','Strombezug (€/kWh netto)','THG-Erlös (€/kWh)','Ladeverluste (%)','Abrechnung/Roaming (%)','Laufende Kosten (€/Jahr)','Investition (€ netto)','Förderung (€)'];
    var t=(en?'Please check my calculation and send me a site assessment.':'Bitte prüfen Sie meine Rechnung und erstellen Sie mir eine Standortbewertung.')+'\n\n'+
      ids.map(function(id,i){return '– '+L[i]+': '+($(id).value||'–');}).join('\n')+'\n\n'+
      (en?'Result: profit year 1 ':'Ergebnis: Gewinn im 1. Jahr ')+$('gewinn').textContent+', '+num.format(y.kwh)+' kWh/'+(en?'year':'Jahr')+', '+(en?'payback ':'Amortisation ')+$('amort').textContent+'\n\n'+(en?'Site address: ':'Adresse des Standorts: ');
    var d={thema:en?'Free site assessment':'Kostenlose Standortbewertung',nachricht:t};
    var f=document.getElementById('kontaktform');
    if(f&&window.EMSCHER){f.elements.nachricht.value='';EMSCHER.fill(d);f.scrollIntoView({behavior:'smooth'});f.elements.name.focus({preventScroll:true});}
    else{try{sessionStorage.setItem('emscher_anfrage',JSON.stringify(d));}catch(e){}location.href='index.html#kontakt';}
  });
  var base='';
  fetch(base+'emscher-marktdaten.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){
    if(typeof d.thg_eur_kwh==='number'){$('thg').value=d.thg_eur_kwh;$('thgStand').textContent=T.stand+new Date(d.stand).toLocaleDateString(loc);render();}
  }).catch(function(){});
  render();
})();
