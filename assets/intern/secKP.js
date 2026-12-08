/* Cockpit-Abschnitt secKP. Eine Quelle: KIDaten kpi-stand (täglicher Lauf 6:45). Reihenfolge: kpi-reihenfolge (Wix) oder localStorage. */
window.EQIN=window.EQIN||{};
EQIN.secKP=function(D){
var MN=D.MN,NA=D.NA,esc=D.esc,nf=D.nf,saveOrder=D.saveOrder||function(){};
var CG='#2f8f6b',CY='#d9a520',CR='#b0413e';
var COL={besuch_A:'#1f6f6b',besuch_B:'#7cc2bd',speaker_A:'#c9692a',speaker_B:'#efb98d',alt:'#b9c3c5'};
var LBL={besuch_A:'Besuch A',besuch_B:'Besuch B',speaker_A:'Speaker A',speaker_B:'Speaker B',alt:'ohne Aufschlüsselung'};
var AC={gruen:CG,gelb:CY,rot:CR,keine:null};
var mname=function(m){var i=+m.slice(5)-1;return MN[i]+' '+m.slice(2,4)};
var fmt=function(v,e){return e==='€'?nf(v,0)+' €':nf(v,0)};
var CSS='<style>.kp-hint{margin:0 0 10px;color:#4a5a5e;font-size:.9rem}.kp-row{display:grid;grid-template-columns:minmax(230px,280px) minmax(0,1fr);gap:14px;align-items:stretch;margin:0 0 14px;background:#fff;border:1px solid #d5e0e2;padding:10px 12px;position:relative}.kp-row.drag{opacity:.45}.kp-row.over{outline:2px dashed var(--t)}.kp-grip{cursor:grab;position:absolute;right:10px;top:6px;color:#4a5a5e;font-size:1.2rem;line-height:1;user-select:none}.kp-ch h3{margin:0 0 2px;font-size:1rem}.kp-lg{font-size:.82rem;color:#4a5a5e;margin:0 0 4px}.kp-lg i{display:inline-block;width:10px;height:10px;margin:0 4px 0 8px;vertical-align:-1px}.kp-own{display:block;color:#4a5a5e}.kp-q{display:block;color:#4a5a5e;font-size:.82rem;margin-top:4px}.kp-note{font-size:.82rem;color:#4a5a5e;margin:4px 0 0}.kp-pop{position:fixed;z-index:50;background:#fff;border:1px solid #9fb3b6;box-shadow:0 6px 24px rgba(0,0,0,.18);padding:10px 12px;max-width:420px;font-size:.88rem;display:none}.kp-pop b{display:block;margin-bottom:4px}.kp-pop ul{margin:0;padding-left:16px}.kp-seg{cursor:default}@media(max-width:760px){.kp-row{grid-template-columns:1fr}}</style>';
function stack(k){var r=k.reihe||[],W=900,H=170,pl=8,pr=8,pt=24,pb=22,N=r.length,bw=(W-pl-pr)/N,mx=Math.max(k.ziel||0,1);
r.forEach(function(x){var v=x.summe!=null?x.summe:(x.alt!=null?x.alt:x.v);if(v>mx)mx=v});mx*=1.18;
var Y=function(v){return pt+(H-pt-pb)*(1-v/mx)};
var o='<svg class="in-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(k.name)+'">';
if(k.ziel!=null){var y0=Y(0),yg=Y(k.gelb),yz=Y(k.ziel),yt=Y(mx);o+='<rect x="'+pl+'" y="'+yg+'" width="'+(W-pl-pr)+'" height="'+(y0-yg)+'" fill="'+CR+'" opacity=".13"/><rect x="'+pl+'" y="'+yz+'" width="'+(W-pl-pr)+'" height="'+(yg-yz)+'" fill="'+CY+'" opacity=".16"/><rect x="'+pl+'" y="'+yt+'" width="'+(W-pl-pr)+'" height="'+(yz-yt)+'" fill="'+CG+'" opacity=".13"/>'}
o+='<line x1="'+pl+'" y1="'+Y(0)+'" x2="'+(W-pr)+'" y2="'+Y(0)+'" stroke="#c9d6d8"/>';
r.forEach(function(x,i){var cx=pl+bw*i+bw/2,bx=pl+bw*i+bw*0.2,w=bw*0.6,base=0,v=x.summe!=null?x.summe:(x.alt!=null?x.alt:x.v),tp=mname(x.m)+': '+nf(v,0);
if(x.events&&x.events.length)tp+='\n'+x.events.map(function(e){return e.datum+' '+e.titel+(e.prio?' ('+e.rolle+' '+e.prio+')':'')}).join('\n');
o+='<g class="kp-seg" data-k="'+esc(k.id)+'" data-i="'+i+'"><title>'+esc(tp)+'</title><rect x="'+(pl+bw*i)+'" y="0" width="'+bw+'" height="'+H+'" fill="transparent"/>';
var parts=x.teile?['besuch_A','besuch_B','speaker_A','speaker_B'].map(function(t){return[t,x.teile[t]||0]}):[[x.alt!=null?'alt':(x.quelle==='wix'?'alt':'besuch_A'),v||0]];
parts.forEach(function(p){if(!p[1])return;var y1=Y(base+p[1]),y2=Y(base);o+='<rect x="'+bx+'" y="'+y1+'" width="'+w+'" height="'+(y2-y1)+'" fill="'+COL[p[0]]+'"/>';base+=p[1]});
if(base>0)o+='<text x="'+cx+'" y="'+(Y(base)-5)+'" text-anchor="middle" font-size="11" font-weight="600">'+nf(base,0)+'</text>';
o+='<text x="'+cx+'" y="'+(H-6)+'" text-anchor="middle" font-size="10.5" class="m">'+esc(MN[+x.m.slice(5)-1]+(i===0||x.m.slice(5)==='01'?' '+x.m.slice(2,4):''))+'</text></g>'});
if(k.bruch){var bi=r.map(function(x){return x.m}).indexOf(k.bruch);if(bi>0){var bx2=pl+bw*bi;o+='<line x1="'+bx2+'" y1="'+(pt-14)+'" x2="'+bx2+'" y2="'+Y(0)+'" stroke="#444" stroke-dasharray="4 3"/><text x="'+(bx2-4)+'" y="'+(pt-4)+'" text-anchor="end" font-size="10.5" fill="#444">Bruch: ab hier eigener Zähler der neuen Website</text>'}}
return o+'</svg>'}
function legendFor(k){var h='';if(k.ziel!=null)h+='<i style="background:'+CG+'"></i>Grün ab '+fmt(k.ziel,k.einheit)+' <i style="background:'+CY+'"></i>Gelb ab '+fmt(k.gelb,k.einheit)+' <i style="background:'+CR+'"></i>darunter Rot';
if(k.id==='events')h+=' '+['besuch_A','besuch_B','speaker_A','speaker_B','alt'].map(function(t){return '<i style="background:'+COL[t]+'"></i>'+LBL[t]}).join(' ');
if(k.id==='besucher')h+=' <i style="background:'+COL.alt+'"></i>Wix (alte Website) <i style="background:'+COL.besuch_A+'"></i>eigener Zähler';
return h?'<div class="kp-lg">'+h+'</div>':''}
function segBar(k){var d=k.details||[],tot=0,key=k.id==='ae'?'gewichtet':'wert';d.forEach(function(x){if(x[key]>0)tot+=x[key]});
var W=900,H=70,pl=8,pr=8,mx=Math.max(k.ziel||0,tot)*1.04,sx=function(v){return pl+(W-pl-pr)*v/mx},x0=0,sh=['#1f6f6b','#3f948f','#7cc2bd','#a9d8d4','#c9692a','#e0925a','#efb98d'],o='<svg class="in-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(k.name)+'">';
o+='<rect x="'+sx(0)+'" y="10" width="'+(sx(k.gelb)-sx(0))+'" height="30" fill="'+CR+'" opacity=".13"/><rect x="'+sx(k.gelb)+'" y="10" width="'+(sx(k.ziel)-sx(k.gelb))+'" height="30" fill="'+CY+'" opacity=".18"/><rect x="'+sx(k.ziel)+'" y="10" width="'+Math.max(0,W-pr-sx(k.ziel))+'" height="30" fill="'+CG+'" opacity=".13"/>';
d.forEach(function(x,j){var v=x[key];if(!(v>0))return;var w=sx(x0+v)-sx(x0);o+='<g class="kp-seg"><title>'+esc((x.zeitraum?x.zeitraum+': ':'')+x.name+': '+nf(v,0)+' €')+'</title><rect x="'+sx(x0)+'" y="14" width="'+Math.max(w,1)+'" height="22" fill="'+sh[j%sh.length]+'" stroke="#fff" stroke-width=".8"/></g>';x0+=v});
o+='<line x1="'+sx(k.ziel)+'" y1="6" x2="'+sx(k.ziel)+'" y2="44" stroke="#222"/><text x="'+(sx(k.ziel)-4)+'" y="58" text-anchor="end" font-size="11">Soll '+nf(k.ziel,0)+' €</text><text x="'+sx(Math.min(tot,mx))+'" y="58" font-size="11" text-anchor="'+(sx(tot)>W-120?'end':'start')+'" font-weight="600">'+nf(tot,0)+' €</text></svg>';return o}
function smallBars(k){var r=k.reihe||[],W=900,H=120,pl=8,pr=8,pt=22,pb=22,N=Math.max(r.length,6),bw=(W-pl-pr)/N,mx=Math.max.apply(null,r.map(function(x){return x.v}).concat([k.ziel||0,1]))*1.2,Y=function(v){return pt+(H-pt-pb)*(1-v/mx)};
var o='<svg class="in-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(k.name)+'"><line x1="'+pl+'" y1="'+Y(0)+'" x2="'+(W-pr)+'" y2="'+Y(0)+'" stroke="#c9d6d8"/>';
r.forEach(function(x,i){var cx=pl+bw*i+bw/2,y=Y(x.v),tp=mname(x.m)+': '+nf(x.v,0)+(i>0&&k.id==='newsletter'?' ('+(x.v-r[i-1].v>=0?'+':'')+(x.v-r[i-1].v)+' zum Vormonat)':'')+(x.events?'\n'+x.events.map(function(e){return e.datum+' '+e.titel}).join('\n'):'');
o+='<g class="kp-seg" data-k="'+esc(k.id)+'" data-i="'+i+'"><title>'+esc(tp)+'</title><rect x="'+(pl+bw*i)+'" y="0" width="'+bw+'" height="'+H+'" fill="transparent"/><rect x="'+(cx-bw*0.3)+'" y="'+y+'" width="'+(bw*0.6)+'" height="'+Math.max(0,Y(0)-y)+'" fill="var(--t)" rx="3"/><text x="'+cx+'" y="'+(y-5)+'" text-anchor="middle" font-size="11" font-weight="600">'+nf(x.v,0)+'</text><text x="'+cx+'" y="'+(H-6)+'" text-anchor="middle" font-size="10.5" class="m">'+esc(MN[+x.m.slice(5)-1])+'</text></g>'});
return o+'</svg>'}
function tile(k){var c=AC[k.ampel],big=k.einheit==='€'?nf(k.wert,0)+' €':nf(k.wert,0),sub='';
var lab=k.id==='newsletter'?'Abonnent*innen ('+(k.delta>=0?'+':'')+k.delta+' zum Vormonat '+nf(k.vormonat,0)+')':(k.wert_monat?k.name+' ('+mname(k.wert_monat)+')':k.name);
if(k.ziel!=null&&k.einheit==='€'){var p=Math.max(0,Math.min(100,Math.round(100*k.wert/k.ziel)));sub='<span class="in-pb" role="img" aria-label="'+p+' Prozent vom Soll"><i style="width:'+p+'%;background:'+(c||'var(--t)')+'"></i></span><small class="kp-q">'+p+' % von Soll '+nf(k.ziel,0)+' €</small>'}
return '<div class="in-tile"'+(c?' style="border-left:6px solid '+c+'"':'')+'><b>'+big+'</b><span>'+esc(lab)+'</span>'+sub+'<small class="kp-own">Rolle: '+esc(k.rolle)+' · Verantwortlich: '+esc(k.verantwortlich)+'</small><small class="kp-q">Quelle: '+esc(k.quelle)+'</small><small class="kp-q">Takt: '+esc(k.takt)+'</small></div>'}
function chart(k){if(k.id==='ae'||k.id==='umsatzae')return segBar(k);if(k.id==='leads'||k.id==='qualifiziert')return smallBars(k)+'<p class="kp-note">'+esc((k.details||[]).join(' · '))+'</p>';if(k.id==='newsletter'||k.id==='coffee'||k.id==='discovery')return smallBars(k);return stack(k)}
function row(k){return '<section class="kp-row" draggable="true" data-id="'+esc(k.id)+'"><span class="kp-grip" title="Ziehen zum Sortieren" aria-hidden="true">⋮⋮</span>'+tile(k)+'<div class="kp-ch"><h3>'+esc(k.name)+'</h3>'+legendFor(k)+chart(k)+(k.hinweis?'<p class="kp-note">'+esc(k.hinweis)+'</p>':'')+(k.regel?'<p class="kp-note">'+esc(k.regel)+'</p>':'')+'</div></section>'}
var bound=false,KS={};
function popFor(k,i){var x=(k.reihe||[])[i];if(!x)return '';var L=x.events||[];if(!L.length)return '<b>'+esc(mname(x.m))+'</b>Keine Einträge';return '<b>'+esc(mname(x.m))+': '+L.length+' '+(k.einheit==='Events'?'Events':'Termine')+'</b><ul>'+L.map(function(e){return '<li>'+esc(e.datum+' '+e.titel+(e.prio?' ('+e.rolle+' '+e.prio+(e.prio_leer?', ohne Priorität gezählt':'')+(e.wer?', '+e.wer:'')+')':''))+'</li>'}).join('')+'</ul>'}
function bind(root){if(bound)return;bound=true;
var pop=document.createElement('div');pop.className='kp-pop';document.body.appendChild(pop);
function open(e){var g=e.target&&e.target.closest?e.target.closest('.kp-seg[data-k]'):null;if(!g)return false;var k=KS[g.getAttribute('data-k')];if(!k)return false;e.preventDefault();pop.innerHTML=popFor(k,+g.getAttribute('data-i'));pop.style.display='block';pop.style.left=Math.max(4,Math.min(e.clientX,window.innerWidth-440))+'px';pop.style.top=Math.max(4,Math.min(e.clientY,window.innerHeight-200))+'px';return true}
root.addEventListener('contextmenu',open);root.addEventListener('click',function(e){if(!open(e))pop.style.display='none'});document.addEventListener('keydown',function(e){if(e.key==='Escape')pop.style.display='none'});
var drag=null;root.addEventListener('dragstart',function(e){var r=e.target.closest?e.target.closest('.kp-row'):null;if(!r)return;drag=r;r.classList.add('drag');try{e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',r.getAttribute('data-id'))}catch(x){}});
root.addEventListener('dragover',function(e){var r=e.target.closest?e.target.closest('.kp-row'):null;if(!drag||!r)return;e.preventDefault();Array.prototype.forEach.call(root.querySelectorAll('.kp-row.over'),function(x){x.classList.remove('over')});if(r!==drag)r.classList.add('over')});
root.addEventListener('drop',function(e){var r=e.target.closest?e.target.closest('.kp-row'):null;if(!drag||!r||r===drag)return;e.preventDefault();var b=r.getBoundingClientRect(),after=e.clientY>b.top+b.height/2;r.parentNode.insertBefore(drag,after?r.nextSibling:r)});
root.addEventListener('dragend',function(){if(!drag)return;drag.classList.remove('drag');Array.prototype.forEach.call(root.querySelectorAll('.kp-row.over'),function(x){x.classList.remove('over')});drag=null;var ids=Array.prototype.map.call(root.querySelectorAll('.kp-row'),function(x){return x.getAttribute('data-id')});saveOrder(ids)})}
function secKP(by){var it=by['kpi-stand'];if(!it||!it.daten||!it.daten.kpis)return NA;var d=it.daten,ks=d.kpis.slice(),ord=null,ro=by['kpi-reihenfolge'];
try{if(ro&&ro.daten&&ro.daten.ids)ord=ro.daten.ids;var ls=localStorage.getItem('eq_kp_order');if(ls){var p=JSON.parse(ls);if(p&&p.ids&&(!ro||!ro.zeit||String(p.t)>String(ro.zeit)))ord=p.ids}}catch(e){}
if(ord)ks.sort(function(a,b){var x=ord.indexOf(a.id),y=ord.indexOf(b.id);return(x<0?99:x)-(y<0?99:y)});
KS={};ks.forEach(function(k){KS[k.id]=k});
var h=CSS+'<p class="kp-hint">Stand '+esc(String(d.stand||''))+'. Reihenfolge per Ziehen ändern. Klick oder Rechtsklick auf einen Balken zeigt die Einträge dahinter.</p>'+ks.map(row).join('');
var root=document.getElementById('s-kp');if(root)setTimeout(function(){bind(root)},0);
return h}
return secKP;
};
