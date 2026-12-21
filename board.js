(function(){
var N={K:'king',Q:'queen',R:'rook',B:'bishop',N:'knight',P:'pawn'},L={K:'R',Q:'D',R:'T',B:'F',N:'C',P:''},F='abcdefgh';
var CSS='#eq .bd{display:grid;grid-template-columns:repeat(8,42px);border:.5px solid var(--border-strong);border-radius:4px;overflow:hidden}#eq .bd button{width:42px;height:42px;border:0;border-radius:0;padding:0;margin:0;position:relative}#eq piece{display:block;width:40px;height:40px;margin:1px;background-size:cover;font:500 15px/40px sans-serif;color:transparent;border-radius:50%}#eq .fb piece.white{background:#fff;color:#2C2C2C;border:1.5px solid #2C2C2C;width:30px;height:30px;line-height:30px;margin:6px}#eq .fb piece.black{background:#2C2C2C;color:#fff;width:32px;height:32px;line-height:32px;margin:5px}#eq .bd i{position:absolute;font:11px/11px sans-serif;font-style:normal;z-index:1}#eq .wrap{padding:.5rem 0;display:flex;flex-direction:column;align-items:center;gap:10px}#eq .lab{font-size:14px;color:var(--text-secondary)}#eq .st{font-size:14px;min-height:22px;color:var(--text-primary)}';
window.Echiquier=function(o){
  o=o||{};
  var root=document.getElementById('eq');
  if(!document.getElementById('eqcss')){var st=document.createElement('style');st.id='eqcss';st.textContent=CSS;document.head.appendChild(st);}
  var cg=document.getElementById('cg');
  if(!cg){cg=document.createElement('link');cg.id='cg';cg.rel='stylesheet';cg.href='https://cdn.jsdelivr.net/npm/chessground@9.1.1/assets/chessground.cburnett.css';document.head.appendChild(cg);}
  var P=o.P||{},S=o.side||'w',hl=o.hl||[],a=null,z=null;
  root.innerHTML='<div class="wrap"><div class="lab"></div><div class="bd cg-wrap fb"></div>'+(o.read?'':'<div class="st" aria-live="polite" aria-atomic="true"></div><div style="display:flex;gap:8px"><button class="r">Annuler</button><button class="e">Envoyer mon coup \u2197</button></div>')+'</div>';
  var b=root.querySelector('.bd'),s=root.querySelector('.st');
  root.querySelector('.lab').textContent=o.label||(S=='w'?'Les blancs jouent':'Les noirs jouent');
  function say(t){if(s)s.textContent=t;}
  say('Touche une de tes pi\u00e8ces');
  function m(){var p=P[a][1];if(p=='K'&&a[0]=='e'&&z[0]=='g')return 'O-O';if(p=='K'&&a[0]=='e'&&z[0]=='c')return 'O-O-O';return L[p]+a+(P[z]?'x':'-')+z;}
  function d(){
    var fb=b.classList.contains('fb');b.innerHTML='';
    var R=S=='w'?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8],C=S=='w'?[0,1,2,3,4,5,6,7]:[7,6,5,4,3,2,1,0];
    R.forEach(function(r,ri){C.forEach(function(f,ci){
      var q=F[f]+r,l=(f+r)%2,c=l?'#854F0B':'#FAEEDA',p=P[q],e=document.createElement('button');
      e.style.background=q==a?'#97C459':q==z?'#C0DD97':hl.indexOf(q)>-1?'#FAC775':l?'#FAEEDA':'#BA7517';
      e.setAttribute('aria-label',q+(p?(p[0]=='w'?' blanc ':' noir ')+N[p[1]]:''));
      e.innerHTML=(p?'<piece class="'+N[p[1]]+' '+(p[0]=='w'?'white':'black')+'">'+(L[p[1]]||'p')+'</piece>':'')+(ci?'':'<i style="top:1px;left:2px;color:'+c+'">'+r+'</i>')+(ri<7?'':'<i style="bottom:1px;right:3px;color:'+c+'">'+F[f]+'</i>');
      if(o.read){e.tabIndex=-1;}else{e.onclick=function(){k(q);};}
      b.appendChild(e);
    });});
    if(fb)b.classList.add('fb');
  }
  function k(q){
    if(P[q]&&P[q][0]==S){a=q;z=null;say('Pi\u00e8ce en '+q+', touche la case d\u2019arriv\u00e9e');}
    else if(!a){say('Touche d\u2019abord une de tes pi\u00e8ces');}
    else{z=q;say('Ton coup : '+m());}
    d();
  }
  function chk(){b.classList.remove('fb');var t=b.querySelector('piece');if(!t||getComputedStyle(t).backgroundImage=='none')b.classList.add('fb');}
  d();
  if(cg.sheet)chk();
  cg.addEventListener('load',chk);
  cg.addEventListener('error',function(){b.classList.add('fb');});
  setTimeout(chk,3000);
  if(!o.read){
    root.querySelector('.r').onclick=function(){a=z=null;say('Touche une de tes pi\u00e8ces');d();};
    root.querySelector('.e').onclick=function(){if(!z){say('Choisis un coup complet avant d\u2019envoyer');return;}sendPrompt((o.prefix||'Mon coup')+' : '+m());};
  }
};
})();
