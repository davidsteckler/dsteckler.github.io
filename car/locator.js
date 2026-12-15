/* Part locator: original educational cutaways. Locations represent common layouts, not service illustrations. */
(function(){
'use strict';
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(x,y,w,h,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>';
const C=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const E=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"/>';
const P=d=>'<path d="'+d+'"/>';
const L=(x,y,X,Y)=>P('M'+x+' '+y+' L'+X+' '+Y);
const T=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" class="loc-label">'+e(s)+'</text>';
const spring=(x,y,h,w=18)=>P('M'+x+' '+y+Array.from({length:12},(_,i)=>' L'+(x+(i%2?w:-w))+' '+(y+(i+1)*h/12)).join(''));
const tire=(x,y,r=42)=>C(x,y,r)+C(x,y,r*.68)+C(x,y,r*.25);
const zig=(x,y,w,h)=>P('M'+x+' '+y+Array.from({length:10},(_,i)=>' L'+(x+(i+1)*w/10)+' '+(y+(i%2?h:0))).join(''));
const box=(x,y,w,h)=>R(x,y,w,h,4);
const rec=(zone,x,y,shape,where)=>({zone,x,y,shape,where});
const diagrams={};
function add(id,title,base,entries){diagrams[id]={title,base,entries}}
/* Each row describes the specific selected geometry, its callout anchor, and physical location. */
add('engine','Engine cutaway · cylinder, timing drive and crankcase',
R(157,58,277,210,14)+R(194,92,72,94)+R(317,92,72,94)+L(174,192,417,192)+R(175,230,245,36)+T(229,113,'Cylinder 1')+T(354,113,'Cylinder 2')+T(296,284,'CRANKCASE')+T(492,56,'TIMING END')+T(104,234,'GEARBOX END'),
[
rec('engine',287,156,P('M166 83 H429 V216 H166 Z')+R(194,95,72,90)+R(317,95,72,90),'The main engine casting under the cylinder head, surrounding the cylinders and crankcase.'),
rec('engine',290,69,R(158,49,276,39,4),'Bolted to the top of the block; contains the valve ports and combustion chambers.'),
rec('engine',290,89,R(158,86,276,5,1),'Thin sealing layer directly between cylinder head and engine block.'),
rec('engine',229,144,R(200,127,59,30,3)+R(323,146,59,30,3),'Inside each cylinder, above the connecting rod.'),
rec('engine',228,130,L(200,128,259,128)+L(200,134,259,134)+L(323,147,382,147)+L(323,153,382,153),'Grooves around the upper outside edge of each piston, against the cylinder wall.'),
rec('engine',229,188,P('M229 155 L247 214 L237 219 L219 157 Z')+P('M352 175 L365 214 L355 219 L342 176 Z'),'Between the underside of each piston and an offset crankshaft journal.'),
rec('engine',294,219,L(174,218,421,218)+C(242,218,19)+C(360,218,19)+C(297,218,9),'Low inside the engine block; runs the length of the crankcase.'),
rec('engine',241,219,E(242,218,21,10)+E(297,218,14,8)+E(360,218,21,10),'Thin shells around crankshaft journals and connecting-rod big ends, inside the crankcase.'),
rec('engine',292,54,L(177,54,413,54)+E(219,54,12,7)+E(353,54,12,7),'Across the cylinder head on this overhead-cam layout; some engines have a cam inside the block.'),
rec('engine',214,97,P('M209 61 V98 H199 M247 61 V98 H257 M332 61 V98 H322 M370 61 V98 H380'),'At the top of each cylinder, between the intake/exhaust ports and combustion chamber.'),
rec('engine',216,75,spring(209,61,26,6)+spring(247,61,26,6)+spring(332,61,26,6)+spring(370,61,26,6),'Around valve stems under the camshaft or rocker arms in the cylinder head.'),
rec('engine',480,140,P('M451 60 Q482 33 512 60 L502 218 Q479 244 454 218 Z')+C(482,60,22)+C(478,218,18),'At one end of the engine, behind a timing cover, linking camshaft and crankshaft on belt-driven engines.'),
rec('engine',480,147,P('M451 60 Q482 33 512 60 L502 218 Q479 244 454 218 Z')+L(514,85,504,185),'Behind the timing cover on chain-driven engines; alternative to a timing belt.'),
rec('engine',480,61,C(482,60,22)+C(482,60,12),'Often built into the camshaft sprocket at the timing end, with an oil control solenoid nearby.'),
rec('engine',294,37,R(156,25,280,24,12)+L(157,49,435,49),'The removable top cover on the cylinder head, with a sealing gasket around its edge.'),
rec('engine',141,199,R(103,190,54,25)+R(434,190,54,25),'Rubber or hydraulic supports between the engine and body/subframe; multiple mounts vary by layout.'),
rec('engine',128,217,E(129,218,13,43)+E(129,218,6,23),'At the transmission end of the crankshaft, inside the bellhousing.'),
rec('engine',525,218,E(525,218,12,28)+E(525,218,5,13),'On the exposed accessory-drive end of the crankshaft, outside the timing cover.')
]);
add('fuel','Engine bay and fuel delivery · simplified plan view',
R(237,74,188,158,12)+R(260,100,144,92)+T(330,92,'ENGINE')+R(464,193,126,72,9)+T(527,282,'REAR OF CAR')+T(84,282,'FRONT AIR INLET')+P('M68 65 H548 V265')+T(325,30,'AIR PATH → ENGINE'),
[
rec('engine',70,80,R(29,49,83,62,8)+zig(42,60,57,36),'Inside the airbox near the engine bay’s outside air intake.'),
rec('engine',202,112,P('M112 80 H237 V130 H278 M237 130 V175 H278 M237 130 V145 H278'),'Between airbox/throttle and cylinder-head intake ports.'),
rec('engine',128,80,R(116,65,24,30),'In the intake duct just downstream of the air filter on MAF-equipped engines.'),
rec('engine',251,149,R(243,139,17,20),'Mounted to the intake manifold or connected to it by a short vacuum passage.'),
rec('engine',197,80,C(197,80,20)+L(183,66,211,94),'At the entrance to the intake manifold, downstream of the intake duct.'),
rec('rear',550,232,R(464,193,126,72,9)+P('M579 211 L606 177 H620'),'The fuel tank is usually beneath the rear seat or rear floor; filler neck runs to the body-side fuel door.'),
rec('rear',515,224,C(515,224,19)+L(515,205,515,190),'Usually inside the fuel tank as part of a pump module; direct injection may add a pump at the engine.'),
rec('floor',455,231,R(433,221,38,20),'Often on the in-tank pump module or in the fuel supply line between tank and engine.'),
rec('engine',405,118,C(405,118,12),'On or near the fuel rail on some engines; many returnless systems regulate pressure at the tank or electronically.'),
rec('engine',337,116,R(276,108,119,10,2)+[285,316,347,378].map(x=>R(x,118,8,21,2)).join('')+P('M395 113 H448 V224 H464'),'Rail runs along the cylinder head; injectors enter intake ports or combustion chambers.'),
rec('engine',337,161,[285,316,347,378].map(x=>R(x,154,6,21,1)).join(''),'Threaded into the cylinder head, typically one per cylinder on gasoline engines.'),
rec('engine',337,149,[280,311,342,373].map(x=>R(x,141,16,13,2)).join(''),'Usually directly atop spark plugs beneath an engine cover, or connected through plug wires.'),
rec('engine',398,220,R(392,209,13,21),'Near the crankshaft tone wheel at the block, crank pulley or transmission bellhousing.'),
rec('engine',414,100,R(405,90,16,16),'Near a camshaft end or tone wheel on the cylinder head.'),
rec('engine',332,196,C(332,196,10),'Bolted to the engine block or cylinder head where it can detect combustion vibration.'),
rec('engine',267,96,R(258,85,20,12)+P('M268 85 V60 H236 V80'),'On the valve cover or intake manifold, often integrated with the oil separator.'),
rec('engine',434,161,C(433,160,25)+C(433,160,11)+P('M452 143 L472 129'),'Attached to the exhaust manifold or near the engine exhaust outlet on turbocharged vehicles.'),
rec('nose',80,226,R(29,205,105,41,3)+[42,57,72,87,102,117].map(x=>L(x,209,x,242)).join('')+P('M134 225 H165 V175 H237'),'Typically at the front bumper/radiator area; sometimes on top of the engine.'),
rec('engine',474,160,R(461,150,27,21)+L(461,161,450,167),'Mounted on or near the turbocharger, linked to a wastegate or variable-vane mechanism.'),
rec('engine',337,184,[286,317,348,379].map(x=>R(x,178,6,16,1)).join(''),'Threaded into the diesel cylinder head near each combustion chamber; alternative to spark plugs.')
]);
add('cooling','Cooling loop and lubrication · engine side',
R(235,61,205,157,10)+R(258,83,158,109)+T(336,115,'ENGINE')+R(65,65,52,165)+T(91,50,'RADIATOR')+T(336,290,'OIL SUMP')+T(528,50,'CABIN / FIREWALL'),
[
rec('nose',91,145,R(65,65,52,165,4)+Array.from({length:11},(_,i)=>L(71,77+i*14,111,77+i*14)).join(''),'At the front of the engine bay, behind the grille; large heat exchanger.'),
rec('engine',217,189,C(217,189,25)+C(217,189,10),'Bolted to the engine or located in an external electric coolant-pump assembly.'),
rec('engine',241,88,C(241,88,14)+L(230,88,252,88),'Inside a coolant outlet/inlet housing where a large radiator hose meets the engine.'),
rec('engine',161,62,R(137,37,50,46,9)+L(143,65,181,65),'Usually a translucent tank in the engine bay, connected to the coolant circuit.'),
rec('nose',91,65,R(77,54,28,10,3),'On the radiator filler neck or on the pressurized expansion reservoir, depending on layout.'),
rec('engine',170,88,P('M117 85 H227 M117 209 H191 L200 189 M430 91 H506 V114 M506 157 H430'),'Flexible pipes between radiator, pump, engine, reservoir and heater core.'),
rec('nose',138,147,C(142,147,31)+P('M142 147 Q104 112 135 119 L142 147 Q180 110 170 143 L142 147 Q181 184 149 176 L142 147 Q105 185 114 149 Z')+R(145,238,25,18),'Mounted immediately behind or in front of radiator; relay/control often in fuse box.'),
rec('engine',260,88,R(252,79,16,17,2),'Threaded into a coolant passage, commonly near thermostat housing or cylinder head.'),
rec('dash',529,137,R(505,114,49,43)+[514,523,532,541].map(x=>L(x,118,x,153)).join(''),'Behind the dashboard in the HVAC housing; two coolant hoses pass through the firewall.'),
rec('engine',337,249,P('M263 240 H410 V260 H263 Z'),'Oil collects in the pan beneath the crankshaft and circulates through internal passages.'),
rec('engine',269,217,C(269,217,15)+P('M269 232 V251 H288'),'Inside the lower engine or front cover, connected to the pickup tube in the sump.'),
rec('engine',447,186,R(434,169,29,43,7),'Screwed onto the engine or seated in a cartridge housing, often on the side or lower block.'),
rec('engine',335,248,P('M244 218 H430 L410 266 H263 Z')+C(409,261,5),'Bolted under the engine block; the drain plug is in a low section of the pan.'),
rec('engine',419,155,R(412,146,17,18),'Threaded into a pressurized oil gallery on the block, head or filter housing.'),
rec('engine',478,202,R(465,180,27,43)+[471,478,485].map(x=>L(x,184,x,220)).join(''),'Often at the oil filter housing, or a remote heat exchanger connected by oil lines.'),
rec('engine',205,143,P('M194 73 Q166 116 192 187 Q215 230 242 207 L252 140 Q248 80 225 73 Z'),'Outside the engine on its accessory-drive end, around crank and accessory pulleys.'),
rec('engine',195,126,C(194,126,14)+C(224,143,13),'At the accessory belt path; tensioner pivots against belt and idlers guide it.')
]);
add('drive','Powertrain and axle · longitudinal example with alternate gearboxes',
R(31,90,100,100,12)+T(81,140,'ENGINE')+R(135,96,196,96,14)+T(233,84,'GEARBOX')+R(349,117,35,50)+P('M384 142 H502')+T(438,130,'DRIVESHAFT')+tire(540,62,31)+tire(540,241,31)+T(591,150,'AXLE')+R(135,236,208,46)+T(239,228,'ALTERNATE MANUAL / CVT'),
[
rec('engine',233,144,R(167,109,153,72,8)+[193,229,266,302].map(x=>C(x,144,13)).join(''),'Bolted to the engine at the bellhousing; this cutaway shows a longitudinal automatic.'),
rec('engine',191,259,R(144,242,91,34)+C(167,259,10)+C(193,259,10)+L(149,259,230,259),'An alternative gearbox bolted to the engine, not an additional transmission.'),
rec('engine',286,259,R(242,242,94,34)+C(261,259,11)+C(317,259,13)+P('M261 248 H317 M261 270 H317'),'An alternative transmission behind or beside the engine; this inset shows pulley-type CVT geometry.'),
rec('engine',151,145,C(152,145,27)+C(152,145,15),'Inside automatic transmission bellhousing, directly between flexplate and transmission input.'),
rec('engine',149,258,R(143,244,9,30)+R(153,244,6,30),'Inside manual-transmission bellhousing between engine flywheel and input shaft (manual inset).'),
rec('dash',116,253,R(87,241,21,14)+R(115,250,17,16)+P('M108 248 H123 V250'),'Master near the clutch pedal/firewall; slave at the bellhousing or concentric around input shaft.'),
rec('engine',242,180,R(180,171,125,13)+R(211,175,36,6),'Inside the transmission case; filter often above the fluid pan in automatics.'),
rec('engine',239,163,R(190,154,100,14)+[205,226,247,268].map(x=>R(x,149,8,11)).join(''),'Usually inside the automatic transmission case above the pan, or in a mechatronic assembly.'),
rec('engine',300,102,R(280,88,37,23),'On or inside the gearbox, or elsewhere in the engine bay/cabin depending on vehicle.'),
rec('rear',540,142,C(540,142,35)+C(540,142,17)+L(540,106,540,178),'Between driven wheels; integrated into a front transaxle on many FWD vehicles, rear housing shown here.'),
rec('floor',366,142,R(349,117,35,50)+C(367,142,13),'Bolted to or near transmission on AWD/4WD vehicles, or integrated into a transaxle.'),
rec('floor',440,142,R(384,136,118,12)+C(386,142,9)+C(502,142,9),'Runs along the underside from transmission/transfer case to driven differential on RWD/AWD layouts.'),
rec('rear',540,96,L(540,106,540,74)+C(540,99,10)+L(540,178,540,209)+C(540,186,10),'Across the vehicle from differential to driven wheel hubs, commonly on independent suspension.'),
rec('rearwheel',540,194,P('M528 184 l24 3 -24 4 24 4 -24 4 24 4 -24 3 Z'),'Flexible bellows around the inner or outer CV joint on a driven axle.'),
rec('rear',540,177,E(540,178,14,5)+E(540,106,14,5),'At the point where an axle shaft exits the transmission or differential housing.'),
rec('rearwheel',540,241,C(540,241,15)+C(540,241,8),'Centered inside the wheel assembly, between axle/knuckle and wheel mounting flange.'),
rec('engine',265,205,R(235,194,59,22,4),'Between transmission case and body/subframe; supports the powertrain.')
]);
add('brakes','Hydraulic system · front disc and alternate rear drum',
R(26,93,35,91)+T(43,82,'PEDAL')+P('M61 130 H247 V71 H479 V110 M247 130 V247 H479 V225')+T(247,55,'HYDRAULIC LINES')+C(480,159,76)+C(480,159,29)+T(480,257,'DISC BRAKE')+C(355,245,32)+T(355,294,'DRUM OPTION'),
[
rec('frontwheel',424,159,P('M419 122 Q402 159 419 197 L435 187 Q425 159 435 132 Z')+P('M525 132 Q535 159 525 187 L541 197 Q558 159 541 122 Z'),'On either face of the rotor inside the brake caliper, behind the wheel.'),
rec('frontwheel',480,159,C(480,159,70)+C(480,159,36),'A circular disc bolted or clamped to the hub behind the wheel, between the pads.'),
rec('frontwheel',422,159,P('M416 107 H446 V123 H430 V195 H446 V212 H416 Q390 160 416 107 Z'),'Wraps around the outer edge of the rotor, mounted to the knuckle/bracket.'),
rec('frontwheel',438,112,C(439,112,7)+C(439,205,7)+L(439,112,439,128)+L(439,190,439,205),'At the caliper bracket, letting a floating caliper slide across the rotor.'),
rec('engine',143,130,R(113,114,65,33)+R(126,96,38,19),'In the engine bay at the firewall, bolted to the brake booster on many vehicles.'),
rec('dash',91,130,C(91,130,28)+C(91,130,16),'Between pedal and master cylinder at the firewall, or integrated into an electronic brake unit.'),
rec('engine',145,105,R(126,96,38,19)+P('M130 106 H160'),'In the reservoir above the master cylinder and throughout the closed hydraulic lines.'),
rec('floor',289,71,P('M178 130 H247 V71 H479 V110 M247 130 V247 H479 V225'),'Rigid lines run underneath the vehicle; flexible hoses connect to each moving wheel brake.'),
rec('frontwheel',481,159,C(480,159,34)+C(480,159,27)+R(512,144,16,10),'At each wheel hub/knuckle near a magnetic encoder or toothed ring.'),
rec('engine',247,130,R(215,103,64,53)+[228,246,264].map(x=>C(x,118,5)+C(x,139,5)).join(''),'Usually in the engine bay between master cylinder and wheel brake lines; includes valves and pump.'),
rec('rearwheel',377,245,P('M300 205 H355 V232 L377 245')+R(295,194,12,26),'Rear-wheel brake mechanism, operated by a cable or electric actuator; switch/lever in cabin.'),
rec('rearwheel',355,245,C(355,245,32)+P('M342 220 Q321 245 342 270 M368 220 Q389 245 368 270'),'Inside a rear brake drum on drum-equipped vehicles; alternative to a rear disc setup.'),
rec('dash',52,110,R(47,101,13,18),'Mounted at the brake pedal pivot or pedal travel sensor assembly under the dashboard.')
]);
add('steering','Steering linkage · top view with alignment insets',
R(181,63,264,177,14)+T(313,52,'FRONT AXLE / TOP VIEW')+R(88,64,45,90,9)+R(493,64,45,90,9)+R(88,189,45,75,9)+R(493,189,45,75,9)+P('M112 109 H514')+T(312,175,'RACK')+T(312,285,'FRONT OF VEHICLE ↑'),
[
rec('dash',315,234,C(314,235,29)+L(314,206,314,126),'Steering wheel in the cabin; column passes through the firewall toward rack or steering gear.'),
rec('engine',312,110,R(212,96,202,27)+C(314,110,12),'Across the front subframe near the axle line, attached to the body/subframe.'),
rec('frontwheel',177,110,L(135,110,212,110)+L(414,110,491,110)+R(190,103,19,14)+R(418,103,19,14),'Between the rack ends and outer tie rod ends, under protective rack bellows.'),
rec('frontwheel',134,110,C(134,110,11)+C(492,110,11)+L(134,110,164,110)+L(462,110,492,110),'Outboard tip of each steering tie rod, joined to the steering knuckle near the wheel.'),
rec('frontwheel',112,109,R(102,94,29,30)+R(497,94,29,30),'At each front wheel, surrounding the hub and linking steering and suspension joints.'),
rec('engine',355,139,C(355,139,21)+R(338,117,34,13),'Integrated into rack or steering column on EPS-equipped vehicles.'),
rec('engine',247,154,C(246,155,18)+R(221,180,48,23)+P('M246 137 V123 M246 180 V173'),'Belt-driven or electric hydraulic pump in engine bay; reservoir and hoses connect to hydraulic rack.'),
rec('frontwheel',112,65,P('M95 58 L125 160 M523 58 L493 160')+P('M112 51 V165 M508 51 V165'),'An angle of the front or rear wheels viewed from above; compare each wheel direction to the vehicle centerline.'),
rec('frontwheel',110,218,P('M90 180 L133 263 M94 263 L124 180')+L(112,180,112,265),'An angle measured at the wheel from the front; the lower inset indicates tilt relative to vertical, not a separate part.'),
rec('frontwheel',514,220,P('M497 181 L527 262 M515 180 V265')+C(515,224,20),'Steering-axis tilt viewed from the side of the front wheel; the lower inset shows an illustrative axis.'),
rec('frontwheel',310,105,P('M74 52 H552 V274 H74 Z')+L(313,52,313,274),'A measurement of wheel geometry at all four wheels, not a component; settings may include toe, camber and caster.')
]);
add('suspension','Suspension · front corner cutaway and rear link inset',
R(90,39,382,24,5)+T(282,29,'BODY / STRUT TOWER')+C(426,200,65)+C(426,200,30)+P('M65 270 H563')+T(426,285,'WHEEL / ROAD')+T(105,196,'SUBFRAME')+R(493,62,115,82)+T(550,52,'REAR INSET'),
[
rec('frontwheel',392,119,R(376,62,32,112)+R(386,165,12,39)+spring(392,74,80,32),'Structural suspension member between upper body mount and steering knuckle on strut-type suspension.'),
rec('frontwheel',392,142,R(382,91,20,78)+R(389,65,6,44)+R(389,169,6,30),'Inside a strut or separate between body and suspension arm/axle; controls movement.'),
rec('frontwheel',392,117,spring(392,73,85,32)+L(356,73,428,73)+L(356,158,428,158),'Coiled around the strut in this layout; other designs mount spring separately between body and arm.'),
rec('frontwheel',392,62,R(357,51,70,19)+E(392,61,17,8),'At the top of the strut where it attaches to the body/strut tower.'),
rec('frontwheel',269,220,P('M142 209 L406 233 L252 257 Z'),'Runs from chassis/subframe pivots to the wheel knuckle’s ball joint.'),
rec('frontwheel',157,212,C(157,212,19)+C(157,212,8)+C(249,252,13),'At the inner end(s) of the control arm, where it bolts to the subframe.'),
rec('frontwheel',406,233,C(406,233,14)+P('M406 219 V207'),'At the outer end of a control arm, pivoting into the steering knuckle.'),
rec('frontwheel',251,180,P('M75 180 H294 Q311 180 327 191 L354 205'),'Runs across the chassis between left/right suspension, with end links at the wheels.'),
rec('frontwheel',354,187,L(354,205,354,149)+C(354,205,7)+C(354,149,7),'Short linkage from anti-roll bar end to strut or control arm near each wheel.'),
rec('frontwheel',179,180,R(166,168,26,25)+R(236,168,26,25),'Rubber supports around the anti-roll bar where it bolts to the chassis.'),
rec('floor',120,222,R(72,202,102,49)+R(76,188,91,16),'Large structural carrier attached beneath body, supporting control arms, steering and sometimes powertrain.'),
rec('rearwheel',547,101,P('M507 78 L590 126 M507 126 L590 90 M514 139 L590 126')+C(590,126,9),'Rear suspension links connect wheel carrier to rear subframe/body; arrangement varies.'),
rec('frontwheel',392,88,R(383,78,18,23)+P('M378 104 H406 L378 110 H406 L378 116 H406 L378 122 H406'),'On the damper shaft under the spring/mount, protecting the shaft and limiting compression.'),
rec('rearwheel',548,82,R(530,65,32,35,9)+R(526,71,40,9)+R(526,86,40,9)+R(572,65,29,18),'Air spring between body and suspension on equipped cars; remote compressor often beneath vehicle or in rear compartment.')
]);
add('wheels','Wheel and tire · face, cross-section and vehicle inset',
C(169,145,112)+C(169,145,77)+C(169,145,30)+T(169,29,'WHEEL FACE')+R(348,62,140,177,26)+R(371,95,94,111,8)+T(417,48,'CROSS-SECTION')+T(417,264,'ROAD')+L(328,250,508,250)+R(523,99,82,100,8)+T(564,89,'CAR INSET'),
[
rec('frontwheel',417,232,R(359,221,116,18,4)+[370,389,408,427,446,465].map(x=>L(x,221,x,239)).join(''),'Outer rubber surface that touches the road, around the tire circumference.'),
rec('frontwheel',352,150,P('M371 95 Q335 108 349 176 L371 206 M465 95 Q499 108 485 176 L465 206'),'Flexible sidewalls between tread and bead; lettering is molded onto the outer sidewall.'),
rec('frontwheel',375,199,C(373,102,7)+C(465,102,7)+C(373,199,7)+C(465,199,7),'Inner tire edges seated against the rim flange; seals and anchors the tire to the wheel.'),
rec('frontwheel',169,145,C(169,145,77)+C(169,145,64)+R(371,95,94,111,8),'Metal wheel inside tire; its center bolts to the hub and its rim supports the tire beads.'),
rec('frontwheel',224,92,P('M222 91 L237 76 L244 81 L229 98 Z'),'Small inflation valve protruding through the wheel rim.'),
rec('frontwheel',219,105,R(206,99,22,15)+L(222,100,237,82),'On the inside of rim, often attached to valve stem in direct systems; indirect systems use ABS sensors.'),
rec('frontwheel',169,145,[0,1,2,3,4].map(i=>C(169+Math.cos(i*1.256)*19,145+Math.sin(i*1.256)*19,5)).join(''),'Fasteners on the center hub flange that clamp the wheel against the hub.'),
rec('frontwheel',239,155,R(237,143,11,23,2)+R(100,83,20,9,2),'Balance correction weights attach to the wheel rim; balancing measures rotating mass distribution.'),
rec('frontwheel',565,148,P('M532 106 L594 191 M594 106 L532 191 M532 106 L532 191 M594 106 L594 191')+R(526,103,12,21)+R(590,103,12,21)+R(526,174,12,21)+R(590,174,12,21),'A service that moves wheels between axle positions where fitment permits, shown in the car inset.'),
rec('frontwheel',418,155,E(418,155,39,46)+L(418,155,418,112)+L(418,155,449,177)+L(418,155,388,177),'Air pressure is inside the sealed cavity between the tire and rim; measured through valve stem.'),
rec('rear',565,171,C(565,170,23)+C(565,170,12),'Often beneath the cargo floor or attached under rear body; some vehicles use an inflator kit instead.'),
rec('frontwheel',169,62,P('M86 66 Q169 3 252 66')+P('M89 74 Q169 14 249 74')+T(169,56,'205/55 R16'),'Molded size, load, speed and date markings are on the sidewall; consult the placard for approved fitment.')
]);
add('electrical','Starting / charging · engine bay and cabin circuits',
R(24,61,140,99,8)+T(94,49,'BATTERY')+R(256,65,178,160,14)+T(345,59,'ENGINE')+R(477,64,115,166,9)+T(535,50,'DASH / CABIN')+P('M94 160 V258 H535 V230 M94 61 V33 H345 V65 M164 110 H256 M434 110 H477'),
[
rec('engine',94,111,R(24,61,140,99,8)+L(40,105,68,105)+L(54,91,54,119)+L(119,105,147,105),'Typically in engine bay, sometimes under a seat or in the trunk.'),
rec('engine',94,61,R(42,51,23,12)+R(120,51,23,12)+P('M131 51 V33 H209 V250'),'At battery posts; heavy ground cable/straps connect battery negative to body and engine.'),
rec('engine',345,186,R(301,170,84,32,10)+C(385,186,15),'Bolted to the engine/transmission bellhousing where its pinion meshes with the flywheel.'),
rec('engine',337,163,R(315,149,46,23,8)+L(360,160,382,180),'Mounted on starter housing or separate relay assembly; switches high starter current.'),
rec('engine',284,109,C(285,110,30)+C(285,110,17)+C(285,110,7),'Mounted on the accessory-drive side of the engine, turned by serpentine belt.'),
rec('engine',285,110,R(275,98,20,19),'Often integrated into the alternator electronics; some systems are externally controlled.'),
rec('engine',201,86,R(174,59,54,61)+[185,199,213].map(x=>R(x,70,8,15)+R(x,91,8,15)).join(''),'Inside fuse boxes in engine bay and/or cabin; main fusible links often close to battery.'),
rec('engine',201,146,R(174,128,54,37)+R(180,134,18,24)+R(203,134,18,24),'In fuse/relay boxes or integrated electronic modules near the controlled circuits.'),
rec('floor',345,258,P('M94 160 V258 H535 V230 M94 61 V33 H345 V65 M164 110 H256 M434 110 H477'),'Bundled cables route throughout the engine bay, dashboard, doors and underbody.'),
rec('dash',528,91,C(528,91,17)+R(518,86,20,10),'Near steering column or dashboard/center console on push-button vehicles.'),
rec('dash',568,92,C(568,92,12)+R(559,111,18,25),'Key transponder in key/fob; reader antenna near ignition or cabin, controller may be elsewhere.'),
rec('dash',535,181,R(502,160,66,42)+P('M94 258 H535 V202')+T(535,185,'LOAD'),'An unwanted electrical load after shutdown; can arise from any powered circuit, shown here at a cabin module.')
]);
add('exhaust','Exhaust and vapor control · underside and engine bay',
R(24,74,100,86,8)+T(74,65,'ENGINE')+P('M124 119 H585')+T(315,105,'EXHAUST PIPE')+R(442,199,133,70,10)+T(509,287,'FUEL TANK')+T(600,109,'TAILPIPE')+T(316,29,'ENGINE → REAR'),
[
rec('engine',137,119,P('M114 87 H130 L160 119 M114 104 H130 L160 119 M114 121 H130 L160 119 M114 138 H130 L160 119'),'Bolted to the exhaust ports of the cylinder head, feeding exhaust pipe or turbocharger.'),
rec('floor',257,119,P('M207 119 L225 94 H289 L307 119 L289 144 H225 Z')+[239,254,269,284].map(x=>L(x,99,x,139)).join(''),'In exhaust stream near engine or farther under floor, between upstream/downstream sensors.'),
rec('floor',200,107,R(188,82,11,37)+R(312,82,11,37),'Threaded into exhaust upstream and downstream of catalyst; some engines use multiple banks.'),
rec('rear',495,119,R(448,88,94,62,11)+R(350,104,55,30,10),'Muffler commonly near rear axle/tailpipe, resonator may be farther forward under floor.'),
rec('floor',181,119,R(160,105,42,28,3)+[166,173,180,187,194].map(x=>L(x,105,x,133)).join(''),'Flexible section in front exhaust pipe near engine, accommodating movement.'),
rec('floor',423,119,R(415,105,8,28)+P('M390 119 V80 H402 M531 119 V80 H543'),'Rubber hangers suspend pipe from body; gaskets seal flanges between exhaust sections.'),
rec('rear',405,235,R(371,212,68,48)+P('M439 235 H442'),'Near fuel tank under rear body or in engine bay on some layouts.'),
rec('engine',155,208,R(132,194,45,27)+P('M177 208 H371 M132 208 H74 V160'),'Under hood near intake manifold, connected to vapor line from charcoal canister.'),
rec('rear',580,211,R(565,201,26,21)+P('M578 201 V180 H598')+R(590,171,18,11),'Vent valve near canister/tank; gas cap or capless seal at body-side filler opening.'),
rec('engine',87,179,R(66,165,39,26)+P('M105 178 H137 V119 M66 178 H51 V160'),'On engine between exhaust and intake passages; may include cooler on diesels.'),
rec('floor',329,174,R(295,160,68,31)+zig(302,165,54,19)+T(329,205,'DIESEL'),'Alternative diesel aftertreatment component, in exhaust downstream of engine/oxidation catalyst.'),
rec('floor',429,174,R(388,160,81,31)+R(480,160,45,30)+P('M480 175 H469')+T(430,205,'DIESEL SCR / DEF'),'On diesel vehicles, SCR catalyst in exhaust; separate DEF tank/pump supplies dosing injector upstream.')
]);
add('hvac','Climate control · under hood and dashboard cutaway',
R(20,47,278,218,8)+R(317,47,283,218,8)+T(159,35,'ENGINE BAY')+T(458,35,'HVAC BOX BEHIND DASH')+L(307,37,307,277)+T(307,294,'FIREWALL')+P('M106 200 H258 V82 H415 V170 H258 V220 H106')+T(511,251,'CABIN AIR →'),
[
rec('engine',106,200,C(106,200,34)+C(106,200,19)+R(95,161,22,13),'Belt-driven on many combustion engines; electrically driven on EVs/hybrids, mounted in engine bay.'),
rec('nose',65,94,R(37,58,56,94,3)+[46,56,66,76,86].map(x=>L(x,62,x,148)).join(''),'At front of car, commonly in front of engine radiator.'),
rec('dash',344,82,R(331,70,26,23)+P('M331 72 L357 92 M357 72 L331 92'),'At evaporator inlet near or inside HVAC case, frequently at firewall refrigerant connections.'),
rec('dash',416,125,R(387,84,58,83,4)+[397,407,417,427,437].map(x=>L(x,89,x,162)).join(''),'Inside HVAC housing behind dashboard, usually upstream of heater/blend doors.'),
rec('engine',193,93,R(181,59,25,68,12)+L(185,59,185,48)+L(202,59,202,48),'In refrigerant line near condenser or compressor, or integrated into condenser on some systems.'),
rec('dash',351,211,C(351,211,29)+C(351,211,10)+zig(330,202,42,13),'Inside HVAC case under dashboard, often accessible from passenger footwell.'),
rec('dash',383,220,R(377,207,24,22)+zig(380,211,18,12),'Inserted into HVAC airflow housing near blower motor to dissipate heat, or integrated with motor.'),
rec('dash',351,156,R(327,146,48,16,2)+zig(331,149,40,10),'Upstream of blower/evaporator in HVAC intake, commonly behind glovebox or below cowl.'),
rec('dash',481,132,R(470,119,22,24)+L(481,132,506,104),'Motor on outside of HVAC case moves a blend flap between heater-core and evaporator air paths.'),
rec('dash',548,95,R(538,82,20,22)+P('M548 94 L572 72 M548 94 L576 112'),'Inside HVAC housing near vent branches and fresh/recirculated air intake; actuators on case exterior.'),
rec('engine',264,82,P('M106 166 V141 H93 M65 58 V49 H193 V59 M206 93 H258 V82 H331 M357 82 H387 M445 167 H258 V220 H140'),'Sealed high/low-pressure lines connect engine-bay compressor/condenser to evaporator behind dash.'),
rec('engine',249,82,R(241,70,17,17)+L(249,87,249,102),'Threaded into or attached to refrigerant line, usually on high-pressure side under hood.')
]);
add('computer','Vehicle electronics · typical distributed modules',
P('M32 116 L92 94 L178 42 H382 L453 94 L574 115 L600 149 V233 H32 Z')+P('M178 49 L123 115 H433 L372 49')+R(185,119,197,103,8)+C(130,231,38)+C(512,231,38)+T(130,283,'FRONT')+T(512,283,'REAR')+P('M90 191 H560'),
[
rec('engine',101,150,R(66,130,70,40)+T(101,155,'PCM'),'Engine bay or protected cabin area, connected to engine wiring harness; location varies.'),
rec('dash',183,165,P('M163 156 H203 L198 174 H168 Z')+[174,181,188,195].map(x=>C(x,163,2)).join(''),'Usually under dashboard within reach of driver, near steering column.'),
rec('floor',319,191,P('M90 188 H560 M90 194 H560 M101 170 V188 M228 170 V188 M317 150 V188 M461 160 V188'),'Twisted data-wire pairs route through harness between modules; there is no single CAN bus component.'),
rec('dash',228,151,R(205,133,46,36)+T(228,155,'BCM'),'Often behind dashboard, integrated with interior fuse box, or elsewhere in protected body area.'),
rec('dash',192,111,R(165,99,54,25)+C(179,111,7)+C(205,111,7),'Directly behind steering wheel in driver instrument panel.'),
rec('floor',320,153,R(295,137,50,31)+T(320,156,'SRS'),'Commonly bolted to center tunnel/floor beneath center console; crash sensors elsewhere.'),
rec('cabin',285,131,P('M257 99 L291 165 L312 165')+R(248,89,12,24)+C(311,165,5),'Belts anchored to pillar, seat or floor; pretensioners at retractors/buckles depending on design.'),
rec('cabin',291,177,R(264,168,54,15)+P('M270 183 H314'),'Within or beneath front passenger seat cushion; module may be under seat.'),
rec('engine',141,180,R(122,163,43,31)+T(143,183,'ESC')+P('M143 194 V218 M165 180 H512 V218'),'Stability-control functions usually integrated in ABS hydraulic/electronic module, using wheel and motion sensors.'),
rec('dash',204,132,C(204,131,12)+L(204,119,204,143),'At steering column/clock spring or in the steering rack module.'),
rec('floor',363,174,R(349,161,28,25)+C(363,174,7),'Often near vehicle center of gravity on floor/tunnel, sometimes integrated into SRS/ESC module.'),
rec('nose',73,124,R(41,117,24,14)+R(183,62,23,12),'Camera often at top of windshield; forward radar typically behind grille or bumper; layouts vary.'),
rec('rear',583,148,C(579,153,6)+C(591,170,6)+C(591,191,6)+R(570,129,18,12),'Ultrasonic sensors in bumper surfaces; rear camera near tailgate handle or license plate.')
]);
add('body','Body structure · side elevation',
P('M27 190 L32 139 L117 119 L187 53 Q203 39 231 39 H382 Q410 39 440 64 L502 116 L584 135 L604 191 V221 H27 Z')+P('M135 117 L198 59 H280 V117 Z M295 59 H380 L474 117 H295 Z')+C(132,224,49)+C(515,224,49)+T(132,286,'FRONT')+T(515,286,'REAR')+L(175,222,472,222),
[
rec('floor',321,212,P('M34 188 H86 M176 222 H472 M560 200 H597 M176 222 L200 53 H383 L474 118 V222')+P('M130 119 H502'),'Welded structural body shell on a unibody, or a separate frame underneath body on body-on-frame vehicles.'),
rec('nose',75,178,P('M32 142 H111 V199 H32 Z M551 143 H602 V199 H551 Z'),'Deformable structures ahead of and behind passenger compartment, behind bumper and outer panels.'),
rec('nose',32,189,R(20,166,27,43)+R(583,166,27,43),'Across front and rear ends; cosmetic cover conceals energy absorber and reinforcement beam.'),
rec('cabin',321,150,P('M38 139 L117 119 H174 M178 121 L203 58 M178 121 H474 V214 H178 Z M321 120 V214 M474 120 H581'),'Hood above engine, fenders around wheel openings, doors along passenger compartment sides.'),
rec('floor',324,221,R(176,211,296,17,2)+L(184,231,463,231),'Along lower door openings between wheel arches; pinch weld below may provide specified lift points.'),
rec('dash',177,87,P('M135 117 L198 59 H214 L155 117 Z')+P('M295 59 H380 L474 117 H295 Z'),'Windshield slopes between cowl and front roof; side/rear glazing in door frames and rear opening.'),
rec('dash',149,115,P('M144 116 L193 69 M157 117 L200 77')+R(130,117,35,13),'Wiper blades rest near windshield base; motor and linkage often hidden below cowl.'),
rec('engine',77,150,R(57,135,40,29,5)+C(95,157,6)+P('M97 148 H124 V118 H145'),'Reservoir under hood, pump at its lower wall, hoses lead to nozzles near windshield.'),
rec('nose',46,143,R(31,133,34,17,6)+R(568,132,35,21,5),'Headlights at front corners; tail/brake lamps at rear corners or tailgate.'),
rec('cabin',377,163,P('M351 144 H402 V188 H351 Z M351 144 L402 188 M402 144 L351 188')+R(442,136,15,9),'Inside door shell behind trim; window regulator supports glass, latch at door trailing edge.'),
rec('cabin',261,196,R(226,188,77,12)+R(235,143,48,43,8)+L(230,201,298,201),'Bolted to cabin floor under each adjustable seat, beneath cushion and seat frame.'),
rec('cabin',326,121,P('M178 121 L203 58 H383 L474 118 V214 H178 Z M321 120 V214')+P('M206 45 H382'),'Rubber seals around doors, glass and trunk; drain channels in doors, cowl and sunroof if equipped.')
]);
add('electric','Electric powertrain · underfloor pack and drive unit',
P('M25 130 L91 108 L169 49 H392 L464 108 L588 130 V220 H25 Z')+C(115,220,48)+C(515,220,48)+R(178,179,289,55,7)+T(322,250,'UNDERFLOOR BATTERY')+T(115,282,'FRONT')+T(515,282,'REAR')+R(72,125,92,48,8)+R(475,137,82,37,8),
[
rec('floor',323,206,R(178,179,289,55,7)+Array.from({length:10},(_,i)=>R(187+i*27,187,23,38,2)).join(''),'Large sealed high-voltage pack commonly beneath passenger floor; hybrid packs may be under rear seat or cargo floor.'),
rec('floor',425,190,R(398,183,56,16)+P('M405 199 V220 M420 199 V220 M435 199 V220'),'Inside or attached to traction battery pack, connected to cell modules and sensors.'),
rec('engine',119,125,R(83,110,73,26)+P('M156 123 H178 V190'),'Near electric drive motor or integrated into drive unit; location varies by axle.'),
rec('engine',115,150,R(72,125,92,48,8)+C(118,150,17),'On driven axle, often inside an integrated front or rear e-drive unit.'),
rec('frontwheel',115,187,R(87,170,55,27)+C(103,184,9)+C(126,184,11)+L(115,197,115,220),'Bolted to motor as part of drive unit, transmitting torque through differential/axles to wheels.'),
rec('engine',210,153,R(181,132,69,39)+P('M181 150 H156 M215 171 V179'),'Onboard AC charger in engine bay, beneath floor or integrated with power electronics.'),
rec('rear',554,127,R(548,113,22,21)+P('M548 123 H466 V179')+R(446,184,15,19),'Charge inlet in body-side panel or front/rear fascia; high-voltage contactors typically within battery enclosure.'),
rec('engine',261,144,R(250,132,58,25)+P('M278 157 V179')+R(316,124,33,21),'DC/DC converter near battery or drive electronics supplies separate low-voltage battery and wiring.'),
rec('frontwheel',115,220,P('M115 220 V197 L115 150 H164 L178 190')+C(115,220,25),'A function of traction motor and inverter when wheels drive the motor during deceleration.'),
rec('floor',328,216,P('M186 218 H454 V199 H186 V218 M186 218 H170 V157 H152')+R(151,139,18,18),'Coolant plates or air channels within/around battery, connected to pumps and heat exchangers.'),
rec('engine',502,153,R(475,137,82,37)+C(488,153,10)+C(514,153,13)+C(541,153,8)+T(516,126,'HYBRID INSET'),'In certain hybrid transaxles beside combustion engine; shown in separate inset, not required on pure EVs.'),
rec('floor',324,179,P('M156 123 H178 V179 H467 V155 H475')+P('M178 179 H467 V234 H178 Z'),'Monitoring circuitry spans battery, orange high-voltage wiring and connectors; interlock opens contactors on faults.')
]);

/* Shared locations and drivetrain alternatives. The primary locator is front-engine FWD. */
const setZones=(id,indices,zone)=>indices.forEach(i=>diagrams[id].entries[i].zone=zone);
setZones('brakes',[0,1,2,3,8],'bothwheels');
setZones('brakes',[4,5,6],'frontdash');
setZones('steering',[7,8,10],'bothwheels');
setZones('suspension',[1,2,4,5,6,7,8,9,12],'bothwheels');
setZones('wheels',[0,1,2,3,4,5,6,7,8,9,11],'bothwheels');
setZones('drive',[9,12,13,14],'driven');
setZones('drive',[15],'bothwheels');
setZones('drive',[5],'frontdash');
setZones('exhaust',[1,2,4],'frontfloor');
setZones('hvac',[10],'frontdash');
setZones('electrical',[8,11],'whole');
setZones('electrical',[6,7],'frontdash');
setZones('computer',[2,8],'whole');
setZones('computer',[11],'frontdash');
setZones('computer',[12],'frontrear');
setZones('body',[0,3,5,11],'whole');
setZones('body',[1,2,8],'frontrear');
setZones('electric',[2,3,4,8],'enginewheels');
setZones('electric',[6,11],'whole');
setZones('fuel',[7],'rearengine');
setZones('fuel',[8],'rearengine');
setZones('cooling',[4,6],'noseengine');
setZones('suspension',[13],'bothwheels');
const drive=diagrams.drive;
drive.title='Longitudinal RWD/AWD example · separate FWD illustration below';
const fwdBase=R(108,71,423,164,12)+T(320,56,'FRONT AXLE · VIEW FROM ABOVE')+R(220,105,122,96,6)+T(281,151,'TRANSVERSE')+T(281,165,'ENGINE')+R(344,105,93,96,7)+T(390,127,'TRANSAXLE')+R(48,108,45,90,6)+R(547,108,45,90,6)+T(71,221,'LEFT WHEEL')+T(570,221,'RIGHT WHEEL')+L(93,153,344,153)+L(437,153,547,153)+T(320,269,'FRONT BUMPER ↓');
const fwdSpecific={
9:[391,153,C(391,153,26)+C(391,153,13)+L(365,153,417,153),'Built into the front transaxle under the hood on a typical front-wheel-drive car. A rear-wheel-drive car has a separate rear differential; AWD may have both.'],
12:[177,153,L(93,153,365,153)+L(417,153,547,153)+C(107,153,10)+C(531,153,10),'Front CV axles run sideways from the transaxle to the front wheel hubs. Independent rear driven axles may also have CV joints.'],
13:[107,153,R(97,142,28,22)+R(515,142,28,22)+R(335,143,23,20)+R(431,143,23,20),'Flexible rubber bellows around the inner and outer CV joints on driven axles. On a FWD car, look behind the front wheels and beside the transaxle.'],
14:[344,153,R(340,141,8,24)+R(433,141,8,24),'At the transaxle or differential housing openings where the axle shafts exit; retains gear or transmission fluid.'],
15:[71,153,C(71,153,17)+C(71,153,8)+C(570,153,17)+C(570,153,8),'At the center of every wheel, between the wheel mounting flange and knuckle or rear wheel carrier. Front hubs may connect to CV axles.']
};
Object.entries(fwdSpecific).forEach(([i,[x,y,shape,where]])=>{Object.assign(drive.entries[i],{x,y,shape,where,customBase:fwdBase,customTitle:'Front-wheel-drive transaxle and wheel hubs · top view'});});
drive.entries[11].where='Runs lengthwise underneath RWD/AWD vehicles between transmission/transfer case and rear differential. A conventional front-wheel-drive car has no longitudinal rear driveshaft.';
drive.entries[10].where='Only on applicable AWD/4WD layouts. Often attached to the front transaxle or transmission, or located as an AWD coupling near the rear differential; not present on ordinary FWD cars.';
diagrams.fuel.entries[7].where='Often integrated with the fuel pump module inside the rear fuel tank. Some vehicles use a separate inline filter under the body or in the engine bay.';
diagrams.brakes.entries[4].where='Under the hood at the firewall, commonly mounted to the brake booster directly ahead of the driver brake pedal.';
diagrams.hvac.entries[0].where='Under the hood, typically low on the engine at the accessory belt on a combustion car. Electric compressors may be mounted elsewhere under the hood.';
diagrams.hvac.entries[1].where='Immediately behind the front grille, generally ahead of the engine radiator in the airflow.';
diagrams.hvac.entries[3].where='Inside the HVAC case behind the dashboard, on the cabin side of the firewall.';

const zoneLabels={engine:'Front engine bay · under hood',nose:'Front bumper / radiator area',dash:'Dashboard / firewall',cabin:'Passenger compartment',floor:'Underbody / center floor',rear:'Rear floor / fuel tank area',frontwheel:'Front wheel / axle area',rearwheel:'Rear wheel / axle area',bothwheels:'Front and rear wheels / axles',frontrear:'Front and rear ends',whole:'Throughout vehicle',frontdash:'Front engine bay and dashboard',frontfloor:'Front engine bay and underbody',driven:'Driven axle · front on FWD, rear on RWD',noseengine:'Front cooling module and engine bay',rearengine:'Rear fuel tank or engine bay',enginewheels:'Powertrain and driven axle'};
const zoneBoxes={engine:[36,71,100,48],nose:[19,76,35,48],dash:[139,67,34,55],cabin:[173,43,118,77],floor:[133,113,176,27],rear:[298,78,84,49],frontwheel:[74,105,46,55],rearwheel:[318,105,46,55]};
function overview(zone){
const multi={bothwheels:['frontwheel','rearwheel'],frontrear:['nose','rear'],whole:['engine','dash','cabin','floor','rear'],frontdash:['engine','dash'],frontfloor:['engine','floor'],driven:['frontwheel'],noseengine:['nose','engine'],rearengine:['rear','engine'],enginewheels:['engine','frontwheel','rearwheel']};const boxes=(multi[zone]||[zone]).map(z=>zoneBoxes[z]).filter(Boolean);
return '<svg viewBox="0 0 410 176" role="img" aria-label="'+e(zoneLabels[zone])+' on vehicle side view" class="loc-overview"><g class="loc-shell">'+P('M17 125 L19 87 L137 66 L180 25 Q191 17 207 17 H252 Q273 17 291 35 L323 65 L379 83 L393 111 V132 H17 Z')+P('M146 64 L183 33 H217 V64 Z M226 33 H252 L303 64 H226 Z')+L(121,124,316,124)+L(138,67,138,119)+'</g><g class="loc-wheel">'+tire(97,128,27)+tire(341,128,27)+'</g><g class="loc-zone">' +boxes.map(b=>R(...b,6)).join('')+'</g><g class="loc-base">'+L(205,27,205,118)+'</g>'+T(42,160,'← FRONT')+T(366,160,'REAR →')+T(77,60,'HOOD')+'</svg>';
}
function render(s,i){
const d=diagrams[s.id],r=d?.entries[i];if(!r)return '';
const title=s.parts[i][0],names=s.parts.map(p=>p[0]);const group=(q,j,selected)=>'<g class="loc-feature '+(selected?'loc-selected':'loc-other')+'" data-loc-index="'+j+'" tabindex="'+(selected?'0':'-1')+'" role="button" aria-hidden="'+(!selected)+'" aria-label="'+e(names[j])+'" aria-pressed="'+selected+'"><title>'+e(names[j])+'</title>'+q.shape+'</g>';
const svg='<svg viewBox="0 0 640 310" role="group" aria-label="'+e((r.customTitle||d.title)+'; '+title+' highlighted')+'" class="loc-close"><g class="loc-base">'+(r.customBase||d.base)+'</g>'+d.entries.map((q,j)=>j===i||!!q.customBase!==!!r.customBase?'':group(q,j,false)).join('')+group(r,i,true)+'<g class="loc-pin" pointer-events="none"><circle cx="'+r.x+'" cy="'+r.y+'" r="9"/><circle cx="'+r.x+'" cy="'+r.y+'" r="3"/></g></svg>';
return '<section class="loc-card" aria-label="Where this part is"><div class="loc-heading"><span>01 / WHERE ON THE CAR</span><strong>'+e(zoneLabels[r.zone])+'</strong></div>'+overview(r.zone)+'<div class="loc-heading loc-separator"><span>02 / CLOSE-UP LOCATION</span><strong>'+e(r.customTitle||d.title)+'</strong></div>'+svg+'<div class="loc-legend"><i></i><strong>'+e(title)+'</strong><span>Only the selected component is highlighted.</span><button type="button" class="loc-toggle" aria-pressed="false">Show nearby parts</button></div><p class="loc-caption">'+e(r.where)+'</p><p class="loc-foot">Typical layout, simplified and not to scale. Alternative designs and distributed components are shown schematically; exact location depends on your car.</p></section>';
}
window.CAR_LOCATOR={render,diagrams};
})();