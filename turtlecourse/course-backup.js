(function () {
  "use strict";

  const panel = document.getElementById("course-backup");
  const restoreInput = document.getElementById("courseBackupFile");
  const status = document.getElementById("courseBackupStatus");
  const format = "dsteckler-turtle-course";
  const maxBytes = 16 * 1024 * 1024;
  const courseState = "dsteckler-turtlecourse-unit1-v1";
  const rewards = "dsteckler-turtlecourse-rewards-v1";
  const pythonPrefix = "dsteckler-pythoncourse-";
  const practiceProgress = pythonPrefix + "progress-v3-unit1";
  const practiceResume = pythonPrefix + "last-lesson";
  const stateGroups = ["done", "draft", "checks", "ran", "validatedCode", "experiments"];
  const activityId = /^\d+\.\d+\.\d+$/;
  // main.py, the list of extra tabs, and each extra tab's code.
  const draftKey = /^dsteckler-pythoncourse-turtlecourse-(\d+\.\d+\.\d+)(?:-files-v1|-file-[a-z0-9]+)?$/;
  const practiceIds = (window.PYTHON_COURSE?.units || [])
    .flatMap(unit => unit.lessons.map(lesson => lesson.id));

  function keyType(key) {
    if (key === courseState || key === practiceProgress || key === rewards) return "object";
    if (draftKey.test(key) && key.endsWith("-files-v1")) return "object";
    if (key === practiceResume || draftKey.test(key)) return "text";
    if (!key.startsWith(pythonPrefix)) return null;

    const suffix = key.slice(pythonPrefix.length);
    const stepPrefix = "step-unit1-v4-";
    const responsePrefix = "responses-v1-";
    if (suffix.startsWith(stepPrefix) && practiceIds.includes(suffix.slice(stepPrefix.length))) return "step";
    if (suffix.endsWith("-history-v1") || suffix.endsWith("-instructions-backup-v1")) return null;
    if (suffix.startsWith(responsePrefix) && matchesPractice(suffix.slice(responsePrefix.length))) return "object";
    return matchesPractice(suffix) ? "text" : null;
  }

  function matchesPractice(value) {
    return /^[a-z0-9-]+$/.test(value) && practiceIds.some(id => value === id || value.startsWith(id + "-"));
  }

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function readObject(value) {
    const data = JSON.parse(value, (key, item) => {
      if (key === "__proto__" || key === "constructor" || key === "prototype") {
        throw new Error("This backup contains an invalid entry.");
      }
      return item;
    });
    if (!isRecord(data)) throw new Error("This backup contains invalid course data.");
    return data;
  }

  function readCourseState(value) {
    const state = readObject(value);
    for (const [group, items] of Object.entries(state)) {
      if (!stateGroups.includes(group) || !isRecord(items)) throw new Error("This backup contains invalid course progress.");
      for (const [id, item] of Object.entries(items)) {
        const type = group === "draft" || group === "experiments" ? "object"
          : group === "validatedCode" ? "string" : "boolean";
        const valid = type === "object" ? isRecord(item) : typeof item === type;
        if (!activityId.test(id) || !valid) throw new Error("This backup contains invalid activity data.");
      }
    }
    return state;
  }

  function savedEntries() {
    const entries = Object.create(null);
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && keyType(key)) {
        const value = localStorage.getItem(key);
        if (value !== null) entries[key] = value;
      }
    }
    return entries;
  }

  function downloadBackup() {
    try {
      const text = JSON.stringify({ format, version: 1, entries: savedEntries() });
      const file = new Blob([text], { type: "application/json" });
      if (file.size > maxBytes) throw new Error("Your course backup is too large to download.");
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = "turtle-course-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = "Backup downloaded. Save it somewhere you can open it on your other device, like OneDrive.";
    } catch (error) {
      status.textContent = error.message || "Could not save a course backup.";
    }
  }

  function readBackup(text) {
    let backup;
    try {
      backup = JSON.parse(text);
    } catch {
      throw new Error("Choose a backup made with Save Course Backup.");
    }
    if (!isRecord(backup) || backup.format !== format) {
      throw new Error("Choose a backup made with Save Course Backup.");
    }
    if (backup.version !== 1) throw new Error("This version of Turtle Course cannot open that backup.");
    if (!isRecord(backup.entries)) throw new Error("This backup is missing its course data.");

    for (const [key, value] of Object.entries(backup.entries)) {
      const type = keyType(key);
      if (!type || typeof value !== "string" || (type === "step" && !/^\d+$/.test(value))) {
        throw new Error("This backup contains an invalid course entry.");
      }
      if (key === courseState) readCourseState(value);
      else if (type === "object") readObject(value);
    }
    return backup.entries;
  }

  function restoreEntries(entries) {
    const changes = { ...entries };
    const incoming = entries[courseState] ? readCourseState(entries[courseState]) : {};
    const incomingActivities = new Set(Object.keys(entries).map(key => draftKey.exec(key)?.[1]).filter(Boolean));
    for (const group of stateGroups) {
      Object.keys(incoming[group] || {}).forEach(id => incomingActivities.add(id));
    }
    const currentState = localStorage.getItem(courseState);
    if (currentState && incomingActivities.size) {
      const current = readObject(currentState);
      for (const group of stateGroups) {
        const kept = Object.fromEntries(Object.entries(current[group] || {}).filter(([id]) => !incomingActivities.has(id)));
        current[group] = { ...kept, ...incoming[group] };
      }
      changes[courseState] = JSON.stringify(current);
    }
    const currentProgress = localStorage.getItem(practiceProgress);
    if (currentProgress && entries[practiceProgress]) {
      changes[practiceProgress] = JSON.stringify({ ...readObject(currentProgress), ...readObject(entries[practiceProgress]) });
    }

    const currentRewards = localStorage.getItem(rewards);
    if (currentRewards && entries[rewards]) {
      const current = readObject(currentRewards);
      const incomingRewards = readObject(entries[rewards]);
      changes[rewards] = JSON.stringify({ ...current, ...incomingRewards, earned: { ...current.earned, ...incomingRewards.earned } });
    }

    const previous = [];
    try {
      for (const [key, value] of Object.entries(changes)) {
        const oldValue = localStorage.getItem(key);
        if (oldValue === value) continue;
        localStorage.setItem(key, value);
        previous.push([key, oldValue]);
      }
    } catch {
      for (const [key] of previous) localStorage.removeItem(key);
      for (const [key, value] of previous) {
        if (value !== null) localStorage.setItem(key, value);
      }
      throw new Error("There isn't enough browser storage to open this backup. Your existing work was kept.");
    }
  }

  document.getElementById("saveCourseBackup").addEventListener("click", downloadBackup);
  const openButton = document.getElementById("openCourseBackup");
  openButton.addEventListener("click", () => restoreInput.click());
  restoreInput.addEventListener("change", async () => {
    const file = restoreInput.files[0];
    restoreInput.value = "";
    if (!file) return;
    openButton.disabled = true;
    try {
      if (file.size > maxBytes) throw new Error("This course backup is too large to open.");
      const entries = readBackup(await file.text());
      if (!Object.keys(entries).length) throw new Error("This backup has no saved course work.");
      const existing = savedEntries();
      if (Object.keys(existing).length && !window.confirm(
        "Open this course backup? If you worked on the same activity on both devices, use Save Course Backup first to keep a copy of this browser’s work. Opening this file can replace work for those activities."
      )) {
        status.textContent = "Backup closed. Your current work is still here.";
        return;
      }
      restoreEntries(entries);
      panel.dispatchEvent(new Event("course-backup-restored", { bubbles: true }));
      status.textContent = "Backup opened. Your code and course progress are available on this browser.";
    } catch (error) {
      status.textContent = error.message || "Could not open this course backup.";
    } finally {
      openButton.disabled = false;
    }
  });
})();
