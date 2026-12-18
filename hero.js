(function(){
  var s=document.querySelector('.stage'); if(!s) return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var soc=s.querySelector('.soc'),sb=s.querySelector('.socbar'),kw=s.querySelector('.kwv'),stv=s.querySelector('.stv'),stb=s.querySelector('.stbar'),st=s.querySelector('.state');
  var L=s.getAttribute('data-l'),R=s.getAttribute('data-r');
  var t0=performance.now(),D=14000;
  function f(now){
    var p=((now-t0)%D)/D, charging=p<0.78, q=charging?p/0.78:1;
    var c=Math.round(18+q*62), k=charging?(c<55?150:Math.round(150-(c-55)*3.4)):0;
    var store=charging?Math.round(92-q*38):Math.round(54+(p-0.78)/0.22*38);
    soc.textContent=c; sb.style.width=c+'%'; kw.textContent=k; stv.textContent=store; stb.style.width=store+'%';
    st.textContent=charging?L:R;
    requestAnimationFrame(f);
  }
  requestAnimationFrame(f);
})();
