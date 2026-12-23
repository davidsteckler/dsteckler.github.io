/* Turtle skins. Draws Tracy at (0,0) facing right, about 30px long.
   Used for the moving turtle in the editor and the previews in the course's
   Achievements panel. The shell (or its rim) always shows the pen color. */
(() => {
  'use strict';
  const INK='#173b3d';
  const SKINS={
    classic:{name:'Classic',body:'#8fc6ae',outline:INK},
    ocean:{name:'Ocean',body:'#6fc3ec',outline:'#12405f',marks:waves},
    ladybug:{name:'Ladybug',body:'#3a3a3a',outline:'#141414',eye:'#ffffff',marks:spots,extra:antennae},
    party:{name:'Party',body:'#f7a8c9',outline:'#6b2148',extra:partyHat},
    ninja:{name:'Ninja',body:'#7fb069',outline:'#1d2b1a',extra:ninjaMask},
    star:{name:'Superstar',body:'#ffd76a',outline:'#6a4a00',marks:star},
    robot:{name:'Robot',body:'#c3ccd4',outline:'#36424c',eye:'#e0342b',marks:bolts,extra:antenna},
    galaxy:{name:'Galaxy',body:'#8d7be0',outline:'#1c1440',shell:'#241a52',marks:stars},
    rainbow:{name:'Rainbow',body:'#a7e3c4',outline:INK,shell:'#ffffff',marks:rainbow},
    gold:{name:'Golden',body:'#ffe08a',outline:'#7a5200',shell:'#e9b01f',marks:lines,extra:crown}
  };
  function path(c,points){c.beginPath();points.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));}
  function disc(c,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
  function starPath(c,x,y,r){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();}

  function lines(c){
    c.globalAlpha=.45;c.strokeStyle='#ffffff';c.lineWidth=.9;
    c.beginPath();c.moveTo(-6.5,-3);c.lineTo(4.5,2.8);c.moveTo(-6.5,3);c.lineTo(4.5,-2.8);c.stroke();
  }
  function waves(c){
    c.globalAlpha=.75;c.strokeStyle='#ffffff';c.lineWidth=1.1;
    for(const x of [-5,-1,3]){c.beginPath();c.moveTo(x,-4);c.quadraticCurveTo(x+2.4,-2,x,0);c.quadraticCurveTo(x-2.4,2,x,4);c.stroke();}
  }
  function spots(c){
    c.strokeStyle='#ffffff';c.globalAlpha=.8;c.lineWidth=.8;path(c,[[-9,0],[7,0]]);c.stroke();
    c.globalAlpha=1;c.fillStyle='#141414';c.lineWidth=.6;
    for(const [x,y] of [[-5,-3],[0,-3.6],[-5,3],[0,3.6]]){disc(c,x,y,1.5);c.stroke();}
  }
  function star(c){c.fillStyle='#ffffff';c.strokeStyle='#6a4a00';c.lineWidth=.6;starPath(c,-1,0,5);c.fill();c.stroke();}
  function bolts(c){
    c.strokeStyle='#ffffff';c.globalAlpha=.8;c.lineWidth=.9;
    path(c,[[-1,-6],[-1,6]]);c.stroke();path(c,[[-9,0],[7,0]]);c.stroke();
    c.globalAlpha=1;c.fillStyle='#ffffff';for(const [x,y] of [[-5,-2.6],[3,-2.6],[-5,2.6],[3,2.6]])disc(c,x,y,.9);
  }
  function stars(c){c.fillStyle='#ffffff';for(const [x,y,r] of [[-6,-1.5,.9],[-2,2.8,1.2],[1,-3,1.3],[4,1.4,.9]])disc(c,x,y,r);c.fillStyle='#ff9cf0';disc(c,-2.6,-.8,1.1);}
  function rainbow(c){['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'].forEach((color,i)=>{c.fillStyle=color;c.fillRect(-10+i*3,-7,3.1,14);});}

  function antennae(c){c.strokeStyle='#141414';c.fillStyle='#141414';c.lineWidth=.9;for(const s of [-1,1]){path(c,[[12.5,s*2.6],[16,s*5]]);c.stroke();disc(c,16,s*5,1.1);}}
  function antenna(c){c.strokeStyle='#36424c';c.lineWidth=1;path(c,[[9.5,-3.5],[9.5,-8]]);c.stroke();c.fillStyle='#e0342b';disc(c,9.5,-8.6,1.6);}
  function partyHat(c){
    c.strokeStyle='#6b2148';c.lineWidth=.9;c.fillStyle='#5b8def';path(c,[[6.6,-3],[13,-3],[9.8,-11.5]]);c.closePath();c.fill();c.stroke();
    c.fillStyle='#ffd25c';disc(c,9.8,-11.5,1.6);
  }
  function ninjaMask(c){
    c.save();c.beginPath();c.arc(9.8,0,3.7,0,Math.PI*2);c.clip();c.fillStyle='#d23b3b';c.fillRect(5,-2.8,10,3.2);c.restore();
    c.strokeStyle='#d23b3b';c.lineWidth=1.3;path(c,[[6.6,-1.6],[3.4,-5]]);c.stroke();
    c.fillStyle='#ffffff';disc(c,11.2,-1.2,1.1);
  }
  function crown(c){
    c.fillStyle='#ffc928';c.strokeStyle='#7a5200';c.lineWidth=.8;
    path(c,[[6.2,-3.2],[5.8,-9],[8.2,-6.4],[9.8,-10],[11.4,-6.4],[13.8,-9],[13.4,-3.2]]);c.closePath();c.fill();c.stroke();
  }

  function draw(c,id,penColor){
    const skin=SKINS[id]||SKINS.classic,pen=penColor||'#176b73';
    c.save();
    c.lineCap='round';c.lineJoin='round';c.lineWidth=1.35;
    c.fillStyle=skin.body;c.strokeStyle=skin.outline;
    // Tail.
    path(c,[[-10.5,0],[-14.5,-2.1],[-14.5,2.1]]);c.closePath();c.fill();c.stroke();
    // Four flippers, spaced away from the shell so they remain distinct.
    for(const [x,y,turn] of [[-5,-7,-.34],[-5,7,.34],[4,-7,-.52],[4,7,.52]]){
      c.save();c.translate(x,y);c.rotate(turn);
      c.beginPath();c.ellipse(0,0,3.7,2,0,0,Math.PI*2);c.fill();c.stroke();c.restore();
    }
    // Shell.
    const shell=()=>{c.beginPath();c.ellipse(-1,0,8.8,6.3,0,0,Math.PI*2);};
    c.fillStyle=skin.shell||pen;shell();c.fill();
    if(!skin.shell)c.stroke();
    c.save();
    if(skin.marks){shell();c.clip();}
    (skin.marks||lines)(c);
    c.restore();
    if(skin.shell){
      // These shells have their own pattern, so the rim shows the pen color.
      c.save();shell();c.lineWidth=2.6;c.strokeStyle=skin.outline;c.stroke();c.lineWidth=1.5;c.strokeStyle=pen;c.stroke();c.restore();
    }
    // Head and eye. The head makes the heading obvious.
    c.fillStyle=skin.body;c.strokeStyle=skin.outline;
    c.beginPath();c.arc(9.8,0,4,0,Math.PI*2);c.fill();c.stroke();
    if(skin.extra){c.save();skin.extra(c);c.restore();}
    c.fillStyle=skin.eye||skin.outline;
    c.beginPath();c.arc(11.2,-1.2,.7,0,Math.PI*2);c.fill();
    c.restore();
  }
  window.TurtleSkins={draw,name:id=>(SKINS[id]||SKINS.classic).name,has:id=>Object.prototype.hasOwnProperty.call(SKINS,id)};
})();
