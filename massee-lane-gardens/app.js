(function(){'use strict';
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var ICON={f:'<circle cx="12" cy="12" r="3"/><path d="M12 4c2 2 2 3.5 0 5-2-1.5-2-3 0-5zM20 12c-2 2-3.5 2-5 0 1.5-2 3-2 5 0zM4 12c2-2 3.5-2 5 0-1.5 2-3 2-5 0zM12 20c-2-2-2-3.5 0-5 2 1.5 2 3 0 5z"/>',
 i:'<path d="M12 8v.5M12 11v6"/><circle cx="12" cy="12" r="9"/>',m:'<path d="M4 20h16M6 20V10M18 20V10M12 20V10M3 10l9-6 9 6z"/>',
 o:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/>',g:'<path d="M3 20h18M5 20V11l7-6 7 6v9M9 20v-6h6v6"/>',
 j:'<path d="M3 8h18M5 8l1-3h12l1 3M7 8v12M17 8v12M4 13h16"/>',r:'<circle cx="12" cy="10" r="4"/><path d="M12 14v7M12 18c-2 0-3-1-4-3M12 17c2 0 3-1 4-3"/>',
 c:'<circle cx="12" cy="7" r="3"/><path d="M12 10v6M8 21l4-5 4 5M7 13h10"/>',e:'<path d="M12 21V11M12 11c-4 0-6-3-6-7 4 0 6 3 6 7zM12 14c3 0 5-2 5-5-3 0-5 2-5 5z"/>',
 P:'<path d="M8 20V4h5a4 4 0 0 1 0 8H8"/>',wc:'<path d="M3 6l2 12 2-8 2 8 2-12M21 8a3 3 0 1 0 0 8"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'};
function svg(k){return '<svg viewBox="0 0 24 24">'+(ICON[k]||ICON.f)+'</svg>'}
var CATS=[['all','All'],['garden','Gardens'],['bld','Buildings'],['svc','Visitor services'],['demo','Demo']];
var SEA={winter:'<b>Winter · camellia season.</b> Camellias bloom from September into spring, peaking in February and March. Tea olive and winter daphne (Jan–Mar) add fragrance. Snow is rare in Fort Valley; the map shows a snowy winter day as an illustration.',
 spring:'<b>Spring.</b> Camellias continue through March into April, followed by native and exotic azaleas and Lady Banks roses. Hydrangeas and Satsuki azaleas in May.',
 summer:'<b>Summer.</b> Hydrangeas from May into June and beyond, roses in the Scheibert Rose Garden, daylilies and native plants.',
 fall:'<b>Fall.</b> The first camellias open in September. Tea olive scents the garden through fall and winter; chrysanthemums add color.'};
var EV='<b>Festival of Camellias</b> · every February, the peak of the bloom. The Gardens are open seven days a week. Also: ACS/ICS camellia exhibit at Massee Lane, Sat Jan 30, 2027, 1:00–4:30 PM.';
var HOURS='<div class="hrs"><b>Hours</b>Tue–Sat 10:00 AM–4:30 PM · Sun 1:00–4:30 PM · Mon closed (open daily in February).<br><b style="margin-top:6px">Admission</b>General $10 · Seniors 55+ $8 · Children 12 and under and ACS members free.</div>';
var D,P,K,map,markers={},byId={},cat='all',season,tl,sel=null,routeLayer=null,START=null,picking=false,youM=null,G=null;
function XY(xy){return map.unproject([xy[0]*K,xy[1]*K],4)}
function init(d,p){D=d;P=p;K=p.K;
 var W=p.W,H=p.H;
 map=L.map('map',{crs:L.CRS.Simple,zoomSnap:.25,zoomDelta:.5,minZoom:0,maxZoom:5.5,attributionControl:false,zoomControl:!matchMedia('(pointer:coarse)').matches,bounceAtZoomLimits:false,wheelPxPerZoomLevel:90});
 window.__map=map;
 var B=L.latLngBounds(map.unproject([0,0],4),map.unproject([W,H],4));map.setMaxBounds(B.pad(.15));
 var m=new Date().getMonth();season=(m===11||m<2)?'winter':m<5?'spring':m<8?'summer':'fall';
 setSeason(season,B);
 var g=P.grounds.map(function(q){return q}),xs=g.map(function(q){return q[0]}),ys=g.map(function(q){return q[1]});
 G=L.latLngBounds(map.unproject([Math.min.apply(0,xs),Math.min.apply(0,ys)-300],4),map.unproject([Math.max.apply(0,xs),Math.max.apply(0,ys)],4));
 var mh=map.getSize().y,mw=map.getSize().x,z0=4+Math.log2(Math.min(mh/((2130-440)*K),mw/(900*K))*1.02);z0=Math.round(z0*4)/4;map.setView(map.unproject([1760*K,1260*K],4),z0,{animate:false});map.setMinZoom(Math.max(0,4+Math.log2(Math.min(mh/P.H,mw/P.W))-.25));
 D.places.forEach(function(pl){byId[pl.id]=pl;
  var ic=L.divIcon({className:'',html:'<div class="pin '+pl.cat+(pl.lv>1?' small':'')+'" data-id="'+pl.id+'"><div class="bub">'+svg(pl.ic)+'</div><div class="t">'+esc(pl.t)+'</div></div>',iconSize:[0,0]});
  var mk=L.marker(XY(pl.xy),{icon:ic,riseOnHover:true,zIndexOffset:pl.lv===1?500:0}).addTo(map);mk.on('click',function(){if(picking){setHere(mk.getLatLng());return}show(pl)});markers[pl.id]=mk});
 D.labels.forEach(function(l){L.marker(XY(l.xy),{icon:L.divIcon({className:'',html:'<div class="mlabel" style="'+(l.rot?'transform:translate(-50%,-50%) rotate('+l.rot+'deg)':'')+'">'+esc(l.t)+'</div>',iconSize:[0,0]}),interactive:false}).addTo(map)});
 renderCats();buildGraph();setupRoute();
 map.on('zoomend moveend',layoutLabels);layoutLabels();
 map.on('click',function(e){if(picking)setHere(e.latlng);else hide()});
 document.querySelectorAll('.chip.sea').forEach(function(b){b.onclick=function(){setSeason(b.dataset.season)}});
 $('evbtn').onclick=function(){var on=$('evbtn').getAttribute('aria-pressed')!=='true';$('evbtn').setAttribute('aria-pressed',on);$('evbar').hidden=!on;$('evbar').innerHTML=EV;if(on&&season!=='winter')setSeason('winter')};
 $('close').onclick=hide;$('listbtn').onclick=function(){openList(true)};$('listclose').onclick=function(){openList(false)};
 $('sq').oninput=renderSearch;$('sq').onfocus=renderSearch;document.addEventListener('click',function(e){if(!e.target.closest('.srch'))$('sres').hidden=true});
 readHash();fx();
}
function setSeason(s,B){season=s;document.body.dataset.season=s;
 var n=L.tileLayer('tiles/'+s+'/{z}/{x}/{y}.webp',{tileSize:256,minNativeZoom:0,maxNativeZoom:4,minZoom:0,maxZoom:6,noWrap:true,bounds:B||map.options.maxBounds&&L.latLngBounds(map.unproject([0,0],4),map.unproject([P.W,P.H],4)),keepBuffer:3,updateWhenZooming:false});
 n.addTo(map);var old=tl;tl=n;if(old){n.once('load',function(){map.removeLayer(old)});setTimeout(function(){if(map.hasLayer(old))map.removeLayer(old)},2500)}
 document.querySelectorAll('.chip.sea').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.season===s)});$('seabar').innerHTML=SEA[s]}
