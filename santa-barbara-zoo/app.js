(function(){
var CELL=7742/800;
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var T={en:{whereto:'Where to?',wherehint:'Pick a destination below, tap a place on the map, or try one of the QR signposts.',sub:'Interactive map · live preview',route:'Route',all:'All places',search:'Search animals, food, restrooms…',spring:'Spring',summer:'Summer',fall:'Fall',winter:'Winter',tour:'Highlights tour (Demo)',orig:'Original map',edit:'Edit',clear:'Clear',from:'From',to:'To',here:'I’m here',tapping:'Tap the map…',scan:'QR signposts (Demo):',avoid:'Avoid stairs & steep slopes',clearRoute:'Clear route',evdates:'Nov 11 – Jan 10, 2027 · 5–9 PM',details:'Details',
 foot:'Preview by <b>Map2follow</b>, based on the Santa Barbara Zoo map · Original artwork © Santa Barbara Zoo · Not an official Zoo page',
 catAll:'All',animal:'Animals',area:'Areas & rides',svc:'Services',meet:'Meeting points (Demo)',showway:'Show the way',starthere:'Start here',share:'Share',copied:'Link copied',choose:'Choose a place…',pinned:'Pinned location',sign:'Signpost',already:'You are already here.',nopath:'No walkway found near this spot.',noroute:'No route found.',steep:'This route includes stairs or steep slopes (red dashes on the map). Tick “Avoid stairs” for a gentler route.',steepShort:'steep parts',
 startSet:'Start set. Now pick a place and tap “Show the way”.',tapnote:'Tap the map where you are',nearT:'Nearest from your start (along the paths):',go:'Go',nothing:'Nothing found.',legend:'Legend',
 nearCats:{'Restrooms':'Restrooms','Dining':'Food','Water Fountain':'Water','First Aid':'First aid','Information':'Information'},
 lg:[['steep','Stairs / steep slopes (avoid with wheelchairs, strollers or ECVs)'],['sign','QR signpost (Demo)'],['meet','Meeting point (Demo)']],
 srcMapSb:'Shown on the Zoo map · listed on sbzoo.org',srcMap:'Shown on the Zoo map',srcSvc:'Symbols from the Zoo map legend',srcArea:'Zoo map · sbzoo.org',srcEv:'Source: sbzoo.org/illumanature',srcDemo:'Demo content by Map2follow',
 subs:{animal:'Animal',area:'Area & ride',svc:'Guest services',meet:'Meeting point (Demo)'},
 tourT:'Highlights tour (Demo)',tourD:'A suggested loop past popular animals, made by Map2follow as an example. Not an official Zoo tour.',here2:'You are here',
 ev:{t:'IllumaNature',sub:'November 11 – January 10, 2027 · 5–9 PM',d:['A nighttime light experience through California’s iconic landscapes, with light displays, immersive displays and interactive installations.','Separate after-hours event: the Zoo closes at 4:00 PM on event days and re-opens the gate at 5:00 PM.','IllumaNature does not feature the Zoo’s animals, and parts of the Zoo are not accessible during the event.','Closed on Christmas Eve and Christmas Day.']},evsub:'IllumaNature · Nov 11 – Jan 10, 2027',
 season:{spring:['Spring','Spring/summer hours: open daily 9:30 AM–7 PM, last entry 6 PM. Giraffe deck closes at 6 PM.','sbzoo.org lists one schedule for spring/summer. No seasonal events are listed, so spring is visual only.'],summer:['Summer','Spring/summer hours: open daily 9:30 AM–7 PM, last entry 6 PM. Giraffe deck closes at 6 PM.','sbzoo.org lists one schedule for spring/summer. The lot fills early on summer days and weekends.'],fall:['Fall','Fall/winter hours: open daily 9:30 AM–5 PM, last entry 4 PM. Giraffe deck typically 10:30 AM–2 PM.','No seasonal events are listed on sbzoo.org for fall, so the fall look is visual only.'],winter:['Winter','Fall/winter hours: open daily 9:30 AM–5 PM, last entry 4 PM. Closes early at 3:30 PM on Christmas Eve and Christmas.','Winter highlight: IllumaNature, Nov 11 – Jan 10, 2027. Switch on the IllumaNature layer.']},srcSeason:'Source: sbzoo.org/visit'},
es:{whereto:'¿A dónde?',wherehint:'Elige un destino abajo, toca un lugar en el mapa o prueba una de las señales QR.',sub:'Mapa interactivo · vista previa',route:'Ruta',all:'Todos los lugares',search:'Busca animales, comida, baños…',spring:'Primavera',summer:'Verano',fall:'Otoño',winter:'Invierno',tour:'Recorrido destacado (Demo)',orig:'Mapa original',edit:'Editar',clear:'Borrar',from:'Desde',to:'Hasta',here:'Estoy aquí',tapping:'Toca el mapa…',scan:'Señales QR (Demo):',avoid:'Evitar escaleras y pendientes',clearRoute:'Borrar ruta',evdates:'11 nov – 10 ene 2027 · 17–21 h',details:'Detalles',
 foot:'Vista previa de <b>Map2follow</b>, basada en el mapa del Santa Barbara Zoo · Ilustración original © Santa Barbara Zoo · No es una página oficial del Zoo',
 catAll:'Todo',animal:'Animales',area:'Zonas y paseos',svc:'Servicios',meet:'Puntos de encuentro (Demo)',showway:'Mostrar el camino',starthere:'Empezar aquí',share:'Compartir',copied:'Enlace copiado',choose:'Elige un lugar…',pinned:'Ubicación marcada',sign:'Señal',already:'Ya estás aquí.',nopath:'No hay camino cerca de este punto.',noroute:'No se encontró ruta.',steep:'Esta ruta incluye escaleras o pendientes (rayas rojas en el mapa). Marca “Evitar escaleras” para una ruta más suave.',steepShort:'con pendientes',
 startSet:'Inicio marcado. Ahora elige un lugar y toca “Mostrar el camino”.',tapnote:'Toca el mapa donde estás',nearT:'Lo más cercano desde tu inicio (por los caminos):',go:'Ir',nothing:'No se encontró nada.',legend:'Leyenda',
 nearCats:{'Restrooms':'Baños','Dining':'Comida','Water Fountain':'Agua','First Aid':'Primeros auxilios','Information':'Información'},
 lg:[['steep','Escaleras / pendientes (evitar con sillas de ruedas, cochecitos o ECV)'],['sign','Señal QR (Demo)'],['meet','Punto de encuentro (Demo)']],
 srcMapSb:'En el mapa del Zoo · en sbzoo.org',srcMap:'En el mapa del Zoo',srcSvc:'Símbolos de la leyenda del mapa del Zoo',srcArea:'Mapa del Zoo · sbzoo.org',srcEv:'Fuente: sbzoo.org/illumanature',srcDemo:'Contenido de demostración de Map2follow',
 subs:{animal:'Animal',area:'Zona y paseo',svc:'Servicios',meet:'Punto de encuentro (Demo)'},
 tourT:'Recorrido destacado (Demo)',tourD:'Un circuito sugerido por animales populares, creado por Map2follow como ejemplo. No es un recorrido oficial del Zoo.',here2:'Estás aquí',
 ev:{t:'IllumaNature',sub:'11 de noviembre – 10 de enero de 2027 · 17:00–21:00',d:['Una experiencia nocturna de luces por los paisajes icónicos de California, con instalaciones luminosas, inmersivas e interactivas.','Evento aparte: los días del evento el Zoo cierra a las 16:00 y vuelve a abrir la puerta a las 17:00.','IllumaNature no muestra a los animales del Zoo y algunas zonas no son accesibles durante el evento.','Cerrado en Nochebuena y Navidad.']},evsub:'IllumaNature · 11 nov – 10 ene 2027',
 season:{spring:['Primavera','Horario de primavera/verano: abierto todos los días de 9:30 a 19:00, última entrada a las 18:00. La Giraffe Deck cierra a las 18:00.','sbzoo.org indica un solo horario para primavera/verano. No hay eventos de temporada, así que la primavera es solo visual.'],summer:['Verano','Horario de primavera/verano: abierto todos los días de 9:30 a 19:00, última entrada a las 18:00. La Giraffe Deck cierra a las 18:00.','sbzoo.org indica un solo horario para primavera/verano. El estacionamiento se llena pronto en verano y fines de semana.'],fall:['Otoño','Horario de otoño/invierno: abierto todos los días de 9:30 a 17:00, última entrada a las 16:00. Giraffe Deck normalmente de 10:30 a 14:00.','sbzoo.org no indica eventos de otoño, así que el otoño es solo visual.'],winter:['Invierno','Horario de otoño/invierno: abierto todos los días de 9:30 a 17:00, última entrada a las 16:00. Cierra antes, a las 15:30, en Nochebuena y Navidad.','Destacado de invierno: IllumaNature, 11 nov – 10 ene 2027. Activa la capa IllumaNature.']},srcSeason:'Fuente: sbzoo.org/visit'}};
var lang='en',DESK=window.matchMedia&&matchMedia('(min-width:1100px)').matches;function t(k){return T[lang][k]}
var ICON={
 area:'<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>',
 event:'<svg viewBox="0 0 24 24"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg>',
 flag:'<svg viewBox="0 0 24 24"><path d="M6 2h2v20H6zM9 3h11l-3 4 3 4H9z"/></svg>',
 meet:'<svg viewBox="0 0 24 24"><circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><path d="M2 20c0-4 3-7 6-7s6 3 6 7zM12.5 14c1-1 2.2-1.5 3.5-1.5 3 0 6 3 6 7.5h-6.5"/></svg>'};
var SVCICON={'Dining':'<svg viewBox="0 0 24 24"><path d="M7 2v8a2 2 0 0 0 1.5 1.9V22h2V11.9A2 2 0 0 0 12 10V2h-1.3v6h-1V2H8.3v6h-1V2zM16 2c-1.7 0-3 2.4-3 6v4h2v10h2V2z"/></svg>',
'Restrooms':'<svg viewBox="0 0 24 24"><circle cx="8" cy="4.5" r="2"/><circle cx="16" cy="4.5" r="2"/><path d="M5.5 8h5l1 7h-1.5v6h-2v-6H6zM13.5 8h5L20 14h-1.5l-.5 7h-2l-.5-7H14z"/></svg>',
'Water Fountain':'<svg viewBox="0 0 24 24"><path d="M12 2C9 7 6 10 6 14a6 6 0 0 0 12 0c0-4-3-7-6-12z"/></svg>',
'First Aid':'<svg viewBox="0 0 24 24"><path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/></svg>',
'Gift Shop':'<svg viewBox="0 0 24 24"><path d="M5 8h14l1 13H4zM9 8V6a3 3 0 0 1 6 0v2h-2V6a1 1 0 0 0-2 0v2z"/></svg>',
'Information':'<svg viewBox="0 0 24 24"><path d="M10.5 10h3v10h-3zM12 3.2a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8z"/></svg>'};
var OFFICIAL={gorilla:1,condor:1,islandfox:1,meerkat:1,giraffe:1,lion:1,gibbon:1,amur:1,snow:1,alligator:1,cockatoo:1,kookaburra:1,kangaroo:1,wallaby:1,flamingo:1,redpanda:1,penguin:1,otter:1};
var IMG={};
var map,D,bounds,PB,ISLB,layers={},markers={},sel=null,night,evLayer,signLayer,grid,season=null,origOv,byId={},cat='all',ev=false;
var START={mode:'place',id:'entrance',xy:null},DEST=null,routeLayer=null,picking=false,youMarker=null,tourOn=false,curPop=null;
Promise.all([fetch('data.json').then(function(r){return r.json()}),fetch('track.json').then(function(r){return r.json()}),loadGrid()]).then(function(r){init(r[0],r[1])});
function loadGrid(){return new Promise(function(res){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.width;c.height=im.height;var x=c.getContext('2d');x.drawImage(im,0,0);var d=x.getImageData(0,0,im.width,im.height).data,n=im.width*im.height,g=new Uint8Array(n);for(var i=0;i<n;i++)g[i]=d[i*4];grid={w:im.width,h:im.height,a:g};res()};im.src='grid.png'})}
function nm(p){return (lang==='es'&&p.es&&p.es.t)||p.t}
function sb(p){return (lang==='es'&&p.es&&p.es.sub)||p.sub||t('subs')[p.cat]||''}
function ds(p){return (lang==='es'&&p.es&&p.es.d)||p.d||[]}
function sv(s){return lang==='es'?(D.svcES[s]||s):s}
var HASIMG={entrance:1,gift:1,ridley:1,discovery:1,train1:1,walkabout:1,wings:1,rainforest:1,barnyard:1};
function hasImg(p){return p.cat==='animal'||HASIMG[p.id]}
var FIGM={"gorilla":[339,377,182,163,172,336,103,20,169,333],"condor":[549,352,249,188,307,311,187,37,274,308],"islandfox":[418,305,206,203,112,264,134,26,209,261],"meerkat":[240,416,135,270,142,375,63,12,120,372],"giraffe":[473,606,226,311,282,565,156,31,236,562],"lion":[435,442,198,247,213,399,141,28,217,398],"gibbon":[400,400,200,210,200,200,0,0,200,200],"amur":[421,354,259,162,331,313,136,27,210,310],"snow":[483,383,270,215,309,342,160,32,241,339],"alligator":[455,326,271,139,200,280,149,29,227,282],"cockatoo":[245,319,166,193,173,271,65,13,122,275],"kookaburra":[335,318,160,120,205,275,101,20,167,274],"kangaroo":[459,296,253,170,159,255,151,30,229,252],"wallaby":[342,274,123,153,143,233,104,20,171,230],"flamingo":[322,342,154,162,220,301,96,19,161,298],"redpanda":[372,476,160,263,176,435,116,23,186,432],"penguin":[258,331,145,182,199,288,70,14,129,287],"otter":[368,222,199,99,132,179,114,22,184,178],"eagle":[297,369,144,233,80,327,86,17,148,325],"tortoise":[300,233,161,150,100,189,87,17,150,189],"fennec":[310,310,155,160,155,155,0,0,155,155],"hornbill":[331,403,164,143,80,362,100,20,165,359],"axolotl":[391,233,200,130,231,192,124,24,195,189],"saki":[347,271,141,130,177,230,106,21,173,227],"toucan":[304,330,174,144,167,289,89,17,152,286],"frog":[281,267,51,116,151,226,80,16,140,223],"swan":[298,273,144,193,185,232,86,17,149,229]};
function pinHtml(p){
 if(p.cat==='animal'&&FIGM[p.id]){var g=FIGM[p.id];return figHtml(p,g)}
 if(p.cat==='svc')return '<div class="pin svc cl">'+badges(p)+'</div>';
 if(p.cat==='meet')return '<div class="pin meet">'+ICON.meet+'</div>';
 return '<div class="pin area dot'+(p.id==='entrance'?' keep':'')+'"></div>'}
var FEAT={entrance:1,penguin:1,giraffe:1,lion:1,gorilla:1,condor:1,wings:1,redpanda:1};
var TLAB={gift:1,ridley:1,discovery:1,train1:1,walkabout:1,wings:1,rainforest:1,barnyard:1},TL=[];
function pScore(p){var f=FEAT[p.id]?3:0;return p.cat==='area'?4+f:p.cat==='animal'?1+f:p.cat==='svc'?.5:.4}
function badges(p){return (p.svc||[]).filter(function(k){return SVCICON[k]}).map(function(k){return '<span class="sb k-'+k.replace(/\W/g,'')+'">'+SVCICON[k]+'</span>'}).join('')}
function extras(p){var c=p.cat;
 return (c==='animal'||c==='area'?'':'<div class="phalo '+c+'"></div>')+(FEAT[p.id]&&c!=='animal'&&c!=='area'?'<div class="pstar" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.7 5.9 21.1l1.4-6.8L2.2 9.6l6.9-.8z"/></svg></div>':'')+(c==='area'&&badges(p)?'<div class="scl">'+badges(p)+'</div>':'')+'<div class="plab '+c+(FEAT[p.id]?' feat':'')+(c==='animal'&&FIGM[p.id]?' fl'+(FEAT[p.id]?' ft':'')+'" style="--fh:'+FIGM[p.id][1]+';--ay:'+FIGM[p.id][3]:'')+'" data-id="'+p.id+'"></div>'}
var labTO=0;
function layoutLabels(){cancelAnimationFrame(labTO);labTO=requestAnimationFrame(doLabels)}
function hit(a,b){return a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]}
function doLabels(){if(!D)return;var z=map.getZoom(),sz=map.getSize(),ps=z<1.6?.56:z<2.6?.7:z<3.4?.82:1,R=29*ps+2,items=[],obst=[];
 D.places.forEach(function(p){var m=markers[p.id];if(!m||!m._icon)return;var on=map.hasLayer(layers[p.cat]);var pt=map.latLngToContainerPoint(m.getLatLng());
  var inv=pt.x>-60&&pt.x<sz.x+60&&pt.y>-60&&pt.y<sz.y+60;var big=p.cat==='animal'||p.cat==='area';
  var hid_=(z<2.6&&(p.cat==='svc'||p.cat==='meet'||(p.cat==='area'&&p.id!=='entrance')))||(z<1.6&&p.cat==='animal'&&!FEAT[p.id]);var fe=m._icon.firstChild,fig=fe&&fe.classList.contains('fig');
  var hw=fig?fe.offsetWidth*.42:p.cat==='area'?9:big?R:(p.cat==='svc'?(Math.max(1,(p.svc||[]).filter(function(k){return SVCICON[k]}).length)*12+6):15),hh=fig?fe.offsetHeight*.42:p.cat==='area'?9:big?R:15;
  if(on&&inv&&!hid_)obst.push([pt.x-hw,pt.y-hh,pt.x+hw,pt.y+hh,pt.x,pt.y,hw,hh]);
  var el=m._icon.querySelector('.plab');if(!el)return;
  var sc=pScore(p),minz=p.cat==='animal'?(FEAT[p.id]?1.6:2.6):p.cat==='area'?(TLAB[p.id]?99:1):3.4;
  var txt=nm(p);if(el._t!==txt){el.textContent=txt;el._t=txt}
  if(sel&&m._icon.firstChild===sel){sc=99;minz=0}
  items.push({el:el,x:pt.x,y:pt.y+(fig?fe.offsetHeight-fe.offsetHeight*(FIGM[p.id][3]/FIGM[p.id][1])-4:hh+2),w:0,h:20,cx:1,sc:sc,on:on&&inv&&z>=minz})});
 TL.forEach(function(t){var tz=t.t===1?0:t.t===2?1.6:2.6;var pt=map.latLngToContainerPoint(t.m.getLatLng());
  items.push({el:t.el,x:pt.x,y:pt.y,w:0,h:0,cx:0,sc:t.t===1?7:t.t===2?3.2:1.2,on:z>=tz&&(cat==='all'||cat==='area')&&pt.x>-120&&pt.x<sz.x+120&&pt.y>-40&&pt.y<sz.y+40})});
 items.forEach(function(i){i.w=i.el.offsetWidth||60;if(!i.cx)i.h=i.el.offsetHeight||14});
 items.sort(function(a,b){return b.sc-a.sc});var lab=[];
 items.forEach(function(i){var show=false;if(i.on){var offs=i.cx?[0]:[0,-26,26,-52,52];var bx,dy=0;
  for(var k=0;k<offs.length&&!show;k++){dy=offs[k];bx=i.cx?[i.x-i.w/2,i.y,i.x+i.w/2,i.y+i.h]:[i.x-i.w/2-3,i.y+dy-i.h/2-2,i.x+i.w/2+3,i.y+dy+i.h/2+2];
   show=!lab.some(function(b){return hit(bx,b)})&&!obst.some(function(b){var f=i.cx?1:.62;return hit(bx,[b[4]-b[6]*f,b[5]-b[7]*f,b[4]+b[6]*f,b[5]+b[7]*f])})}
  if(i.sc===99)show=true;if(show){lab.push(bx);if(!i.cx)i.el.style.setProperty('--dy',dy+'px')}}
  i.el.classList.toggle('on',show)})}
