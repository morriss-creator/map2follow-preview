(function(){
var CELL=7742/800;
var ICON={
 animal:'<svg viewBox="0 0 24 24"><circle cx="5.5" cy="10" r="2.3"/><circle cx="9.5" cy="5.5" r="2.3"/><circle cx="14.5" cy="5.5" r="2.3"/><circle cx="18.5" cy="10" r="2.3"/><path d="M12 11c-3 0-6.5 4.6-6.5 7.2 0 2 1.7 2.6 3.3 2.2 1.3-.3 2.1-.7 3.2-.7s1.9.4 3.2.7c1.6.4 3.3-.2 3.3-2.2C18.5 15.6 15 11 12 11z"/></svg>',
 area:'<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>',
 svc:'<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.2"/><path d="M10 9h4v12h-4z"/></svg>',
 event:'<svg viewBox="0 0 24 24"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg>',
 flag:'<svg viewBox="0 0 24 24"><path d="M6 2h2v20H6zM9 3h11l-3 4 3 4H9z"/></svg>'
};
var SVCICON={'Dining':'<svg viewBox="0 0 24 24"><path d="M7 2v8a2 2 0 0 0 1.5 1.9V22h2V11.9A2 2 0 0 0 12 10V2h-1.3v6h-1V2H8.3v6h-1V2zM16 2c-1.7 0-3 2.4-3 6v4h2v10h2V2z"/></svg>',
'Restrooms':'<svg viewBox="0 0 24 24"><circle cx="8" cy="4.5" r="2"/><circle cx="16" cy="4.5" r="2"/><path d="M5.5 8h5l1 7h-1.5v6h-2v-6H6zM13.5 8h5L20 14h-1.5l-.5 7h-2l-.5-7H14z"/></svg>',
'Water Fountain':'<svg viewBox="0 0 24 24"><path d="M12 2C9 7 6 10 6 14a6 6 0 0 0 12 0c0-4-3-7-6-12z"/></svg>',
'First Aid':'<svg viewBox="0 0 24 24"><path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/></svg>',
'Gift Shop':'<svg viewBox="0 0 24 24"><path d="M5 8h14l1 13H4zM9 8V6a3 3 0 0 1 6 0v2h-2V6a1 1 0 0 0-2 0v2z"/></svg>',
'Information':'<svg viewBox="0 0 24 24"><path d="M10.5 10h3v10h-3zM12 3.2a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8z"/></svg>'};
var OFFICIAL={gorilla:1,condor:1,islandfox:1,meerkat:1,giraffe:1,lion:1,gibbon:1,amur:1,snow:1,alligator:1,cockatoo:1,kookaburra:1,kangaroo:1,wallaby:1,flamingo:1,redpanda:1,penguin:1,otter:1};
var SEASON={
 spring:{t:'Spring',h:'Spring/summer hours: open daily 9:30 AM\u20137 PM, last entry 6 PM. Giraffe deck closes at 6 PM.',n:'sbzoo.org lists one schedule for spring/summer. No seasonal events are listed, so spring is visual only.'},
 summer:{t:'Summer',h:'Spring/summer hours: open daily 9:30 AM\u20137 PM, last entry 6 PM. Giraffe deck closes at 6 PM.',n:'sbzoo.org lists one schedule for spring/summer. The lot fills early on summer days and weekends.'},
 fall:{t:'Fall',h:'Fall/winter hours: open daily 9:30 AM\u20135 PM, last entry 4 PM. Giraffe deck typically 10:30 AM\u20132 PM.',n:'No seasonal events are listed on sbzoo.org for fall, so the fall look is visual only.'},
 winter:{t:'Winter',h:'Fall/winter hours: open daily 9:30 AM\u20135 PM, last entry 4 PM. Closes early at 3:30 PM on Christmas Eve and Christmas.',n:'Winter highlight: IllumaNature, Nov 11 \u2013 Jan 10, 2027. Switch on the IllumaNature layer.'}
};
var zsvg,map,D,layers={},markers={},sel=null,night,evLayer,grid,season=null,origOv,byId={};
var START={mode:'place',id:'entrance',xy:null},DEST=null,routeLayer=null,picking=false,youMarker=null;
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
Promise.all([fetch('data.json').then(function(r){return r.json()}),fetch('map.svg').then(function(r){return r.text()}),loadGrid()]).then(function(r){init(r[0],r[1])});
function loadGrid(){return new Promise(function(res){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=im.width;c.height=im.height;var x=c.getContext('2d');x.drawImage(im,0,0);var d=x.getImageData(0,0,im.width,im.height).data,n=im.width*im.height,g=new Uint8Array(n);for(var i=0;i<n;i++)g[i]=d[i*4];grid={w:im.width,h:im.height,a:g};res()};im.src='grid.png'})}
function init(d,svgText){D=d;D.places.forEach(function(p){byId[p.id]=p});
 map=L.map('map',{crs:L.CRS.Simple,minZoom:1,maxZoom:6,zoomSnap:.25,zoomControl:true,attributionControl:false,maxBoundsViscosity:.9,tap:true,zoomAnimation:true});
 var b=L.latLngBounds(map.unproject([0,d.H],5),map.unproject([d.W,0],5));
 var svg=new DOMParser().parseFromString(svgText,'image/svg+xml').documentElement;
 zsvg=document.importNode(svg,true);L.svgOverlay(zsvg,b,{interactive:false}).addTo(map);zsvg.setAttribute('data-season','');
 origOv=L.imageOverlay('img/sbzoo-map-2400.webp',b,{interactive:false,opacity:1});
 map.setMaxBounds(b.pad(.15));
 map.fitBounds(b,{padding:[4,4]});map.setMinZoom(Math.min(map.getZoom()-.5,3));
 if(innerWidth<820){var sz=map.getSize();map.setView(map.unproject([d.W*.5,d.H*.48],5),5+Math.log2(sz.y*.95/d.H),{animate:false})}
 ['animal','area','svc'].forEach(function(c){layers[c]=L.layerGroup().addTo(map)});
 d.places.forEach(function(p){
  var ic=L.divIcon({className:'',html:'<div class="pin '+p.cat+'">'+((p.cat==='svc'&&SVCICON[p.svc[0]])||ICON[p.cat])+'</div>',iconSize:[30,30],iconAnchor:[15,15]});
  var m=L.marker(map.unproject(p.xy,5),{icon:ic,title:p.t,riseOnHover:true,keyboard:true}).on('click',function(){show(p,m)});
  if(p.cat==='area')m.bindTooltip(p.t,{permanent:true,direction:'bottom',offset:[0,12],className:'lbl albl'});else if(p.cat!=='svc')m.bindTooltip(p.t,{direction:'top',offset:[0,-14],className:'lbl'});
  m.addTo(layers[p.cat]);markers[p.id]=m;
 });
 night=L.rectangle(b.pad(.2),{stroke:false,fillColor:'#06132b',fillOpacity:.55,interactive:false});
 evLayer=L.layerGroup();
 d.events.forEach(function(e){
  var m=L.marker(map.unproject(e.xy,5),{icon:L.divIcon({className:'',html:'<div class="pin event">'+ICON.event+'</div>',iconSize:[30,30],iconAnchor:[15,15]}),zIndexOffset:1000,title:e.t})
   .bindTooltip(e.t,{direction:'top',offset:[0,-14],className:'lbl'}).on('click',function(){show(Object.assign({cat:'event',sub:'IllumaNature \u00b7 Nov 11 \u2013 Jan 10, 2027'},e),m)});
  m.addTo(evLayer);
 });
 document.querySelectorAll('.chip[data-layer]').forEach(function(c){c.onclick=function(){toggle(c.dataset.layer,!c.classList.contains('on'))}});
 document.querySelectorAll('.chip.sea').forEach(function(c){c.onclick=function(){setSeason(season===c.dataset.season?null:c.dataset.season)}});
 $('origbtn').onclick=function(){var on=!$('origbtn').classList.contains('on');$('origbtn').classList.toggle('on',on);$('origbtn').setAttribute('aria-pressed',on);on?origOv.addTo(map):map.removeLayer(origOv)};
 var zl=function(){$('map').classList.toggle('zl',map.getZoom()>=2.9)};map.on('zoomend',zl);zl();
 map.on('click',function(e){if(picking){setYouHere(e.latlng);return}hide()});
 $('close').onclick=hide;
 $('evinfo').onclick=function(){show({cat:'event',t:'IllumaNature',sub:'November 11 \u2013 January 10, 2027 \u00b7 5\u20139 PM',d:['A nighttime light experience through California\u2019s iconic landscapes, with light displays, immersive displays and interactive installations.','Separate after-hours event: the Zoo closes at 4:00 PM on event days and re-opens the gate at 5:00 PM.','IllumaNature does not feature the Zoo\u2019s animals, and parts of the Zoo are not accessible during the event.','Adult Night (21+): December 10, 5\u20139 PM.','Closed on Christmas Eve and Christmas Day.']})};
 $('listbtn').onclick=function(){openList(true)};$('listclose').onclick=function(){openList(false)};
 $('q').oninput=renderList;renderList();
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){hide();openList(false);if(picking)stopPick()}});
 setupRoute();
 var hs=location.hash;if(/illumanature/.test(hs))toggle('event',true);var mm=hs.match(/season=(spring|summer|fall|winter)/);if(mm)setSeason(mm[1]);
}
function toggle(l,on){
 var c=document.querySelector('.chip[data-layer="'+l+'"]');c.classList.toggle('on',on);c.setAttribute('aria-pressed',on);
 if(l==='event'){if(on){night.addTo(map);evLayer.addTo(map);$('evbar').hidden=false}else{map.removeLayer(night);map.removeLayer(evLayer);$('evbar').hidden=true}hide();return}
 on?layers[l].addTo(map):map.removeLayer(layers[l]);
}
function setSeason(s){
 season=s;zsvg.setAttribute('data-season',s||'');document.body.setAttribute('data-season',s||'');
 document.querySelectorAll('.chip.sea').forEach(function(c){var on=c.dataset.season===s;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});
 var bar=$('seabar');if(!s){bar.hidden=true;return}
 var x=SEASON[s];bar.innerHTML='<b>'+x.t+'</b> \u00b7 '+esc(x.h)+'<small>'+esc(x.n)+' Source: sbzoo.org/visit</small>';bar.hidden=false;
}
function show(p,m){
 var src=p.cat==='event'?'Source: sbzoo.org/illumanature':(p.cat==='animal'?(OFFICIAL[p.id]?'Shown on the Zoo map \u00b7 listed on sbzoo.org':'Shown on the Zoo map'):(p.cat==='svc'?'Symbols from the Zoo map legend':'Zoo map \u00b7 sbzoo.org'));
 var sub=p.sub||({animal:'Animal',area:'Area & ride',svc:'Guest services'})[p.cat]||'';
 var routable=p.cat!=='event'&&p.id;
 var h='<h2>'+esc(p.t)+'</h2><p class="sub">'+esc(sub)+'</p>'+(p.d||[]).map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+
  (p.svc&&p.svc.length?'<div class="tags">'+p.svc.map(function(s){return '<span>'+esc(s)+'</span>'}).join('')+'</div>':'')+
  (routable?'<div class="acts"><button class="btn go" id="goHere">Show the way</button><button class="btn sec" id="startHere">Start here</button></div>':'')+
  '<div class="src">'+src+'</div>';
 $('sheetbody').innerHTML=h;document.body.classList.add('sheeton');var s=$('sheet');s.className='sheet '+p.cat;s.hidden=false;
 if(routable){$('goHere').onclick=function(){hide();routeTo(p.id)};$('startHere').onclick=function(){setStart(p.id);hide();$('routebar').hidden=false;if(DEST)drawRoute()}}
 if(sel)sel.classList.remove('sel');sel=m&&m.getElement&&m.getElement()?(m.getElement().firstChild||m.getElement()):null;if(sel&&sel.classList)sel.classList.add('sel');
 if(m){var z=Math.max(map.getZoom(),3.5);var pt=map.project(m.getLatLng?m.getLatLng():m.getBounds().getCenter(),z);if(window.innerWidth<820)pt=pt.add([0,map.getSize().y*.22]);else pt=pt.add([180,0]);map.flyTo(map.unproject(pt,z),z,{duration:.5})}
}
function hide(){$('sheet').hidden=true;document.body.classList.remove('sheeton');if(sel)sel.classList.remove('sel');sel=null}
function openList(o){$('list').hidden=!o;$('listbtn').setAttribute('aria-expanded',o);if(o){hide();}}
function renderList(){
 var q=$('q').value.toLowerCase().trim(),out='';
 [['area','Areas & rides'],['animal','Animals'],['svc','Services']].forEach(function(g){
  var it=D.places.filter(function(p){return p.cat===g[0]&&(!q||(p.t+' '+(p.sub||'')+' '+(p.svc||[]).join(' ')+(/Dining|Restaurant/.test(p.t+(p.svc||[]).join())?' food eat restaurant cafe':'')+(/Restrooms/.test((p.svc||[]).join())?' toilet wc bathroom':'')).toLowerCase().indexOf(q)>-1)}).sort(function(a,b){return a.t.localeCompare(b.t)});
  if(it.length)out+='<h3>'+g[1]+'</h3>'+it.map(function(p){return '<button data-id="'+p.id+'"><i class="dot '+p.cat+'"></i>'+esc(p.t)+'</button>'}).join('');
 });
 $('listbody').innerHTML=out||'<p style="color:#9cc3bd">Nothing found.</p>';
 $('listbody').querySelectorAll('button').forEach(function(b){b.onclick=function(){var p=byId[b.dataset.id];toggle(p.cat,true);openList(false);show(p,markers[p.id])}});
}
/* ---------- wayfinding ---------- */
function label(p){return p.t+(p.cat==='svc'||(p.sub&&p.cat==='animal')?(p.sub?' \u00b7 '+p.sub:''):'')+(p.cat==='svc'&&p.id.indexOf('s_')===0?' (services)':'')}
function setupRoute(){
 var places=D.places.filter(function(p){return p.cat!=='event'}).slice().sort(function(a,b){return (a.cat===b.cat?0:(a.cat==='area'?-1:b.cat==='area'?1:a.cat==='animal'?-1:1))||a.t.localeCompare(b.t)});
 var opts=places.map(function(p){return '<option value="'+p.id+'">'+esc(label(p))+'</option>'}).join('');
 $('startsel').innerHTML='<option value="__pin" hidden>Pinned location</option>'+opts;$('startsel').value='entrance';
 $('destsel').innerHTML='<option value="">Choose a place\u2026</option>'+opts;
 $('startsel').onchange=function(){setStart($('startsel').value);if(DEST)drawRoute()};
 $('destsel').onchange=function(){if($('destsel').value)routeTo($('destsel').value);else clearRoute()};
 $('hereBtn').onclick=function(){picking?stopPick():startPick()};
 $('clearRoute').onclick=clearRoute;$('rclear2').onclick=clearRoute;$('redit').onclick=function(){$('routebar').classList.remove('compact')};$('avoid').onchange=function(){if(DEST)drawRoute()};
 $('routebtn').onclick=function(){var on=$('routebar').hidden;$('routebar').hidden=!on;$('routebtn').classList.toggle('on',on);$('routebtn').setAttribute('aria-pressed',on);if(!on){clearRoute()}};
}
function startPick(){picking=true;document.body.classList.add('picking');$('hereBtn').classList.add('on');$('hereBtn').textContent='Tap the map\u2026';hide();
 var n=document.createElement('div');n.className='picknote';n.id='picknote';n.textContent='Tap the map where you are';document.querySelector('.mapwrap').appendChild(n)}
