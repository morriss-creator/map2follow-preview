(function(){
var ICON={
 animal:'<svg viewBox="0 0 24 24"><circle cx="5.5" cy="10" r="2.3"/><circle cx="9.5" cy="5.5" r="2.3"/><circle cx="14.5" cy="5.5" r="2.3"/><circle cx="18.5" cy="10" r="2.3"/><path d="M12 11c-3 0-6.5 4.6-6.5 7.2 0 2 1.7 2.6 3.3 2.2 1.3-.3 2.1-.7 3.2-.7s1.9.4 3.2.7c1.6.4 3.3-.2 3.3-2.2C18.5 15.6 15 11 12 11z"/></svg>',
 area:'<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>',
 svc:'<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.2"/><path d="M10 9h4v12h-4z"/></svg>',
 event:'<svg viewBox="0 0 24 24"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg>'
};
var SVCICON={'Dining':'<svg viewBox="0 0 24 24"><path d="M7 2v8a2 2 0 0 0 1.5 1.9V22h2V11.9A2 2 0 0 0 12 10V2h-1.3v6h-1V2H8.3v6h-1V2zM16 2c-1.7 0-3 2.4-3 6v4h2v10h2V2z"/></svg>'};
var OFFICIAL={gorilla:1,condor:1,islandfox:1,meerkat:1,giraffe:1,lion:1,gibbon:1,amur:1,snow:1,alligator:1,cockatoo:1,kookaburra:1,kangaroo:1,wallaby:1,flamingo:1,redpanda:1,penguin:1,otter:1};
var map,D,layers={},markers={},sel=null,night,evLayer;
var $=function(id){return document.getElementById(id)};
fetch('data.json').then(function(r){return r.json()}).then(init);
function init(d){D=d;
 map=L.map('map',{crs:L.CRS.Simple,minZoom:1,maxZoom:6,zoomSnap:.25,zoomControl:true,attributionControl:false,maxBoundsViscosity:.9,tap:true});
 var b=L.latLngBounds(map.unproject([0,d.H],5),map.unproject([d.W,0],5));
 L.imageOverlay('img/sbzoo-map-2400.webp',b,{interactive:false}).addTo(map);
 L.tileLayer('tiles/{z}/{x}/{y}.webp',{minZoom:0,maxZoom:6,maxNativeZoom:5,bounds:b,noWrap:true,tileSize:256}).addTo(map);
 map.setMaxBounds(b.pad(.15));
 map.fitBounds(b,{padding:[4,4]});map.setMinZoom(Math.min(map.getZoom()-.5,3));
 if(innerWidth<820){var sz=map.getSize();map.setView(map.unproject([d.W*.5,d.H*.48],5),5+Math.log2(sz.y*.95/d.H),{animate:false})}
 ['animal','area','svc'].forEach(function(c){layers[c]=L.layerGroup().addTo(map)});
 d.places.forEach(function(p){
  if(p.box){var r=L.rectangle([map.unproject([p.box[0]-25,p.box[3]+25],5),map.unproject([p.box[2]+25,p.box[1]-25],5)],{color:'#ff5a3c',weight:2.5,dashArray:'5 4',fillColor:'#ff5a3c',fillOpacity:.12,className:'svcbox'});
   r.on('click',function(ev){L.DomEvent.stop(ev);show(p,r)});r.bindTooltip(p.t,{direction:'top',className:'lbl'});r.addTo(layers.svc);markers[p.id]=r;return}
  var ic=L.divIcon({className:'',html:'<div class="pin '+p.cat+'">'+((p.cat==='svc'&&p.svc.length===1&&SVCICON[p.svc[0]])||ICON[p.cat])+'</div>',iconSize:[30,30],iconAnchor:[15,15]});
  var m=L.marker(map.unproject(p.xy,5),{icon:ic,title:p.t,riseOnHover:true,keyboard:true}).on('click',function(){show(p,m)});
  if(p.cat!=='svc')m.bindTooltip(p.t,{direction:'top',offset:[0,-14],className:'lbl'});
  m.addTo(layers[p.cat]);markers[p.id]=m;
 });
 night=L.rectangle(b.pad(.2),{stroke:false,fillColor:'#06132b',fillOpacity:.55,interactive:false});
 evLayer=L.layerGroup();
 d.events.forEach(function(e){
  var m=L.marker(map.unproject(e.xy,5),{icon:L.divIcon({className:'',html:'<div class="pin event">'+ICON.event+'</div>',iconSize:[30,30],iconAnchor:[15,15]}),zIndexOffset:1000,title:e.t})
   .bindTooltip(e.t,{direction:'top',offset:[0,-14],className:'lbl'}).on('click',function(){show(Object.assign({cat:'event',sub:'IllumaNature · Nov 11 – Jan 10, 2027'},e),m)});
  m.addTo(evLayer);
 });
 document.querySelectorAll('.chip').forEach(function(c){c.onclick=function(){toggle(c.dataset.layer,!c.classList.contains('on'))}});
 map.on('click',hide);
 $('close').onclick=hide;
 $('evinfo').onclick=function(){show({cat:'event',t:'IllumaNature',sub:'November 11 – January 10, 2027 · 5–9 PM',d:['A nighttime light experience through California\u2019s iconic landscapes, with light displays, immersive displays and interactive installations.','Separate after-hours event: the Zoo closes at 4:00 PM on event days and re-opens the gate at 5:00 PM.','IllumaNature does not feature the Zoo\u2019s animals, and parts of the Zoo are not accessible during the event.','Adult Night (21+): December 10, 5–9 PM.','Closed on Christmas Eve and Christmas Day.']})};
 $('listbtn').onclick=function(){openList(true)};$('listclose').onclick=function(){openList(false)};
 $('q').oninput=renderList;renderList();
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){hide();openList(false)}});
 if(location.hash==='#illumanature')toggle('event',true);
}
function toggle(l,on){
 var c=document.querySelector('.chip[data-layer="'+l+'"]');c.classList.toggle('on',on);c.setAttribute('aria-pressed',on);
 if(l==='event'){if(on){night.addTo(map);evLayer.addTo(map);$('evbar').hidden=false}else{map.removeLayer(night);map.removeLayer(evLayer);$('evbar').hidden=true}hide();return}
 on?layers[l].addTo(map):map.removeLayer(layers[l]);
}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function show(p,m){
 var src=p.cat==='event'?'Source: sbzoo.org/illumanature':(p.cat==='animal'?(OFFICIAL[p.id]?'Shown on the Zoo map · listed on sbzoo.org':'Shown on the Zoo map'):(p.cat==='svc'?'Symbols from the Zoo map legend':'Zoo map · sbzoo.org'));
 var sub=p.sub||({animal:'Animal',area:'Area & ride',svc:'Guest services'})[p.cat]||'';
 var h='<h2>'+esc(p.t)+'</h2><p class="sub">'+esc(sub)+'</p>'+(p.d||[]).map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+
  (p.svc&&p.svc.length?'<div class="tags">'+p.svc.map(function(s){return '<span>'+esc(s)+'</span>'}).join('')+'</div>':'')+'<div class="src">'+src+'</div>';
 $('sheetbody').innerHTML=h;document.body.classList.add('sheeton');var s=$('sheet');s.className='sheet '+p.cat;s.hidden=false;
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
 $('listbody').querySelectorAll('button').forEach(function(b){b.onclick=function(){var p=D.places.find(function(x){return x.id===b.dataset.id});toggle(p.cat,true);openList(false);show(p,markers[p.id])}});
}
})();