function divIcon(html){return L.divIcon({className:'pinwrap',html:html,iconSize:[0,0],iconAnchor:[0,0]})}
function init(d,trk){D=d;D.places.forEach(function(p){byId[p.id]=p});
 map=L.map("map",{crs:L.CRS.Simple,minZoom:-1,maxZoom:5,zoomSnap:.25,zoomControl:false,attributionControl:false,maxBoundsViscosity:.9});
 L.control.zoom({position:'bottomright'}).addTo(map);
 var Fit=L.Control.extend({onAdd:function(){var b=L.DomUtil.create('div','leaflet-bar fitc');b.innerHTML='<a href="#" role="button" aria-label="Show whole park" title="Show whole park">⤢</a>';L.DomEvent.on(b,'click',function(e){L.DomEvent.stop(e);fitPark(true)});return b}});new Fit({position:'bottomright'}).addTo(map);
 bounds=L.latLngBounds(map.unproject([0,d.H],5),map.unproject([d.W,0],5));
 PB=L.latLngBounds(map.unproject([-2152,8840],5),map.unproject([9828,-3312],5));ISLB=L.latLngBounds(map.unproject([170,5650],5),map.unproject([7600,250],5));
 map.createPane('fxPane').style.zIndex=250;map.createPane('origPane').style.zIndex=350;map.createPane('trainPane').style.zIndex=390;
 map.getPane('fxPane').style.pointerEvents='none';map.getPane('trainPane').style.pointerEvents='none';
 setLook(curSeason());
 map.createPane('steepPane').style.zIndex=300;map.getPane('steepPane').style.pointerEvents='none';L.imageOverlay('img/steep.webp',bounds,{pane:'steepPane',interactive:false,className:'steepov'}).addTo(map);
 map.createPane('dimPane').style.zIndex=260;map.getPane('dimPane').style.pointerEvents='none';L.imageOverlay('img/dim.png',PB,{pane:'dimPane',interactive:false,className:'dimov'}).addTo(map);
 origOv=L.imageOverlay('img/sbzoo-map-2400.webp',bounds,{interactive:false,pane:'origPane'});
 map.setMaxBounds(PB);
 fitPark(false);
 ['animal','area','svc','meet'].forEach(function(c){layers[c]=L.layerGroup().addTo(map)});
 d.places.forEach(function(p){
  var m=L.marker(map.unproject(p.xy,5),{icon:divIcon(pinHtml(p)+extras(p)),title:nm(p),riseOnHover:true,keyboard:true}).on('click',function(){show(p,m)});
  m.bindTooltip(nm(p),{direction:'bottom',offset:[0,16],className:'lbl'});
  m.addTo(layers[p.cat]);markers[p.id]=m;
 });
 fetch('tlabels.json').then(function(r){return r.json()}).then(function(a){a.forEach(function(x){var n=x[0],w=n.split(' ');if(n.length>13&&w.length>1){var best=1,bd=99;for(var k=1;k<w.length;k++){var d=Math.abs(w.slice(0,k).join(' ').length-w.slice(k).join(' ').length);if(d<bd){bd=d;best=k}}n=w.slice(0,best).join(' ')+'<br>'+w.slice(best).join(' ')}
  var m=L.marker(map.unproject([x[2],x[3]],5),{icon:divIcon('<div class="tlab t'+x[1]+'" style="--r:'+x[4]+'deg">'+n+'</div>'),interactive:false,keyboard:false,zIndexOffset:-900}).addTo(map);TL.push({m:m,el:m._icon.firstChild,t:x[1]})});layoutLabels()});
 map.on('zoomend moveend',layoutLabels);map.on('layeradd layerremove',function(e){if(e.layer===layers.animal||e.layer===layers.area||e.layer===layers.svc||e.layer===layers.meet)layoutLabels()});setTimeout(layoutLabels,50);
 signLayer=L.layerGroup().addTo(map);
 d.signs.forEach(function(s){L.marker(map.unproject(s.xy,5),{icon:divIcon('<div class="post"><b>'+s.n+'</b></div>'),title:'QR '+s.n}).on('click',function(){setSign(s.id)}).bindTooltip(function(){return t('sign')+' '+s.n+' (Demo)'},{direction:'top',offset:[0,-22],className:'lbl'}).addTo(signLayer)});
 night=L.rectangle(PB.pad(.3),{stroke:false,fillColor:'#06132b',fillOpacity:.55,interactive:false});
 evLayer=L.layerGroup();
 d.events.forEach(function(e){
  var m=L.marker(map.unproject(e.xy,5),{icon:divIcon('<div class="pin event">'+ICON.event+'</div>'),zIndexOffset:1000}).bindTooltip(function(){return nm(e)},{direction:'top',offset:[0,-16],className:'lbl'}).on('click',function(){show(Object.assign({cat:'event'},e),m)});
  m.addTo(evLayer);
 });
 var ts=function(z){$('map').style.setProperty('--ts',Math.pow(2,z-5).toFixed(4))};map.on('zoomanim',function(e){ts(e.zoom)});map.on('zoomend',function(){ts(map.getZoom())});ts(map.getZoom());
 var zl=function(){var z=map.getZoom();var el=$('map');el.classList.toggle('zlo',z<1.6);el.classList.toggle('zl',z>=2.6);el.classList.toggle('zhi',z>=3.4)};map.on('zoomend',zl);zl();
 map.on('click',function(e){if(picking){setYouHere(e.latlng);return}hide();$('sres').hidden=true});
 document.querySelectorAll('.chip[data-layer]').forEach(function(c){c.onclick=function(){toggleEv(!ev)}});
 document.querySelectorAll('.chip.sea').forEach(function(c){c.onclick=function(){var same=season===c.dataset.season&&!$('seabar').hidden;setSeason(c.dataset.season,!same)}});
 $('origbtn').onclick=function(){var on=!$('origbtn').classList.contains('on');$('origbtn').classList.toggle('on',on);$('origbtn').setAttribute('aria-pressed',on);on?origOv.addTo(map):map.removeLayer(origOv)};
 $('tourbtn').onclick=function(){tourOn?clearTour():startTour()};
 $('close').onclick=hide;
 $('evinfo').onclick=function(){var x=t('ev');show({cat:'event',t:x.t,sub:x.sub,d:x.d,_raw:1})};
 $('listbtn').onclick=function(){openList(true)};$('listclose').onclick=function(){openList(false)};
 $('q').oninput=renderList;
 $('sq').oninput=renderSearch;$('sq').onfocus=renderSearch;$('sq').onkeydown=function(e){if(e.key==='Enter'){var f=$('sres').querySelector('[data-id]');if(f)f.click()}if(e.key==='Escape'){$('sres').hidden=true;$('sq').blur()}};
 document.querySelectorAll('.langs button').forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){hide();openList(false);if(picking)stopPick()}});
 setupRoute();renderCats();setLang('en',true);setSeason(curSeason(),false);
 if(DESK)openRoute();
 readHash();zugStart();tiereStart();
}
function zugStart(){var pane=map.getPane('trainPane');if(!pane||!window.fetch)return;
 fetch('zugtrack.json').then(function(r){return r.json()}).then(function(Z){zug(Z,pane)}).catch(function(){})}