function layoutLabels(){var z=map.getZoom(),rects=[];var arr=D.places.slice().sort(function(a,b){return (a.lv-b.lv)||(a.demo?1:0)-(b.demo?1:0)});
 arr.forEach(function(pl){var el=markers[pl.id].getElement();if(!el)return;var pin=el.firstChild;var vis=(cat==='all'||cat===pl.cat);pin.classList.toggle('dim',!vis);
  var showT=vis&&(pl.lv===1?z>=1.5:z>=3);if(showT){var pt=map.latLngToContainerPoint(markers[pl.id].getLatLng()),w=Math.min(180,pl.t.length*6.6+16),r=[pt.x-w/2,pt.y,pt.x+w/2,pt.y+22];
   for(var i=0;i<rects.length;i++){var q=rects[i];if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]){showT=false;break}}if(showT)rects.push(r)}
  pin.classList.toggle('hide-t',!showT)})}
function renderCats(){$('cats').innerHTML=CATS.map(function(c){var n=c[0]==='all'?D.places.length:D.places.filter(function(p){return p.cat===c[0]}).length;return '<button class="chip" data-c="'+c[0]+'" aria-pressed="'+(cat===c[0])+'">'+(c[0]!=='all'?'<i class="dot '+c[0]+'"></i>':'')+c[1]+' <small>'+n+'</small></button>'}).join('');
 $('cats').querySelectorAll('.chip').forEach(function(b){b.onclick=function(){cat=b.dataset.c;renderCats();layoutLabels()}})}
