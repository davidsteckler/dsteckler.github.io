(function(){
"use strict";

var LESSONS=[
  {id:"1.1.1",name:"Intro to Python with the Turtle",short:"Intro to Python",kind:"Video",type:"video",subtitle:"Meet the turtle and see what a program can tell it to do.",editor:false},
  {id:"1.1.2",name:"Slinky (Example Program)",short:"Slinky example",kind:"Example",type:"example",subtitle:"Run a program, predict changes, and notice what the error messages tell you.",editor:true},
  {id:"1.1.3",name:"Quiz",short:"Quiz",kind:"Quiz",type:"quiz",subtitle:"Check what you learned from the video.",editor:false},
  {id:"1.1.4",name:"Stretched Slinky",short:"Stretched Slinky",kind:"Assignment",type:"assignment",subtitle:"Write the commands yourself and compare your output with the instructions.",editor:true},
  {id:"1.1.5",name:"Sequencing with Trace Tables",short:"Trace tables",kind:"Assignment · Trace table",type:"assignment",subtitle:"Read a program one instruction at a time and record the order.",editor:false},
  {id:"1.1.6",name:"Slinky Coil Challenge",short:"Slinky Coil Challenge",kind:"Project · Challenge",type:"project",subtitle:"Practice writing a longer sequence of circle and forward commands.",editor:true},
  {id:"1.1.7",name:"Colored Slinky Coil",short:"Colored Slinky Coil",kind:"Assignment",type:"assignment",subtitle:"Remix your coil with pen colors, a background, and different line thicknesses.",editor:true},
  {"id":"1.2.1","name":"Programming Languages","short":"Programming Languages","kind":"Video","type":"video","subtitle":"Compare high- and low-level languages, and compiled and interpreted execution.","editor":false},
  {"id":"1.2.2","name":"Programming Languages","short":"Programming Languages","kind":"Quiz","type":"quiz","subtitle":"Check your understanding of programming languages.","editor":false},
  {"id":"1.2.3","name":"Programming Language Hierarchy","short":"Language Hierarchy","kind":"Interactive notes","type":"notes","subtitle":"Arrange programming languages by their level of abstraction.","editor":false},
  {"id":"1.2.4","name":"Popularity of Programming Languages","short":"Language Popularity","kind":"Free response","type":"assignment","subtitle":"Use the live TIOBE Index to investigate Python's popularity.","editor":false},
  {"id":"1.2.5","name":"A Timeline of Programming Languages","short":"Language Timeline","kind":"Article","type":"article","subtitle":"Explore how programming languages evolved.","editor":false},
  {"id":"1.2.6","name":"A Timeline of Programming Languages: Response","short":"Timeline Response","kind":"Free response","type":"assignment","subtitle":"Find evidence in the timeline and answer six questions.","editor":false},
  {"id":"1.2.7","name":"Create a Timeline of Programming Languages","short":"Create a Timeline","kind":"Demo","type":"demo","subtitle":"Build a timeline of five languages from your research.","editor":false}
];
/* Activity types: icon + label shown in the lesson list and the title bar. */
var TYPE_INFO={
  video:{label:"Video",icon:'<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 7.6v4.8l4-2.4z" fill="currentColor"/></svg>'},
  example:{label:"Example",icon:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 6 3 10l4 4M13 6l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
  quiz:{label:"Quiz",icon:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7.9 8.1a2.2 2.2 0 1 1 3.2 2c-.7.4-1.1.8-1.1 1.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="10" cy="14.2" r="1" fill="currentColor"/></svg>'},
  assignment:{label:"Assignment",icon:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.8 3.5 16.5 7.2 8 15.7l-4.3.6.6-4.3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m11.2 5.1 3.7 3.7" stroke="currentColor" stroke-width="1.7"/></svg>'},
  project:{label:"Project",icon:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.8l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 8.1l5-.7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'}
};
TYPE_INFO.notes={label:"Interactive notes",icon:TYPE_INFO.example.icon};
TYPE_INFO.article={label:"Article",icon:TYPE_INFO.example.icon};
TYPE_INFO.demo={label:"Demo",icon:TYPE_INFO.project.icon};
var SLINKY=[
  "circle(35)",
  "forward(20)",
  "circle(35)",
  "forward(20)",
  "circle(35)",
  "forward(20)",
  "circle(35)",
  "forward(20)",
  "circle(35)",
  "forward(20)"
].join("\n");
var STARTERS={
  "1.1.2":SLINKY,
  "1.1.4":"",
  "1.1.6":"",
  "1.1.7":""
};
var TRACE=["forward(100)","circle(10)","forward(10)","circle(20)","circle(30)","forward(30)"];
var QUIZ=[
  {q:"How would I tell the turtle to move forward 100 pixels?",options:["forward 100","move(100)","Turtle, move forward 100 pixels","forward(100)"],correct:3,
   yay:"Yes! That's exactly how I move. 🐢💨",
   feedback:["Close! I need something around the number. Look at how every command in the Slinky program is written.","I don't know a command called move. Which command made me go straight in the Slinky program?","I can't read English sentences! I need a command name, with the number written a special way.",""]},
  {q:"When using the circle() command, what value do we put inside the parentheses?",options:["The radius of the circle","The center of the circle","The diameter of the circle","The width of the circle"],correct:0,
   yay:"Right! That number is my radius: center to edge. ⭕",
   feedback:["","You never type a location inside circle(). The number is a distance. Think about what circle(35) measured.","Hmm… the diameter goes all the way across my circle. The number I use is only part of that distance!","Width goes all the way across my circle. The number I use is only part of that distance."]},
  {q:"When the turtle is facing right, where does it start drawing its circle?",options:["The top of the circle","The bottom of the circle","The left side of the circle","The middle of the circle"],correct:1,
   yay:"Yep! Facing right, I start at the bottom and curve up. 🐢",
   feedback:["Run circle(50) in the Sandbox and watch me. When I'm done, is the circle above me or below me?","","I'm facing right, so my first step goes right, not up or down. Where does that put me on the circle?","I draw the outline of the circle, so I'm standing on its edge, never in the middle."]}
];
var QUIZ_11=QUIZ,QUIZ_12=[
  {
    "q": "A low-level programming language:",
    "options": [
      "is friendlier to humans than a high-level language",
      "requires less execution time than a high-level language",
      "can be run on any platform"
    ],
    "correct": 1,
    "yay": "Correct! Low-level languages work closer to machine instructions and can have less overhead. Actual speed also depends on the program and implementation.",
    "feedback": [
      "Think about which level is closer to the way people express instructions.",
      "",
      "Machine instructions depend on the processor they target. Think about the cost of translating higher-level instructions."
    ]
  },
  {
    "q": "True or False: Most of the widely used computer programs of today are high-level languages.",
    "options": [
      "True",
      "False"
    ],
    "correct": 0,
    "yay": "Correct! Most widely used programs are written in high-level languages.",
    "feedback": [
      "",
      "Think about which languages help developers write and maintain large programs."
    ]
  },
  {
    "q": "Which of the following is a difference between a compiled and an interpreted language?",
    "options": [
      "A compiled language is considered low-level while an interpreted language is considered high-level.",
      "Programs written in a compiled language are run directly by the computer while programs that use an interpreted language need additional software to run.",
      "Programs written in an interpreted language can be partially run before an error is found while a program written in a compiled language will not begin to run if any errors exist in the code."
    ],
    "correct": 1,
    "yay": "Correct! In the introductory model, a compiler translates a program into executable machine code before execution; an interpreter is software that executes the program. Real implementations can combine both approaches.",
    "feedback": [
      "Level of abstraction and execution method are different concepts.",
      "",
      "A compiled program can still encounter an error while it is running. Look for the difference in how the program is executed."
    ]
  }
];
function activeId(){return LESSONS[currentIndex].id}
function isQuiz(){return LESSONS[currentIndex].type==="quiz"}
var KEY="dsteckler-turtlecourse-unit1-v1";
/* One-time renumbering (Nov 2026): the 1.1.6 video was removed, so
   1.1.7 → 1.1.6 and 1.1.8 → 1.1.7. Moves progress, answers and saved editor code. */
(function migrateIds(){
  try{
    if(localStorage.getItem("dsteckler-turtlecourse-ids-v2"))return;
    var moves=[["1.1.7","1.1.6"],["1.1.8","1.1.7"]];
    var raw=JSON.parse(localStorage.getItem(KEY)||"null");
    if(raw&&typeof raw==="object"){
      Object.keys(raw).forEach(function(group){
        var g=raw[group];if(!g||typeof g!=="object")return;
        delete g["1.1.6"];
        moves.forEach(function(m){if(m[0] in g){g[m[1]]=g[m[0]];delete g[m[0]]}});
      });
      localStorage.setItem(KEY,JSON.stringify(raw));
    }
    var pre="dsteckler-pythoncourse-turtlecourse-",keys=[];
    for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(pre)===0)keys.push(k)}
    moves.forEach(function(m){
      keys.forEach(function(k){
        if(k.indexOf(pre+m[0])===0){var nk=pre+m[1]+k.slice((pre+m[0]).length);localStorage.setItem(nk,localStorage.getItem(k));localStorage.removeItem(k)}
      });
      keys=keys.map(function(k){return k.indexOf(pre+m[0])===0?pre+m[1]+k.slice((pre+m[0]).length):k});
    });
    localStorage.setItem("dsteckler-turtlecourse-ids-v2","1");
  }catch(e){}
})();
var state={done:{},draft:{},checks:{},ran:{},validatedCode:{},experiments:{}};
try{
  var stored=JSON.parse(localStorage.getItem(KEY)||"null");
  if(stored && typeof stored==="object"){
    ["done","draft","checks","ran","validatedCode","experiments"].forEach(function(k){
      if(stored[k] && typeof stored[k]==="object")state[k]=stored[k];
    });
  }
}catch(e){}
// The old two-circle check cannot validate the new assignment. Keep saved code and completion.
try{
  if(!localStorage.getItem("dsteckler-turtlecourse-colored-coil")){
    delete state.checks["1.1.7"];
    delete state.validatedCode["1.1.7"];
    persist();
    localStorage.setItem("dsteckler-turtlecourse-colored-coil","1");
  }
}catch(e){}
var menu=document.getElementById("lessonMenu");
var body=document.getElementById("lessonBody");
var workspace=document.getElementById("workspace");
var editorCard=document.getElementById("editorCard");
var frame=document.getElementById("editorFrame");
var action=document.getElementById("actionButton");
var previous=document.getElementById("backButton");
var expandEditorBtn=document.getElementById("expandEditorBtn");

var saveState=document.getElementById("saveState");
var currentIndex=0,editorReady=false,pendingCheck=null,finishView=false;
function el(id){return document.getElementById(id)}
function escapeHtml(x){return String(x).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}window.dispatchEvent(new Event("turtlecourse-progress"))}
function answers(){var id=LESSONS[currentIndex].id;if(!state.draft[id])state.draft[id]={};return state.draft[id]}
function doneCount(){return LESSONS.filter(function(l){return !!state.done[l.id]}).length}
function updateProgress(){
  var total=doneCount();
  el("progressText").textContent=total+" / "+LESSONS.length;
  el("progressFill").style.width=(total/LESSONS.length*100)+"%";
  el("progressTrack").setAttribute("aria-valuenow",total);
  el("progressTrack").setAttribute("aria-valuemax",LESSONS.length);
}
function setStatus(text){saveState.textContent=text||"Answers are saved on this device"}
function markDone(){state.done[LESSONS[currentIndex].id]=true;persist();updateProgress();renderMenu()}
function makeFeedback(good,title,details){
  var container=el("activityFeedback");
  container.className="feedback "+(good?"good":"bad");
  container.innerHTML='<button type="button" class="fb-close" aria-label="Close message" title="Close">✕</button>'+"<strong>"+escapeHtml(title)+"</strong>"+(details&&details.length?"<ul>"+details.map(function(d){return "<li>"+escapeHtml(d)+"</li>"}).join("")+"</ul>":"");
  container.hidden=false;
  if(!good)buzz(60);
}
function renderMenu(){
  menu.innerHTML=LESSONS.map(function(l,i){
    var active=i===currentIndex&&!finishView,complete=!!state.done[l.id];
    return (i===0?'<div class="lesson-group">1.1 · Intro to Python</div>':i===7?'<div class="lesson-group">1.2 · Programming with the Turtle</div>':"")+'<button type="button" class="lesson-nav'+(active?' active':'')+(complete?' done':'')+'" data-index="'+i+'" title="'+escapeHtml(l.id+' '+l.short+' · '+l.kind)+'" '+(active?'aria-current="step"':'')+'><span class="lesson-num type-'+l.type+'" aria-label="'+TYPE_INFO[l.type].label+'">'+TYPE_INFO[l.type].icon+'</span><span class="lesson-text"><span class="lesson-name">'+escapeHtml(l.id+" "+l.short)+'</span><span class="lesson-type">'+escapeHtml(l.kind)+'</span></span><span class="lesson-tick" aria-label="'+(complete?'Completed':'Not complete')+'">'+(complete?'✓':'')+'</span></button>';
  }).join("");
}
function field(key,title,hint,rows){
  return '<div class="field"><label for="answer-'+key+'">'+title+'</label>'+
    (rows?'<textarea id="answer-'+key+'" data-answer="'+key+'" rows="'+rows+'"></textarea>':'<input id="answer-'+key+'" data-answer="'+key+'" type="text" autocomplete="off">')+
    (hint?'<div class="field-help">'+hint+'</div>':'')+'</div>';
}
/* Chapters: [seconds, "title"]. Students can jump to any chapter, but only
   parts they actually watch count toward the WATCH_NEEDED percentage. */
var WATCH_NEEDED=90;
var VIDEO_CHAPTERS={
  "1.1.1":[[0,"Meet the turtle: forward()"],[48,"Starting spot (0, 0)"],[63,"The circle() command"],[88,"Building the Slinky"],[145,"Errors & missing parentheses"],[263,"Keyboard tips & finishing up"]]
};
var VIDEO_PROMPTS={
  "1.1.1":["What is the turtle, and where does it start?","What does the number inside circle() or forward() change?","What happens when a command is typed incorrectly?"],
  "1.2.1":["What makes a language high-level or low-level?","What does a compiler do?","How does an interpreted program run?"]
};
function videoContent(videoId,intro){
  var id=LESSONS[currentIndex].id,prompts=VIDEO_PROMPTS[id]||[];
  return '<h2>'+intro+'</h2>'+
    '<div class="video-layout">'+
      '<div class="video-main">'+
        '<div class="vp-box" id="vpBox">'+
          '<div class="video-wrap"><div class="cp-overlay" id="cpOverlay" hidden></div><iframe class="youtube-frame" id="ytPlayer" data-video="'+escapeHtml(videoId)+'" src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(videoId)+'?enablejsapi=1&rel=0&controls=0&disablekb=1&fs=0&iv_load_policy=3&playsinline=1&origin='+encodeURIComponent(location.origin)+'" title="'+escapeHtml(intro)+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>'+
          '<div class="vp-bar" role="toolbar" aria-label="Video controls">'+
            '<button type="button" class="vp-play" id="vpPlay" title="Play / pause (Space when not typing)">▶</button>'+
            '<button type="button" class="vt-btn" data-video-skip="-10" title="Back 10 seconds">↺ 10s</button>'+
            '<div class="vp-track" id="vpTrack" title="Click a part you\'ve already watched to go back. Use chapters to jump ahead."><div class="vp-watched" id="vpWatched"></div><div class="vp-ticks" id="vpTicks"></div><div class="vp-head" id="vpHead"></div></div>'+
            '<span class="vp-time" id="vpTime">0:00 / –:––</span>'+
            '<span class="vp-vol"><button type="button" class="vt-btn" id="vpMute" title="Mute / unmute (M)">🔊</button><input type="range" id="vpVolume" min="0" max="100" step="5" value="100" aria-label="Volume"></span>'+
            '<select class="vp-speed" id="vpSpeed" aria-label="Playback speed">'+[0.75,1,1.25,1.5].map(function(r){return '<option value="'+r+'"'+(r===1?' selected':'')+'>'+r+'×</option>'}).join("")+'</select>'+
            '<button type="button" class="vt-btn" id="vpFull" title="Full screen">⛶</button>'+
          '</div>'+
        '</div>'+
        '<div class="vp-meter"><div class="vp-meter-bar"><span id="vpMeterFill"></span></div><span id="vpMeterText">Watched 0% · watch at least '+WATCH_NEEDED+'% to continue</span><span class="vt-status" id="videoStatus" aria-live="polite"></span>'+
          '<select class="vp-reset" id="vpReset" aria-label="Reset watch progress" title="Start over: clears watch progress so you can see the video fresh"><option value="">↺ Reset…</option><option value="all">Whole video</option>'+(VIDEO_CHAPTERS[id]||[]).map(function(c,i){return '<option value="'+i+'">Chapter '+(i+1)+': '+escapeHtml(c[1])+'</option>'}).join("")+'</select>'+
        '</div>'+
        '<div class="vp-keys">Keys: <kbd>Space</kbd> play/pause · <kbd>M</kbd> mute · <kbd>←</kbd><kbd>→</kbd> 5 sec · '+((VIDEO_CHAPTERS[id]||[]).length?'<kbd>1</kbd>–<kbd>'+(VIDEO_CHAPTERS[id]||[]).length+'</kbd> chapters · ':'')+'→ only moves through parts you\'ve watched</div>'+
        '<div class="chapters" id="chapterList"></div>'+
        '<p class="linkline">Video not loading? <a href="https://www.youtube.com/watch?v='+encodeURIComponent(videoId)+'" target="_blank" rel="noopener">Open it on YouTube ↗</a> and tell your teacher.</p>'+
      '</div>'+
      '<aside class="notes-panel" aria-label="Your notes">'+
        (vxTranscript(id).length?'<div class="np-tabs" role="tablist"><button type="button" role="tab" class="np-tab on" data-tab="notes" aria-selected="true">📝 My notes</button><button type="button" role="tab" class="np-tab" data-tab="transcript" aria-selected="false">💬 Transcript</button></div>'+
          '<div class="transcript" id="transcriptPane" hidden><div class="tr-tip">Click a line to jump there. The line being spoken is highlighted.</div>'+vxTranscript(id).map(function(l,i){return '<button type="button" class="tr-line" data-tline="'+i+'"><span class="tr-time">'+fmtTime(l[0])+'</span><span class="tr-text">'+escapeHtml(l[1])+'</span></button>'}).join("")+'</div>':'')+
        '<div class="notes-pane" id="notesPane">'+
        '<div class="notes-head"><strong>My notes</strong><span id="notesSaved">Saves automatically</span></div>'+
        (prompts.length?'<div class="watch-for"><div class="watch-label">Watch for</div>'+prompts.map(function(q){return '<button type="button" class="watch-q" data-prompt="'+escapeHtml(q)+'" title="Add this question to your notes">+ '+escapeHtml(q)+'</button>'}).join("")+'</div>':'')+
        '<textarea id="answer-notes" class="notes-text" data-answer="notes" spellcheck="true" placeholder="Type notes while you watch.&#10;&#10;Tip: click ⏱ Add time to stamp the moment — click the stamp later to jump back."></textarea>'+
        '<div class="notes-actions">'+
          '<button type="button" class="vt-btn primary" id="stampBtn" title="Insert the current video time (Alt+T)">⏱ Add time</button>'+
          '<button type="button" class="vt-btn" id="pauseNoteBtn" title="Pause the video and jump to your notes (Alt+N)">❚❚ Pause &amp; write</button>'+
          '<button type="button" class="vt-btn" id="copyNotesBtn" title="Copy your notes">Copy</button>'+
        '</div>'+
        '<div class="stamp-list" id="stampList" aria-label="Jump to a moment"></div>'+
        '</div>'+
      '</aside>'+
    '</div>';
}
function slinkyContent(){
  return '<h2>Run the Slinky program</h2>'+
    '<p>The original code is already loaded in <code>main.py</code>. Work through the three experiments in order. Type each response in the box below its question.</p>'+
    '<section class="slinky-part"><div class="slinky-part-head"><span>PART 1</span><h3>Run the program</h3></div>'+
    '<ol><li>Click <strong>Run</strong>.</li><li>Count the circles that the turtle draws.</li></ol>'+
    field("count","How many circles are drawn?","ANSWER →",0)+'</section>'+
    '<section class="slinky-part"><div class="slinky-part-head"><span>PART 2</span><h3>Capital letter</h3></div>'+
    '<ol><li>Before changing the code, predict what will happen if <code>circle</code> becomes <code>Circle</code>.</li></ol>'+
    field("capitalPrediction","What do you predict will happen?","PREDICTION → Write this before you run the changed program.",2)+
    '<ol start="2"><li>Change the <strong>first</strong> <code>circle</code> to <code>Circle</code>.</li><li>Click <strong>Run</strong>.</li></ol>'+
    field("capitalResult","What actually happened?","RESULT → Describe what the turtle drew or what appeared in Output.",2)+'</section>'+
    '<section class="slinky-part"><div class="slinky-part-head"><span>PART 3</span><h3>Remove parentheses</h3></div>'+
    '<ol><li>Change <code>Circle</code> back to <code>circle</code>.</li><li>Before running, predict what will happen if you remove the parentheses from the <strong>first</strong> <code>circle(35)</code>.</li></ol>'+
    field("parenPrediction","What do you predict will happen?","PREDICTION → Write this before you run the changed program.",2)+
    '<ol start="3"><li>Remove the two parentheses from the first command. Keep the number <code>35</code> in place.</li><li>Click <strong>Run</strong>.</li></ol>'+
    field("parenResult","What actually happened?","RESULT → Describe what the turtle drew or what appeared in Output.",2)+'</section>'+
    '<div class="mini-note">Once you have tested all three versions and recorded your five responses, click <strong>Save &amp; Next</strong>. Your answers save here; the Turtle editor keeps your code separately.</div>';
}
/* Quiz rules: all answers must be correct to move on. Wrong picks are crossed
   out with a hint (never the answer), and the first-try score is what counts. */
var QUIZ_WAIT=5;
function quizData(){var d=answers();if(!d.qz)d.qz={tries:[0,0,0],locked:[[],[],[]],solved:[false,false,false],first:[null,null,null]};if(!d.qz.lastWrong)d.qz.lastWrong=[null,null,null];return d.qz}
var TURTLE_TOP='<svg class="tq-turtle" viewBox="-20 -16 40 32" aria-hidden="true"><g stroke="#173b3d" stroke-width="1.6" stroke-linejoin="round"><path d="M-12 0-17-2.5-17 2.5z" fill="#8fc6ae"/><ellipse cx="-5" cy="-8" rx="4" ry="2.4" transform="rotate(-20 -5 -8)" fill="#8fc6ae"/><ellipse cx="-5" cy="8" rx="4" ry="2.4" transform="rotate(20 -5 8)" fill="#8fc6ae"/><ellipse cx="5" cy="-8" rx="4" ry="2.4" transform="rotate(-30 5 -8)" fill="#8fc6ae"/><ellipse cx="5" cy="8" rx="4" ry="2.4" transform="rotate(30 5 8)" fill="#8fc6ae"/><ellipse cx="-1" cy="0" rx="10" ry="7.5" fill="#2f8f6b"/><circle cx="11" cy="0" r="4.6" fill="#8fc6ae"/></g><path d="M-7-3.5 5 3.5M-7 3.5 5-3.5" stroke="#fff" stroke-opacity=".45" stroke-width="1.1"/><circle cx="12.5" cy="-1.6" r="1" fill="#173b3d"/><circle cx="12.5" cy="1.6" r="1" fill="#173b3d"/></svg>';
var TURTLE_WAVE='<svg viewBox="0 0 160 130" aria-hidden="true"><g stroke="#173b3d" stroke-width="4" stroke-linejoin="round"><ellipse cx="72" cy="86" rx="46" ry="30" fill="#2f8f6b"/><path d="M44 78 Q72 52 100 78" fill="none" stroke="#bfe6d3" stroke-width="3.5"/><circle cx="126" cy="70" r="17" fill="#8fc6ae"/><ellipse cx="44" cy="116" rx="11" ry="7" fill="#8fc6ae"/><ellipse cx="98" cy="116" rx="11" ry="7" fill="#8fc6ae"/><path d="M112 52 Q126 30 140 38" fill="none" stroke="#8fc6ae" stroke-width="9" stroke-linecap="round"/></g><circle cx="131" cy="66" r="3.8" fill="#173b3d"/><path d="M123 77 Q131 84 139 76" stroke="#173b3d" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>';
var HEX='<svg viewBox="0 0 44 48" aria-hidden="true"><path d="M22 2 41 13v22L22 46 3 35V13z" fill="currentColor" stroke="#173b2c" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 9 35 16.5v15L22 39 9 31.5v-15z" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/></svg>';
function quizContent(){
  var looksLikeCode=function(o){return /^[a-z_]+\s*\(.*\)$|^[a-z_]+ \d+$/i.test(o.trim())};
  var fmtQ=function(t){return escapeHtml(t).replace(/([a-z_]+\(\))/g,"<code>$1</code>")};
  return '<div class="tq">'+
    '<div class="tq-title"><div class="tq-title-head"><h2>'+(activeId()==="1.2.2"?"Programming Languages Quiz":"Quiz")+'</h2><span class="tq-completed" id="tqCompleted" aria-live="polite">0 of '+QUIZ.length+' completed</span></div>'+
      '<p>Help the turtle finish its path! Pick an answer and press <b>Check</b>. Wrong? The turtle gives you a hint, never the answer.</p></div>'+
    '<div class="tq-trail" id="quizProgress" aria-hidden="true"><div class="tq-line"></div><div class="tq-ink" id="tqInk"></div>'+
      QUIZ.map(function(_,i){var x=QUIZ.length>1?i/(QUIZ.length-1)*100:0;return '<span class="tq-stop" data-dot="'+i+'" style="left:'+x+'%">'+HEX+'<b>'+(i+1)+'</b></span>'}).join("")+
      '<span class="tq-walker" id="tqWalker">'+TURTLE_TOP+'</span><span class="tq-flag">🏁</span></div>'+
  QUIZ.map(function(q,i){
    return '<section class="quiz-block" id="quizBlock'+i+'" aria-labelledby="quizQ'+i+'">'+
      '<div class="qz-head"><span class="tq-hex">'+HEX+'<b>'+(i+1)+'</b></span><div><div class="quiz-title" id="quizQ'+i+'">'+fmtQ(q.q)+'</div><div class="quiz-count">'+(activeId()==="1.2.2"?"Question "+(i+1)+" of "+QUIZ.length+" · ":"")+'<span class="quiz-tries" id="quizTries'+i+'"></span></div></div></div>'+
      '<div class="radio-options" role="radiogroup" aria-labelledby="quizQ'+i+'">'+q.options.map(function(o,j){
        return '<label class="radio-option" data-opt="'+j+'"><input type="radio" name="quiz-'+i+'" data-answer="q'+i+'" value="'+j+'"><span class="tq-dot" aria-hidden="true"></span><span class="opt-text">'+(looksLikeCode(o)?'<code>'+escapeHtml(o)+'</code>':escapeHtml(o))+'</span><span class="opt-tag"></span></label>';
      }).join("")+'</div>'+
      '<div class="tq-say" id="quizSay'+i+'" hidden>'+TURTLE_TOP+'<div class="tq-bubble quiz-result" id="quizResult'+i+'" aria-live="polite"></div></div>'+
      '<div class="tq-actions"><button type="button" class="btn qz-check" data-qcheck="'+i+'">Check</button>'+(activeId()==="1.2.2"&&i<QUIZ.length-1?'<button type="button" class="btn primary" data-qnext="'+i+'" hidden>Next question →</button>':"")+'</div></section>';
  }).join("")+'</div>';
}
function quizPaint(){
  var z=quizData(),d=answers();
  if(activeId()==="1.2.2"&&!Number.isInteger(z.page)){var first=z.solved.indexOf(false);z.page=first<0?QUIZ.length-1:first}
  QUIZ.forEach(function(q,i){
    var block=el("quizBlock"+i);if(!block)return;
    block.classList.toggle("solved",z.solved[i]);
    if(activeId()==="1.2.2"){block.hidden=i!==z.page;var next=block.querySelector("[data-qnext]");if(next)next.hidden=!z.solved[i]}
    var pick=d["q"+i]===undefined?null:Number(d["q"+i]);
    var showWrong=!z.solved[i]&&z.lastWrong[i]!==null&&pick===z.lastWrong[i];
    block.classList.toggle("has-wrong",!z.solved[i]&&z.lastWrong[i]!==null);
    block.querySelectorAll(".radio-option").forEach(function(opt){
      var j=Number(opt.dataset.opt),inp=opt.querySelector("input"),tag=opt.querySelector(".opt-tag");
      opt.classList.remove("opt-crossed");
      opt.classList.toggle("opt-correct",z.solved[i]&&j===q.correct);
      opt.classList.toggle("opt-wrong-now",showWrong&&j===pick);
      inp.disabled=z.solved[i];
      tag.textContent=z.solved[i]&&j===q.correct?"✓ Correct":(showWrong&&j===pick?"Not quite":"");
    });
    var res=el("quizResult"+i),say=el("quizSay"+i);
    if(z.solved[i]){res.className="tq-bubble quiz-result good";res.textContent=z.first[i]?q.yay:"You figured it out! 🐢"}
    else if(z.lastWrong[i]!==null){res.className="tq-bubble quiz-result bad";res.textContent=q.feedback[z.lastWrong[i]]}
    else{res.className="tq-bubble quiz-result";res.textContent=""}
    if(say)say.hidden=!res.textContent;
    block.classList.toggle("tq-up",!z.solved[i]&&z.lastWrong[i]===null&&QUIZ.slice(0,i).every(function(_,k){return z.solved[k]}));
    var btn=block.querySelector(".qz-check");
    if(btn){btn.hidden=z.solved[i];if(!quizWait[i]){btn.disabled=pick===null;btn.textContent=z.tries[i]?"Check again":"Check"}}
    el("quizTries"+i).textContent=z.tries[i]&&!z.solved[i]?"Attempt "+(z.tries[i]+1):(z.solved[i]&&z.tries[i]>1?"Solved on attempt "+z.tries[i]:"");
    var dot=body.querySelector('[data-dot="'+i+'"]');if(dot)dot.className="tq-stop "+(z.solved[i]?"right":(z.tries[i]?"wrong":(QUIZ.slice(0,i).every(function(_,k){return z.solved[k]})?"next":"")));
  });
  // Keep an explicit completion count beside the quiz heading.
  var totalSolved=z.solved.filter(Boolean).length,completion=el("tqCompleted");
  if(completion)completion.textContent=totalSolved+" of "+QUIZ.length+" completed";
  // Only completed questions extend the trail. Keep the turtle at the last
  // completed stop so the next unanswered question never looks finished.
  var solvedN=0;while(solvedN<QUIZ.length&&z.solved[solvedN])solvedN++;
  var pos=QUIZ.length>1?Math.max(0,solvedN-1)/(QUIZ.length-1)*100:0;
  if(solvedN>=QUIZ.length)pos=100;
  var walker=el("tqWalker"),ink=el("tqInk");
  if(walker)walker.style.left=(solvedN>=QUIZ.length?"calc(100% + 18px)":pos+"%");
  if(ink)ink.style.width=pos+"%";
  setHeadScore();
}
function setHeadScore(animate){
  var z=quizData(),d=answers(),hs=el("headScore");
  var completed=z.solved.filter(Boolean).length,firstRight=z.first.filter(function(x){return x===true}).length;
  hs.hidden=false;el("headRetake").hidden=false;
  if(completed<QUIZ.length){
    hs.className="head-score";
    hs.title="Questions completed in this quiz attempt";
    hs.innerHTML='<span>Completed</span><b>'+completed+'/'+QUIZ.length+'</b>';
  }else{
    hs.className="head-score "+(firstRight===QUIZ.length?"perfect":firstRight>0?"some":"none");
    hs.title="First-try score for this completed attempt; best score across completed attempts";
    hs.innerHTML='<span>First try</span><b>'+firstRight+'/'+QUIZ.length+'</b>'+(d.best!==undefined?'<em>Best score '+d.best+'/'+QUIZ.length+'</em>':'');
  }
  if(animate){hs.classList.remove("pop");void hs.offsetWidth;hs.classList.add("pop")}
}
var quizCooldown=null,quizWait={};
/* After a wrong check, that question's Check button waits a few seconds: read the hint, think, then try. */
function questionWait(i){
  var btn=document.querySelector('[data-qcheck="'+i+'"]');if(!btn)return;
  var left=QUIZ_WAIT;clearInterval(quizWait[i]);btn.disabled=true;btn.textContent="Think… "+left;
  quizWait[i]=setInterval(function(){
    left--;var b2=document.querySelector('[data-qcheck="'+i+'"]');
    if(left<=0||!b2){clearInterval(quizWait[i]);delete quizWait[i];quizPaint();return}
    b2.textContent="Think… "+left;
  },1000);
}
function checkQuestion(i,quiet){
  var z=quizData(),d=answers(),q=QUIZ[i],block=el("quizBlock"+i);
  if(z.solved[i]||quizWait[i])return null;
  if(d["q"+i]===undefined){if(!quiet){var r=el("quizResult"+i);r.className="quiz-result bad";r.textContent="Pick an answer first.";block.classList.remove("nudge");void block.offsetWidth;block.classList.add("nudge")}return null}
  var pick=Number(d["q"+i]),ok=pick===q.correct;
  z.tries[i]++;if(z.first[i]===null)z.first[i]=ok;
  if(ok){z.solved[i]=true;z.lastWrong[i]=null}
  else{z.lastWrong[i]=pick;if(z.locked[i].indexOf(pick)<0)z.locked[i].push(pick);buzz(60)}
  block.classList.remove("anim-right","anim-wrong");void block.offsetWidth;block.classList.add(ok?"anim-right":"anim-wrong");
  persist();quizPaint();
  if(!ok)questionWait(i);
  quizFinishIfDone();
  return ok;
}
function quizFinishIfDone(){
  var z=quizData(),d=answers();
  if(!z.solved.every(Boolean)){state.checks[activeId()]=false;persist();refreshAction();return false}
  if(state.checks[activeId()])return true;
  var firstRight=z.first.filter(function(x){return x===true}).length;
  d.best=Math.max(Number(d.best)||0,firstRight);
  state.checks[activeId()]=true;persist();refreshAction();setHeadScore(true);
  makeFeedback(true,"All "+QUIZ.length+" correct! First-try score: "+firstRight+"/"+QUIZ.length+". Click Save & Next to continue.",[]);
  celebrate(firstRight===QUIZ.length?"Perfect score!":"All correct!");
  return true;
}
/* Footer button: check every answered question that isn't solved yet. */
function quizCheck(){
  if(activeId()==="1.2.2"){var qz=quizData();if(qz.solved[qz.page]&&qz.page<QUIZ.length-1){qz.page++;persist();quizPaint();refreshAction();body.scrollTop=0;return}checkQuestion(qz.page);return}
  var z=quizData(),d=answers(),open=QUIZ.map(function(_,i){return i}).filter(function(i){return !z.solved[i]});
  var ready=open.filter(function(i){return d["q"+i]!==undefined&&!quizWait[i]});
  if(!ready.length){
    var first=open.filter(function(i){return d["q"+i]===undefined})[0];
    if(first!==undefined){checkQuestion(first);el("quizBlock"+first).scrollIntoView({block:"center",behavior:"smooth"})}
    setStatus("Pick an answer for each question, then check it");return;
  }
  ready.forEach(function(i){checkQuestion(i,true)});
  var bad=open.filter(function(i){return !z.solved[i]});
  if(bad.length){el("quizBlock"+bad[0]).scrollIntoView({block:"center",behavior:"smooth"});setStatus(bad.length+" question"+(bad.length>1?"s":"")+" still to figure out")}
}
function quizRetake(){
  if(!confirm("Start the quiz over? Your answers will be cleared. Your best first-try score is kept."))return;
  var d=answers();
  QUIZ.forEach(function(_,i){delete d["q"+i]});delete d.qz;
  clearInterval(quizCooldown);quizCooldown=null;action.disabled=false;
  Object.keys(quizWait).forEach(function(k){clearInterval(quizWait[k])});quizWait={};
  state.checks[activeId()]=false;persist();
  body.innerHTML=quizContent();quizPaint();
  el("activityFeedback").hidden=true;refreshAction();body.scrollTop=0;
  setStatus("New attempt · choose your answers");
}
/* Celebration: confetti burst + the turtle in a party hat + a short party sound.
   Sound is synthesized (no audio files) and can be turned off in View. */
/* Phone vibration (Android/Chrome; iPhones ignore it). Off with the View toggle. */
function buzz(pattern){
  try{if(localStorage.getItem("dsteckler-turtlecourse-haptics")==="off")return}catch(e){}
  try{if(navigator.vibrate)navigator.vibrate(pattern)}catch(e){}
}
function partySound(){
  try{if(localStorage.getItem("dsteckler-turtlecourse-sound")==="off")return}catch(e){}
  try{
    var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    var ctx=celebrate.ctx||(celebrate.ctx=new AC());if(ctx.state==="suspended")ctx.resume();
    var now=ctx.currentTime,master=ctx.createGain();master.gain.value=0.22;master.connect(ctx.destination);
    // party horn: a buzzy upward sweep
    var horn=ctx.createOscillator(),hg=ctx.createGain();horn.type="sawtooth";
    horn.frequency.setValueAtTime(330,now);horn.frequency.exponentialRampToValueAtTime(660,now+0.28);
    hg.gain.setValueAtTime(0.0001,now);hg.gain.exponentialRampToValueAtTime(0.5,now+0.03);hg.gain.exponentialRampToValueAtTime(0.0001,now+0.4);
    var lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2200;
    horn.connect(lp);lp.connect(hg);hg.connect(master);horn.start(now);horn.stop(now+0.42);
    // "ta-da!" arpeggio: C5 E5 G5 C6
    [523.25,659.25,783.99,1046.5].forEach(function(f,i){
      var o=ctx.createOscillator(),g=ctx.createGain(),t=now+0.42+i*0.11,len=i===3?0.7:0.18;
      o.type="triangle";o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.6,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+len);
      o.connect(g);g.connect(master);o.start(t);o.stop(t+len+0.05);
    });
    // little pops for the confetti
    for(var k=0;k<6;k++){
      var t2=now+0.45+Math.random()*0.9,n=ctx.createBufferSource(),buf=ctx.createBuffer(1,ctx.sampleRate*0.04,ctx.sampleRate),d=buf.getChannelData(0);
      for(var j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*(1-j/d.length);
      n.buffer=buf;var pg=ctx.createGain();pg.gain.value=0.25;n.connect(pg);pg.connect(master);n.start(t2);
    }
  }catch(e){}
}
var TRACY_HAT='<svg viewBox="0 0 160 150" aria-hidden="true">'+
  // party hat
  '<g transform="rotate(-14 98 36)"><path d="M98 2 L120 62 L76 62 Z" fill="#ff6fa8" stroke="#173b3d" stroke-width="3" stroke-linejoin="round"/>'+
  '<path d="M90 24 L106 24 M84 40 L112 40" stroke="#ffd25c" stroke-width="6" stroke-linecap="round"/>'+
  '<circle cx="98" cy="4" r="7" fill="#ffd25c" stroke="#173b3d" stroke-width="3"/></g>'+
  // turtle (side view, facing right)
  '<ellipse cx="72" cy="104" rx="46" ry="30" fill="#2f9e8f" stroke="#173b3d" stroke-width="3.5"/>'+
  '<path d="M44 96 Q72 70 100 96 M56 116 L88 116 M72 76 L72 132" stroke="#8fd3c2" stroke-width="3" fill="none" opacity=".8"/>'+
  '<circle cx="126" cy="90" r="17" fill="#8fc6ae" stroke="#173b3d" stroke-width="3.5"/>'+
  '<circle cx="131" cy="86" r="3.6" fill="#173b3d"/><path d="M124 97 Q131 103 138 96" stroke="#173b3d" stroke-width="3" fill="none" stroke-linecap="round"/>'+
  '<ellipse cx="44" cy="134" rx="11" ry="7" fill="#8fc6ae" stroke="#173b3d" stroke-width="3"/><ellipse cx="98" cy="134" rx="11" ry="7" fill="#8fc6ae" stroke="#173b3d" stroke-width="3"/>'+
  '<path d="M27 104 L14 99 L16 110 Z" fill="#8fc6ae" stroke="#173b3d" stroke-width="3" stroke-linejoin="round"/>'+
  '</svg>';
function celebrate(message){
  partySound();buzz([40,60,40,60,120]);
  var layer=document.createElement("div");layer.className="confetti";layer.setAttribute("aria-hidden","true");
  var colors=["#0d8a8f","#21805a","#e0a530","#e8705a","#5b8def","#9b6bd6","#ff6fa8"];
  for(var i=0;i<110;i++){
    var c=document.createElement("i");
    c.style.left=(Math.random()*100)+"%";c.style.background=colors[i%colors.length];
    if(i%4===0)c.style.borderRadius="50%";
    c.style.animationDelay=(Math.random()*.6)+"s";c.style.animationDuration=(1.8+Math.random()*1.5)+"s";
    c.style.setProperty("--drift",(Math.random()*220-110)+"px");c.style.setProperty("--spin",(Math.random()*900-450)+"deg");
    layer.appendChild(c);
  }
  var party=document.createElement("div");party.className="party-pop";party.setAttribute("role","status");
  party.innerHTML='<div class="party-tracy">'+TRACY_HAT+'</div><div class="party-text">'+escapeHtml(message||"You did it!")+'</div>';
  document.body.appendChild(layer);document.body.appendChild(party);
  party.addEventListener("click",function(){party.remove()});
  setTimeout(function(){party.classList.add("out")},2600);
  setTimeout(function(){layer.remove();party.remove()},3600);
}
body.addEventListener("click",function(e){if(e.target.closest("#quizRetake"))quizRetake();var qc=e.target.closest("[data-qcheck]");if(qc&&isQuiz())checkQuestion(Number(qc.dataset.qcheck));var qn=e.target.closest("[data-qnext]");if(qn&&activeId()==="1.2.2"){var z=quizData(),i=Number(qn.dataset.qnext);if(z.solved[i]&&i<QUIZ.length-1){z.page=i+1;persist();quizPaint();refreshAction();body.scrollTop=0}}});
body.addEventListener("change",function(e){if(isQuiz()&&e.target.name&&e.target.name.indexOf("quiz-")===0)setTimeout(quizPaint,0)});
el("headRetake").addEventListener("click",quizRetake);
// Both the small reference and the overlay use the exact same example commands.
var COIL_EXAMPLES=[
  {label:"Original coil",description:"Six circles of mixed sizes.",radii:[22,35,26,40,30,20],steps:[18,30,20,25,24,18]},
  {label:"Small to big",description:"Six circles that get bigger from left to right.",radii:[14,20,26,32,38,44]},
  {label:"Big to small",description:"Six circles that get smaller from left to right.",radii:[44,38,32,26,20,14]},
  {label:"Small, big, repeat",description:"Three repeating pairs of small and big circles.",radii:[18,40,18,40,18,40]},
  {label:"Grow then shrink",description:"Six circles that grow toward the middle and get smaller at the end.",radii:[16,26,42,42,26,16]}
].map(function(pattern){
  pattern.code=pattern.radii.map(function(radius,i){
    return "circle("+radius+")\nforward("+(pattern.steps?pattern.steps[i]:27)+")";
  }).join("\n");
  return pattern;
});
var COLORED_COIL_STYLES=[
  {name:"Sunset",background:"#281638",colors:["#FF6B81","#FFD166"],sizes:[3,5]},
  {name:"Ocean",background:"#E0F7FA",colors:["#007C91","#3446A7"],sizes:[2,5]},
  {name:"Candy",background:"#FFF0F5",colors:["#A02D83","#EE465E"],sizes:[5,3]},
  {name:"Arcade",background:"#12243A",colors:["#60EFFF","#FF80BE"],sizes:[2,6]},
  {name:"Citrus",background:"#FFF8D7",colors:["#238454","#C35514"],sizes:[3,5]}
];
var COIL_PATTERNS={
  coil:COIL_EXAMPLES,
  colors:COIL_EXAMPLES.map(function(pattern,index){
    var style=COLORED_COIL_STYLES[index];
    var commands=pattern.radii.map(function(radius,i){
      var choice=i%2;
      return 'color("'+style.colors[choice]+'")\npensize('+style.sizes[choice]+')\ncircle('+radius+')\nforward('+(pattern.steps?pattern.steps[i]:27)+')';
    });
    var label=pattern.label+" · "+style.name;
    return {label:label,description:style.name+" palette. "+pattern.description,
      code:'bgcolor("'+style.background+'")\n'+commands.join("\n")};
  })
};
var selectedCoilPattern={coil:0,colors:0};
var EXAMPLE_PROGRAMS={stretched:Array(5).fill("circle(35)\nforward(40)").join("\n")};
var EXAMPLE_FOR_LESSON={
  "1.1.4":"stretched",
  "1.1.6":"coil",
  "1.1.7":"colors"
};
function selectedPattern(kind){
  return COIL_PATTERNS[kind]&&COIL_PATTERNS[kind][selectedCoilPattern[kind]];
}
function exampleImage(kind){
  var pattern=selectedPattern(kind);
  var picker=pattern?'<select id="coilExample" aria-label="Slinky pattern">'+COIL_PATTERNS[kind].map(function(option,i){
    return '<option value="'+i+'"'+(i===selectedCoilPattern[kind]?' selected':'')+'>'+escapeHtml(option.label)+'</option>';
  }).join("")+'</select>':"";
  var code=pattern?pattern.code:EXAMPLE_PROGRAMS[kind];
  var description=pattern?pattern.description:"Five circles, radius 35, moving forward 40 after each ring.";
  return '<figure class="example-figure">'+
    '<div class="example-figure-head"><strong>'+(kind==="colors"?"Example drawing":"Goal drawing")+'</strong>'+picker+'</div>'+
    '<div class="example-live-stage">'+
      '<canvas class="example-world-canvas" width="400" height="400" data-example-kind="'+escapeHtml(kind)+'" data-example-code="'+encodeURIComponent(code)+'" role="img" aria-label="'+escapeHtml(description)+'"></canvas>'+
    '</div>'+
    '<figcaption>Tip: click <strong>Show example</strong> above Turtle World to lay this over your drawing.</figcaption>'+
  '</figure>';
}

function syncCoilOverlay(){
  var id=activeId(),pattern=selectedPattern(EXAMPLE_FOR_LESSON[id]);
  if(!pattern||!frame.contentWindow)return;
  frame.contentWindow.postMessage({
    type:"turtlecourse-example-overlay",
    lesson:"turtlecourse-"+id,
    code:pattern.code
  },window.location.origin);
}
body.addEventListener("change",function(event){
  if(event.target.id!=="coilExample")return;
  var kind=EXAMPLE_FOR_LESSON[activeId()],index=Number(event.target.value);
  var pattern=COIL_PATTERNS[kind]&&COIL_PATTERNS[kind][index];
  if(!pattern)return;
  selectedCoilPattern[kind]=index;
  var figure=event.target.closest("figure");
  var canvas=figure.querySelector(".example-world-canvas");
  canvas.dataset.exampleCode=encodeURIComponent(pattern.code);
  canvas.setAttribute("aria-label",pattern.description);
  if(window.TurtleCourseExamples)window.TurtleCourseExamples.render(figure);
  syncCoilOverlay();
});

function stretchedContent(){
  return '<h2>Make a stretched-out slinky</h2><p>Write your own program in <code>main.py</code>. Click <strong>Run</strong> to see the drawing, then <strong>Check my work</strong>.</p>'+
  '<div class="example-row"><div><strong>Your program should have:</strong><ul class="task-list"><li><span><strong>Five rings</strong></span></li><li><span>Every circle has a <strong>radius of 35</strong></span></li><li><span>The turtle moves forward <strong>40 pixels after every circle</strong></span></li></ul></div>'+exampleImage('stretched')+'</div>'+
  '<div class="mini-note">You already saw the original slinky in 1.1.2. Compare your new spacing with that example. The checker looks at the commands your program executes.</div>'+
  '<div class="resource-links"><a href="/turtle/" target="_blank" rel="noopener">Turtle command reference ↗</a></div>';
}
function traceContent(){
  var table=TRACE.map(function(command,i){
    return '<tr><td>'+(i+1)+'</td><td><input class="line-field" aria-label="Line number for step '+(i+1)+'" data-answer="line'+i+'" inputmode="numeric" autocomplete="off"></td><td><input aria-label="Command for step '+(i+1)+'" data-answer="command'+i+'" autocomplete="off" spellcheck="false"></td></tr>';
  }).join("");
  var ex=["circle(50)","forward(25)","circle(20)"];
  return '<h2>Sequencing with Trace Tables</h2>'+
    '<p>A <strong>trace table</strong> is a way to test a program by stepping through each line of code as the program runs. We\'ll come back to trace tables all year. For now, here\'s a simple start.</p>'+
    '<div class="trace-example"><div class="trace-example-label">Example</div>'+
      '<div class="trace-layout"><pre class="codebox">'+ex.map(function(l,i){return (i+1)+'   '+l}).join("\n")+'</pre>'+
      '<table class="trace-table trace-filled"><thead><tr><th>Step</th><th>Line</th><th>Command</th></tr></thead><tbody>'+
        ex.map(function(l,i){return '<tr><td>'+(i+1)+'</td><td class="mono">'+(i+1)+'</td><td class="mono">'+l+'</td></tr>'}).join("")+'</tbody></table></div>'+
      '<p class="trace-why">Line 1 runs first, then line 2, and the program ends with line 3. Each step is one command, written exactly as it appears in the code.</p></div>'+
    '<h3>Your turn: complete the trace table for this program</h3>'+
    '<p>Fill in the <strong>line number</strong> and the <strong>exact command</strong> for each step, in the order they run.</p>'+
    '<div class="trace-layout"><pre class="codebox">'+TRACE.map(function(line,i){return (i+1)+'   '+line}).join("\n")+'</pre>'+
    '<table class="trace-table"><thead><tr><th>Step</th><th>Line</th><th>Command</th></tr></thead><tbody>'+table+'</tbody></table></div>'+
    '<div class="mini-note">In this first example, each line runs once. Later, loops and functions will make the order more interesting.</div>'+
    '<div class="resource-links"><a href="/tracetable/" target="_blank" rel="noopener">Explore the animated trace table ↗</a></div>';
}
function coilContent(){
  return '<h2>Slinky Coil Challenge</h2><p>Create a fun slinky-like pattern using only <code>circle()</code> and <code>forward()</code>.</p>'+
  '<div class="example-row"><div><strong>Requirements</strong><ul class="task-list"><li><span>Use <code>circle()</code> at least <strong>6 times</strong></span></li><li><span>Use <code>forward()</code> at least <strong>6 times</strong></span></li><li><span>Use at least <strong>2 different sizes</strong> of circle</span></li></ul></div>'+exampleImage('coil')+'</div>'+
  '<div class="mini-note">Experiment with different circle sizes and forward distances. Your drawing can look different from the example. Add a comment describing what your pattern looks like to you.</div>'+
  '<p>Click <strong>Run</strong> to view your creation, then check your program when ready.</p>';
}
function coilCommandExamples(){
  var examples=[
    {
      command:"bgcolor",title:"Background color",
      explanation:"Set the color of the whole Turtle World. Put this command near the top of your program.",
      samples:[
        {value:'"white"',background:"white",caption:"White background"},
        {value:'"lavender"',background:"lavender",caption:"Lavender background"}
      ]
    },
    {
      command:"color",title:"Pen color",
      explanation:"Set the color of the lines the turtle draws next. Call it again before a ring to switch colors.",
      samples:[
        {value:'"purple"',ink:"purple",caption:"Purple line"},
        {value:'"teal"',ink:"teal",caption:"Teal line"}
      ]
    },
    {
      command:"pensize",title:"Line thickness",
      explanation:"Set the pen width in pixels. The turtle keeps using that width until you change it.",
      samples:[
        {value:"2",width:2,caption:"2 pixels wide"},
        {value:"5",width:5,caption:"5 pixels wide"}
      ]
    }
  ];
  return examples.map(function(example){
    var pair=example.samples.map(function(sample){
      // These style values come from the fixed examples above.
      var style="--sample-bg:"+(sample.background||"white")+";--sample-ink:"+(sample.ink||"#263747")+
        ";--sample-width:"+(sample.width||2)+"px";
      return '<figure class="coil-command-sample">'+
        '<code>'+example.command+'(<mark>'+escapeHtml(sample.value)+'</mark>)<br>circle(20)</code>'+
        '<div class="coil-command-world" style="'+style+'" aria-hidden="true"><span></span></div>'+
        '<figcaption>'+sample.caption+'</figcaption>'+
      '</figure>';
    }).join("");
    return '<section class="coil-command-card">'+
      '<h4>'+example.title+'</h4><p>'+example.explanation+'</p>'+
      '<div class="coil-command-pair">'+pair+'</div>'+
    '</section>';
  }).join("");
}

function colorsContent(){
  var demo=[
    'bgcolor("lavender")',
    'color("purple")',
    "pensize(2)",
    "circle(24)",
    "forward(25)",
    "",
    'color("#007F8B")',
    "pensize(5)",
    "circle(36)",
    "forward(25)"
  ].join("\n");
  return '<h2>Colored Slinky Coil</h2><p>Remix your Slinky Coil Challenge with your own colors, line thickness, and ring pattern.</p>'+
    '<h3>What does each command change?</h3>'+
    '<p>Each example draws the same circle. Compare the two results when you change the highlighted value.</p>'+
    coilCommandExamples()+
    '<h3>Try them together</h3>'+
    '<p>Run this two-ring demo in <code>main.py</code>. Put color names and hex codes in quotes. Use a number without quotes for <code>pensize()</code>.</p>'+
    '<pre class="codebox">'+escapeHtml(demo)+'</pre>'+
    '<h3>Make your own coil</h3>'+
    '<p>Build on the demo or start with your code from 1.1.6. Use the dropdown to explore five ideas. Choose your own colors, spacing, and ring sizes.</p>'+
    '<div class="example-row"><div><strong>Requirements</strong><ul class="task-list">'+
      '<li><span>Draw at least <strong>6 circles</strong> with at least <strong>2 different radii</strong>.</span></li>'+
      '<li><span>Use <code>forward()</code> at least <strong>6 times</strong> to space out the rings.</span></li>'+
      '<li><span>Use <code>color()</code> to draw the rings in at least <strong>2 different colors</strong>.</span></li>'+
      '<li><span>Set one background color with <code>bgcolor()</code>.</span></li>'+
      '<li><span>Use <code>pensize()</code> at least <strong>once</strong>.</span></li>'+
    '</ul></div>'+exampleImage("colors")+'</div>'+
    '<p>Click <strong>Run</strong> to see your coil, then click <strong>Check my work</strong>.</p>'+
    '<div class="resource-links"><a href="/hex/" target="_blank" rel="noopener">Hex color picker ↗</a><a href="/turtle/" target="_blank" rel="noopener">Command reference ↗</a></div>';
}

/* Section 1.2 · student activities, using the shared course state. */
var demoInstance=null;
function isProgramDemo(id){return id==="1.2.3"||id==="1.2.7"}
function isResponseEditor(id){return id==="1.2.4"||id==="1.2.6"}
var POP_QUESTIONS=[
  ["pop1","According to the data in the table, which language is currently in the top position?","Use the current ranking, not a screenshot."],
  ["pop2","Scroll down to the TIOBE Programming Community Index graph. In the bottom key, hover over Python. What does this graph tell us about the popularity of the Python programming language over the last 20 years?","On a touch screen, tap Python in the legend or examine its line."],
  ["pop3","How many years did Python earn the Language of the Year designation?","Open Python’s page from the ranking table and count the listed years."],
  ["pop4","Considering all this information, do you feel that Python is a programming language worth learning? Explain why using information you explored in this activity.","Support your opinion with evidence from the ranking or graph."]
];
var HISTORY_QUESTIONS=[
  ["hist1","Who was the first person to create a machine algorithm (aka computer program)? In what year?"],
  ["hist2","Who created what is known as the first programming language for computers? What was the program called?"],
  ["hist3","What did the creation of Assembly Language do?"],
  ["hist4","What is the oldest programming language that is said to still be in use today? When was it created?"],
  ["hist5","When was Python invented? Name one company that uses this language."],
  ["hist6","Name one programming language developed in the 21st Century and the year it was invented."]
];
function hierarchyContent(){
  return '<p class="demo-intro">Click <strong>Run</strong>, then enter the four languages in the Console, starting with the highest level. Watch Python build the pyramid as you answer.</p>'+window.TurtleProgrammingDemos.shell();
}
function researchContent(title,intro,questions,links){
  return '<h2>'+escapeHtml(title)+'</h2><div class="research-editor-layout"><section class="research-doc" aria-label="Response editor"><header class="demo-panel-head"><span class="demo-file-icon">TXT</span><strong>responses.txt</strong><span class="demo-quiet">Editable answers</span></header><div class="research-doc-body">'+questions.map(function(q,i){
    return '<div class="response-line"><span class="response-line-num" aria-hidden="true">'+(i*2+1)+'</span><label class="response-question-text" for="answer-'+q[0]+'">'+(i+1)+'. '+escapeHtml(q[1])+'</label></div><div class="response-line"><span class="response-line-num" aria-hidden="true">'+(i*2+2)+'</span><div class="response-answer"><textarea id="answer-'+q[0]+'" data-answer="'+q[0]+'" rows="1" placeholder="Type your answer here…" spellcheck="true"></textarea>'+(q[2]?'<p class="field-help">'+escapeHtml(q[2])+'</p>':'')+'</div></div>';
  }).join("")+'</div><div class="response-doc-status"><span>Plain text</span><span id="responseCount" role="status"></span></div></section><aside class="response-editor-sidebar"><h3>Instructions</h3><p>'+intro+'</p><div class="resource-links">'+links+'</div></aside></div>';
}
function paintResponseEditor(){
  var fields=Array.from(body.querySelectorAll(".research-doc [data-answer]"));
  var count=fields.filter(function(f){return f.value.trim()}).length;
  fields.forEach(function(f){f.style.height="auto";f.style.height=Math.max(42,f.scrollHeight+2)+"px"});
  var elCount=el("responseCount");if(elCount)elCount.textContent=count+" of "+fields.length+" answered";
}
function popularityContent(){
  return researchContent("Popularity of Programming Languages","Use the live TIOBE Index to investigate current programming language popularity. Record your findings below.",POP_QUESTIONS,'<a href="https://www.tiobe.com/tiobe-index/" target="_blank" rel="noopener noreferrer">Open the live TIOBE Index ↗</a><a href="/TIOBE.html" target="_blank" rel="noopener">Explore the ranking explained ↗</a>');
}
function timelineArticleContent(){
  return '<h2>A Timeline of Programming Languages</h2><p>Explore the interactive story of programming languages. Notice who developed each language, when it appeared, and what problem it was designed to solve.</p><div class="reading-card"><h3>Programming language history</h3><p>From Ada Lovelace’s early algorithm to modern programming languages, explore the milestones and their interactive examples.</p><div class="resource-links"><a href="/timeline/" target="_blank" rel="noopener">Read the timeline article ↗</a></div></div><div class="mini-note">As you read, look for early machine algorithms, Plankalkül, Assembly, Fortran, Python, and languages developed after 2000. For the company example, use the <a href="https://www.python.org/success-stories/" target="_blank" rel="noopener noreferrer">Python success stories ↗</a>. For the continued use of early scientific languages, see <a href="https://www.ibm.com/history/fortran" target="_blank" rel="noopener noreferrer">IBM’s Fortran history ↗</a>. Return here when you finish reading.</div>'+field("readingNote","What surprised you about how languages changed over time? (Optional)","One observation from the article.",2);
}
function historyResponseContent(){
  return researchContent("A Timeline of Programming Languages: Response","Answer the six questions using the programming language timeline and its related resources.",HISTORY_QUESTIONS,'<a href="/timeline/" target="_blank" rel="noopener">Reopen the timeline ↗</a><a href="https://www.python.org/success-stories/" target="_blank" rel="noopener noreferrer">Python success stories ↗</a><a href="https://www.ibm.com/history/fortran" target="_blank" rel="noopener noreferrer">IBM’s Fortran history ↗</a>');
}
function researchCheck(questions){
  var d=answers(),missing=questions.map(function(q,i){return String(d[q[0]]||"").trim()?null:i+1}).filter(Boolean);
  if(missing.length){makeFeedback(false,"Complete every response before continuing.",missing.map(function(i){return "Question "+i+" is blank."}));return}
  completeAndNext();
}
function timelineBuilderContent(){
  return '<p class="demo-intro">Use the <a href="/timeline/" target="_blank" rel="noopener">timeline article ↗</a>. Click <strong>Run</strong> and enter five different languages and their years in the Console, from earliest to latest. Python draws the timeline as you go.</p>'+window.TurtleProgrammingDemos.shell();
}
function mountDemo(id){
  var draft=answers();
  if(!draft.demoSession){
    var inputs=[];
    if(id==="1.2.3"){for(var i=0;i<4&&draft["level"+i];i++)inputs.push(String(draft["level"+i]));}
    else{for(var i=0;i<5&&draft["lang"+i]&&draft["year"+i];i++){inputs.push(String(draft["lang"+i]));inputs.push(String(draft["year"+i]));}}
    draft.demoSession={inputs:inputs,passed:false,showCode:true};
  }
  state.checks[id]=!!draft.demoSession.passed;
  demoInstance=window.TurtleProgrammingDemos.mount(body,id,{
    inputs:draft.demoSession.inputs,passed:draft.demoSession.passed,showCode:draft.demoSession.showCode,
    onSave:function(session){draft.demoSession=session;persist();if(LESSONS[currentIndex].id===id)refreshAction()},
    onStart:function(){state.checks[id]=false;persist();el("activityFeedback").hidden=true;refreshAction();setStatus("Program running · use the console")},
    onReset:function(){state.checks[id]=false;persist();el("activityFeedback").hidden=true;refreshAction();setStatus("Ready · click Run")},
    onResult:function(ok,msg,celebrateNow){state.checks[id]=ok;persist();refreshAction();makeFeedback(ok,msg,[]);if(ok&&celebrateNow)celebrate(id==="1.2.3"?"Hierarchy complete!":"Timeline created!");setStatus(ok?"Program completed · progress saved":"Run completed · review the output")}
  });
}
function contentFor(id){
  switch(id){
    case "1.1.1":return videoContent("rOL_hje-rio","Intro to Python with the Turtle");
    case "1.1.2":return slinkyContent();
    case "1.1.3":return quizContent();
    case "1.1.4":return stretchedContent();
    case "1.1.5":return traceContent();
    case "1.1.6":return coilContent();
    case "1.1.7":return colorsContent();
    case "1.2.1":return videoContent("Mqjp92qp1yU","Programming Languages");
    case "1.2.2":return quizContent();
    case "1.2.3":return hierarchyContent();
    case "1.2.4":return popularityContent();
    case "1.2.5":return timelineArticleContent();
    case "1.2.6":return historyResponseContent();
    case "1.2.7":return timelineBuilderContent();
    default:return "";
  }
}
/* ---- Video lessons: YouTube player API for timestamps, speed, skipping ---- */
var ytPlayer=null,ytApiState="none",ytQueue=[];
function fmtTime(t){t=Math.max(0,Math.floor(t));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}
function parseTime(x){var m=/^(\d+):(\d{2})$/.exec(x);return m?Number(m[1])*60+Number(m[2]):null}
function videoStatus(msg){var n=el("videoStatus");if(n)n.textContent=msg||""}
function withYT(cb){
  if(window.YT&&window.YT.Player){cb();return}
  ytQueue.push(cb);
  if(ytApiState!=="none")return;
  ytApiState="loading";
  var prev=window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady=function(){ytApiState="ready";if(prev)try{prev()}catch(e){};var q=ytQueue;ytQueue=[];q.forEach(function(f){f()})};
  var tag=document.createElement("script");tag.src="https://www.youtube.com/iframe_api";
  tag.onerror=function(){ytApiState="failed";videoStatus("Video tools unavailable on this network — notes still save.")};
  document.head.appendChild(tag);
}
var vpTimer=null,vpDur=0,vpLastT=null,vpSaveTick=0,vpFallbackTimer=null;
function watchData(){var d=answers();if(typeof d.watched!=="string")d.watched="";return d}
function watchedBits(){return watchData().watched}
function markSecond(sec){
  var d=watchData(),w=d.watched;if(!vpDur||sec<0||sec>=vpDur)return;
  if(w.length<vpDur)w=w+"0".repeat(vpDur-w.length);
  if(w[sec]==="1")return;
  d.watched=w.slice(0,sec)+"1"+w.slice(sec+1);
}
function watchedPct(){var w=watchedBits();if(!vpDur)return 0;var n=0;for(var i=0;i<Math.min(w.length,vpDur);i++)if(w[i]==="1")n++;return Math.round(n/vpDur*100)}
function furthestWatched(){var w=watchedBits();return w.lastIndexOf("1")}
function videoUnlocked(){var id=LESSONS[currentIndex].id;return !!state.done[id]||!!state.checks[id]}
function paintVideo(){
  if(!el("vpTrack"))return;
  var t=playerOk()?ytPlayer.getCurrentTime():0,w=watchedBits();
  el("vpTime").textContent=fmtTime(t)+" / "+(vpDur?fmtTime(vpDur):"–:––");
  if(vpDur){
    el("vpHead").style.left=(t/vpDur*100)+"%";
    // watched segments → gradient stops
    var stops=[],i=0;
    while(i<vpDur){var on=w[i]==="1",j=i;while(j<vpDur&&(w[j]==="1")===on)j++;stops.push((on?"var(--vp-on)":"transparent")+" "+(i/vpDur*100)+"% "+(j/vpDur*100)+"%");i=j}
    el("vpWatched").style.background="linear-gradient(90deg,"+stops.join(",")+")";
  }
  var pct=watchedPct(),unlocked=videoUnlocked();
  el("vpMeterFill").style.width=Math.min(100,pct/WATCH_NEEDED*100)+"%";
  el("vpMeterFill").parentNode.classList.toggle("done",unlocked);
  el("vpMeterText").textContent=unlocked?"✓ Watched "+pct+"% · you can continue":"Watched "+pct+"% · watch at least "+WATCH_NEEDED+"% to continue";
  paintChapters(t);paintTranscript(t);
  var cps=vxCheckpoints(LESSONS[currentIndex].id),cdone=cps.filter(function(_,i){var c=cpState()[i];return c&&(c.pick!==undefined||c.ok)}).length;
  if(cps.length&&!unlocked)el("vpMeterText").textContent+=" · predictions "+cdone+"/"+cps.length;
  if(!unlocked&&pct>=WATCH_NEEDED&&checkpointsDone()){state.checks[LESSONS[currentIndex].id]=true;persist();refreshAction();makeFeedback(true,"Video watched. Click Mark watched & Next to continue.",[])}
}
function paintChapters(t){
  var list=el("chapterList"),ch=VIDEO_CHAPTERS[LESSONS[currentIndex].id]||[];
  if(!list)return;
  if(!ch.length){list.hidden=true;return}
  list.hidden=false;
  var w=watchedBits();
  if(!list.dataset.built||list.dataset.built!==String(vpDur)){
    list.dataset.built=String(vpDur);
    list.innerHTML='<div class="watch-label">Chapters</div>'+ch.map(function(c,i){return '<button type="button" class="chapter" data-chapter="'+i+'"><span class="ch-time">'+fmtTime(c[0])+'</span><span class="ch-title">'+escapeHtml(c[1])+'</span><span class="ch-state"></span></button>'}).join("");
    el("vpTicks").innerHTML=vpDur?ch.map(function(c){return '<i style="left:'+(c[0]/vpDur*100)+'%"></i>'}).join(""):"";
  }
  ch.forEach(function(c,i){
    var start=c[0],end=i+1<ch.length?ch[i+1][0]:(vpDur||start+1),n=0,tot=Math.max(1,end-start);
    for(var k=start;k<end;k++)if(w[k]==="1")n++;
    var btn=list.querySelector('[data-chapter="'+i+'"]');if(!btn)return;
    var done=n/tot>=0.9;
    btn.classList.toggle("watched",done);
    btn.classList.toggle("current",t>=start&&t<end);
    btn.querySelector(".ch-state").textContent=done?"✓":(n?Math.round(n/tot*100)+"%":"");
  });
}
function videoTick(){
  if(!playerOk())return;
  if(!vpDur){var d0=Math.floor(ytPlayer.getDuration()||0);if(d0>0){vpDur=d0;paintChapters(0)}}
  var st=ytPlayer.getPlayerState&&ytPlayer.getPlayerState(),t=ytPlayer.getCurrentTime();
  if(cpOpen!==null&&st===1){ytPlayer.pauseVideo();return}
  el("vpPlay")&&(el("vpPlay").textContent=st===1?"❚❚":"▶");
  if(st===1&&vpLastT!==null&&t>=vpLastT&&t-vpLastT<2.5&&cpOpen===null){
    var cps=vxCheckpoints(LESSONS[currentIndex].id),cs=cpState();
    for(var ci=0;ci<cps.length;ci++){if(!(cs[ci]&&(cs[ci].pick!==undefined||cs[ci].ok))&&cps[ci].at>vpLastT-0.01&&cps[ci].at<=t+0.01){vpLastT=t;showCheckpoint(ci);paintVideo();return}}
  }
  if(st===1&&vpLastT!==null&&t>=vpLastT&&t-vpLastT<2.5){
    checkReveals(vpLastT,t);
    for(var s0=Math.floor(vpLastT);s0<=Math.floor(t);s0++)markSecond(s0);
    if(++vpSaveTick%8===0)persist();
  }
  vpLastT=t;
  paintVideo();
}
function videoFallback(reason){
  // Tracking isn't possible (YouTube API blocked): give back normal controls and don't lock students out.
  var f=el("ytPlayer");if(!f||f.dataset.fallback)return;
  f.dataset.fallback="1";
  f.src=f.src.replace("controls=0","controls=1").replace("&disablekb=1","").replace("&fs=0","");
  var bar=document.querySelector(".vp-bar");if(bar)bar.hidden=true;
  var id=LESSONS[currentIndex].id;state.checks[id]=true;persist();refreshAction();
  var m=el("vpMeterText");if(m)m.textContent="Watch-time tracking isn't available on this network. Watch the whole video, then continue.";
}
function ensureSound(){
  // Browsers may start an embedded video muted when Play is pressed outside it; unmute on the student's click.
  try{if(!userMuted&&ytPlayer.isMuted())ytPlayer.unMute();if(!userMuted&&ytPlayer.getVolume()===0)ytPlayer.setVolume(80)}catch(e){}
  setTimeout(paintVolume,80);
}
var userMuted=false;
function paintVolume(){
  if(!playerOk()||!el("vpMute"))return;
  var m=ytPlayer.isMuted(),v=ytPlayer.getVolume();
  el("vpMute").textContent=m||v===0?"🔇":v<50?"🔉":"🔊";
  el("vpVolume").value=m?0:v;
}
function vxTranscript(id){var x=window.TurtleCourseVideoExtras;return (x&&x.transcripts[id])||[]}
function vxCheckpoints(id){var x=window.TurtleCourseVideoExtras;return (x&&x.checkpoints[id])||[]}
function cpState(){var d=answers();if(!d.cp||typeof d.cp!=="object")d.cp={};return d.cp}
function checkpointsDone(){var id=LESSONS[currentIndex].id,c=cpState();return vxCheckpoints(id).every(function(_,i){return c[i]&&(c[i].pick!==undefined||c[i].ok)})}
var cpOpen=null;
function showCheckpoint(i){
  var id=LESSONS[currentIndex].id,cp=vxCheckpoints(id)[i],box=el("cpOverlay");if(!cp||!box)return;
  cpOpen=i;if(playerOk())ytPlayer.pauseVideo();
  box.innerHTML='<div class="cp-card"><div class="cp-kicker">⏸ Prediction '+(i+1)+' of '+vxCheckpoints(id).length+' · make your best guess, then watch</div>'+
    '<div class="cp-q">'+escapeHtml(cp.q)+'</div><div class="cp-choices">'+cp.choices.map(function(c,j){
      return '<button type="button" class="cp-choice" data-cp="'+i+'" data-choice="'+j+'"><b>'+"ABCD"[j]+'</b>'+escapeHtml(c)+'</button>';
    }).join("")+'</div><div class="cp-feedback" id="cpFeedback" aria-live="polite">There\'s no penalty for guessing wrong. Guessing first helps you notice what happens.</div></div>';
  box.hidden=false;
  var first=box.querySelector(".cp-choice");if(first)first.focus();
}
function answerCheckpoint(i,j){
  var c=cpState();c[i]={pick:j};persist();
  var box=el("cpOverlay"),btn=box.querySelector('[data-choice="'+j+'"]'),fb=el("cpFeedback");
  box.querySelectorAll(".cp-choice").forEach(function(b){b.disabled=true});
  btn.classList.add("picked");fb.className="cp-feedback good";fb.textContent="Locked in! Now watch and see if you're right.";
  ensureSound();
  setTimeout(function(){box.hidden=true;cpOpen=null;if(playerOk())ytPlayer.playVideo();paintVideo()},1100);
}
/* After the answer appears in the video, compare it with the student's prediction. */
function checkReveals(prevT,t){
  var cps=vxCheckpoints(LESSONS[currentIndex].id),cs=cpState();
  cps.forEach(function(cp,i){
    var st=cs[i];if(!st||st.pick===undefined||st.revealed)return;
    var at=cp.reveal||cp.at+5;
    if(at>prevT-0.01&&at<=t+0.01){st.revealed=true;persist();showReveal(cp,st.pick)}
  });
}
function showReveal(cp,pick){
  var wrap=document.querySelector("#vpBox .video-wrap");if(!wrap)return;
  var old=document.getElementById("cpReveal");if(old)old.remove();
  var right=pick===cp.answer,n=document.createElement("div");
  n.id="cpReveal";n.className="cp-reveal "+(right?"right":"wrong");n.setAttribute("role","status");
  n.innerHTML='<button type="button" class="cp-reveal-x" aria-label="Close">✕</button>'+
    '<div class="cpr-head">'+(right?"🎯 You predicted it!":"🤔 Not what you predicted")+'</div>'+
    '<div class="cpr-line">You guessed: <b>'+escapeHtml(cp.choices[pick])+'</b></div>'+
    (right?'':'<div class="cpr-line">What happened: <b>'+escapeHtml(cp.choices[cp.answer])+'</b></div>')+
    (cp.why?'<div class="cpr-why">'+escapeHtml(cp.why)+'</div>':'');
  wrap.appendChild(n);
  n.querySelector(".cp-reveal-x").addEventListener("click",function(){n.remove()});
  setTimeout(function(){if(n.parentNode){n.classList.add("out");setTimeout(function(){n.remove()},400)}},right?6000:9000);
}
function paintTranscript(t){
  var pane=el("transcriptPane");if(!pane||pane.hidden)return;
  var lines=vxTranscript(LESSONS[currentIndex].id),cur=-1;
  for(var i=0;i<lines.length;i++){if(lines[i][0]<=t)cur=i;else break}
  if(String(cur)===pane.dataset.cur)return;
  pane.dataset.cur=String(cur);
  pane.querySelectorAll(".tr-line.now").forEach(function(n){n.classList.remove("now")});
  var now=pane.querySelector('[data-tline="'+cur+'"]');
  if(now){now.classList.add("now");if(!pane.matches(":hover"))now.scrollIntoView({block:"center",behavior:"smooth"})}
}
function setupVideo(){
  ytPlayer=null;vpDur=0;vpLastT=null;clearInterval(vpTimer);clearTimeout(vpFallbackTimer);
  var frameEl=el("ytPlayer");if(!frameEl)return;
  vpFallbackTimer=setTimeout(function(){if(!playerOk())videoFallback("timeout")},12000);
  withYT(function(){
    if(!document.body.contains(frameEl))return;
    try{ytPlayer=new YT.Player(frameEl,{events:{
      onReady:function(){if(!document.body.contains(frameEl)||!el("ytPlayer"))return;clearTimeout(vpFallbackTimer);setTimeout(paintVolume,50);videoStatus("");vpDur=Math.floor(ytPlayer.getDuration()||0);paintVideo()},
      onStateChange:function(){if(!document.body.contains(frameEl)||!el("ytPlayer"))return;vpLastT=playerOk()?ytPlayer.getCurrentTime():null;videoTick()},
      onError:function(){if(document.body.contains(frameEl)&&el("ytPlayer"))videoFallback("error")}
    }})}catch(e){ytPlayer=null}
  });
  if(ytApiState==="failed")videoFallback("blocked");
  vpTimer=setInterval(function(){if(!el("vpTrack")){clearInterval(vpTimer);persist();return}videoTick()},500);
  renderStamps();paintVideo();
}
function videoSeek(t,allowAhead){
  if(!needPlayer())return false;
  if(!allowAhead){
    var limit=Math.max(furthestWatched()+1,Math.floor(ytPlayer.getCurrentTime()));
    if(t>limit+1){videoStatus("You haven't watched past here yet. Use a chapter to jump ahead.");setTimeout(function(){videoStatus("")},2500);return false}
  }
  ytPlayer.seekTo(t,true);vpLastT=t;return true;
}
function playerOk(){return ytPlayer&&typeof ytPlayer.getCurrentTime==="function"}
function needPlayer(){if(playerOk())return true;videoStatus("Start the video first, then try again.");return false}
function notesBox(){return el("answer-notes")}
function saveNotes(){var n=notesBox();if(n)n.dispatchEvent(new Event("input",{bubbles:true}))}
function insertAtCursor(text){
  var n=notesBox();if(!n)return;
  var start=n.selectionStart!=null?n.selectionStart:n.value.length,end=n.selectionEnd!=null?n.selectionEnd:start;
  var before=n.value.slice(0,start),pre=(before&&!/\n$/.test(before))?"\n":"";
  n.value=before+pre+text+n.value.slice(end);
  var pos=(before+pre+text).length;n.focus();n.setSelectionRange(pos,pos);saveNotes();
}
function renderStamps(){
  var list=el("stampList"),n=notesBox();if(!list||!n)return;
  var seen={},chips=[];
  (n.value.match(/\[(\d+:\d{2})\]/g)||[]).forEach(function(m){var t=m.slice(1,-1);if(!seen[t]){seen[t]=1;chips.push(t)}});
  chips.sort(function(a,b){return parseTime(a)-parseTime(b)});
  list.innerHTML=chips.length?'<span class="watch-label">Jump to</span>'+chips.map(function(t){return '<button type="button" class="stamp-chip" data-seek="'+t+'">▶ '+t+'</button>'}).join(""):"";
}
function stampNow(){if(!needPlayer())return;insertAtCursor("["+fmtTime(ytPlayer.getCurrentTime())+"] ");videoStatus("")}
function pauseAndWrite(){
  if(playerOk()){try{ytPlayer.pauseVideo()}catch(e){}}
  var n=notesBox();if(!n)return;
  if(playerOk())insertAtCursor("["+fmtTime(ytPlayer.getCurrentTime())+"] ");else n.focus();
}
body.addEventListener("click",function(event){
  var t=event.target.closest("button");if(!t||!body.contains(t))return;
  if(t.id==="stampBtn"){stampNow();return}
  if(t.id==="pauseNoteBtn"){pauseAndWrite();return}
  if(t.id==="copyNotesBtn"){
    var n=notesBox();if(!n)return;
    var text=LESSONS[currentIndex].id+" "+LESSONS[currentIndex].name+" — notes\n\n"+n.value;
    (navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject()).then(function(){t.textContent="Copied ✓";setTimeout(function(){t.textContent="Copy"},1500)},function(){n.select();document.execCommand("copy")});
    return;
  }
  if(t.dataset.prompt){insertAtCursor("Q: "+t.dataset.prompt+"\nA: ");t.classList.add("used");return}
  if(t.dataset.seek){if(videoSeek(parseTime(t.dataset.seek),true))ytPlayer.playVideo();return}
  if(t.dataset.videoSkip){if(!needPlayer())return;videoSeek(Math.max(0,ytPlayer.getCurrentTime()+Number(t.dataset.videoSkip)),false);return}
  if(t.dataset.chapter!==undefined){var c=(VIDEO_CHAPTERS[LESSONS[currentIndex].id]||[])[Number(t.dataset.chapter)];if(c&&videoSeek(c[0],true)){ensureSound();ytPlayer.playVideo()}return}
  if(t.dataset.choice!==undefined){answerCheckpoint(Number(t.dataset.cp),Number(t.dataset.choice));return}
  if(t.dataset.tline!==undefined){var ln=vxTranscript(LESSONS[currentIndex].id)[Number(t.dataset.tline)];if(ln&&videoSeek(ln[0],true)){if(cpOpen===null){ensureSound();ytPlayer.playVideo()}paintVideo()}return}
  if(t.dataset.tab){
    body.querySelectorAll(".np-tab").forEach(function(b){var on=b===t;b.classList.toggle("on",on);b.setAttribute("aria-selected",String(on))});
    el("notesPane").hidden=t.dataset.tab!=="notes";el("transcriptPane").hidden=t.dataset.tab!=="transcript";
    if(t.dataset.tab==="transcript"){el("transcriptPane").dataset.cur="";paintVideo()}
    return;
  }
  if(t.id==="vpMute"){if(!needPlayer())return;if(ytPlayer.isMuted()||ytPlayer.getVolume()===0){ytPlayer.unMute();userMuted=false;if(ytPlayer.getVolume()===0)ytPlayer.setVolume(80)}else{ytPlayer.mute();userMuted=true}setTimeout(paintVolume,60);return}
  if(t.id==="vpPlay"){if(cpOpen!==null)return;if(!needPlayer())return;ensureSound();if(ytPlayer.getPlayerState()===1)ytPlayer.pauseVideo();else ytPlayer.playVideo();return}
  if(t.id==="vpFull"){var box=el("vpBox");if(document.fullscreenElement)document.exitFullscreen();else if(box.requestFullscreen)box.requestFullscreen();return}
  if(t.dataset.videoSpeed){
    if(!needPlayer())return;ytPlayer.setPlaybackRate(Number(t.dataset.videoSpeed));
    body.querySelectorAll(".vt-speed").forEach(function(b){b.classList.toggle("on",b===t)});return;
  }
});
body.addEventListener("input",function(e){
  if(e.target.id==="vpVolume"&&playerOk()){var v=Number(e.target.value);ytPlayer.setVolume(v);if(v>0){ytPlayer.unMute();userMuted=false}else{ytPlayer.mute();userMuted=true}el("vpMute").textContent=v===0?"🔇":v<50?"🔉":"🔊"}
});
body.addEventListener("change",function(e){
  if(e.target.id==="vpSpeed"&&playerOk())ytPlayer.setPlaybackRate(Number(e.target.value));
  if(e.target.id==="vpReset"&&e.target.value!==""){
    var v=e.target.value,l=LESSONS[currentIndex],ch=VIDEO_CHAPTERS[l.id]||[],d=watchData();e.target.value="";
    if(v==="all"){
      if(!confirm("Reset all watch progress for this video? It will look like you've never watched it."))return;
      d.watched="";delete d.cp;delete state.checks[l.id];delete state.done[l.id];el("cpOverlay").hidden=true;cpOpen=null;
      if(playerOk()){ytPlayer.pauseVideo();ytPlayer.seekTo(0,true)}vpLastT=0;
    }else{
      var i=Number(v),start=ch[i][0],end=i+1<ch.length?ch[i+1][0]:vpDur;
      vxCheckpoints(l.id).forEach(function(c,k){if(c.at>=start&&c.at<end&&d.cp)delete d.cp[k]});
      var w=d.watched;for(var k=start;k<end&&k<w.length;k++)w=w.slice(0,k)+"0"+w.slice(k+1);d.watched=w;
      if(watchedPct()<WATCH_NEEDED){delete state.checks[l.id];delete state.done[l.id]}
      if(playerOk()){ytPlayer.seekTo(start,true);ytPlayer.pauseVideo()}vpLastT=start;
    }
    persist();updateProgress();renderMenu();refreshAction();el("activityFeedback").hidden=true;
    var list=el("chapterList");if(list)delete list.dataset.built;paintVideo();
    setStatus(v==="all"?"Video progress reset":"Chapter "+(Number(v)+1)+" progress reset");
  }
});
body.addEventListener("click",function(e){
  var tr=e.target.closest("#vpTrack");if(!tr||!vpDur)return;
  var r=tr.getBoundingClientRect();videoSeek(Math.floor((e.clientX-r.left)/r.width*vpDur),false);
});
body.addEventListener("input",function(event){if(event.target.id==="answer-notes"){renderStamps();var s=el("notesSaved");if(s)s.textContent="Saved ✓"}});
document.addEventListener("keydown",function(event){
  var typing=/^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName||"")||event.target.isContentEditable;
  if(cpOpen!==null&&/^[a-dA-D1-4]$/.test(event.key)&&!typing){var cb=el("cpOverlay").querySelector('[data-choice="'+("abcd".indexOf(event.key.toLowerCase())>-1?"abcd".indexOf(event.key.toLowerCase()):Number(event.key)-1)+'"]');if(cb&&!cb.disabled){event.preventDefault();cb.click()}return}
  if(cpOpen!==null&&(event.key===" "||event.key.indexOf("Arrow")===0)&&!typing&&event.target.tagName!=="BUTTON"){event.preventDefault();return}
  if(el("vpPlay")&&!typing&&!event.altKey&&!event.ctrlKey&&!event.metaKey){
    if(event.key===" "&&event.target.tagName!=="BUTTON"){event.preventDefault();el("vpPlay").click();return}
    if(event.key==="m"||event.key==="M"){event.preventDefault();el("vpMute").click();return}
    if((event.key==="ArrowLeft"||event.key==="ArrowRight")&&playerOk()){
      event.preventDefault();
      var nt=ytPlayer.getCurrentTime()+(event.key==="ArrowRight"?5:-5);
      videoSeek(Math.max(0,Math.min(vpDur||nt,nt)),false);paintVideo();return;
    }
    var ch=VIDEO_CHAPTERS[LESSONS[currentIndex].id]||[];
    if(/^[1-9]$/.test(event.key)&&ch[Number(event.key)-1]&&playerOk()){
      event.preventDefault();videoSeek(ch[Number(event.key)-1][0],true);ytPlayer.playVideo();return;
    }
  }
  if(!event.altKey||!el("answer-notes"))return;
  var k=event.key.toLowerCase();
  if(k==="t"){event.preventDefault();stampNow()}else if(k==="n"){event.preventDefault();pauseAndWrite()}
});
function restoreDraft(){
  var data=answers();
  body.querySelectorAll("[data-answer]").forEach(function(input){
    var value=data[input.dataset.answer];
    if(value===undefined)return;
    if(input.type==="radio"){input.checked=String(value)===input.value}
    else input.value=value;
  });
}
function refreshAction(){
  var l=LESSONS[currentIndex],checked=!!state.checks[l.id];
  if(l.type==="video"){var ok=videoUnlocked();action.textContent=ok?"Mark watched & Next →":"Watch the video to continue";action.classList.toggle("locked",!ok);return}
  action.classList.remove("locked");
  if(isProgramDemo(l.id)){action.textContent=checked?"Save & Next →":demoInstance&&demoInstance.waiting()?"Continue in Console":"Run the program";return}
  if(l.type==="quiz"||["1.1.4","1.1.5","1.1.6","1.1.7","1.2.3","1.2.7"].indexOf(l.id)!==-1){
    var pageDone=l.id==="1.2.2"&&!checked&&quizData().solved[quizData().page];
    action.textContent=checked?"Save & Next →":(pageDone?"Next question →":(l.type==="quiz"?"Check answers":l.id==="1.2.7"?"Check timeline":"Check my work"));
  }else action.textContent="Save & Next →";
}
function render(){
  if(demoInstance){demoInstance.dispose();demoInstance=null}
  finishView=false;
  document.querySelectorAll(".confetti,.party-pop").forEach(function(n){n.remove()});
  clearInterval(vpTimer);clearTimeout(vpFallbackTimer);if(ytPlayer&&typeof ytPlayer.destroy==="function")try{ytPlayer.destroy()}catch(e){}ytPlayer=null;cpOpen=null;
  Object.keys(quizWait).forEach(function(k){clearInterval(quizWait[k])});quizWait={};action.disabled=false;
  var l=LESSONS[currentIndex];QUIZ=l.id==="1.2.2"?QUIZ_12:QUIZ_11;
  document.querySelector(".sidebar .kicker").textContent="Unit 1 · Lesson "+l.id.slice(0,3);
  el("breadcrumb").textContent="Unit 1 · Turtle's World · Activity "+(currentIndex+1)+" of "+LESSONS.length;
  el("lessonTitle").textContent=l.id+" "+l.name;
  el("lessonSubtitle").textContent=l.subtitle;
  el("lessonBadge").innerHTML=TYPE_INFO[l.type].icon+'<span>'+escapeHtml(l.kind)+'</span>';el("lessonBadge").className="meta-pill type-"+l.type;
  el("activityCounter").textContent="Instructions";
  document.title=l.id+" "+l.short+" · Python Turtle Course";
  el("activityFeedback").hidden=true;
  body.innerHTML=contentFor(l.id);
  body.scrollTop=0;
  if(window.TurtleCourseExamples)window.TurtleCourseExamples.render(body);
  restoreDraft();
  workspace.classList.toggle("program-demo",isProgramDemo(l.id));
  workspace.classList.toggle("response-editor-mode",isResponseEditor(l.id));
  if(isProgramDemo(l.id))mountDemo(l.id);
  if(isResponseEditor(l.id))paintResponseEditor();
  workspace.classList.toggle("video-mode",l.type==="video");
  if(l.type==="video")setupVideo();
  previous.disabled=currentIndex===0;
  workspace.classList.toggle("no-editor",!l.editor);
  editorCard.hidden=!l.editor;
  workspace.classList.remove("focus-editor");
  setFocusEditor(false);
  editorReady=false;pendingCheck=null;
  if(l.editor){
    var referenceKind=EXAMPLE_FOR_LESSON[l.id];
    var pattern=selectedPattern(referenceKind);
    var referenceCode=pattern?pattern.code:EXAMPLE_PROGRAMS[referenceKind]||"";
    var url="/turtle/workbench.html?embed=course&ui=unit1-console-v2&rev=unit1-overlay-v2&lesson="+encodeURIComponent("turtlecourse-"+l.id)+"&code="+encodeURIComponent(STARTERS[l.id]||"")+(referenceCode?"&overlay="+encodeURIComponent(referenceCode):"");
    if(frame.getAttribute("src")!==url)frame.setAttribute("src",url);
    else editorReady=!!frame.contentWindow;
  }else{
    frame.removeAttribute("src");
  }
  renderMenu();refreshAction();updateProgress();
  var activeNav=menu.querySelector(".lesson-nav.active");if(activeNav){var r=activeNav.getBoundingClientRect(),m=menu.getBoundingClientRect();if(r.left<m.left||r.right>m.right)menu.scrollLeft+=r.left-m.left-(m.width-r.width)/2;if(r.top<m.top||r.bottom>m.bottom)menu.scrollTop+=r.top-m.top-(m.height-r.height)/2;}
  setStatus(state.done[l.id]?"Previously completed · progress saved":"Answers save automatically on this device");
  el("headScore").hidden=true;el("headRetake").hidden=true;
  if(l.type==="quiz")quizPaint();
  if(state.checks[l.id]&&l.type!=="quiz"&&l.type!=="video") {
    var message=l.id==="1.1.5"?"All six rows correct.":l.id==="1.2.3"?"All four hierarchy levels correct.":l.id==="1.2.7"?"Timeline passed its last check.":"Your program passed its last check.";
    makeFeedback(true,message,[]);
  }
  history.replaceState(null,"","#"+l.id);
}
function gotoIndex(i){if(i<0||i>=LESSONS.length)return;currentIndex=i;render();window.scrollTo({top:0,behavior:"auto"})}
function setFocusEditor(on){
  workspace.classList.toggle("focus-editor",on);
  if(expandEditorBtn){expandEditorBtn.setAttribute("aria-pressed",String(on))}
}
function completeAndNext(){
  markDone();
  setStatus("Saved · activity "+(currentIndex+1)+" completed");
  if(currentIndex<LESSONS.length-1){gotoIndex(currentIndex+1)}else if(doneCount()===LESSONS.length)showFinish();else{var remaining=LESSONS.findIndex(function(l){return !state.done[l.id]});gotoIndex(remaining);setStatus("Continue with your remaining activities")}
}
function showFinish(){
  if(demoInstance){demoInstance.dispose();demoInstance=null}
  workspace.classList.remove("program-demo","response-editor-mode");
  finishView=true;el("headScore").hidden=true;el("headRetake").hidden=true;renderMenu();workspace.classList.add("no-editor");workspace.classList.remove("video-mode");editorCard.hidden=true;frame.removeAttribute("src");
  el("breadcrumb").textContent="Unit 1 / Turtle's World";
  el("lessonTitle").textContent="Unit 1 complete";
  el("lessonSubtitle").textContent="You have worked through all "+LESSONS.length+" activities in Turtle's World.";
  el("lessonBadge").textContent=LESSONS.length+" of "+LESSONS.length;
  el("activityCounter").textContent="Finished";el("activityFeedback").hidden=true;
  body.innerHTML='<div class="unit-done"><h3>You have finished Unit 1.</h3><p>You have run programs, tested changes, created Turtle drawings, and explored programming language history and execution.</p></div><div class="resource-links"><a href="/turtle/" target="_blank" rel="noopener">Keep experimenting in Turtle ↗</a><a href="/tracetable/" target="_blank" rel="noopener">Review trace tables ↗</a></div><p>Your completion record stays in this browser.</p>';
  previous.disabled=false;action.textContent="Review Unit 1 ↺";
  history.replaceState(null,"","#complete");
  updateProgress();setStatus("All "+LESSONS.length+" activities completed on this device");
}
function traceCheck(){
  var data=answers(),bad=[];
  TRACE.forEach(function(cmd,i){
    var line=String(data["line"+i]||"").trim(),text=String(data["command"+i]||"").replace(/\s+/g,"");
    if(line!==String(i+1)||text!==cmd.replace(/\s+/g,""))bad.push("Step "+(i+1)+" needs another look.");
  });
  if(bad.length===0){state.checks["1.1.5"]=true;persist();refreshAction();makeFeedback(true,"All six steps are correct. Save and continue.",[]);celebrate("Trace table complete!")}
  else{state.checks["1.1.5"]=false;persist();refreshAction();makeFeedback(false,"Check your line numbers and commands.",bad)}
}
function canonicalColor(context,value){
  if(typeof value!=="string"||!value.trim())return null;
  // Invalid colors leave fillStyle as-is. Try a second starting value when needed.
  context.fillStyle="#000000";
  context.fillStyle=value;
  if(context.fillStyle!=="#000000")return context.fillStyle;
  context.fillStyle="#ffffff";
  context.fillStyle=value;
  return context.fillStyle==="#ffffff"?null:context.fillStyle;
}
function checkCommands(data,id){
  if(!data.run || !data.run.ok)return {ok:false,detail:[data.run&&data.run.error?data.run.error:"Your program did not finish running."]};
  var calls=(data.runtime&&Array.isArray(data.runtime.calls)?data.runtime.calls:[]);
  if(id==="1.1.7"){
    var penColors=new Set(),circleSizes=new Set();
    var colorContext=document.createElement("canvas").getContext("2d");
    var penColor=null,penDown=true,ringCount=0,forwardCount=0;
    var hasBackground=false,hasPenSize=false;
    calls.forEach(function(call){
      switch(call.name){
        case "color":
        case "pencolor":
          penColor=canonicalColor(colorContext,call.str);
          return;
        case "bgcolor":
          hasBackground=!!canonicalColor(colorContext,call.str)||hasBackground;
          return;
        case "pensize":
          hasPenSize=(Number.isFinite(call.num)&&call.num>0)||hasPenSize;
          return;
        case "penup":case "up":case "pu":penDown=false;return;
        case "pendown":case "down":case "pd":penDown=true;return;
        case "forward":
          if(Number.isFinite(call.num)&&call.num!==0)forwardCount++;
          return;
        case "circle":
          if(!penDown||!Number.isFinite(call.num)||call.num===0)return;
          ringCount++;
          circleSizes.add(Math.abs(call.num));
          if(penColor)penColors.add(penColor);
          return;
      }
    });
    var tests=[
      {ok:ringCount>=6,msg:"Draw at least 6 circles. Found "+ringCount+"."},
      {ok:forwardCount>=6,msg:"Use forward() at least 6 times. Found "+forwardCount+"."},
      {ok:circleSizes.size>=2,msg:"Draw at least 2 different circle sizes. Found "+circleSizes.size+"."},
      {ok:penColors.size>=2,msg:"Set at least 2 different pen colors before drawing circles. Found "+penColors.size+"."},
      {ok:hasBackground,msg:"Set a background color with bgcolor()."},
      {ok:hasPenSize,msg:"Set a positive pen width with pensize() at least once."}
    ];
    return {ok:tests.every(function(test){return test.ok}),detail:tests.map(function(test){return (test.ok?"✓ ":"• ")+test.msg})};
  }
  if(id==="1.1.6"){
    var rings=calls.filter(function(c){return c.name==="circle"});
    var moves=calls.filter(function(c){return c.name==="forward"});
    var radii=new Set(rings.map(function(c){return Number(c.num)}));
    var tests=[
      {ok:rings.length>=6,msg:"Use circle() at least 6 times. Found "+rings.length+"."},
      {ok:moves.length>=6,msg:"Use forward() at least 6 times. Found "+moves.length+"."},
      {ok:radii.size>=2,msg:"Try at least 2 different circle sizes."},
      {ok:calls.every(function(c){return c.name==="circle"||c.name==="forward"}),msg:"Use only circle() and forward() drawing commands."}
    ];
    return {ok:tests.every(function(x){return x.ok}),detail:tests.map(function(x){return (x.ok?"✓ ":"• ")+x.msg})};
  }
  var count=id==="1.1.4"?5:6,radius=id==="1.1.4"?35:25,dist=id==="1.1.4"?40:25;
  var relevant=calls.filter(function(c){return c.name==="circle"||c.name==="forward"});
  var circles=relevant.filter(function(c){return c.name==="circle"});
  var forwards=relevant.filter(function(c){return c.name==="forward"});
  var sameCount=circles.length===count,forwardCount=forwards.length===count;
  var radiusRight=circles.every(function(c){return Number(c.num)===radius});
  var distanceRight=forwards.every(function(c){return Number(c.num)===dist});
  var orderRight=relevant.length===count*2&&relevant.every(function(c,i){return c.name===(i%2===0?"circle":"forward")});
  var tests=[
    {ok:sameCount,msg:"Draw exactly "+count+" circles. Found "+circles.length+"."},
    {ok:forwardCount,msg:"Move forward exactly "+count+" times. Found "+forwards.length+"."},
    {ok:sameCount&&radiusRight,msg:"Give every circle radius "+radius+"."},
    {ok:forwardCount&&distanceRight,msg:"Move "+dist+" pixels after each circle."},
    {ok:orderRight,msg:"Alternate circle, then forward, after every ring."}
  ];
  return {ok:tests.every(function(x){return x.ok}),detail:tests.map(function(x){return (x.ok?"✓ ":"• ")+x.msg})};
}
function requestCodeCheck(){
  if(!editorReady||!frame.contentWindow){makeFeedback(false,"The editor is still loading.",["Wait for the editor to appear, then try again."]);return}
  if(pendingCheck)return;
  var id=LESSONS[currentIndex].id;
  pendingCheck={id:id,requestId:"unit1-"+Date.now()+"-"+Math.random().toString(36).slice(2)};
  action.disabled=true;action.textContent="Checking…";
  frame.contentWindow.postMessage({type:"pythoncourse-check-request",requestId:pendingCheck.requestId},window.location.origin);
  var request=pendingCheck.requestId;
  setTimeout(function(){if(!pendingCheck||pendingCheck.requestId!==request)return;pendingCheck=null;action.disabled=false;refreshAction();makeFeedback(false,"No response from the editor.",["Use Run inside the Turtle editor, then check again."])},12000);
}
function handleAction(){
  if(finishView){gotoIndex(0);return}
  var l=LESSONS[currentIndex],id=l.id;
  if(l.type==="video"){
    if(!videoUnlocked()){var cpsN=vxCheckpoints(id).length;makeFeedback(false,"Keep watching!",["You've watched "+watchedPct()+"% so far. Watch at least "+WATCH_NEEDED+"% to continue."].concat(cpsN&&!checkpointsDone()?["Make a prediction at every pause in the video ("+vxCheckpoints(id).filter(function(_,i){var c=cpState()[i];return c&&(c.pick!==undefined||c.ok)}).length+"/"+cpsN+" done)."]:[]));return}
    persist();completeAndNext();return;
  }
  if(id==="1.1.2"){
    var d=answers(),needs=["count","capitalPrediction","capitalResult","parenPrediction","parenResult"];
    var missing=needs.filter(function(k){return !String(d[k]||"").trim()});
    if(missing.length){makeFeedback(false,"Finish all five responses.",["Predict, run, and record what happened in each experiment."]);return}
    var seen=state.experiments[id]||{};
    if(!state.done[id]&&!seen.original){makeFeedback(false,"Run the original Slinky first.",["Click Run with the five original circle(35) commands."]);return}
    if(!state.done[id]&&!seen.capital){makeFeedback(false,"Test the capital letter change.",["Write your prediction, change the first line to Circle(35), and click Run."]);return}
    if(!state.done[id]&&!seen.paren){makeFeedback(false,"Test the missing parentheses.",["Write your prediction, remove both parentheses from the first command (keep 35), and click Run."]);return}
    if(!/^\s*(5|five)\s*$/i.test(String(d.count))){makeFeedback(false,"Take another look at Part 1.",["Count the circles in the original Slinky program."]);return}
    completeAndNext();return;
  }
  if(l.type==="quiz"){if(state.checks[id])completeAndNext();else quizCheck();return}
  if(isProgramDemo(id)){if(state.checks[id])completeAndNext();else if(demoInstance){if(demoInstance.waiting())demoInstance.focus();else demoInstance.run()}return}
  if(id==="1.2.4"){researchCheck(POP_QUESTIONS);return}
  if(id==="1.2.5"){completeAndNext();return}
  if(id==="1.2.6"){researchCheck(HISTORY_QUESTIONS);return}
  if(id==="1.1.5"){if(state.checks[id])completeAndNext();else traceCheck();return}
  if(["1.1.4","1.1.6","1.1.7"].indexOf(id)>-1){if(state.checks[id])completeAndNext();else requestCodeCheck();return}
}
menu.addEventListener("click",function(event){var btn=event.target.closest("[data-index]");if(btn)gotoIndex(Number(btn.dataset.index))});
body.addEventListener("input",function(event){
  var target=event.target;if(!target.dataset.answer)return;
  if(target.type==="radio" && !target.checked)return;
  var id=LESSONS[currentIndex].id;answers()[target.dataset.answer]=target.value;
  if(isQuiz()||id==="1.1.5")state.checks[id]=false;
  if(isResponseEditor(id)){paintResponseEditor();el("activityFeedback").hidden=true;}
  persist();refreshAction();setStatus("Draft saved on this device");
});
body.addEventListener("change",function(event){
  var target=event.target;if(!target.dataset.answer)return;
  answers()[target.dataset.answer]=target.value;
  var id=LESSONS[currentIndex].id;
  if(isQuiz()||id==="1.1.5")state.checks[id]=false;
  if(isResponseEditor(id)){paintResponseEditor();el("activityFeedback").hidden=true;}
  persist();refreshAction();setStatus("Draft saved on this device");
});
if(expandEditorBtn)expandEditorBtn.addEventListener("click",function(){setFocusEditor(true);el("showInstructionsBtn").focus()});
el("activityFeedback").addEventListener("click",function(e){if(e.target.closest(".fb-close"))el("activityFeedback").hidden=true});
el("showInstructionsBtn").addEventListener("click",function(){setFocusEditor(false);expandEditorBtn.focus()});
previous.addEventListener("click",function(){if(finishView)gotoIndex(LESSONS.length-1);else gotoIndex(currentIndex-1)});
action.addEventListener("click",handleAction);
frame.addEventListener("load",function(){editorReady=true;syncCoilOverlay()});
window.addEventListener("message",function(event){
  if(event.origin!==window.location.origin||event.source!==frame.contentWindow)return;
  var data=event.data||{},id=LESSONS[currentIndex].id;
  if(data.lesson!=="turtlecourse-"+id)return;
  if(data.type==="turtlecourse-starter-reset-result"){
    if(data.ok){
      delete state.checks[id];
      delete state.validatedCode[id];
      delete state.ran[id];
      delete state.experiments[id];
      persist();
      refreshAction();
      setStatus("Original starter restored · previous code stays in History");
    }else{
      setStatus("Could not reset the starter code. Please retry.");
    }
    return;
  }
  if(data.type==="pythoncourse-run-complete"){
    if(id==="1.1.2"&&typeof data.code==="string"){
      var steps=state.experiments[id]||{};
      var firstLine=data.code.split(/\r?\n/).map(function(line){return line.trim()}).find(function(line){return !!line&&!/^(#|from\s|import\s)/.test(line)})||"";
      var executed=(data.runtime&&Array.isArray(data.runtime.calls))?data.runtime.calls:[];
      if(firstLine==="circle(35)"&&data.run&&data.run.ok&&executed.filter(function(op){return op.name==="circle"}).length===5){
        steps.original=true;
      }else if(firstLine==="Circle(35)"&&steps.original&&String(answers().capitalPrediction||"").trim()&&data.run&&!data.run.ok){
        steps.capital=true;
      }else if(/^circle\s*35$/.test(firstLine)&&steps.capital&&String(answers().parenPrediction||"").trim()&&data.run&&!data.run.ok){
        steps.paren=true;
      }
      state.experiments[id]=steps;
      persist();
      if(steps.paren)setStatus("All three versions tested · record your results");
      else if(steps.capital)setStatus("Capital letter tested · continue with parentheses");
      else if(steps.original)setStatus("Original Slinky ran · continue to your prediction");
    }
    if(data.run&&data.run.ok){state.ran[id]=true;persist();if(id!=="1.1.2")setStatus("Program ran · code is saved separately")}
    if(state.checks[id]&&state.validatedCode[id]&&typeof data.code==="string"&&data.code!==state.validatedCode[id]){
      state.checks[id]=false;persist();refreshAction();
    }
    return;
  }
  if(data.type!=="pythoncourse-check-result"||!pendingCheck||data.requestId!==pendingCheck.requestId)return;
  pendingCheck=null;action.disabled=false;
  var result=checkCommands(data,id);
  state.checks[id]=result.ok;
  if(result.ok)state.validatedCode[id]=data.code;
  persist();refreshAction();
  makeFeedback(result.ok,result.ok?"Your program meets the requirements. Save and continue.":"Not quite yet. Compare your output and try again.",result.detail);
  if(result.ok)celebrate("Your code passed! 🎉");
});
window.addEventListener("hashchange",function(){
  var id=decodeURIComponent(window.location.hash.slice(1));
  if(id==="complete" && doneCount()===LESSONS.length){showFinish();return}
  var ix=LESSONS.findIndex(function(l){return l.id===id});
  if(ix>=0&&ix!==currentIndex)gotoIndex(ix);
});
/* Reset for testing: one activity, or the whole course (progress, answers,
   quiz/video state and saved editor code). Called from the View menu. */
function resetActivity(id,silent){
  ["done","draft","checks","ran","validatedCode","experiments"].forEach(function(g){if(state[g])delete state[g][id]});
  try{
    var pre="dsteckler-pythoncourse-turtlecourse-"+id,kill=[];
    for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&(k===pre||k.indexOf(pre+"-")===0))kill.push(k)}
    kill.forEach(function(k){localStorage.removeItem(k)});
  }catch(e){}
  persist();
}
window.TurtleCourseReset=function(scope){
  if(scope==="all"){
    if(!confirm("Reset ALL Unit 1 progress on this browser? This clears every activity's answers, scores, video progress, saved code, achievements and skins."))return false;
    LESSONS.forEach(function(l){resetActivity(l.id,true)});
    try{localStorage.removeItem("dsteckler-turtlecourse-home-v1");localStorage.removeItem("dsteckler-turtlecourse-rewards-v1")}catch(e){}
  }else{
    var l=LESSONS[currentIndex];if(finishView)return false;
    if(!confirm("Reset "+l.id+" "+l.short+"? This clears its answers, score/progress and saved code so it looks brand new."))return false;
    resetActivity(l.id);
  }
  clearInterval(quizCooldown);quizCooldown=null;action.disabled=false;
  var ids=scope==="all"?LESSONS.map(function(l){return l.id}):[LESSONS[currentIndex].id];
  if(frame.getAttribute("src")){
    // Unload the editor first (it saves on the way out), then wipe its code and reload fresh.
    var after=function(){frame.removeEventListener("load",after);ids.forEach(function(id){resetActivity(id)});render()};
    frame.addEventListener("load",after);
    frame.setAttribute("src","about:blank");
  }else render();
  updateProgress();renderMenu();
  setStatus(scope==="all"?"All progress reset":"Activity reset · fresh start");
  return true;
};
var hash=decodeURIComponent(location.hash.slice(1));
var startIndex=LESSONS.findIndex(function(l){return l.id===hash});
if(startIndex>=0)currentIndex=startIndex;
if(hash==="complete"&&doneCount()===LESSONS.length)showFinish();else render();
})();