function zug(Z,pane){var n=Z.n,P=Z.p,cum=new Float32Array(n+1),i;
 for(i=1;i<=n;i++){var a=(i-1)*2,b=(i%n)*2;cum[i]=cum[i-1]+Math.hypot(P[b]-P[a],P[b+1]-P[a+1])}var LEN=cum[n];
 /* visibility: 0 in hidden sections (rocks, trees, roofs), soft ramp over F px at the edges */
 var F=170,hid=new Uint8Array(n),dist=new Float32Array(n),sp=LEN/n;
 Z.hid.forEach(function(r){for(var k=r[0];k<=r[1];k++)hid[k]=1});
 for(i=0;i<n;i++)dist[i]=hid[i]?0:1e9;
 for(i=1;i<2*n;i++){var q=i%n,pq=(i-1)%n;if(dist[pq]+sp<dist[q])dist[q]=dist[pq]+sp}
 for(i=2*n-2;i>=0;i--){var q2=i%n,nq=(i+1)%n;if(dist[nq]+sp<dist[q2])dist[q2]=dist[nq]+sp}
 var vis=new Float32Array(n);for(i=0;i<n;i++){var t0=Math.min(1,dist[i]/F);vis[i]=t0*t0*(3-2*t0)}
 function wrap(s){return((s%LEN)+LEN)%LEN}
 function idx(s){s=wrap(s);var lo=0,hi=n;while(hi-lo>1){var m=(lo+hi)>>1;if(cum[m]<=s)lo=m;else hi=m}return lo}
 function at(s,o){s=wrap(s);var lo=idx(s),a=lo*2,b=((lo+1)%n)*2,t=(s-cum[lo])/((cum[lo+1]-cum[lo])||1);o[0]=P[a]+(P[b]-P[a])*t;o[1]=P[a+1]+(P[b+1]-P[a+1])*t}
 function visAt(s){return vis[idx(s)]}
 var PIECES=[['loco',91.9,197],['car1',296.7,213],['car2',512.1,218],['car3',728.5,215]],KY=.8,
  SIZE={loco:[248,160],car1:[263,160],car2:[268,160],car3:[266,160]},els=[];
 PIECES.forEach(function(pc,k){var im=document.createElement('img');im.src='img/zug/'+pc[0]+'.webp';im.className='zg';im.width=SIZE[pc[0]][0];im.height=SIZE[pc[0]][1];im.draggable=false;
  im.alt=k===0?'Zoo Train':'';if(k===0){im.setAttribute('role','button');im.tabIndex=0;im.setAttribute('aria-label','Zoo Train')}else im.setAttribute('aria-hidden','true');
  var open=function(e){e.stopPropagation();if(e.preventDefault)e.preventDefault();var p=byId.train1;if(p)show(p,markers.train1)};
  im.addEventListener('click',open);if(k===0)im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')open(e)});
  L.DomEvent.disableClickPropagation(im);pane.appendChild(im);els.push({e:im,off:pc[1],len:pc[2],w:SIZE[pc[0]][0],h:SIZE[pc[0]][1],o:-1,t:''})});
 var sStop=cum[Z.head],s=sStop,v=0,trav=0,state='stop',timer=RM?1e9:5,VMAX=110,A=45,last=0,zoomHide=false,p1=[0,0],p2=[0,0];
 function layout(){var z=map.getZoom(),k=Math.pow(2,z-5),o=map.getPixelOrigin(),sz=map.getSize(),vx=sz.x+400,vy=sz.y+400,mp=map._getMapPanePos(),shown=false,full=0;
  els.forEach(function(c,j){var sc=s-c.off;at(sc+c.len*.4,p1);at(sc-c.len*.4,p2);
   var cx=(p1[0]+p2[0])/2,cy=(p1[1]+p2[1])/2,dx=p1[0]-p2[0],dy=p1[1]-p2[1],ang=Math.atan2(dy/KY,dx)-Math.PI,
    px=cx*k-o.x,py=cy*k-o.y,op=zoomHide?0:visAt(sc),sx=px+mp.x,sy=py+mp.y;
   if(sx<-400||sy<-400||sx>vx||sy>vy)op=0;
   op=Math.round(op*50)/50;
   var tr='translate('+px.toFixed(1)+'px,'+py.toFixed(1)+'px) scale('+k.toFixed(4)+') scale(1,'+KY+') rotate('+ang.toFixed(3)+'rad) translate('+(-c.w/2)+'px,'+(-c.h/2)+'px)';
   if(op>0||c.o>0){if(tr!==c.t){c.e.style.transform=tr;c.t=tr}}
   if(op!==c.o){c.e.style.opacity=op;c.e.style.pointerEvents=op>.35?'auto':'none';c.o=op}})}
 function frame(ts){if(!last)last=ts;var dt=Math.min(.1,(ts-last)/1000);last=ts;
  if(!document.hidden&&!RM){
   if(state==='stop'){timer-=dt;if(timer<=0)state='run'}
   else{var vm=Math.min(visAt(s),visAt(s-380),visAt(s-760)),hide=1-vm,vmax=VMAX*(1+5*hide),a=A+500*hide,d=LEN-trav;
    var vt=Math.min(vmax,Math.sqrt(2*A*Math.max(0,d)));
    if(v<vt)v=Math.min(vt,v+a*dt);else v=Math.max(vt,v-a*dt*1.5);
    var ds=Math.max(v*dt,d<40?.3:0);trav+=ds;
    if(trav>=LEN-.5){trav=0;s=sStop;v=0;state='stop';timer=9}else s=wrap(sStop+trav)}
   layout()}
  requestAnimationFrame(frame)}
 map.on('zoomstart',function(){zoomHide=true;layout()});map.on('zoomend viewreset',function(){zoomHide=false;layout()});
 map.on('resize moveend',function(){layout()});
 layout();if(!RM)requestAnimationFrame(frame)}
function fitPark(anim){map.fitBounds(ISLB,{padding:innerWidth<820?[0,0]:[16,16],animate:anim});if(!anim)map.setMinZoom(Math.min(map.getZoom()-.75,1.5))}
function readHash(){var h=decodeURIComponent(location.hash.slice(1));if(!h)return;var q={};h.split('&').forEach(function(kv){var a=kv.split('=');q[a[0]]=a[1]===undefined?'1':a[1]});
 if(q.lang==='es')setLang('es');if(q.illumanature)toggleEv(true);if(q.season&&T.en.season[q.season])setSeason(q.season,true);if(q.here)setSign(q.here);
 if(q.route){var r=q.route.split(',');if(byId[r[0]])setStart(r[0]);if(byId[r[1]])routeTo(r[1])}
 if(q.poi&&byId[q.poi]){var p=byId[q.poi];setCat('all');setTimeout(function(){show(p,markers[p.id])},300)}}