function show(pl){if(sel)sel.classList.remove('sel');var el=markers[pl.id].getElement();sel=el&&el.firstChild;if(sel)sel.classList.add('sel');
 var h=(pl.img?'<img src="img/poi/'+pl.img+'.webp" alt="'+esc(pl.t)+'" loading="lazy"><p class="cr">'+esc(pl.cr)+'</p>':'')+'<h2>'+esc(pl.t)+(pl.demo?'<span class="demo-tag">DEMO</span>':'')+'</h2><p class="sub">'+esc(pl.sub||'')+'</p>'+pl.d.map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+(pl.hours?HOURS:'')+
 '<div class="acts"><button class="btn" id="goBtn">Route here</button><button class="btn alt" id="shareBtn">Share</button></div><p class="src">'+(pl.demo?'Demo content for this preview.':'Info: americancamellias.com.')+(pl.approx?' Position on the map is approximate.':'')+'</p>';
 $('sheetbody').innerHTML=h;var sh=$('sheet');sh.hidden=false;requestAnimationFrame(function(){sh.classList.add('in')});
 $('goBtn').onclick=function(){routeTo(pl.id)};$('shareBtn').onclick=function(){var u=location.href.split('#')[0]+'#poi='+pl.id;if(navigator.share)navigator.share({title:pl.t,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast('Link copied')});};
 history.replaceState(null,'','#poi='+pl.id);
 var ll=markers[pl.id].getLatLng();if(!map.getBounds().pad(-.15).contains(ll))map.panTo(ll)}
function hide(){var sh=$('sheet');sh.classList.remove('in');setTimeout(function(){if(!sh.classList.contains('in'))sh.hidden=true},230);if(sel)sel.classList.remove('sel');sel=null;if(/poi=/.test(location.hash))history.replaceState(null,'',location.pathname)}
function toast(m){var t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(t._t);t._t=setTimeout(function(){t.hidden=true},2200)}
function rowHtml(p){return '<button class="row" data-id="'+p.id+'">'+(p.img?'<img src="img/poi/'+p.img+'.webp" alt="" loading="lazy">':'<span class="ph pin '+p.cat+'" style="position:static;transform:none"><span class="bub" style="width:30px;height:30px">'+svg(p.ic)+'</span></span>')+'<span><b>'+esc(p.t)+'</b><small>'+esc(p.sub||'')+'</small></span></button>'}
function bindRows(root){root.querySelectorAll('[data-id]').forEach(function(b){b.onclick=function(){openList(false);$('sres').hidden=true;var p=byId[b.dataset.id];map.setView(markers[p.id].getLatLng(),Math.max(map.getZoom(),3));show(p)}})}
function openList(o){$('list').hidden=!o;$('listbtn').setAttribute('aria-expanded',o);if(!o)return;hide();
 $('listbody').innerHTML=CATS.slice(1).map(function(c){var ps=D.places.filter(function(p){return p.cat===c[0]});return ps.length?'<div class="lh">'+c[1]+'</div>'+ps.map(rowHtml).join(''):''}).join('');bindRows($('listbody'))}
function renderSearch(){var q=$('sq').value.toLowerCase().trim(),box=$('sres');if(!q){box.hidden=true;return}
 var r=D.places.filter(function(p){return (p.t+' '+(p.sub||'')+' '+p.d.join(' ')+(p.id==='restrooms'?' toilet wc bathroom':'')+(p.id==='parking'?' car park':'')).toLowerCase().indexOf(q)>-1});
 box.innerHTML=r.length?r.map(rowHtml).join(''):'<p style="padding:10px;margin:0;font-size:14px">No match. Try “camellia”, “museum” or “parking”.</p>';box.hidden=false;bindRows(box)}