function stopPick(){picking=false;document.body.classList.remove('picking');$('hereBtn').classList.remove('on');$('hereBtn').textContent='I\u2019m here';var n=$('picknote');if(n)n.remove()}
function setYouHere(ll){var pt=map.project(ll,5);START={mode:'pin',id:null,xy:[pt.x,pt.y]};stopPick();$('startsel').value='__pin';
 if(youMarker)map.removeLayer(youMarker);youMarker=L.marker(ll,{icon:L.divIcon({className:'',html:'<div class="pin you"></div>',iconSize:[26,26],iconAnchor:[13,13]}),zIndexOffset:900,interactive:false}).addTo(map);
 if(DEST)drawRoute();else $('rmsg').textContent='Start set. Now pick a place and tap \u201cShow the way\u201d.'}
function setStart(id){START={mode:'place',id:id,xy:null};if(youMarker){map.removeLayer(youMarker);youMarker=null}$('startsel').value=id;$('rmsg').textContent=''}
function routeTo(id){DEST=id;$('routebar').hidden=false;$('routebar').classList.remove('compact');$('routebtn').classList.add('on');$('destsel').value=id;drawRoute()}
function clearRoute(){DEST=null;if(routeLayer){map.removeLayer(routeLayer);routeLayer=null}$('destsel').value='';$('rmsg').textContent='';if(picking)stopPick();$('routebar').hidden=true;$('routebtn').classList.remove('on');$('routebtn').setAttribute('aria-pressed',false)}
function startXY(){return START.mode==='pin'?START.xy:byId[START.id].xy}
function cellOf(xy){return [Math.max(0,Math.min(grid.w-1,Math.round(xy[0]/CELL))),Math.max(0,Math.min(grid.h-1,Math.round(xy[1]/CELL)))]}
function snap(c){var w=grid.w,h=grid.h,a=grid.a,best=null,bd=1e9;
 if(a[c[1]*w+c[0]]>=10)return c;
 for(var r=1;r<=70;r++){for(var dy=-r;dy<=r;dy++)for(var dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;var x=c[0]+dx,y=c[1]+dy;if(x<0||y<0||x>=w||y>=h)continue;if(a[y*w+x]>=10){var dd=dx*dx+dy*dy;if(dd<bd){bd=dd;best=[x,y]}}}if(best&&r>Math.sqrt(bd)+1)break}
 return best}