function setLang(l,first){lang=l;document.documentElement.lang=l;document.querySelectorAll('.langs button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l)});
 document.querySelectorAll('[data-i]').forEach(function(el){var v=t(el.dataset.i);if(typeof v==='string'){if(el.dataset.i==='foot')el.innerHTML=v;else el.textContent=v}});
 $('sq').placeholder=t('search');$('q').placeholder=t('search');
 if(first)return;
 D.places.forEach(function(p){var m=markers[p.id];m.setTooltipContent(nm(p))});layoutLabels();
 renderCats();renderList();fillSelects();setSeason(season,!$('seabar').hidden);if(DEST)drawRoute();if(tourOn)startTour();if(curPop&&!$('sheet').hidden)show(curPop.p,curPop.m);if(!$('near').hidden)computeNear();
 if(!$('sres').hidden)renderSearch();
}
function renderCats(){var cnt=function(c){return D.places.filter(function(p){return p.cat===c}).length};
 var h='<button class="chip catc'+(cat==='all'?' on':'')+'" data-c="all">'+t('catAll')+' <em>'+D.places.length+'</em></button>';
 ['animal','area','svc','meet'].forEach(function(c){h+='<button class="chip catc'+(cat===c?' on':'')+'" data-c="'+c+'"><i class="dot '+c+'"></i>'+t(c)+' <em>'+cnt(c)+'</em></button>'});
 $('cats').innerHTML=h;$('cats').querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c===cat);b.onclick=function(){setCat(b.dataset.c)}})}
function setCat(c){cat=c;['animal','area','svc','meet'].forEach(function(k){(c==='all'||c===k)?layers[k].addTo(map):map.removeLayer(layers[k])});renderCats()}
function toggleEv(on){ev=on;var c=document.querySelector('.chip[data-layer="event"]');c.classList.toggle('on',on);c.setAttribute('aria-pressed',on);
 if(on){night.addTo(map);evLayer.addTo(map);$('evbar').hidden=false}else{map.removeLayer(night);map.removeLayer(evLayer);$('evbar').hidden=true}hide()}
function curSeason(){var m=new Date().getMonth();return (m===11||m<2)?'winter':m<5?'spring':m<8?'summer':'fall'}
var curTL=null,oldTL=[],zTop=1;
function setLook(s){if(curTL&&curTL._s===s)return;
 var ZB=L.latLngBounds(map.unproject([0,5768],5),map.unproject([7742,0],5));
 var b=L.tileLayer('tiles/'+s+'/{z}/{x}_{y}.webp',{bounds:PB,noWrap:true,minNativeZoom:0,maxNativeZoom:4,maxZoom:6,tileSize:256,keepBuffer:4,updateWhenZooming:false,className:'tl'});
 var d=L.tileLayer('tiles/'+s+'/{z}/{x}_{y}.webp',{bounds:ZB,noWrap:true,minNativeZoom:5,maxNativeZoom:5,minZoom:4.5,maxZoom:6,tileSize:256,keepBuffer:2,updateWhenZooming:false,className:'tl'});
 b.setZIndex(++zTop);d.setZIndex(++zTop);
 var nl=L.layerGroup([b,d]);nl._s=s;nl.setOpacity=function(o){b.setOpacity(o);d.setOpacity(o)};
 if(!curTL){nl.addTo(map);curTL=nl;return}
 nl.setOpacity(0);nl.addTo(map);var old=curTL;oldTL.push(old);curTL=nl;var done=false;
 var go=function(){if(done)return;done=true;requestAnimationFrame(function(){nl.setOpacity(1)});setTimeout(function(){oldTL.forEach(function(o){if(o!==curTL)map.removeLayer(o)});oldTL=[]},1000)};
 b.once('load',go);setTimeout(go,1200)}
function setSeason(s,showBar){season=s;setLook(s);document.body.setAttribute('data-season',s||'');
 document.querySelectorAll('.chip.sea').forEach(function(c){var on=c.dataset.season===s;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});
 var bar=$('seabar');if(!s||!showBar){bar.hidden=true;return}var x=t('season')[s];
 bar.innerHTML='<b>'+esc(x[0])+'</b> · '+esc(x[1])+'<small>'+esc(x[2])+' '+t('srcSeason')+'</small>';bar.hidden=false}
function srcOf(p){if(p.cat==='event')return t('srcEv');if(p.demo)return t('srcDemo');if(p.cat==='animal')return OFFICIAL[p.id]?t('srcMapSb'):t('srcMap');if(p.cat==='svc')return t('srcSvc');return t('srcArea')}
function show(p,m){curPop={p:p,m:m};
 var title=p._raw?p.t:nm(p),sub=p._raw?p.sub:(p.cat==='event'?t('evsub'):sb(p)),dd=p._raw?p.d:(p.cat==='event'?((lang==='es'&&p.es&&p.es.d)||p.d):ds(p));
 var routable=p.cat!=='event'&&p.id&&byId[p.id];
 var img=routable&&hasImg(p)?'<img class="shimg" src="img/poi/'+p.id+'.webp" alt="">':(routable?'<div class="shico '+p.cat+'">'+(p.cat==='svc'?(SVCICON[p.svc[0]]||''):p.cat==='meet'?ICON.meet:ICON.area)+'</div>':'');
 var h='<div class="shead">'+img+'<div><h2>'+esc(title)+'</h2><p class="sub">'+esc(sub)+'</p></div></div>'+(dd||[]).map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+
  (p.svc&&p.svc.length?'<div class="tags">'+p.svc.map(function(s){return '<span>'+esc(sv(s))+'</span>'}).join('')+'</div>':'')+
  (routable?'<div class="acts"><button class="btn go" id="goHere">'+t('showway')+'</button><button class="btn sec" id="startHere">'+t('starthere')+'</button><button class="btn sec" id="shareBtn">'+t('share')+'</button></div>':'')+
  '<div class="src">'+esc(srcOf(p))+'</div>';
 $('sheetbody').innerHTML=h;document.body.classList.add('sheeton');var s=$('sheet');s.className='sheet '+p.cat;s.hidden=false;s.offsetWidth;s.classList.add('in');
 if(routable){$('goHere').onclick=function(){hide();routeTo(p.id)};$('startHere').onclick=function(){setStart(p.id);hide();openRoute();if(DEST)drawRoute()};$('shareBtn').onclick=function(){share(p)}}
 if(sel)sel.classList.remove('sel');sel=m&&m.getElement&&m.getElement()?m.getElement().firstChild:null;if(sel&&sel.classList)sel.classList.add('sel');
 if(m){var z=Math.max(map.getZoom(),3.25);var pt=map.project(m.getLatLng(),z);if(innerWidth<820)pt=pt.add([0,map.getSize().y*.2]);else pt=pt.add([180,0]);map.flyTo(map.unproject(pt,z),z,{duration:.5})}
 if(routable)history.replaceState(null,'','#poi='+p.id+(lang==='es'?'&lang=es':''));
}
function share(p){var url=location.href.split('#')[0]+'#poi='+p.id+(lang==='es'?'&lang=es':'');
 if(navigator.share){navigator.share({title:nm(p)+' · Santa Barbara Zoo',url:url}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){toast(t('copied'))},function(){toast(url)})}else toast(url)}
function toast(m){var x=$('toast');x.textContent=m;x.hidden=false;clearTimeout(x._t);x._t=setTimeout(function(){x.hidden=true},2200)}
function hide(){var sh=$('sheet');sh.classList.remove('in');clearTimeout(sh._t);sh._t=setTimeout(function(){if(!sh.classList.contains('in'))sh.hidden=true},230);document.body.classList.remove('sheeton');if(sel)sel.classList.remove('sel');sel=null;curPop=null;if(/poi=/.test(location.hash))history.replaceState(null,'',location.pathname)}
function openList(o){$('list').hidden=!o;$('listbtn').setAttribute('aria-expanded',o);if(o){hide();renderList()}}
function matches(p,q){if(!q)return true;var s=(nm(p)+' '+p.t+' '+sb(p)+' '+(p.svc||[]).map(function(x){return x+' '+sv(x)}).join(' ')+(/Dining|Restaurant/.test(p.t+(p.svc||[]).join())?' food eat restaurant cafe comida':'')+(/Restrooms/.test((p.svc||[]).join())?' toilet wc bathroom baño':'')).toLowerCase();return s.indexOf(q)>-1}
function rowHtml(p,withRoute){return '<div class="row"><button class="rmain" data-id="'+p.id+'">'+(hasImg(p)?'<img src="img/poi/'+p.id+'.webp" alt="">':p.cat==='svc'?'<span class="pin svc sm">'+(SVCICON[p.svc[0]]||'')+'</span>':p.cat==='meet'?'<span class="pin meet sm">'+ICON.meet+'</span>':'<i class="dot '+p.cat+'"></i>')+'<span><b>'+esc(nm(p))+'</b>'+(p.cat!=='animal'?'<small>'+esc(sb(p))+'</small>':'')+'</span></button>'+(withRoute?'<button class="rgo" data-r="'+p.id+'" aria-label="'+t('showway')+'">'+ICON.flag+'</button>':'')+'</div>'}
function bindRows(root,after){root.querySelectorAll('[data-id]').forEach(function(b){b.onclick=function(){var p=byId[b.dataset.id];setCat('all');after&&after();show(p,markers[p.id])}});
 root.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){after&&after();routeTo(b.dataset.r)}})}
function renderSearch(){var q=$('sq').value.toLowerCase().trim(),box=$('sres');if(!q){box.hidden=true;return}
 var it=D.places.filter(function(p){return matches(p,q)}).slice(0,8);
 box.innerHTML=it.length?it.map(function(p){return rowHtml(p,true)}).join(''):'<p class="none">'+t('nothing')+'</p>';box.hidden=false;
 bindRows(box,function(){box.hidden=true;$('sq').blur()})}
function renderList(){
 var q=$('q').value.toLowerCase().trim(),out='';
 [['area'],['animal'],['svc'],['meet']].forEach(function(g){
  var it=D.places.filter(function(p){return p.cat===g[0]&&matches(p,q)}).sort(function(a,b){return nm(a).localeCompare(nm(b))});
  if(it.length)out+='<h3>'+t(g[0])+' <em>'+it.length+'</em></h3>'+it.map(function(p){return rowHtml(p,true)}).join('');
 });
 out=out||'<p class="none">'+t('nothing')+'</p>';
 out+='<h3>'+t('legend')+'</h3><div class="legend">'+Object.keys(SVCICON).map(function(k){return '<div><span class="pin svc sm">'+SVCICON[k]+'</span>'+esc(sv(k))+'</div>'}).join('')+
  t('lg').map(function(x){return '<div><span class="lgi '+x[0]+'">'+(x[0]==='sign'?'<b>1</b>':x[0]==='meet'?ICON.meet:'')+'</span>'+esc(x[1])+'</div>'}).join('')+'</div>';
 $('listbody').innerHTML=out;bindRows($('listbody'),function(){openList(false)})}
