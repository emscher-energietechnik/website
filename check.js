(function(){
  var w=document.getElementById('wiz'); if(!w) return;
  var en=document.documentElement.lang==='en';
  var $=function(id){return document.getElementById(id);};
  var T=en?{v:['Let’s check together','Suitable with potential','Well suited','Very well suited'],
      kwu:' kW',fl:function(n){return n+' EVs';},sess:'',
      p:{lage:'Close to a motorway or main road',zug:'Accessible around the clock',dauer:'Ideal dwell time for fast charging',kw:'Enough grid capacity for the storage',pv:'Solar can charge cars directly',kon:'No competition nearby',fl:'Own fleet provides base load'},
      m:{lage:'Location away from main roads – visibility matters',zug:'Limited access – earn less from public charging',kw:'Little grid capacity – solar and storage help, we will check',fleetonly:'Private use only: no public revenue, no GHG quota for the public share'},
      clr:'Clarify connection',msg:'Free site assessment please. Results of the site check:',calc:'gridlink.html#rechner'}
    :{v:['Prüfen wir gemeinsam','Geeignet mit Potenzial','Gut geeignet','Sehr gut geeignet'],
      kwu:' kW',fl:function(n){return n+(n===1?' E-Fahrzeug':' E-Fahrzeuge');},
      p:{lage:'Nah an Autobahn oder Bundesstraße',zug:'Rund um die Uhr erreichbar',dauer:'Ideale Verweildauer für Schnellladen',kw:'Genug Anschlussleistung für den Speicher',pv:'Solarstrom kann direkt ins Auto',kon:'Kein Wettbewerb in der Nähe',fl:'Eigene Flotte sorgt für Grundauslastung'},
      m:{lage:'Lage abseits großer Straßen – Sichtbarkeit wird wichtig',zug:'Eingeschränkte Zugänglichkeit – weniger öffentliche Erlöse',kw:'Wenig Anschlussleistung – Solar und Speicher helfen, wir prüfen das',fleetonly:'Nur eigene Nutzung: keine öffentlichen Erlöse und weniger THG-Quote'},
      clr:'Anschluss klären',msg:'Bitte um eine kostenlose Standortbewertung. Ergebnis aus dem Standort-Check:',calc:'gridlink.html#rechner'};
  var BR={markt:25,auto:18,log:20,taxi:22,hotel:18,fit:20,gew:14,sonst:10};
  var BRN=en?{markt:'Supermarket / retail',auto:'Car dealership',log:'Logistics',taxi:'Taxi / fleet',hotel:'Hotel / restaurant',fit:'Fitness / leisure',gew:'Business / industry',sonst:'Other'}
    :{markt:'Supermarkt / Handel',auto:'Autohaus',log:'Spedition / Logistik',taxi:'Taxi / Flotte',hotel:'Hotel / Gastronomie',fit:'Fitness / Freizeit',gew:'Gewerbe / Industrie',sonst:'Sonstiges'};
  function r(n){var x=w.querySelector('input[name='+n+']:checked');return x?x.value:'';}
  var st={};
  function calc(){
    var br=r('branche'),lage=+r('lage'),zug=+r('zugang'),dauer=+r('dauer'),kw=+$('cKw').value,fl=+$('cFl').value,pv=$('cPv').checked,kon=$('cKon').checked;
    $('cKwO').textContent=kw+T.kwu; $('cFlO').textContent=T.fl(fl);
    var s=BR[br]||10;
    s+=[5,12,20][lage-1]||5;
    s+=zug===3?20:zug===2?12:0;
    s+=dauer===3?15:dauer===1?10:8;
    s+=kw>=20?10:kw>=10?6:kw>=5?3:0;
    if(pv)s+=5; if(kon)s+=5; s+=Math.min(10,fl);
    s=Math.max(5,Math.min(100,s));
    var vi=s>=75?3:s>=55?2:s>=35?1:0;
    var perLp=zug===0?0:(s>=75?8:s>=55?6:s>=35?4:3);
    var sess=Math.round(2*perLp+fl*(br==='taxi'?1:0.7));
    var kwh=br==='log'?60:30, need=sess*kwh;
    var pvA=pv?117:0,pvL=pv?234:0;
    var air=Math.min(kw,44)*20+pvA+215, lq=Math.min(kw,120)*20+pvL+215, model;
    if(kw===0&&!pv) model=T.clr;
    else if(need<=air) model='GridLink Air';
    else if(need<=air+215) model='GridLink Air Plus';
    else if(need<=lq) model='GridLink LQ';
    else model='GridLink LQ Plus';
    $('cScore').textContent=s; $('cRing').style.setProperty('--p',s);
    $('cRing').style.setProperty('--c',vi>=2?'#5FD39A':vi===1?'#F2C14E':'#F2A066');
    $('cVerdict').textContent=T.v[vi]; $('cModel').textContent=model; $('cSess').textContent=sess?'≈ '+sess:'–';
    var L=[];
    if(lage===3)L.push(['',T.p.lage]); if(zug===3)L.push(['',T.p.zug]); if(dauer===3)L.push(['',T.p.dauer]);
    if(kw>=20)L.push(['',T.p.kw]); if(pv)L.push(['',T.p.pv]); if(kon)L.push(['',T.p.kon]); if(fl>=3)L.push(['',T.p.fl]);
    if(lage===1)L.push(['m',T.m.lage]); if(zug===2)L.push(['m',T.m.zug]); if(zug===0)L.push(['m',T.m.fleetonly]); if(kw<10)L.push(['m',T.m.kw]);
    $('cList').innerHTML=L.map(function(x){return '<li class="'+x[0]+'">'+x[1]+'</li>';}).join('');
    st={br:br,s:s,v:T.v[vi],model:model,sess:sess,perLp:perLp,kwh:kwh,kw:kw,fl:fl,pv:pv,kon:kon,lage:lage,zug:zug,dauer:dauer};
  }
  w.addEventListener('input',calc); w.addEventListener('change',calc); calc();
  function lbl(name,val){var x=w.querySelector('input[name='+name+'][value="'+val+'"]');return x?x.nextElementSibling.textContent:'';}
  $('cSend').addEventListener('click',function(){
    var t=T.msg+'\n– '+(en?'Site type: ':'Standorttyp: ')+BRN[st.br]+'\n– '+(en?'Distance to main road: ':'Entfernung Hauptstraße: ')+lbl('lage',st.lage)+
      '\n– '+(en?'Access: ':'Zugang: ')+lbl('zugang',st.zug)+'\n– '+(en?'Dwell time: ':'Verweildauer: ')+lbl('dauer',st.dauer)+
      '\n– '+(en?'Free grid capacity: ':'Freie Anschlussleistung: ')+st.kw+' kW\n– '+(en?'Own EVs: ':'Eigene E-Fahrzeuge: ')+st.fl+
      '\n– '+(en?'Solar area: ':'Fläche für Solar: ')+(st.pv?(en?'yes':'ja'):(en?'no':'nein'))+'\n– '+(en?'No fast charger within 2 km: ':'Kein Schnelllader im Umkreis von 2 km: ')+(st.kon?(en?'yes':'ja'):(en?'no':'nein'))+
      '\n\n'+(en?'Score: ':'Bewertung: ')+st.s+'/100 ('+st.v+'), '+(en?'model: ':'Modell: ')+st.model+', '+(en?'approx. ':'ca. ')+st.sess+(en?' sessions per day':' Ladevorgänge pro Tag')+'\n\n'+(en?'Site address: ':'Adresse des Standorts: ');
    window.EMSCHER&&EMSCHER.put(EMSCHER.KEY,{thema:en?'Free site assessment':'Kostenlose Standortbewertung',nachricht:t});
    location.href=(en?'en.html':'index.html')+'#'+(en?'contact':'kontakt');
  });
  $('cCalc').addEventListener('click',function(){
    window.EMSCHER&&EMSCHER.put('emscher_rechner',{lp:2,kw:st.model.indexOf('LQ')>=0?150:97,vg:Math.max(1,st.perLp||Math.round(st.sess/2)),kwhv:st.kwh,tage:st.zug===3?360:310,preset:st.br});
    location.href=en?'en.html#calculator':T.calc;
  });
})();
