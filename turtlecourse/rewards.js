/* Achievements and turtle skins, on the lesson page and the course home page.
   Most achievements are read from saved course progress, so work finished
   before this feature existed (or restored from a backup) counts too. */
(function(){
"use strict";
var KEY="dsteckler-turtlecourse-rewards-v1",COURSE_KEY="dsteckler-turtlecourse-unit1-v1";
var host=document.querySelector(".topbar-actions");
if(!host||!window.TurtleSkins)return;

function finished(s,id){return !!(s.done[id]||s.checks[id])}
function allDone(s,ids){return ids.every(function(id){return !!s.done[id]})}
var LESSON_11=["1.1.1","1.1.2","1.1.3","1.1.4","1.1.5","1.1.6","1.1.7"];
var LESSON_12=["1.2.1","1.2.2","1.2.3","1.2.4","1.2.5","1.2.6","1.2.7"];
/* `test` reads saved progress. Achievements without one are earned by
   something that happens while a program runs (see programRan). */
var ACHIEVEMENTS=[
  {id:"first-run",icon:"🚀",name:"Liftoff",how:"Run a Turtle program with no errors.",skin:"ocean",test:function(s){return Object.keys(s.ran).some(function(id){return s.ran[id]})}},
  {id:"scientist",icon:"🔬",name:"Code Scientist",how:"Finish the Slinky experiments in 1.1.2.",test:function(s){return finished(s,"1.1.2")}},
  {id:"bug",icon:"🐞",name:"Bug Squasher",how:"Get an error, fix it, and run the program again.",skin:"ladybug"},
  {id:"ace",icon:"💯",name:"Quiz Ace",how:"Answer every question right on the first try in a quiz.",skin:"star",test:function(s){return ["1.1.3","1.2.2"].some(function(id){return s.draft[id]&&s.draft[id].best>=3})}},
  {id:"stretch",icon:"➰",name:"Stretch It Out",how:"Pass the Stretched Slinky check in 1.1.4.",test:function(s){return finished(s,"1.1.4")}},
  {id:"tracer",icon:"🔎",name:"Trace Detective",how:"Complete the trace table in 1.1.5.",skin:"ninja",test:function(s){return finished(s,"1.1.5")}},
  {id:"coil",icon:"🌀",name:"Coil Master",how:"Pass the Slinky Coil Challenge in 1.1.6.",skin:"party",test:function(s){return finished(s,"1.1.6")}},
  {id:"artist",icon:"🎨",name:"Color Artist",how:"Pass the Colored Slinky Coil in 1.1.7.",test:function(s){return finished(s,"1.1.7")}},
  {id:"hex",icon:"#",name:"Hex Hero",how:"Run a program that uses a hex color, like #1E88E5.",skin:"galaxy"},
  {id:"rainbow",icon:"🌈",name:"Rainbow Maker",how:"Use 6 different pen colors in one program.",skin:"rainbow"},
  {id:"organizer",icon:"🗂️",name:"Code Organizer",how:"Run a program that imports code from another tab.",skin:"robot"},
  {id:"lesson11",icon:"⭐",name:"Lesson 1.1 Complete",how:"Finish all 7 activities in Lesson 1.1.",test:function(s){return allDone(s,LESSON_11)}},
  {id:"lesson12",icon:"📜",name:"Language Historian",how:"Finish all 7 activities in Lesson 1.2.",test:function(s){return allDone(s,LESSON_12)}},
  {id:"unit1",icon:"👑",name:"Turtle's World Champion",how:"Finish every activity in Lessons 1.1 and 1.2.",skin:"gold",test:function(s){return allDone(s,LESSON_11.concat(LESSON_12))}}
];
var SKINS=["classic"].concat(ACHIEVEMENTS.filter(function(a){return a.skin}).map(function(a){return a.skin}));

function readJson(key){try{var v=JSON.parse(localStorage.getItem(key)||"null");return v&&typeof v==="object"&&!Array.isArray(v)?v:null}catch(e){return null}}
function readCourse(){
  var raw=readJson(COURSE_KEY)||{},s={};
  ["done","draft","checks","ran"].forEach(function(k){s[k]=raw[k]&&typeof raw[k]==="object"?raw[k]:{}});
  return s;
}
function readRewards(){
  var r=readJson(KEY)||{};
  return {earned:r.earned&&typeof r.earned==="object"?r.earned:{},skin:window.TurtleSkins.has(r.skin)?r.skin:"classic"};
}
function save(r){try{localStorage.setItem(KEY,JSON.stringify(r))}catch(e){}}
function unlocker(skin){return ACHIEVEMENTS.find(function(a){return a.skin===skin})}
function unlocked(r,skin){var a=unlocker(skin);return !a||!!r.earned[a.id]}
function earnedCount(r){return ACHIEVEMENTS.filter(function(a){return r.earned[a.id]}).length}

/* Earn achievements: those named, plus any the saved progress now meets. */
function award(ids,onLoad){
  var r=readRewards(),s=readCourse();
  var fresh=ACHIEVEMENTS.filter(function(a){return !r.earned[a.id]&&((ids||[]).indexOf(a.id)>-1||(a.test&&a.test(s)))});
  if(fresh.length){fresh.forEach(function(a){r.earned[a.id]=Date.now()});save(r)}
  paintButton(r);
  if(dialog.open)paintDialog();
  if(!fresh.length)return;
  if(onLoad&&fresh.length>1)toast("🏆","You already earned "+fresh.length+" achievements!","Open Achievements to see your turtle skins.");
  else fresh.forEach(function(a){toast(a.icon,a.name,a.skin?"New turtle skin: "+window.TurtleSkins.name(a.skin):"Achievement earned",a.skin)});
}

/* ---- Top bar button ---- */
var open=document.createElement("button");
open.type="button";open.className="view-settings-toggle rewards-toggle";open.setAttribute("aria-haspopup","dialog");
open.title="Achievements and turtle skins";
host.insertBefore(open,host.querySelector(".backup-link,.view-settings"));
function paintButton(r){
  var n=earnedCount(r);
  open.textContent="🏆 "+n+"/"+ACHIEVEMENTS.length;
  open.setAttribute("aria-label","Achievements and skins: "+n+" of "+ACHIEVEMENTS.length+" earned");
}

/* ---- Panel ---- */
var dialog=document.createElement("dialog");dialog.className="rewards";dialog.setAttribute("aria-labelledby","rewardsTitle");
dialog.innerHTML='<div class="rewards-head"><h2 id="rewardsTitle">Achievements</h2><button type="button" class="rewards-close" aria-label="Close">✕</button></div>'+
  '<div class="rewards-body"><h3>Turtle skins</h3><p>Pick how your turtle looks in the code editor. Its shell or rim still shows the pen color.</p><div class="skin-grid"></div>'+
  '<h3 class="rewards-count"></h3><ul class="badge-list"></ul></div>';
document.body.appendChild(dialog);
function drawSkin(canvas,skin){
  var c=canvas.getContext("2d");c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);
  c.setTransform(4.4,0,0,4.4,canvas.width/2,canvas.height/2+8);window.TurtleSkins.draw(c,skin,"#176b73");
}
function paintDialog(){
  var r=readRewards(),grid=dialog.querySelector(".skin-grid"),list=dialog.querySelector(".badge-list");
  grid.textContent="";list.textContent="";
  SKINS.forEach(function(skin){
    var ok=unlocked(r,skin),on=r.skin===skin,b=document.createElement("button"),need=unlocker(skin);
    b.type="button";b.className="skin"+(ok?"":" locked");b.dataset.skin=skin;b.disabled=!ok;b.setAttribute("aria-pressed",String(on));
    var canvas=document.createElement("canvas");canvas.width=160;canvas.height=112;canvas.setAttribute("aria-hidden","true");drawSkin(canvas,skin);
    var name=document.createElement("b"),note=document.createElement("span");
    name.textContent=window.TurtleSkins.name(skin);note.textContent=on?"✓ Using":ok?"Use":"🔒 "+need.name;
    b.append(canvas,name,note);grid.appendChild(b);
  });
  dialog.querySelector(".rewards-count").textContent=earnedCount(r)+" of "+ACHIEVEMENTS.length+" earned";
  ACHIEVEMENTS.forEach(function(a){
    var li=document.createElement("li"),icon=document.createElement("i"),text=document.createElement("div"),name=document.createElement("b"),how=document.createElement("span"),got=!!r.earned[a.id];
    li.className=got?"earned":"";icon.textContent=a.icon;icon.setAttribute("aria-hidden","true");
    name.textContent=a.name+(got?" ✓":"");how.textContent=a.how;
    text.append(name,how);
    if(a.skin){var gift=document.createElement("em");gift.textContent=(got?"Unlocked: ":"Unlocks: ")+window.TurtleSkins.name(a.skin)+" skin";text.append(gift)}
    li.append(icon,text);list.appendChild(li);
  });
}
/* The editor hears this change through the browser's storage event. */
function useSkin(skin){
  var r=readRewards();if(!window.TurtleSkins.has(skin)||!unlocked(r,skin))return;
  r.skin=skin;save(r);
}
open.addEventListener("click",function(){award();paintDialog();dialog.showModal()});
dialog.addEventListener("click",function(e){
  if(e.target===dialog||e.target.closest(".rewards-close")){dialog.close();return}
  var b=e.target.closest("[data-skin]");
  if(b){var skin=b.dataset.skin;useSkin(skin);paintDialog();dialog.querySelector('[data-skin="'+skin+'"]').focus()}
});

/* ---- Pop-up messages ---- */
var stack=document.createElement("div");stack.className="reward-toasts";stack.setAttribute("role","status");document.body.appendChild(stack);
function toast(icon,title,note,skin){
  var t=document.createElement("div");t.className="reward-toast";
  var i=document.createElement("i"),text=document.createElement("div"),b=document.createElement("b"),n=document.createElement("span");
  i.textContent=icon;i.setAttribute("aria-hidden","true");b.textContent=title;n.textContent=note;text.append(b,n);t.append(i,text);
  if(skin){
    var use=document.createElement("button");use.type="button";use.textContent="Use it";
    use.addEventListener("click",function(){useSkin(skin);t.remove()});t.append(use);
  }
  var x=document.createElement("button");x.type="button";x.className="toast-close";x.textContent="✕";x.setAttribute("aria-label","Close message");
  x.addEventListener("click",function(){t.remove()});t.append(x);
  stack.appendChild(t);
  setTimeout(function(){t.remove()},9000);
}

/* ---- What earns achievements ---- */
var frame=document.getElementById("editorFrame"),hadError={};
function programRan(data){
  if(!data.run)return;
  if(!data.run.ok){hadError[data.lesson]=true;return}
  var ids=[],calls=data.runtime&&Array.isArray(data.runtime.calls)?data.runtime.calls:[];
  var named=function(names){return calls.filter(function(c){return names.indexOf(c.name)>-1&&typeof c.str==="string"}).map(function(c){return c.str.trim().toLowerCase()})};
  if(hadError[data.lesson]&&calls.length){ids.push("bug");hadError[data.lesson]=false}
  if(named(["color","pencolor","fillcolor","bgcolor"]).some(function(c){return /^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(c)}))ids.push("hex");
  if(new Set(named(["color","pencolor"])).size>=6)ids.push("rainbow");
  if(Array.isArray(data.files)&&data.files.length)ids.push("organizer");
  if(ids.length)award(ids);
}
if(frame)window.addEventListener("message",function(e){
  if(e.origin!==location.origin||e.source!==frame.contentWindow)return;
  var data=e.data||{};
  if(data.type==="pythoncourse-run-complete"&&/^turtlecourse-/.test(data.lesson||""))programRan(data);
});
var timer=null;
window.addEventListener("turtlecourse-progress",function(){clearTimeout(timer);timer=setTimeout(function(){award()},200)});
document.addEventListener("course-backup-restored",function(){award()});
window.addEventListener("storage",function(e){if(e.key===KEY||e.key===null){paintButton(readRewards());if(dialog.open)paintDialog()}});
window.addEventListener("pageshow",function(e){if(e.persisted)award()});
award(null,true);
})();