/* ---------- wayfinding ---------- */
function fillSelects(){var places=D.places.slice().sort(function(a,b){var o={area:0,animal:1,svc:2,meet:3};return (o[a.cat]-o[b.cat])||nm(a).localeCompare(nm(b))});
 var opts=places.map(function(p){return '<option value="'+p.id+'">'+esc(nm(p)+(p.cat==='svc'?' · '+t('svc'):''))+'</option>'}).join('');
 var sv_=START.mode==='pin'?'__pin':START.id;
 $('startsel').innerHTML='<option value="__pin" hidden>'+t('pinned')+'</option>'+opts;$('startsel').value=sv_;
 var dv=$('destsel').value;$('destsel').innerHTML='<option value="">'+t('choose')+'</option>'+opts;$('destsel').value=DEST||'';
 $('scanchips').innerHTML=D.signs.map(function(s){return '<button class="qrc'+(START.sign===s.id?' on':'')+'" data-s="'+s.id+'" title="'+esc(s.t)+'">'+s.n+'</button>'}).join('');
 $('scanchips').querySelectorAll('button').forEach(function(b){b.onclick=function(){setSign(b.dataset.s)}})}
function setupRoute(){fillSelects();
 $('startsel').onchange=function(){if($('startsel').value!=='__pin'){setStart($('startsel').value);if(DEST)drawRoute()}};
 $('destsel').onchange=function(){if($('destsel').value)routeTo($('destsel').value);else clearRouteOnly()};
 $('hereBtn').onclick=function(){picking?stopPick():startPick()};
 $('clearRoute').onclick=clearRoute;$('rclear2').onclick=clearRoute;$('redit').onclick=function(){$('routebar').classList.remove('compact')};
 $('avoid').onchange=function(){if(DEST)drawRoute()};
 $('routebtn').onclick=function(){$('routebar').hidden?openRoute():clearRoute()};
}
function openRoute(){$('routebar').hidden=false;$('routebar').classList.remove('compact');$('routebtn').classList.add('on');$('routebtn').setAttribute('aria-pressed',true);computeNear()}
function startPick(){picking=true;document.body.classList.add('picking');$('hereBtn').classList.add('on');$('hereBtn').textContent=t('tapping');hide();
 var n=document.createElement('div');n.className='picknote';n.id='picknote';n.textContent=t('tapnote');document.querySelector('.mapwrap').appendChild(n)}
function stopPick(){picking=false;document.body.classList.remove('picking');$('hereBtn').classList.remove('on');$('hereBtn').textContent=t('here');var n=$('picknote');if(n)n.remove()}
function youAt(ll){if(youMarker)map.removeLayer(youMarker);youMarker=L.marker(ll,{icon:divIcon('<div class="pin you"></div><div class="youlbl">'+t('here2')+'</div>'),zIndexOffset:900,interactive:false}).addTo(map)}
function setYouHere(ll){var pt=map.project(ll,5);START={mode:'pin',id:null,xy:[pt.x,pt.y]};stopPick();fillSelects();youAt(ll);openRoute();
 if(DEST)drawRoute();else $('rmsg').textContent=t('startSet')}
function setSign(id){var s=D.signs.filter(function(x){return x.id===id})[0];if(!s)return;START={mode:'pin',id:null,xy:s.xy,sign:id};fillSelects();var ll=map.unproject(s.xy,5);youAt(ll);openRoute();
 if(DEST)drawRoute();else{$('rmsg').textContent=t('startSet');map.flyTo(ll,Math.max(map.getZoom(),3.25),{duration:.5})}}
function setStart(id){START={mode:'place',id:id,xy:null};if(youMarker){map.removeLayer(youMarker);youMarker=null}fillSelects();$('rmsg').textContent='';computeNear()}
function routeTo(id){clearTour();DEST=id;openRoute();$('destsel').value=id;drawRoute()}
function clearRouteOnly(){DEST=null;if(routeLayer){map.removeLayer(routeLayer);routeLayer=null}$('rmsg').textContent=''}
function clearRoute(){clearRouteOnly();$('destsel').value='';if(picking)stopPick();$('routebar').hidden=!DESK;if(DESK)computeNear();$('routebtn').classList.remove('on');$('routebtn').setAttribute('aria-pressed',false)}
function startXY(){return START.mode==='pin'?START.xy:byId[START.id].xy}
function cellOf(xy){return [Math.max(0,Math.min(grid.w-1,Math.round(xy[0]/CELL-.5))),Math.max(0,Math.min(grid.h-1,Math.round(xy[1]/CELL-.5)))]}
function snap(c){var w=grid.w,h=grid.h,a=grid.a,best=null,bd=1e9;if(a[c[1]*w+c[0]]>=10&&a[c[1]*w+c[0]]!==100)return c;
 for(var r=1;r<=70;r++){for(var dy=-r;dy<=r;dy++)for(var dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;var x=c[0]+dx,y=c[1]+dy;if(x<0||y<0||x>=w||y>=h)continue;var v=a[y*w+x];if(v>=10&&!(v>=100&&v<110)){var dd=dx*dx+dy*dy;if(dd<bd){bd=dd;best=[x,y]}}}if(best&&r>Math.sqrt(bd)+1)break}
 return best}
function cost(code,avoid){if(code===0)return 150;var steep=code>=100,b=steep?code-100:code,c;
 if(b===1)c=18;else if(b===2)c=40;else{var dd=b-10;c=1+2.5*Math.max(0,1-Math.min(dd,10)/10)}if(steep&&avoid)c+=400;return c}
function Heap(){this.k=[];this.v=[]}
Heap.prototype.push=function(key,val){var k=this.k,v=this.v,i=k.length;k.push(key);v.push(val);while(i>0){var p=(i-1)>>1;if(v[p]<=v[i])break;var tk=k[p];k[p]=k[i];k[i]=tk;var tv=v[p];v[p]=v[i];v[i]=tv;i=p}};
Heap.prototype.pop=function(){var k=this.k,v=this.v,top=k[0],lk=k.pop(),lv=v.pop();if(k.length){k[0]=lk;v[0]=lv;var i=0,n=k.length;for(;;){var l=2*i+1,r=l+1,m=i;if(l<n&&v[l]<v[m])m=l;if(r<n&&v[r]<v[m])m=r;if(m===i)break;var tk=k[m];k[m]=k[i];k[i]=tk;var tv=v[m];v[m]=v[i];v[i]=tv;i=m}}return top};
function search(s,t_,avoid){var w=grid.w,h=grid.h,a=grid.a,n=w*h,g=new Float32Array(n).fill(1e30),from=new Int32Array(n).fill(-1),closed=new Uint8Array(n),hp=new Heap();
 var si=s[1]*w+s[0],ti=t_?t_[1]*w+t_[0]:-1;g[si]=0;hp.push(si,0);var tx=t_?t_[0]:0,ty=t_?t_[1]:0;
 while(hp.k.length){var cur=hp.pop();if(closed[cur])continue;closed[cur]=1;if(cur===ti)break;var cx=cur%w,cy=(cur/w)|0;
  for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;var x=cx+dx,y=cy+dy;if(x<0||y<0||x>=w||y>=h)continue;var k=y*w+x;if(closed[k])continue;
   var ng=g[cur]+cost(a[k],avoid)*(dx&&dy?1.414:1);if(ng<g[k]){g[k]=ng;from[k]=cur;var hh=0;if(t_){var ddx=Math.abs(x-tx),ddy=Math.abs(y-ty);hh=Math.max(ddx,ddy)+.414*Math.min(ddx,ddy)}hp.push(k,ng+hh)}}}
 return {g:g,from:from,w:w}}
function astar(s,t_,avoid){var r=search(s,t_,avoid),w=r.w,ti=t_[1]*w+t_[0],si=s[1]*w+s[0];if(r.from[ti]<0&&si!==ti)return null;var p=[],k=ti;while(k!==-1){p.push([k%w,(k/w)|0]);k=r.from[k]}p.reverse();return p}
function smooth(pts,it){for(var q=0;q<it;q++){var o=[pts[0]];for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1];o.push([.75*a[0]+.25*b[0],.75*a[1]+.25*b[1]],[.25*a[0]+.75*b[0],.25*a[1]+.75*b[1]])}o.push(pts[pts.length-1]);pts=o}return pts}
function avg(pts,k){var o=[];for(var i=0;i<pts.length;i++){var sx=0,sy=0,c=0;for(var j=Math.max(0,i-k);j<=Math.min(pts.length-1,i+k);j++){sx+=pts[j][0];sy+=pts[j][1];c++}o.push([sx/c,sy/c])}o[0]=pts[0];o[o.length-1]=pts[pts.length-1];return o}
function leg(sxy,dxy,avoid){var sc=snap(cellOf(sxy)),tc=snap(cellOf(dxy));if(!sc||!tc)return {err:'nopath'};var p=astar(sc,tc,avoid);if(!p)return {err:'noroute'};
 var steep=p.some(function(c){var v=grid.a[c[1]*grid.w+c[0]];return v>=100});var pts=p.map(function(c){return [(c[0]+.5)*CELL,(c[1]+.5)*CELL]});return {pts:smooth(avg(pts,3),2),steep:steep}}
function ll(q){return map.unproject(q,5)}
function drawLine(g,pts){var line=pts.map(ll);
 L.polyline(line,{color:'#fff',weight:11,opacity:.95,lineCap:'round',lineJoin:'round',interactive:false,className:'rdraw rhid'}).addTo(g);
 L.polyline(line,{color:'#ff5a3c',weight:6.5,lineCap:'round',lineJoin:'round',interactive:false,className:'rdraw rhid'}).addTo(g);
 L.polyline(line,{color:'#fff',weight:2,opacity:.9,dashArray:'1 12',lineCap:'round',className:'route-main rhid',interactive:false}).addTo(g);return line}
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function animDraw(g){var paths=[];g.eachLayer(function(l){if(l._path&&/rhid/.test(l._path.getAttribute('class')))paths.push(l._path)});
 var run=function(){if(run.d)return;run.d=1;paths.forEach(function(p){var c=p.getAttribute('class');
  if(RM||!/rdraw/.test(c)){setTimeout(function(){p.setAttribute('class',c.replace(' rhid',''))},RM?0:1150);return}
  var len=p.getTotalLength();p.style.strokeDasharray=len+' '+len;p.style.strokeDashoffset=len;p.setAttribute('class',c.replace(' rhid',''));p.getBoundingClientRect();
  p.style.transition='stroke-dashoffset 1.2s cubic-bezier(.45,.05,.3,1)';p.style.strokeDashoffset='0';
  setTimeout(function(){p.style.transition='';p.style.strokeDasharray='';p.style.strokeDashoffset=''},1300)})};
 map.once('moveend',function(){setTimeout(run,30)});setTimeout(run,1100)}
