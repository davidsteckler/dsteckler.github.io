/* Animated mechanical cutaways. All numerical values are illustrative. */
(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(x,y,w,h,f='url(#steel)',s='#a5c1bd',r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+Math.max(0,h)+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.3"/>';
const C=(x,y,r,f='url(#steel)',s='#a5c1bd')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.5"/>';
const P=(d,f='none',s='#a5c1bd',w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const L=(x,y,X,Y,c='#a5c1bd',w=2)=>P('M'+x+' '+y+' L'+X+' '+Y,'none',c,w);
const T=(x,y,s,c='#d9e9e1',z=12,a='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" text-anchor="'+a+'" font-family="Outfit,system-ui,sans-serif">'+esc(s)+'</text>';
const G=(n,h)=>'<g class="hotspot motion-part" data-part="'+esc(n)+'" role="button" tabindex="0" aria-label="'+esc(n)+'"><title>'+esc(n)+'</title>'+h+'</g>';
const bg='<defs><linearGradient id="steel" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#e7eae1"/><stop offset=".28" stop-color="#afc0bd"/><stop offset=".6" stop-color="#59737a"/><stop offset=".82" stop-color="#9fb1ad"/><stop offset="1" stop-color="#425b62"/></linearGradient><linearGradient id="dark" x2="1" y2="1"><stop stop-color="#496e72"/><stop offset="1" stop-color="#203a41"/></linearGradient><linearGradient id="copper"><stop stop-color="#f4d39c"/><stop offset=".48" stop-color="#a9633b"/><stop offset="1" stop-color="#e3af6c"/></linearGradient><linearGradient id="red"><stop stop-color="#f9bc90"/><stop offset="1" stop-color="#a64b43"/></linearGradient><radialGradient id="fire"><stop stop-color="#fffbc6"/><stop offset=".45" stop-color="#ffb45c"/><stop offset="1" stop-color="#e65d3b" stop-opacity=".08"/></radialGradient><radialGradient id="rubber"><stop stop-color="#5d7476"/><stop offset=".63" stop-color="#263c40"/><stop offset="1" stop-color="#091d23"/></radialGradient><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0 H0 V20" fill="none" stroke="#8eb6b5" stroke-opacity=".08"/></pattern><pattern id="fins" width="7" height="8" patternUnits="userSpaceOnUse"><path d="M0 0 L7 4 L0 8" stroke="#c1d4cf" stroke-opacity=".7" fill="none"/></pattern><filter id="halo" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="4"/></filter><marker id="arrowhead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="#f0cf8a"/></marker></defs><rect width="720" height="360" rx="12" fill="#132e34"/><rect width="720" height="360" rx="12" fill="url(#grid)"/>';
const title=(a,b)=>T(22,25,a,'#f3eee2',17,'start')+T(22,43,b,'#a5c2c0',11,'start');
const call=(n,x,y,X,Y,end=false)=>G(n,L(x,y,X,Y,'#7c9fa0',1)+C(x,y,3,'#f3ca80','none')+T(X+(end?-5:5),Y+4,n,'#dce8df',12,end?'end':'start'));
const ar=(x,y,X,Y)=>'<g marker-end="url(#arrowhead)">'+L(x,y,X,Y,'#f0cf8a',2)+'</g>';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const flow=(pts,t,col='#78c9eb',n=8)=>{let h=P('M'+pts.map(x=>x.join(' ')).join(' L'),'none',col,4),ss=pts.slice(1).map((b,i)=>({a:pts[i],b,d:Math.hypot(b[0]-pts[i][0],b[1]-pts[i][1])})),total=ss.reduce((a,q)=>a+q.d,0);for(let i=0;i<n;i++){let d=((t+i/n)%1+1)%1*total;for(const q of ss){if(d<=q.d){const f=d/q.d,x=q.a[0]+f*(q.b[0]-q.a[0]),y=q.a[1]+f*(q.b[1]-q.a[1]);h+=C(x,y,7,col,'none').replace('<circle','<circle filter="url(#halo)" opacity=".5"')+C(x,y,3.3,'#f8ffff','none');break}d-=q.d}}return h};
const meter=(x,y,w,f,n,v,col='#86d6b6')=>T(x,y,n,'#9dbcb9',11,'start')+T(x+w,y,v,'#ecf2e9',12,'end')+R(x,y+8,w,7,'#2a454c','none',4)+R(x,y+8,w*clamp(f,0,1),7,col,'none',4);
const rotate=(x,y,a,h)=>'<g transform="rotate('+a+' '+x+' '+y+')">'+h+'</g>';
const wheel=(x,y,r,a)=>rotate(x,y,a,C(x,y,r,'url(#rubber)','#8fa9a9')+Array.from({length:30},(_,i)=>rotate(x,y,i*12,L(x-4,y-r+3,x+4,y-r+10,'#72898a',2))).join('')+C(x,y,r*.66,'url(#steel)')+C(x,y,r*.56,'#385156')+Array.from({length:5},(_,i)=>rotate(x,y,i*72,P('M'+(x-5)+' '+(y-r*.18)+' L'+(x-12)+' '+(y-r*.54)+' H'+(x+12)+' L'+(x+5)+' '+(y-r*.18)+' Z','url(#steel)','#b4c8c2',1))).join('')+C(x,y,r*.18,'url(#steel)'));
const gear=(x,y,r,n,a)=>rotate(x,y,a,Array.from({length:n},(_,i)=>rotate(x,y,i*360/n,R(x-4,y-r-5,8,12,'url(#steel)','#bdcec7',1))).join('')+C(x,y,r,'url(#steel)')+C(x,y,r*.7,'#354f54')+Array.from({length:5},(_,i)=>rotate(x,y,i*72,R(x-5,y-r*.64,10,r*.42,'url(#steel)','none',2))).join('')+C(x,y,r*.23,'url(#steel)'));
const spring=(x,y,h,w)=>P('M'+x+' '+y+Array.from({length:12},(_,i)=>' L'+(x+(i%2?w:-w))+' '+(y+(i+1)*h/12)).join(''),'none','#c7d7cd',5);
const states={
engine:['Intake','Compression','Power','Exhaust'],brakes:['Released','Apply','Clamp','Release'],suspension:['Approach','Compression','Rebound','Settle'],cooling:['Circulate','Warm up','Reject heat','Return'],hvac:['Compress','Condense','Expand','Evaporate'],electrical:['Key on','Cranking','Running','Recharge'],drive:['Input','Gear mesh','Reduction','Output'],electric:['Accelerate','Drive','Decelerate','Regenerate'],fuel:['Air intake','Meter fuel','Compression','Ignition'],exhaust:['Exhaust pulse','Oxygen sensing','Conversion','Muffling']};
const faultNames={engine:'Misfire',brakes:'Worn pad',suspension:'Weak damper',cooling:'Restricted flow',hvac:'Reduced circulation',electrical:'Weak battery',fuel:'Ignition fault'};
function draw(id,variant,pct,fault=false){if(variant!=='main'||!states[id])return null;const t=clamp(pct/100,0,1),q=Math.min(3,Math.floor(t*4)),u=t*4-q;let a=bg,out=states[id][q],note='',faultNote='';
if(id==='engine'){
const angle=t*4*Math.PI,px=360+42*Math.sin(angle),py=282-42*Math.cos(angle),piston=147-42*Math.cos(angle)+(42*42*Math.sin(angle)**2)/(2*120),top=piston-14,gas=['#67c5e9','#e9c27a','#f08c52','#a9b3b3'][q];
a+=title('Four-stroke combustion','Two crankshaft revolutions per cycle');
a+=G('Engine block',R(257,63,206,245,'url(#dark)','#7c9c9e',13)+R(292,102,136,150,'#0d282e','#c0d2ca',4));
a+=G('Cylinder head',R(257,63,206,39,'url(#steel)','#d6e0d7',6))+G('Head gasket',R(259,100,202,4,'#f2c57b','none',1));
a+=R(294,104,132,Math.max(1,top-104),gas,'none',0).replace('<rect','<rect opacity=".25"');
for(let j=0;j<28;j++){if(top>110)a+=C(298+((j*47+u*24)%124),105+((j*19+u*14)%Math.max(2,top-106)),2,gas,'none')}
const lift=14*Math.sin(Math.PI*u);
a+=G('Intake & exhaust valves',L(316,64,316,99+(q===0?lift:0),'#dbe2d8',5)+R(301,97+(q===0?lift:0),30,5)+L(404,64,404,99+(q===3?lift:0),'#dbe2d8',5)+R(389,97+(q===3?lift:0),30,5));
a+=G('Spark plugs',R(355,62,10,35,'#e5d9bb','#c2d1c8',2)+L(360,97,360,105,'#f2cf80',3));
if(q===0)a+=flow([[155,96],[277,96],[316,106+lift]],u,'#72c8ee',7);
if(q===3)a+=flow([[404,106+lift],[446,96],[555,96]],u,'#b4bfc0',7);
if(q===2&&!fault&&u<.6)a+=C(360,108+Math.max(0,top-108)*.35,15+u*66,'url(#fire)','none').replace('<circle','<circle opacity="'+(1-u)+'"');
a+=G('Crankshaft',C(360,282,45,'url(#dark)')+L(360,282,px,py,'#aebfba',21)+C(360,282,10,'url(#steel)'));
a+=G('Connecting rod',L(360,piston+10,px,py,'#c6d3cc',15)+L(360,piston+10,px,py,'#536b70',5)+C(px,py,10,'url(#copper)'));
a+=G('Piston',R(294,top,132,36,'url(#steel)','#d9e5db',3)+R(305,top+12,110,20,'#70898b','none',2)+C(360,piston+10,8,'#455e63'));
a+=G('Piston rings',L(294,top+4,426,top+4,'#f6cc83',2)+L(294,top+9,426,top+9,'#d4e4dc',2));
a+=call('Intake & exhaust valves',316,83,184,65,true)+call('Piston',294,top+18,184,160,true)+call('Connecting rod',px,py-12,184,236,true)+call('Spark plugs',365,72,510,65)+call('Piston rings',426,top+5,510,153)+call('Crankshaft',400,284,510,282);
note=['Intake valve opens and the piston descends, drawing air or air/fuel into the cylinder.','Valves close and the rising piston compresses the charge.','Spark ignites the charge near top dead center. Expanding gas drives the piston down.','The exhaust valve opens and the rising piston pushes gas out.'][q];faultNote='Misfire example: the spark is absent and the cylinder produces less torque. Misfires have multiple possible causes.';
}else if(id==='brakes'){
const f=q===0?0:q===1?u:q===2?1:1-u,rot=720*t-340*t*t,cx=471,cy=205,pad=404-20*(1-f);
a+=title('Hydraulic disc brake','Pressure moves the caliper piston; friction slows the rotor');
a+=G('Brake master cylinder',R(35,110,150,58,'url(#dark)')+R(54,121,115,36,'#347ca5')+R(42+44*f,116,20,46)+R(88,72,71,34,'#6cabc4','#d0e0dc')+R(90,83,67,19,'#75c8e8','none',3));
a+=G('Brake booster',C(35,139,24,'url(#dark)')+L(10,139,35,139,'#c7d4cd',6));
a+=G('Brake hard lines & flex hoses',flow([[185,138],[224,138],[224,73],[449,73],[449,108]],t*2,'#70c8ed',5+Math.round(f*8)));
a+=G('Brake rotors / discs',rotate(cx,cy,rot,C(cx,cy,99,'url(#steel)')+C(cx,cy,89,'none',f?'#edac80':'#a9c0bc')+C(cx,cy,75,'none','#809d9d')+C(cx,cy,42,'url(#dark)')+Array.from({length:15},(_,i)=>rotate(cx,cy,i*24,C(cx,cy-69,3,'#365258')+L(cx,cy-78,cx+8,cy-87,'#7e9796',2))).join('')+Array.from({length:5},(_,i)=>C(cx+25*Math.cos(i*1.256),cy+25*Math.sin(i*1.256),5,'#203b40')).join('')));
if(f>.1)a+=C(cx,cy,92,'none','#ed9b70').replace('<circle','<circle opacity="'+f*.7+'" filter="url(#halo)"');
a+=G('Brake caliper',P('M398 126 Q346 163 352 220 Q357 260 393 282 H426 V257 H407 Q381 204 409 152 H426 V126 Z','url(#red)','#efc6a7',2)+R(365,167,39,72,'url(#dark)'));
a+=G('Brake pads',R(pad,163,fault?5:13,84,'#b28b66','#f7d3a3',3)+R(pad-8,163,8,84));
if(f>.03)a+=ar(365,205,pad-3,205);
a+=call('Brake master cylinder',130,110,155,53,true)+call('Brake caliper',388,147,320,99,true)+call('Brake pads',pad,221,302,254,true)+call('Brake rotors / discs',550,236,575,258);
a+=meter(32,299,224,f,'Hydraulic force',Math.round(f*100)+'%*','#70c8ed')+meter(32,332,224,f*.9,'Heat',f>.1?'Rising':'Low','#f2a679');out=Math.round(f*100)+'%';note=['Rotor turns freely.','Hydraulic pressure pushes the piston toward the rotor.','Pads clamp the spinning rotor and turn motion into heat.','Pressure falls as the brake is released.'][q];faultNote='Worn pad example: the friction layer is very thin. Measure both inner and outer pads and compare with vehicle-specific limits.';
}else if(id==='suspension'){
const bump=60*Math.exp(-Math.pow((t-.43)/.16,2)),lift=fault?bump*.48+14*Math.sin(t*23)*Math.exp(-Math.pow((t-.65)/.3,2)):bump*.18,wy=246-bump,by=71-lift;
a+=title('Suspension over a bump','Spring carries weight · damper controls oscillation');
let road='M25 320';for(let x=25;x<=695;x+=5)road+=' L'+x+' '+(320-60*Math.exp(-Math.pow((x-(460+(t-.43)*-610))/60,2)));a+=P(road+' L695 350 H25 Z','#344c50','#759696');
a+=G('Subframe / crossmember',R(164,by-22,290,26,'url(#dark)')+R(163,198-lift,100,36,'url(#dark)'));
a+=G('Strut mount & bearing',R(352,by,82,15)+C(393,by+7,8,'#506a70'));
a+=G('Shock absorber',R(378,by+18,30,Math.max(25,wy-by-80))+R(389,by+32,8,Math.max(30,wy-by-35)));
a+=G('Coil spring',spring(393,by+18,Math.max(32,wy-by-53),36)+R(350,by+14,86,6)+R(350,wy-35,86,7));
a+=G('Control arm',P('M217 '+(216-lift)+' L426 '+(wy+18)+' L263 '+(248-lift)+' Z','url(#dark)','#a9c2b8',3))+G('Control arm bushing',C(217,216-lift,15)+C(217,216-lift,8,'#284046'))+G('Ball joint',C(426,wy+18,11,'url(#copper)')+L(426,wy+18,448,wy,'#c7d8cc',6))+G('Wheel hub & bearing',wheel(462,wy,74,t*430));
a+=call('Strut mount & bearing',352,by+7,315,65,true)+call('Coil spring',355,by+53,268,111,true)+call('Shock absorber',407,by+65,544,104)+call('Control arm',295,235-lift,150,271,true)+call('Ball joint',426,wy+18,555,282);
a+=meter(22,300,138,bump/60,'Wheel travel',Math.round(bump)+' mm*')+meter(22,333,138,Math.abs(lift)/60,'Body travel',Math.round(Math.abs(lift))+' mm*');note=['Wheel approaches the raised road surface.','Wheel rises; the spring compresses and the damper resists fast movement.','Spring extends as wheel descends; damper controls rebound.','Body returns toward its initial height.'][q];faultNote='Weak damper example: the body oscillates more after the bump. Confirm condition through inspection and testing.';
}else if(id==='cooling'||id==='hvac'){
const cool=id==='cooling',xs=[150,504],ys=[105,253],coords=[[150,253],[150,105],[504,105],[504,253]],names=cool?['Water pump','Engine block','Thermostat','Radiator']:['A/C compressor','Condenser','Expansion valve / orifice tube','Evaporator'];
a+=title(cool?'Cooling circuit':'Refrigeration circuit',cool?'Heat is carried from engine to radiator':'Compression, condensation, expansion, evaporation');
for(let i=0;i<4;i++){let z=coords[i],n=coords[(i+1)%4];a+=P('M'+z.join(' ')+' L'+n.join(' '),'none','#3c555b',16)+flow([z,n],t*(fault?.35:2),i===1||i===2?'#ee9f75':'#6fc8ee',6)}
for(let i=0;i<4;i++){const [x,y]=coords[i],on=i===q; a+=G(names[i],R(x-70,y-36,140,72,'url(#dark)',on?'#f3ce87':'#8caeaa',10)+(i===0?gear(x,y,24,10,t*550):i===2?C(x,y,23)+L(x-16,y+10,x+16,y-10,'#f1c784',5):R(x-49,y-21,98,42,'url(#fins)','#b9ccc8',4))+T(x,y-46,names[i].split(' / ')[0],'#e4eee5',13));if(on)a+=R(x-73,y-39,146,78,'none','#f2cd85',11).replace('<rect','<rect stroke-width="3"')}
for(let i=0;i<5;i++)a+=ar(580,225+i*12,635,225+i*12);
a+=T(621,210,cool?'Outside air':'Cabin air','#a6c0bc',11)+meter(250,318,216,fault?.9:.55,cool?'Engine heat*':'Heat transfer*',fault?(cool?'High':'Reduced'):'Normal',fault?'#e89b73':'#86d6b6');
note=(cool?['The pump circulates coolant through engine passages.','Coolant absorbs heat; thermostat controls radiator flow as temperature changes.','Radiator fins transfer heat into air.','Cooler coolant returns toward the pump.']:['Compressor raises refrigerant pressure.','Condenser rejects heat to outside air.','Expansion device drops refrigerant pressure.','Evaporator absorbs heat from cabin air.'])[q];faultNote=cool?'Restricted circulation example: heat builds up. Overheating requires safe shutdown and diagnosis.':'Reduced circulation example: cooling capacity drops. Diagnose pressures and leaks before replacing parts.';
}else if(id==='electrical'){
const running=q>=2,crank=q===1,v=fault&&crank?8.2:running?14.1:crank?10.5:12.6;
a+=title('Starting and charging circuit','Battery supplies starter current · alternator supports running loads');
a+=G('12-volt battery',R(34,103,140,108,'url(#dark)')+R(42,116,124,17,'#597b7f')+Array.from({length:6},(_,i)=>R(46+i*20,140,15,58,'#486d78','#779a9e',2)).join('')+R(55,91,24,14,'url(#copper)')+R(129,91,24,14)+T(66,86,'+','#f4c686',15)+T(140,86,'−','#d5e1db',15));
a+=G('Starter motor',R(325,104,94,50,'url(#steel)','#b9ccc8',12)+R(333,93,54,16,'url(#copper)')+gear(427,130,15,10,crank?t*1500:0));
a+=G('Alternator',C(372,232,38,'url(#dark)')+Array.from({length:10},(_,i)=>rotate(372,232,i*36,R(368,198,8,17,'url(#copper)'))).join('')+gear(372,232,17,12,running?t*1300:0));
a+=G('Wiring harness & connectors',flow(crank?[[66,91],[66,63],[357,63],[357,104]]:running?[[372,194],[372,181],[236,181],[236,63],[66,63],[66,91]]:[[66,91],[66,63],[582,63],[582,104]],t*3,crank?'#f4c77a':'#8edab6',crank&&!fault?15:7)+P('M141 211 V286 H581 V175','none','#829da0',3));
a+=R(519,104,124,71,'url(#dark)')+T(581,136,'Electrical loads')+T(581,154,'Lights · modules','#a5c0bc',11)+call('12-volt battery',113,207,185,251)+call('Starter motor',395,104,462,83)+call('Alternator',401,245,465,249)+meter(32,315,220,v/15,'Voltage*',v.toFixed(1)+' V',fault&&crank?'#e69c72':'#85d8b7');
note=['Battery powers the electronics before starting.','Starter draws high current to turn the engine.','Alternator supplies electrical loads while engine runs.','Charging current replenishes the battery.'][q];faultNote='Weak battery example: voltage falls under starter load. Lights may still work. Confirm with load and voltage-drop tests.';
}else if(id==='drive'){
const rot=t*850;a+=title('Gear reduction','Meshing gears exchange rotational speed for torque');
a+=G('Automatic transmission',R(139,78,440,206,'url(#dark)','#729a9a',14))+L(55,181,268,181,'#c9d5ce',12)+L(377,181,665,181,'#c9d5ce',12)+G('Automatic transmission',gear(268,181,45,16,rot)+gear(377,181,67,24,-rot*16/24));
a+=ar(44,155,132,155)+ar(572,155,662,155)+T(85,140,'Input')+T(623,140,'Output')+meter(42,312,240,.9,'Input speed*','1,200 rpm')+meter(440,312,240,16/24,'Output speed*','800 rpm');out='1.50 : 1';note='A 16-tooth gear drives a 24-tooth gear. Output speed is two-thirds of input; ideal output torque is 1.5× input. The animation shows fixed gear sizes, not a changing ratio.';
}else if(id==='electric'){
const regen=q>=2,xs=[101,276,447,610],names=['Traction battery pack','Inverter','Electric traction motor','Reduction gear / e-axle'];
a+=title(regen?'Regenerative braking':'Electric propulsion',regen?'Wheels → motor → inverter → battery':'Battery → inverter → motor → wheels');
for(let i=0;i<3;i++)a+=flow(regen?[[xs[i+1]-55,170],[xs[i]+55,170]]:[[xs[i]+55,170],[xs[i+1]-55,170]],t*3,'#90e0ba',5);
a+=G(names[0],R(36,111,130,118,'url(#dark)','#96d8b6',8)+Array.from({length:12},(_,i)=>R(46+(i%4)*28,125+Math.floor(i/4)*28,23,23,'#71a98f','#a9d6b8',3)).join(''))+G(names[1],R(214,114,124,112,'url(#dark)')+P('M231 160 H248 V145 H268 V184 H286 V145 H305 V160 H322','none','#f0c07c',3))+G(names[2],C(447,170,59,'url(#dark)')+Array.from({length:12},(_,i)=>rotate(447,170,i*30,R(442,117,10,23,'url(#copper)'))).join('')+gear(447,170,27,14,t*850))+G(names[3],wheel(610,170,55,t*380));
names.forEach((n,i)=>a+=T(xs[i],249,['Battery','Inverter','Motor','Wheels'][i],'#dceee4',14));a+=meter(34,311,250,regen?.4:.8,regen?'Recovered energy*':'Power demand*',regen?'Returning':'Driving');note=regen?'Wheels turn the motor as a generator. Energy can return to the battery, subject to battery and system limits.':'The inverter controls current to the motor, which generates torque through reduction gears.';
}else{
const fuel=id==='fuel',xs=[103,274,445,610],names=fuel?['Air filter','Throttle body','Fuel rail & injectors','Spark plugs']:['Exhaust manifold','Oxygen / air-fuel ratio sensors','Catalytic converter','Muffler & resonator'];
a+=title(fuel?'Air, fuel and ignition':'Exhaust aftertreatment',fuel?'Air is metered, fuel is injected, spark ignites the charge':'Follow gases through the manifold, sensors and catalyst');
for(let i=0;i<3;i++)a+=flow([[xs[i]+54,171],[xs[i+1]-54,171]],t*2,fuel?'#77caec':'#e6a37e',5);
for(let i=0;i<4;i++){const x=xs[i];let h=R(x-54,119,108,104,'url(#dark)',i===q?'#eac98a':'#a1bdb8',8);
if(i===0)h+=fuel?R(x-41,136,82,68,'url(#fins)'):P('M'+(x-42)+' 135 H'+(x-10)+' L'+(x+43)+' 171 M'+(x-42)+' 160 H'+(x-10)+' L'+(x+43)+' 171 M'+(x-42)+' 190 H'+(x-10)+' L'+(x+43)+' 171','none','#c0d0c7',5);
else if(i===1)h+=fuel?C(x,171,30)+L(x-20,171+20*Math.sin(t*6.28),x+20,171-20*Math.sin(t*6.28),'#f0c67d',5):R(x-9,140,18,57)+R(x-3,190,6,14,'#e2be7c');
else if(i===2)h+=fuel?R(x-7,129,14,35,'url(#copper)')+Array.from({length:10},(_,j)=>C(x+(j-4.5)*4*(u+.2),171+((j*9+u*48)%39),2,'#eac27d','none')).join(''):R(x-42,140,84,63,'url(#fins)');
else h+=fuel?C(x,175,28,'url(#fire)','none').replace('<circle','<circle opacity="'+(q===3&&!fault?1:.15)+'"'):P('M'+(x-43)+' 150 H'+(x+20)+' V170 H'+(x-20)+' V190 H'+(x+43),'none','#a9c1b8',5);
a+=G(names[i],h)+T(x,247,['Air filter','Throttle','Injector','Spark'][i]&&fuel?['Air filter','Throttle','Injector','Spark'][i]:['Manifold','Oxygen sensors','Catalyst','Muffler'][i],'#d6e5df',12)}
a+=meter(38,305,240,(q+u)/4,'Process progress',out);note=(fuel?['Filter removes dirt and air passes the intake.','Fuel injectors meter fuel under computer control.','The charge is compressed inside the cylinder.','Spark ignites the compressed mixture.']:['Combustion gases exit the cylinders.','Oxygen sensors report exhaust conditions.','Catalyst promotes reactions that reduce pollutants.','Muffler reduces exhaust sound.'])[q];faultNote=fuel?'Ignition fault example: the spark is absent. Fuel, compression and airflow can also cause a misfire.':'';
}
return {svg:a,out,stage:fault&&faultNote?'Fault example':states[id][q],note:fault&&faultNote?faultNote:note,steps:states[id],active:q,faultable:!!faultNames[id],faultName:faultNames[id]||''};
}
window.CAR_MOTION={draw,states,faultNames};
})();