function readHash(){var m=/poi=([\w-]+)/.exec(location.hash);if(m&&byId[m[1]]){map.setView(markers[m[1]].getLatLng(),3);show(byId[m[1]])}}
// ---------- routing along drawn paths
var N=[],E=[],SEG=[];
function key(x,y){return Math.round(x)+','+Math.round(y)}
function buildGraph(){var idx={};function node(x,y){var k=key(x,y);if(idx[k]==null){idx[k]=N.length;N.push([x,y]);E.push([])}return idx[k]}
 function link(a,b){if(a===b)return;var d=Math.hypot(N[a][0]-N[b][0],N[a][1]-N[b][1]);E[a].push([b,d]);E[b].push([a,d])}
 var lines=P.paths.concat(P.links||[]).map(function(pl){return pl.map(function(q){return node(q[0],q[1])})});
 lines.forEach(function(l,li){for(var i=0;i<l.length-1;i++){link(l[i],l[i+1]);SEG.push([l[i],l[i+1],li,i])}});
 // connect loose ends to the nearest point on other lines (junctions)
 lines.forEach(function(l,li){[[l[0],0],[l[l.length-1],l.length-2]].forEach(function(nn){var n=nn[0],best=null;SEG.forEach(function(s,si){if(s[0]===n||s[1]===n)return;if(s[2]===li&&Math.abs(s[3]-nn[1])<12)return;var pr=proj(N[n],N[s[0]],N[s[1]]);if(pr.d<75&&(!best||pr.d<best.d))best={d:pr.d,s:s,p:pr}});
  if(best&&best.d>0.5){var m=N.length;N.push([best.p.x,best.p.y]);E.push([]);link(best.s[0],m);link(m,best.s[1]);link(n,m)}})})}
function proj(p,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L)),x=a[0]+dx*t,y=a[1]+dy*t;return {x:x,y:y,t:t,d:Math.hypot(p[0]-x,p[1]-y)}}
function nearest(p){var best=null;for(var a=0;a<N.length;a++)for(var j=0;j<E[a].length;j++){var b=E[a][j][0];if(b<a)continue;var pr=proj(p,N[a],N[b]);if(!best||pr.d<best.d)best={d:pr.d,a:a,b:b,p:pr}}return best}
function dijkstra(s,t){var n=N.length+2,dist=new Float64Array(n).fill(1e18),prev=new Int32Array(n).fill(-1),done=new Uint8Array(n);
 var S=N.length,T=N.length+1,pts=N.concat([[s.p.x,s.p.y],[t.p.x,t.p.y]]);
 function adj(u){var r=(u<N.length?E[u].slice():[]);[[s,S],[t,T]].forEach(function(o){var q=o[0],id=o[1];if(u===q.a||u===q.b)r.push([id,Math.hypot(pts[u][0]-q.p.x,pts[u][1]-q.p.y)]);if(u===id){r.push([q.a,Math.hypot(N[q.a][0]-q.p.x,N[q.a][1]-q.p.y)]);r.push([q.b,Math.hypot(N[q.b][0]-q.p.x,N[q.b][1]-q.p.y)])}});
  if(u===S&&((s.a===t.a&&s.b===t.b)||(s.a===t.b&&s.b===t.a)))r.push([T,Math.hypot(s.p.x-t.p.x,s.p.y-t.p.y)]);return r}
 dist[S]=0;for(;;){var u=-1,bd=1e18;for(var i=0;i<n;i++)if(!done[i]&&dist[i]<bd){bd=dist[i];u=i}if(u<0||u===T)break;done[u]=1;adj(u).forEach(function(e){var v=e[0],nd=dist[u]+e[1];if(nd<dist[v]){dist[v]=nd;prev[v]=u}})}
 if(dist[T]>=1e18)return null;var path=[],k=T;while(k!==-1){path.push(pts[k]);k=prev[k]}return {pts:path.reverse(),len:dist[T]}}