function stub(g,a,b){if(Math.hypot(a[0]-b[0],a[1]-b[1])>14)L.polyline([ll(a),ll(b)],{color:'#ff5a3c',weight:3,dashArray:'2 6',opacity:.95,interactive:false}).addTo(g)}
function drawRoute(){if(routeLayer){map.removeLayer(routeLayer);routeLayer=null}var msg=$('rmsg');msg.textContent='';if(!DEST||!byId[DEST])return;
 var sxy=startXY(),dxy=byId[DEST].xy;if(START.mode==='place'&&START.id===DEST){msg.textContent=t('already');return}
 var r=leg(sxy,dxy,$('avoid').checked);if(r.err){msg.textContent=t(r.err);return}
 var g=L.layerGroup(),line=drawLine(g,r.pts);stub(g,sxy,r.pts[0]);stub(g,r.pts[r.pts.length-1],dxy);
 L.marker(ll(sxy),{icon:divIcon('<div class="pin start"></div>'),interactive:false,zIndexOffset:800}).addTo(g);
 L.marker(ll(dxy),{icon:divIcon('<div class="pin dest">'+ICON.flag+'</div>'),interactive:false,zIndexOffset:850}).addTo(g);
 g.addTo(map);routeLayer=g;animDraw(g);
 if(innerWidth<820){$('rsumt').textContent=(START.mode==='pin'?(START.sign?t('sign')+' '+START.sign.slice(1):t('pinned')):nm(byId[START.id]))+' → '+nm(byId[DEST])+(r.steep?' · '+t('steepShort'):'');$('routebar').classList.add('compact')}else $('routebar').classList.remove('compact');
 var bb=L.latLngBounds(line.concat([ll(sxy),ll(dxy)]));
 map.flyToBounds(bb,{paddingTopLeft:[24,(innerWidth<820?$('routebar').offsetHeight+24:60)],paddingBottomRight:[60,60],duration:.7,maxZoom:4.25});
 msg.style.color='#ffc27a';msg.textContent=r.steep?t('steep'):'';
 history.replaceState(null,'','#route='+(START.mode==='place'?START.id:'entrance')+','+DEST+(lang==='es'?'&lang=es':''));
}
function computeNear(){var box=$('near');if($('routebar').hidden){return}
 var sc=snap(cellOf(startXY()));if(!sc){box.hidden=true;return}
 var r=search(sc,null,$('avoid').checked),best={};
 D.places.forEach(function(p){(p.svc||[]).forEach(function(s){if(!t('nearCats')[s])return;var c=snap(cellOf(p.xy));if(!c)return;var v=r.g[c[1]*r.w+c[0]];if(!best[s]||v<best[s].v)best[s]={v:v,p:p}})});
 var keys=Object.keys(t('nearCats')).filter(function(k){return best[k]});
 box.innerHTML='<p>'+t('nearT')+'</p>'+keys.map(function(k){var p=best[k].p;return '<div class="nrow"><span class="pin svc sm">'+(SVCICON[k]||'')+'</span><span><b>'+esc(t('nearCats')[k])+'</b> · '+esc(nm(p))+'</span><button class="mini" data-r="'+p.id+'">'+t('go')+'</button></div>'}).join('');
 box.hidden=false;box.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){routeTo(b.dataset.r)}})}
function startTour(){clearRouteOnly();$('routebar').hidden=!DESK;tourOn=true;$('tourbtn').classList.add('on');$('tourbtn').setAttribute('aria-pressed',true);
 if(routeLayer){map.removeLayer(routeLayer)}var g=L.layerGroup(),all=[],ids=D.tour;
 for(var i=0;i<ids.length-1;i++){var a=byId[ids[i]].xy,b=byId[ids[i+1]].xy,r=leg(a,b,false);if(r.err)continue;var line=drawLine(g,r.pts);all=all.concat(line);stub(g,a,r.pts[0]);stub(g,r.pts[r.pts.length-1],b)}
 ids.slice(0,-1).forEach(function(id,k){L.marker(ll(byId[id].xy),{icon:divIcon('<div class="tnum">'+(k+1)+'</div>'),interactive:false,zIndexOffset:900}).addTo(g)});
 g.addTo(map);routeLayer=g;animDraw(g);
 $('tourcard').innerHTML='<button class="close" id="tclose" aria-label="Close">×</button><b>'+t('tourT')+'</b><p>'+t('tourD')+'</p><ol>'+ids.slice(0,-1).map(function(id){return '<li><button data-id="'+id+'">'+esc(nm(byId[id]))+'</button></li>'}).join('')+'</ol>';
 $('tourcard').hidden=false;$('tclose').onclick=clearTour;bindRows($('tourcard'));
 map.flyToBounds(L.latLngBounds(all),{paddingTopLeft:[20,innerWidth<820?20:60],paddingBottomRight:[20,innerWidth<820?200:60],duration:.7})}
function clearTour(){if(!tourOn)return;tourOn=false;$('tourbtn').classList.remove('on');$('tourbtn').setAttribute('aria-pressed',false);$('tourcard').hidden=true;if(routeLayer){map.removeLayer(routeLayer);routeLayer=null}}
/* ===== r11: animals wander inside their exhibits ===== */
function figHtml(p,g){var W=g[0],H=g[1],pc=function(v,b){return (v/b*100).toFixed(3)+'%'},sh='',rp='';
 if(g[6]){var rx=g[6]+14,ry=g[7]+12;sh='<div class="fsh" style="left:'+pc(g[8]-rx,W)+';top:'+pc(g[9]-ry,H)+';width:'+pc(2*rx,W)+';height:'+pc(2*ry,H)+'"></div>';
  var qx=g[6]*1.05,qy=Math.max(10,g[6]*.3);rp='<div class="frp" style="left:'+pc(g[8]-qx,W)+';top:'+pc(g[9]-qy,H)+';width:'+pc(2*qx,W)+';height:'+pc(2*qy,H)+'"><i></i><i></i></div>'}
 return '<div class="pin fig animal'+(FEAT[p.id]?' ft':'')+'" style="--fw:'+W+';--fh:'+H+';--ax:'+g[2]+';--ay:'+g[3]+'"><div class="fw">'+sh+rp+'<div class="fb'+(SPC[p.id]&&SPC[p.id].uw?' uw':'')+'" style="transform-origin:'+pc(g[8],W)+' '+pc(g[9],H)+'"><div class="fc">'+figParts(p.id,W,H,-1)+'<img src="img/'+(FIG3[p.id]&&!RM?'fig3':'fig2')+'/'+p.id+'.webp" alt="" decoding="async" draggable="false">'+figParts(p.id,W,H,1)+'</div></div></div></div>'}
var FIG3={"giraffe":[{"f":"giraffe_0.webp","b":[153,340,59,157],"p":[192,351],"r":"leg","ph":0,"z":-1,"L":144},{"f":"giraffe_1.webp","b":[205,340,50,226],"p":[234,351],"r":"leg","ph":0.5,"z":-1,"L":215},{"f":"giraffe_2.webp","b":[262,340,62,179],"p":[296,351],"r":"leg","ph":0,"z":-1,"L":168},{"f":"giraffe_3.webp","b":[327,345,50,185],"p":[342,355],"r":"leg","ph":0.5,"z":-1,"L":173},{"f":"giraffe_4.webp","b":[388,354,45,54],"p":[393,364],"r":"tail","ph":0,"z":-1,"L":56}],"lion":[{"f":"lion_0.webp","b":[288,226,52,168],"p":[313,236],"r":"leg","ph":0,"z":-1,"L":157},{"f":"lion_1.webp","b":[338,225,57,94],"p":[341,238],"r":"tail","ph":0,"z":-1,"L":91},{"f":"lion_2.webp","b":[172,229,113,173],"p":[253,239],"r":"leg","ph":0.5,"z":-1,"L":175},{"f":"lion_3.webp","b":[166,234,39,118],"p":[188,244],"r":"leg","ph":0.5,"z":-1,"L":108},{"f":"lion_4.webp","b":[108,236,54,127],"p":[142,247],"r":"leg","ph":0,"z":-1,"L":116}],"islandfox":[{"f":"islandfox_0.webp","b":[66,165,111,99],"p":[168,178],"r":"tail","ph":0,"z":-1,"L":121},{"f":"islandfox_1.webp","b":[177,165,44,84],"p":[195,176],"r":"leg","ph":0,"z":-1,"L":73},{"f":"islandfox_2.webp","b":[232,165,28,47],"p":[239,176],"r":"leg","ph":0.5,"z":-1,"L":38},{"f":"islandfox_3.webp","b":[253,165,38,57],"p":[263,176],"r":"leg","ph":0,"z":-1,"L":49}],"gorilla":[{"f":"gorilla_0.webp","b":[40,200,82,109],"p":[89,211],"r":"leg","ph":0,"z":-1,"L":97},{"f":"gorilla_1.webp","b":[123,200,102,137],"p":[174,211],"r":"leg","ph":0.5,"z":-1,"L":129},{"f":"gorilla_2.webp","b":[226,200,53,120],"p":[254,211],"r":"leg","ph":0,"z":-1,"L":108}],"flamingo":[{"f":"flamingo_0.webp","b":[221,141,49,156],"p":[230,151],"r":"leg","ph":0,"z":-1,"L":144},{"f":"flamingo_1.webp","b":[172,166,21,136],"p":[176,170],"r":"leg","ph":0.5,"z":-1,"L":131}],"amur":[{"f":"amur_0.webp","b":[132,175,50,74],"p":[146,186],"r":"leg","ph":0,"z":-1,"L":68},{"f":"amur_1.webp","b":[242,175,117,139],"p":[289,186],"r":"leg","ph":0.5,"z":-1,"L":140}],"snow":[{"f":"snow_0.webp","b":[40,225,110,37],"p":[148,238],"r":"tail","ph":0,"z":-1,"L":108},{"f":"snow_1.webp","b":[184,225,72,75],"p":[213,236],"r":"leg","ph":0.5,"z":-1,"L":72},{"f":"snow_2.webp","b":[266,225,76,118],"p":[292,236],"r":"leg","ph":0,"z":-1,"L":114},{"f":"snow_3.webp","b":[341,225,57,73],"p":[365,236],"r":"leg","ph":0.5,"z":-1,"L":60}],"penguin":[{"f":"penguin_0.webp","b":[62,103,56,105],"p":[100,112],"r":"flip","ph":0,"z":1,"L":99}],"kangaroo":[{"f":"kangaroo_0.webp","b":[40,178,155,69],"p":[184,194],"r":"tail","ph":0,"z":-1,"L":150},{"f":"kangaroo_1.webp","b":[149,188,143,68],"p":[236,196],"r":"hind","ph":0,"z":-1,"L":101},{"f":"kangaroo_2.webp","b":[324,184,35,72],"p":[338,190],"r":"arm","ph":0,"z":1,"L":65}],"wallaby":[{"f":"wallaby_0.webp","b":[80,182,120,52],"p":[190,196],"r":"hind","ph":0,"z":-1,"L":114},{"f":"wallaby_1.webp","b":[201,156,101,53],"p":[206,200],"r":"tail","ph":0,"z":-1,"L":102}],"otter":[{"f":"otter_0.webp","b":[99,140,48,42],"p":[128,151],"r":"leg","ph":0,"z":-1,"L":33},{"f":"otter_1.webp","b":[159,140,37,29],"p":[179,151],"r":"leg","ph":0.5,"z":-1,"L":24}],"alligator":[{"f":"alligator_0.webp","b":[40,155,63,70],"p":[96,172],"r":"leg","ph":0,"z":-1,"L":64},{"f":"alligator_1.webp","b":[176,213,50,72],"p":[200,222],"r":"leg","ph":0.5,"z":-1,"L":61}],"tortoise":[{"f":"tortoise_0.webp","b":[88,140,26,53],"p":[99,151],"r":"leg","ph":0,"z":-1,"L":40}]};
/* r12 limb gait: A amplitude deg, v speed */
var LIMB={giraffe:{A:10,v:55},lion:{A:10,v:42},gorilla:{A:7,v:28},islandfox:{A:16,v:55},amur:{A:12,v:42},snow:{A:12,v:38},flamingo:{A:12,v:40},otter:{A:22,v:34},alligator:{A:18,v:14},tortoise:{A:12,v:4},penguin:{A:10},kangaroo:{A:0},wallaby:{A:0}};
function figParts(id,W,H,z){var P=FIG3[id];if(!P||RM)return '';var pc=function(v,b){return (v/b*100).toFixed(3)+'%'};
 return P.map(function(q,j){if(q.z!==z)return '';var b=q.b;return '<div class="fp" data-j="'+j+'" style="left:'+pc(b[0],W)+';top:'+pc(b[1],H)+';width:'+pc(b[2],W)+';height:'+pc(b[3],H)+';transform-origin:'+pc(q.p[0]-b[0],b[2])+' '+pc(q.p[1]-b[1],b[3])+'"><img src="img/fig3/'+q.f+'" alt="" decoding="async" draggable="false"></div>'}).join('')}
