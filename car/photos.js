/* Real photo references: curated Commons files + licensed article imagery. */
(()=>{
'use strict';
const context={
engine:['Internal combustion engine pistons of partial cross-sectional view.jpg','Photographed engine cutaway'],
fuel:['Mazda2 1.5 SKYACTIV-G 115 i-ELOOP Sports-Line Rubinrot-Metallic Motorraum.jpg','Mazda engine bay'],
cooling:['Radiatori auto e climatizzatore.jpg','Radiator and A/C condenser in a vehicle'],
drive:['Automatic transmission cut.jpg','Photographed automatic transmission cutaway'],
brakes:['Disc brake car.jpg','Installed disc brake assembly'],
steering:['Car with clearly visible steering rack with inner track rod and track rod ends.jpg','Exposed steering linkage'],
suspension:['Detail of - AMC Pacer - right front disc brake and suspension system.jpg','Exposed suspension and brake assembly'],
wheels:['Tire tread.jpg','Photographed tire tread'],
electrical:['Automotive alternator.jpg','Automotive alternator'],
exhaust:['Chassis with suspension and exhaust system.jpg','Underside showing exhaust and suspension'],
hvac:['Radiatori auto e climatizzatore.jpg','A/C condenser and cooling radiator'],
computer:['ECU in car.JPG','Engine control unit in a car'],
body:['Ftype-body-asembly.jpg','Actual body-in-white assembly'],
electric:['Tesla Roadster Sport battery pack rear.jpg','Tesla Roadster battery pack example']
};
const specific={
'Piston':'Internal combustion engine pistons of partial cross-sectional view.jpg',
'Crankshaft':'Crankshaft of an engine.jpg',
'Radiator':'Automobile radiator.jpg',
'Automatic transmission':'Automatic transmission cut.jpg',
'Brake rotors / discs':'Hamulec tarczowyA.jpg',
'Brake caliper':'Brake calipers.jpg',
'Rack and pinion':'Car with clearly visible steering rack with inner track rod and track rod ends.jpg',
'Tire tread':'Tire tread.jpg',
'Tire sidewall':'Sidewall.jpg',
'Starter motor':'Automobile starter.JPG',
'Alternator':'Automotive alternator.jpg',
'Catalytic converter':'Bmw-catalytic-converters.jpg',
'Condenser':'Radiatori auto e climatizzatore.jpg',
'ECU / PCM':'2008-04-17 ECU.jpg',
'Unibody / frame':'Ftype-body-asembly.jpg',
'Traction battery pack':'Tesla Roadster Sport battery pack rear.jpg'
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=s=>{const d=new DOMParser().parseFromString(String(s??''),'text/html');return d.body.textContent.trim()};
const commons=file=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replace(/ /g,'_'));
const commonsSearch=q=>'https://commons.wikimedia.org/w/index.php?search='+encodeURIComponent(q)+'&title=Special:MediaSearch&type=image';
const cache=new Map();let requestId=0;
async function request(host,params){const u='https://'+host+'/w/api.php?'+new URLSearchParams({...params,format:'json',formatversion:'2',origin:'*'});const response=await fetch(u,{signal:AbortSignal.timeout?AbortSignal.timeout(9000):undefined});if(!response.ok)throw Error('Image service unavailable');return response.json()}
function imageInfo(file){
const key='f:'+file;if(!cache.has(key))cache.set(key,(async()=>{
try{const j=await request('commons.wikimedia.org',{action:'query',titles:'File:'+file.replace(/^File:/i,''),prop:'imageinfo',iiprop:'url|mime|extmetadata',iiurlwidth:'1000'});const p=j.query?.pages?.[0],v=p?.imageinfo?.[0],m=v?.extmetadata||{};
if(!v||!/^image\/(jpeg|png|webp)$/.test(v.mime)||!v.thumburl&&!v.url)return null;
const license=plain(m.LicenseShortName?.value||''),artist=plain(m.Artist?.value||m.Credit?.value||'');
if(!/CC BY|CC0|public domain|PD/i.test(license)||/NC|ND/i.test(license)||(!artist&&!/public domain|CC0/i.test(license)))return null;
const url=v.thumburl||v.url;if(!url.startsWith('https://upload.wikimedia.org/'))return null;
return {url,source:v.descriptionurl||commons(file),license,licenseUrl:m.LicenseUrl?.value||'',artist,file:p.title?.replace(/^File:/,'')||file};
}catch{return null}
})());return cache.get(key)}
async function articlePhoto(topic){const key='a:'+topic;if(!cache.has(key))cache.set(key,(async()=>{try{const j=await request('en.wikipedia.org',{action:'query',titles:topic,redirects:'1',prop:'pageimages',piprop:'name',pilicense:'free'});const n=j.query?.pages?.[0]?.pageimage;if(!n||!/\.(jpe?g|webp)$/i.test(n))return null;return imageInfo(n)}catch{return null}})());return cache.get(key)}
function markup(v,label,kind){const valid=v.licenseUrl.startsWith('https://')||v.licenseUrl.startsWith('http://');return '<figure class="real-figure"><a href="'+esc(v.source)+'" target="_blank" rel="noopener"><img src="'+esc(v.url)+'" alt="'+esc(label)+'" decoding="async" loading="eager" referrerpolicy="no-referrer"></a><figcaption><strong>'+esc(label)+'</strong><small>'+esc(kind)+'</small><small>'+esc(v.artist||'Public domain contributor')+' · '+(valid?'<a href="'+esc(v.licenseUrl)+'" target="_blank" rel="noopener">'+esc(v.license)+'</a>':esc(v.license))+' · <a href="'+esc(v.source)+'" target="_blank" rel="noopener">Original file ↗</a></small></figcaption></figure>'}
function shell(s,p){const c=context[s.id],file=specific[p[0]]||c[0];return '<section class="real-panel"><div class="visual-kicker">REAL-WORLD REFERENCE</div><h4>What it looks like</h4><div class="real-body" data-photo-pending="true"><div class="photo-loading"><span>Loading reference photograph…</span><a href="'+commons(file)+'" target="_blank" rel="noopener">Open verified example ↗</a></div></div><div class="photo-actions"><a href="'+commonsSearch(p[0]+' automobile')+'" target="_blank" rel="noopener">Browse component photos ↗</a><a href="'+commons(c[0])+'" target="_blank" rel="noopener">System photograph ↗</a></div></section>'}
async function load(el,s,p){if(!el)return;const seq=++requestId,body=el.querySelector('.real-body'),c=context[s.id];const update=(v,label,kind)=>{if(seq!==requestId||!el.isConnected||!v)return false;body.innerHTML=markup(v,label,kind);const img=body.querySelector('img');img?.addEventListener('error',()=>{if(seq===requestId)body.innerHTML='<div class="photo-loading"><span>Image could not load here.</span><a href="'+esc(v.source)+'" target="_blank" rel="noopener">Open original photograph ↗</a></div>'},{once:true});return true};
const file=specific[p[0]];
const ctx=imageInfo(file||c[0]);const exact=file?ctx:articlePhoto(p[4]);
ctx.then(v=>{if(!body.querySelector('img'))update(v,file?p[0]:c[1],file?'Curated component reference; vehicle designs vary.':'Assembly context · selected part may be hidden or not pictured.')});
const v=await exact;if(v){update(v,file?p[0]:v.file.replace(/\.[^.]+$/,'').replace(/_/g,' '),file?'Curated component reference; vehicle designs vary.':'Article reference image · may show an example or related component.');return}
const fallback=await ctx;if(fallback){update(fallback,c[1],'Assembly context · selected part may be hidden or not pictured.');return}
if(seq===requestId&&el.isConnected)body.innerHTML='<div class="photo-loading"><span>Reference image service unavailable.</span><a href="'+commons(file||c[0])+'" target="_blank" rel="noopener">Open real reference photograph ↗</a></div>';
}
window.CAR_PHOTOS={shell,load,context,specific};
})();