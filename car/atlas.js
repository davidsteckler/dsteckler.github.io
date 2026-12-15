/* Interactive vehicle atlas. Original vector illustrations; common layouts, not factory drawings. */
(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=(d,f='none',s='#7b979c',w=1.4)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const R=(x,y,w,h,f='url(#atlasMetal)',s='#a4babb',r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.2"/>';
const C=(x,y,r,f='url(#atlasMetal)',s='#a4babb')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.2"/>';
const E=(x,y,rx,ry,f,s='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'"/>';
const L=(x,y,X,Y,s='#829ca0',w=1.4)=>P('M'+x+' '+y+' L'+X+' '+Y,'none',s,w);
const T=(x,y,t,c='#bacdca',size=10,a='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+a+'" font-family="Outfit,system-ui,sans-serif">'+esc(t)+'</text>';
const rot=(x,y,d,s)=>'<g transform="rotate('+d+' '+x+' '+y+')">'+s+'</g>';
const colors={engine:'#e4ad70',fuel:'#e2c074',cooling:'#7fc5e4',drive:'#b1addc',brakes:'#f0a091',steering:'#9dccb4',suspension:'#bbd19a',wheels:'#b7c9ce',electrical:'#f4d584',exhaust:'#c1aed8',hvac:'#8fd0e7',computer:'#a6bce8',body:'#a4b8bc',electric:'#80dab6'};
const names={engine:'Engine',fuel:'Air & fuel',cooling:'Cooling',drive:'Drivetrain',brakes:'Brakes',steering:'Steering',suspension:'Suspension',wheels:'Wheels & tires',electrical:'12V electrical',exhaust:'Exhaust',hvac:'Climate control',computer:'Computers & sensors',body:'Body structure',electric:'High-voltage drive'};
const defs='<defs><linearGradient id="atlasMetal" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#dce6e3"/><stop offset=".25" stop-color="#a5b7ba"/><stop offset=".55" stop-color="#4e676e"/><stop offset=".75" stop-color="#8ba1a2"/><stop offset="1" stop-color="#30474e"/></linearGradient><linearGradient id="atlasBody" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a5c1c7" stop-opacity=".45"/><stop offset=".5" stop-color="#557e89" stop-opacity=".15"/><stop offset="1" stop-color="#789da6" stop-opacity=".30"/></linearGradient><linearGradient id="atlasGlass" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#9cbdc4" stop-opacity=".29"/><stop offset="1" stop-color="#294952" stop-opacity=".15"/></linearGradient><linearGradient id="atlasCopper"><stop stop-color="#f0c690"/><stop offset=".55" stop-color="#a86c43"/><stop offset="1" stop-color="#e2b879"/></linearGradient><linearGradient id="atlasRed" x2="1" y2="1"><stop stop-color="#efad97"/><stop offset="1" stop-color="#9a494a"/></linearGradient><linearGradient id="atlasGreen" x2="1" y2="1"><stop stop-color="#a9d9ae"/><stop offset="1" stop-color="#387766"/></linearGradient><radialGradient id="atlasTire"><stop stop-color="#53666a"/><stop offset=".62" stop-color="#23353b"/><stop offset="1" stop-color="#0c191f"/></radialGradient><pattern id="atlasFins" width="5" height="6" patternUnits="userSpaceOnUse"><path d="M0 0 L5 3 L0 6" fill="none" stroke="#b9dae0" stroke-opacity=".8"/></pattern><pattern id="atlasGrid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0 H0 V30" fill="none" stroke="#b2d7d6" stroke-opacity=".05"/></pattern><filter id="atlasBlur" x="-25%" y="-100%" width="150%" height="300%"><feGaussianBlur stdDeviation="9"/></filter></defs>';
function tire(x,y,r){return C(x,y,r,'url(#atlasTire)','#6b858b')+C(x,y,r-6,'none','#435e63')+Array.from({length:36},(_,i)=>rot(x,y,i*10,L(x-4,y-r+1,x+3,y-r+6,'#53686b',1.7))).join('')+C(x,y,r*.68,'url(#atlasMetal)','#d0d9d6')+C(x,y,r*.58,'#263e44','#7e9599')+Array.from({length:5},(_,i)=>rot(x,y,i*72,P('M'+(x-5)+' '+(y-r*.18)+' L'+(x-12)+' '+(y-r*.57)+' H'+(x+12)+' L'+(x+5)+' '+(y-r*.18)+' Z','url(#atlasMetal)','#c4d0cc',1))).join('')+C(x,y,r*.22,'url(#atlasMetal)')+Array.from({length:5},(_,i)=>C(x+Math.cos(i*1.256)*r*.12,y+Math.sin(i*1.256)*r*.12,2.7,'#263e44','#d0d9d5')).join('')}
const spring=(x,y,h,w=11)=>P('M'+x+' '+y+Array.from({length:12},(_,i)=>' L'+(x+(i%2?w:-w))+' '+(y+(i+1)*h/12)).join(''),'none','#b4cbb8',3.5);
const engine=(x,y,w=100,h=72)=>'<g transform="translate('+x+' '+y+') scale('+w/100+' '+h/72+')">'+P('M7 15 L86 10 98 24 96 62 81 69 12 69 3 53 Z','url(#atlasMetal)','#b2c4c1',1.6)+R(13,6,70,17,'#52686d','#bdcac5',3)+R(10,25,80,29,'#334d55','#829c9e',3)+Array.from({length:4},(_,i)=>R(15+i*18,28,13,22,'url(#atlasCopper)','#e4c08e',2)+L(21+i*18,30,21+i*18,48,'#70482e',2)).join('')+R(17,55,68,10,'url(#atlasMetal)')+C(91,49,11,'#3e555b','#b6c8c2')+C(91,49,5,'url(#atlasCopper)')+'</g>';
const radiator=(x,y,w,h)=>R(x,y,w,h,'#335d6b','#9fc9ce',4)+R(x+4,y+4,w-8,h-8,'url(#atlasFins)','#80adb8',1)+R(x+2,y-2,w-4,5,'url(#atlasMetal)');
const battery=(x,y,w=55,h=35)=>R(x,y,w,h,'#3b5154','#a9bcb7',4)+R(x+5,y+5,w-10,7,'#6b7f7d','none',1)+R(x+7,y-5,10,6,'url(#atlasCopper)')+R(x+w-17,y-5,10,6,'url(#atlasMetal)')+T(x+12,y+25,'+','#f1c47c',13)+T(x+w-12,y+25,'−','#d0dbd4',13);
const gearbox=(x,y,w=82,h=52)=>'<g transform="translate('+x+' '+y+') scale('+w/82+' '+h/52+')">'+P('M0 2 Q15 -4 29 8 L73 14 82 26 74 39 27 47 Q13 55 0 49 Z','url(#atlasMetal)','#b6c9c5',1.4)+[12,24,38,50,63].map((a,i)=>L(a,10+i*2,a,45-i*2,'#4b646b',2.3)).join('')+C(18,25,13,'#3f565c','#a8bcb8')+C(18,25,6,'url(#atlasCopper)')+'</g>';
const motor=(x,y)=>R(x,y,83,48,'url(#atlasMetal)')+Array.from({length:9},(_,i)=>L(x+9+i*8,y+5,x+9+i*8,y+43,'#536d72',2)).join('')+E(x+80,y+24,10,22,'#6d9796','#a7c5bc');
const tank=(x,y,w,h)=>P('M'+x+' '+(y+7)+' Q'+(x+5)+' '+y+' '+(x+15)+' '+y+' H'+(x+w-10)+' L'+(x+w)+' '+(y+13)+' V'+(y+h-5)+' Q'+(x+w-3)+' '+(y+h)+' '+(x+w-15)+' '+(y+h)+' H'+(x+8)+' L'+x+' '+(y+h-10)+' Z','#7d7250','#d1c096',1.4)+L(x+10,y+8,x+w-12,y+8,'#b9ae88',1);
const related={engine:['cooling','drive'],fuel:['engine'],cooling:['engine'],drive:['engine','wheels'],brakes:['wheels','suspension'],steering:['wheels','suspension'],suspension:['wheels'],wheels:['suspension'],electrical:['engine'],exhaust:['engine'],hvac:['engine','cooling'],computer:['electrical'],body:['wheels'],electric:['drive','wheels']};
function draw(view,selected,mode='focus'){let out=defs,items=[],anchors=[];const ev=view==='ev';
const add=(id,shape,anchor)=>{items.push({id,shape});if(anchor)anchors.push({id,...anchor})};
const grp=(id,h)=>'<g class="atlas-component '+(id===selected?'atlas-active':'')+'" data-system="'+id+'" role="button" tabindex="0" aria-label="'+esc(names[id])+'" aria-pressed="'+(id===selected)+'"><title>'+esc(names[id])+'</title>'+h+'</g>';
const halo=(id,x,y)=>C(x,y,13,'#0c222a',colors[id])+C(x,y,4,colors[id],'none');
out+=R(0,0,1000,390,'#152b34','none',0)+R(0,0,1000,390,'url(#atlasGrid)','none',0);
if(view==='side'||ev){
out+=E(497,312,422,15,'#07181f').replace('<ellipse','<ellipse filter="url(#atlasBlur)" opacity=".8"');
const shell='M67 248 Q60 219 77 188 Q86 171 112 167 L328 148 Q372 89 410 66 Q430 58 455 58 H570 Q605 60 635 84 L714 145 840 165 Q883 173 904 202 L923 239 915 268 H835 Q824 208 762 208 Q701 208 689 268 H312 Q300 208 239 208 Q177 208 164 268 H88 Z';
out+=P(shell,'url(#atlasBody)','#a6bec3',2.2)+P('M336 145 Q379 89 417 73 Q438 65 459 65 H569 Q602 65 627 88 L693 145 Z','url(#atlasGlass)','#87a9b0',1.3)+P('M466 67 L456 145 M569 71 L593 145 M456 148 V264 M593 148 V264 M697 149 L698 236','none','#8ba9ae',1.1);
out+=P('M91 186 L328 158 H704 L844 177 M94 254 H163 M313 258 H688 M836 258 H911','none','#b8ced0',1.3)+P('M90 173 L137 174 124 190 79 194 Z','#a8c7cb','#d4e2df')+P('M859 177 L889 185 901 204 873 200 Z','url(#atlasRed)','#efb0a0');
out+=P('M328 154 V254','none','#93b0b3',1.5)+P('M107 163 L328 148','none','#d0d9d6',2.4)+T(198,132,'HOOD / ENGINE BAY','#bfd3ce',11)+T(498,113,'PASSENGER CABIN','#91adb0',10)+P('M390 147 L419 147 418 170 397 169 393 194 427 211 H372 V198 H391 Z M580 145 L607 145 611 174 591 173 587 193 628 211 H557 V198 H580 Z','#5e7e85','#89a8ab',1.4)+R(340,165,31,8,'#a2b6b6','none',3)+R(580,165,31,8,'#a2b6b6','none',3);
add('body',P('M88 253 H164 M310 260 H689 M836 260 H911 M328 148 Q372 89 410 66 H570 Q605 60 635 84 L714 145','none','#96afb4',4),{x:507,y:67,lx:520,ly:27});
add('wheels',tire(239,273,58)+tire(762,273,58),{x:762,y:285,lx:868,ly:355});
add('suspension',[239,762].map(x=>R(x-5,163,10,68,'url(#atlasMetal)')+spring(x,169,48)+P('M'+(x-29)+' 242 L'+x+' 254 L'+(x+36)+' 238','none','#a8c2a6',5)).join(''),{x:762,y:188,lx:839,ly:121});
add('brakes',C(310,184,13,'url(#atlasMetal)','#d9b7ab')+R(292,176,18,12,'#b5a39a','#d9b7ab',3)+P('M292 185 L270 205 V255 H239 M270 255 H762 V273','none','#d39a90',2)+[239,762].map(x=>C(x,273,28,'#8fa3a5','#b9cccb')+C(x,273,22,'none','#51696d')+P('M'+(x+18)+' 253 Q'+(x+38)+' 257 '+(x+38)+' 273 Q'+(x+38)+' 290 '+(x+18)+' 293 L'+(x+13)+' 284 V262 Z','url(#atlasRed)','#e8b5a3',1.3)+C(x,273,8,'url(#atlasMetal)')).join(''),{x:258,y:273,lx:183,ly:355});
if(!ev){
add('engine',engine(143,170,112,82),{x:198,y:199,lx:164,ly:76});
add('fuel',R(127,154,65,14,'#867655','#c5b68d',4)+P('M192 161 H211 L225 178','none','#d7c08c',8)+tank(641,227,84,33)+P('M641 245 H307 V170 H210','none','#b9a369',2.2),{x:681,y:245,lx:684,ly:355});
add('drive',gearbox(254,208,67,43)+C(267,245,12,'url(#atlasMetal)','#b7b5d2')+P('M267 245 L239 273','none','#a8a7cb',7),{x:286,y:231,lx:340,ly:355});
add('exhaust',P('M193 247 L222 294 H345 M430 294 H711 L743 303 H893','none','#a7a5b2',7)+R(345,284,85,19,'url(#atlasMetal)','#b3b0c9',8)+R(802,291,66,21,'url(#atlasMetal)','#b3b0c9',8),{x:387,y:294,lx:482,ly:355});
}else{
add('electric',R(316,224,368,39,'#38695d','#a3d9b8',5)+Array.from({length:16},(_,i)=>R(322+i*22,230,19,27,'url(#atlasGreen)','#a1c9b2',2)).join('')+motor(151,190)+motor(702,218)+P('M233 214 H315 V243 H680 V237 H702','none','#efb16f',4),{x:503,y:244,lx:501,ly:355});
add('drive',gearbox(235,217,64,37),{x:267,y:234,lx:321,ly:355});
}
add('cooling',radiator(92,180,28,66)+P('M120 187 L132 190 M120 239 L135 243','none','#76c3de',4),{x:107,y:215,lx:40,ly:129});
add('electrical',battery(266,165,52,33),{x:289,y:179,lx:307,ly:28});
add('hvac',radiator(80,182,10,58)+C(222,244,14,'url(#atlasMetal)','#8dbbc5')+C(222,244,7,'#395765')+R(340,174,43,46,'#385e70','#8abcc9',5)+R(346,180,31,32,'url(#atlasFins)','#8dbbc5')+P('M85 188 L128 179 L222 244 L319 202 H340 M383 209 H326 L222 250','none','#8fd0e7',2.5),{x:362,y:194,lx:405,ly:107});
add('computer',R(291,194,30,21,'#4a6674','#a5c3d5',3)+R(414,220,32,17,'#4a6674','#a5c3d5',3)+P('M306 215 L414 229','none','#8ca9b9',1.5),{x:306,y:204,lx:560,ly:137});
add('steering',P('M239 256 H290 L341 161','none','#a9c9b9',4)+C(345,154,15,'none','#abc9bd')+L(345,141,345,165,'#abc9bd',2)+L(331,154,359,154,'#abc9bd',2),{x:330,y:181,lx:230,ly:113});
out+=L(70,333,920,333,'#627d84',1)+T(30,302,'← FRONT','#d7e5de',13,'start')+T(970,302,'REAR →','#d7e5de',13,'end');
}else if(view==='top'){
out+=P('M91 90 Q63 105 63 145 V245 Q63 290 102 301 H887 Q930 295 930 250 V140 Q930 98 892 90 Z','url(#atlasBody)','#9bb6bc',2)+P('M312 106 H675 V286 H312 Z','#38545d','#6e9098')+P('M329 120 H657 V272 H329 Z','url(#atlasGlass)','#8da9af')+P('M362 107 V284 M622 107 V284','none','#8da9af',1.3);
for(const x of [199,801])for(const y of [91,298])out+=R(x-29,y-25,58,50,'url(#atlasTire)','#8ba3a7',9);
add('body',P('M93 90 H887 M93 301 H887 M312 106 H675 V286 H312 Z','none','#9cb9bc',3),{x:490,y:106,lx:490,ly:31});
add('wheels',[199,801].flatMap(x=>[91,298].map(y=>R(x-28,y-23,56,46,'url(#atlasTire)','#8fa5aa',8)+Array.from({length:5},(_,i)=>L(x-20+i*10,y-20,x-20+i*10,y+20,'#5c7379',2)).join(''))).join(''),{x:801,y:298,lx:868,ly:356});
add('suspension',[199,801].flatMap(x=>[91,298].map(y=>P('M'+x+' '+y+' L'+(x+(x<400?62:-62))+' '+(y<150?142:247)+' L'+x+' '+(y<150?120:270),'none','#a8c3aa',4))).join(''),{x:795,y:125,lx:837,ly:35});
add('brakes',R(286,117,22,13,'url(#atlasRed)','#e3b4a2')+P('M297 130 V139 H199 V120 M297 139 V261 H199 M297 261 H801 V269 M801 261 V120','none','#d39a90',2)+[199,801].flatMap(x=>[120,269].map(y=>R(x-19,y-7,38,14,'url(#atlasRed)','#e3b4a2',3))).join(''),{x:199,y:269,lx:155,ly:356});
add('engine','<g transform="translate(225 124) rotate(90)">'+engine(0,0,108,83)+'</g>',{x:183,y:175,lx:122,ly:35});
add('cooling',radiator(78,131,25,128),{x:91,y:193,lx:25,ly:60});
add('drive',gearbox(158,232,78,37)+C(199,248,13,'url(#atlasMetal)','#b8b5d2')+P('M199 248 V120 M199 248 V269','none','#aaa8c8',6),{x:199,y:248,lx:540,ly:356});
add('steering',R(256,135,12,120,'url(#atlasMetal)')+P('M262 135 L199 120 M262 255 L199 269 M262 154 L331 108','none','#a8c8b9',4),{x:262,y:190,lx:258,ly:35});
add('fuel',tank(692,149,85,92)+P('M692 170 H338 V154 H230','none','#d0b879',3),{x:732,y:195,lx:700,ly:35});
add('exhaust',P('M218 245 H330 V278 H850','none','#c1b3c9',6)+R(401,266,93,25,'url(#atlasMetal)','#beb1cd',9)+R(839,266,65,25,'url(#atlasMetal)','#beb1cd',7),{x:447,y:279,lx:417,ly:356});
add('electrical',battery(258,96,53,30),{x:283,y:111,lx:365,ly:35});
add('hvac',radiator(66,132,9,125)+C(138,235,14,'url(#atlasMetal)','#8fc4cb')+R(320,136,67,39,'#476d7b','#87c3d3',6)+R(328,143,51,25,'url(#atlasFins)','#8fc4cb')+P('M70 139 H115 V235 H138 M138 235 H310 V155 H320 M387 155 V184 H310 V235','none','#8fd0e7',2.5),{x:351,y:155,lx:375,ly:73});
add('computer',R(268,234,39,26,'#526d7a','#a8c6d5',4)+R(482,182,30,22,'#526d7a','#a8c6d5',4),{x:288,y:247,lx:605,ly:73});out+=T(25,331,'← FRONT','#d7e5de',13,'start')+T(975,331,'REAR →','#d7e5de',13,'end')+T(188,105,'ENGINE BAY','#b6ceca',11);
}else{
out+=P('M103 64 Q72 64 72 92 V302 Q72 324 101 324 H897 Q928 324 928 302 V92 Q928 64 897 64 Z','url(#atlasBody)','#9ebac0',2)+R(91,81,818,225,'#253f48','#7c9ba0',10)+P('M107 99 H890 M107 285 H890','none','#aac0be',4);
out+=T(500,52,'FIREWALL / CABIN SIDE','#c5d9d3',12)+T(500,317,'FRONT BUMPER / GRILLE ↓','#d5e4dd',12);
add('body',P('M103 64 H897 Q928 64 928 92 V302 Q928 324 897 324 H101 Q72 324 72 302 V92 Q72 64 103 64 Z','none','#9cb6bb',4),{x:500,y:64,lx:500,ly:24});
add('engine',engine(354,111,235,158),{x:470,y:187,lx:474,ly:356});
add('drive',gearbox(589,164,106,75)+C(642,211,18,'url(#atlasMetal)','#b8b5d2')+P('M642 211 H879 M642 211 H104','none','#aaa8c8',6),{x:642,y:211,lx:690,ly:356});
add('cooling',radiator(282,272,436,18)+C(315,121,30,'#79b5bf','#c6e1df')+R(303,83,24,10,'url(#atlasMetal)')+P('M315 151 V280 H354 M624 254 H695 V280','none','#72bddd',5),{x:316,y:120,lx:320,ly:24});
add('electrical',battery(127,104,115,75)+R(133,199,90,45,'#465d62','#a2b8b5',6)+Array.from({length:10},(_,i)=>R(141+(i%5)*15,207+Math.floor(i/5)*14,10,9,'url(#atlasCopper)','#cabb9a',2)).join('')+C(646,241,25,'url(#atlasMetal)')+C(646,241,12,'url(#atlasCopper)'),{x:182,y:142,lx:177,ly:24});
add('fuel',R(719,101,152,68,'#756b4e','#d3c18f',7)+Array.from({length:9},(_,i)=>L(731+i*15,112,731+i*15,157,'#c3b487',2)).join('')+P('M719 139 H655 L623 163','none','#b5a475',14),{x:795,y:133,lx:790,ly:24});
add('brakes',C(796,111,27,'url(#atlasRed)','#d8b5a6')+R(776,115,72,19,'url(#atlasMetal)')+R(801,96,38,19,'#b0c9c8'),{x:801,y:111,lx:890,ly:356});
add('computer',R(747,251,108,33,'#4a6473','#a2bbce',5)+Array.from({length:12},(_,i)=>L(754+i*8,257,754+i*8,278,'#7897ac',1.5)).join(''),{x:799,y:267,lx:725,ly:356});
add('hvac',radiator(286,291,428,8)+C(601,251,18,'url(#atlasMetal)','#8dbbc5')+P('M601 251 V295 H714 M601 233 V82 H671','none','#8fd0e7',3)+R(655,73,36,17,'#385e70','#8dbbc5',3),{x:601,y:251,lx:605,ly:356});
add('steering',R(118,261,125,15,'url(#atlasMetal)')+L(118,268,99,248,'#adcbc0',4)+L(243,268,265,248,'#adcbc0',4),{x:183,y:269,lx:170,ly:356});
}
const context=new Set(['wheels',...(related[selected]||[])]);const activeItems=items.filter(o=>o.id===selected);
if(mode==='all'){out+=items.filter(o=>o.id!==selected).map(o=>grp(o.id,o.shape)).join('')+activeItems.map(o=>grp(o.id,o.shape)).join('')}
else if(mode==='overview'){out+=items.filter(o=>o.id==='wheels').map(o=>'<g opacity=".65" pointer-events="none" aria-hidden="true">'+o.shape+'</g>').join('')}
else {out+=items.filter(o=>o.id!==selected&&context.has(o.id)).map(o=>'<g class="atlas-context" opacity="'+(o.id==='wheels'?'.58':'.20')+'" pointer-events="none" aria-hidden="true">'+o.shape+'</g>').join('');out+=activeItems.map(o=>grp(o.id,o.shape)).join('')}

for(const {id,x,y,lx,ly} of anchors){
if(mode==='focus'&&id!==selected)continue;
if(mode==='overview'){out+='<g class="atlas-overview-dot" data-system="'+id+'" role="button" tabindex="0" aria-label="'+esc(names[id])+'"><title>'+esc(names[id])+'</title>'+C(x,y,15,'#17353d',colors[id])+C(x,y,5,colors[id],'none')+'<g class="atlas-overview-label" pointer-events="none">'+R(Math.max(5,Math.min(995-names[id].length*7-20,x-50)),y-39,Math.max(75,names[id].length*7+20),24,'#d5e7dc','#a1c3b5',5)+T(Math.max(5,Math.min(995-names[id].length*7-20,x-50))+Math.max(75,names[id].length*7+20)/2,y-23,names[id],'#193940',11)+'</g></g>';continue}
const active=id===selected,w=Math.max(69,names[id].length*6.7+23),left=Math.max(4,Math.min(996-w,lx-w/2)),mid=left+w/2,above=ly<y,edge=ly+(above?13:-13);
out+='<g class="atlas-callout '+(active?'atlas-callout-active':'')+'" data-system="'+id+'" role="button" tabindex="0" aria-label="'+esc(names[id])+'" aria-pressed="'+active+'">'+P('M'+x+' '+y+' L'+x+' '+(y+(edge-y)*.5)+' L'+mid+' '+edge,'none',active?colors[id]:'#72949b',active?2:1)+halo(id,x,y)+R(left,ly-12,w,25,active?'#d5e7dc':'#1b3943',active?colors[id]:'#537780',5)+C(left+10,ly,3,colors[id],'none')+T(mid+4,ly+4,names[id],active?'#1d3739':'#d7e3df',11)+'</g>'}
return {svg:out,visible:[...new Set(items.map(x=>x.id))]};
}
window.CAR_ATLAS={draw,names,colors};
})();