var FACE={gorilla:-1,condor:1,islandfox:1,meerkat:1,giraffe:-1,lion:-1,amur:1,snow:1,alligator:1,cockatoo:-1,kangaroo:1,wallaby:-1,flamingo:-1,penguin:-1,otter:-1,hornbill:1,saki:-1,swan:1,tortoise:-1,axolotl:1,frog:1,eagle:1,kookaburra:1,toucan:-1,redpanda:-1,gibbon:1,fennec:1};
/* g gait · v speed (plan px/s) · st stride · a body bob (sprite px) · pr pitch · p pause range s · d move range px · br breathing period s */
var SPC={giraffe:{g:'walk',v:36,st:150,a:3,pr:.5,p:[3,9],d:[80,260],br:4},
 lion:{g:'walk',v:30,st:115,a:3,pr:.6,p:[5,15],d:[60,220],br:3.2},
 gorilla:{g:'walk',v:24,st:90,a:4,pr:1,p:[4,12],d:[50,200],br:3.4},
 islandfox:{g:'walk',v:58,st:62,a:2.4,pr:.8,p:[2,7],d:[60,220],br:2.2},
 amur:{g:'walk',v:38,st:95,a:2.4,pr:.6,p:[3,10],d:[60,240],br:2.8},
 snow:{g:'walk',v:34,st:95,a:2.4,pr:.6,p:[3,10],d:[60,220],br:2.8},
 flamingo:{g:'walk',v:18,st:55,a:2,pr:.4,p:[3,10],d:[40,200],br:2.6},
 saki:{g:'hop',v:58,hl:46,hh:15,p:[2,8],d:[40,180],br:2.2},
 alligator:{g:'crawl',v:12,st:60,a:.4,rr:1.3,p:[8,22],d:[40,170],br:5,amph:1,dep:.32,sw:14},
 tortoise:{g:'crawl',v:4,st:20,a:.7,rr:.7,p:[6,16],d:[15,60],br:4},
 cockatoo:{g:'hop',v:52,hl:28,hh:13,p:[2,7],d:[30,140],br:1.8},
 hornbill:{g:'hop',v:58,hl:36,hh:15,p:[2,7],d:[40,180],br:1.9},
 frog:{g:'hop',v:66,hl:36,hh:22,p:[4,12],d:[30,90],br:1.2},
 kangaroo:{g:'hop',v:120,hl:100,hh:36,p:[3,10],d:[100,260],br:2.6},
 wallaby:{g:'hop',v:90,hl:68,hh:25,p:[3,9],d:[70,220],br:2.4},
 penguin:{g:'waddle',v:18,st:24,a:2.4,wr:5,p:[2,8],d:[40,200],br:2,amph:1,dep:.42,sw:36},
 otter:{g:'walk',v:32,st:46,a:2,pr:.8,p:[1.5,5],d:[60,240],br:1.8,amph:1,dep:.5,sw:52},
 swan:{g:'swim',v:11,p:[3,9],d:[60,240],br:3.5,wat:1,dep:.12},
 axolotl:{g:'swim',v:6,p:[5,14],d:[25,90],br:3,wat:1,dep:0,uw:1},
 condor:{g:'fly',v:40,p:[.3,1.5],d:[150,380],br:3},
 meerkat:{g:'sentinel',br:1.6},
 eagle:{g:'perch',br:2.8},kookaburra:{g:'perch',br:2.2},toucan:{g:'perch',br:2.2},redpanda:{g:'perch',br:3},
 gibbon:{g:'badge'},fennec:{g:'badge'}};
var TIERE=[];
function tiereStart(){if(!window.fetch||!window.requestAnimationFrame)return;
 fetch('wander.json').then(function(r){return r.json()}).then(function(R){tiere(R)}).catch(function(){})}
