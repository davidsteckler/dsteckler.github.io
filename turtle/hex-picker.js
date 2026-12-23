/* Hex color picker beside main.py in the Unit 1 course editor.
   Choosing a color puts its code in the program at the cursor. */
(() => {
  'use strict';
  const wb=window.TurtleWorkbench,bar=document.querySelector('.course-file-bar');
  if(!wb||!bar)return;
  const editor=wb.editor;
  const COLORS=[
    ['#E53935','Red'],['#FF7043','Coral'],['#FB8C00','Orange'],['#FDD835','Yellow'],['#C0CA33','Lime'],
    ['#43A047','Green'],['#00897B','Teal'],['#00ACC1','Cyan'],['#1E88E5','Blue'],['#3949AB','Indigo'],
    ['#8E24AA','Purple'],['#D81B60','Magenta'],['#F48FB1','Pink'],['#B39DDB','Lavender'],['#81D4FA','Sky blue'],
    ['#A5D6A7','Mint'],['#8D6E63','Brown'],['#9E9E9E','Gray'],['#FFFFFF','White'],['#000000','Black']
  ];
  const toggle=document.createElement('button');
  toggle.type='button';toggle.className='hex-toggle';toggle.textContent='🎨 Hex colors';
  toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','hexPanel');
  bar.append(toggle);
  const panel=document.createElement('section');panel.id='hexPanel';panel.className='hex-panel';panel.hidden=true;panel.setAttribute('aria-label','Hex colors');
  panel.innerHTML=
    '<div class="hex-head"><strong>Hex colors</strong><button type="button" class="hex-close" aria-label="Close hex colors">✕</button></div>'+
    '<p>Click a color to put its code where your cursor is.</p>'+
    '<div class="hex-grid">'+COLORS.map(([hex,name])=>'<button type="button" data-hex="'+hex+'" title="'+name+'" aria-label="'+name+' '+hex+'"><i style="background:'+hex+'"></i><code class="notranslate" translate="no">'+hex+'</code></button>').join('')+'</div>'+
    '<strong>Mix your own</strong>'+
    '<div class="hex-mix"><i class="hex-preview" id="hexPreview"></i><div>'+
      [['r','Red'],['g','Green'],['b','Blue']].map(([k,name])=>'<label class="hex-'+k+'"><span>'+name+'</span><input type="range" min="0" max="255" data-part="'+k+'"><output class="notranslate" translate="no"></output></label>').join('')+
    '</div></div>'+
    '<div class="hex-actions"><input id="hexValue" class="notranslate" translate="no" maxlength="7" spellcheck="false" autocomplete="off" aria-label="Hex code"><button type="button" id="hexInsert">Put in code</button><button type="button" id="hexCopy">Copy</button></div>'+
    '<p class="hex-note"><span id="hexStatus" role="status">00 is none of a color. FF is the most.</span> <a href="/hex/" target="_blank" rel="noopener">More colors ↗</a></p>';
  bar.after(panel);
  const find=id=>panel.querySelector('#'+id),value=find('hexValue'),status=find('hexStatus');
  const sliders=[...panel.querySelectorAll('[data-part]')];

  function valid(text){const m=/^#?([0-9a-f]{6})$/i.exec(text.trim());return m?'#'+m[1].toUpperCase():null;}
  function show(hex,keepText){
    if(!keepText)value.value=hex;
    find('hexPreview').style.background=hex;
    sliders.forEach((s,i)=>{const pair=hex.slice(1+i*2,3+i*2);s.value=parseInt(pair,16);s.nextElementSibling.textContent=pair;s.setAttribute('aria-valuetext',s.value+', hex '+pair);});
  }
  function open(on){
    panel.hidden=!on;toggle.setAttribute('aria-expanded',String(on));
    if(on)panel.querySelector('[data-hex]').focus();
  }
  // Inside color("red") swap the text in the quotes; on an empty line write a
  // whole color() command; anywhere else insert the quoted code.
  function insert(hex){
    const cursor=editor.getCursor('from'),end=editor.getCursor('to'),line=editor.getLine(cursor.line);
    let from=cursor,to=end,text='"'+hex+'"';
    if(cursor.line===end.line){
      const quoted=/(["'])(.*?)\1/g;let match;
      while((match=quoted.exec(line))){
        const start=match.index+1,stop=start+match[2].length;
        if(cursor.ch<start||end.ch>stop)continue;
        text=hex;
        if(/(?:color|dot)\s*\([^()]*$/.test(line.slice(0,match.index))){from={line:cursor.line,ch:start};to={line:cursor.line,ch:stop};}
        break;
      }
      if(!line.trim())text='color("'+hex+'")';
    }
    editor.replaceRange(text,from,to,'+input');
    editor.setCursor({line:from.line,ch:from.ch+text.length});
    show(hex);open(false);editor.focus();
  }
  toggle.addEventListener('click',()=>open(panel.hidden));
  panel.addEventListener('click',e=>{
    const swatch=e.target.closest('[data-hex]');
    if(swatch){insert(swatch.dataset.hex);return;}
    if(e.target.closest('.hex-close')){open(false);toggle.focus();}
  });
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();open(false);toggle.focus();}});
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!toggle.contains(e.target))open(false);});
  sliders.forEach(s=>s.addEventListener('input',()=>show('#'+sliders.map(x=>Number(x.value).toString(16).padStart(2,'0')).join('').toUpperCase())));
  value.addEventListener('input',()=>{const hex=valid(value.value);if(hex)show(hex,true);});
  function chosen(){
    const hex=valid(value.value);
    if(!hex){status.textContent='A hex code is # and 6 characters, using 0–9 and A–F.';value.focus();}
    return hex;
  }
  find('hexInsert').addEventListener('click',()=>{const hex=chosen();if(hex)insert(hex);});
  value.addEventListener('keydown',e=>{if(e.key==='Enter'){const hex=chosen();if(hex)insert(hex);}});
  find('hexCopy').addEventListener('click',async()=>{
    const hex=chosen();if(!hex)return;
    try{await navigator.clipboard.writeText(hex);status.textContent='Copied '+hex+'.';}
    catch{value.select();document.execCommand('copy');status.textContent='Copied '+hex+'.';}
  });
  show('#1E88E5');
})();
