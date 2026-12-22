/* WBSQUETE · modo Natal (1/12 a 6/1). Neve, luzinhas, gorro e ícones. Desliga no botão ❄ (fica salvo no aparelho). */
(function(){
  var d=new Date(new Date().toLocaleString("en-US",{timeZone:"America/Sao_Paulo"})),m=d.getMonth()+1,dia=d.getDate();
  if(!(m===12||(m===1&&dia<=6)))return;
  var LS="wbs.natal",modo;try{modo=localStorage.getItem(LS)||"on"}catch(e){modo="on"} // on | semneve | off
  var HAT="url(\"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 56"><path d="M10 40C12 20 26 6 44 8c8 1 13 8 15 20l-6 2c-2-7-5-10-9-10 4 6 6 13 6 20z" fill="#d4121c" stroke="#000" stroke-width="3" stroke-linejoin="round"/><rect x="4" y="36" width="50" height="14" rx="7" fill="#fff" stroke="#000" stroke-width="3"/><circle cx="56" cy="31" r="7" fill="#fff" stroke="#000" stroke-width="3"/></svg>')+"\")";
  var NEVE="url(\"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 14" preserveAspectRatio="none"><path d="M0 0h120v5c-5 0-6 7-12 7s-6-6-12-6-7 8-14 8-7-7-13-7-6 5-12 5-7-8-14-8-6 9-13 9-7-6-13-6-6 5-9 5S3 5 0 5z" fill="#fff"/></svg>')+"\")";
  var css=document.createElement("style");css.id="natal-css";css.textContent=
  'html.natal .topo{border-bottom-color:#d4121c!important}'+
  'html.natal .topo::after{content:"";position:absolute;left:0;right:0;top:100%;height:14px;pointer-events:none;background:'+
    'radial-gradient(circle at 50% 8px,#ff3b3b 0 3.5px,transparent 4px) 0 0/72px 14px repeat-x,'+
    'radial-gradient(circle at 50% 9px,#ffd400 0 3.5px,transparent 4px) 18px 0/72px 14px repeat-x,'+
    'radial-gradient(circle at 50% 8px,#22c55e 0 3.5px,transparent 4px) 36px 0/72px 14px repeat-x,'+
    'radial-gradient(circle at 50% 9px,#3b82f6 0 3.5px,transparent 4px) 54px 0/72px 14px repeat-x,'+
    'linear-gradient(#14532d,#14532d) 0 0/100% 2px no-repeat;animation:nt-pisca 1.6s steps(2) infinite;filter:drop-shadow(0 0 3px rgba(255,255,255,.35))}'+
  '@keyframes nt-pisca{50%{opacity:.55}}'+
  'html.natal .hd-marca,html.natal .topo h1#titulo{position:relative}'+
  'html.natal .hd-marca::before,html.natal .topo h1#titulo::before{content:"";position:absolute;left:-9px;top:-9px;width:22px;height:19px;background:'+HAT+' center/contain no-repeat;transform:rotate(-18deg);pointer-events:none;z-index:2}'+
  'html.natal .topo h1#titulo{padding-left:6px}html.natal .topo+main#app{padding-top:24px}'+
  /* gorro na aba ativa e neve em cima dos blocos */
  'html.natal .tabbar [aria-current="page"]{position:relative}'+
  'html.natal .tabbar [aria-current="page"]::before{content:"";position:absolute;top:1px;left:50%;margin-left:-1px;width:18px;height:16px;background:'+HAT+' center/contain no-repeat;transform:rotate(14deg);pointer-events:none}'+
  'html.natal .tabbar{border-top:2px solid #d4121c!important}'+
  'html.natal .chao{position:relative}'+
  'html.natal .chao::before{content:"";position:absolute;left:10px;right:10px;top:-1px;height:11px;background:'+NEVE+' 0 0/120px 11px repeat-x;pointer-events:none;border-radius:16px 16px 0 0;opacity:.95}'+
  'html.natal .jcard{position:relative}'+
  'html.natal .jcard::after{content:"";position:absolute;right:-7px;top:-10px;width:26px;height:22px;background:'+HAT+' center/contain no-repeat;transform:rotate(16deg);pointer-events:none}'+
  '#nt-neve{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:55}'+
  '#nt-bt{position:fixed;left:max(10px,env(safe-area-inset-left,0px));bottom:calc(70px + env(safe-area-inset-bottom,0px));z-index:58;width:38px;height:38px;border-radius:50%;border:2px solid #33231f;background:rgba(0,0,0,.72);color:#fff;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent}'+
  '#nt-bt.off{opacity:.55}'+
  '#nt-tip{position:fixed;left:56px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:58;background:#000;border:2px solid #ffd400;color:#fff;border-radius:10px;padding:5px 9px;font:700 13px/1.2 system-ui,sans-serif;pointer-events:none}'+
  '@media (min-width:900px){#nt-bt{bottom:14px}#nt-tip{bottom:20px}}';
  document.head.appendChild(css);
  var cv=null,raf=0,flocos=[];
  function neve(liga){
    if(!liga){if(raf)cancelAnimationFrame(raf);raf=0;if(cv){cv.remove();cv=null}return}
    if(cv||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;
    cv=document.createElement("canvas");cv.id="nt-neve";cv.setAttribute("aria-hidden","true");document.body.appendChild(cv);
    var x=cv.getContext("2d"),W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1);
    function tam(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
    tam();addEventListener("resize",tam);
    var n=Math.max(22,Math.min(60,Math.round(W*H/16000)));flocos=[];
    for(var i=0;i<n;i++)flocos.push({x:Math.random()*W,y:Math.random()*H,r:.8+Math.random()*2.4,v:.25+Math.random()*.8,o:.25+Math.random()*.55,f:Math.random()*6.28});
    var t0=0;
    function quadro(t){raf=requestAnimationFrame(quadro);if(document.hidden||t-t0<33)return;t0=t;x.clearRect(0,0,W,H);x.fillStyle="#fff";
      for(var i=0;i<flocos.length;i++){var f=flocos[i];f.y+=f.v*1.6;f.f+=.02;f.x+=Math.sin(f.f)*.35;if(f.y>H+4){f.y=-4;f.x=Math.random()*W}
        x.globalAlpha=f.o;x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill()}}
    raf=requestAnimationFrame(quadro)}
  function aplica(){document.documentElement.classList.toggle("natal",modo!=="off");neve(modo==="on");var b=document.getElementById("nt-bt");if(b){b.textContent=modo==="off"?"🎄":"❄";b.className=modo==="on"?"":"off";b.title=b.ariaLabel=modo==="on"?"Modo Natal: tirar a neve":modo==="semneve"?"Modo Natal: desligar o tema":"Ligar o modo Natal"}}
  function monta(){var b=document.createElement("button");b.id="nt-bt";b.type="button";document.body.appendChild(b);
    b.onclick=function(){modo=modo==="on"?"semneve":modo==="semneve"?"off":"on";try{localStorage.setItem(LS,modo)}catch(e){}aplica();
      var o=document.getElementById("nt-tip");if(o)o.remove();var tp=document.createElement("div");tp.id="nt-tip";tp.textContent=modo==="on"?"Natal com neve":modo==="semneve"?"Natal sem neve":"Tema de Natal desligado";document.body.appendChild(tp);setTimeout(function(){tp.remove()},1600)};
    aplica()}
  if(document.body)monta();else document.addEventListener("DOMContentLoaded",monta);
})();
