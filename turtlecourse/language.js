/* Course language picker. Uses Google Translate for the lesson page;
   Python code, the code editor and student answers are never translated. */
(function(){
  "use strict";
  var KEY="dsteckler-turtlecourse-lang";
  if(window.__dsLanguagePicker)return;
  window.__dsLanguagePicker=true;
  var inEditor=window.self!==window.top;
  // Inside the embedded editor, only translate when it's the course's Unit 1 editor.
  if(inEditor&&new URLSearchParams(location.search).get("ui")!=="unit1-console-v2")return;
  var LANGS=[
    ["en","English"],["es","Español"],["fr","Français"],["ja","日本語"],["zh-CN","中文（简体）"],
    ["ko","한국어"],["pt","Português"],["vi","Tiếng Việt"],["ar","العربية"],["ru","Русский"],
    ["hi","हिन्दी"],["ht","Kreyòl ayisyen"],["it","Italiano"],["de","Deutsch"],["pl","Polski"],["uk","Українська"]
  ];
  var current="en";
  try{current=localStorage.getItem(KEY)||"en"}catch(e){}
  if(!LANGS.some(function(l){return l[0]===current}))current="en";

  function setCookie(v){
    var exp=v?"":";expires=Thu, 01 Jan 1970 00:00:00 GMT";
    var val=v?"/en/"+v:"";
    document.cookie="googtrans="+val+";path=/"+exp;
    var host=location.hostname;
    if(host.indexOf(".")>-1)document.cookie="googtrans="+val+";path=/;domain=."+host.replace(/^www\./,"")+exp;
  }
  function protect(root){
    (root||document).querySelectorAll("code,pre,kbd,samp,.codebox,.mono,textarea,input,[contenteditable],iframe,.cm-editor,.monaco-editor,#consoleOutput,#console:not(details),#codeLines,#codeSample,#demoCode,.code-lines,.code-line,.code-sample,.code-token,#codeEdits,.brandmark,.notes-text,.stamp-chip,.trace-table input,.CodeMirror,.uwe-src,.uwe-raw,.unit1-error-source,.unit1-error-raw,.uwe-badge,.unit1-error-badge,.panel-title,#output>:not(.unit1-error)").forEach(function(n){
      n.classList.add("notranslate");n.setAttribute("translate","no");
    });
  }

  // Picker in the top bar
  var host=document.querySelector(".topbar-actions");
  if(!inEditor){
    var originalHost=host;
    if(!host){var header=document.querySelector("header:not(.learn-hero),.appbar,.topbar,[role=banner]");host=header&&(header.querySelector(".navlinks,.site-actions,.site-links,.nav nav,nav,.header-actions,.top-actions")||header);}
    if(!host){host=document.createElement("div");host.className="ds-lang-fallback";document.body.prepend(host);}
    var css=document.createElement("style");
    css.textContent=".ds-shared-lang{display:inline-flex!important;align-items:center;align-self:center;gap:5px;flex:0 0 auto;border:1px solid #b9c7cf;border-radius:8px;background:#fff;color:#263746;padding:5px 8px;margin-left:8px;white-space:nowrap;font:600 13px/1.25 system-ui,sans-serif}.ds-shared-lang select{font:inherit;color:inherit;background:transparent;border:0;max-width:140px;cursor:pointer}.ds-shared-lang select:focus-visible{outline:2px solid #377d9a;outline-offset:2px}.ds-lang-fallback{display:flex;justify-content:flex-end;padding:6px 12px}.lang-blocked{position:fixed;right:12px;top:64px;z-index:2147483000;background:#2a1517;color:#ffe9e2;border-radius:9px;padding:9px 12px;font:13px/1.4 system-ui,sans-serif;max-width:85vw}.goog-te-banner-frame,iframe.skiptranslate,.skiptranslate>iframe,#goog-gt-tt,.goog-te-balloon-frame,.VIpgJd-ZVi9od-ORHb-OEVmcd{display:none!important}html.lang-translated body{top:0!important}.goog-text-highlight{background:none!important;box-shadow:none!important}@media(max-width:700px){.ds-shared-lang select{max-width:95px}}";
    document.head.appendChild(css);
    var wrap=document.createElement("label");wrap.className=(originalHost?"lang-picker":"ds-shared-lang")+" notranslate";wrap.setAttribute("translate","no");
    wrap.title="Change the course language (idea by Sky Eid El Boustany)";
    wrap.innerHTML='<span aria-hidden="true">🌐</span><select aria-label="Language">'+
      LANGS.map(function(l){return '<option value="'+l[0]+'"'+(l[0]===current?" selected":"")+'>'+l[1]+'</option>'}).join("")+'</select>';
    if(originalHost)host.insertBefore(wrap,host.querySelector(".view-settings"));else host.appendChild(wrap);
    wrap.querySelector("select").addEventListener("change",function(e){
      var v=e.target.value;
      if(v===current)return;
      if(!window.confirm("Change the page language? This reloads the page. Save any unfinished work first.")){e.target.value=current;return;}
      try{localStorage.setItem(KEY,v)}catch(err){}
      setCookie(v==="en"?"":v);
      location.reload();
    });
  }

  document.documentElement.classList.toggle("lang-translated",current!=="en");
  if(current==="en"){setCookie("");return}

  // Keep code untranslated, including lesson content rendered later.
  protect(document);
  new MutationObserver(function(list){list.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){protect(n.parentNode||n)}})})})
    .observe(document.body,{childList:true,subtree:true});

  setCookie(current);
  var box=document.createElement("div");box.id="google_translate_element";box.hidden=true;document.body.appendChild(box);
  window.tcGoogleTranslateInit=function(){
    try{new google.translate.TranslateElement({pageLanguage:"en",autoDisplay:false},"google_translate_element")}catch(e){}
  };
  var s=document.createElement("script");
  s.src="https://translate.google.com/translate_a/element.js?cb=tcGoogleTranslateInit";
  s.onerror=function(){
    var note=document.createElement("div");note.className="lang-blocked";
    if(inEditor)return;
    note.textContent="Translation isn't available on this network, so the page is shown in English.";
    document.body.appendChild(note);setTimeout(function(){note.remove()},6000);
  };
  document.head.appendChild(s);
})();
