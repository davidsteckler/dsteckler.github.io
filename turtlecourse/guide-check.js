(() => {
  'use strict';

  function codeLines(source) {
    return source.split(/\r?\n/).flatMap((text, line) => {
      const tokens = text.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#.*$|\*\*=?|\/\/=?|<<=?|>>=?|[=!<>+*\/%&|^@-]=|:=|->|[\p{ID_Continue}]+|[^\s]/gu) || [];
      if (tokens.at(-1)?.startsWith('#')) tokens.pop();
      if (!tokens.length) return [];
      // Keep indentation and token boundaries, while allowing comments, blank lines and simple quote changes.
      const indent = [...text.match(/^[ \t]*/)[0]].reduce((n, ch) => ch === '\t' ? n + 8 - n % 8 : n + 1, 0);
      const key = JSON.stringify([indent, ...tokens.map(token =>
        /^(['"])[^'"\\]*\1$/.test(token) ? '"' + token.slice(1, -1) + '"' : token
      )]);
      return [{line, key}];
    });
  }

  function compare(source, reference) {
    const actual = codeLines(source);
    const expected = codeLines(reference);
    if (actual.length * expected.length > 350_000) return null;

    const {rows} = window.TurtleHistoryDiff(
      actual.map(entry => entry.key).join('\n'),
      expected.map(entry => entry.key).join('\n')
    );
    const issues = [];
    let removed = [], missing = 0;
    function recordGap(nextLine) {
      for (const line of removed) {
        issues.push({line, type: missing > 0 ? 'review' : 'extra'});
        if (missing > 0) missing--;
      }
      if (missing > 0) {
        issues.push({
          line: nextLine ?? actual.at(-1)?.line ?? 0,
          type: 'missing',
          before: nextLine !== undefined,
          count: missing
        });
      }
      removed = [];
      missing = 0;
    }
    for (const row of rows) {
      if (row.kind === 'same') recordGap(actual[row.oldLine - 1].line);
      else if (row.kind === 'removed') removed.push(actual[row.oldLine - 1].line);
      else missing++;
    }
    recordGap();
    return issues;
  }

  function describe(issue, empty) {
    const line = issue.line + 1;
    if (issue.type === 'review') return 'Review line ' + line + '.';
    if (issue.type === 'extra') return 'Line ' + line + ' is extra in this comparison.';
    const place = empty ? ' at the start' : (issue.before ? ' before line ' : ' after line ') + line;
    return 'Add ' + issue.count + (issue.count === 1 ? ' command' : ' commands') + place + '.';
  }

  function styleIn(doc, id, css) {
    if (doc.getElementById(id)) return;
    const style = doc.createElement('style');
    style.id = id;
    style.textContent = css;
    doc.head.append(style);
  }

  let diffModule;

  function install(frame, referenceFor) {
    styleIn(document, 'guide-check-style', `
      .guide-check{display:flex;align-items:center;flex-wrap:wrap;gap:5px 8px;flex:none;
        padding:5px 9px;background:#edf3ef;border-bottom:1px solid #cbd9d1;color:#263d3e;
        font:600 12px/1.4 system-ui,sans-serif}
      .guide-check button,.guide-check select{font:inherit;color:#15545b;background:#fff;
        border:1px solid #90aaa4;border-radius:5px;padding:4px 7px;min-height:28px}
      .guide-check button[aria-expanded=true]{color:#fff;background:#176b73;border-color:#176b73}
      .guide-check button:disabled{opacity:.55}
      .guide-check-status{flex:1 1 200px;min-width:0}
      .guide-check [hidden],.guide-check:has(+iframe[hidden]){display:none!important}
      .editor-shell:has(>.guide-check){display:flex;flex-direction:column}
      .editor-shell:has(>.guide-check)>iframe{flex:1;min-height:0;height:auto}
    `);
    const panel = document.createElement('div');
    panel.className = 'guide-check';
    panel.innerHTML = `
      <button type="button" aria-expanded="false" aria-controls="guide-check-scope guide-check-status">Compare to guide</button>
      <select id="guide-check-scope" aria-label="Compare code with" hidden>
        <option value="step">This step</option>
        <option value="final">Finished example</option>
      </select>
      <span class="guide-check-status" id="guide-check-status" role="status" hidden></span>
      <button type="button" hidden>Jump to difference</button>`;
    const [toggle, scope, status, jump] = panel.children;
    frame.before(panel);

    let editor, active = false, timer, marks = [], issues = [], selected = -1;
    let comparedCode, comparedReference, hasCode;

    function clearMarks() {
      if (!editor) return;
      editor.operation(() => {
        for (const [handle, cls] of marks) editor.removeLineClass(handle, 'background', cls);
      });
      marks = [];
    }

    function showStatus() {
      const issue = issues[Math.max(0, selected)];
      if (!issue) return;
      const count = issues.length;
      status.textContent = (selected < 0 ? count + (count === 1 ? ' difference. ' : ' differences. ')
        : (selected + 1) + ' of ' + count + '. ') + describe(issue, !hasCode);
      jump.textContent = selected < 0 || count === 1 ? 'Jump to difference' : 'Next difference';
    }

    function update() {
      if (!active) return;
      const nextEditor = frame.contentDocument?.querySelector('.CodeMirror')?.CodeMirror;
      if (nextEditor !== editor) {
        clearMarks();
        editor?.off('change', refresh);
        editor = nextEditor;
        editor?.on('change', refresh);
        comparedCode = undefined;
      }
      if (!editor) {
        status.textContent = 'Loading the code editor…';
        jump.hidden = true;
        return;
      }
      if (!window.TurtleHistoryDiff) {
        status.textContent = 'Loading guide comparison…';
        jump.hidden = true;
        diffModule ??= import('/turtle/history-diff.js');
        diffModule.then(refresh, () => {
          if (active) status.textContent = 'Guide comparison could not load. Reload the tutorial to try again.';
        });
        return;
      }
      const source = editor.getValue();
      const reference = referenceFor(scope.value === 'final', source);
      const expected = (Array.isArray(reference) ? reference.join('\n') : reference)?.trimEnd();
      if (source === comparedCode && expected === comparedReference) return;
      comparedCode = source;
      comparedReference = expected;
      clearMarks();
      selected = -1;
      issues = expected ? compare(source, expected) : [];
      hasCode = codeLines(source).length > 0;
      jump.hidden = !issues?.length;

      if (!expected) {
        status.textContent = 'Choose Finished example to compare code from this step.';
      } else if (!issues) {
        status.textContent = 'This program is too long for line-by-line comparison.';
      } else if (!issues.length) {
        status.textContent = 'Your code matches this guide. Run it to check the drawing.';
      } else {
        styleIn(frame.contentDocument, 'guide-check-marks', `
          .CodeMirror .CodeMirror-linebackground.guide-check-review{background:#783244!important;box-shadow:inset 4px 0 #ffa8b4}
          .CodeMirror .CodeMirror-linebackground.guide-check-extra{background:#674025!important;box-shadow:inset 4px 0 #ffc18a}
          .CodeMirror .guide-check-before{border-top:2px dashed #ffd475}
          .CodeMirror .guide-check-after{border-bottom:2px dashed #ffd475}
          .CodeMirror .guide-check-before,.CodeMirror .guide-check-after{box-sizing:border-box}
        `);
        editor.operation(() => {
          for (const issue of issues) {
            const kind = issue.type === 'missing' ? (issue.before ? 'before' : 'after') : issue.type;
            const cls = 'guide-check-' + kind;
            marks.push([editor.addLineClass(issue.line, 'background', cls), cls]);
          }
        });
        showStatus();
      }
    }

    function refresh() {
      if (!active) return;
      clearTimeout(timer);
      timer = setTimeout(update, 70);
    }

    frame.addEventListener('load', refresh);
    scope.addEventListener('change', refresh);
    toggle.addEventListener('click', () => {
      active = !active;
      toggle.setAttribute('aria-expanded', String(active));
      scope.hidden = status.hidden = !active;
      if (active) {
        comparedCode = undefined;
        update();
      } else {
        clearTimeout(timer);
        clearMarks();
        jump.hidden = true;
      }
      editor?.refresh();
    });
    jump.addEventListener('click', () => {
      if (!issues?.length || !editor) return;
      selected = (selected + 1) % issues.length;
      const issue = issues[selected];
      const ch = issue.type === 'missing' && !issue.before && hasCode
        ? editor.getLine(issue.line).length : 0;
      editor.scrollIntoView({line: issue.line, ch}, 36);
      editor.setCursor(issue.line, ch);
      editor.focus();
      showStatus();
    });
    return {refresh};
  }

  window.TurtleGuideCheck = {install};
})();