function cost(code,avoid){if(code===0)return 150;var steep=code>=100,b=steep?code-100:code,c;
 if(b===1)c=18;else if(b===2)c=40;else{var dd=b-10;c=1+2.5*Math.max(0,1-Math.min(dd,10)/10)}
 if(steep&&avoid)c+=400;return c}
function astar(s,t,avoid){var w=grid.w,h=grid.h,a=grid.a,n=w*h,g=new Float32Array(n).fill(1e18),from=new Int32Array(n).fill(-1),closed=new Uint8Array(n);
 var heap=[],push=function(k,f){heap.push([f,k]);var i=heap.length-1;while(i>0){var p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;var x=heap[p];heap[p]=heap[i];heap[i]=x;i=p}},
 pop=function(){var top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;var i=0;for(;;){var l=2*i+1,r=l+1,m=i;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===i)break;var x=heap[m];heap[m]=heap[i];heap[i]=x;i=m}}return top};
 var si=s[1]*w+s[0],ti=t[1]*w+t[0];g[si]=0;push(si,0);var tx=t[0],ty=t[1];
 var H=function(x,y){var dx=Math.abs(x-tx),dy=Math.abs(y-ty);return (Math.max(dx,dy)+.414*Math.min(dx,dy))};
 while(heap.length){var cur=pop()[1];if(closed[cur])continue;closed[cur]=1;if(cur===ti)break;var cx=cur%w,cy=(cur/w)|0;
  for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;var x=cx+dx,y=cy+dy;if(x<0||y<0||x>=w||y>=h)continue;var k=y*w+x;if(closed[k])continue;var c=cost(a[k],avoid);if(c>=1e9)continue;
   var ng=g[cur]+c*(dx&&dy?1.414:1);if(ng<g[k]){g[k]=ng;from[k]=cur;push(k,ng+H(x,y))}}}
 if(from[ti]<0&&si!==ti)return null;var p=[],k=ti;while(k!==-1){p.push([k%w,(k/w)|0]);k=from[k]}p.reverse();return p}
