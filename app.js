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
      version: 1,
      started: false,
      nickname: "",
      mode: "solo",
      readAloud: true,
      sound: true,
      reduceMotion: false,
      quizEggs: 0,
      levels: Object.fromEntries(chapters.map((chapter) => [chapter.id, freshLevel()]))
    };
  }

  function hydrateState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    const next = {
      ...base,
      started: Boolean(raw.started),
      nickname: typeof raw.nickname === "string" ? raw.nickname.slice(0, 12) : "",
      mode: raw.mode === "parent" ? "parent" : "solo",
      readAloud: raw.readAloud !== false,
      sound: raw.sound !== false,
      reduceMotion: Boolean(raw.reduceMotion),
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
    modal: null,
    quizRound: null,
    focusSelector: null,
    scrollTarget: null
  };

  let audioContext = null;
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
            <p class="welcome-subtitle">和${MASCOT}一起，找回藏在北京城里的六枚“京彩印记”。</p>
            <div class="welcome-tags" aria-label="游戏特点">
              <span>六站奇遇</span><span>约 15 分钟</span><span>没有倒计时</span><span>错了再想想</span>
            </div>
            <div class="start-panel">
              <div class="mode-picker" role="group" aria-label="选择游玩模式">
                <button class="mode-card ${soloActive ? "is-active" : ""}" type="button" data-action="set-mode" data-mode="solo" aria-pressed="${soloActive}">
                  <span class="mode-card-icon">${window.Art.icon("swift")}</span>
                  <span><strong>我自己来</strong><small>会读题、会给提示，一个人也能闯关</small></span>
                  <i class="radio-mark"></i>
                </button>
                <button class="mode-card ${parentActive ? "is-active" : ""}" type="button" data-action="set-mode" data-mode="parent" aria-pressed="${parentActive}">
                  <span class="mode-card-icon">${window.Art.icon("parent")}</span>
                  <span><strong>一起探秘</strong><small>有家长引导卡，先问再听，不抢答</small></span>
                  <i class="radio-mark"></i>
                </button>
              </div>
              <div class="start-row">
                <label class="name-field">
                  <span>怎么称呼你？<small>选填</small></span>
                  <input id="nickname-input" type="text" maxlength="10" value="${escapeHTML(state.nickname)}" placeholder="小小寻宝员" autocomplete="off" aria-label="你的称呼，选填">
                </label>
                <button class="primary-button primary-button--hero" type="button" data-action="start-game">
                  <span>出发，开始寻宝</span>
                  <b aria-hidden="true">→</b>
                </button>
              </div>
              <p class="privacy-note">不用登录，不收集个人信息 · 进度只保存在这台设备</p>
            </div>
          </div>
          <div class="welcome-visual" aria-hidden="true">
            <div class="hero-sun-ring"></div>
            <div class="welcome-mascot">${window.Art.mascot("hero")}</div>
            ${mascotBubble("第一枚金瓦印，就在红墙黄瓦之间。准备好了吗？", "mascot-bubble--hero")}
            <div class="floating-ticket ticket-one"><b>1</b><span>故宫</span><i>红墙黄瓦</i></div>
            <div class="floating-ticket ticket-two"><b>6</b><span>北京雨燕</span><i>追着风去旅行</i></div>
          </div>
        </div>
        <div class="welcome-strip">
          <div><strong>看</strong><span>观察颜色、形状和方向</span></div>
          <div><strong>想</strong><span>认字、计算，也找证据</span></div>
          <div><strong>做</strong><span>把发现讲给家人听</span></div>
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
              <div class="map-tip"><span>小提示</span>点一站，开始探索；完成上一站，下一站就会发光。</div>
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
              ${mascotBubble(completed ? "六枚印记都亮了！你把北京的故事装进了手账。" : (nextStarted ? "上次的线索还在手账里，我们从停下的地方接着找。" : "今天的寻宝令到啦：先去故宫，找第一枚金瓦印！"), "mascot-bubble--map")}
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
              <span>${state.mode === "solo" ? "题目可以朗读，遇到难题随时请小京燕帮忙。" : "家长引导卡已打开，先问孩子，再一起验证。"}</span>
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
            <div class="intro-scene-note">绘本场景 · 任务中的数量为游戏设定</div>
            <div class="intro-mini-mascot">${window.Art.mascot("intro")}</div>
            ${mascotBubble(chapter.mascotLine, "mascot-bubble--intro")}
          </section>
          <section class="intro-copy">
            <p class="eyebrow"><span></span>${chapter.kicker}</p>
            <h1><span>${chapter.name}</span>${chapter.title}</h1>
            <p class="intro-story">${chapter.intro}</p>
            <div class="task-preview" aria-label="本关三个任务">
              ${chapter.tasks.map((task, index) => `<div><span>${index + 1}</span><strong>${task.label}</strong><small>${task.skill}</small></div>`).join("")}
            </div>
            <div class="intro-actions">
              <button class="primary-button primary-button--chapter" type="button" data-action="begin-chapter">
                <span>${hasProgress ? "接着上次继续" : replay ? "再走一遍这一站" : "接受寻宝任务"}</span><b aria-hidden="true">→</b>
              </button>
              <button class="secondary-button" type="button" data-action="go-map">${window.Art.icon("back")}先回寻宝图</button>
            </div>
            ${state.mode === "parent" ? `
              <div class="parent-intro-card">
                <div class="parent-card-title"><span>${window.Art.icon("parent")}</span><strong>给家长的一句话</strong></div>
                <p>${chapter.parentIntro}</p>
                <small>每题右侧还有“家长引导卡”，默认折叠，不直接露出答案。</small>
              </div>` : `
              <div class="solo-intro-note">
                <span>${window.Art.icon("sound")}</span>
                <p>题目会自动读给你听。遇到难题，点“帮帮我”，${MASCOT}会一步一步给线索。</p>
              </div>`}
            ${replay ? `<p class="replay-note">这一站的宝印已经收进手账，再走一遍会重新体验三个任务，不会丢掉已有印记。</p>` : ""}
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
    const visible = task.hints.slice(0, session.hintLevel);
    if (!visible.length) return "";
    return `<div class="hint-stack" aria-label="已显示的提示" tabindex="-1">
      ${visible.map((hint, index) => `<div class="hint-item"><span>${index === 0 ? "线索" : "方法"}</span><p>${hint}</p></div>`).join("")}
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

  function renderTask() {
    const chapter = getChapter();
    const level = getLevel(chapter.id);
    const task = chapter.tasks[session.step];
    const answered = Boolean(level.completedSteps[session.step]);
    const allGroupsRevealed = task.type !== "groups" || (answered || session.revealedGroups.length === task.groups.length);
    const nextLabel = session.step === chapter.tasks.length - 1 ? "收下这枚宝印" : "带着线索前进";
    const chapterScene = window.Art.scene(chapter.id);
    const currentStage = task.type === "sequence" && session.seqStage === "followup";
    return `
      <div class="page page--task" style="--chapter:${chapter.color};--chapter-accent:${chapter.accent}">
        ${topbar()}
        <main class="task-layout">
          <aside class="task-scene-panel">
            <div class="task-crumb">
              <button class="back-link" type="button" data-action="go-map">${window.Art.icon("back")}寻宝图</button>
              <span>第 ${chapter.order} 站 · ${chapter.name}</span>
            </div>
            <div class="task-scene">${chapterScene}</div>
            <div class="scene-caption"><span>${chapter.kicker}</span><small>绘本场景 · 任务数量为游戏设定</small></div>
            <div class="task-mascot-row">
              <div class="task-mascot">${window.Art.mascot("task")}</div>
              <div class="task-mascot-say">
                <strong>${MASCOT}</strong>
                <p>${answered ? "这一步完成啦，读一读我们找到的线索，再继续向前。" : session.guided ? "别急，答案已经轻轻发光了，由你来点它。" : "先观察，再动脑。需要时，点“帮帮我”。"}</p>
              </div>
            </div>
          </aside>
          <section class="quest-panel" aria-labelledby="task-title">
            <div class="task-progress-row">
              <div class="step-pills" aria-label="本关任务进度">
                ${chapter.tasks.map((item, index) => {
                  const done = level.completedSteps[index];
                  return `<span class="step-pill ${index === session.step ? "is-current" : ""} ${done ? "is-done" : ""}">
                    <b>${done ? "✓" : index + 1}</b><em>${item.label}</em>
                  </span>${index < chapter.tasks.length - 1 ? '<i class="step-line"></i>' : ""}`;
                }).join("")}
              </div>
              <button class="read-button" type="button" data-action="read-current">${window.Art.icon("sound")}<span>读题</span></button>
            </div>
            <div class="task-label-row">
              <span class="task-type-badge">${task.label}</span>
              <span class="task-count">任务 ${session.step + 1} / ${chapter.tasks.length}</span>
            </div>
            <h1 id="task-title">${task.prompt}</h1>
            <p class="task-helper">${task.helper}</p>
            ${renderParentTip(task, chapter)}
            <div class="task-interaction">
              ${task.type === "groups" ? renderGroups(task, answered) : ""}
              ${task.type === "hotspot" ? (task.hotspot === "compass" ? window.Art.compassDiagram() : window.Art.courtyardDiagram()) : ""}
              ${task.visual === "dots15" ? window.Art.dotsFifteen() : ""}
              ${task.type === "sequence" ? renderSequence(task, answered) : ""}
              ${task.type === "choice" || (task.type === "groups" && !answered) ? `
                <div class="options-grid options-grid--${task.options.length} ${!allGroupsRevealed ? "is-waiting" : ""}" role="group" aria-label="选择答案">
                  ${task.options.map((option, index) => renderOptionButton(option, index, task)).join("")}
                </div>` : ""}
              ${task.type === "groups" && answered ? `
                <div class="options-grid options-grid--${task.options.length}" role="group" aria-label="选择答案">
                  ${task.options.map((option, index) => renderOptionButton(option, index, task)).join("")}
                </div>` : ""}
            </div>
            <div class="feedback-region" aria-live="polite">${renderFeedback(task, answered)}</div>
            ${renderHintStack(task)}
            <div class="task-actions">
              ${answered ? `
                <button class="primary-button primary-button--chapter" type="button" data-action="next-task">
                  <span>${nextLabel}</span><b aria-hidden="true">→</b>
                </button>` : `
                <button class="hint-button" type="button" data-action="use-hint" ${session.hintLevel >= 2 ? "disabled" : ""}>
                  <span class="hint-button-icon">?</span>
                  <span><strong>${session.hintLevel >= 2 ? "两条线索都用上啦" : session.hintLevel === 1 ? "再给我一点方法" : "帮帮我"}</strong><small>${session.hintLevel >= 2 ? "回到图和题干里找一找" : "一步一步给线索，不直接报答案"}</small></span>
                </button>`}
            </div>
            ${!answered && task.type === "groups" && !allGroupsRevealed ? `<p class="answer-wait-note">答案在每组线索都点亮后就能选择啦。</p>` : ""}
            ${currentStage && !answered ? `<p class="followup-note">句子里已经有“谁、在哪里、做什么”。接着读懂“风调雨顺”。</p>` : ""}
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
            ${mascotBubble(finishedAll ? "六枚印记全亮啦！你已经是合格的北京小小寻宝员。" : `“${chapter.treasure.name}”已经收进手账。下一站还有新线索在等你！`, "mascot-bubble--reward")}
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
              <span>你完成了 <b>3</b> 个探索任务</span>
              <span>${hintCount ? `请${MASCOT}帮了 <b>${hintCount}</b> 次忙，也很会求助` : "三个任务都靠自己找到了线索"}</span>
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
          <p class="certificate-text">和${MASCOT}一起走过故宫、北京中轴线、长城、天坛、胡同与四合院，也听懂了北京雨燕的远行。你完成了 <b>${stats.tasks}</b> 个探索任务，收集了 <b>六枚京彩印记</b>，愿意先观察、再思考，也懂得把发现讲给家人听。</p>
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
              <div><strong>${completed ? "六站全部点亮" : stats.chaptersDone === 0 ? "第一枚宝印在等你" : `已经点亮 ${stats.chaptersDone} 站`}</strong><small>探索任务 ${stats.tasks}/${TOTAL_TASKS}</small></div>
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
              <div class="growth-card"><span class="growth-icon">${window.Art.icon("compass")}</span><b>${stats.tasks}<small>/${TOTAL_TASKS}</small></b><strong>完成的探索任务</strong><p>观察、识字、计算和表达，一步一步来。</p></div>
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
                <button class="secondary-button" type="button" data-action="go-map">继续寻宝</button>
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
              <p>先问一句，等五秒，再一起找证据。这里把“怎么陪”放在答案旁边，也把节奏放慢一点。</p>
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
                <span><small>孩子独立玩</small><strong>我自己来</strong><p>自动读题、逐级提示、答错不扣星；不显示倒计时和排行榜。</p></span>
                <i>${state.mode === "solo" ? "当前模式" : "切换"}</i>
              </button>
              <button class="parent-mode-card ${state.mode === "parent" ? "is-active" : ""}" type="button" data-action="set-mode" data-mode="parent">
                <span class="parent-mode-icon">${window.Art.icon("parent")}</span>
                <span><small>建议每次 1—2 站</small><strong>一起探秘</strong><p>默认不自动朗读；每题有折叠的“先问—再等—卡住时”引导卡。</p></span>
                <i>${state.mode === "parent" ? "当前模式" : "切换"}</i>
              </button>
            </div>
            <div class="principle-grid">
              <div><span>1</span><strong>先保护思考</strong><p>题目出现后先等 5 秒，不抢答，也不急着纠正。</p></div>
              <div><span>2</span><strong>先肯定观察</strong><p>先说出孩子看对了什么，再一起找缺少的线索。</p></div>
              <div><span>3</span><strong>把结论变表达</strong><p>请孩子用“我发现……因为……”说一句，不要求背原文。</p></div>
            </div>
          </section>

          <section class="parent-section">
            <div class="section-title-row">
              <div><span class="section-no">02</span><h2>六站学习地图</h2></div>
              <p>进度只在这台设备，不排名、不贴能力标签。</p>
            </div>
            <div class="parent-progress-strip">
              <span><b>${stats.chaptersDone}/6</b> 完成站点</span>
              <span><b>${stats.tasks}/${TOTAL_TASKS}</b> 探索任务</span>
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
                      <span class="status-tag ${level.completed ? "is-done" : ""}">${level.completed ? "已完成" : `${doneCount}/3 任务`}</span>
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
              <div><strong>关于答案</strong><p>错选不出现红叉，不扣星，也不公开比较。连续尝试后，系统会圈出关键线索，让孩子亲手完成。</p></div>
              <div><strong>关于事实</strong><p>中轴线、祈年殿和雨燕的数据均有据可查；题目中所有“小铜狮、台阶、灯笼、雨燕数量”都明确是游戏设定。</p></div>
              <div><strong>关于隐私</strong><p>无登录、无广告、无聊天、无上传；昵称选填，所有进度只存本机。打印证书由家长主动操作。</p></div>
              <div><strong>关于节奏</strong><p>建议一次玩 1—2 站，约 8—12 分钟。结束后用饭桌或散步的 2 分钟聊聊“共学任务”就够了。</p></div>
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
              <button class="read-button read-button--large" type="button" data-action="read-current">${window.Art.icon("sound")}<span>读题</span></button>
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
          <div><span>先问</span><strong>把题目换成一个小问题</strong><p>例如：“你从图上看到了哪两种颜色？”不直接报答案。</p></div>
          <div><span>再等</span><strong>给孩子五秒钟</strong><p>允许他先指图、先说关键词，也可以答错后再找线索。</p></div>
          <div><span>后表达</span><strong>把结论说成一句话</strong><p>用“我发现……因为……”收尾，比背知识卡更重要。</p></div>
        </div>
        <div class="guide-modes">
          <div><b>我自己来</b><span>自动读题、逐级提示、答错不扣星；没有倒计时和排行榜。</span></div>
          <div><b>一起探秘</b><span>默认不自动朗读；每题有“家长引导卡”，先问再听。</span></div>
        </div>
        <p class="modal-note">六站约 20—25 分钟，建议每次玩 1—2 站。所有进度只保存在本机，不登录、不上传。</p>`,
        `<button class="primary-button" type="button" data-action="close-modal"><span>知道啦，陪孩子慢慢来</span><b aria-hidden="true">→</b></button>`,
        "parent"
      );
    }
    if (kind === "settings") {
      const rows = [
        { key: "readAloud", title: "自动朗读", desc: "独立模式下自动读题；手动“读题”按钮始终可用。" },
        { key: "sound", title: "提示音效", desc: "答对、盖章和轻触反馈的短音效，默认音量较轻。" },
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
        <div class="voice-status ${speechSupported() ? "is-ok" : "is-warn"}">
          <span>${window.Art.icon(speechSupported() ? "sound" : "mute")}</span>
          <p>${speechSupported() ? "这台设备支持中文朗读。实际音色由系统浏览器决定，若没有中文声音，文字和图画仍可完成全部任务。" : "这台设备或浏览器暂时不支持朗读，文字和图画仍可完成全部任务。"}</p>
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
      <p class="modal-note">知识内容依据公开资料整理；题目中的小铜狮、台阶、灯笼和雨燕数量均为游戏虚构设定，不应当作真实文物统计。</p>`,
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

  function cleanSpeechText(text) {
    return String(text || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/______/g, "什么")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cancelSpeech() {
    window.clearTimeout(speechTimer);
    if (speechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch (error) {
        /* Speech is an enhancement; visual content remains complete. */
      }
    }
  }

  function speakText(text, force = false) {
    if (!speechSupported()) {
      if (force) showToast("这台设备暂时没有朗读功能，文字和图画也能完成游戏。");
      return false;
    }
    if (!force && !state.readAloud) return false;
    const clean = cleanSpeechText(text);
    if (!clean) return false;
    cancelSpeech();
    speechTimer = window.setTimeout(() => {
      try {
        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.lang = "zh-CN";
        utterance.rate = 0.9;
        utterance.pitch = 1.04;
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const chineseVoice = voices.find((voice) => /^zh[-_]CN/i.test(voice.lang)) || voices.find((voice) => /^zh/i.test(voice.lang));
        if (chineseVoice) utterance.voice = chineseVoice;
        window.speechSynthesis.speak(utterance);
      } catch (error) {
        if (force) showToast("朗读暂时没有启动，可以继续看文字完成游戏。");
      }
    }, 45);
    return true;
  }

  function currentReadText() {
    if (session.screen === "map") {
      const next = getNextChapter();
      return next ? `下一站，${next.name}，${next.title}。${next.knowledge}` : "六枚京彩印记已经集齐，可以打开成长证书，或者去玩彩蛋问答。";
    }
    if (session.screen === "chapter-intro") {
      const chapter = getChapter();
      return `${chapter.name}，${chapter.title}。${chapter.intro}${chapter.mascotLine} 点击接受寻宝任务，开始这一站。`;
    }
    if (session.screen === "task") {
      const chapter = getChapter();
      const task = chapter.tasks[session.step];
      const level = getLevel(chapter.id);
      const answered = level.completedSteps[session.step];
      let text = `${task.label}。${task.prompt} ${task.helper} `;
      if (task.type === "hotspot") {
        text += task.hotspot === "compass" ? "请在上方、下方、左方、右方四个位置中选一个。" : "请在院子北面、南面、东面、西面的房屋中选一个。";
      } else if (task.type === "sequence") {
        if (session.seqStage === "followup" || answered) {
          text += `${task.followup.prompt} `;
          task.followup.options.forEach((option, index) => {
            text += `${String.fromCharCode(65 + index)}，${option.label}。`;
          });
        } else {
          text += `请按顺序点选词语：${task.shuffledTokens.join("，")}。`;
        }
      } else {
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

  function readCurrent(force = false) {
    const text = currentReadText();
    if (!text) return;
    if (!state.readAloud && !force) {
      announce("自动朗读已关闭，可以在设置里打开。");
      return;
    }
    speakText(text, force);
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

  function playSfx(name) {
    if (!state.sound) return;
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
  }

  function enterTask(step) {
    const chapter = getChapter();
    const level = getLevel(chapter.id);
    session.screen = "task";
    session.step = step;
    resetTransientTaskState();
    session.hintLevel = Math.min(2, Math.max(0, level.hintsUsed[step] || 0));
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
      speakText(`${task.success} ${task.explanation}`, false);
    }
  }

  function registerWrong({ optionId = null, value = null, title = "", message = "" }) {
    const chapter = getChapter();
    const level = getLevel(chapter.id);
    const task = chapter.tasks[session.step];
    level.attempts[session.step] += 1;
    const attempts = level.attempts[session.step];
    const newHintLevel = Math.min(2, Math.max(session.hintLevel, attempts >= 2 ? 2 : 1));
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
      showToast(mode === "parent" ? "已切换到亲子同行：家长引导卡会出现" : "已切换到我自己来：题目可以自动朗读");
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
      if (!["readAloud", "sound", "reduceMotion"].includes(key)) return;
      state[key] = !state[key];
      saveState();
      applyBodySettings();
      if (key === "readAloud" && !state.readAloud) cancelSpeech();
      renderModal(`[data-action="toggle-setting"][data-setting="${key}"]`);
      playSfx("tap");
      if (key === "readAloud" && state.readAloud) speakText("朗读已经打开。", true);
      announce(`${key === "readAloud" ? "自动朗读" : key === "sound" ? "提示音效" : "减少动效"}${state[key] ? "已打开" : "已关闭"}`);
      return;
    }
    if (action === "confirm-reset") {
      const preserved = {
        nickname: state.nickname,
        mode: state.mode,
        readAloud: state.readAloud,
        sound: state.sound,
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
      if (level.completedSteps[session.step] || session.hintLevel >= 2) return;
      session.hintLevel += 1;
      level.hintsUsed[session.step] = Math.max(level.hintsUsed[session.step], session.hintLevel);
      saveState();
      playSfx("tap");
      const hintText = task.hints[session.hintLevel - 1];
      render({ focusSelector: ".hint-stack" });
      speakText(hintText, state.readAloud);
      announce(`提示${session.hintLevel}：${hintText}`);
      return;
    }
    if (action === "read-current") {
      readCurrent(true);
      return;
    }
    if (action === "read-talk") {
      speakText(getChapter().talkFrame, true);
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
      if (state.readAloud && state.mode === "solo") speakText(question.tip, false);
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
