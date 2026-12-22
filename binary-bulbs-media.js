(() => {
  'use strict';
  const places=[128,64,32,16,8,4,2,1];
  const binary=n=>n.toString(2).padStart(8,'0');
  const original=document.querySelector('#bulbs .bulb-svg');
  function bulbRow(container,label,onToggle){
    return places.map((place,index)=>{
      const item=document.createElement('div');item.className='bit';
      const caption=document.createElement('div');caption.className='bit-label';caption.innerHTML='<span class="place-value">'+place+'</span><span class="power-label">2<sup>'+Math.log2(place)+'</sup></span>';caption.setAttribute('aria-label',place+' equals 2 to the power '+Math.log2(place));
      const button=document.createElement('button');button.type='button';button.className='bit-button';
      button.setAttribute('aria-label',label+' bit worth '+place);
      button.append(original.cloneNode(true));
      button.addEventListener('click',()=>onToggle(place));
      item.append(caption,button);container.append(item);return button;
    });
  }
  function updateBulbs(buttons,value){
    buttons.forEach((button,i)=>{const bit=(value & places[i])?1:0;button.classList.toggle('on',!!bit);button.setAttribute('aria-pressed',String(!!bit));button.querySelector('.inside-bit').textContent=bit;});
  }
  const format=n=>n.toLocaleString('en-US');
  const channels=[['r','Red','#ee8a78',255],['g','Green','#8bc898',128],['b','Blue','#8ab8ec',64]].map(([id,name,color,value])=>{
    const row=document.createElement('div');row.className='channel-row';row.style.setProperty('--bulb-color',color);
    row.innerHTML='<div class="channel-control"><div class="channel-heading"><label for="rgb-'+id+'">'+name+' <output id="rgb-'+id+'-value" for="rgb-'+id+'"></output></label><button type="button" class="group-switch" aria-label="'+name+' group" aria-pressed="true">On</button></div><input type="range" id="rgb-'+id+'" min="0" max="255" step="1" value="'+value+'"><code class="channel-byte" id="rgb-'+id+'-byte"></code><button type="button" class="all-bits" aria-label="Turn all '+name.toLowerCase()+' bits on">All 8 on</button></div><div class="media-bulbs" aria-label="'+name+' byte"></div>';
    document.getElementById('rgbChannels').append(row);
    const state={id,name,row,value,enabled:true,input:row.querySelector('input'),output:row.querySelector('output'),code:row.querySelector('code'),toggle:row.querySelector('.group-switch')};
    state.buttons=bulbRow(row.querySelector('.media-bulbs'),name,place=>{state.value^=place;renderColor();});
    state.input.addEventListener('input',()=>{state.value=Number(state.input.value);renderColor();});
    state.toggle.addEventListener('click',()=>{state.enabled=!state.enabled;renderColor();});
    row.querySelector('.all-bits').addEventListener('click',()=>{state.enabled=true;state.value=255;renderColor();});
    return state;
  });
  function renderColor(){
    const values=channels.map(c=>c.enabled?c.value:0);
    channels.forEach((c,i)=>{
      const value=values[i];c.input.value=value;c.output.value=value;c.code.textContent=binary(value);updateBulbs(c.buttons,value);
      c.input.disabled=!c.enabled;c.buttons.forEach(b=>b.disabled=!c.enabled);
      c.toggle.setAttribute('aria-pressed',String(c.enabled));c.toggle.textContent=c.enabled?'On':'Off';c.row.classList.toggle('channel-off',!c.enabled);
    });
    const hex='#'+values.map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
    const number=values[0]*65536+values[1]*256+values[2];
    document.getElementById('rgbSwatch').style.backgroundColor='rgb('+values.join(',')+')';
    document.getElementById('rgbSwatch').setAttribute('aria-label','Color '+hex);
    document.getElementById('rgbCode').textContent='rgb('+values.join(', ')+')';
    document.getElementById('rgbHex').textContent=hex;
    document.getElementById('rgbColorNumber').value=number;
    document.getElementById('rgbFullBinary').textContent=values.map(binary).join(' ');
    document.getElementById('rgbNumberEquation').textContent=values[0]+' × 65,536 + '+values[1]+' × 256 + '+values[2]+' = '+format(number);
    const count=channels.filter(c=>c.enabled).length;
    document.querySelectorAll('[data-channel-count]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.channelCount)===count)));
    document.querySelectorAll('[data-count-row]').forEach(row=>row.classList.toggle('current',Number(row.dataset.countRow)===count));
    document.getElementById('channelPossibilities').textContent=format(2**(count*8))+' possible '+(count===0?'color':'colors');
    document.getElementById('channelExplanation').textContent=count===0?'All groups are off. The only result is black.':channels.filter(c=>c.enabled).map(c=>c.name.toLowerCase()).join(' + ')+' · '+(count*8)+' available bits · '+Array(count).fill('256').join(' × ')+' settings';
  }
  function applyRGB(values){channels.forEach((c,i)=>{c.value=values[i];c.enabled=true;});renderColor();}
  document.querySelectorAll('[data-rgb-preset]').forEach(b=>b.addEventListener('click',()=>applyRGB(b.dataset.rgbPreset.split(',').map(Number))));
  document.getElementById('rgbRandom').addEventListener('click',()=>{channels.filter(c=>c.enabled).forEach(c=>c.value=Math.floor(Math.random()*256));renderColor();});
  document.querySelectorAll('[data-channel-count]').forEach(b=>b.addEventListener('click',()=>{const count=Number(b.dataset.channelCount);channels.forEach((c,i)=>c.enabled=i<count);renderColor();}));
  function setColorNumber(value){
    if(!Number.isFinite(value))return;
    const n=Math.min(16777215,Math.max(0,Math.round(value)));
    applyRGB([Math.floor(n/65536),Math.floor(n/256)%256,n%256]);
  }
  document.getElementById('rgbColorNumber').addEventListener('input',e=>{if(e.target.value!=='')setColorNumber(e.target.valueAsNumber);});
  document.getElementById('rgbColorNumber').addEventListener('change',e=>setColorNumber(e.target.value===''?0:e.target.valueAsNumber));
  document.querySelectorAll('[data-color-number]').forEach(b=>b.addEventListener('click',()=>setColorNumber(Number(b.dataset.colorNumber))));
  renderColor();

  let samples=Array.from({length:16},(_,i)=>Math.round(128+110*Math.sin(i*Math.PI/8))),selected=0;
  let context=null,source=null,audioGain=null,playing=false;
  const sampleSlider=document.getElementById('audioSample');
  const audioButtons=bulbRow(document.getElementById('audioBulbs'),'Audio sample',place=>{samples[selected]^=place;renderAudio();});
  const picker=document.getElementById('samplePicker');
  const sampleButtons=samples.map((_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;b.setAttribute('aria-label','Select sample '+(i+1));b.onclick=()=>{selected=i;renderAudio();};picker.append(b);return b;});
  function renderAudio(){
    const value=samples[selected];sampleSlider.value=value;
    document.getElementById('audioSampleLabel').textContent='Sample '+(selected+1);
    document.getElementById('audioSampleValue').value=value;
    document.getElementById('audioSampleByte').textContent=binary(value);updateBulbs(audioButtons,value);
    sampleButtons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===selected));b.title='Sample '+(i+1)+': '+samples[i];});
    const x=i=>20+i*40,y=n=>150-n/255*130;
    const points=samples.map((n,i)=>x(i)+','+y(n)).join(' ');
    document.getElementById('sampleWave').innerHTML='<line x1="10" x2="630" y1="'+y(128)+'" y2="'+y(128)+'" stroke="#bcb4a8" stroke-dasharray="4 4"/><polyline points="'+points+'" fill="none" stroke="#2d6972" stroke-width="2"/>'+samples.map((n,i)=>'<circle cx="'+x(i)+'" cy="'+y(n)+'" r="'+(i===selected?6:3)+'" fill="'+(i===selected?'#b86238':'#2d6972')+'"/>').join('');
    if(playing)startSound();
  }
  function stopSource(){if(source){source.stop();source.disconnect();source=null;}if(audioGain){audioGain.disconnect();audioGain=null;}}
  function createSamplePlayer(frequency){
    // Repeat exactly these sixteen unsigned 8-bit PCM samples at the chosen pitch.
    const buffer=context.createBuffer(1,16,context.sampleRate),data=buffer.getChannelData(0);
    samples.forEach((n,i)=>data[i]=(n-128)/128);
    const player=context.createBufferSource();player.buffer=buffer;player.loop=true;
    player.playbackRate.value=frequency*16/context.sampleRate;
    const gain=context.createGain();gain.gain.value=.12;
    player.connect(gain);gain.connect(context.destination);
    return {player,gain};
  }
  async function openAudio(){
    const AudioContext=window.AudioContext||window.webkitAudioContext;
    if(!AudioContext)throw new Error('unavailable');
    context=context||new AudioContext();await context.resume();
    return !document.getElementById('audioPanel').hidden&&!document.hidden;
  }
  function startSound(){
    stopSource();
    const sound=createSamplePlayer(Number(document.getElementById('audioPitch').value));
    source=sound.player;audioGain=sound.gain;source.start();
  }
  function stop(){if(playing)document.getElementById('audioMediaStatus').textContent='Sound stopped.';playing=false;stopSource();const b=document.getElementById('audioPlay');b.textContent='Play sound';b.setAttribute('aria-pressed','false');}
  document.getElementById('audioPlay').addEventListener('click',async()=>{
    if(playing){stop();return;}
    try{
      stopNotes();
      if(!await openAudio())return;
      playing=true;startSound();document.getElementById('audioPlay').textContent='Stop sound';document.getElementById('audioPlay').setAttribute('aria-pressed','true');
      document.getElementById('audioMediaStatus').textContent='Playing your 16 samples as a repeating wave.';
    }catch{stop();document.getElementById('audioMediaStatus').textContent='Audio could not start in this browser. You can still edit the samples.';}
  });
  sampleSlider.addEventListener('input',()=>{samples[selected]=Number(sampleSlider.value);renderAudio();});
  document.querySelectorAll('[data-wave]').forEach(b=>b.addEventListener('click',()=>{samples=Array.from({length:16},(_,i)=>b.dataset.wave==='sine'?Math.round(128+110*Math.sin(i*Math.PI/8)):b.dataset.wave==='square'?(i<8?238:18):128);renderAudio();}));
  document.getElementById('audioPitch').addEventListener('input',e=>{document.getElementById('audioPitchValue').value=e.target.value+' Hz';if(playing)startSound();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();stopNotes();}});window.addEventListener('pagehide',()=>{stop();stopNotes();});
  renderAudio();

  // Notes: a byte holds a MIDI note number (0-127), played with the sixteen samples above.
  const noteNames=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
  const noteName=n=>noteNames[n%12]+(Math.floor(n/12)-1);
  const spokenName=n=>noteName(n).replace('♯',' sharp ');
  const noteFrequency=n=>440*2**((n-69)/12);
  const nibbles=n=>'<code>'+binary(n).slice(0,4)+'<br>'+binary(n).slice(4)+'</code>';
  const tunes={
    scale:{name:'C major scale',notes:[60,62,64,65,67,69,71,72]},
    twinkle:{name:'Twinkle, Twinkle',notes:[60,60,67,67,69,69,67,65,65,64,64,62,62,60],long:[6,13]},
    ode:{name:'Ode to Joy',notes:[64,64,65,67,67,65,64,62,60,60,62,64,64,62,62],long:[14]}
  };
  const noteStatus=document.getElementById('noteStatus'),noteSlider=document.getElementById('noteNumber');
  const noteKeys=document.getElementById('noteKeys'),tuneNotes=document.getElementById('tuneNotes');
  let note=69,keyboardStart=60,tune='scale',tunePosition=-1,noteTimer=0,noteSound=null,noteRequest=0;
  const noteBulbs=bulbRow(document.getElementById('noteBulbs'),'Note number',place=>chooseNote(note^place));
  noteBulbs[0].disabled=true;
  // Eight white keys share the width; black keys sit over the gaps between them.
  const keyButtons=Array.from({length:13},(_,i)=>{
    const black=[1,3,6,8,10].includes(i),whitesBefore=[0,2,4,5,7,9,11,12].filter(n=>n<i).length;
    const b=document.createElement('button');b.type='button';b.className=black?'note-key black':'note-key';
    b.style.setProperty('--white',whitesBefore);
    b.addEventListener('click',()=>chooseNote(keyboardStart+i));noteKeys.append(b);return b;
  });
  function renderNote(){
    if(note<keyboardStart||note>keyboardStart+12)keyboardStart=Math.floor(note/12)*12;
    noteSlider.value=note;noteSlider.setAttribute('aria-valuetext',spokenName(note)+', note number '+note);
    document.getElementById('noteName').textContent=noteName(note);
    document.getElementById('noteValue').value=note;
    document.getElementById('noteByte').textContent=binary(note);
    document.getElementById('noteFrequency').textContent=noteFrequency(note).toLocaleString('en-US',{maximumFractionDigits:1})+' Hz';
    updateBulbs(noteBulbs,note);
    keyButtons.forEach((b,i)=>{
      const n=keyboardStart+i;b.disabled=n>127;b.setAttribute('aria-pressed',String(n===note));
      b.innerHTML=n>127?'':nibbles(n)+'<span>'+noteName(n)+'</span><small>'+n+'</small>';
      b.setAttribute('aria-label',n>127?'No note':spokenName(n)+', note number '+n+', byte '+binary(n));
    });
    document.getElementById('octaveDown').disabled=note<12;
    document.getElementById('octaveUp').disabled=note>115;
  }
  function renderTune(){
    const {name,notes}=tunes[tune];tuneNotes.innerHTML='';
    notes.forEach(n=>{
      const b=document.createElement('button');b.type='button';b.innerHTML='<span>'+noteName(n)+'</span>'+nibbles(n);
      b.setAttribute('aria-label',spokenName(n)+', byte '+binary(n));b.addEventListener('click',()=>chooseNote(n));tuneNotes.append(b);
    });
    document.getElementById('tuneSize').textContent=name+': '+notes.length+' notes × 1 byte = '+notes.length+' bytes of note numbers. How long each note lasts would need extra data.';
    document.querySelectorAll('[data-tune]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tune===tune)));
  }
  function markTune(position){
    tunePosition=position;
    [...tuneNotes.children].forEach((b,i)=>b.classList.toggle('current',i===position));
    document.getElementById('tuneStop').disabled=position<0;
  }
  function silenceNote(){if(noteSound){noteSound.player.stop();noteSound.player.disconnect();noteSound.gain.disconnect();noteSound=null;}}
  function stopNotes(){
    noteRequest++;clearTimeout(noteTimer);silenceNote();
    if(tunePosition>=0){markTune(-1);noteStatus.textContent='Tune stopped.';}
  }
  function soundNote(seconds){
    silenceNote();
    noteSound=createSamplePlayer(noteFrequency(note));
    const now=context.currentTime,level=noteSound.gain.gain;
    level.setValueAtTime(0,now);level.linearRampToValueAtTime(.12,now+.01);
    level.setValueAtTime(.12,now+seconds-.06);level.linearRampToValueAtTime(0,now+seconds);
    noteSound.player.start(now);noteSound.player.stop(now+seconds);
  }
  async function startNotes(play){
    stop();stopNotes();
    const request=noteRequest;
    try{
      if(!await openAudio()||request!==noteRequest)return;
      play();
      if(samples.every(n=>n===samples[0]))noteStatus.textContent='Your 16 samples are flat, so the notes are silent. Choose a sine or square wave above.';
    }catch{stopNotes();noteStatus.textContent='Audio could not start in this browser. You can still explore the note bytes.';}
  }
  function chooseNote(n){
    note=n;renderNote();
    startNotes(()=>{soundNote(.6);noteStatus.textContent='';});
  }
  function playTuneNote(position){
    const {name,notes,long=[]}=tunes[tune];
    if(position===notes.length){markTune(-1);noteStatus.textContent=name+' finished.';return;}
    const seconds=long.includes(position)?.8:.4;
    note=notes[position];renderNote();markTune(position);soundNote(seconds-.04);
    noteTimer=setTimeout(()=>playTuneNote(position+1),seconds*1000);
  }
  noteSlider.addEventListener('input',()=>chooseNote(Number(noteSlider.value)));
  document.getElementById('notePlay').addEventListener('click',()=>chooseNote(note));
  document.getElementById('octaveDown').addEventListener('click',()=>chooseNote(note-12));
  document.getElementById('octaveUp').addEventListener('click',()=>chooseNote(note+12));
  document.getElementById('tuneStop').addEventListener('click',stopNotes);
  document.querySelectorAll('[data-tune]').forEach(b=>b.addEventListener('click',()=>{
    stopNotes();tune=b.dataset.tune;renderTune();
    startNotes(()=>{noteStatus.textContent='Playing '+tunes[tune].name+'.';playTuneNote(0);});
  }));
  renderNote();renderTune();

  function changeMode(){
    const mode=['color','audio'].includes(location.hash.slice(1))?location.hash.slice(1):'numbers';
    for(const name of ['numbers','color','audio'])document.getElementById(name+'Panel').hidden=name!==mode;
    document.querySelectorAll('.bulb-modes a').forEach(a=>{if(a.hash==='#'+mode)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
    if(mode!=='audio'){stop();stopNotes();}
    const title={numbers:'Binary Bulbs',color:'Binary Bulbs (24) · Color',audio:'Binary Bulbs · Audio'}[mode];
    const baseLink=[...document.querySelectorAll('.base-links a')].find(a=>a.hash!=='#numbers' && a.hash===location.hash);
    window.LEARNING_ACTIVITY=baseLink
      ?{id:'/'+baseLink.hash.slice(1)+'.html'+location.search,title:baseLink.textContent,url:'/binary1.html'+baseLink.hash}
      :{id:'binary-bulbs-'+mode,title,url:'/binary1.html#'+mode};
    window.dispatchEvent(new CustomEvent('learning-activity',{detail:window.LEARNING_ACTIVITY}));
  }
  window.addEventListener('hashchange',changeMode);changeMode();
})();