function startXY(){if(START&&START.xy)return START.xy;var id=$('startsel').value||'parking';return byId[id].xy.map(function(v){return v*K})}
function setupRoute(){var opts=D.places.filter(function(p){return true}).map(function(p){return '<option value="'+p.id+'">'+esc(p.t)+'</option>'}).join('');
 $('startsel').innerHTML=opts;$('startsel').value='parking';$('destsel').innerHTML='<option value="">Choose a destination…</option>'+opts;
 $('scanchips').innerHTML=D.signs.map(function(s){return '<button class="mini" data-s="'+s.id+'">'+s.id+'</button>'}).join(' ');
 $('scanchips').querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){var s=D.signs.filter(function(x){return x.id===b.dataset.s})[0];setHere(XY(s.xy),s.t)}});
 D.signs.forEach(function(s){var m=L.marker(XY(s.xy),{icon:L.divIcon({className:'',html:'<div class="sign" title="'+esc(s.t)+' (Demo)">QR '+s.id+'</div>',iconSize:[0,0]})}).addTo(map);m.on('click',function(){openRoute();setHere(m.getLatLng(),s.t)})});
 $('routebtn').onclick=function(){$('routebar').hidden?openRoute():closeRoute()};$('rclose').onclick=closeRoute;
 $('startsel').onchange=function(){START=null;if(youM){map.removeLayer(youM);youM=null}draw()};$('destsel').onchange=draw;
 $('hereBtn').onclick=function(){picking=!picking;document.body.classList.toggle('picking',picking);$('hereBtn').classList.toggle('on',picking);$('rmsg').textContent=picking?'Tap your position on the map (no GPS needed).':''}}
function openRoute(){$('routebar').hidden=false;$('routebtn').classList.add('on');$('routebtn').setAttribute('aria-pressed',true);hide()}
function closeRoute(){$('routebar').hidden=true;$('routebtn').classList.remove('on');$('routebtn').setAttribute('aria-pressed',false);if(routeLayer){map.removeLayer(routeLayer);routeLayer=null}picking=false;document.body.classList.remove('picking')}
function setHere(ll,label){var p=map.project(ll,4);START={xy:[p.x,p.y]};picking=false;document.body.classList.remove('picking');$('hereBtn').classList.remove('on');
 if(youM)map.removeLayer(youM);youM=L.marker(ll,{icon:L.divIcon({className:'',html:'<div class="you"></div>',iconSize:[0,0]}),interactive:false,zIndexOffset:900}).addTo(map);
 $('rmsg').textContent=(label?label+': ':'')+'start set. Now pick where to go.';openRoute();draw()}
function routeTo(id){openRoute();$('destsel').value=id;draw()}
function draw(){if(routeLayer){map.removeLayer(routeLayer);routeLayer=null}var id=$('destsel').value;if(!id)return;var s=nearest(startXY()),t=nearest(byId[id].xy.map(function(v){return v*K}));
 var r=dijkstra(s,t);if(!r){$('rmsg').textContent='No route found.';return}
 var ll=r.pts.map(function(q){return map.unproject(q,4)});routeLayer=L.layerGroup([L.polyline(ll,{color:'#fff',weight:9,opacity:.95,lineCap:'round',lineJoin:'round',interactive:false}),L.polyline(ll,{color:'#ff5a3c',weight:5,opacity:1,lineCap:'round',lineJoin:'round',dashArray:RM?null:'1 10',className:'rline',interactive:false})]).addTo(map);
 var m=Math.round(r.len/6),min=Math.max(1,Math.round(m/70));$('rmsg').innerHTML='<b>'+esc(byId[id].t)+'</b>: about '+m+' m, '+min+' min on foot along the garden paths.';
 map.fitBounds(L.latLngBounds(ll),{padding:[40,40],maxZoom:3.5})}
