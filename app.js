(function () {
  "use strict";

  const { chapters, quiz } = window.GameData;
  const chapterById = Object.fromEntries(chapters.map((chapter) => [chapter.id, chapter]));
  const MASCOT = "京小燕";
  const STORAGE_KEY = "jingcai-treasure-v1";
  const TOTAL_TASKS = chapters.length * 3;

  const screenEl = document.getElementById("screen");
  const modalRoot = document.getElementById("modal-root");
  const toastEl = document.getElementById("toast");
  const liveEl = document.getElementById("sr-live");
  const confettiCanvas = document.getElementById("confetti-canvas");
  const audioDock = document.getElementById("audio-dock");
  const audioDockToggle = document.getElementById("audio-dock-toggle");
  const audioDockIcon = document.getElementById("audio-dock-icon");
  const audioDockTitle = document.getElementById("audio-dock-title");
  const audioDockProgress = document.getElementById("audio-dock-progress");

  function freshLevel() {
    return {
      completed: false,
      step: 0,
      completedSteps: [false, false, false],
      attempts: [0, 0, 0],
      hintsUsed: [0, 0, 0],
      talkDone: false,
      parentTaskDone: false
    };
  }

  function defaultState() {
    return {
      version: 2,
      started: false,
      nickname: "",
      mode: "solo",
      readAloud: true,
      sound: true,
      music: true,
      reduceMotion: false,
      quizEggs: 0,
      levels: Object.fromEntries(chapters.map((chapter) => [chapter.id, freshLevel()]))
    };
  }

  function hydrateState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    const profile = {
      ...base,
      started: Boolean(raw.started),
      nickname: typeof raw.nickname === "string" ? raw.nickname.slice(0, 12) : "",
      mode: raw.mode === "parent" ? "parent" : "solo",
      readAloud: raw.readAloud !== false,
      sound: raw.sound !== false,
      music: raw.music !== false,
      reduceMotion: Boolean(raw.reduceMotion)
    };
    if (Number(raw.version) !== 2) return profile;
    const next = {
      ...profile,
      quizEggs: Number.isFinite(Number(raw.quizEggs)) ? Math.max(0, Number(raw.quizEggs)) : 0
    };
    chapters.forEach((chapter) => {
      const stored = raw.levels && raw.levels[chapter.id];
      const level = freshLevel();
      if (stored && typeof stored === "object") {
        level.completed = Boolean(stored.completed);
        level.completedSteps = [0, 1, 2].map((index) => Boolean(stored.completedSteps && stored.completedSteps[index]));
        level.attempts = [0, 1, 2].map((index) => Math.max(0, Number(stored.attempts && stored.attempts[index]) || 0));
        level.hintsUsed = [0, 1, 2].map((index) => Math.max(0, Number(stored.hintsUsed && stored.hintsUsed[index]) || 0));
        level.step = Math.min(3, Math.max(0, Number(stored.step) || 0));
        level.talkDone = Boolean(stored.talkDone);
        level.parentTaskDone = Boolean(stored.parentTaskDone);
      }
      next.levels[chapter.id] = level;
    });
    return next;
  }

  let storageAvailable = true;
  let state = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return hydrateState(raw ? JSON.parse(raw) : null);
    } catch (error) {
      storageAvailable = false;
      return defaultState();
    }
  })();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      storageAvailable = true;
    } catch (error) {
      storageAvailable = false;
    }
  }

  let session = {
    screen: state.started ? "map" : "welcome",
    chapterId: null,
    step: 0,
    hintLevel: 0,
    revealedGroups: [],
    sequence: [],
    seqStage: "sentence",
    selectedOptionId: null,
    selectedValue: null,
    feedback: null,
    guided: false,
    lab: {},
    modal: null,
    quizRound: null,
    focusSelector: null,
    scrollTarget: null
  };

  let audioContext = null;
  let voiceAudio = null;
  let ambienceAudio = null;
  let ambienceNextAudio = null;
  let voiceState = { mode: null, title: "", key: "" };
  let ambienceKey = null;
  let ambienceActive = "a";
  const ambienceFadeTimers = new WeakMap();
  let audioUnlocked = false;
  let narrationSerial = 0;
  let toastTimer = null;
  let speechTimer = null;
  let confettiRaf = null;
  let modalReturnFocus = null;
  let lastRenderedScreen = null;
  let lastRenderedKey = null;

  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getChapter(id = session.chapterId) {
    return chapterById[id] || chapters[0];
  }

  function getLevel(id) {
    return state.levels[id];
  }

  function getNextChapter() {
    return chapters.find((chapter) => !getLevel(chapter.id).completed) || null;
  }

  function getChapterIndex(id) {
    return chapters.findIndex((chapter) => chapter.id === id);
  }

  function isUnlocked(index) {
    return index === 0 || getLevel(chapters[index - 1].id).completed;
  }

  function firstIncompleteStep(level) {
    const index = level.completedSteps.findIndex((done) => !done);
    return index === -1 ? 0 : index;
  }

  function getStats() {
    let tasks = 0;
    let hints = 0;
    let chaptersDone = 0;
    let parentTasks = 0;
    let talks = 0;
    chapters.forEach((chapter) => {
      const level = getLevel(chapter.id);
      tasks += level.completedSteps.filter(Boolean).length;
      hints += level.hintsUsed.reduce((sum, value) => sum + value, 0);
      parentTasks += level.parentTaskDone ? 1 : 0;
      talks += level.talkDone ? 1 : 0;
      chaptersDone += level.completed ? 1 : 0;
    });
    return { tasks, hints, chaptersDone, parentTasks, talks };
  }

  function allDone() {
    return chapters.every((chapter) => getLevel(chapter.id).completed);
  }

  function displayName() {
    return state.nickname.trim() || "小小寻宝员";
  }

  function modeLabel(mode = state.mode) {
    return mode === "parent" ? "亲子同行" : "自己闯";
  }

  function applyBodySettings() {
    document.body.classList.toggle("reduce-motion", state.reduceMotion);
    document.body.dataset.mode = state.mode;
    document.body.dataset.screen = session.screen;
  }

  function announce(text) {
    liveEl.textContent = "";
    window.setTimeout(() => {
      liveEl.textContent = text;
    }, 30);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toastEl.classList.remove("is-visible"), 2800);
  }

  function iconButton(iconName, label, action, extra = "") {
    return `<button class="icon-button" type="button" data-action="${action}" aria-label="${label}" ${extra}>${window.Art.icon(iconName)}<span>${label}</span></button>`;
  }

  function topbar() {
    return `
      <header class="topbar">
        <button class="brand" type="button" data-action="go-map" aria-label="回到寻宝图">
          <span class="brand-mark">${window.Art.icon("compass")}</span>
          <span class="brand-text"><strong>京彩奇遇</strong><small>北京六站寻宝</small></span>
        </button>
        <div class="topbar-actions">
          <button class="mode-pill" type="button" data-action="toggle-mode" aria-label="当前模式：${modeLabel()}，点击切换">
            <span class="mode-dot"></span>
            <span>${modeLabel()}</span>
            <small>切换</small>
          </button>
          ${iconButton("handbook", "手账", "open-handbook")}
          ${iconButton("parent", "家长", "open-parent")}
          ${iconButton("settings", "设置", "open-settings")}
        </div>
      </header>`;
  }

  function mascotBubble(text, extraClass = "") {
    return `<div class="mascot-bubble ${extraClass}">
      <span class="mascot-name">${MASCOT}</span>
      <p>${text}</p>
    </div>`;
  }

  function renderWelcome() {
    const soloActive = state.mode === "solo";
    const parentActive = state.mode === "parent";
    return `
      <section class="welcome">
        <div class="welcome-backdrop">${window.Art.hero()}</div>
        <div class="welcome-wash"></div>
        <header class="welcome-nav">
          <div class="welcome-logo">
            <span class="welcome-logo-mark">${window.Art.icon("compass")}</span>
            <span><strong>大中华寻宝记</strong><small>城市奇遇 · 北京篇</small></span>
          </div>
          <div class="welcome-nav-actions">
            <button class="ghost-light-button" type="button" data-action="open-guide">${window.Art.icon("parent")}家长先看看</button>
          </div>
        </header>
        <div class="welcome-grid">
          <div class="welcome-copy">
            <p class="eyebrow eyebrow--light"><span></span>给北京二年级小朋友的城市冒险</p>
            <h1><span>京彩</span>奇遇</h1>
            <p class="welcome-subtitle">和${MASCOT}一起，先读懂北京，再动手验证，把六枚“京彩印记”装进手账。</p>
            <div class="welcome-tags" aria-label="游戏特点">
              <span>六站知识探秘</span><span>12 个互动学习</span><span>6 道进阶挑战</span><span>约 25 分钟</span>
            </div>
            <div class="start-panel">
              <div class="mode-picker" role="group" aria-label="选择游玩模式">
                <button class="mode-card ${soloActive ? "is-active" : ""}" type="button" data-action="set-mode" data-mode="solo" aria-pressed="${soloActive}">
                  <span class="mode-card-icon">${window.Art.icon("swift")}</span>
                  <span><strong>我自己来</strong><small>会读知识、带你动手，一个人也能探秘</small></span>
                  <i class="radio-mark"></i>
                </button>
                <button class="mode-card ${parentActive ? "is-active" : ""}" type="button" data-action="set-mode" data-mode="parent" aria-pressed="${parentActive}">
                  <span class="mode-card-icon">${window.Art.icon("parent")}</span>
                  <span><strong>一起探秘</strong><small>有家长引导卡，边读边问，不抢答</small></span>
                  <i class="radio-mark"></i>
                </button>
              </div>
              <div class="start-row">
                <label class="name-field">
                  <span>怎么称呼你？<small>选填</small></span>
                  <input id="nickname-input" type="text" maxlength="10" value="${escapeHTML(state.nickname)}" placeholder="小小寻宝员" autocomplete="off" aria-label="你的称呼，选填">
                </label>
                <button class="primary-button primary-button--hero" type="button" data-action="start-game">
                  <span>出发，开始探秘</span>
                  <b aria-hidden="true">→</b>
                </button>
              </div>
              <p class="privacy-note">不用登录，不收集个人信息 · 进度只保存在这台设备</p>
            </div>
          </div>
          <div class="welcome-visual" aria-hidden="true">
            <div class="hero-sun-ring"></div>
            <div class="welcome-mascot">${window.Art.mascot("hero")}</div>
            ${mascotBubble("先读懂故宫为什么这样建，再亲手排一条导览路线。准备好了吗？", "mascot-bubble--hero")}
            <div class="floating-ticket ticket-one"><b>1</b><span>故宫</span><i>红墙黄瓦</i></div>
            <div class="floating-ticket ticket-two"><b>6</b><span>北京雨燕</span><i>追着风去旅行</i></div>
          </div>
        </div>
        <div class="welcome-strip">
          <div><strong>读</strong><span>三条发现，读懂背后的道理</span></div>
          <div><strong>探</strong><span>亲手排序、配对和规划</span></div>
          <div><strong>想</strong><span>两步推理，把知识用起来</span></div>
          <div><strong>护</strong><span>文明参观，爱护家乡</span></div>
        </div>
      </section>`;
  }

  function mapNode(chapter, index) {
    const level = getLevel(chapter.id);
    const unlocked = isUnlocked(index);
    const done = level.completed;
    const started = level.completedSteps.some(Boolean);
    const stateClass = done ? "is-done" : unlocked ? (started ? "is-progress" : "is-open") : "is-locked";
    const status = done ? "已集印" : unlocked ? (started ? "继续" : "可出发") : "未解锁";
    return `
      <button class="map-node node-${chapter.id} ${stateClass}" type="button" data-action="select-chapter" data-chapter="${chapter.id}" aria-label="第${chapter.order}站 ${chapter.name}，${status}">
        <span class="map-node-pin">
          <span class="map-node-number">${done ? window.Art.icon("check") : chapter.order}</span>
          <span class="map-node-icon">${window.Art.icon(chapter.id)}</span>
        </span>
        <span class="map-node-label"><strong>${chapter.shortName}</strong><small>${status}</small></span>
      </button>`;
  }

  function renderMap() {
    const next = getNextChapter();
    const stats = getStats();
    const nextIndex = next ? getChapterIndex(next.id) : -1;
    const nextLevel = next ? getLevel(next.id) : null;
    const nextStarted = nextLevel && nextLevel.completedSteps.some(Boolean);
    const nextActionLabel = next
      ? (nextStarted ? `继续 ${next.name}` : `出发去${next.name}`)
      : "查看我的成长证书";
    const completed = allDone();
    return `
      <div class="page page--map">
        ${topbar()}
        <main class="map-layout">
          <section class="map-stage" aria-labelledby="map-title">
            <div class="section-heading">
              <div>
                <p class="eyebrow"><span></span>今日寻宝图</p>
                <h1 id="map-title">六站北京，等你点亮</h1>
              </div>
              <div class="progress-chip" aria-label="已收集 ${stats.chaptersDone} 枚，共 6 枚宝印">
                <span class="progress-chip-ring" style="--p:${Math.round(stats.chaptersDone / 6 * 360)}deg"><b>${stats.chaptersDone}/6</b></span>
                <span><strong>京彩印记</strong><small>${completed ? "全部集齐" : "一路点亮"}</small></span>
              </div>
            </div>
            <div class="map-board">
              ${window.Art.mapBase()}
              ${chapters.map(mapNode).join("")}
              <div class="map-tip"><span>新玩法</span>每站先读知识、动手实验，再做一道进阶挑战。</div>
            </div>
            <div class="mobile-stop-list" aria-label="六站列表">
              ${chapters.map((chapter, index) => {
                const level = getLevel(chapter.id);
                const unlocked = isUnlocked(index);
                return `<button class="mobile-stop ${level.completed ? "is-done" : ""} ${!unlocked ? "is-locked" : ""}" type="button" data-action="select-chapter" data-chapter="${chapter.id}">
                  <span class="mobile-stop-num">${level.completed ? "✓" : chapter.order}</span>
                  <span><strong>${chapter.name}</strong><small>${chapter.title}</small></span>
                  <em>${level.completed ? "已集印" : unlocked ? "出发" : "未解锁"}</em>
                </button>`;
              }).join("")}
            </div>
          </section>
          <aside class="quest-rail">
            <div class="quest-card quest-card--next">
              <div class="quest-card-mascot">${window.Art.mascot("map")}</div>
              ${mascotBubble(completed ? "六枚印记都亮了！你不仅知道答案，还能讲清为什么。" : (nextStarted ? "上次的发现还在手账里，我们从停下的地方接着探秘。" : "今天的探秘令到啦：先去故宫，读懂红墙黄瓦里的道理！"), "mascot-bubble--map")}
              <div class="quest-next-info">
                <p class="eyebrow"><span></span>${completed ? "寻宝完成" : nextStarted ? "继续上一站" : "下一站"}</p>
                <h2>${completed ? "北京宝藏册" : `${next.name} · ${next.title}`}</h2>
                <p>${completed ? "回看六张知识卡，做彩蛋问答，或者领取成长证书。" : next.knowledge}</p>
              </div>
              <button class="primary-button primary-button--full" type="button" data-action="${completed ? "open-certificate" : "select-chapter"}" ${completed ? "" : `data-chapter="${next.id}"`}>
                <span>${nextActionLabel}</span><b aria-hidden="true">→</b>
              </button>
              <button class="text-button text-button--light" type="button" data-action="open-handbook">翻开我的京彩手账</button>
            </div>
            <div class="stamp-shelf">
              <div class="stamp-shelf-head">
                <span>我的宝印</span>
                <button type="button" class="mini-link" data-action="open-handbook">全部</button>
              </div>
              <div class="stamp-shelf-row">
                ${chapters.map((chapter) => {
                  const done = getLevel(chapter.id).completed;
                  return `<button class="mini-stamp ${done ? "is-collected" : ""}" type="button" data-action="select-chapter" data-chapter="${chapter.id}" aria-label="${chapter.name}${done ? "宝印已收集" : "宝印未收集"}">
                    ${window.Art.icon(done ? chapter.id : "lock")}
                    <span>${done ? chapter.treasure.stampText : chapter.order}</span>
                  </button>`;
                }).join("")}
              </div>
            </div>
            <div class="map-footnote">
              <strong>${state.mode === "solo" ? "你正在自己闯关" : "你正在亲子共学"}</strong>
              <span>${state.mode === "solo" ? "知识可以朗读，遇到难题随时请小京燕帮忙。" : "家长引导卡已准备好，先读再问，一起动手验证。"}</span>
            </div>
          </aside>
        </main>
      </div>`;
  }

  function renderChapterIntro() {
    const chapter = getChapter();
    const level = getLevel(chapter.id);
    const hasProgress = level.completedSteps.some(Boolean) && !level.completed;
    const replay = level.completed;
    return `
      <div class="page page--intro" style="--chapter:${chapter.color};--chapter-accent:${chapter.accent}">
        ${topbar()}
        <main class="intro-layout">
          <section class="intro-visual">
            <div class="intro-scene">${window.Art.scene(chapter.id)}</div>
            <div class="intro-scene-badge">${window.Art.icon(chapter.id)}<span>第 ${chapter.order} 站</span></div>
            <div class="intro-scene-note">绘本场景 · 题目中的数量为游戏设定</div>
            <div class="intro-mini-mascot">${window.Art.mascot("intro")}</div>
            ${mascotBubble(chapter.mascotLine, "mascot-bubble--intro")}
          </section>
          <section class="intro-copy">
            <p class="eyebrow"><span></span>${chapter.kicker}</p>
            <h1><span>${chapter.name}</span>${chapter.title}</h1>
            <p class="intro-story">${chapter.intro}</p>
            <div class="task-preview" aria-label="本关三个探索环节">
              ${chapter.tasks.map((task, index) => `<div><span>${index + 1}</span><strong>${task.label}</strong><small>${task.skill}</small></div>`).join("")}
            </div>
            <div class="intro-actions">
              <button class="primary-button primary-button--chapter" type="button" data-action="begin-chapter">
                <span>${hasProgress ? "接着上次继续" : replay ? "再走一遍这一站" : "开始知识探秘"}</span><b aria-hidden="true">→</b>
              </button>
              <button class="secondary-button" type="button" data-action="go-map">${window.Art.icon("back")}先回寻宝图</button>
            </div>
            ${state.mode === "parent" ? `
              <div class="parent-intro-card">
                <div class="parent-card-title"><span>${window.Art.icon("parent")}</span><strong>给家长的一句话</strong></div>
                <p>${chapter.parentIntro}</p>
                <small>每个环节右侧还有“家长引导卡”，默认折叠，不直接露出答案。</small>
              </div>` : `
              <div class="solo-intro-note">
                <span>${window.Art.icon("sound")}</span>
                <p>知识讲解和进阶挑战会自动读给你听；实验里的每张卡，也可以慢慢点开看。</p>
              </div>`}
            ${replay ? `<p class="replay-note">这一站的宝印已经收进手账，再走一遍会重新体验三个环节，不会丢掉已有印记。</p>` : ""}
          </section>
        </main>
      </div>`;
  }

  function optionArtHTML(option) {
    if (option.art === "palette") return window.Art.palette(option.colors || [chapterById.palace.accent, chapterById.palace.color], option.label);
    if (option.art === "character") return window.Art.characterTile(option.char, option.radical, option.pinyin);
    if (option.art === "route") return window.Art.routeArt(option.route);
    if (option.art === "temple") return window.Art.templeShape(option.shape);
    if (option.art === "bird") return window.Art.birdShape(option.bird);
    if (option.art === "scenario") return window.Art.scenarioArt(option.scenario);
    if (option.art === "word") {
      return `<div class="word-art"><strong>${option.word}</strong><span>${option.pinyin}</span><i>${window.Art.icon("sound")} 点我听</i></div>`;
    }
    if (option.art === "purpose" || option.art === "reason") {
      return `<div class="symbol-art"><span>${option.symbol}</span></div>`;
    }
    if (option.art === "pair") {
      return `<div class="pair-art"><span><small>第一步</small><b>${option.first}</b></span><i>→</i><span><small>第二步</small><b>${option.second}</b></span></div>`;
    }
    if (option.number) return `<div class="number-art"><span>${option.number}</span></div>`;
    return `<div class="symbol-art"><span>${option.symbol || "?"}</span></div>`;
  }

  function renderOptionButton(option, index, task, isFollowup = false) {
    const level = getLevel(session.chapterId);
    const answered = level.completedSteps[session.step];
    const feedback = session.feedback;
    const isSelected = session.selectedOptionId === option.id;
    const isWrong = feedback && feedback.type === "retry" && feedback.optionId === option.id;
    const isCorrect = answered && option.correct;
    const isGuided = !answered && session.guided && option.correct;
    const classes = [
      "option-card",
      isSelected ? "is-selected" : "",
      isWrong ? "is-retry" : "",
      isCorrect ? "is-correct" : "",
      answered && !option.correct ? "is-dimmed" : "",
      isGuided ? "is-guided" : ""
    ].filter(Boolean).join(" ");
    const letter = String.fromCharCode(65 + index);
    return `
      <button class="${classes}" type="button" data-action="choose-option" data-option="${option.id}" ${answered ? "disabled" : ""}>
        <span class="option-letter">${isCorrect ? window.Art.icon("check") : letter}</span>
        <span class="option-art">${optionArtHTML(option)}</span>
        <span class="option-copy">
          <strong>${option.label}</strong>
          ${option.sub ? `<small>${option.sub}</small>` : ""}
        </span>
        <span class="option-status" aria-hidden="true">${isCorrect ? "答对啦" : isWrong ? "再看看" : isGuided ? "点这里" : "选择"}</span>
      </button>`;
  }

  function renderGroups(task, answered) {
    const revealed = answered ? task.groups.map((_, index) => index) : session.revealedGroups;
    const allRevealed = revealed.length === task.groups.length;
    return `
      <div class="groups-area">
        <div class="groups-toolbar">
          <span><b>${revealed.length}</b> / ${task.groups.length} 组线索已点亮</span>
          <button class="mini-link mini-link--dark" type="button" data-action="reveal-all-groups" ${allRevealed || answered ? "disabled" : ""}>${allRevealed ? "线索都亮了" : "展开全部线索"}</button>
        </div>
        <div class="groups-grid groups-grid--${task.groups.length}">
          ${task.groups.map((group, index) => {
            const isRevealed = revealed.includes(index);
            return `<button class="group-card ${isRevealed ? "is-revealed" : ""}" type="button" data-action="reveal-group" data-index="${index}" aria-pressed="${isRevealed}" ${answered ? "disabled" : ""}>
              <span class="group-index">${index + 1}</span>
              ${window.Art.groupVisual(task.groupKind, index, isRevealed)}
              <span class="group-name">${group.label}</span>
            </button>`;
          }).join("")}
        </div>
        ${!allRevealed && !answered ? `<p class="groups-reminder">${window.Art.icon("compass")} 先点亮每一组，再选答案；也可以点“展开全部线索”。</p>` : ""}
      </div>`;
  }

  function renderSequence(task, answered) {
    const stage = session.seqStage;
    const sequence = session.sequence;
    const slots = task.answer.map((_, index) => {
      const token = sequence[index];
      if (!token) return `<span class="word-slot is-empty" data-slot-index="${index}" aria-label="第${index + 1}个空位">${index + 1}</span>`;
      return `<button class="word-slot is-filled" type="button" data-action="remove-token" data-slot-index="${index}" ${answered || stage === "followup" ? "disabled" : ""} aria-label="取回词语：${token}">${token}<i>×</i></button>`;
    }).join("");
    const guidedToken = session.guided && stage === "sentence" ? task.answer[sequence.length] : null;
    const pool = task.shuffledTokens.map((token) => {
      const used = sequence.includes(token);
      return `<button class="word-token ${used ? "is-used" : ""} ${token === guidedToken ? "is-guided" : ""}" type="button" data-action="pick-token" data-token="${token}" ${used || stage === "followup" || answered ? "disabled" : ""}>${token}</button>`;
    }).join("");
    const sentenceCorrect = stage === "followup" || answered;
    return `
      <div class="sequence-area">
        <div class="sequence-label"><span>1</span>点词语，把它们放进句子格</div>
        <div class="word-slots" aria-label="句子排列区">${slots}</div>
        <div class="word-pool" aria-label="可选择的词语">${pool}</div>
        ${stage === "followup" || answered ? `
          <div class="followup-block">
            <div class="followup-done">${window.Art.icon("check")} 句子排好啦：${task.answer.join("")}</div>
            <div class="followup-label"><span>2</span>${task.followup.prompt}</div>
            <div class="options-grid options-grid--3">
              ${task.followup.options.map((option, index) => renderOptionButton(option, index, task, true)).join("")}
            </div>
          </div>` : ""}
      </div>`;
  }

  function renderFeedback(task, answered) {
    if (answered) {
      return `<div class="feedback-card feedback-card--success" role="status" tabindex="-1">
        <span class="feedback-icon">${window.Art.icon("check")}</span>
        <div>
          <strong>${task.success}</strong>
          <p>${task.explanation}</p>
        </div>
      </div>`;
    }
    if (session.guided) {
      const sequenceGuided = task.type === "sequence" && session.seqStage === "sentence";
      return `<div class="feedback-card feedback-card--guided" role="status" tabindex="-1">
        <span class="feedback-icon">${window.Art.icon("compass")}</span>
        <div><strong>${sequenceGuided ? `${MASCOT}帮你把句子清空，点亮下一个词` : `${MASCOT}帮你圈出最关键的线索`}</strong><p>${sequenceGuided ? "按发光的词语一个一个点，把“谁—在哪里—做什么”排成通顺的句子。" : "看一看轻轻发光的选项，亲手点一下它，这一步就由你完成。"}</p></div>
      </div>`;
    }
    if (session.feedback && session.feedback.type === "retry") {
      return `<div class="feedback-card feedback-card--retry" role="status" tabindex="-1">
        <span class="feedback-icon">?</span>
        <div><strong>${session.feedback.title || "这个想法可以再验证一下"}</strong><p>${session.feedback.message || "回到图和提示里再找一个线索，没关系，重新选就好。"}</p></div>
      </div>`;
    }
    return "";
  }

  function renderHintStack(task) {
    const labels = ["线索", "方法", "示范"];
    const visible = (task.hints || []).slice(0, session.hintLevel);
    if (!visible.length) return "";
    return `<div class="hint-stack" aria-label="已显示的提示" tabindex="-1">
      ${visible.map((hint, index) => `<div class="hint-item"><span>${labels[index] || "提示"}</span><p>${hint}</p></div>`).join("")}
    </div>`;
  }

  function renderParentTip(task, chapter) {
    if (state.mode !== "parent") return "";
    return `<details class="parent-tip">
      <summary><span class="parent-tip-icon">${window.Art.icon("parent")}</span><span><strong>家长引导卡</strong><small>先问 · 再等 · 后提示</small></span><i>展开</i></summary>
      <div class="parent-tip-body">
        <div><span>先问</span><p>${task.parent.ask}</p></div>
        <div><span>再等</span><p>${task.parent.wait}</p></div>
        <div><span>卡住时</span><p>${task.parent.ifStuck}</p></div>
        <div class="parent-note"><b>事实小提醒</b><p>${task.parent.note}</p></div>
      </div>
    </details>`;
  }

  function labState() {
    if (!session.lab || typeof session.lab !== "object") session.lab = {};
    return session.lab;
  }

  function renderLesson(task, answered) {
    const lab = labState();
    const selectedIndex = Number.isInteger(lab.lessonTerm) ? lab.lessonTerm : null;
    const selectedTerm = selectedIndex !== null ? task.terms[selectedIndex] : null;
    return `
      <div class="lesson-area">
        <div class="lesson-lead"><span>${window.Art.icon("handbook")}</span><p>${task.lead}</p></div>
        <div class="lesson-facts">
          ${task.facts.map((fact, index) => `
            <article class="lesson-fact-card">
              <span class="lesson-fact-no">${index + 1}</span>
              <div class="lesson-fact-copy">
                <small>${fact.tag}</small>
                <h2>${fact.title}</h2>
                <p>${fact.body}</p>
              </div>
            </article>`).join("")}
        </div>
        <div class="lesson-glossary">
          <div class="lesson-glossary-head">
            <span>知识放大镜</span>
            <small>点一点词语，看更明白的解释</small>
          </div>
          <div class="lesson-term-row">
            ${task.terms.map((term, index) => `<button class="lesson-term ${selectedIndex === index ? "is-active" : ""}" type="button" data-action="lesson-term" data-index="${index}" aria-pressed="${selectedIndex === index}">${term.label}<i>＋</i></button>`).join("")}
          </div>
          ${selectedTerm ? `<div class="lesson-term-note"><strong>${selectedTerm.label}</strong><p>${selectedTerm.note}</p></div>` : `<p class="lesson-term-placeholder">选择一个词语，左边的图解旁会出现解释。</p>`}
        </div>
      </div>`;
  }

  function renderRouteLab(task, answered) {
    const lab = labState();
    const placed = answered ? task.order.slice() : (Array.isArray(lab.routePlaced) ? lab.routePlaced : []);
    const feedback = answered ? null : lab.routeFeedback;
    const expected = task.order[placed.length];
    return `
      <div class="lab-route">
        ${task.map === "migration" ? `<div class="migration-map">${window.Art.migrationMap()}</div>` : ""}
        <div class="lab-route-track" role="list" aria-label="探索路线进度">
          ${task.order.map((_, index) => `
            <div class="lab-route-step ${placed[index] ? "is-filled" : ""}" role="listitem">
              <b>${placed[index] ? window.Art.routeStopIcon(placed[index]) : index + 1}</b>
              <span>${placed[index] || (index === placed.length ? "下一站" : "待点亮")}</span>
            </div>`).join('<i class="lab-route-link" aria-hidden="true"></i>')}
        </div>
        <div class="lab-token-pool" role="group" aria-label="选择下一站">
          ${task.shuffled.map((token) => {
            const used = placed.includes(token);
            const guided = !answered && feedback && token === expected;
            return `<button class="lab-token ${used ? "is-used" : ""} ${guided ? "is-guided" : ""}" type="button" data-action="lab-route-token" data-token="${token}" ${used || answered ? "disabled" : ""}>${token}</button>`;
          }).join("")}
        </div>
        ${feedback ? `<div class="lab-feedback lab-feedback--retry" role="status"><span>?</span><p>${feedback.message}</p></div>` : (!answered ? `<p class="lab-tip">${window.Art.icon("compass")}${task.startClue}</p>` : "")}
        ${placed.length ? `<div class="lab-fact-log">
          ${placed.map((token, index) => `<div class="lab-fact-item"><span>${index + 1}</span><div><strong>${token}</strong><p>${task.stepFacts[token]}</p></div></div>`).join("")}
        </div>` : ""}
      </div>`;
  }

  function renderMatchLab(task, answered) {
    const lab = labState();
    const solved = answered ? task.scenarios.map((scenario) => scenario.id) : (Array.isArray(lab.matchSolved) ? lab.matchSolved : []);
    const selected = answered ? null : lab.matchSelected;
    const feedback = answered ? null : lab.matchFeedback;
    const solvedFacilityFor = (scenarioId) => task.facilities.find((facility) => facility.id === task.pairs[scenarioId]);
    return `
      <div class="lab-match">
        <div class="lab-match-board">
          <div class="lab-match-column">
            <div class="lab-column-title"><span>1</span>要完成的任务</div>
            ${task.scenarios.map((scenario) => {
              const isSolved = solved.includes(scenario.id);
              const isSelected = selected && selected.kind === "scenario" && selected.id === scenario.id;
              return `<button class="match-card match-card--scenario ${isSolved ? "is-solved" : ""} ${isSelected ? "is-selected" : ""}" type="button" data-action="lab-match-pick" data-kind="scenario" data-id="${scenario.id}" ${isSolved || answered ? "disabled" : ""}>
                <span class="match-card-status">${isSolved ? "✓ 已配对" : isSelected ? "已选中" : "点我"}</span>
                <strong>${scenario.text}</strong>
              </button>`;
            }).join("")}
          </div>
          <div class="lab-match-column">
            <div class="lab-column-title"><span>2</span>适合的设施</div>
            ${task.facilities.map((facility) => {
              const solvedScenario = solved.find((scenarioId) => task.pairs[scenarioId] === facility.id);
              const isSolved = Boolean(solvedScenario);
              const isSelected = selected && selected.kind === "facility" && selected.id === facility.id;
              return `<button class="match-card match-card--facility ${isSolved ? "is-solved" : ""} ${isSelected ? "is-selected" : ""}" type="button" data-action="lab-match-pick" data-kind="facility" data-id="${facility.id}" ${isSolved || answered ? "disabled" : ""}>
                <span class="match-symbol">${window.Art.facilityIcon(facility.id)}</span>
                <span><strong>${facility.name}</strong><small>${facility.desc}</small></span>
                <em>${isSolved ? "已配对" : isSelected ? "已选中" : "点我"}</em>
              </button>`;
            }).join("")}
          </div>
        </div>
        ${feedback ? `<div class="lab-feedback lab-feedback--retry" role="status"><span>?</span><p>${feedback.message}</p></div>` : (!answered ? `<p class="lab-tip">${window.Art.icon("compass")} 任务卡和设施卡，哪两张说的是同一件事？</p>` : "")}
        ${solved.length ? `<div class="lab-solved-list">
          ${solved.map((scenarioId) => {
            const scenario = task.scenarios.find((item) => item.id === scenarioId);
            const facility = solvedFacilityFor(scenarioId);
            return `<div class="lab-fact-item"><span>${window.Art.icon("check")}</span><div><strong>${facility.name}：${facility.desc}</strong><p>${scenario.fact}</p></div></div>`;
          }).join("")}
        </div>` : ""}
      </div>`;
  }

  function renderCounterLab(task, answered) {
    const lab = labState();
    const opened = answered ? task.rings.map((ring) => ring.id) : (Array.isArray(lab.counterOpened) ? lab.counterOpened : []);
    const total = task.rings.filter((ring) => opened.includes(ring.id)).reduce((sum, ring) => sum + ring.count, 0);
    const allOpen = opened.length === task.rings.length;
    const equation = task.rings.filter((ring) => opened.includes(ring.id)).map((ring) => ring.count).join(" ＋ ");
    return `
      <div class="lab-counter">
        <div class="counter-equation" aria-live="polite">
          <span>已点亮</span>
          <strong>${equation ? `${equation}${allOpen ? " ＝ " + total : " ＝ " + total}` : "0"}</strong>
          <small>${allOpen ? "三组大柱全部点亮" : `共 ${opened.length} / ${task.rings.length} 组`}</small>
        </div>
        <div class="counter-main">
          <div class="counter-plan">${window.Art.columnPlan(opened)}</div>
          <div class="counter-rings">
            ${task.rings.map((ring) => {
              const isOpen = opened.includes(ring.id);
              return `<button class="counter-ring ${isOpen ? "is-open" : ""}" style="--ring:${ring.color}" type="button" data-action="lab-counter-open" data-id="${ring.id}" aria-pressed="${isOpen}" ${isOpen || answered ? "disabled" : ""}>
                <span class="counter-ring-visual"><i></i><b>${isOpen ? ring.count : "?"}</b></span>
                <strong>${ring.name}</strong>
                <small>${isOpen ? ring.meaning : "点一点，点亮这一组"}</small>
              </button>`;
            }).join("")}
          </div>
        </div>
        <div class="counter-note">
          <span>数字密码</span>
          <p>中央 4 根代表四季，内圈 12 根代表十二个月，外圈 12 根代表十二个时辰。把三组加起来，就是祈年殿的 28 根主要大柱。</p>
        </div>
      </div>`;
  }

  function renderCourtyardLab(task, answered) {
    const lab = labState();
    const placed = answered
      ? Object.fromEntries(task.rooms.map((room) => [room.zone, room.id]))
      : (lab.courtyardPlaced && typeof lab.courtyardPlaced === "object" ? lab.courtyardPlaced : {});
    const selected = answered ? null : lab.courtyardSelected;
    const feedback = answered ? null : lab.courtyardFeedback;
    const placedRooms = task.rooms.filter((room) => Object.values(placed).includes(room.id));
    return `
      <div class="lab-courtyard">
        <div class="courtyard-room-pool" role="group" aria-label="选择房屋">
          ${task.rooms.map((room) => {
            const isPlaced = placedRooms.some((item) => item.id === room.id);
            const isSelected = selected && selected.kind === "room" && selected.id === room.id;
            return `<button class="room-card ${isPlaced ? "is-placed" : ""} ${isSelected ? "is-selected" : ""}" type="button" data-action="lab-courtyard-pick" data-kind="room" data-id="${room.id}" ${isPlaced || answered ? "disabled" : ""}>
              <span>${room.symbol}</span><strong>${room.name}</strong><small>${isPlaced ? "已安放" : isSelected ? "再点院子里的位置" : "点我选房屋"}</small>
            </button>`;
          }).join("")}
        </div>
        <div class="courtyard-builder" role="group" aria-label="四合院方位图">
          ${window.Art.courtyardBase()}
          <div class="courtyard-compass"><span>北</span><i>↑</i></div>
          <div class="courtyard-center"><span>🌳</span><strong>庭院</strong><small>中间留空，采光通风</small></div>
          ${task.zones.map((zone) => {
            const roomId = placed[zone.id];
            const room = task.rooms.find((item) => item.id === roomId);
            const isSelected = selected && selected.kind === "zone" && selected.id === zone.id;
            return `<button class="courtyard-zone zone-${zone.id} ${room ? "is-filled" : ""} ${isSelected ? "is-selected" : ""}" type="button" data-action="lab-courtyard-pick" data-kind="zone" data-id="${zone.id}" aria-label="${zone.label}${room ? "，已放置" + room.name : "，空位"}" ${answered ? "disabled" : ""}>
              ${room ? `<span class="placed-room"><i>${room.symbol}</i><strong>${room.name}</strong></span>` : `<span class="zone-label">${zone.label}</span><small>${isSelected ? "再点一张房屋卡" : "空位"}</small>`}
            </button>`;
          }).join("")}
        </div>
        ${feedback ? `<div class="lab-feedback lab-feedback--retry" role="status"><span>?</span><p>${feedback.message}</p></div>` : (!answered ? `<p class="lab-tip">${window.Art.icon("compass")} 先选房屋，再选方位；也可以先点方位，再选房屋。</p>` : "")}
        ${placedRooms.length ? `<div class="lab-fact-log">
          ${placedRooms.map((room) => `<div class="lab-fact-item"><span>${room.symbol}</span><div><strong>${room.name}</strong><p>${room.fact}</p></div></div>`).join("")}
        </div>` : ""}
      </div>`;
  }

  function renderChallengeVisual(task) {
    if (task.visual === "palaceSymmetry") {
      return `<div class="challenge-visual visual-symmetry">${window.Art.symmetryDiagram()}</div>`;
    }
    if (task.visual === "heritage15") {
      return `<div class="challenge-visual visual-heritage">
        <div class="heritage-dot-grid">${Array.from({ length: 15 }, (_, index) => `<span class="heritage-dot ${index < 5 ? "is-morning" : index < 9 ? "is-afternoon" : "is-unknown"}">${index < 9 ? "✓" : "?"}</span>`).join("")}</div>
        <div class="heritage-legend"><span><i class="legend-morning"></i>上午 5 处</span><span><i class="legend-afternoon"></i>下午 4 处</span><span><i class="legend-unknown"></i>还剩 ? 处</span></div>
      </div>`;
    }
    if (task.visual === "beacons5") {
      return `<div class="challenge-visual visual-beacons">${window.Art.beaconLine()}</div>`;
    }
    if (task.visual === "columns28") {
      return `<div class="challenge-visual visual-columns">${window.Art.columnPlan(["center", "inner"], true)}<div class="column-total">主要大柱共 28 根 · 已数中央4根和内圈12根</div></div>`;
    }
    if (task.visual === "lanterns4sides") {
      return `<div class="challenge-visual visual-lanterns">
        <div class="lantern-side"><small>北面</small><span>🏮🏮</span><b>2 盏</b></div>
        <div class="lantern-side"><small>西面</small><span>🏮🏮</span><b>2 盏</b></div>
        <div class="lantern-center"><span>🌳</span><strong>庭院</strong></div>
        <div class="lantern-side"><small>东面</small><span>🏮🏮</span><b>2 盏</b></div>
        <div class="lantern-side lantern-side--south"><small>南面 · 倒座房</small><span>🏮🏮🏮🏮</span><b>4 盏</b></div>
      </div>`;
    }
    if (task.visual === "swiftRecords") {
      return `<div class="challenge-visual visual-swifts">
        ${Array.from({ length: 3 }, (_, row) => `<div class="swift-record-row"><small>第 ${row + 1} 个时段</small><span>${Array.from({ length: 4 }, (_, col) => `<i class="swift-mark ${row === 2 && col === 3 ? "is-duplicate" : ""}">${window.Art.swiftGlyph(row === 2 && col === 3 ? "is-duplicate" : "")}</i>`).join("")}</span><b>${row === 2 ? "1 次重复" : "4 次记录"}</b></div>`).join("")}
        <p>3 个时段共记录 12 次，其中 1 次是多记的重复记录</p>
      </div>`;
    }
    return "";
  }

  function renderTaskContent(task, answered) {
    if (task.type === "lesson") return renderLesson(task, answered);
    if (task.type === "lab") {
      if (task.labType === "route") return renderRouteLab(task, answered);
      if (task.labType === "match") return renderMatchLab(task, answered);
      if (task.labType === "counter") return renderCounterLab(task, answered);
      if (task.labType === "courtyard") return renderCourtyardLab(task, answered);
    }
    return `
      ${renderChallengeVisual(task)}
      <div class="options-grid options-grid--${task.options.length}" role="group" aria-label="选择答案">
        ${task.options.map((option, index) => renderOptionButton(option, index, task)).join("")}
      </div>`;
  }

  function renderTask() {
    const chapter = getChapter();
    const level = getLevel(chapter.id);
    const task = chapter.tasks[session.step];
    const answered = Boolean(level.completedSteps[session.step]);
    const nextLabel = session.step === 0 ? "进入动手实验" : session.step === 1 ? "带着发现去挑战" : "收下这枚宝印";
    const chapterScene = window.Art.scene(chapter.id);
    const lab = labState();
    const activeTerm = task.type === "lesson" && Number.isInteger(lab.lessonTerm) ? task.terms[lab.lessonTerm] : null;
    const isChallenge = task.type === "choice";
    const hintMax = isChallenge ? (task.hints || []).length : 0;
    const mascotLine = answered
      ? "这一环完成啦。读一读总结，再带着发现向前走。"
      : task.type === "lesson"
        ? "先慢慢读三条发现，再点“知识放大镜”，看看词语背后的意思。"
        : task.type === "lab"
          ? "亲手试一试。点错了也会有线索提醒，不会扣星。"
          : "先看图，再想两步。需要时点“帮帮我”，我会一层一层给线索。";
    return `
      <div class="page page--task" style="--chapter:${chapter.color};--chapter-accent:${chapter.accent}">
        ${topbar()}
        <main class="task-layout">
          <aside class="task-scene-panel">
            <div class="task-crumb">
              <button class="back-link" type="button" data-action="go-map">${window.Art.icon("back")}寻宝图</button>
              <span>第 ${chapter.order} 站 · ${chapter.name}</span>
            </div>
            <div class="task-scene ${activeTerm ? "has-callout" : ""}">
              ${chapterScene}
              ${activeTerm ? `<div class="scene-term-callout"><span>知识放大镜 · ${activeTerm.label}</span><p>${activeTerm.note}</p></div>` : ""}
            </div>
            <div class="scene-caption"><span>${chapter.kicker}</span><small>知识图解 · 非比例示意；题目数量为游戏设定</small></div>
            <div class="task-mascot-row">
              <div class="task-mascot">${window.Art.mascot("task")}</div>
              <div class="task-mascot-say">
                <strong>${MASCOT}</strong>
                <p>${mascotLine}</p>
              </div>
            </div>
          </aside>
          <section class="quest-panel" aria-labelledby="task-title">
            <div class="task-progress-row">
              <div class="step-pills" aria-label="本关探索进度">
                ${chapter.tasks.map((item, index) => {
                  const done = level.completedSteps[index];
                  return `<span class="step-pill ${index === session.step ? "is-current" : ""} ${done ? "is-done" : ""}">
                    <b>${done ? "✓" : index + 1}</b><em>${item.label}</em>
                  </span>${index < chapter.tasks.length - 1 ? '<i class="step-line"></i>' : ""}`;
                }).join("")}
              </div>
              <button class="read-button" type="button" data-action="read-current">${window.Art.icon("sound")}<span>朗读</span></button>
            </div>
            <div class="task-label-row">
              <span class="task-type-badge">${task.kicker}</span>
              <span class="task-count">环节 ${session.step + 1} / ${chapter.tasks.length} · ${task.label}</span>
            </div>
            <h1 id="task-title">${task.prompt}</h1>
            <p class="task-helper">${task.helper || (task.type === "lesson" ? "先读下面的三条发现，再点“知识放大镜”看清关键词。" : task.lead)}</p>
            ${renderParentTip(task, chapter)}
            <div class="task-interaction">
              ${renderTaskContent(task, answered)}
            </div>
            <div class="feedback-region" aria-live="polite">${renderFeedback(task, answered)}</div>
            ${renderHintStack(task)}
            <div class="task-actions">
              ${answered ? `
                <button class="primary-button primary-button--chapter" type="button" data-action="next-task">
                  <span>${nextLabel}</span><b aria-hidden="true">→</b>
                </button>` : task.type === "lesson" ? `
                <button class="primary-button primary-button--chapter" type="button" data-action="finish-learning">
                  <span>读完啦，去动手试一试</span><b aria-hidden="true">→</b>
                </button>` : task.type === "lab" ? `
                <p class="lab-action-note">${window.Art.icon("compass")}完成这个互动实验后，会自动点亮这一环。</p>` : `
                <button class="hint-button" type="button" data-action="use-hint" ${session.hintLevel >= hintMax ? "disabled" : ""}>
                  <span class="hint-button-icon">?</span>
                  <span><strong>${session.hintLevel >= hintMax ? "三层提示都用上啦" : session.hintLevel === 2 ? "看一个示范步骤" : session.hintLevel === 1 ? "再给我一点方法" : "帮帮我"}</strong><small>${session.hintLevel >= hintMax ? "回到图和题干里找一找" : "线索、方法、示范，一步一步来"}</small></span>
                </button>`}
            </div>
          </section>
        </main>
      </div>`;
  }

  function renderReward() {
    const chapter = getChapter();
    const level = getLevel(chapter.id);
    const index = getChapterIndex(chapter.id);
    const next = chapters[index + 1] || null;
    const finishedAll = allDone();
    const hintCount = level.hintsUsed.reduce((sum, value) => sum + value, 0);
    return `
      <div class="page page--reward" style="--chapter:${chapter.color};--chapter-accent:${chapter.accent}">
        ${topbar()}
        <main class="reward-layout">
          <section class="reward-art-panel">
            <div class="reward-rays" aria-hidden="true"></div>
            <div class="reward-kicker"><span>第 ${chapter.order} 站完成</span></div>
            <div class="reward-seal-wrap">
              <div class="reward-seal">
                <span class="seal-ring"></span>
                <span class="seal-icon">${window.Art.icon(chapter.id)}</span>
                <strong>${chapter.treasure.stampText}</strong>
                <small>京彩印记</small>
              </div>
              <span class="seal-spark spark-one">✦</span>
              <span class="seal-spark spark-two">✦</span>
              <span class="seal-spark spark-three">✦</span>
            </div>
            <div class="reward-mascot">${window.Art.mascot("reward")}</div>
            ${mascotBubble(finishedAll ? "六枚印记全亮啦！你不仅知道答案，还能讲清北京的“为什么”。" : `“${chapter.treasure.name}”已经收进手账。下一站先读知识，再动手验证！`, "mascot-bubble--reward")}
          </section>
          <section class="reward-copy">
            <p class="eyebrow"><span></span>宝印到手</p>
            <h1>${chapter.treasure.name}<span>${chapter.treasure.subtitle}</span></h1>
            <p class="reward-intro">${chapter.treasure.description}</p>
            <div class="knowledge-card">
              <div class="knowledge-card-head">
                <span class="knowledge-book">${window.Art.icon("handbook")}</span>
                <div><small>今天带走的知识卡</small><strong>${chapter.knowledgeTitle}</strong></div>
              </div>
              <p>${chapter.knowledge}</p>
              <div class="skill-chips">${chapter.skills.map((skill) => `<span>${skill}</span>`).join("")}</div>
            </div>
            <div class="say-card">
              <div class="say-card-head">
                <div><small>讲给家人听</small><strong>用一句话说出你的发现</strong></div>
                <button class="read-button" type="button" data-action="read-talk">${window.Art.icon("sound")}<span>听句式</span></button>
              </div>
              <p class="talk-frame">${chapter.talkFrame}</p>
              <button class="talk-done-button ${level.talkDone ? "is-done" : ""}" type="button" data-action="toggle-talk">
                ${window.Art.icon(level.talkDone ? "check" : "ear")}<span>${level.talkDone ? "已经讲给家人听啦" : "我讲给家人听了"}</span>
              </button>
            </div>
            <div class="extend-card">
              <div class="extend-head">
                <span class="extend-tag">${state.mode === "parent" ? "亲子小任务" : "带回家的小发现"}</span>
                <button class="extend-check ${level.parentTaskDone ? "is-done" : ""}" type="button" data-action="toggle-parent-task" aria-pressed="${level.parentTaskDone}">
                  ${level.parentTaskDone ? "✓ 已经聊过" : "聊过就打个勾"}
                </button>
              </div>
              <p>${chapter.parentTask}</p>
            </div>
            <div class="reward-growth">
              <span>你完成了 <b>3</b> 个探索环节</span>
              <span>${hintCount ? `请${MASCOT}帮了 <b>${hintCount}</b> 次忙，也很会求助` : "三个环节都靠自己读懂了、做出来了"}</span>
            </div>
            <div class="reward-actions">
              ${finishedAll ? `
                <button class="primary-button primary-button--chapter" type="button" data-action="open-certificate"><span>打开我的成长证书</span><b aria-hidden="true">→</b></button>
                <button class="secondary-button" type="button" data-action="go-map">回寻宝图看看</button>` : `
                <button class="primary-button primary-button--chapter" type="button" data-action="next-chapter"><span>下一站：${next.name}</span><b aria-hidden="true">→</b></button>
                <button class="secondary-button" type="button" data-action="go-map">先回寻宝图</button>`}
              <button class="text-button text-button--dark" type="button" data-action="replay-chapter">再走一遍这一站</button>
            </div>
          </section>
        </main>
      </div>`;
  }

  function certificateMarkup() {
    const stats = getStats();
    const dateText = new Date().toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" });
    return `
      <div class="certificate-card" id="certificate-card">
        <div class="certificate-border">
          <div class="certificate-top">
            <span class="certificate-emblem">${window.Art.icon("compass")}</span>
            <div><small>大中华寻宝记 · 京彩奇遇</small><strong>北京小小寻宝员成长证书</strong></div>
            <span class="certificate-emblem">${window.Art.icon("swift")}</span>
          </div>
          <p class="certificate-to">兹证明</p>
          <h3 class="certificate-name">${escapeHTML(displayName())}</h3>
          <p class="certificate-text">和${MASCOT}一起走过故宫、北京中轴线、长城、天坛、胡同与四合院，也读懂了北京雨燕的远行。你完成了 <b>${stats.tasks}</b> 个探索环节，收集了 <b>六枚京彩印记</b>，愿意先读知识、再动手验证，也能用两步推理讲清理由。</p>
          <div class="certificate-seals">
            ${chapters.map((chapter) => `<span><i>${window.Art.icon(chapter.id)}</i><b>${chapter.treasure.stampText}</b></span>`).join("")}
          </div>
          <div class="certificate-foot">
            <div><small>寻宝伙伴</small><strong>${MASCOT}</strong></div>
            <div><small>点亮全部宝印</small><strong>${dateText}</strong></div>
          </div>
        </div>
      </div>`;
  }

  function renderHandbook() {
    const stats = getStats();
    const completed = allDone();
    return `
      <div class="page page--handbook">
        ${topbar()}
        <main class="handbook-layout">
          <header class="handbook-hero">
            <div>
              <p class="eyebrow"><span></span>我的探索记录</p>
              <h1>京彩手账</h1>
              <p>这里不排名、不扣分，只装着你认真看、认真想、认真说出的每一个发现。</p>
            </div>
            <div class="handbook-progress">
              <div class="big-ring" style="--p:${Math.round(stats.chaptersDone / 6 * 360)}deg"><span><b>${stats.chaptersDone}</b>/6</span></div>
              <div><strong>${completed ? "六站全部点亮" : stats.chaptersDone === 0 ? "第一枚宝印在等你" : `已经点亮 ${stats.chaptersDone} 站`}</strong><small>探索环节 ${stats.tasks}/${TOTAL_TASKS}</small></div>
            </div>
          </header>

          <section class="handbook-section" aria-labelledby="stamp-wall-title">
            <div class="section-title-row">
              <div><span class="section-no">01</span><h2 id="stamp-wall-title">六枚京彩印记</h2></div>
              <p>完成一站，就会多一枚会讲故事的印记。</p>
            </div>
            <div class="handbook-grid">
              ${chapters.map((chapter) => {
                const level = getLevel(chapter.id);
                const done = level.completed;
                return `
                  <article class="handbook-card ${done ? "is-done" : "is-locked"}" style="--chapter:${chapter.color};--chapter-accent:${chapter.accent}">
                    <div class="handbook-card-top">
                      <span class="handbook-seal ${done ? "is-stamped" : ""}">${window.Art.icon(done ? chapter.id : "lock")}<b>${done ? chapter.treasure.stampText : chapter.order}</b></span>
                      <span class="handbook-status">${done ? "已集印" : level.completedSteps.some(Boolean) ? "探索中" : "待解锁"}</span>
                    </div>
                    <div class="handbook-card-body">
                      <small>第 ${chapter.order} 站 · ${chapter.name}</small>
                      <h3>${done ? chapter.knowledgeTitle : chapter.title}</h3>
                      ${done ? `<p>${chapter.knowledge}</p><div class="skill-chips">${chapter.skills.map((skill) => `<span>${skill}</span>`).join("")}</div>` : `<p>完成上一站后出发，把这里的知识卡收进手账。</p>`}
                    </div>
                    <button class="card-link" type="button" data-action="select-chapter" data-chapter="${chapter.id}" ${!isUnlocked(getChapterIndex(chapter.id)) ? "disabled" : ""}>${done ? "再走一遍" : isUnlocked(getChapterIndex(chapter.id)) ? "去这一站" : "尚未解锁"}<span>→</span></button>
                  </article>`;
              }).join("")}
            </div>
          </section>

          <section class="handbook-section growth-section" aria-labelledby="growth-title">
            <div class="section-title-row">
              <div><span class="section-no">02</span><h2 id="growth-title">成长足迹</h2></div>
              <p>看见努力的过程，比盯着一个分数更重要。</p>
            </div>
            <div class="growth-grid">
              <div class="growth-card"><span class="growth-icon">${window.Art.icon("compass")}</span><b>${stats.tasks}<small>/${TOTAL_TASKS}</small></b><strong>完成的探索环节</strong><p>读知识、做实验、闯挑战，一步一步来。</p></div>
              <div class="growth-card"><span class="growth-icon">${window.Art.icon("ear")}</span><b>${stats.talks}<small>/6</small></b><strong>讲给家人听的发现</strong><p>能把想法说出来，知识就真正长在心里。</p></div>
              <div class="growth-card"><span class="growth-icon">${window.Art.icon("handbook")}</span><b>${stats.parentTasks}<small>/6</small></b><strong>一起完成的小任务</strong><p>把屏幕里的发现带回生活里。</p></div>
              <div class="growth-card"><span class="growth-icon">${window.Art.icon("swift")}</span><b>${stats.hints}<small>次</small></b><strong>向${MASCOT}求助</strong><p>会提问、会求助，也是学习的重要本领。</p></div>
            </div>
          </section>

          <section class="handbook-section certificate-section" id="certificate-section" aria-labelledby="cert-title">
            <div class="section-title-row">
              <div><span class="section-no">03</span><h2 id="cert-title">我的成长证书</h2></div>
              <p>集齐六枚宝印，就可以在这里点亮它。</p>
            </div>
            ${completed ? `
              <div class="certificate-layout">
                ${certificateMarkup()}
                <aside class="certificate-tools">
                  <span class="unlocked-badge">${window.Art.icon("check")} 已解锁</span>
                  <h3>把名字写在证书上</h3>
                  <p>可以写昵称，也可以不写。证书只保存在这台设备，打印时才由你决定。</p>
                  <label class="certificate-name-field"><span>证书上的名字</span><input id="cert-name" type="text" maxlength="10" value="${escapeHTML(state.nickname)}" placeholder="小小寻宝员"></label>
                  <button class="primary-button primary-button--full" type="button" data-action="print-certificate">${window.Art.icon("print")}<span>打印我的证书</span></button>
                  <small>打印时只输出证书，不会打印按钮和其他内容。</small>
                </aside>
              </div>` : `
              <div class="locked-certificate">
                <span>${window.Art.icon("lock")}</span>
                <div><strong>还差 ${6 - stats.chaptersDone} 站，就能领取成长证书</strong><p>每完成一站，就点亮一枚印记。进度会自动保存在本机。</p></div>
                <button class="secondary-button" type="button" data-action="go-map">继续探秘</button>
              </div>`}
          </section>

          <section class="handbook-section quiz-section" aria-labelledby="quiz-title">
            <div class="quiz-banner ${completed ? "" : "is-locked"}">
              <div class="quiz-eggs" aria-hidden="true"><span>✦</span><span>?</span><span>✦</span></div>
              <div>
                <span class="extend-tag">彩蛋站</span>
                <h2 id="quiz-title">京彩小问答</h2>
                <p>${completed ? `每次随机抽 5 道小题，不计时、不排名。你已经点亮 ${state.quizEggs} 颗彩蛋星。` : "集齐六枚宝印后解锁。到那时，再来玩一轮随机 5 题吧。"}</p>
              </div>
              <button class="primary-button ${completed ? "" : "is-disabled"}" type="button" data-action="start-quiz" ${completed ? "" : "disabled"}>${window.Art.icon(completed ? "star" : "lock")}<span>${completed ? "抽 5 道彩蛋题" : "完成六站解锁"}</span></button>
            </div>
          </section>
          <footer class="handbook-footer">
            <button class="text-button text-button--dark" type="button" data-action="open-about">关于这个作品</button>
            <span>原创教学原型 · 不使用原作角色、剧情或美术 · 无需联网</span>
          </footer>
        </main>
      </div>`;
  }

  function renderParent() {
    const stats = getStats();
    return `
      <div class="page page--parent">
        ${topbar()}
        <main class="parent-layout">
          <header class="parent-hero">
            <div>
              <p class="eyebrow"><span></span>给陪伴孩子的大人</p>
              <h1>家长驿站</h1>
              <p>先一起读知识，再让孩子动手，最后说说为什么。这里把“怎么陪”放在每一步旁边，也把节奏放慢一点。</p>
            </div>
            <div class="parent-hero-mascot">${window.Art.mascot("parent")}</div>
          </header>

          <section class="parent-section">
            <div class="section-title-row">
              <div><span class="section-no">01</span><h2>今天怎么陪</h2></div>
              <p>两种模式随时切换，进度不会丢。</p>
            </div>
            <div class="parent-mode-grid">
              <button class="parent-mode-card ${state.mode === "solo" ? "is-active" : ""}" type="button" data-action="set-mode" data-mode="solo">
                <span class="parent-mode-icon">${window.Art.icon("swift")}</span>
                <span><small>孩子独立玩</small><strong>我自己来</strong><p>自动朗读知识、引导动手实验，挑战有三级提示；不显示倒计时和排行榜。</p></span>
                <i>${state.mode === "solo" ? "当前模式" : "切换"}</i>
              </button>
              <button class="parent-mode-card ${state.mode === "parent" ? "is-active" : ""}" type="button" data-action="set-mode" data-mode="parent">
                <span class="parent-mode-icon">${window.Art.icon("parent")}</span>
                <span><small>建议每次 1 站</small><strong>一起探秘</strong><p>默认不自动朗读；每个环节有折叠的“先问—再等—卡住时”引导卡。</p></span>
                <i>${state.mode === "parent" ? "当前模式" : "切换"}</i>
              </button>
            </div>
            <div class="principle-grid">
              <div><span>1</span><strong>先一起读</strong><p>知识讲解先读图、再读字；遇到生词，点“知识放大镜”。</p></div>
              <div><span>2</span><strong>让孩子动手</strong><p>实验时先让孩子自己点，错了只给线索，不急着接手。</p></div>
              <div><span>3</span><strong>把思路说出来</strong><p>挑战题请孩子先讲“第一步求什么”，再说答案。</p></div>
            </div>
          </section>

          <section class="parent-section">
            <div class="section-title-row">
              <div><span class="section-no">02</span><h2>六站学习地图</h2></div>
              <p>进度只在这台设备，不排名、不贴能力标签。</p>
            </div>
            <div class="parent-progress-strip">
              <span><b>${stats.chaptersDone}/6</b> 完成站点</span>
              <span><b>${stats.tasks}/${TOTAL_TASKS}</b> 探索环节</span>
              <span><b>${stats.hints}</b> 次提示支持</span>
              <span><b>${stats.parentTasks}/6</b> 亲子小任务</span>
            </div>
            <div class="learning-map">
              ${chapters.map((chapter, index) => {
                const level = getLevel(chapter.id);
                const doneCount = level.completedSteps.filter(Boolean).length;
                return `
                  <article class="learning-row" style="--chapter:${chapter.color}">
                    <span class="learning-num">${level.completed ? "✓" : chapter.order}</span>
                    <div class="learning-main">
                      <small>${chapter.name} · ${chapter.title}</small>
                      <strong>${chapter.skills.join(" · ")}</strong>
                      <p><b>共学任务：</b>${chapter.parentTask}</p>
                    </div>
                    <div class="learning-status">
                      <span class="status-tag ${level.completed ? "is-done" : ""}">${level.completed ? "已完成" : `${doneCount}/3 环节`}</span>
                      <button class="mini-link mini-link--dark" type="button" data-action="select-chapter" data-chapter="${chapter.id}" ${!isUnlocked(index) ? "disabled" : ""}>${isUnlocked(index) ? "查看这一站" : "未解锁"}</button>
                    </div>
                  </article>`;
              }).join("")}
            </div>
          </section>

          <section class="parent-section">
            <div class="section-title-row">
              <div><span class="section-no">03</span><h2>陪玩前，知道这几件事</h2></div>
              <p>内容按北京小学二年级常见学习经验设计，不是考试命题。</p>
            </div>
            <div class="parent-facts-grid">
              <div><strong>关于学习</strong><p>每站先读三条知识发现，再做无惩罚实验，最后用一道两步挑战迁移应用；不是连续刷题。</p></div>
              <div><strong>关于事实</strong><p>中轴线、祈年殿和雨燕的数据均有据可查；“屋脊拼图、烽火台间距、灯笼和雨燕记录”都明确是游戏设定。</p></div>
              <div><strong>关于隐私</strong><p>无登录、无广告、无聊天、无上传；昵称选填，所有进度只存本机。打印证书由家长主动操作。</p></div>
              <div><strong>关于节奏</strong><p>建议一次玩 1 站，约 4—6 分钟；完整六站约 20—25 分钟。结束后用饭桌或散步的 2 分钟聊聊“共学任务”就够了。</p></div>
            </div>
          </section>

          <section class="parent-section parent-controls">
            <div>
              <h2>本机设置与进度</h2>
              <p>${storageAvailable ? "进度已保存在这台设备。" : "浏览器没有开放本地存储，本次进度在关闭页面后不会保留。"}</p>
            </div>
            <div class="parent-control-buttons">
              <button class="secondary-button" type="button" data-action="open-settings">${window.Art.icon("settings")}声音与动效</button>
              <button class="secondary-button" type="button" data-action="open-about">关于这个作品</button>
              <button class="danger-text-button" type="button" data-action="open-reset">清空全部进度</button>
            </div>
          </section>
        </main>
      </div>`;
  }

  function renderQuiz() {
    const round = session.quizRound;
    const question = quiz[round.questions[round.index]];
    const answered = round.answered;
    return `
      <div class="page page--quiz">
        ${topbar()}
        <main class="quiz-layout">
          <div class="quiz-topline">
            <button class="back-link back-link--dark" type="button" data-action="open-handbook">${window.Art.icon("back")}回手账</button>
            <div class="quiz-dots">${round.questions.map((_, index) => `<span class="${index === round.index ? "is-current" : ""} ${index < round.index ? "is-done" : ""}"></span>`).join("")}</div>
            <span>第 ${round.index + 1} / 5 题</span>
          </div>
          <section class="quiz-card">
            <div class="quiz-card-mascot">${window.Art.mascot("quiz")}</div>
            <span class="extend-tag">京彩彩蛋站</span>
            <h1>${question.q}</h1>
            <div class="quiz-options">
              ${question.options.map((option, index) => {
                const isCorrect = answered && index === question.answer;
                const isChosenWrong = answered && index === round.selected && index !== question.answer;
                return `<button class="quiz-option ${isCorrect ? "is-correct" : ""} ${isChosenWrong ? "is-retry" : ""}" type="button" data-action="quiz-answer" data-answer="${index}" ${answered ? "disabled" : ""}>
                  <span>${isCorrect ? window.Art.icon("check") : String.fromCharCode(65 + index)}</span><strong>${option}</strong>${isCorrect ? "<em>就是这个线索</em>" : ""}
                </button>`;
              }).join("")}
            </div>
            ${answered ? `<div class="quiz-tip" role="status" tabindex="-1"><span>${window.Art.icon(round.selected === question.answer ? "star" : "compass")}</span><p>${question.tip}</p></div>` : `<p class="quiz-note">轻轻选一个，答完就会告诉你藏在哪里的线索。</p>`}
            <div class="quiz-actions">
              <button class="read-button read-button--large" type="button" data-action="read-current">${window.Art.icon("sound")}<span>朗读</span></button>
              ${answered ? `<button class="primary-button" type="button" data-action="quiz-next"><span>${round.index === 4 ? "看看我的彩蛋" : "下一题"}</span><b aria-hidden="true">→</b></button>` : ""}
            </div>
          </section>
        </main>
      </div>`;
  }

  function renderQuizResult() {
    const round = session.quizRound;
    return `
      <div class="page page--quiz">
        ${topbar()}
        <main class="quiz-result-layout">
          <div class="quiz-result-mascot">${window.Art.mascot("result")}</div>
          <p class="eyebrow"><span></span>彩蛋问答完成</p>
          <h1>你点亮了 <b>${round.correct}</b> 颗彩蛋星！</h1>
          <p>每一次认真读题、找线索，都算数。彩蛋没有排名，想再玩一轮，随时都可以。</p>
          <div class="result-egg-row">
            ${Array.from({ length: 5 }, (_, index) => `<span class="${index < round.correct ? "is-lit" : ""}">${index < round.correct ? "✦" : "·"}</span>`).join("")}
          </div>
          <div class="quiz-result-actions">
            <button class="primary-button" type="button" data-action="start-quiz"><span>再抽 5 道题</span><b aria-hidden="true">→</b></button>
            <button class="secondary-button" type="button" data-action="open-handbook">回到京彩手账</button>
          </div>
        </main>
      </div>`;
  }

  function modalShell(title, body, footer, iconName = "compass") {
    return `
      <div class="modal-backdrop" data-action="modal-backdrop">
        <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button class="modal-close" type="button" data-action="close-modal" aria-label="关闭弹窗">×</button>
          <div class="modal-head">
            <span class="modal-icon">${window.Art.icon(iconName)}</span>
            <div><small>京彩奇遇</small><h2 id="modal-title">${title}</h2></div>
          </div>
          <div class="modal-body">${body}</div>
          <div class="modal-foot">${footer}</div>
        </section>
      </div>`;
  }

  function renderModalContent() {
    if (!session.modal) return "";
    const kind = session.modal.kind;
    if (kind === "guide") {
      return modalShell(
        "给家长的三句话",
        `<div class="guide-grid">
          <div><span>先读</span><strong>先读图，再读三条知识发现</strong><p>遇到生词，点“知识放大镜”，不急着追问答案。</p></div>
          <div><span>动手</span><strong>让孩子自己完成实验</strong><p>排序、配对、规划都由孩子点；错了只给线索，不抢操作。</p></div>
          <div><span>说理</span><strong>挑战题先讲第一步求什么</strong><p>用“我先算……再算……”说清两步思路，比只报答案更重要。</p></div>
        </div>
        <div class="guide-modes">
          <div><b>我自己来</b><span>自动朗读知识与挑战、引导动手实验、三级提示；没有倒计时和排行榜。</span></div>
          <div><b>一起探秘</b><span>默认不自动朗读；每个环节有“家长引导卡”，先问再听。</span></div>
        </div>
        <p class="modal-note">六站约 20—25 分钟，建议每次玩 1 站。所有进度只保存在本机，不登录、不上传。</p>`,
        `<button class="primary-button" type="button" data-action="close-modal"><span>知道啦，陪孩子慢慢来</span><b aria-hidden="true">→</b></button>`,
        "parent"
      );
    }
    if (kind === "settings") {
      const rows = [
        { key: "readAloud", title: "自然旁白", desc: "温暖清晰的 Serena 中文女声；独立模式下自动播放，手动“朗读”和底部配音条始终可用。" },
        { key: "music", title: "场景音乐与环境音", desc: "六站各有原创音乐和轻环境音，旁白播放时自动压低音量。" },
        { key: "sound", title: "互动音效", desc: "答对、盖章和轻触反馈的定制短音效，默认音量较轻。" },
        { key: "reduceMotion", title: "减少动效", desc: "关闭漂浮、弹跳和彩纸动画，适合容易分心或感官敏感的孩子。" }
      ];
      return modalShell(
        "声音与画面设置",
        `<div class="setting-list">
          ${rows.map((row) => `<div class="setting-row">
            <div><strong>${row.title}</strong><p>${row.desc}</p></div>
            <button class="toggle-switch ${state[row.key] ? "is-on" : ""}" type="button" role="switch" aria-checked="${state[row.key]}" aria-label="${row.title}" data-action="toggle-setting" data-setting="${row.key}"><span></span><b>${state[row.key] ? "开" : "关"}</b></button>
          </div>`).join("")}
        </div>
        <div class="voice-status is-ok">
          <span>${window.Art.icon("sound")}</span>
          <p>本作内置 158 段自然旁白、7 段原创场景音乐和 7 种互动音效；若预生成旁白加载失败，会自动降级到系统中文语音。</p>
        </div>
        <p class="modal-note">${storageAvailable ? "探索进度会自动保存在这台设备。" : "当前浏览器无法使用本地存储，关闭页面后本次进度不会保留。"}</p>`,
        `<button class="secondary-button" type="button" data-action="close-modal">完成</button>`,
        "settings"
      );
    }
    if (kind === "reset") {
      return modalShell(
        "清空全部寻宝进度？",
        `<p class="reset-warning">这会清除六站宝印、知识卡、成长足迹、彩蛋星和证书名字。昵称、模式和声音设置会保留。</p>
        <p class="modal-note">这个操作不能撤销，适合把设备交给下一位小寻宝员时使用。</p>`,
        `<button class="secondary-button" type="button" data-action="close-modal">先不重置</button><button class="danger-button" type="button" data-action="confirm-reset">确认清空全部进度</button>`,
        "settings"
      );
    }
    return modalShell(
      "关于这个作品",
      `<p><strong>《大中华寻宝记 · 京彩奇遇》</strong>是一款面向北京小学二年级学生的原创教学游戏原型，借用“城市寻宝冒险”的类型气质，使用原创向导${MASCOT}、原创绘本场景与原创任务。</p>
      <p>它不复刻《大中华寻宝记》既有角色、剧情、设定或美术，也不代表官方授权或出版产品。</p>
      <div class="about-points">
        <span>无需联网</span><span>无账号与广告</span><span>进度只存本机</span><span>可键盘与触控操作</span>
      </div>
      <p class="modal-note">知识内容依据公开资料整理；屋脊对称拼图、烽火台间距、灯笼和雨燕记录均为游戏虚构情境，不应当作真实文物或种群统计。</p>`,
      `<button class="primary-button" type="button" data-action="close-modal"><span>知道了</span><b aria-hidden="true">→</b></button>`,
      "compass"
    );
  }

  function renderModal(focusSelector) {
    if (!session.modal) {
      modalRoot.innerHTML = "";
      document.body.classList.remove("modal-open");
      return;
    }
    modalRoot.innerHTML = renderModalContent();
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(() => {
      const target = focusSelector
        ? modalRoot.querySelector(focusSelector)
        : modalRoot.querySelector("button, input, [href], [tabindex]:not([tabindex='-1'])");
      if (target) target.focus({ preventScroll: true });
    });
  }

  function openModal(kind) {
    modalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    session.modal = { kind };
    renderModal();
  }

  function closeModal() {
    if (!session.modal) return;
    session.modal = null;
    renderModal();
    if (modalReturnFocus && document.contains(modalReturnFocus)) {
      modalReturnFocus.focus({ preventScroll: true });
    }
  }

  function speechSupported() {
    return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  }

  const AMBIENCE_VOLUME = 0.46;
  const AMBIENCE_DUCKED = 0.13;
  const SFX_FILES = {
    tap: "tap.mp3",
    step: "step.mp3",
    correct: "correct.mp3",
    retry: "retry.mp3",
    stamp: "stamp.mp3",
    finish: "finish.mp3",
    term: "term.mp3"
  };

  function initAudioElements() {
    voiceAudio = new Audio();
    voiceAudio.preload = "auto";
    voiceAudio.addEventListener("timeupdate", updateAudioDockProgress);
    voiceAudio.addEventListener("play", updateAudioDockButton);
    voiceAudio.addEventListener("pause", updateAudioDockButton);
    voiceAudio.addEventListener("ended", () => {
      if (voiceState.mode === "audio") finishNarration();
    });
    ambienceAudio = new Audio();
    ambienceAudio.preload = "none";
    ambienceAudio.loop = true;
    ambienceAudio.volume = 0;
    ambienceNextAudio = new Audio();
    ambienceNextAudio.preload = "none";
    ambienceNextAudio.loop = true;
    ambienceNextAudio.volume = 0;
  }

  function updateAudioDockButton() {
    if (!audioDockToggle || !audioDockIcon) return;
    let paused = true;
    if (voiceState.mode === "audio" && voiceAudio) paused = voiceAudio.paused;
    else if (voiceState.mode === "speech" && speechSupported()) paused = window.speechSynthesis.paused;
    audioDockIcon.textContent = paused ? "▶" : "Ⅱ";
    audioDockToggle.setAttribute("aria-label", paused ? "继续配音" : "暂停配音");
  }

  function updateAudioDockProgress() {
    if (!audioDockProgress || !voiceAudio) return;
    const ratio = Number.isFinite(voiceAudio.duration) && voiceAudio.duration > 0
      ? Math.min(1, Math.max(0, voiceAudio.currentTime / voiceAudio.duration))
      : 0;
    audioDockProgress.style.width = `${ratio * 100}%`;
  }

  function showAudioDock(title, mode) {
    if (!audioDock) return;
    audioDock.hidden = false;
    document.body.classList.add("audio-active");
    if (audioDockTitle) audioDockTitle.textContent = title || `${MASCOT}讲解`;
    if (audioDockProgress) audioDockProgress.style.width = mode === "speech" ? "100%" : "0%";
    audioDock.dataset.mode = mode;
    updateAudioDockButton();
  }

  function hideAudioDock() {
    if (!audioDock) return;
    audioDock.hidden = true;
    document.body.classList.remove("audio-active");
    audioDock.dataset.mode = "";
    if (audioDockProgress) audioDockProgress.style.width = "0%";
  }

  function fadeAudioPlayer(player, target, duration = 500, done) {
    if (!player) return;
    const existing = ambienceFadeTimers.get(player);
    if (existing) window.clearInterval(existing);
    const start = player.volume;
    const steps = Math.max(1, Math.round(duration / 40));
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      const progress = Math.min(1, step / steps);
      player.volume = Math.max(0, Math.min(1, start + (target - start) * progress));
      if (progress >= 1) {
        window.clearInterval(timer);
        ambienceFadeTimers.delete(player);
        if (typeof done === "function") done();
      }
    }, 40);
    ambienceFadeTimers.set(player, timer);
  }

  function activeAmbiencePlayer() {
    return ambienceActive === "a" ? ambienceAudio : ambienceNextAudio;
  }

  function inactiveAmbiencePlayer() {
    return ambienceActive === "a" ? ambienceNextAudio : ambienceAudio;
  }

  function ambienceKeyForScreen() {
    if (["chapter-intro", "task", "reward"].includes(session.screen) && session.chapterId) return session.chapterId;
    return "menu";
  }

  function syncAmbience(force = false) {
    if (!ambienceAudio || !ambienceNextAudio) return;
    const desired = ambienceKeyForScreen();
    const active = activeAmbiencePlayer();
    const inactive = inactiveAmbiencePlayer();
    if (!state.music || !audioUnlocked) {
      fadeAudioPlayer(active, 0, 280);
      fadeAudioPlayer(inactive, 0, 280);
      return;
    }
    if (!force && ambienceKey === desired && !active.paused) {
      fadeAudioPlayer(active, voiceState.mode ? AMBIENCE_DUCKED : AMBIENCE_VOLUME, 420);
      return;
    }
    ambienceKey = desired;
    const oldPlayer = active;
    fadeAudioPlayer(oldPlayer, 0, 420, () => {
      if (oldPlayer !== activeAmbiencePlayer()) oldPlayer.pause();
    });
    ambienceActive = ambienceActive === "a" ? "b" : "a";
    inactive.pause();
    inactive.src = `./assets/audio/ambience/${desired}.mp3`;
    inactive.volume = 0;
    const promise = inactive.play();
    if (promise && promise.catch) {
      promise.catch(() => {
        audioUnlocked = false;
      });
    }
    fadeAudioPlayer(inactive, voiceState.mode ? AMBIENCE_DUCKED : AMBIENCE_VOLUME, 850);
  }

  function duckAmbience() {
    if (state.music && audioUnlocked) fadeAudioPlayer(activeAmbiencePlayer(), AMBIENCE_DUCKED, 260);
  }

  function restoreAmbience() {
    if (state.music && audioUnlocked) fadeAudioPlayer(activeAmbiencePlayer(), AMBIENCE_VOLUME, 560);
    else fadeAudioPlayer(activeAmbiencePlayer(), 0, 240);
  }

  function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    syncAmbience(true);
  }

  function haltNarration() {
    narrationSerial += 1;
    window.clearTimeout(speechTimer);
    if (speechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch (error) {
        /* Speech is an enhancement; visual content remains complete. */
      }
    }
    if (voiceAudio) {
      voiceAudio.onerror = null;
      voiceAudio.pause();
      try {
        voiceAudio.currentTime = 0;
      } catch (error) {
        /* Ignore media reset errors in older browsers. */
      }
    }
    voiceState = { mode: null, title: "", key: "" };
  }

  function finishNarration() {
    haltNarration();
    hideAudioDock();
    restoreAmbience();
  }

  function cancelSpeech() {
    finishNarration();
  }

  function cleanSpeechText(text) {
    return String(text || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/______/g, "什么")
      .replace(/\s+/g, " ")
      .trim();
  }

  function speakFallback(text, title, force = false) {
    if (!speechSupported()) {
      if (force) showToast("配音暂时没有启动，文字和图画也能完成游戏。");
      finishNarration();
      return false;
    }
    const clean = cleanSpeechText(text);
    if (!clean) return false;
    haltNarration();
    const serial = narrationSerial;
    voiceState = { mode: "speech", title: title || `${MASCOT}讲解`, key: "" };
    showAudioDock(voiceState.title, "speech");
    duckAmbience();
    speechTimer = window.setTimeout(() => {
      try {
        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = "zh-CN";
        utterance.rate = 0.9;
        utterance.pitch = 1.04;
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const chineseVoice = voices.find((voice) => /^zh[-_]CN/i.test(voice.lang)) || voices.find((voice) => /^zh/i.test(voice.lang));
        if (chineseVoice) utterance.voice = chineseVoice;
        utterance.onend = () => {
          if (serial === narrationSerial && voiceState.mode === "speech") finishNarration();
        };
        utterance.onerror = () => {
          if (serial === narrationSerial && voiceState.mode === "speech") finishNarration();
        };
        window.speechSynthesis.speak(utterance);
        updateAudioDockButton();
      } catch (error) {
        if (force) showToast("配音暂时没有启动，可以继续看文字完成游戏。");
        if (serial === narrationSerial) finishNarration();
      }
    }, 45);
    return true;
  }

  function speakText(text, force = false) {
    if (!force && !state.readAloud) return false;
    return speakFallback(text, `${MASCOT}讲解`, force);
  }

  function playVoiceClip(key, fallbackText, title, options = {}) {
    const force = Boolean(options.force);
    if (!force && (!state.readAloud || state.mode !== "solo")) return false;
    if (!voiceAudio) {
      return speakFallback(fallbackText, title, force);
    }
    haltNarration();
    const serial = narrationSerial;
    voiceState = { mode: "audio", title: title || `${MASCOT}讲解`, key };
    showAudioDock(voiceState.title, "audio");
    duckAmbience();
    let failed = false;
    const fail = () => {
      if (failed || serial !== narrationSerial || voiceState.mode !== "audio" || voiceState.key !== key) return;
      failed = true;
      if (fallbackText) speakFallback(fallbackText, title, force);
      else finishNarration();
    };
    try {
      voiceAudio.onerror = fail;
      voiceAudio.src = `./assets/audio/voice/${key}.mp3`;
      voiceAudio.volume = 0.96;
      voiceAudio.currentTime = 0;
      const promise = voiceAudio.play();
      if (promise && promise.catch) promise.catch(fail);
      updateAudioDockButton();
      return true;
    } catch (error) {
      fail();
      return false;
    }
  }

  function toggleNarration() {
    if (voiceState.mode === "audio" && voiceAudio) {
      if (voiceAudio.paused) {
        const promise = voiceAudio.play();
        if (promise && promise.catch) promise.catch(() => finishNarration());
      } else {
        voiceAudio.pause();
      }
      updateAudioDockButton();
      return;
    }
    if (voiceState.mode === "speech" && speechSupported()) {
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      else window.speechSynthesis.pause();
      updateAudioDockButton();
      return;
    }
    readCurrent(true);
  }

  function stopNarration() {
    finishNarration();
  }

  function currentReadText() {
    if (session.screen === "map") {
      const next = getNextChapter();
      return next ? `下一站，${next.name}，${next.title}。${next.knowledge}` : "六枚京彩印记已经集齐，可以打开成长证书，或者去玩彩蛋问答。";
    }
    if (session.screen === "chapter-intro") {
      const chapter = getChapter();
      return `${chapter.name}，${chapter.title}。${chapter.intro}${chapter.mascotLine} 点击开始知识探秘，进入这一站。`;
    }
    if (session.screen === "task") {
      const chapter = getChapter();
      const task = chapter.tasks[session.step];
      const level = getLevel(chapter.id);
      const answered = level.completedSteps[session.step];
      let text = `${task.kicker}。${task.prompt} `;
      if (task.type === "lesson") {
        text += `${task.lead} `;
        task.facts.forEach((fact, index) => {
          text += `发现${index + 1}，${fact.title}。${fact.body} `;
        });
        text += `可以点知识放大镜，听听这些词的解释：${task.terms.map((term) => term.label).join("，")}。`;
      } else if (task.type === "lab") {
        text += `${task.lead} `;
        if (task.labType === "route") text += `${task.startClue} 请从卡片中选出下一站。`;
        else if (task.labType === "match") text += "请先选一张任务卡，再选最适合承担任务的设施。";
        else if (task.labType === "counter") text += "点一点三组大柱，看看它们分别有多少根、代表什么。";
        else if (task.labType === "courtyard") text += "请先选房屋卡，再选它在院子里的位置。";
      } else {
        text += `${task.helper} `;
        task.options.forEach((option, index) => {
          text += `${String.fromCharCode(65 + index)}，${option.label}。${option.sub || ""} `;
        });
      }
      if (answered) text += ` ${task.success} ${task.explanation}`;
      return text;
    }
    if (session.screen === "reward") {
      const chapter = getChapter();
      return `宝印到手！${chapter.treasure.name}，${chapter.treasure.subtitle}。${chapter.knowledge} ${chapter.talkFrame}`;
    }
    if (session.screen === "handbook") {
      return "京彩手账。这里装着六枚宝印、知识卡和你的成长足迹。";
    }
    if (session.screen === "parent") {
      return "家长驿站。先问一句，等五秒，再一起找证据。";
    }
    if (session.screen === "quiz" && session.quizRound) {
      const question = quiz[session.quizRound.questions[session.quizRound.index]];
      return `第${session.quizRound.index + 1}题。${question.q} ${question.options.map((option, index) => `${String.fromCharCode(65 + index)}，${option}`).join("。")}。`;
    }
    if (session.screen === "quiz-result" && session.quizRound) {
      return `彩蛋问答完成。你点亮了${session.quizRound.correct}颗彩蛋星。`;
    }
    return "";
  }

  function currentNarration() {
    if (session.screen === "map") {
      const next = getNextChapter();
      if (!next) return { key: null, title: "寻宝完成", text: currentReadText() };
      return { key: `map-${next.id}`, title: `${next.name} · 下一站`, text: currentReadText() };
    }
    if (session.screen === "chapter-intro") {
      const chapter = getChapter();
      return { key: `intro-${chapter.id}`, title: `${chapter.name} · 开场`, text: currentReadText() };
    }
    if (session.screen === "task") {
      const chapter = getChapter();
      const task = chapter.tasks[session.step];
      const answered = getLevel(chapter.id).completedSteps[session.step];
      if (answered) {
        return {
          key: `explain-${task.id}`,
          title: `${chapter.name} · 发现总结`,
          text: `${task.success} ${task.explanation}`
        };
      }
      return { key: `stage-${task.id}`, title: `${chapter.name} · ${task.kicker}`, text: currentReadText() };
    }
    if (session.screen === "reward") {
      const chapter = getChapter();
      return { key: `reward-${chapter.id}`, title: `${chapter.name} · 知识卡`, text: currentReadText() };
    }
    if (session.screen === "quiz" && session.quizRound) {
      const quizIndex = session.quizRound.questions[session.quizRound.index];
      return { key: `quiz-${quizIndex}`, title: "彩蛋问答", text: currentReadText() };
    }
    return { key: null, title: `${MASCOT}讲解`, text: currentReadText() };
  }

  function readCurrent(force = false) {
    const text = currentReadText();
    if (!text) return;
    if (!force && (!state.readAloud || state.mode !== "solo")) {
      if (!state.readAloud) announce("自动配音已关闭，可以在设置里打开。");
      return;
    }
    const narration = currentNarration();
    if (narration.key) playVoiceClip(narration.key, text, narration.title, { force: true });
    else speakText(text, true);
  }

  function scheduleAutoRead() {
    window.clearTimeout(speechTimer);
    if (!state.readAloud || state.mode !== "solo") return;
    if (!["map", "chapter-intro", "task", "reward", "quiz"].includes(session.screen)) return;
    const screenAtSchedule = session.screen;
    const stepAtSchedule = session.step;
    const chapterAtSchedule = session.chapterId;
    speechTimer = window.setTimeout(() => {
      if (session.screen !== screenAtSchedule || session.step !== stepAtSchedule || session.chapterId !== chapterAtSchedule) return;
      readCurrent(false);
    }, 300);
  }

  function ensureAudioContext() {
    if (!state.sound) return null;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    try {
      if (!audioContext) audioContext = new AudioCtor();
      if (audioContext.state === "suspended") audioContext.resume();
      return audioContext;
    } catch (error) {
      return null;
    }
  }

  function tone(frequency, delay, duration, type = "sine", volume = 0.04) {
    const context = ensureAudioContext();
    if (!context) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + delay;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  function playToneFallback(name) {
    if (name === "tap") {
      tone(520, 0, 0.08, "sine", 0.025);
    } else if (name === "correct") {
      tone(523.25, 0, 0.16, "sine", 0.045);
      tone(659.25, 0.1, 0.18, "sine", 0.045);
      tone(783.99, 0.2, 0.24, "triangle", 0.04);
    } else if (name === "retry") {
      tone(330, 0, 0.15, "sine", 0.03);
      tone(294, 0.12, 0.18, "sine", 0.025);
    } else if (name === "stamp") {
      tone(170, 0, 0.22, "triangle", 0.07);
      tone(110, 0.04, 0.26, "sine", 0.05);
    } else if (name === "finish") {
      [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
        tone(frequency, index * 0.12, 0.28, "triangle", 0.045);
      });
    }
  }

  function playSfx(name) {
    if (!state.sound) return;
    const fileName = SFX_FILES[name] || SFX_FILES.tap;
    try {
      const audio = new Audio(`./assets/audio/sfx/${fileName}`);
      audio.volume = name === "finish" ? 0.72 : 0.64;
      const promise = audio.play();
      if (promise && promise.catch) promise.catch(() => playToneFallback(name));
    } catch (error) {
      playToneFallback(name);
    }
  }

  function launchConfetti(count = 70) {
    if (state.reduceMotion || !confettiCanvas) return;
    if (confettiRaf) window.cancelAnimationFrame(confettiRaf);
    const context = confettiCanvas.getContext("2d");
    if (!context) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    confettiCanvas.width = width * ratio;
    confettiCanvas.height = height * ratio;
    confettiCanvas.style.width = `${width}px`;
    confettiCanvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const colors = ["#c83d32", "#efbd56", "#2f7a6d", "#4e91a7", "#f7e6b4", "#e98a5f"];
    const pieces = Array.from({ length: count }, () => ({
      x: width * (0.28 + Math.random() * 0.44),
      y: height * (0.24 + Math.random() * 0.18),
      vx: (Math.random() - 0.5) * 11,
      vy: -5 - Math.random() * 8,
      gravity: 0.19 + Math.random() * 0.12,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.28,
      width: 6 + Math.random() * 8,
      height: 4 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 0
    }));
    const started = performance.now();
    confettiCanvas.classList.add("is-active");
    function draw(now) {
      const elapsed = now - started;
      context.clearRect(0, 0, width, height);
      pieces.forEach((piece) => {
        piece.life = elapsed;
        piece.vy += piece.gravity;
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.rotation += piece.spin;
        context.save();
        context.translate(piece.x, piece.y);
        context.rotate(piece.rotation);
        context.globalAlpha = Math.max(0, 1 - Math.max(0, elapsed - 1150) / 650);
        context.fillStyle = piece.color;
        context.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height);
        context.restore();
      });
      if (elapsed < 1800) {
        confettiRaf = window.requestAnimationFrame(draw);
      } else {
        context.clearRect(0, 0, width, height);
        confettiCanvas.classList.remove("is-active");
        confettiRaf = null;
      }
    }
    confettiRaf = window.requestAnimationFrame(draw);
  }

  function stopConfetti() {
    if (confettiRaf) {
      window.cancelAnimationFrame(confettiRaf);
      confettiRaf = null;
    }
    if (confettiCanvas) {
      const context = confettiCanvas.getContext("2d");
      if (context) context.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      confettiCanvas.classList.remove("is-active");
    }
  }

  function decorateTaskState() {
    if (session.screen !== "task") return;
    const chapter = getChapter();
    const task = chapter.tasks[session.step];
    const level = getLevel(chapter.id);
    const answered = Boolean(level.completedSteps[session.step]);
    if (task.type === "hotspot") {
      screenEl.querySelectorAll(".direction-point, .yard-house").forEach((button) => {
        const value = button.dataset.value;
        if (answered) {
          button.disabled = true;
          if (value === task.correctValue) button.classList.add("is-correct");
        } else if (session.feedback && session.feedback.type === "retry" && session.selectedValue === value) {
          button.classList.add("is-retry");
        } else if (session.guided && value === task.correctValue) {
          button.classList.add("is-guided");
        }
      });
    }
  }

  function scrollPageTop() {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } catch (error) {
      window.scrollTo(0, 0);
    }
  }

  function render(options = {}) {
    if (options.focusHeading) stopConfetti();
    if (options.focusHeading) scrollPageTop();
    applyBodySettings();
    let markup = "";
    if (session.screen === "welcome") markup = renderWelcome();
    else if (session.screen === "map") markup = renderMap();
    else if (session.screen === "chapter-intro") markup = renderChapterIntro();
    else if (session.screen === "task") markup = renderTask();
    else if (session.screen === "reward") markup = renderReward();
    else if (session.screen === "handbook") markup = renderHandbook();
    else if (session.screen === "parent") markup = renderParent();
    else if (session.screen === "quiz") markup = renderQuiz();
    else if (session.screen === "quiz-result") markup = renderQuizResult();
    else markup = renderMap();
    screenEl.innerHTML = markup;
    decorateTaskState();
    syncAmbience();
    const currentKey = `${session.screen}:${session.chapterId || ""}:${session.step || 0}`;
    const changed = currentKey !== lastRenderedKey;
    lastRenderedScreen = session.screen;
    lastRenderedKey = currentKey;
    window.requestAnimationFrame(() => {
      if (options.focusSelector) {
        const target = screenEl.querySelector(options.focusSelector);
        if (target) target.focus({ preventScroll: true });
      } else if (options.focusHeading || changed) {
        const heading = screenEl.querySelector("h1");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        } else {
          screenEl.focus({ preventScroll: true });
        }
      }
      if (session.scrollTarget) {
        const target = document.getElementById(session.scrollTarget);
        if (target) target.scrollIntoView({ behavior: state.reduceMotion ? "auto" : "smooth", block: "start" });
        session.scrollTarget = null;
      }
    });
  }

  function resetTransientTaskState() {
    session.hintLevel = 0;
    session.revealedGroups = [];
    session.sequence = [];
    session.seqStage = "sentence";
    session.selectedOptionId = null;
    session.selectedValue = null;
    session.feedback = null;
    session.guided = false;
    session.lab = {
      lessonTerm: null,
      routePlaced: [],
      routeFeedback: null,
      matchSelected: null,
      matchSolved: [],
      matchFeedback: null,
      counterOpened: [],
      courtyardSelected: null,
      courtyardPlaced: {},
      courtyardFeedback: null
    };
  }

  function enterTask(step) {
    const chapter = getChapter();
    const level = getLevel(chapter.id);
    const task = chapter.tasks[step];
    session.screen = "task";
    session.step = step;
    resetTransientTaskState();
    session.hintLevel = Math.min((task.hints || []).length, Math.max(0, level.hintsUsed[step] || 0));
    cancelSpeech();
    render({ focusHeading: true });
    scheduleAutoRead();
  }

  function finishTask(optionId, value) {
    const chapter = getChapter();
    const level = getLevel(chapter.id);
    const task = chapter.tasks[session.step];
    level.completedSteps[session.step] = true;
    level.step = session.step;
    saveState();
    session.selectedOptionId = optionId || null;
    session.selectedValue = value || null;
    session.feedback = { type: "correct", optionId: optionId || null };
    session.guided = false;
    playSfx("correct");
    launchConfetti(22);
    announce(task.success);
    render({ focusSelector: ".feedback-card--success" });
    if (state.readAloud && state.mode === "solo") {
      playVoiceClip(`explain-${task.id}`, `${task.success} ${task.explanation}`, `${chapter.name} · 发现总结`, { force: true });
    }
  }

  function registerWrong({ optionId = null, value = null, title = "", message = "" }) {
    const chapter = getChapter();
    const level = getLevel(chapter.id);
    const task = chapter.tasks[session.step];
    level.attempts[session.step] += 1;
    const attempts = level.attempts[session.step];
    const hintCount = (task.hints || []).length;
    const newHintLevel = Math.min(hintCount, Math.max(session.hintLevel, Math.min(attempts, hintCount)));
    if (newHintLevel > session.hintLevel) {
      session.hintLevel = newHintLevel;
      level.hintsUsed[session.step] = Math.max(level.hintsUsed[session.step], newHintLevel);
    }
    session.selectedOptionId = null;
    session.selectedValue = value;
    session.feedback = {
      type: "retry",
      optionId,
      title: attempts >= 3 ? "换一条线索，我们来试一次" : title || (attempts === 1 ? "这个想法可以再验证一下" : "没关系，换个办法试试"),
      message: attempts >= 3
        ? "看看轻轻发光的选项，亲手点一下它，这一步就由你完成。"
        : message || (attempts === 1 ? "回到图和提示里再找一个线索，没关系，重新选就好。" : "先读一读刚刚出现的提示，再排除一个不可能的选项。")
    };
    if (attempts >= 3) {
      session.guided = true;
      if (task.type === "sequence" && session.seqStage === "sentence") session.sequence = [];
    }
    saveState();
    playSfx("retry");
    announce(session.feedback.title);
    let focusSelector = ".feedback-card--retry";
    if (session.guided) {
      if (task.type === "sequence" && session.seqStage === "sentence") focusSelector = ".word-token.is-guided";
      else if (optionId || task.type === "sequence") focusSelector = ".option-card.is-guided";
      else focusSelector = "[data-action='hotspot'].is-guided";
    } else if (optionId) {
      focusSelector = `[data-action="choose-option"][data-option="${optionId}"]`;
    } else if (value) {
      focusSelector = `[data-action="hotspot"][data-value="${value}"]`;
    }
    render({ focusSelector });
  }

  function checkSequence() {
    const chapter = getChapter();
    const task = chapter.tasks[session.step];
    const level = getLevel(chapter.id);
    if (level.completedSteps[session.step] || session.seqStage === "followup") return;
    const isCorrect = session.sequence.length === task.answer.length && session.sequence.every((token, index) => token === task.answer[index]);
    if (isCorrect) {
      session.seqStage = "followup";
      session.feedback = null;
      session.guided = false;
      playSfx("correct");
      render({ focusSelector: ".followup-label" });
      announce(`句子排好了：${task.answer.join("")}。接着想一想“风调雨顺”的意思。`);
      if (state.readAloud && state.mode === "solo") {
        const optionsText = task.followup.options.map((option, index) => `${String.fromCharCode(65 + index)}，${option.label}`).join("。");
        speakText(`${task.answer.join("")}。${task.followup.prompt}${optionsText}`, false);
      }
    } else {
      registerWrong({
        title: "句子还不太通顺",
        message: "点一点已经放进格子的词，可以把它取回来重新排。先找“谁”，再找“在哪里”。"
      });
    }
  }

  function handleAction(action, el, event) {
    if (!action) return;
    if (action === "toggle-narration") {
      toggleNarration();
      return;
    }
    if (action === "stop-narration") {
      stopNarration();
      return;
    }
    if (action === "modal-backdrop") {
      if (event.target === el) closeModal();
      return;
    }
    if (action === "start-game") {
      const input = document.getElementById("nickname-input");
      state.nickname = (input ? input.value : state.nickname).trim().slice(0, 10);
      state.started = true;
      saveState();
      session.screen = "map";
      session.modal = null;
      renderModal();
      playSfx("finish");
      render({ focusHeading: true });
      announce("欢迎来到京彩奇遇，寻宝图已经打开。");
      scheduleAutoRead();
      return;
    }
    if (action === "open-guide") {
      openModal("guide");
      return;
    }
    if (action === "set-mode") {
      const mode = el.dataset.mode === "parent" ? "parent" : "solo";
      state.mode = mode;
      saveState();
      playSfx("tap");
      render({ focusSelector: `[data-action="set-mode"][data-mode="${mode}"]` });
      showToast(mode === "parent" ? "已切换到亲子同行：家长引导卡会出现" : "已切换到我自己来：知识可以自动朗读");
      return;
    }
    if (action === "toggle-mode") {
      state.mode = state.mode === "solo" ? "parent" : "solo";
      saveState();
      playSfx("tap");
      render({ focusHeading: session.screen === "task" || session.screen === "chapter-intro" });
      showToast(`已切换为“${modeLabel()}”模式，进度不会丢`);
      scheduleAutoRead();
      return;
    }
    if (action === "open-handbook") {
      session.modal = null;
      renderModal();
      session.screen = "handbook";
      cancelSpeech();
      render({ focusHeading: true });
      playSfx("tap");
      return;
    }
    if (action === "open-parent") {
      if (!state.started) {
        openModal("guide");
        return;
      }
      session.modal = null;
      renderModal();
      session.screen = "parent";
      cancelSpeech();
      render({ focusHeading: true });
      playSfx("tap");
      return;
    }
    if (action === "open-settings") {
      openModal("settings");
      playSfx("tap");
      return;
    }
    if (action === "open-reset") {
      openModal("reset");
      playSfx("tap");
      return;
    }
    if (action === "open-about") {
      openModal("about");
      playSfx("tap");
      return;
    }
    if (action === "close-modal") {
      closeModal();
      return;
    }
    if (action === "toggle-setting") {
      const key = el.dataset.setting;
      if (!["readAloud", "music", "sound", "reduceMotion"].includes(key)) return;
      state[key] = !state[key];
      saveState();
      applyBodySettings();
      if (key === "readAloud" && !state.readAloud) cancelSpeech();
      if (key === "music") syncAmbience(true);
      renderModal(`[data-action="toggle-setting"][data-setting="${key}"]`);
      playSfx("tap");
      if (key === "readAloud" && state.readAloud) speakText("朗读已经打开。", true);
      announce(`${key === "readAloud" ? "精配旁白" : key === "music" ? "场景音乐" : key === "sound" ? "互动音效" : "减少动效"}${state[key] ? "已打开" : "已关闭"}`);
      return;
    }
    if (action === "confirm-reset") {
      const preserved = {
        nickname: state.nickname,
        mode: state.mode,
        readAloud: state.readAloud,
        sound: state.sound,
        music: state.music,
        reduceMotion: state.reduceMotion
      };
      state = { ...defaultState(), ...preserved, started: true };
      saveState();
      session = {
        ...session,
        screen: "map",
        chapterId: null,
        step: 0,
        modal: null,
        quizRound: null,
        focusSelector: null,
        scrollTarget: null
      };
      renderModal();
      cancelSpeech();
      render({ focusHeading: true });
      playSfx("finish");
      showToast("全部寻宝进度已清空，可以从第一站重新开始");
      announce("全部寻宝进度已清空。");
      return;
    }
    if (action === "go-map") {
      const wasTask = session.screen === "task";
      session.modal = null;
      renderModal();
      session.screen = "map";
      cancelSpeech();
      render({ focusHeading: true });
      playSfx("tap");
      if (wasTask) showToast("这一站的进度已经保存，随时可以接着找");
      scheduleAutoRead();
      return;
    }
    if (action === "select-chapter") {
      const chapterId = el.dataset.chapter;
      const index = getChapterIndex(chapterId);
      if (index < 0) return;
      if (!isUnlocked(index)) {
        const previous = chapters[index - 1];
        playSfx("retry");
        showToast(`先完成“${previous.name}”，这一站就会发光`);
        announce(`还没有解锁，请先完成${previous.name}。`);
        return;
      }
      session.chapterId = chapterId;
      session.screen = "chapter-intro";
      session.modal = null;
      renderModal();
      cancelSpeech();
      playSfx("tap");
      render({ focusHeading: true });
      scheduleAutoRead();
      return;
    }
    if (action === "begin-chapter") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      if (level.completed) {
        level.completedSteps = [false, false, false];
        level.attempts = [0, 0, 0];
        level.hintsUsed = [0, 0, 0];
        level.step = 0;
        level.talkDone = false;
        level.parentTaskDone = false;
        saveState();
        playSfx("tap");
        enterTask(0);
        return;
      }
      const targetStep = Math.min(2, Math.max(0, level.step || 0));
      const hasCompleted = level.completedSteps.some(Boolean);
      const step = hasCompleted && !level.completedSteps[targetStep] ? firstIncompleteStep(level) : targetStep;
      level.step = step;
      saveState();
      playSfx("tap");
      enterTask(step);
      return;
    }
    if (action === "replay-chapter") {
      const level = getLevel(session.chapterId);
      level.completedSteps = [false, false, false];
      level.attempts = [0, 0, 0];
      level.hintsUsed = [0, 0, 0];
      level.step = 0;
      level.talkDone = false;
      level.parentTaskDone = false;
      saveState();
      playSfx("tap");
      enterTask(0);
      return;
    }
    if (action === "next-chapter") {
      const index = getChapterIndex(session.chapterId);
      const next = chapters[index + 1];
      if (!next) {
        session.screen = "handbook";
        cancelSpeech();
        render({ focusHeading: true });
        return;
      }
      session.chapterId = next.id;
      session.screen = "chapter-intro";
      cancelSpeech();
      playSfx("tap");
      render({ focusHeading: true });
      scheduleAutoRead();
      return;
    }
    if (action === "next-task") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      if (!level.completedSteps[session.step]) return;
      if (session.step < 2) {
        level.step = session.step + 1;
        saveState();
        playSfx("tap");
        enterTask(session.step + 1);
      } else {
        level.completed = true;
        level.step = 3;
        saveState();
        session.screen = "reward";
        session.feedback = null;
        cancelSpeech();
        render({ focusHeading: true });
        playSfx("finish");
        launchConfetti(allDone() ? 110 : 70);
        scheduleAutoRead();
      }
      return;
    }
    if (action === "lesson-term") {
      const chapter = getChapter();
      const task = chapter.tasks[session.step];
      if (task.type !== "lesson") return;
      const index = Number(el.dataset.index);
      if (!Number.isInteger(index) || index < 0 || index >= task.terms.length) return;
      const lab = labState();
      lab.lessonTerm = lab.lessonTerm === index ? null : index;
      playSfx("tap");
      render({ focusSelector: `[data-action="lesson-term"][data-index="${index}"]` });
      if (lab.lessonTerm !== null) {
        announce(`${task.terms[index].label}：${task.terms[index].note}`);
        if (state.readAloud && state.mode === "solo") {
          playVoiceClip(`term-${chapter.id}-${index}`, task.terms[index].note, task.terms[index].label, { force: true });
        }
      }
      return;
    }
    if (action === "finish-learning") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step] || task.type !== "lesson") return;
      finishTask();
      return;
    }
    if (action === "lab-route-token") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step] || task.type !== "lab" || task.labType !== "route") return;
      const lab = labState();
      if (!Array.isArray(lab.routePlaced)) lab.routePlaced = [];
      const token = el.dataset.token;
      if (!token || lab.routePlaced.includes(token)) return;
      const expected = task.order[lab.routePlaced.length];
      if (token !== expected) {
        lab.routeFeedback = {
          token,
          message: task.wrongHints[token] || `下一站还不是“${token}”。${task.startClue}`
        };
        playSfx("retry");
        announce(lab.routeFeedback.message);
        render({ focusSelector: `[data-action="lab-route-token"][data-token="${token}"]` });
        return;
      }
      lab.routePlaced.push(token);
      lab.routeFeedback = null;
      playSfx("tap");
      if (lab.routePlaced.length === task.order.length) {
        finishTask();
        return;
      }
      const fact = task.stepFacts[token];
      const factIndex = lab.routePlaced.length - 1;
      announce(`${token}：${fact}`);
      render({ focusSelector: ".lab-token:not([disabled])" });
      if (state.readAloud && state.mode === "solo") {
        playVoiceClip(`fact-${chapter.id}-route-${factIndex}`, fact, token, { force: true });
      }
      return;
    }
    if (action === "lab-match-pick") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step] || task.type !== "lab" || task.labType !== "match") return;
      const lab = labState();
      if (!Array.isArray(lab.matchSolved)) lab.matchSolved = [];
      const kind = el.dataset.kind;
      const id = el.dataset.id;
      if (!["scenario", "facility"].includes(kind) || !id) return;
      const selected = lab.matchSelected;
      if (!selected) {
        lab.matchSelected = { kind, id };
        lab.matchFeedback = null;
        playSfx("tap");
        render({ focusSelector: `[data-action="lab-match-pick"][data-kind="${kind}"][data-id="${id}"]` });
        return;
      }
      if (selected.kind === kind) {
        lab.matchSelected = selected.id === id ? null : { kind, id };
        lab.matchFeedback = null;
        playSfx("tap");
        render({ focusSelector: selected.id === id ? ".lab-match-board" : `[data-action="lab-match-pick"][data-kind="${kind}"][data-id="${id}"]` });
        return;
      }
      const scenarioId = kind === "scenario" ? id : selected.id;
      const facilityId = kind === "facility" ? id : selected.id;
      if (task.pairs[scenarioId] === facilityId) {
        if (!lab.matchSolved.includes(scenarioId)) lab.matchSolved.push(scenarioId);
        lab.matchSelected = null;
        lab.matchFeedback = null;
        playSfx("correct");
        if (lab.matchSolved.length === task.scenarios.length) {
          finishTask();
          return;
        }
        const scenario = task.scenarios.find((item) => item.id === scenarioId);
        announce(scenario.fact);
        render({ focusSelector: ".match-card:not([disabled])" });
        if (state.readAloud && state.mode === "solo") {
          playVoiceClip(`fact-${chapter.id}-match-${scenarioId}`, scenario.fact, facilityId === "beacon" ? "烽火台" : facilityId === "tower" ? "敌楼" : "关隘", { force: true });
        }
      } else {
        lab.matchSelected = { kind: "scenario", id: scenarioId };
        lab.matchFeedback = {
          message: task.wrongHints[facilityId] || "这两张卡还不太配。再读一读任务里最需要哪一种本领。"
        };
        playSfx("retry");
        announce(lab.matchFeedback.message);
        render({ focusSelector: `[data-action="lab-match-pick"][data-kind="${kind}"][data-id="${id}"]` });
      }
      return;
    }
    if (action === "lab-counter-open") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step] || task.type !== "lab" || task.labType !== "counter") return;
      const lab = labState();
      if (!Array.isArray(lab.counterOpened)) lab.counterOpened = [];
      const id = el.dataset.id;
      const ring = task.rings.find((item) => item.id === id);
      if (!ring || lab.counterOpened.includes(id)) return;
      lab.counterOpened.push(id);
      playSfx("tap");
      if (lab.counterOpened.length === task.rings.length) {
        finishTask();
        return;
      }
      announce(`${ring.name} ${ring.count} 根，${ring.meaning}。`);
      render({ focusSelector: '[data-action="lab-counter-open"]:not([disabled])' });
      if (state.readAloud && state.mode === "solo") {
        playVoiceClip(`fact-${chapter.id}-counter-${ring.id}`, `${ring.name}有${ring.count}根，${ring.meaning}。`, ring.name, { force: true });
      }
      return;
    }
    if (action === "lab-courtyard-pick") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step] || task.type !== "lab" || task.labType !== "courtyard") return;
      const lab = labState();
      if (!lab.courtyardPlaced || typeof lab.courtyardPlaced !== "object") lab.courtyardPlaced = {};
      const kind = el.dataset.kind;
      const id = el.dataset.id;
      if (!["room", "zone"].includes(kind)) return;
      if (Object.values(lab.courtyardPlaced).includes(id)) return;
      const selected = lab.courtyardSelected;
      if (!selected) {
        lab.courtyardSelected = { kind, id };
        lab.courtyardFeedback = null;
        playSfx("tap");
        render({ focusSelector: `[data-action="lab-courtyard-pick"][data-kind="${kind}"][data-id="${id}"]` });
        return;
      }
      if (selected.kind === kind) {
        lab.courtyardSelected = selected.id === id ? null : { kind, id };
        lab.courtyardFeedback = null;
        playSfx("tap");
        render({ focusSelector: selected.id === id ? ".courtyard-room-pool" : `[data-action="lab-courtyard-pick"][data-kind="${kind}"][data-id="${id}"]` });
        return;
      }
      const roomId = kind === "room" ? id : selected.id;
      const zoneId = kind === "zone" ? id : selected.id;
      const room = task.rooms.find((item) => item.id === roomId);
      if (!room || lab.courtyardPlaced[zoneId]) return;
      if (room.zone === zoneId) {
        lab.courtyardPlaced[zoneId] = room.id;
        lab.courtyardSelected = null;
        lab.courtyardFeedback = null;
        playSfx("correct");
        if (Object.keys(lab.courtyardPlaced).length === task.rooms.length) {
          finishTask();
          return;
        }
        announce(room.fact);
        render({ focusSelector: ".room-card:not([disabled])" });
        if (state.readAloud && state.mode === "solo") {
          playVoiceClip(`fact-${chapter.id}-court-${room.id}`, room.fact, room.name, { force: true });
        }
      } else {
        lab.courtyardSelected = { kind: "room", id: room.id };
        lab.courtyardFeedback = {
          message: task.wrongHints[room.id] || "这个位置不太合适，再看看方向标和朝南的阳光。"
        };
        playSfx("retry");
        announce(lab.courtyardFeedback.message);
        render({ focusSelector: `[data-action="lab-courtyard-pick"][data-kind="zone"][data-id="${zoneId}"]` });
      }
      return;
    }
    if (action === "choose-option") {
      const optionId = el.dataset.option;
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step]) return;
      const isFollowup = task.type === "sequence" && session.seqStage === "followup";
      if (task.type === "groups" && !isFollowup && session.revealedGroups.length < task.groups.length) {
        playSfx("tap");
        showToast("先把每一组线索点亮，再选答案哦");
        announce("先把每一组线索点亮，再选答案。");
        return;
      }
      const options = isFollowup ? task.followup.options : task.options;
      const chosen = options.find((option) => option.id === optionId);
      if (!chosen) return;
      if (chosen.correct) finishTask(optionId);
      else registerWrong({ optionId });
      return;
    }
    if (action === "hotspot") {
      const value = el.dataset.value;
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step] || task.type !== "hotspot") return;
      if (value === task.correctValue) {
        finishTask(null, value);
      } else {
        const message = task.hotspot === "compass"
          ? "先找图上的方向小口诀，再想“北”对应哪一边。"
          : "看看院子里的“北↑”箭头，再想一想坐北朝南的正房在哪里。";
        registerWrong({ value, title: "这个方向还不是正房的位置", message });
      }
      return;
    }
    if (action === "reveal-group") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step] || task.type !== "groups") return;
      const index = Number(el.dataset.index);
      if (!Number.isInteger(index) || index < 0 || index >= task.groups.length) return;
      if (!session.revealedGroups.includes(index)) session.revealedGroups.push(index);
      session.revealedGroups.sort((a, b) => a - b);
      playSfx("tap");
      const allRevealed = session.revealedGroups.length === task.groups.length;
      render({ focusSelector: `[data-action="reveal-group"][data-index="${index}"]` });
      if (allRevealed) {
        announce("每组线索都点亮了，现在可以选答案。");
      }
      return;
    }
    if (action === "reveal-all-groups") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step] || task.type !== "groups") return;
      session.revealedGroups = task.groups.map((_, index) => index);
      playSfx("tap");
      render({ focusSelector: '[data-action="choose-option"]' });
      announce("线索已经全部展开，可以选答案。");
      return;
    }
    if (action === "pick-token") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step] || task.type !== "sequence" || session.seqStage === "followup") return;
      const token = el.dataset.token;
      if (!token || session.sequence.includes(token) || session.sequence.length >= task.answer.length) return;
      if (session.guided && session.seqStage === "sentence") {
        const expected = task.answer[session.sequence.length];
        if (token !== expected) {
          playSfx("tap");
          showToast(`先点发光的“${expected}”，一个一个往下排`);
          announce(`先点发光的词语：${expected}。`);
          return;
        }
      }
      session.sequence.push(token);
      session.feedback = null;
      playSfx("tap");
      if (session.sequence.length === task.answer.length) {
        checkSequence();
      } else {
        render({ focusSelector: `[data-slot-index="${session.sequence.length - 1}"]` });
      }
      return;
    }
    if (action === "remove-token") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      if (level.completedSteps[session.step] || task.type !== "sequence" || session.seqStage === "followup") return;
      const index = Number(el.dataset.slotIndex);
      if (!Number.isInteger(index) || index < 0 || index >= session.sequence.length) return;
      const [removed] = session.sequence.splice(index, 1);
      session.feedback = null;
      playSfx("tap");
      render({ focusSelector: `[data-action="pick-token"][data-token="${removed}"]` });
      return;
    }
    if (action === "use-hint") {
      const chapter = getChapter();
      const level = getLevel(chapter.id);
      const task = chapter.tasks[session.step];
      const hintCount = (task.hints || []).length;
      if (level.completedSteps[session.step] || session.hintLevel >= hintCount) return;
      session.hintLevel += 1;
      level.hintsUsed[session.step] = Math.max(level.hintsUsed[session.step], session.hintLevel);
      saveState();
      playSfx("tap");
      const hintText = task.hints[session.hintLevel - 1];
      render({ focusSelector: ".hint-stack" });
      playVoiceClip(`hint-${task.id}-${session.hintLevel - 1}`, hintText, `提示 ${session.hintLevel}`, { force: true });
      announce(`提示${session.hintLevel}：${hintText}`);
      return;
    }
    if (action === "read-current") {
      readCurrent(true);
      return;
    }
    if (action === "read-talk") {
      const chapter = getChapter();
      playVoiceClip(`talk-${chapter.id}`, chapter.talkFrame, "讲给家人听", { force: true });
      return;
    }
    if (action === "toggle-talk") {
      const level = getLevel(session.chapterId);
      level.talkDone = !level.talkDone;
      saveState();
      playSfx("tap");
      render({ focusSelector: ".talk-done-button" });
      if (level.talkDone) {
        showToast("真棒，你把发现讲给家人听啦");
        announce("已经记录：你把发现讲给家人听啦。");
      }
      return;
    }
    if (action === "toggle-parent-task") {
      const level = getLevel(session.chapterId);
      level.parentTaskDone = !level.parentTaskDone;
      saveState();
      playSfx("tap");
      render({ focusSelector: ".extend-check" });
      showToast(level.parentTaskDone ? "亲子小任务已打勾" : "已取消勾选");
      return;
    }
    if (action === "open-certificate") {
      session.screen = "handbook";
      session.scrollTarget = "certificate-section";
      cancelSpeech();
      render({ focusHeading: true });
      playSfx("finish");
      return;
    }
    if (action === "print-certificate") {
      if (!allDone()) {
        showToast("集齐六枚宝印后就可以打印证书啦");
        return;
      }
      playSfx("tap");
      window.print();
      return;
    }
    if (action === "start-quiz") {
      if (!allDone()) {
        showToast("先完成六站，彩蛋站就会亮起来");
        return;
      }
      const indices = quiz.map((_, index) => index);
      for (let index = indices.length - 1; index > 0; index -= 1) {
        const random = Math.floor(Math.random() * (index + 1));
        [indices[index], indices[random]] = [indices[random], indices[index]];
      }
      session.quizRound = { questions: indices.slice(0, 5), index: 0, answered: false, selected: null, correct: 0 };
      session.screen = "quiz";
      cancelSpeech();
      playSfx("tap");
      render({ focusHeading: true });
      scheduleAutoRead();
      return;
    }
    if (action === "quiz-answer") {
      const round = session.quizRound;
      if (!round || round.answered) return;
      const selected = Number(el.dataset.answer);
      const question = quiz[round.questions[round.index]];
      round.selected = selected;
      round.answered = true;
      if (selected === question.answer) {
        round.correct += 1;
        state.quizEggs += 1;
        saveState();
        playSfx("correct");
        launchConfetti(16);
      } else {
        playSfx("retry");
      }
      render({ focusSelector: ".quiz-tip" });
      if (state.readAloud && state.mode === "solo") {
        playVoiceClip(`quiz-tip-${round.questions[round.index]}`, question.tip, "彩蛋解析", { force: true });
      }
      announce(question.tip);
      return;
    }
    if (action === "quiz-next") {
      const round = session.quizRound;
      if (!round || !round.answered) return;
      if (round.index < 4) {
        round.index += 1;
        round.answered = false;
        round.selected = null;
        playSfx("tap");
        render({ focusHeading: true });
        scheduleAutoRead();
      } else {
        session.screen = "quiz-result";
        cancelSpeech();
        playSfx("finish");
        launchConfetti(45);
        render({ focusHeading: true });
        scheduleAutoRead();
      }
      return;
    }
  }

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest("[data-action]") : null;
    if (!target) return;
    handleAction(target.dataset.action, target, event);
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.id === "nickname-input") {
      state.nickname = target.value.slice(0, 10);
      saveState();
    } else if (target.id === "cert-name") {
      state.nickname = target.value.slice(0, 10);
      saveState();
      const preview = document.querySelector(".certificate-name");
      if (preview) preview.textContent = state.nickname.trim() || "小小寻宝员";
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && session.modal) {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key === "Tab" && session.modal) {
      const focusable = Array.from(modalRoot.querySelectorAll("button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex='-1'])")).filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  function init() {
    initAudioElements();
    document.addEventListener("pointerdown", unlockAudio, { capture: true, once: true });
    document.addEventListener("keydown", unlockAudio, { capture: true, once: true });
    applyBodySettings();
    render();
    if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
  }

  init();
})();