function smooth(pts,it){for(var q=0;q<it;q++){var o=[pts[0]];for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1];o.push([.75*a[0]+.25*b[0],.75*a[1]+.25*b[1]],[.25*a[0]+.75*b[0],.25*a[1]+.75*b[1]])}o.push(pts[pts.length-1]);pts=o}return pts}
function avg(pts,k){var o=[];for(var i=0;i<pts.length;i++){var sx=0,sy=0,c=0;for(var j=Math.max(0,i-k);j<=Math.min(pts.length-1,i+k);j++){sx+=pts[j][0];sy+=pts[j][1];c++}o.push([sx/c,sy/c])}o[0]=pts[0];o[o.length-1]=pts[pts.length-1];return o}
function drawRoute(){
 if(routeLayer){map.removeLayer(routeLayer);routeLayer=null}
 var msg=$('rmsg');msg.textContent='';
 if(!DEST||!byId[DEST])return;
 var sxy=startXY(),dxy=byId[DEST].xy;
 if(START.mode==='place'&&START.id===DEST){msg.textContent='You are already here.';return}
 var sc=snap(cellOf(sxy)),tc=snap(cellOf(dxy)),avoid=$('avoid').checked;
 if(!sc||!tc){msg.textContent='No walkway found near this spot.';return}
 var p=astar(sc,tc,avoid);if(!p){msg.textContent='No route found.';return}
 var steepUsed=p.some(function(c){return grid.a[c[1]*grid.w+c[0]]>=100});
 var pts=p.map(function(c){return [(c[0]+.5)*CELL,(c[1]+.5)*CELL]});
 pts=smooth(avg(pts,3),2);
 var ll=function(q){return map.unproject(q,5)};
 var g=L.layerGroup();
 var line=pts.map(ll);
 L.polyline(line,{color:'#fff',weight:11,opacity:.95,lineCap:'round',lineJoin:'round',interactive:false}).addTo(g);
 L.polyline(line,{color:'#ff5a3c',weight:6.5,opacity:1,lineCap:'round',lineJoin:'round',interactive:false}).addTo(g);
 L.polyline(line,{color:'#fff',weight:2,opacity:.9,dashArray:'1 12',lineCap:'round',className:'route-main',interactive:false}).addTo(g);
 var sFirst=pts[0],sLast=pts[pts.length-1];
 var leg=function(a,b){if(Math.hypot(a[0]-b[0],a[1]-b[1])>8)L.polyline([ll(a),ll(b)],{color:'#ff5a3c',weight:3,dashArray:'2 7',opacity:.95,interactive:false}).addTo(g)};
 leg(sxy,sFirst);leg(sLast,dxy);
 L.marker(ll(sxy),{icon:L.divIcon({className:'',html:'<div class="pin start"></div>',iconSize:[26,26],iconAnchor:[13,13]}),interactive:false,zIndexOffset:800}).addTo(g);
 L.marker(ll(dxy),{icon:L.divIcon({className:'',html:'<div class="pin dest">'+ICON.flag+'</div>',iconSize:[34,34],iconAnchor:[17,17]}),interactive:false,zIndexOffset:850}).addTo(g);
 g.addTo(map);routeLayer=g;
 if(innerWidth<820){$('rsumt').textContent=(START.mode==='pin'?'Pinned location':byId[START.id].t)+' \u2192 '+byId[DEST].t+(steepUsed?' \u00b7 steep parts':'');$('routebar').classList.add('compact')}else $('routebar').classList.remove('compact');
 var bb=L.latLngBounds(line.concat([ll(sxy),ll(dxy)]));
 var padB=innerWidth<820?[30,Math.round(innerHeight*.2)+130]:[60,60];
 map.flyToBounds(bb,{paddingTopLeft:[24,(innerWidth<820?$('routebar').offsetHeight+24:60)],paddingBottomRight:[24,40],duration:.7,maxZoom:4.5});
 msg.style.color=steepUsed?'#ffc27a':'#ffb3a3';
 msg.textContent=steepUsed?'This route includes stairs or steep slopes (red dashes on the map). Tick \u201cAvoid stairs\u201d for a gentler route.':'';
}
})();