function tiere(R){
 var TZ=map.getZoom(),VB=null,last=0,raf=0,running=false,ob=$('origbtn');
 var rnd=function(a,b){return a+Math.random()*(b-a)},eio=function(u){return .5-.5*Math.cos(Math.PI*u)},cl=function(v,a,b){return v<a?a:v>b?b:v};
 D.places.forEach(function(p){var g=FIGM[p.id],c=SPC[p.id],m=markers[p.id],w=R[p.id];if(!g||!c||!m)return;
  var a={id:p.id,p:p,g:g,c:c,m:m,R:w,x:0,y:0,face:FACE[p.id]||1,st:'pause',t:0,t0:0,until:rnd(.5,4),wb:0,ph:Math.random()*10,
   hx:p.xy[0]-g[2]+g[8],hy:p.xy[1]-g[3]+g[9],bodyH:Math.max(60,g[5]-60),stand:0,ruf:-9,nextEv:rnd(4,12)};
  if(w){var ok=cells(a,c.wat?2:(c.amph?0:1));if(c.g!=='perch'&&c.g!=='sentinel'&&c.g!=='badge'&&ok.length){var q=ok[Math.floor(Math.random()*ok.length)];a.x=q[0];a.y=q[1]}}
  if(c.wat)a.wb=1;else if(c.amph)a.wb=cellAt(a,a.x,a.y)===2?1:0;
  var lb=LIMB[p.id],fp=FIG3[p.id];if(lb&&fp&&!RM){a.c=c=Object.assign({},c);var legs=fp.filter(function(q){return q.r==='leg'});if(legs.length&&lb.A){var L=legs.reduce(function(s,q){return s+q.L},0)/legs.length;c.st=2*L*Math.sin(lb.A*Math.PI/180)/.6;if(lb.v)c.v=lb.v}a.lb=lb}
  TIERE.push(a)});
 function cells(a,want){var r=a.R,out=[];if(!r)return out;for(var j=0;j<r.h;j++)for(var i=0;i<r.w;i++){var v=+r.m.charAt(j*r.w+i);if(v&&(!want||v===want))out.push([r.o[0]+(i+.5)*r.c,r.o[1]+(j+.5)*r.c])}return out}
 function cellAt(a,x,y){var r=a.R;if(!r)return 0;var i=Math.floor((x-r.o[0])/r.c),j=Math.floor((y-r.o[1])/r.c);if(i<0||j<0||i>=r.w||j>=r.h)return 0;return +r.m.charAt(j*r.w+i)}
 function segOk(a,x0,y0,x1,y1,want){var d=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.ceil(d/(a.R.c*.5)));for(var k=0;k<=n;k++){var v=cellAt(a,x0+(x1-x0)*k/n,y0+(y1-y0)*k/n);if(!v||(want&&v!==want))return false}return true}
 function pickTarget(a){var c=a.c,want=c.wat?2:(c.amph?0:1),pool=a._pool||(a._pool=cells(a,want));if(!pool.length)return null;
  for(var k=0;k<24;k++){var q=pool[Math.floor(Math.random()*pool.length)],d=Math.hypot(q[0]-a.x,q[1]-a.y);
   if(d<c.d[0]*(k>12?.4:1)||d>c.d[1]*(k>12?1.6:1))continue;if(segOk(a,a.x,a.y,q[0],q[1],want))return q}return null}
 function startTurn(a,nf,then){a.st='turn';a.t0=a.t;a.td=c2(a)?.4:.3;a.f0=a.face;a.face1=nf;a.then=then}
 function c2(a){return a.c.g==='walk'&&a.c.v<40}
 function plan(a){var c=a.c;a.t0=a.t;
  if(c.g==='perch'||c.g==='sentinel'||c.g==='badge'||!a.R){a.st='pause';a.until=a.t+rnd(6,14);
   if(c.g==='sentinel'&&Math.random()<.35&&a.stand<.1)startTurn(a,-a.face,null);return}
  var selp=sel&&a.m._icon&&a.m._icon.firstChild===sel;
  if(selp||Math.random()<(c.g==='fly'?0:.22)){a.st='pause';a.until=a.t+rnd(c.p[0],c.p[1]);if(!selp&&Math.random()<.5&&c.g!=='fly')startTurn(a,-a.face,null);return}
  var q=pickTarget(a);if(!q){a.st='pause';a.until=a.t+rnd(1,3);return}
  var dx=q[0]-a.x,dy=q[1]-a.y,d=Math.hypot(dx,dy);
  a.mv={x0:a.x,y0:a.y,x1:q[0],y1:q[1],d:d,cb:a.cyc||0};a.env=0;
  var v=c.v;if(c.amph){var w0=cellAt(a,a.x,a.y)===2,w1=cellAt(a,q[0],q[1])===2;v=w0&&w1?c.sw:(w0||w1?(c.v+c.sw)/2:c.v)}
  if(c.g==='hop'){a.mv.n=Math.max(1,Math.round(d/c.hl));a.mv.T=a.mv.n*(c.hl/c.v)*1.15}else a.mv.T=d/v*(c.g==='fly'?1.15:1.35);
  var nf=Math.abs(dx)>.28*d?(dx>0?1:-1):a.face;
  if(nf!==a.face)startTurn(a,nf,'move');else{a.st='move';a.t0=a.t}}
 function step(a,dt){var c=a.c;a.t+=dt;
  if(a.st==='pause'){if(a.t>=a.until)plan(a)}
  else if(a.st==='turn'){if(a.t-a.t0>=a.td){a.face=a.face1;if(a.then==='move'){a.st='move';a.t0=a.t}else{a.st='pause';if(a.until<a.t+1)a.until=a.t+rnd(1.5,4)}}}
  else if(a.st==='move'){var u=(a.t-a.t0)/a.mv.T;if(u>=1){a.x=a.mv.x1;a.y=a.mv.y1;a.st='pause';a.t0=a.t;a.until=a.t+(c.g==='fly'?rnd(c.p[0],c.p[1]):rnd(c.p[0],c.p[1]));return}}
  if(c.amph){var tw=cellAt(a,a.x,a.y)===2?1:0;a.wb+=(tw-a.wb)*Math.min(1,dt*2.2)}
  if(c.g==='sentinel'){if(a.t>a.nextEv){a.standT=a.t;a.nextEv=a.t+rnd(9,18)}var su=a.standT!=null?(a.t-a.standT):99;a.stand=su<.6?eio(su/.6):su<3.6?1:su<4.3?1-eio((su-3.6)/.7):0}
  if(c.g==='perch'){if(a.t>a.nextEv){a.ruf=a.t;a.nextEv=a.t+rnd(8,20)}}}
 function pose(a){if(a.st!=='move'){a.env=0;a.hop=null}var c=a.c,t=a.t+a.ph,lift=0,rot=0,sx=1,sy=1,shs=1,sho=1,x=a.x,y=a.y,mov=0,flip=a.face*(FACE[a.id]||1),scx=flip;
  var br=c.br||3,b=Math.sin(2*Math.PI*t/br);sy*=1+.011*b;sx*=1-.005*b;rot+=.25*Math.sin(2*Math.PI*t/(br*2.7));
  if(a.st==='turn'){var e=cl((a.t-a.t0)/a.td,0,1),f1=a.face1*(FACE[a.id]||1);scx=e<.5?flip*(1-.42*eio(e/.5)):f1*(.58+.42*eio((e-.5)/.5));sy*=1+.025*Math.sin(Math.PI*e);lift+=1.5*Math.sin(Math.PI*e)}
  if(a.st==='move'){var M=a.mv,u=cl((a.t-a.t0)/M.T,0,1),env=Math.pow(Math.sin(Math.PI*u),.6);mov=env;
   if(c.g==='hop'){var hp=u*M.n,k=Math.min(M.n-1,Math.floor(hp)),h=hp-k,air=.62,g0=1-air;
    var pr=k/M.n,lu=0;a.hop=h<g0?[0,h/g0]:[1,(h-g0)/air];a.env=env;if(h<g0){var gq=h/g0;sy*=1-.06*Math.sin(Math.PI*gq);sx*=1+.03*Math.sin(Math.PI*gq);pr=k/M.n}
    else{lu=(h-g0)/air;pr=(k+eio(lu)*.15+lu*.85)/M.n;lift=c.hh*4*lu*(1-lu);sy*=1+.035*Math.sin(Math.PI*lu);rot+=-a.face*5*(1-2*lu)}
    x=M.x0+(M.x1-M.x0)*pr;y=M.y0+(M.y1-M.y0)*pr;shs=1-.35*lift/(c.hh+30);sho=1-.45*lift/(c.hh+30)}
   else{var e2=eio(u),D=M.d*e2;x=M.x0+(M.x1-M.x0)*e2;y=M.y0+(M.y1-M.y0)*e2;var ph=2*Math.PI*D/(c.st||60),wb=a.wb;a.cyc=(M.cb||0)+D/(c.st||60);a.env=env;
    if(c.g==='walk'){var bob=(.5-.5*Math.cos(2*ph));lift+=c.a*env*bob*(1-wb);rot+=-a.face*c.pr*env*Math.sin(2*ph)*(1-wb);sy*=1+.012*env*Math.cos(2*ph)*(1-wb);sx*=1-.006*env*Math.cos(2*ph)*(1-wb)}
    else if(c.g==='waddle'){lift+=c.a*env*Math.abs(Math.sin(ph))*(1-wb);rot+=c.wr*env*Math.sin(ph)*(1-wb)}
    else if(c.g==='crawl'){lift+=c.a*env*(.5-.5*Math.cos(2*ph));rot+=c.rr*env*Math.sin(ph)}
    if(wb>0)rot+=.9*wb*Math.sin(t*1.4)}
   a.x=x;a.y=y}
  if(c.g==='swim')rot+=.8*Math.sin(t*1.1);
  if(c.g==='fly'){var alt=70+6*Math.sin(t*.9);lift=alt;rot=2.2*Math.sin(t*.55)+(a.st==='move'?-a.face*1.5*mov:0);shs=.72;sho=.45;sy=1+.01*Math.sin(t*1.7);sx=1}
  if(c.g==='badge'){lift=3*Math.sin(2*Math.PI*t/4.6);rot=.8*Math.sin(2*Math.PI*t/7.3);sx=1;sy=1}
  if(c.g==='sentinel'){sy*=1+.045*a.stand;sx*=1-.012*a.stand}
  if(c.g==='perch'){var ru=a.t-a.ruf;if(ru<.7){var q=Math.sin(Math.PI*ru/.7);sx*=1+.03*q*Math.sin(ru*40);sy*=1+.025*q}}
  var wb2=c.wat?1:(c.amph?a.wb:0);if(wb2>0){sho*=1-wb2}
  return {x:x,y:y,lift:lift,rot:rot,sx:scx*sx,sy:sy,shs:shs,sho:sho,wb:wb2,mov:mov}}
 function els(a){var i=a.m._icon;if(!i)return null;if(a._i!==i){a._i=i;a.fw=i.querySelector('.fw');a.fb=i.querySelector('.fb');a.fc=i.querySelector('.fc');a.fsh=i.querySelector('.fsh');a.frp=i.querySelector('.frp');a.lab=i.querySelector('.plab');a._cp='';a.fps=[].slice.call(i.querySelectorAll('.fp'))}return a.fw?a:null}
 function draw(a,P,ts,fs){if(!els(a))return;if(a.fps)limbs(a);
  a.fw.style.transform='translate3d('+(P.x*ts).toFixed(2)+'px,'+(P.y*ts).toFixed(2)+'px,0)';
  var sink=0,c=a.c;if(P.wb>0&&c.dep)sink=P.wb*c.dep*a.bodyH;
  a.fb.style.transform='translate3d(0,'+((sink-P.lift)*fs).toFixed(2)+'px,0) rotate('+P.rot.toFixed(2)+'deg) scale('+P.sx.toFixed(4)+','+P.sy.toFixed(4)+')';
  var cp=sink>.5?'inset(0 0 '+((a.g[1]-(a.g[9]-sink))/a.g[1]*100).toFixed(2)+'% 0)':'';if(cp!==a._cp){a.fc.style.clipPath=cp;a.fc.style.webkitClipPath=cp;a._cp=cp}
  if(a.fsh){a.fsh.style.transform='scale('+P.shs.toFixed(3)+')';a.fsh.style.opacity=P.sho.toFixed(3)}
  if(a.frp){var o=P.wb>.4&&!c.uw?(.35+.65*P.mov)*P.wb:0;if(a._ro!==o){a.frp.style.opacity=o.toFixed(2);a._ro=o}}
  if(a.lab){a.lab.style.setProperty('--mx',(P.x*ts).toFixed(1)+'px');a.lab.style.setProperty('--my',(P.y*ts).toFixed(1)+'px')}}
 function limbs(a){var fp=FIG3[a.id],lb=a.lb||{},A=lb.A||0,env=a.env||0,cyc=a.cyc||0,t=a.t+a.ph,sg=-(FACE[a.id]||1),wb=a.wb||0;
  for(var k=0;k<a.fps.length;k++){var el=a.fps[k],q=fp[+el.dataset.j],th=0,sy=1;
   if(q.r==='leg'){var pp=cyc+q.ph;pp-=Math.floor(pp);var aa=A*env*(1-.6*wb);if(pp<.6)th=aa*(1-2*pp/.6);else{var w=(pp-.6)/.4;th=-aa+2*aa*eio(w);sy=1-.06*env*Math.sin(Math.PI*w)}}
   else if(q.r==='tail'){th=1.8*Math.sin(t*1.25)+3.5*env*Math.sin(2*Math.PI*cyc*(a.id==='islandfox'?1:.5))}
   else if(q.r==='flip'){th=2*Math.sin(t*1.1)+11*env*Math.sin(2*Math.PI*cyc)}
   else if(q.r==='hind'||q.r==='arm'||(q.r==='tail'&&a.hop)){}
   if(a.hop&&(q.r==='hind'||q.r==='tail'||q.r==='arm')){var h=a.hop,v;if(h[0]===0)v=6*Math.sin(Math.PI*h[1]);else v=h[1]<.45?-14*eio(h[1]/.45):-14+22*eio((h[1]-.45)/.55);if(h[0]===1&&h[1]>.9)v*=1-(h[1]-.9)/.1;
    th=q.r==='hind'?v*(a.id==='wallaby'?.45:1):q.r==='tail'?-.35*v:.3*v}
   var s=(sg*th).toFixed(2)+'|'+sy.toFixed(3);if(el._s!==s){el._s=s;el.style.transform='rotate('+(sg*th).toFixed(2)+'deg)'+(sy<.999?' scaleY('+sy.toFixed(3)+')':'')}}}
 function home(){TIERE.forEach(function(a){if(!els(a))return;a.fw.style.transform='';a.fb.style.transform='';a.fc.style.clipPath='';a._cp='';if(a.fsh){a.fsh.style.transform='';a.fsh.style.opacity=''}if(a.frp)a.frp.style.opacity=0;if(a.fps)a.fps.forEach(function(e){e.style.transform='';e._s=''});if(a.lab){a.lab.style.removeProperty('--mx');a.lab.style.removeProperty('--my')}})}
 function view(){var b=map.getPixelBounds(),s=Math.pow(2,5-map.getZoom()),m=420;VB=[b.min.x*s-m,b.min.y*s-m,b.max.x*s+m,b.max.y*s+m]}
 map.on('moveend zoomend resize',view);map.on('zoomanim',function(e){TZ=e.zoom});map.on('zoomend',function(){TZ=map.getZoom()});view();
 window.__tiere=TIERE;
 if(RM){return}
 function frame(now){raf=0;if(document.hidden){running=false;return}
  var dt=last?Math.min(.1,(now-last)/1000):0;last=now;
  if(ob&&ob.classList.contains('on')){if(!a_home){home();a_home=true}raf=requestAnimationFrame(frame);return}a_home=false;
  var ts=Math.pow(2,TZ-5),zlo=TZ<1.6,el=$('map');
  for(var i=0;i<TIERE.length;i++){var a=TIERE[i];if(!a.m._icon)continue;if(zlo&&!FEAT[a.id])continue;
   var X=a.hx+a.x,Y=a.hy+a.y;if(VB&&(X<VB[0]||X>VB[2]||Y<VB[1]||Y>VB[3]))continue;
   var fs=Math.max(ts,FEAT[a.id]?.12:.085);step(a,dt);var P=pose(a);draw(a,P,ts,fs);
   if(a.m.isTooltipOpen&&a.m.isTooltipOpen()){var tt=a.m.getTooltip();if(tt&&tt._container){if(a.lab&&a.lab.classList.contains('on'))tt._container.style.opacity=0;else{tt._container.style.opacity='';tt.setLatLng(map.unproject([a.p.xy[0]+P.x,a.p.xy[1]+P.y],5))}}}}
  raf=requestAnimationFrame(frame)}
 var a_home=false;
 function go(){if(running||document.hidden)return;running=true;last=0;raf=requestAnimationFrame(frame)}
 document.addEventListener('visibilitychange',function(){if(!document.hidden)go()});go()}
})();
