(function(){
  var r=document.getElementById('netz'); if(!r) return;
  var en=document.documentElement.lang==='en';
  var $=function(id){return document.getElementById(id);};
  var nf=new Intl.NumberFormat(en?'en-GB':'de-DE',{maximumFractionDigits:0});
  function calc(){
    var kw=+$('nKw').value,pv=+$('nPv').value,s=+$('nSess').value;
    $('nKwO').textContent=kw+' kW'; $('nPvO').textContent=pv+' kWp'; $('nSessO').textContent=s+' kWh';
    var lq=kw>44||pv>45, inMax=lq?120:44, pvMax=lq?90:45;
    var inK=Math.min(kw,inMax), day=inK*24+Math.min(pv,pvMax)*2.6;
    $('nModel').textContent=lq?'GridLink LQ':'GridLink Air';
    $('nModelSub').textContent=en?(lq?'Grid intake up to 120 kW, solar up to 90 kWp':'Grid intake up to 44 kW, solar up to 45 kWp'):(lq?'Netzbezug bis 120 kW, Solar bis 90 kWp':'Netzbezug bis 44 kW, Solar bis 45 kWp');
    $('nDay').textContent=nf.format(day); $('nCnt').textContent='≈ '+nf.format(Math.floor(day/s));
    $('nPeak').textContent=(en?'up to ':'bis ')+(lq?'300':'194')+' kW';
    $('nBurst').textContent=Math.floor(215/s)+' ('+(en?'Plus: ':'Plus: ')+Math.floor(430/s)+')';
    var p=lq?300:150;
    $('nCmp').textContent=kw>=p?(en?'Your connection is strong. The storage still caps peaks and lowers demand charges.':'Ihr Anschluss ist kräftig. Der Speicher kappt trotzdem die Lastspitzen und senkt so die Netzentgelte.')
      :(en?'A conventional '+p+' kW fast charger needs about '+p+' kW of grid capacity. The GridLink works with your '+kw+' kW.':'Ein herkömmlicher '+p+'-kW-Schnelllader bräuchte rund '+p+' kW Anschlussleistung. Der GridLink kommt mit Ihren '+kw+' kW aus.');
  }
  r.addEventListener('input',calc); calc();
})();
