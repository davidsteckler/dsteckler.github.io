(() => {
  'use strict';
  const activities = [
    ["Tutorial library","Browse every guided Turtle challenge in course order.","All levels","tutorial","Python Turtle · step-by-step","/tutorial/"],
    ["Shorter dashed line","Practice lifting and lowering the pen.","Beginner","tutorial","penup() · pendown()","/shorterdashedline/"],
    ["Caterpillar","Draw separate circles without connecting lines.","Beginner","tutorial","Circles · pen control","/caterpillar/"],
    ["Etch-a-Sketch","Draw shapes in different parts of the Turtle world.","Beginner","tutorial","Coordinates · shapes","/etchasketch/"],
    ["Remixed caterpillar","Build a colorful scene with a caterpillar, sky and ground.","Beginner","tutorial","Filled shapes · coordinates","/remixedcaterpillar/"],
    ["Draw a letter","Build letters and initials from movement commands.","Beginner → Advanced","tutorial","Turning · movement","/drawaletter/"],
    ["Four horizontal circles","Work with circles and spacing.","Beginner","tutorial","Coordinates · circles","/4hcr/"],
    ["Tunneling","Navigate a maze without touching the obstacles.","Medium","tutorial","Heading · turns","/tunneling/"],
    ["Row of circles","Find a repeated movement pattern and correct spacing.","Medium","tutorial","For loops · circle()","/rowofcircles/"],
    ["Color-changing staircase","Repeat steps while changing the background color.","Medium","tutorial","For loops · bgcolor()","/colorchangingstaircase/"],
    ["Four columns 2.0","Find a movement pattern that repeats from the same relative position.","Medium","tutorial","For loops · relative position","/4columns2/"],
    ["Draw a pattern","Build and remix patterns using variables and loops.","Medium → Advanced","tutorial","Variables · loops · patterns","/drawapattern/"],
    ["Python sandbox","Save projects in your browser, reopen them or download your code.","All levels","tool","Turtle · saved projects","/sandbox/"],
    ['Raspberry Pi Lab','26 Python projects: games, buttons, lights, sensors, cameras, and a robot.','Beginner → Advanced','challenge','Python · Linux · Pygame · physical computing','/pi/'],
    ['Is it AI or just Technology?','Play two games about AI and everyday technology, including paper and money.','Beginner','challenge','AI · technology · reasoning','/isitai/'],
    ['Route puzzle','Reach the goal using movement and turns.','Beginner','challenge','Movement · debugging','/learn/python/?lesson=1-2-solve-route'],
    ['Bubble pattern puzzle','Work out the sizes and spacing in a pattern.','Beginner','challenge','circle() · patterns','/learn/python/?lesson=1-5-solve-bubbles'],
    ['Repair the neon sign','Find the commands that changed the sign’s appearance.','Beginner','challenge','Color · line width','/learn/python/?lesson=1-11-solve-style'],
    ['Design an arcade badge','Build your own symbol using lines, color, and text.','Beginner','challenge','Design · Python','/learn/python/?lesson=1-12-create-night'],
    ['ASCII repair','Repair a text picture one line at a time.','Beginner','challenge','print() · spaces · symbols','/learn/python/?lesson=1-14-solve-ascii'],
    ['Black Box','Decode transmissions and follow the evidence through a scavenger hunt.','Medium','challenge','Binary · reasoning','/learn/blackbox/'],
    ['Drawing projects','Choose a drawing, then build it through working checkpoints.','Beginner → Hard','challenge','Turtle · loops · functions','/learn/projects/'],
    ['Adopt a pocket owl','Give a tiny ASCII owl a name, a friend, and a sleepy face.','Beginner','creative','print → variables → functions','/learn/reference/#owl-meet'],
    ['Creative trails','Build little worlds with text and Turtle. Each stop runs on its own.','Beginner → Hard','creative','ASCII · animation · patterns','/learn/trails/'],
    ['Python Turtle reference','Try command variations in the editor and watch what changes.','All levels','tool','Commands · runnable examples','/learn/reference/'],
    ['Hex color viewer','Discover a color and use its hex code in a running drawing.','All levels','tool','color() · hex codes','/learn/colors/'],
    ['Trace tables','Follow variables and output as a program runs, line by line.','Beginner → Medium','tool','Variables · loops · execution','/learn/trace/'],
    ['Create with Python','Open the editor and build an idea of your own.','All levels','tool','Turtle · ASCII · sandbox','/learn/create/'],
    ['ASCII art & its history','Explore how a small collection of characters can become a picture.','Beginner','creative','Text · art · early games','/learn/ascii/'],
    ['Programming timeline','Explore the ideas that led to different programming languages.','Beginner','creative','History · languages · experiments','/learn/timeline/'],
    ['Programming languages','Explore how programming languages are compared.','All levels','tool','Languages · evidence','/learn/languages/'],
    ['Python text editor','Write and run Python with a text console.','All levels','tool','print() · variables · functions','/learn/code/']
  ];
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let filter = 'all';
  function render() {
    const search = document.getElementById('learningSearch').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const found = activities.filter(item=>(filter==='all'||item[3]===filter)&&search.every(term=>item.slice(0,5).join(' ').toLowerCase().includes(term)));
    const groups = [['tutorial','Guided classroom tutorials'],['challenge','Interactive challenges'],['creative','Creative projects & discoveries'],['tool','Tools & reference']];
    const makeCard = ([title,description,level,category,skills,url])=>'<a class="activity-card" href="'+url+'"><div class="activity-meta"><span>'+escape(level)+'</span></div><h3>'+escape(title)+'</h3><p>'+escape(description)+'</p><span class="activity-skill">'+escape(skills)+'</span></a>';
    document.getElementById('activityGrid').innerHTML = groups.map(([category,title])=>{
      const group=found.filter(item=>item[3]===category);
      const preview=filter==='all'&&!search.length;
      const more=preview&&group.length>3?'<button type="button" data-open-group="'+category+'">View all '+group.length+' →</button>':'';
      return group.length ? (filter==='all'?'<div class="activity-group-title"><h3>'+escape(title)+'</h3>'+more+'</div>':'')+(preview?group.slice(0,3):group).map(makeCard).join('') : '';
    }).join('');
    document.getElementById('noResults').hidden=found.length>0;
    document.getElementById('resultCount').textContent=found.length+' activities';
  }
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    filter=button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    render();
  }));
  document.getElementById('activityGrid').addEventListener('click',event=>{
    const button=event.target.closest('[data-open-group]');
    if(!button)return;
    const tab=document.querySelector('[data-filter="'+button.dataset.openGroup+'"]');
    if(tab){tab.click();tab.focus();}
  });
  document.getElementById('learningSearch').addEventListener('input',render);
  function refreshProgress() {
    try {
      const available=(window.PYTHON_COURSE?.units||[]).flatMap(unit=>unit.lessons||[]).filter(lesson=>lesson.available);
      const progress=JSON.parse(localStorage.getItem('dsteckler-pythoncourse-progress-v3-unit1')||localStorage.getItem('dsteckler-pythoncourse-progress-v2')||'{}')||{};
      const complete=available.filter(lesson=>progress[lesson.id]).length;
      if(available.length){
        document.getElementById('pythonProgress').textContent=complete+' / '+available.length+' complete';
        document.getElementById('pythonProgressFill').style.width=(complete/available.length*100)+'%';
      }
      const recent=JSON.parse(localStorage.getItem('dsteckler-learning-recent-v1')||'null');
      if(recent?.url&&recent?.title){
        const url=new URL(recent.url,location.origin);
        if(url.origin===location.origin && !/^\/learn\/?$/.test(url.pathname)){
          const link=document.getElementById('continueLink');link.href=url.pathname+url.search+url.hash;link.textContent='Continue learning';
          document.getElementById('resumeCaption').textContent=recent.title;
        }
      }
    } catch {}
  }
  render();refreshProgress();window.addEventListener('pageshow',refreshProgress);window.addEventListener('storage',refreshProgress);
})();
