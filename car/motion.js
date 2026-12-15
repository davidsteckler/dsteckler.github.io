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
const angle=t*4*Math.PI,px=360+42*Math.sin(angle),py=282-42*Math.cos(angle),piston=160-42*Math.cos(angle)+(42*42*Math.sin(angle)**2)/(2*120),top=piston-14,gas=['#67c5e9','#e9c27a','#f08c52','#a9b3b3'][q];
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

/* Detailed alternate models, alignment views and the remaining system animations. */
const extraStates={
'steering:main':['Toe-out','Approach straight','Straight','Toe-in'],
'steering:camber':['Negative camber','Less negative','Neutral','Positive camber'],
'steering:caster':['Negative caster','Near zero','Positive caster','More positive'],
'drive:cv':['Straight','Articulate','Maximum angle','Return'],
'drive:diff':['Straight','Entering turn','Turning','Exit turn'],
'brakes:wear':['New','Partial wear','Low friction layer','Near worn out'],
'suspension:joint':['Droop','Move upward','Compression','Return'],
'wheels:main':['Low pressure','Increasing','Reference point','Higher pressure'],
'wheels:balance':['Rotation 1','Rotation 2','Rotation 3','Rotation 4'],
'computer:main':['Sense','Calculate','Command','Feedback'],
'body:main':['Initial contact','Energy absorption','Deformation','End state']
};
function detailed(id,variant,pct,fault){
const key=id+':'+variant,steps=extraStates[key];if(!steps)return null;
const t=clamp(pct/100,0,1),q=Math.min(3,Math.floor(t*4));let a=bg,out='',note='',faultName='',faultNote='';
const axis=(x,y,X,Y)=>P('M'+x+' '+y+' L'+X+' '+Y,'none','#89a9a8',1.5).replace('<path','<path stroke-dasharray="5 5"');
const tread=(x,y,w,h)=>R(x-w/2,y-h/2,w,h,'url(#rubber)','#9db4b0',9)+Array.from({length:7},(_,i)=>L(x-w/2+3,y-h/2+10+i*(h-20)/6,x+w/2-3,y-h/2+10+i*(h-20)/6,'#667e7c',1.7)).join('');
if(id==='steering'){
const d=(t-.5)*18,cam=variant==='camber',caster=variant==='caster';
if(caster){
a+=title('Caster angle · side view','Steering axis tilt relative to vertical');
a+=L(80,303,646,303,'#8fa9a6',3)+wheel(360,213,88,t*80)+axis(360,65,360,307)+rotate(360,213,d,L(360,62,360,302,'#f3ce83',5)+C(360,95,8,'url(#copper)')+C(360,255,8,'url(#copper)'))+T(95,280,'FRONT')+T(627,280,'REAR')+T(483,95,'Steering axis','#f1ce87')+T(483,115,'Dashed = vertical','#a8c0be',11);
out=(d>=0?'+':'')+d.toFixed(1)+'°*';note='Positive caster tilts the top of the steering axis rearward, helping directional stability and return-to-center. The angle shown is exaggerated.';
}else if(cam){
a+=title('Camber angle · front view','Wheel tilt relative to vertical');
a+=R(222,111,276,124,'url(#dark)','#789a98',14)+L(140,307,580,307,'#8fa9a6',3)+L(181,206,539,206,'#a9bfba',8);
for(const [x,r] of [[184,d],[536,-d]])a+=axis(x,65,x,307)+rotate(x,206,r,tread(x,206,64,171)+L(x,112,x,297,'#f1cc85',2.5));
a+=T(360,84,'Vehicle centerline','#a7c0bc',11)+axis(360,93,360,285);
out=(d>=0?'+':'')+d.toFixed(1)+'°*';note='Negative camber means wheel tops tilt toward the car center. Positive camber means they tilt outward. Actual alignment angles are usually much smaller.';
}else{
a+=title('Toe angle · top view','Compare wheel direction with vehicle centerline');
a+=R(216,76,288,243,'url(#dark)','#789c98',22)+axis(360,61,360,334)+G('Rack and pinion',R(259,160,202,20,'url(#steel)')+C(360,169,9,'url(#copper)'))+G('Inner tie rod',L(259,170,185,155,'#c6d6cc',5)+L(461,170,535,155,'#c6d6cc',5));
for(const [x,r] of [[185,d],[535,-d]])a+=axis(x,63,x,204)+rotate(x,125,r,tread(x,125,53,112)+L(x,59,x,190,'#f1cb84',2.5))+tread(x,272,52,82);
a+=G('Outer tie rod end',C(185,155,8,'url(#copper)')+C(535,155,8,'url(#copper)'))+T(360,56,'FRONT ↑','#a6c0bc',11)+T(360,228,'Top view · front wheels exaggerated','#d3e3dc',11);
out=Math.abs(d)<.3?'Neutral':(d<0?'Toe-out ':'Toe-in ')+Math.abs(d).toFixed(1)+'°*';note='Toe measures whether the front edges of a wheel pair point inward or outward. Excess toe can scrub tires and alter steering feel.';
}
}else if(id==='drive'&&variant==='cv'){
const d=35*Math.sin(t*Math.PI),ang=d*Math.PI/180,x=460+122*Math.cos(ang),y=176+122*Math.sin(ang);
a+=title('CV axle · joint articulation','Torque passes through an angled joint while the wheel steers');
a+=G('CV axle & joints',R(82,161,378,30,'url(#steel)')+C(147,176,44,'url(#dark)')+C(460,176,49,'url(#dark)')+L(460,176,x,y,'#9bb1ad',25)+C(460,176,31,'url(#steel)')+Array.from({length:6},(_,i)=>rotate(460,176,i*60+t*360,C(460,152,7,'url(#copper)'))).join('')+C(460,176,13,'#294448'));
a+=G('CV boot',P('M357 135 L372 144 387 135 402 144 417 135 431 144 V208 L417 217 402 208 387 217 372 208 357 217 Z','#344d4f','#a6bcb2',2))+ar(30,176,80,176)+call('CV boot',392,137,310,94,true)+call('CV axle & joints',460,128,519,91);
a+=meter(32,311,220,d/35,'Articulation',d.toFixed(0)+'°*');out=d.toFixed(0)+'°*';note='The inner and outer joints accommodate suspension and steering motion while transmitting torque. The flexible boot retains grease and excludes grit.';
}else if(id==='drive'&&variant==='diff'){
const turn=Math.sin(t*Math.PI),inner=60-35*turn,outer=60+35*turn;
a+=title('Open differential · turning','The outer wheel travels farther than the inner wheel');
a+=L(112,180,608,180,'#b8cdc4',18)+G('Differential',C(360,180,64,'url(#dark)')+gear(360,180,51,24,t*440)+gear(360,180,20,12,-t*680)+C(360,180,9,'url(#copper)'))+wheel(108,180,62,t*inner*5)+wheel(612,180,62,t*outer*5)+ar(360,75,360,115);
a+=T(108,267,'Inner wheel')+T(612,267,'Outer wheel')+meter(35,310,200,inner/100,'Wheel speed*',inner.toFixed(0)+' rpm')+meter(485,310,200,outer/100,'Wheel speed*',outer.toFixed(0)+' rpm');
out='Δ '+Math.round(outer-inner)+' rpm*';note='An open differential lets driven wheels rotate at different speeds while transmitting torque. Wheel speeds shown are illustrative, with the average held constant.';
}else if(id==='brakes'&&variant==='wear'){
const mm=12-11.5*t,w=mm*4;
a+=title('Brake wear · measured friction layer','The metal backing plate is not part of pad thickness');
a+=G('Brake rotors / discs',R(348,62,24,237,'url(#steel)','#d0e0d7',2)+L(355,69,355,291,'#768e90',2)+L(365,69,365,291,'#768e90',2));
a+=G('Brake pads',R(348-w,111,w,137,'url(#copper)','#e8c799',2)+R(372,111,w,137,'url(#copper)','#e8c799',2)+R(334-w,111,14,137,'url(#steel)')+R(372+w,111,14,137,'url(#steel)'));
a+=L(348-w,95,348,95,'#f2cb84',2)+L(348-w,87,348-w,103,'#f2cb84',2)+L(348,87,348,103,'#f2cb84',2)+T(335-w/2,80,mm.toFixed(1)+' mm*','#f3ce83',13)+call('Brake pads',348-w/2,180,190,205,true)+call('Brake rotors / discs',372,253,511,260)+meter(32,320,230,mm/12,'Remaining material',mm.toFixed(1)+' mm*',mm<3?'#e38f6c':'#87d6b4');
out=mm.toFixed(1)+' mm*';note='Slide through illustrative wear. Pads have a steel backing plate and a consumable friction layer. Measure both inner and outer pads; service limits vary by car.';
}else if(id==='suspension'&&variant==='joint'){
const d=22*Math.sin(t*2*Math.PI),jx=190+300*Math.cos(d*Math.PI/180),jy=183+300*Math.sin(d*Math.PI/180);
a+=title('Control arm · bushing and ball joint','Pivoting connections locate the wheel as suspension moves');
a+=G('Subframe / crossmember',R(114,121,112,125,'url(#dark)'))+G('Control arm bushing',C(190,183,38,'url(#steel)')+C(190,183,28,'#688b80')+C(190,183,12,'#253d43'));
a+=G('Control arm',P('M190 169 L'+jx+' '+(jy-18)+' L'+jx+' '+(jy+18)+' L190 197 Z','url(#steel)','#c6d6cb',2))+G('Ball joint',C(jx,jy,33,'url(#dark)')+C(jx,jy,19,'url(#copper)')+L(jx,jy-15,jx,jy-62,'#c3d3ca',12))+call('Control arm bushing',190,148,125,72,true)+call('Ball joint',jx,jy-16,560,93)+meter(35,320,225,Math.abs(d)/22,'Arm travel',d.toFixed(0)+'°*');
out=d.toFixed(0)+'°*';note='The rubber bushing permits controlled movement; the ball joint pivots between the arm and knuckle. Excess free play is different from normal articulation.';
}else if(id==='wheels'&&variant==='balance'){
const a1=t*Math.PI*2,angle=t*360,dx=360+Math.sin(a1)*123,dy=183-Math.cos(a1)*123,amp=fault?1:.15;
a+=title('Wheel balance · rotating mass','Uneven mass produces a force that changes direction every turn');
a+=G('Wheel / rim',wheel(360+amp*Math.sin(a1)*8,183+amp*Math.cos(a1)*8,106,angle))+rotate(360,183,angle,R(345,79,30,13,'url(#red)','#f3b49a',2)+(!fault?R(347,275,26,12,'#8bd4b0','#b1e2c5',2):''))+ar(360,183,dx,dy)+T(110,95,'Heavy spot','#f0b390')+T(585,95,fault?'Weight missing':'Correction weight','#a1e0bf')+meter(32,320,240,amp,'Illustrative vibration',fault?'Higher':'Reduced',fault?'#e59b72':'#87d6b4');
faultName='Unbalanced wheel';faultNote='An unbalanced wheel produces rotating force. A wheel-balancing machine measures where correction weights are needed.';out=angle.toFixed(0)+'°';note='Correction weights oppose uneven mass distribution. Balancing and alignment are separate services.';
}else if(id==='wheels'){
const psi=20+t*24,flat=(44-psi)*1.2,bottom=293-flat*.22;
a+=title('Tire cross-section · air and structure','Pressure supports the load and changes deformation');
a+=G('Tire sidewall',P('M240 91 Q191 136 199 216 Q211 '+bottom+' 268 '+bottom+' H452 Q509 '+bottom+' 521 216 Q529 136 480 91 Z','url(#rubber)','#9bb1ad',3))+G('Wheel / rim',R(263,103,194,118,'url(#steel)','#b9ccc3',10)+R(284,124,152,78,'#263f46','#c1d3c9',7))+G('Tire bead',C(263,113,8,'url(#copper)')+C(457,113,8,'url(#copper)')+C(263,211,8,'url(#copper)')+C(457,211,8,'url(#copper)'))+G('Tire tread',P('M244 88 H476 M267 '+bottom+' H453','none','#b8c8bd',7))+L(134,302,586,302,'#92a9a5',3)+L(280-flat,302,440+flat,302,'#f2cd85',5)+call('Tire sidewall',209,172,125,151,true)+call('Wheel / rim',457,163,545,153)+call('Tire bead',457,211,546,221)+meter(32,326,220,(psi-20)/24,'Illustrative pressure',psi.toFixed(0)+' psi*');
out=psi.toFixed(0)+' psi*';note='Pressure supports vehicle load; the contact patch changes with pressure, load and tire construction. Use the actual door-jamb placard, not this illustrative slider.';
}else if(id==='computer'){
const names=['Mass airflow sensor (MAF)','ECU / PCM','Fuel rail & injectors'],xs=[125,360,595];
a+=title('Feedback control · sensor to actuator','The ECU uses measured data to command physical changes');
for(let i=0;i<2;i++)a+=flow([[xs[i]+80,171],[xs[i+1]-80,171]],t*2,'#82d3b4',6);
names.forEach((n,i)=>{let x=xs[i];a+=G(n,R(x-80,107,160,126,'url(#dark)',i===Math.min(q,2)?'#f1cb83':'#88aaa7',9)+(i===0?P('M'+(x-55)+' 171 h17 l8 -30 12 60 14 -30 h59','none','#82d3eb',3):i===1?R(x-36,139,72,65,'#476c73','#b9d4ca',4)+Array.from({length:7},(_,j)=>L(x-46,144+j*9,x-36,144+j*9,'#d0b783',2)+L(x+36,144+j*9,x+46,144+j*9,'#d0b783',2)).join(''):R(x-11,133,22,38,'url(#copper)')+Array.from({length:10},(_,j)=>C(x+(j-4.5)*4,178+(j*11+t*30)%35,2,'#f3cc83','none')).join(''))+T(x,253,['Sensor','ECU','Actuator'][i],'#e3ebe4',14))});
a+=flow([[595,233],[595,298],[125,298],[125,233]],t,'#7ca8d7',9)+T(360,288,'Feedback','#bdd2da',11);out=steps[q];note=['Sensor measures a physical condition.','The module compares the measurement to a target.','The computer commands an actuator.','The resulting condition is measured again.'][q];
}else{
const crush=110*t;
a+=title('Body structure · crash energy management','Schematic load path, not a crash-test simulation');
a+=G('Unibody / frame',R(210,112,300,152,'url(#dark)','#a6c5ba',20)+R(231,133,258,110,'#132e34','#a5c4b8',15)+L(246,242,476,133,'#8fb3a7',5)+L(246,133,476,242,'#8fb3a7',5));
a+=G('Crumple zones',P('M'+(45+crush)+' 135 H210 V240 H'+(45+crush)+' Z','#96694d','#e8bc85',2)+P('M510 135 H650 V240 H510 Z','#96694d','#e8bc85',2)+Array.from({length:5},(_,i)=>L(45+crush+(210-45-crush)*i/5,135,45+crush+(210-45-crush)*(i+1)/5,240,'#f0c58a',2)).join(''))+G('Bumper cover & reinforcement',R(34+crush,123,19,129,'url(#steel)'))+ar(12+crush,188,34+crush,188)+T(360,186,'Passenger cell','#e0eae1',17)+T(580,186,'Rear zone','#f0c58a',12)+meter(32,320,220,t,'Illustrative deformation',Math.round(t*100)+'%*','#edab76');out=Math.round(t*100)+'%*';note='Front and rear structures deform to absorb energy while the passenger cell is designed to retain space. This animation is conceptual, not a structural repair guide.';
}
return {svg:a,out,stage:steps[q],note:fault&&faultNote?faultNote:note,steps,active:q,faultable:!!faultName,faultName};
}
const originalDraw=draw;
window.CAR_MOTION={draw:(id,variant,pct,fault)=>detailed(id,variant,pct,fault)||originalDraw(id,variant,pct,fault),states,faultNames,extraStates};

})();