/* Python file tabs for the Unit 1 course editor. main.py is what Run and
   "Check my work" execute; other tabs hold definitions or variables that
   main.py imports. Tabs belong to one activity and save on this device. */
(() => {
  'use strict';
  const wb=window.TurtleWorkbench;
  if(!wb||!document.body.classList.contains('unit1-embed'))return;
  const base=wb.storageKey,projectKey=base+'-files-v1',MAX_FILES=8;
  const KEYWORDS=new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
  const SUGGESTED=[
    {name:'definitions.py',note:'for functions you write with def',code:'# Write your function definitions in this tab.\n# Then import them at the top of main.py.\n\n'},
    {name:'variables.py',note:'for names and values you reuse',code:'# Give your values names in this tab.\n# Example: ring_size = 35\n\n'}
  ];
  const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;};
  const button=(label,fn,cls)=>{const el=make('button',cls,label);el.type='button';el.addEventListener('click',fn);return el;};
  const stem=file=>file.name.slice(0,-3);
  const fileKey=id=>base+'-file-'+id;

  let files=[{id:'main',name:'main.py'}],active='main';
  const docs=new Map([['main',wb.editor.getDoc()]]);
  try{
    const saved=JSON.parse(localStorage.getItem(projectKey)||'null');
    if(saved&&Array.isArray(saved.files))for(const file of saved.files){
      if(!file||!/^[a-z0-9]+$/.test(file.id)||file.id==='main'||!/^[A-Za-z_]\w*\.py$/.test(file.name))continue;
      if(files.length>=MAX_FILES||files.some(f=>f.id===file.id||f.name===file.name))continue;
      files.push({id:file.id,name:file.name});
      docs.set(file.id,new CodeMirror.Doc(localStorage.getItem(fileKey(file.id))||'','python'));
    }
  }catch{}

  const panel=document.querySelector('.code-panel');
  const bar=make('div','course-file-bar'),tabs=make('div','course-file-tabs');
  tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Python files');
  const add=button('+',()=>toggleMenu(),'course-file-add');
  add.title='Add a tab for definitions or variables';add.setAttribute('aria-label','Add a Python tab');add.setAttribute('aria-expanded','false');
  const menu=make('div','course-file-menu');menu.hidden=true;
  bar.append(tabs,add);
  const strip=make('div','course-file-strip');strip.hidden=true;
  panel.querySelector('.panel-head').after(bar,menu,strip);
  document.getElementById('codeStatus').parentElement.lastChild.textContent='';
  const editorElement=wb.editor.getWrapperElement();editorElement.id='pythonEditor';editorElement.setAttribute('role','tabpanel');

  function toggleMenu(open=menu.hidden){
    menu.hidden=!open;add.setAttribute('aria-expanded',String(open));
    if(!open)return;
    menu.replaceChildren(make('strong','','Add a tab'));
    if(files.length>=MAX_FILES){menu.append(make('p','','You have '+MAX_FILES+' tabs open. Delete one to add another.'));return;}
    for(const item of SUGGESTED){
      if(files.some(f=>f.name===item.name))continue;
      const b=button('',()=>addFile(item.name,item.code));b.append(make('b','',item.name),make('span','',item.note));menu.append(b);
    }
    const other=button('',()=>{const name=askName('Name your tab:','shapes.py');if(name)addFile(name,'');});
    other.append(make('b','','Another name…'));menu.append(other);
    menu.querySelector('button').focus();
  }
  document.addEventListener('pointerdown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==add)toggleMenu(false);});
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'){toggleMenu(false);add.focus();}});

  function saveProject(){
    try{localStorage.setItem(projectKey,JSON.stringify({files:files.filter(f=>f.id!=='main')}));}
    catch{alert('This device is out of storage, so your new tab may not be saved.');}
  }
  function isBuiltIn(name){
    const known=window.Sk&&Sk.builtinFiles&&Sk.builtinFiles.files||{};
    return ['src/lib/','src/builtin/'].some(dir=>['.py','.js','/__init__.py','/__init__.js'].some(end=>known[dir+name+end]!==undefined));
  }
  function askName(label,start,except){
    const answer=prompt(label,start);if(answer===null||!answer.trim())return null;
    const name=answer.trim().replace(/\.py$/i,''),file=name+'.py';
    let problem='';
    if(!/^[A-Za-z_]\w*$/.test(name))problem='Use only letters, numbers and underscores, and start with a letter. Example: shapes.py';
    else if(KEYWORDS.has(name)||isBuiltIn(name))problem='Python already uses the name "'+name+'". Choose a different name.';
    else if(files.some(f=>f.name.toLowerCase()===file.toLowerCase()&&f.id!==except))problem='You already have a tab named '+file+'.';
    if(problem){alert(problem);return null;}
    return file;
  }
  function addFile(name,code){
    let id;do id='f'+Math.random().toString(36).slice(2,10);while(docs.has(id));
    files.push({id,name});docs.set(id,new CodeMirror.Doc(code,'python'));
    saveProject();toggleMenu(false);select(id);
    wb.editor.setCursor(wb.editor.lineCount(),0);wb.editor.focus();
  }
  function select(id){
    if(!docs.has(id))return;
    if(active!==id){active=id;wb.selectFile(id,docs.get(id));}
    render();
  }
  function imports(file){
    const pattern=new RegExp('^[ \\t]*(?:from[ \\t]+'+stem(file)+'[ \\t]+import\\b|import[ \\t][^#\\n]*\\b'+stem(file)+'\\b)','m');
    return files.some(f=>f!==file&&pattern.test(docs.get(f.id).getValue()));
  }
  // Tabs that hold real code (not only comments) and are imported somewhere.
  function usedFiles(){
    return files.filter(f=>f.id!=='main'&&/^[ \t]*[^#\s]/m.test(docs.get(f.id).getValue())&&imports(f));
  }
  function addImport(file){
    select('main');
    wb.editor.replaceRange('from '+stem(file)+' import *\n',{line:0,ch:0});
    wb.editor.setCursor(1,0);wb.editor.focus();
  }
  function rename(file){
    const name=askName('Rename this tab:',file.name,file.id);if(!name||name===file.name)return;
    file.name=name;saveProject();render();
  }
  function remove(file){
    if(!confirm('Delete '+file.name+' and the code in it? This cannot be undone.'))return;
    select('main');
    files=files.filter(f=>f!==file);docs.delete(file.id);
    try{localStorage.removeItem(fileKey(file.id));localStorage.removeItem(fileKey(file.id)+'-history-v1');}catch{}
    saveProject();render();
  }
  function render(){
    tabs.replaceChildren(...files.map(file=>{
      const tab=button(file.name,()=>select(file.id),'course-file-tab');
      tab.id='file-tab-'+file.id;tab.setAttribute('role','tab');tab.setAttribute('aria-controls','pythonEditor');
      tab.setAttribute('aria-selected',String(file.id===active));tab.tabIndex=file.id===active?0:-1;
      tab.classList.add('notranslate');tab.setAttribute('translate','no');
      tab.addEventListener('keydown',e=>{
        if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();
        const i=files.indexOf(file),n=files.length,next=e.key==='Home'?0:e.key==='End'?n-1:(i+(e.key==='ArrowRight'?1:n-1))%n;
        select(files[next].id);tabs.querySelector('[aria-selected="true"]').focus();
      });
      return tab;
    }));
    editorElement.setAttribute('aria-labelledby','file-tab-'+active);
    tabs.querySelector('[aria-selected="true"]').scrollIntoView({block:'nearest',inline:'nearest'});
    const file=files.find(f=>f.id===active);
    strip.hidden=active==='main';strip.replaceChildren();
    if(active!=='main'){
      const note=make('span','','');
      if(imports(file))note.append('✓ Imported. Run always starts in main.py.');
      else{const code=make('code','notranslate','from '+stem(file)+' import *');code.setAttribute('translate','no');note.append('To use this tab, main.py needs ',code);}
      strip.append(note);
      if(!imports(file))strip.append(button('Add it for me',()=>addImport(file),'course-file-import'));
      strip.append(button('Rename',()=>rename(file)),button('Delete',()=>remove(file)));
    }
    requestAnimationFrame(()=>wb.editor.refresh());
  }
  window.TurtleFiles={
    read(path){
      const match=/^\.\/([A-Za-z_]\w*\.py)$/.exec(path),file=match&&files.find(f=>f.id!=='main'&&f.name===match[1]);
      return file?docs.get(file.id).getValue():undefined;
    },
    // Opens the tab an error came from. False when it came from main.py.
    openPath(path){
      const match=/^\.\/([A-Za-z_]\w*\.py)$/.exec(path||''),file=match&&files.find(f=>f.id!=='main'&&f.name===match[1]);
      if(!file)return false;
      select(file.id);return true;
    },
    openMain(){select('main');},
    usedNames:()=>usedFiles().map(f=>f.name),
    // Everything the program runs: main.py first, then each imported tab.
    allCode:()=>[docs.get('main').getValue(),...usedFiles().map(f=>'# --- '+f.name+' ---\n'+docs.get(f.id).getValue())].join('\n\n')
  };
  render();
})();
