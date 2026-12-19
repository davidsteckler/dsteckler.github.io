(function () {
"use strict";
const W=800,H=460;
const HIERARCHY = `# Programming Language Hierarchy
# Run this program and enter your answers in Output.
# The draw functions draw on the output canvas.

languages = ["Assembly", "Machine Code", "Python", "C++"]
examples = ["MOV AX, 1", "01001101", "print('Hello')", "cout << 1;"]
colors = ["#50d6a6", "#64c8ee", "#a5a4ff", "#f9bd70"]
chosen = []

def draw_hierarchy(checked=False):
    background("#10263a", "#081624")
    text(30, 28, "PROGRAMMING LANGUAGE HIERARCHY", 20, "#e6f0f8", "left", 700)
    text(286, 58, "HIGH LEVEL", 17, "#a2e7d6", "center", 160)
    text(286, 423, "LOW LEVEL", 17, "#f5ca91", "center", 160)

    # Each level is a slice of the same pyramid.
    cx = 286
    for i in range(4):
        y1 = 76 + i * 82
        y2 = y1 + 82
        top = 57 * i
        bottom = 57 * (i + 1)
        fill = "#1c354b"
        edge = "#41637a"
        name = "?"
        if i < len(chosen):
            name = chosen[i]
            fill = colors[i]
            edge = colors[i]
            if checked and name != correct_order[i]:
                fill = "#f69b91"
                edge = "#fcb4a9"
        polygon([[cx-top,y1],[cx+top,y1],[cx+bottom,y2],[cx-bottom,y2]], fill, edge)
        if i == 0:
            label_y = y1 + 58
            label_width = 95
        else:
            label_y = y1 + 43
            label_width = 100 + i * 88
        ink = "#d5e5ef" if i >= len(chosen) else "#112639"
        text(cx, label_y, name, 26, ink, "center", label_width)
        if checked:
            mark = "OK" if chosen[i] == correct_order[i] else "RETRY"
            text(cx - bottom - 12, label_y, mark, 11, colors[i] if mark == "OK" else "#fcb4a9", "right", 50)

    # A bank of available languages and example instructions.
    text(558, 60, "LANGUAGES", 16, "#9fb9cc", "left", 200)
    for i in range(4):
        y = 81 + 79 * i
        used = languages[i] in chosen
        rectangle(550,y,224,64,13,"#20374b" if not used else "#132a3d","#48667b" if not used else "#243e51")
        circle(572,y+32,12,"#4c7690" if not used else "#304b60")
        text(572,y+32,str(i+1),12,"#eff8ff","center",20)
        text(593,y+23,languages[i],22,"#e7f2f9" if not used else "#91a9b9","left",169)
        text(593,y+43,examples[i],16,"#9dc1d3","left",172)
    text(662, 419, str(len(chosen)) + " / 4 placed", 17, "#c9dbe8", "center", 200)

print("Arrange the languages from high level to low level.")
print("Enter the language name or its number (1–4).")
draw_hierarchy()

for level in range(4):
    while True:
        answer = input("Level " + str(level + 1) + " > ").strip()
        if answer in ["1", "2", "3", "4"]:
            answer = languages[int(answer) - 1]
        matches = [name for name in languages if name.lower() == answer.lower()]
        if not matches:
            print("Choose one of the four listed languages.")
        elif matches[0] in chosen:
            print("That language is already placed.")
        else:
            chosen.append(matches[0])
            draw_hierarchy()
            break

correct_order = ["Python", "C++", "Assembly", "Machine Code"]
score = 0
for i in range(4):
    if chosen[i] == correct_order[i]:
        score += 1

draw_hierarchy(True)
print(str(score) + " of 4 levels correct.")
if score == 4:
    print("Hierarchy complete!")
    finish(True, "All four levels are correct.")
else:
    print("Select Start over to try the hierarchy again.")
    finish(False, "Check the marked levels and try again.")
`;

const TIMELINE = `# Programming Languages Timeline
# Run, then enter five language names and dates.
# The program draws your timeline from your inputs.

languages = []
years = []
colors = ["#50d6a6", "#64c8ee", "#a5a4ff", "#f9bd70", "#f28aaf"]

def draw_timeline():
    background("#10263a", "#081624")
    text(30, 29, "PROGRAMMING LANGUAGES TIMELINE", 20, "#e6f0f8", "left", 730)
    text(30, 53, "EARLIEST", 15, "#a3bdcf", "left", 110)
    text(770, 53, "LATEST", 15, "#a3bdcf", "right", 110)
    # A time axis: positions represent the actual years.
    line(64,230,736,230,"#56758a",3)
    if not years:
        text(400, 191, "Your timeline begins here", 25, "#dbeaf4", "center", 600)
        text(400, 268, "Enter a language and its year in the console.", 16, "#9db8ca", "center", 700)
        return

    first = years[0]
    last = years[-1]
    span = last - first
    for i in range(5):
        card_x = 24 + i * 151
        upper = i % 2 == 0
        card_y = 80 if upper else 318
        if i >= len(years):
            rectangle(card_x,card_y,138,62,10,"#142b3e","#29465b")
            text(card_x+69,card_y+31,"Awaiting input",12,"#6b8ca2","center",123)
            continue

        accent = colors[i]
        x = 64 if span == 0 else 64 + (years[i]-first) * 672 / span
        cx = card_x + 69
        edge_y = card_y+65 if upper else card_y
        bend_y = 211 if upper else 249

        # Leaders keep the dates readable even if years are close.
        line(x,230,x,bend_y,accent,2)
        line(x,bend_y,cx,edge_y,accent,2)
        circle(x,230,7,accent)
        circle(x,230,3,"#10263a")
        rectangle(card_x,card_y,138,65,10,"#20384b",accent)
        text(cx,card_y+20,str(years[i]),28,accent,"center",130)
        text(cx,card_y+45,languages[i],20,"#e9f3f9","center",125)

    text(64,271,str(first),11,"#9db8ca","left",100)
    if span > 0:
        text(736,271,str(last),11,"#9db8ca","right",100)
    text(400,425,str(len(years))+" / 5 languages",18,"#d4e7f2","center",300)

print("Enter five different languages in chronological order.")
print("Use the article to find each invention or release year.")
draw_timeline()

for i in range(5):
    while True:
        name = input("Language " + str(i+1) + " of 5 > ").strip()
        if not name:
            print("Enter a language name.")
        elif name.lower() in [item.lower() for item in languages]:
            print("Choose a different language.")
        elif len(name) > 35:
            print("Use a language name under 36 characters.")
        else:
            break

    while True:
        answer = input("Year for " + name + " > ").strip()
        if not answer.isdigit() or len(answer) != 4:
            print("Enter a four-digit year, such as 1991.")
            continue
        year = int(answer)
        if year < 1800 or year > current_year():
            print("Enter a year between 1800 and the current year.")
        elif years and year < years[-1]:
            print("That year is earlier than the previous one. Try again.")
        else:
            break

    languages.append(name)
    years.append(year)
    draw_timeline()
    print(name + " (" + str(year) + ") added.")

print("Timeline complete! Verify your dates with the article.")
finish(True, "Five distinct languages entered in chronological order.")
`;

let loadPromise=null,activeRun=Promise.resolve();
function loadSkulpt(){
    if(window.Sk && Sk.misceval && Sk.builtinFiles)return Promise.resolve();
    if(loadPromise)return loadPromise;
    function script(src){return new Promise((resolve,reject)=>{let tag=document.createElement("script");tag.src=src;tag.onload=resolve;tag.onerror=()=>reject(new Error("Python could not load. Check the connection and try Run again."));document.head.appendChild(tag);});}
    loadPromise=script("https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js").then(()=>script("https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js")).catch(err=>{loadPromise=null;throw err;});
    return loadPromise;
}
function shell(){
    return '<div class="py-demo notranslate" translate="no"><div class="demo-toolbar"><div class="demo-run-controls"><button type="button" class="demo-run" data-demo-run>▶ Run</button><button type="button" class="demo-tool" data-demo-stop disabled>■ Stop</button><button type="button" class="demo-tool" data-demo-reset>↻ Start over</button></div><div class="demo-tools-right"><span class="demo-runtime-state" data-demo-state role="status">Ready</span><button class="demo-tool" data-demo-toggle type="button" aria-expanded="true">Hide code</button></div></div><div class="demo-workbench"><section class="demo-source"><header class="demo-panel-head"><span class="demo-file-icon">Py</span><strong>main.py</strong><span class="demo-quiet">Read only</span></header><div class="demo-code-scroll" tabindex="0" aria-label="Python source code"></div></section><section class="demo-output"><header class="demo-panel-head"><span class="demo-output-icon">▧</span><strong>Output</strong><span class="demo-quiet">Python graphics</span></header><div class="demo-canvas-shell"><canvas width="1600" height="920" data-demo-canvas role="img" aria-label="Program graphics output"></canvas></div><section class="demo-console" aria-label="Text output and input"><header><strong>Console</strong><span>print() &amp; input()</span></header><div data-demo-log class="demo-log" role="log" aria-live="polite" aria-label="Python text output"></div><form data-demo-input-form class="demo-input" hidden><label data-demo-prompt for="demo-console-input">Input</label><div class="demo-input-row"><span aria-hidden="true">›</span><input id="demo-console-input" type="text" autocomplete="off" spellcheck="false" maxlength="150" aria-label="Console input" placeholder="Type your answer"><button type="submit">Enter ↵</button></div></form></section></section></div></div>';
}
function mount(root,id,options){
    const source=id==="1.2.3"?HIERARCHY:TIMELINE;
    const q=s=>root.querySelector(s);
    const canvas=q("[data-demo-canvas]"),ctx=canvas.getContext("2d");
    ctx.setTransform(2,0,0,2,0,0);
    const log=q("[data-demo-log]"),form=q("[data-demo-input-form]"),inp=q("#demo-console-input");
    const run=q("[data-demo-run]"),stop=q("[data-demo-stop]"),reset=q("[data-demo-reset]"),toggle=q("[data-demo-toggle]"),status=q("[data-demo-state]"),promptEl=q("[data-demo-prompt]"),sourceEl=q(".demo-source");
    let disposed=false,running=false,cancelled=false,pending=null,inputs=Array.isArray(options.inputs)?options.inputs.map(String).slice(0,500):[],passed=!!options.passed,replaying=false;
    let showCode=options.showCode!==false;
    function drawBg(a,b){let grad=ctx.createLinearGradient(0,0,W,H);grad.addColorStop(0,a);grad.addColorStop(1,b);ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);}
    function drawText(x,y,value,size,color,align,maxWidth){ctx.font=(size>=17?"700 ":"500 ")+size+"px Inter, system-ui, sans-serif";ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillText(String(value),x,y,Math.max(1,maxWidth));}
    function readyCanvas(){
        drawBg("#10263a","#081624");
        ctx.fillStyle="#26455b";ctx.beginPath();ctx.arc(W/2,H/2-30,42,0,Math.PI*2);ctx.fill();
        ctx.fillStyle="#50d6a6";ctx.beginPath();ctx.moveTo(W/2-12,H/2-48);ctx.lineTo(W/2+19,H/2-30);ctx.lineTo(W/2-12,H/2-12);ctx.closePath();ctx.fill();
        drawText(W/2,H/2+41,"Run to start the Python program",24,"#e5f0f9","center",700);
        drawText(W/2,H/2+79,"Graphics and console output will appear here.",14,"#a6c0d1","center",700);
    }
    function append(value,kind){const span=document.createElement("span");span.className=kind||"";span.textContent=value;log.append(span);log.scrollTop=log.scrollHeight;}
    function save(){options.onSave({inputs:inputs.slice(),passed,showCode});}
    function update(){run.disabled=running||disposed;stop.disabled=!running;reset.disabled=disposed;run.textContent=running?"Running…":inputs.length?(passed?"▶ Replay":"▶ Resume"):"▶ Run";toggle.textContent=showCode?"Hide code":"Show code";toggle.setAttribute("aria-expanded",String(showCode));sourceEl.hidden=!showCode;root.querySelector(".demo-workbench").classList.toggle("code-hidden",!showCode);}
    function setStatus(value,style){status.textContent=value;status.dataset.state=style||"ready";}
    function pythonBuiltins(){
        function wrap(name,fn){Sk.builtins[name]=new Sk.builtin.func(function(){let args=Array.from(arguments).map(x=>Sk.ffi.remapToJs(x));let result=fn.apply(null,args);return result===undefined?Sk.builtin.none.none$:Sk.ffi.remapToPy(result);});}
        wrap("background",drawBg);
        wrap("rectangle",(x,y,w,h,r,f,b)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=f;ctx.fill();ctx.strokeStyle=b;ctx.lineWidth=1.5;ctx.stroke();});
        wrap("polygon",(points,f,b)=>{ctx.beginPath();points.forEach(([x,y],i)=>i===0?ctx.moveTo(x,y):ctx.lineTo(x,y));ctx.closePath();ctx.fillStyle=f;ctx.fill();ctx.strokeStyle=b;ctx.lineWidth=2;ctx.stroke();});
        wrap("circle",(x,y,r,f)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=f;ctx.fill();});
        wrap("line",(x1,y1,x2,y2,color,width)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();});
        wrap("text",drawText);
        wrap("current_year",()=>new Date().getFullYear());
        wrap("finish",(ok,message)=>{if(disposed||cancelled)return;passed=!!ok;save();setStatus(passed?"Complete":"Try again",passed?"good":"bad");options.onResult(passed,String(message),!replaying);});
    }
    function showPrompt(message,replayQueue){
        if(cancelled||disposed)return Promise.reject(new Error("Run stopped."));
        if(replayQueue.length){let value=replayQueue.shift();append(message+value+"\n","demo-echo");return Promise.resolve(value);}
        replaying=false;
        setStatus("Waiting for input","waiting");promptEl.textContent=message;form.hidden=false;inp.value="";inp.focus();
        return new Promise((resolve,reject)=>{pending={resolve,reject,message};});
    }
    function abort(){
        cancelled=true;if(pending){let p=pending;pending=null;p.reject(new Error("Run stopped."));}
        form.hidden=true;
    }
    function execute(fresh){
        if(disposed||running)return;
        if(fresh){inputs=[];passed=false;save();}
        const replayQueue=inputs.slice();
        running=true;cancelled=false;replaying=replayQueue.length>0;passed=false;options.onStart();save();update();
        log.replaceChildren();readyCanvas();setStatus("Loading Python…","waiting");
        const prior=activeRun;
        activeRun=(async()=>{
            await prior.catch(()=>{});
            try{
                if(cancelled||disposed)return;
                await loadSkulpt();
                if(cancelled||disposed)return;
                setStatus("Running","waiting");pythonBuiltins();
                Sk.configure({__future__:Sk.python3,output:(value)=>{if(!disposed&&!cancelled)append(String(value));},read:(path)=>{if(Sk.builtinFiles.files[path]===undefined)throw new Error("File not found: "+path);return Sk.builtinFiles.files[path];},inputfun:(message)=>showPrompt(String(message||""),replayQueue),inputfunTakesPrompt:true,execLimit:null,yieldLimit:100});
                await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody("<stdin>",false,source,true));
                if(!disposed&&!cancelled&&status.dataset.state==="waiting")setStatus("Finished","ready");
            }catch(error){
                if(!disposed&&!cancelled){append("\n"+String(error)+"\n","demo-error");setStatus("Run error","bad");options.onResult(false,"Python could not finish. Try running again.",false);}
            }finally{
                if(!disposed){running=false;form.hidden=true;update();save();}
            }
        })();
    }
    function resetRun(){
        if(disposed)return;
        abort();
        const after=activeRun;
        after.finally(()=>{if(disposed)return;running=false;inputs=[];passed=false;options.onReset();save();log.replaceChildren();append("Press Run to start.\n","demo-log-muted");setStatus("Ready","ready");readyCanvas();update();});
    }
    form.addEventListener("submit",e=>{e.preventDefault();if(!pending||cancelled)return;const value=inp.value,p=pending;pending=null;inputs.push(value);save();append(p.message+value+"\n","demo-echo");form.hidden=true;setStatus("Running","waiting");p.resolve(value);});
    run.addEventListener("click",()=>execute(false));
    stop.addEventListener("click",()=>{abort();setStatus("Stopped","ready");append("\nProgram stopped. Select Resume to continue from your saved input.\n","demo-log-muted");});
    reset.addEventListener("click",resetRun);
    toggle.addEventListener("click",()=>{showCode=!showCode;update();save();});
    function coloredLine(line){
        let div=document.createElement("div");div.className="demo-code-line";
        const tokens=line.match(/#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:def|for|in|if|else|elif|return|while|break|continue|True|False|None|not|and|or|import|from)\b|\b\d+(?:\.\d+)?\b|[^\s]+|\s+/g)||[""];
        tokens.forEach(t=>{let span=document.createElement("span");span.textContent=t;if(t.startsWith("#"))span.className="py-comment";else if(t.startsWith('"')||t.startsWith("'"))span.className="py-string";else if(/^(def|for|in|if|else|elif|return|while|break|continue|True|False|None|not|and|or|import|from)$/.test(t))span.className="py-keyword";else if(/^\d/.test(t))span.className="py-number";div.append(span);});return div;
    }
    const codeScroll=q(".demo-code-scroll");
    source.split("\n").forEach((line,i)=>{let row=document.createElement("div");row.className="demo-code-row";let num=document.createElement("span");num.className="demo-line-number";num.textContent=i+1;row.append(num,coloredLine(line));codeScroll.append(row);});
    readyCanvas();append(inputs.length?"Saved input is available. Select "+(passed?"Replay":"Resume")+" to run it again.\n":"Press Run to start.\n","demo-log-muted");update();
    return {dispose(){disposed=true;abort();running=false;},run(){execute(false);},waiting(){return running;},focus(){if(!form.hidden)inp.focus();else run.focus();}};
}
window.TurtleProgrammingDemos={shell,mount};
})();