// ---------- living details: koi, ducks, butterflies
function fx(){if(RM)return;var c=document.createElement('canvas');c.className='fx';var cont=map.getContainer();cont.parentNode.appendChild(c);var ctx=c.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1),W=0,H=0;
 function rs(){W=cont.clientWidth;H=cont.clientHeight;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px'}rs();window.addEventListener('resize',rs);
 function inPoly(pl,x,y){var c2=false;for(var i=0,j=pl.length-1;i<pl.length;j=i++){var a=pl[i],b=pl[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1]+1e-9)+a[0])c2=!c2}return c2}
 function rnd(pl){var xs=pl.map(function(q){return q[0]}),ys=pl.map(function(q){return q[1]});for(var k=0;k<50;k++){var x=Math.min.apply(0,xs)+Math.random()*(Math.max.apply(0,xs)-Math.min.apply(0,xs)),y=Math.min.apply(0,ys)+Math.random()*(Math.max.apply(0,ys)-Math.min.apply(0,ys));if(inPoly(pl,x,y))return [x,y]}return pl[0]}
 var A=[];function add(kind,pl,n,sp){for(var i=0;i<n;i++){var p=rnd(pl);A.push({k:kind,pl:pl,x:p[0],y:p[1],t:rnd(pl),h:Math.random()*6.28,sp:sp*(.7+Math.random()*.6),ph:Math.random()*6.28,c:i%3})}}
 add('koi',P.pondUp,7,14);add('duck',P.pondLo,3,6);
 var bf=[[2585*K,830*K],[2518*K,596*K],[2300*K,760*K]].map(function(c0){var r=60*K;return [[c0[0]-r,c0[1]-r],[c0[0]+r,c0[1]-r],[c0[0]+r,c0[1]+r],[c0[0]-r,c0[1]+r]]});
 bf.forEach(function(pl){add('fly',pl,2,22)});
 var last=0,run=true;document.addEventListener('visibilitychange',function(){if(!document.hidden&&!run){run=true;requestAnimationFrame(f)}});
 function f(ts){if(document.hidden){run=false;return}var dt=Math.min(.1,(ts-(last||ts))/1000);last=ts;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  var z=map.getZoom(),sc=Math.pow(2,z-4);
  if(z>=2){A.forEach(function(a){if(a.k==='fly'&&!(season==='spring'||season==='summer'))return;if(season==='winter'&&(a.k==='koi'||a.k==='duck'))return;
   var dx=a.t[0]-a.x,dy=a.t[1]-a.y,d=Math.hypot(dx,dy);if(d<6){a.t=rnd(a.pl)}var th=Math.atan2(dy,dx),dh=((th-a.h+9.42)%6.28)-3.14;a.h+=dh*Math.min(1,dt*1.6);
   var nx=a.x+Math.cos(a.h)*a.sp*dt,ny=a.y+Math.sin(a.h)*a.sp*dt;if(a.k==='fly'||inPoly(a.pl,nx,ny)){a.x=nx;a.y=ny}else{a.t=rnd(a.pl)}a.ph+=dt*(a.k==='koi'?7:a.k==='fly'?18:3);
   var pt=map.latLngToContainerPoint(map.unproject([a.x,a.y],4));if(pt.x<-20||pt.y<-20||pt.x>W+20||pt.y>H+20)return;
   ctx.save();ctx.translate(pt.x,pt.y);ctx.rotate(a.h);var s=Math.max(.6,sc*1.5);ctx.scale(s,s);
   if(a.k==='koi'){var w=Math.sin(a.ph)*.35;ctx.fillStyle=['#ff7a1a','#fff4e8','#ff5a2a'][a.c];ctx.beginPath();ctx.ellipse(0,0,6,2.3,0,0,6.28);ctx.fill();ctx.save();ctx.translate(-5.5,0);ctx.rotate(w);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-4,-2.5);ctx.lineTo(-4,2.5);ctx.closePath();ctx.fill();ctx.restore();if(a.c===1){ctx.fillStyle='#ff6a1a';ctx.beginPath();ctx.arc(1.5,0,1.3,0,6.28);ctx.fill()}}
   else if(a.k==='duck'){ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(-6,0,5,2.6,0,0,6.28);ctx.fill();ctx.fillStyle='#8a6a4a';ctx.beginPath();ctx.ellipse(0,0,4.5,2.8,0,0,6.28);ctx.fill();ctx.fillStyle='#1f6a3a';ctx.beginPath();ctx.arc(4,0,1.9,0,6.28);ctx.fill();ctx.fillStyle='#f0b030';ctx.fillRect(5.5,-.5,1.6,1)}
   else{var fl=Math.abs(Math.sin(a.ph));ctx.fillStyle=a.c===0?'#ffb703':a.c===1?'#ff8fc8':'#7fb8ff';ctx.beginPath();ctx.ellipse(0,-2*fl,2.6,1.6*fl+.3,0,0,6.28);ctx.ellipse(0,2*fl,2.6,1.6*fl+.3,0,0,6.28);ctx.fill()}
   ctx.restore()})}
  requestAnimationFrame(f)}
 requestAnimationFrame(f)}
Promise.all([fetch('data.json').then(function(r){return r.json()}),fetch('paths.json').then(function(r){return r.json()})]).then(function(a){init(a[0],a[1])});
})();