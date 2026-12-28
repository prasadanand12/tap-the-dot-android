"use strict";

(() => {
  // 1. Grab DOM elements
  const board = document.getElementById("board");
  const toast = document.getElementById("toast");
  const dot = document.getElementById("dot");
  const dotShadow = document.getElementById("dot-shadow");
  const decoy = document.getElementById("decoy");
  const powerup = document.getElementById("powerup");
  const scoreDisplay = document.getElementById("score");
  const bestScoreDisplay = document.getElementById("best-score");
  const timerDisplay = document.getElementById("timer");
  const streakDisplay = document.getElementById("streak");
  const multiplierPill = document.getElementById("multiplier-pill");
  const avgSpeedDisplay = document.getElementById("avg-speed");
  const accuracyDisplay = document.getElementById("accuracy");
  const pauseBtn = document.getElementById("pause-btn");
  const resumeBtn = document.getElementById("resume-btn");
  const pauseOverlay = document.getElementById("pause-overlay");
  const resetBtn = document.getElementById("reset-btn");
  const muteBtn = document.getElementById("mute-btn");
  const muteIconOn = document.getElementById("mute-icon-on");
  const muteIconOff = document.getElementById("mute-icon-off");
  const openOptionsBtn = document.getElementById("open-options-btn");
  const modeStatusBadge = document.getElementById("mode-status-badge");
  const customPanel = document.getElementById("custom-panel");
  const customTimeInput = document.getElementById("custom-time");
  const customSizeInput = document.getElementById("custom-size");
  const customDecoyInput = document.getElementById("custom-decoy");
  const customTimeVal = document.getElementById("custom-time-val");
  const customSizeVal = document.getElementById("custom-size-val");
  const customDecoyVal = document.getElementById("custom-decoy-val");
  const overlay = document.getElementById("overlay");
  const recordBadge = document.getElementById("record-badge");
  const finalAccuracyDisplay = document.getElementById("final-accuracy");
  const finalStreakDisplay = document.getElementById("final-streak");
  const finalAvgSpeedDisplay = document.getElementById("final-avg-speed");
  const finalFastestDisplay = document.getElementById("final-fastest");
  const playAgainBtn = document.getElementById("play-again-btn");
  const shareBtn = document.getElementById("share-btn");
  const hintText = document.getElementById("hint");
  const leaderboardTitle = document.getElementById("leaderboard-title");
  const leaderboardList = document.getElementById("leaderboard-list");
  const clearLbBtn = document.getElementById("clear-lb-btn");
  const achievementsTitle = document.getElementById("achievements-title");
  const achievementsGrid = document.getElementById("achievements-grid");
  const helpBtn = document.getElementById("help-btn");
  const helpModal = document.getElementById("help-modal");
  const closeHelpBtn = document.getElementById("close-help-btn");
  const turnBadge = document.getElementById("turn-badge");
  const overlayTitle = document.getElementById("overlay-title");
  const overlaySubtitle = document.getElementById("overlay-subtitle");
  const summaryPills = document.getElementById("summary-pills");
  const versusSummary = document.getElementById("versus-summary");
  const p1Card = document.getElementById("p1-card");
  const p2Card = document.getElementById("p2-card");
  const p1ScoreDisplay = document.getElementById("p1-score");
  const p2ScoreDisplay = document.getElementById("p2-score");
  const p1MetaDisplay = document.getElementById("p1-meta");
  const p2MetaDisplay = document.getElementById("p2-meta");
  const careerRoundsDisplay = document.getElementById("career-rounds");
  const careerHitsDisplay = document.getElementById("career-hits");
  const careerStreakDisplay = document.getElementById("career-streak");
  const careerFastestDisplay = document.getElementById("career-fastest");
  const resetStatsBtn = document.getElementById("reset-stats-btn");
  const splashScreen = document.getElementById("splash-screen");
  const replayIntroBtn = document.getElementById("replay-intro-btn");
  const introScreen = document.getElementById("intro-screen");
  const gameView = document.getElementById("game-view");
  const introStartBtn = document.getElementById("intro-start-btn");
  const introLbBtn = document.getElementById("intro-lb-btn");
  const introOptionsBtn = document.getElementById("intro-options-btn");
  const introSettingsBtn = document.getElementById("intro-settings-btn");
  const introMeta = document.getElementById("intro-meta");
  const menuBtn = document.getElementById("menu-btn");
  const openSettingsBtn = document.getElementById("open-settings-btn");
  const leaderboardModal = document.getElementById("leaderboard-modal");
  const closeLbModalBtn = document.getElementById("close-lb-modal-btn");
  const modalLbTabs = document.querySelectorAll("[data-lb-mode]");
  const modalLbList = document.getElementById("modal-lb-list");
  const modalClearLbBtn = document.getElementById("modal-clear-lb-btn");
  const lbPlayBtn = document.getElementById("lb-play-btn");
  const optionsModal = document.getElementById("options-modal");
  const closeOptionsModalBtn = document.getElementById("close-options-modal-btn");
  const optModePills = document.querySelectorAll("[data-opt-mode]");
  const optSoloBtn = document.getElementById("opt-solo-btn");
  const optVersusBtn = document.getElementById("opt-versus-btn");
  const optHelpBtn = document.getElementById("opt-help-btn");
  const optStartBtn = document.getElementById("opt-start-btn");
  const settingsModal = document.getElementById("settings-modal");
  const closeSettingsModalBtn = document.getElementById("close-settings-modal-btn");
  const setShrinkInput = document.getElementById("set-shrink");
  const setDecoysInput = document.getElementById("set-decoys");
  const setPowerupsInput = document.getElementById("set-powerups");
  const setThemePills = document.querySelectorAll("[data-theme-key]");
  const setParticlesInput = document.getElementById("set-particles");
  const setShakeInput = document.getElementById("set-shake");
  const setPoptextInput = document.getElementById("set-poptext");
  const setSoundInput = document.getElementById("set-sound");
  const setVolumeInput = document.getElementById("set-volume");
  const setVolumeVal = document.getElementById("set-volume-val");
  const testSoundBtn = document.getElementById("test-sound-btn");

  // 2. Safe storage helpers (guards against malformed JSON or disabled storage)
  function safeGetStorageItem(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSetStorageItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors (e.g., quota exceeded)
    }
  }

  function safeParseJson(raw) {
    if (typeof raw !== "string" || raw.length === 0 || raw.length > 65536) {
      return null;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function clampInt(value, min, max, fallback) {
    const parsed = Number.parseInt(value, 10);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
  }

  // 3. Date-seeded random generator for Daily Challenge mode
  function getTodayDateKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function getTodayShortLabel() {
    return new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }

  function hashStringToSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createSeededRng(seed) {
    let state = seed >>> 0;
    return function nextRandom() {
      state = (state + 0x6d2b79f5) | 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const CUSTOM_STORAGE_KEY = "tap_the_dot_custom_settings";

  function loadCustomSettings() {
    const defaults = { seconds: 30, startSize: 56, decoyPercent: 30 };
    const parsed = safeParseJson(safeGetStorageItem(CUSTOM_STORAGE_KEY));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return defaults;
    return {
      seconds: clampInt(parsed.seconds, 10, 60, defaults.seconds),
      startSize: clampInt(parsed.startSize, 32, 76, defaults.startSize),
      decoyPercent: clampInt(parsed.decoyPercent, 0, 80, defaults.decoyPercent)
    };
  }

  const customSettings = loadCustomSettings();

  // 4. Difficulty, theme, and achievement definitions
  const MODES = Object.freeze({
    easy: {
      label: "Easy",
      seconds: 40,
      startSize: 68,
      minSize: 38,
      autoMoveMs: 0,
      bonusChance: 0.2,
      decoyChance: 0.25,
      powerupChance: 0.16,
      seeded: false
    },
    normal: {
      label: "Normal",
      seconds: 30,
      startSize: 58,
      minSize: 28,
      autoMoveMs: 0,
      bonusChance: 0.16,
      decoyChance: 0.35,
      powerupChance: 0.14,
      seeded: false
    },
    hard: {
      label: "Hard",
      seconds: 20,
      startSize: 48,
      minSize: 24,
      autoMoveMs: 1400,
      bonusChance: 0.14,
      decoyChance: 0.48,
      powerupChance: 0.12,
      seeded: false
    },
    daily: {
      label: "Daily",
      seconds: 30,
      startSize: 56,
      minSize: 26,
      autoMoveMs: 0,
      bonusChance: 0.18,
      decoyChance: 0.35,
      powerupChance: 0.15,
      seeded: true
    },
    custom: {
      label: "Custom",
      seconds: customSettings.seconds,
      startSize: customSettings.startSize,
      minSize: Math.max(22, customSettings.startSize - 20),
      autoMoveMs: 0,
      bonusChance: 0.18,
      decoyChance: customSettings.decoyPercent / 100,
      powerupChance: 0.15,
      seeded: false
    }
  });

  function isValidModeKey(modeKey) {
    return typeof modeKey === "string" && Object.hasOwn(MODES, modeKey);
  }

  function getModeLabel(modeKey) {
    if (!isValidModeKey(modeKey)) return MODES.normal.label;
    if (modeKey === "daily") {
      return "Daily (" + getTodayShortLabel() + ")";
    }
    return MODES[modeKey].label;
  }

  const THEMES = [
    { key: "midnight", label: "Pixel Blue" },
    { key: "neon", label: "Amethyst" },
    { key: "forest", label: "Sage" }
  ];

  const ACHIEVEMENTS = [
    { id: "first_round", icon: "🏁", name: "First Steps", desc: "Finish your first round" },
    { id: "streak_10", icon: "🔥", name: "Streak Master", desc: "Hit 10 dots in a row" },
    { id: "sharpshooter", icon: "🎯", name: "Sharpshooter", desc: "95%+ accuracy (10+ hits)" },
    { id: "gold_hunter", icon: "✨", name: "Gold Rush", desc: "Tap a Golden Bonus Dot" },
    { id: "time_bender", icon: "⏱️", name: "Time Bender", desc: "Grab a +3s Time Boost" },
    { id: "hard_hero", icon: "🏆", name: "Hard Mode Hero", desc: "Score 25+ on Hard mode" },
    { id: "speed_demon", icon: "⚡", name: "Speed Demon", desc: "Tap a dot in under 350ms" },
    { id: "versus_champ", icon: "🤝", name: "Friendly Rival", desc: "Finish a 2P Pass & Play match" }
  ];
  const VALID_ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS.map((item) => item.id));

  const STREAK_THRESHOLD = 5;
  const MAX_LEADERBOARD_ENTRIES = 5;
  const DECOY_SIZE = 48;
  const POWERUP_SIZE = 46;
  const TIME_BOOST_SECONDS = 3;
  const THEME_STORAGE_KEY = "tap_the_dot_theme";
  const ACHIEVEMENTS_STORAGE_KEY = "tap_the_dot_achievements";
  const CAREER_STORAGE_KEY = "tap_the_dot_career_stats";
  const SETTINGS_STORAGE_KEY = "tap_the_dot_settings";

  // 5. Game state
  let currentModeKey = "normal";
  let roundRng = Math.random;
  let themeIndex = loadThemeIndex();
  let unlockedAchievements = loadAchievements();
  let score = 0;
  let bestScore = loadBestScore(currentModeKey);
  let brokeRecordThisRound = false;
  let timeLeft = MODES[currentModeKey].seconds;
  let dotSize = MODES[currentModeKey].startSize;
  let streak = 0;
  let bestStreak = 0;
  let hits = 0;
  let misses = 0;
  let dotAppearedAt = null;
  let pausedAt = null;
  let reactionTimes = [];
  let fastestMs = null;
  let isGolden = false;
  let isPlaying = false;
  let isPaused = false;
  let isGameOver = false;
  let isMuted = false;
  let lastSavedRunId = null;
  let timerId = null;
  let autoMoveId = null;
  let missFlashId = null;
  let shakeTimeoutId = null;
  let toastTimeoutId = null;
  let shareResetTimeoutId = null;
  let audioCtx = null;
  let isVersusMode = false;
  let activePlayer = 1;
  let p1Result = null;
  let p2Result = null;
  let awaitingP2Handoff = false;
  let careerStats = loadCareerStats();
  let confirmResetStats = false;
  let confirmResetStatsTimer = null;
  let modalLbModeKey = "normal";
  let splashHideTimer = null;
  const userSettings = loadUserSettings();

  function syncCustomInputsFromMode() {
    customTimeInput.value = MODES.custom.seconds;
    customSizeInput.value = MODES.custom.startSize;
    customDecoyInput.value = Math.round(MODES.custom.decoyChance * 100);
    customTimeVal.textContent = MODES.custom.seconds + "s";
    customSizeVal.textContent = MODES.custom.startSize + "px";
    customDecoyVal.textContent = Math.round(MODES.custom.decoyChance * 100) + "%";
  }

  function updateCustomModeFromInputs() {
    const seconds = clampInt(customTimeInput.value, 10, 60, 30);
    const startSize = clampInt(customSizeInput.value, 32, 76, 56);
    const decoyPercent = clampInt(customDecoyInput.value, 0, 80, 30);

    MODES.custom.seconds = seconds;
    MODES.custom.startSize = startSize;
    MODES.custom.minSize = Math.max(22, startSize - 20);
    MODES.custom.decoyChance = decoyPercent / 100;

    syncCustomInputsFromMode();
    safeSetStorageItem(
      CUSTOM_STORAGE_KEY,
      JSON.stringify({ seconds, startSize, decoyPercent })
    );

    if (currentModeKey === "custom") {
      resetGame();
    }
  }

  function resetRoundRng() {
    if (MODES[currentModeKey].seeded) {
      roundRng = createSeededRng(hashStringToSeed("tap-the-dot-" + getTodayDateKey()));
    } else {
      roundRng = Math.random;
    }
  }

  // 5a. User Settings & Menu Navigation
  function loadUserSettings() {
    const defaults = {
      shrinkDot: true,
      decoysEnabled: true,
      powerupsEnabled: true,
      particles: true,
      screenShake: true,
      popText: true,
      soundEnabled: true,
      volume: 100
    };
    const parsed = safeParseJson(safeGetStorageItem(SETTINGS_STORAGE_KEY));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return defaults;
    return {
      shrinkDot: parsed.shrinkDot !== false,
      decoysEnabled: parsed.decoysEnabled !== false,
      powerupsEnabled: parsed.powerupsEnabled !== false,
      particles: parsed.particles !== false,
      screenShake: parsed.screenShake !== false,
      popText: parsed.popText !== false,
      soundEnabled: parsed.soundEnabled !== false,
      volume: Number.isFinite(parsed.volume)
        ? Math.min(100, Math.max(0, Math.round(parsed.volume)))
        : 100
    };
  }

  function saveUserSettings() {
    safeSetStorageItem(SETTINGS_STORAGE_KEY, JSON.stringify(userSettings));
  }

  function syncMuteUi() {
    isMuted = !userSettings.soundEnabled || userSettings.volume <= 0;
    muteBtn.classList.toggle("muted", isMuted);
    muteBtn.setAttribute("aria-pressed", String(isMuted));
    muteBtn.setAttribute("title", isMuted ? "Sound: Off" : "Sound: On");
    muteIconOn.classList.toggle("view-hidden", isMuted);
    muteIconOff.classList.toggle("view-hidden", !isMuted);
    setSoundInput.checked = userSettings.soundEnabled;
    setVolumeInput.value = userSettings.volume;
    setVolumeVal.textContent = userSettings.volume + "%";
  }

  function syncSettingsUi() {
    setShrinkInput.checked = userSettings.shrinkDot;
    setDecoysInput.checked = userSettings.decoysEnabled;
    setPowerupsInput.checked = userSettings.powerupsEnabled;
    setParticlesInput.checked = userSettings.particles;
    setShakeInput.checked = userSettings.screenShake;
    setPoptextInput.checked = userSettings.popText;
    syncMuteUi();
    const activeThemeKey = (THEMES[themeIndex] || THEMES[0]).key;
    setThemePills.forEach((p) => p.classList.toggle("active", p.dataset.themeKey === activeThemeKey));
  }

  function updateIntroMeta() {
    const modeLabel = getModeLabel(currentModeKey);
    const matchLabel = isVersusMode ? "2P Pass & Play" : "Solo";
    const themeLabel = (THEMES[themeIndex] || THEMES[0]).label;
    introMeta.textContent = "Mode: " + modeLabel + " · " + matchLabel + " · " + themeLabel;
    modeStatusBadge.textContent = modeLabel + " · " + matchLabel;
  }

  function syncOptionsUi() {
    optModePills.forEach((p) => p.classList.toggle("active", p.dataset.optMode === currentModeKey));
    customPanel.classList.toggle("hidden", currentModeKey !== "custom");
    optSoloBtn.classList.toggle("active", !isVersusMode);
    optVersusBtn.classList.toggle("active", isVersusMode);
  }

  function selectMode(selectedMode) {
    if (!isValidModeKey(selectedMode)) return;
    currentModeKey = selectedMode;
    lastSavedRunId = null;
    customPanel.classList.toggle("hidden", currentModeKey !== "custom");
    syncOptionsUi();
    updateIntroMeta();
    resetGame(false);
  }

  function closeAllModals() {
    helpModal.classList.add("hidden");
    leaderboardModal.classList.add("hidden");
    optionsModal.classList.add("hidden");
    settingsModal.classList.add("hidden");
  }

  function isAnyModalOpen() {
    return (
      !helpModal.classList.contains("hidden") ||
      !leaderboardModal.classList.contains("hidden") ||
      !optionsModal.classList.contains("hidden") ||
      !settingsModal.classList.contains("hidden")
    );
  }

  function showGameView() {
    closeAllModals();
    introScreen.classList.add("view-hidden");
    gameView.classList.remove("view-hidden");
    resetGame(false);
  }

  function showIntroView() {
    closeAllModals();
    if (isPlaying && !isPaused && !isGameOver) {
      togglePause();
    }
    resetGame(false);
    gameView.classList.add("view-hidden");
    introScreen.classList.remove("view-hidden");
    updateIntroMeta();
  }

  function renderModalLeaderboard(modeKey) {
    modalLbModeKey = isValidModeKey(modeKey) ? modeKey : "normal";
    modalLbTabs.forEach((tab) =>
      tab.classList.toggle("active", tab.dataset.lbMode === modalLbModeKey)
    );

    const modeLabel = getModeLabel(modalLbModeKey);
    const entries = loadLeaderboard(modalLbModeKey);
    modalLbList.replaceChildren();

    if (entries.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "lb-empty";
      emptyItem.textContent = "No saved " + modeLabel + " scores yet.";
      modalLbList.appendChild(emptyItem);
      return;
    }

    entries.forEach((entry, index) => {
      const li = document.createElement("li");
      li.className = "lb-row";

      const left = document.createElement("div");
      left.className = "lb-left";

      const rank = document.createElement("span");
      rank.className = "lb-rank";
      rank.textContent = "#" + (index + 1);

      const pts = document.createElement("span");
      pts.className = "lb-score";
      pts.textContent = entry.score + " pts";

      left.appendChild(rank);
      left.appendChild(pts);

      const speedPart = Number.isFinite(entry.avgSpeed) ? " · " + entry.avgSpeed + "ms" : "";
      const meta = document.createElement("span");
      meta.className = "lb-meta";
      meta.textContent = entry.accuracy + "% acc" + speedPart + " · " + entry.when;

      li.appendChild(left);
      li.appendChild(meta);
      modalLbList.appendChild(li);
    });
  }

  // 5b. Career Stats persistence & rendering
  function loadCareerStats() {
    const defaults = { rounds: 0, totalHits: 0, bestStreak: 0, fastestMs: null };
    const parsed = safeParseJson(safeGetStorageItem(CAREER_STORAGE_KEY));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return defaults;
    const rawFastest = parsed.fastestMs === null || parsed.fastestMs === undefined ? null : Number(parsed.fastestMs);
    return {
      rounds: clampInt(parsed.rounds, 0, Number.MAX_SAFE_INTEGER, 0),
      totalHits: clampInt(parsed.totalHits, 0, Number.MAX_SAFE_INTEGER, 0),
      bestStreak: clampInt(parsed.bestStreak, 0, Number.MAX_SAFE_INTEGER, 0),
      fastestMs: rawFastest !== null && Number.isFinite(rawFastest) && rawFastest > 0 ? Math.round(rawFastest) : null
    };
  }

  function saveCareerStats() {
    safeSetStorageItem(CAREER_STORAGE_KEY, JSON.stringify(careerStats));
  }

  function renderCareerStats() {
    careerRoundsDisplay.textContent = careerStats.rounds;
    careerHitsDisplay.textContent = careerStats.totalHits;
    careerStreakDisplay.textContent = careerStats.bestStreak;
    careerFastestDisplay.textContent = formatSpeed(careerStats.fastestMs);
  }

  function recordCareerRound() {
    careerStats.rounds += 1;
    careerStats.totalHits += hits;
    if (bestStreak > careerStats.bestStreak) {
      careerStats.bestStreak = bestStreak;
    }
    if (fastestMs !== null && (careerStats.fastestMs === null || fastestMs < careerStats.fastestMs)) {
      careerStats.fastestMs = fastestMs;
    }
    saveCareerStats();
    renderCareerStats();
  }

  // 5c. Help modal helpers
  function openHelpModal() {
    if (isPlaying && !isPaused && !isGameOver) {
      togglePause();
    }
    helpModal.classList.remove("hidden");
  }

  function closeHelpModal() {
    helpModal.classList.add("hidden");
  }

  function updateTurnBadge() {
    if (!isVersusMode) {
      turnBadge.classList.add("hidden");
      return;
    }
    turnBadge.classList.remove("hidden");
    turnBadge.classList.toggle("p2", activePlayer === 2);
    if (activePlayer === 1) {
      turnBadge.textContent = "Player 1's Turn";
    } else {
      const target = p1Result ? " (Beat " + p1Result.score + ")" : "";
      turnBadge.textContent = "Player 2's Turn" + target;
    }
  }

  function setOverlaySubtitle(prefix, finalScoreVal, modeLabel) {
    const scoreSpan = document.createElement("span");
    scoreSpan.id = "final-score";
    scoreSpan.textContent = String(finalScoreVal);

    const modeSpan = document.createElement("span");
    modeSpan.id = "final-mode";
    modeSpan.textContent = modeLabel;

    overlaySubtitle.replaceChildren(
      document.createTextNode(prefix),
      scoreSpan,
      document.createTextNode(" points on "),
      modeSpan,
      document.createTextNode(".")
    );
  }

  // 6. Reaction speed helpers
  function getAverageSpeedMs() {
    if (reactionTimes.length === 0) return null;
    const total = reactionTimes.reduce((sum, ms) => sum + ms, 0);
    return Math.round(total / reactionTimes.length);
  }

  function formatSpeed(ms) {
    return ms === null ? "--" : ms + "ms";
  }

  // 7. Theme loading and switching
  function loadThemeIndex() {
    const saved = safeGetStorageItem(THEME_STORAGE_KEY);
    const found = THEMES.findIndex((t) => t.key === saved);
    return found >= 0 ? found : 0;
  }

  function applyTheme(index) {
    const theme = THEMES[index] || THEMES[0];
    document.body.dataset.theme = theme.key;
    setThemePills.forEach((p) => p.classList.toggle("active", p.dataset.themeKey === theme.key));
    updateIntroMeta();
    safeSetStorageItem(THEME_STORAGE_KEY, theme.key);
  }

  // 8. Achievements persistence, toast notifications, and rendering
  function loadAchievements() {
    const parsed = safeParseJson(safeGetStorageItem(ACHIEVEMENTS_STORAGE_KEY));
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((id) => typeof id === "string" && VALID_ACHIEVEMENT_IDS.has(id)));
  }

  function saveAchievements() {
    safeSetStorageItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify([...unlockedAchievements]));
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    if (toastTimeoutId !== null) clearTimeout(toastTimeoutId);
    toastTimeoutId = setTimeout(() => {
      toast.classList.remove("visible");
    }, 2400);
  }

  function unlockAchievement(id) {
    if (unlockedAchievements.has(id)) return;
    const ach = ACHIEVEMENTS.find((item) => item.id === id);
    if (!ach) return;

    unlockedAchievements.add(id);
    saveAchievements();
    renderAchievements();
    playAchievementSound();
    showToast(ach.icon + " Unlocked: " + ach.name + "!");
  }

  function renderAchievements() {
    achievementsTitle.textContent =
      "Achievements · " + unlockedAchievements.size + " / " + ACHIEVEMENTS.length;
    achievementsGrid.replaceChildren();

    ACHIEVEMENTS.forEach((ach) => {
      const isUnlocked = unlockedAchievements.has(ach.id);
      const card = document.createElement("div");
      card.className = isUnlocked ? "ach-card unlocked" : "ach-card";

      const icon = document.createElement("span");
      icon.className = "ach-icon";
      icon.textContent = isUnlocked ? ach.icon : "🔒";

      const body = document.createElement("div");
      const name = document.createElement("div");
      name.className = "ach-name";
      name.textContent = ach.name;

      const desc = document.createElement("div");
      desc.className = "ach-desc";
      desc.textContent = ach.desc;

      body.appendChild(name);
      body.appendChild(desc);
      card.appendChild(icon);
      card.appendChild(body);
      achievementsGrid.appendChild(card);
    });
  }

  // 9. Share / Copy Score Card (Clipboard API + Web Share fallback)
  function buildScoreCardText() {
    const modeLabel = getModeLabel(currentModeKey);
    if (isVersusMode && p1Result && p2Result) {
      const outcome =
        p1Result.score > p2Result.score
          ? "Player 1 Wins!"
          : p2Result.score > p1Result.score
            ? "Player 2 Wins!"
            : "It's a Tie!";
      return (
        "🎯 Tap the Dot · 2P Versus (" +
        modeLabel +
        ")\n" +
        outcome +
        "\nP1: " +
        p1Result.score +
        " pts (" +
        p1Result.accuracy +
        "%) vs P2: " +
        p2Result.score +
        " pts (" +
        p2Result.accuracy +
        "%)"
      );
    }
    const acc = getAccuracyPercent();
    const avg = formatSpeed(getAverageSpeedMs());
    const badgeLine = brokeRecordThisRound ? " 🏆 New Best!" : "";
    return (
      "🎯 Tap the Dot · " +
      modeLabel +
      badgeLine +
      "\nScore: " +
      score +
      " pts | Acc: " +
      acc +
      "% | Avg: " +
      avg +
      " | Streak: " +
      bestStreak +
      " 🔥"
    );
  }

  function markScoreCopied(label) {
    shareBtn.textContent = label;
    showToast("📋 Score card copied!");
    if (shareResetTimeoutId !== null) clearTimeout(shareResetTimeoutId);
    shareResetTimeoutId = setTimeout(() => {
      shareBtn.textContent = "Copy Score";
    }, 1800);
  }

  function copyScoreCard() {
    const text = buildScoreCardText();
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard
        .writeText(text)
        .then(() => markScoreCopied("Copied!"))
        .catch(() => tryShareFallback(text));
      return;
    }
    tryShareFallback(text);
  }

  function tryShareFallback(text) {
    if (typeof navigator.share === "function") {
      navigator
        .share({ title: "Tap the Dot Score", text })
        .then(() => showToast("📤 Score card shared!"))
        .catch(() => showToast("Could not copy score card."));
      return;
    }
    showToast("Clipboard unavailable on this device.");
  }

  // 10. Built-in Web Audio synthesizer
  function getAudioContext() {
    if (isMuted) return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = "sine", startOffset = 0, volume = 0.14) {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    const scaledVolume = Math.max(0.002, volume * (userSettings.volume / 100));
    gain.gain.setValueAtTime(scaledVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  function playPopSound(currentStreak) {
    const baseFreq = 420 + Math.min(currentStreak, 20) * 20;
    playTone(baseFreq, 0.09, "triangle", 0, 0.16);
  }

  function playBonusSound() {
    playTone(660, 0.09, "triangle", 0, 0.16);
    playTone(880, 0.14, "triangle", 0.07, 0.18);
  }

  function playPowerupSound() {
    playTone(587.33, 0.08, "sine", 0, 0.14);
    playTone(880, 0.09, "sine", 0.06, 0.15);
    playTone(1174.66, 0.16, "sine", 0.12, 0.14);
  }

  function playMissSound() {
    playTone(170, 0.12, "sawtooth", 0, 0.09);
  }

  function playDecoySound() {
    playTone(150, 0.14, "sawtooth", 0, 0.12);
    playTone(110, 0.18, "sawtooth", 0.08, 0.12);
  }

  function playGameOverSound(isNewRecord) {
    if (isNewRecord) {
      playTone(523.25, 0.12, "triangle", 0, 0.15);
      playTone(659.25, 0.12, "triangle", 0.1, 0.15);
      playTone(783.99, 0.22, "triangle", 0.2, 0.16);
    } else {
      playTone(440, 0.14, "sine", 0, 0.12);
      playTone(330, 0.22, "sine", 0.12, 0.12);
    }
  }

  function playIntroChime() {
    playTone(392.0, 0.14, "sine", 0, 0.12);
    playTone(523.25, 0.16, "triangle", 0.08, 0.14);
    playTone(659.25, 0.22, "triangle", 0.16, 0.14);
    playTone(783.99, 0.28, "sine", 0.24, 0.12);
  }

  function playUiClick() {
    playTone(540, 0.045, "sine", 0, 0.08);
  }

  function playStreakSound() {
    playTone(587.33, 0.08, "triangle", 0, 0.13);
    playTone(783.99, 0.09, "triangle", 0.06, 0.14);
    playTone(1046.5, 0.16, "triangle", 0.12, 0.14);
  }

  function playCountdownTick(secondsLeft) {
    const freq = secondsLeft === 1 ? 880 : 620;
    playTone(freq, 0.055, "sine", 0, 0.09);
  }

  function playAchievementSound() {
    playTone(523.25, 0.09, "triangle", 0, 0.13);
    playTone(659.25, 0.09, "triangle", 0.07, 0.13);
    playTone(783.99, 0.1, "triangle", 0.14, 0.14);
    playTone(1046.5, 0.22, "triangle", 0.21, 0.15);
  }

  function playPauseSound(nowPaused) {
    if (nowPaused) {
      playTone(480, 0.07, "sine", 0, 0.1);
      playTone(340, 0.1, "sine", 0.06, 0.09);
    } else {
      playTone(360, 0.07, "sine", 0, 0.1);
      playTone(520, 0.1, "sine", 0.06, 0.1);
    }
  }

  // 11. Arcade Juice: Particle bursts, floating labels, flash & shake
  function spawnParticles(x, y, colors, count = 8, spread = 52) {
    if (!userSettings.particles) return;
    for (let i = 0; i < count; i += 1) {
      const spark = document.createElement("span");
      spark.className = "particle";

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const distance = spread * (0.55 + Math.random() * 0.65);
      const dx = Math.round(Math.cos(angle) * distance);
      const dy = Math.round(Math.sin(angle) * distance);

      spark.style.left = x + "px";
      spark.style.top = y + "px";
      spark.style.background = colors[i % colors.length];
      spark.style.setProperty("--dx", dx + "px");
      spark.style.setProperty("--dy", dy + "px");

      board.appendChild(spark);
      spark.addEventListener("animationend", () => spark.remove());
    }
  }

  function spawnPopText(x, y, text, variant = "") {
    if (!userSettings.popText) return;
    const pop = document.createElement("span");
    pop.className = variant ? "pop-text " + variant : "pop-text";
    pop.textContent = text;
    pop.style.left = x + "px";
    pop.style.top = y + "px";

    board.appendChild(pop);
    pop.addEventListener("animationend", () => pop.remove());
  }

  function flashBoardRed() {
    if (!userSettings.screenShake) return;
    board.classList.add("miss-flash");
    if (missFlashId !== null) clearTimeout(missFlashId);
    missFlashId = setTimeout(() => board.classList.remove("miss-flash"), 180);
  }

  function triggerBoardShake() {
    if (!userSettings.screenShake) return;
    board.classList.remove("shake");
    void board.offsetWidth;
    board.classList.add("shake");
    if (shakeTimeoutId !== null) clearTimeout(shakeTimeoutId);
    shakeTimeoutId = setTimeout(() => board.classList.remove("shake"), 250);
  }

  // 12. Update streak, speed, and accuracy readouts
  function getAccuracyPercent() {
    const totalClicks = hits + misses;
    if (totalClicks === 0) return 100;
    return Math.round((hits / totalClicks) * 100);
  }

  function renderPrecisionStats() {
    streakDisplay.textContent = streak;
    multiplierPill.classList.toggle("hidden", streak < STREAK_THRESHOLD);
    avgSpeedDisplay.textContent = formatSpeed(getAverageSpeedMs());
    accuracyDisplay.textContent = getAccuracyPercent() + "%";
  }

  // 13. Best Score & Top 5 Leaderboard persistence per mode
  function getModeStorageSuffix(modeKey) {
    const safeMode = isValidModeKey(modeKey) ? modeKey : "normal";
    return safeMode === "daily" ? "daily_" + getTodayDateKey() : safeMode;
  }

  function getBestKey(modeKey) {
    return "tap_the_dot_best_" + getModeStorageSuffix(modeKey);
  }

  function getLeaderboardKey(modeKey) {
    return "tap_the_dot_lb_" + getModeStorageSuffix(modeKey);
  }

  function loadBestScore(modeKey) {
    const saved = safeGetStorageItem(getBestKey(modeKey));
    const parsed = Number.parseInt(saved, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }

  function saveBestScore(modeKey, value) {
    const safeValue = clampInt(value, 0, Number.MAX_SAFE_INTEGER, 0);
    safeSetStorageItem(getBestKey(modeKey), String(safeValue));
  }

  function sanitizeLeaderboardEntry(entry) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
    const id = Number(entry.id);
    const entryScore = Number.parseInt(entry.score, 10);
    const acc = Number.parseInt(entry.accuracy, 10);
    const streakVal = Number.parseInt(entry.bestStreak, 10);
    const avg = entry.avgSpeed === null || entry.avgSpeed === undefined ? null : Number(entry.avgSpeed);
    const when = typeof entry.when === "string" ? entry.when.slice(0, 32) : "";
    if (!Number.isFinite(id) || !Number.isFinite(entryScore) || entryScore <= 0) return null;
    return {
      id,
      score: entryScore,
      accuracy: Number.isFinite(acc) ? Math.min(100, Math.max(0, acc)) : 0,
      bestStreak: Number.isFinite(streakVal) && streakVal >= 0 ? streakVal : 0,
      avgSpeed: avg !== null && Number.isFinite(avg) && avg > 0 ? Math.round(avg) : null,
      when
    };
  }

  function loadLeaderboard(modeKey) {
    const parsed = safeParseJson(safeGetStorageItem(getLeaderboardKey(modeKey)));
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(sanitizeLeaderboardEntry)
      .filter((item) => item !== null)
      .slice(0, MAX_LEADERBOARD_ENTRIES);
  }

  function saveLeaderboard(modeKey, entries) {
    safeSetStorageItem(getLeaderboardKey(modeKey), JSON.stringify(entries.slice(0, MAX_LEADERBOARD_ENTRIES)));
  }

  function recordRunToLeaderboard() {
    if (score <= 0) return;

    const now = new Date();
    const timestamp = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const runId = Date.now();
    const entry = {
      id: runId,
      score,
      accuracy: getAccuracyPercent(),
      bestStreak,
      avgSpeed: getAverageSpeedMs(),
      when: timestamp
    };

    const entries = loadLeaderboard(currentModeKey);
    entries.push(entry);
    entries.sort((a, b) => b.score - a.score || b.accuracy - a.accuracy);
    const topFive = entries.slice(0, MAX_LEADERBOARD_ENTRIES);

    lastSavedRunId = runId;
    saveLeaderboard(currentModeKey, topFive);
    renderLeaderboard();
  }

  function renderLeaderboard() {
    const modeLabel = getModeLabel(currentModeKey);
    leaderboardTitle.textContent = "Top 5 · " + modeLabel;

    const entries = loadLeaderboard(currentModeKey);
    leaderboardList.replaceChildren();

    if (entries.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "lb-empty";
      emptyItem.textContent = "Finish a round to save your first " + modeLabel + " score.";
      leaderboardList.appendChild(emptyItem);
      return;
    }

    entries.forEach((entry, index) => {
      const li = document.createElement("li");
      li.className = entry.id === lastSavedRunId ? "lb-row recent" : "lb-row";

      const left = document.createElement("div");
      left.className = "lb-left";

      const rank = document.createElement("span");
      rank.className = "lb-rank";
      rank.textContent = "#" + (index + 1);

      const pts = document.createElement("span");
      pts.className = "lb-score";
      pts.textContent = entry.score + " pts";

      left.appendChild(rank);
      left.appendChild(pts);

      const speedPart = Number.isFinite(entry.avgSpeed) ? " · " + entry.avgSpeed + "ms" : "";
      const meta = document.createElement("span");
      meta.className = "lb-meta";
      meta.textContent = entry.accuracy + "% acc" + speedPart + " · " + entry.when;

      li.appendChild(left);
      li.appendChild(meta);
      leaderboardList.appendChild(li);
    });
  }

  // 14. Shrink the dot based on hits in the current mode
  function updateDotSize() {
    const mode = MODES[currentModeKey];
    dotSize = userSettings.shrinkDot
      ? Math.max(mode.minSize, mode.startSize - Math.floor(hits / 2) * 2)
      : mode.startSize;
    dot.style.width = dotSize + "px";
    dot.style.height = dotSize + "px";
  }

  // 15. Decide whether the next dot is a Golden Bonus Dot
  function setGoldenState(golden) {
    isGolden = golden;
    dot.classList.toggle("golden", isGolden);
    dot.setAttribute("aria-label", isGolden ? "Golden bonus dot worth 3 base points" : "Target dot");
  }

  // 16. Helper to place an extra circle without overlapping existing ones
  function findOpenSpot(size, obstacles) {
    const padding = 12;
    const maxX = Math.max(padding, board.clientWidth - size - padding);
    const maxY = Math.max(padding, board.clientHeight - size - padding);

    for (let attempt = 0; attempt < 18; attempt += 1) {
      const x = Math.floor(roundRng() * (maxX - padding + 1)) + padding;
      const y = Math.floor(roundRng() * (maxY - padding + 1)) + padding;
      const cx = x + size / 2;
      const cy = y + size / 2;

      const overlaps = obstacles.some((obs) => {
        const minGap = (size + obs.size) / 2 + 16;
        return Math.hypot(cx - obs.cx, cy - obs.cy) < minGap;
      });

      if (!overlaps) {
        return { x, y, cx, cy, size };
      }
    }
    return null;
  }

  function hideExtras() {
    decoy.classList.add("hidden");
    powerup.classList.add("hidden");
  }

  function maybeSpawnExtras(dotX, dotY) {
    if (!isPlaying || isPaused || isGameOver) {
      hideExtras();
      return;
    }

    const mode = MODES[currentModeKey];
    const obstacles = [{ cx: dotX + dotSize / 2, cy: dotY + dotSize / 2, size: dotSize }];

    if (userSettings.decoysEnabled && roundRng() < mode.decoyChance) {
      const spot = findOpenSpot(DECOY_SIZE, obstacles);
      if (spot) {
        decoy.style.left = spot.x + "px";
        decoy.style.top = spot.y + "px";
        decoy.classList.remove("hidden");
        obstacles.push(spot);
      } else {
        decoy.classList.add("hidden");
      }
    } else {
      decoy.classList.add("hidden");
    }

    if (userSettings.powerupsEnabled && roundRng() < mode.powerupChance) {
      const spot = findOpenSpot(POWERUP_SIZE, obstacles);
      if (spot) {
        powerup.style.left = spot.x + "px";
        powerup.style.top = spot.y + "px";
        powerup.classList.remove("hidden");
      } else {
        powerup.classList.add("hidden");
      }
    } else {
      powerup.classList.add("hidden");
    }
  }

  // 17. Auto-move timer for Hard mode
  function clearAutoMove() {
    if (autoMoveId !== null) {
      clearTimeout(autoMoveId);
      autoMoveId = null;
    }
  }

  function scheduleAutoMove() {
    clearAutoMove();
    const autoMoveMs = MODES[currentModeKey].autoMoveMs;
    if (autoMoveMs > 0 && isPlaying && !isPaused && !isGameOver) {
      autoMoveId = setTimeout(() => {
        setGoldenState(roundRng() < MODES[currentModeKey].bonusChance);
        moveDot();
        scheduleAutoMove();
      }, autoMoveMs);
    }
  }

  // 18. Cast shadow, motion-capture trail, and squash-and-stretch hop
  function syncDotShadow(x, y) {
    const shadowW = Math.max(24, Math.round(dotSize * 0.86));
    const shadowX = Math.round(x + (dotSize - shadowW) / 2);
    const shadowY = Math.round(y + dotSize - 3);
    dotShadow.style.width = shadowW + "px";
    dotShadow.style.left = shadowX + "px";
    dotShadow.style.top = shadowY + "px";
  }

  function spawnMotionTrail(fromX, fromY, toX, toY) {
    if (!userSettings.particles) return;
    const dist = Math.hypot(toX - fromX, toY - fromY);
    if (dist < 24) return;

    const steps = [0.22, 0.48, 0.74];
    steps.forEach((t, idx) => {
      const ghost = document.createElement("span");
      ghost.className = isGolden ? "dot-trail golden" : "dot-trail";
      const gx = fromX + (toX - fromX) * t;
      const gy = fromY + (toY - fromY) * t;
      ghost.style.width = dotSize + "px";
      ghost.style.height = dotSize + "px";
      ghost.style.left = Math.round(gx) + "px";
      ghost.style.top = Math.round(gy) + "px";
      ghost.style.setProperty("--trail-opacity", String((0.16 + idx * 0.1).toFixed(2)));
      ghost.style.setProperty("--trail-scale", String((0.68 + idx * 0.1).toFixed(2)));
      board.appendChild(ghost);
      ghost.addEventListener("animationend", () => ghost.remove());
    });
  }

  function triggerDotHop() {
    dot.classList.remove("dot-hop");
    dotShadow.classList.remove("shadow-hop");
    void dot.offsetWidth;
    dot.classList.add("dot-hop");
    dotShadow.classList.add("shadow-hop");
  }

  function moveDot() {
    const prevX = parseFloat(dot.style.left);
    const prevY = parseFloat(dot.style.top);
    const padding = 14;
    const maxX = Math.max(padding, board.clientWidth - dotSize - padding);
    const maxY = Math.max(padding, board.clientHeight - dotSize - padding - 10);

    const randomX = Math.floor(roundRng() * (maxX - padding + 1)) + padding;
    const randomY = Math.floor(roundRng() * (maxY - padding + 1)) + padding;

    if (Number.isFinite(prevX) && Number.isFinite(prevY)) {
      spawnMotionTrail(prevX, prevY, randomX, randomY);
    }

    dot.style.left = randomX + "px";
    dot.style.top = randomY + "px";
    syncDotShadow(randomX, randomY);
    triggerDotHop();
    dotAppearedAt = performance.now();
    maybeSpawnExtras(randomX, randomY);
  }

  function centerDot() {
    const centerX = Math.max(0, Math.floor((board.clientWidth - dotSize) / 2));
    const centerY = Math.max(0, Math.floor((board.clientHeight - dotSize) / 2));

    dot.style.left = centerX + "px";
    dot.style.top = centerY + "px";
    syncDotShadow(centerX, centerY);
  }

  function renderTimer() {
    timerDisplay.textContent = timeLeft + "s";
    timerDisplay.classList.toggle("urgent", timeLeft <= 5 && timeLeft > 0);
  }

  function startTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
    }

    isPlaying = true;
    pauseBtn.disabled = false;
    hintText.textContent =
      currentModeKey === "daily"
        ? "Daily Challenge (" + getTodayShortLabel() + "): same dot sequence every run today!"
        : "Tap fast to bring your Avg reaction speed down!";

    timerId = setInterval(() => {
      timeLeft -= 1;
      renderTimer();

      if (timeLeft <= 0) {
        endGame();
      } else if (timeLeft <= 5) {
        playCountdownTick(timeLeft);
      }
    }, 1000);
  }

  function togglePause() {
    if (!isPlaying || isGameOver) return;

    if (!isPaused) {
      isPaused = true;
      pausedAt = performance.now();
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
      clearAutoMove();
      dot.disabled = true;
      pauseBtn.textContent = "Resume";
      pauseOverlay.classList.remove("hidden");
      playPauseSound(true);
      hintText.textContent = "Game paused—tap Resume when you're ready.";
    } else {
      isPaused = false;
      if (pausedAt !== null && dotAppearedAt !== null) {
        dotAppearedAt += performance.now() - pausedAt;
      }
      pausedAt = null;
      dot.disabled = false;
      pauseBtn.textContent = "Pause";
      pauseOverlay.classList.add("hidden");
      playPauseSound(false);
      startTimer();
      scheduleAutoMove();
    }
  }

  function endGame() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    clearAutoMove();
    hideExtras();

    isPlaying = false;
    isPaused = false;
    isGameOver = true;
    dot.disabled = true;
    pauseBtn.disabled = true;
    pauseBtn.textContent = "Pause";
    pauseOverlay.classList.add("hidden");
    shareBtn.textContent = "Copy Score";

    const finalAcc = getAccuracyPercent();
    const finalAvg = getAverageSpeedMs();
    const modeLabel = getModeLabel(currentModeKey);
    recordCareerRound();

    unlockAchievement("first_round");
    if (finalAcc >= 95 && hits >= 10) {
      unlockAchievement("sharpshooter");
    }
    if (currentModeKey === "hard" && score >= 25) {
      unlockAchievement("hard_hero");
    }

    if (isVersusMode) {
      const snapshot = {
        score,
        accuracy: finalAcc,
        bestStreak,
        avgSpeed: finalAvg,
        fastestMs
      };

      if (activePlayer === 1) {
        p1Result = snapshot;
        awaitingP2Handoff = true;
        overlayTitle.textContent = "Player 1 Finished!";
        setOverlaySubtitle("Player 1 scored ", score, modeLabel);
        recordBadge.classList.add("hidden");
        versusSummary.classList.add("hidden");
        summaryPills.classList.remove("hidden");
        finalAccuracyDisplay.textContent = finalAcc + "%";
        finalStreakDisplay.textContent = bestStreak;
        finalAvgSpeedDisplay.textContent = formatSpeed(finalAvg);
        finalFastestDisplay.textContent = formatSpeed(fastestMs);
        playAgainBtn.textContent = "Start Player 2";
        shareBtn.classList.add("hidden");
        overlay.classList.remove("hidden");
        hintText.textContent = "Hand the device to Player 2 and press Start Player 2!";
        playGameOverSound(false);
        return;
      }

      p2Result = snapshot;
      awaitingP2Handoff = false;
      const p1Won = p1Result.score > p2Result.score;
      const p2Won = p2Result.score > p1Result.score;
      overlayTitle.textContent = p1Won
        ? "🏆 Player 1 Wins!"
        : p2Won
          ? "🏆 Player 2 Wins!"
          : "🤝 It's a Tie!";
      overlaySubtitle.textContent = modeLabel + " · 2P Pass & Play Result";
      recordBadge.classList.add("hidden");
      summaryPills.classList.add("hidden");
      versusSummary.classList.remove("hidden");
      p1Card.classList.toggle("winner", p1Won);
      p2Card.classList.toggle("winner", p2Won);
      p1ScoreDisplay.textContent = p1Result.score + " pts";
      p2ScoreDisplay.textContent = p2Result.score + " pts";
      p1MetaDisplay.textContent = p1Result.accuracy + "% · " + formatSpeed(p1Result.avgSpeed);
      p2MetaDisplay.textContent = p2Result.accuracy + "% · " + formatSpeed(p2Result.avgSpeed);
      playAgainBtn.textContent = "Rematch";
      shareBtn.classList.remove("hidden");
      overlay.classList.remove("hidden");
      hintText.textContent = "Great match! Press Rematch or Copy Score to share.";

      spawnParticles(
        board.clientWidth / 2,
        board.clientHeight / 2,
        ["#fbbf24", "#38bdf8", "#34d399", "#fb7185"],
        18,
        95
      );
      unlockAchievement("versus_champ");
      playGameOverSound(true);
      return;
    }

    overlayTitle.textContent = "Time's Up!";
    setOverlaySubtitle("You scored ", score, modeLabel);
    versusSummary.classList.add("hidden");
    summaryPills.classList.remove("hidden");
    finalAccuracyDisplay.textContent = finalAcc + "%";
    finalStreakDisplay.textContent = bestStreak;
    finalAvgSpeedDisplay.textContent = formatSpeed(finalAvg);
    finalFastestDisplay.textContent = formatSpeed(fastestMs);
    recordBadge.classList.toggle("hidden", !brokeRecordThisRound);
    playAgainBtn.textContent = "Play Again";
    shareBtn.classList.remove("hidden");
    overlay.classList.remove("hidden");
    hintText.textContent = "Round complete! Copy your score card to challenge a friend.";

    if (brokeRecordThisRound) {
      spawnParticles(
        board.clientWidth / 2,
        board.clientHeight / 2,
        ["#fbbf24", "#38bdf8", "#34d399", "#fb7185"],
        18,
        95
      );
    }

    recordRunToLeaderboard();
    playGameOverSound(brokeRecordThisRound);
  }

  function resetGame(keepVersusTurn = false) {
    if (!keepVersusTurn) {
      activePlayer = 1;
      p1Result = null;
      p2Result = null;
      awaitingP2Handoff = false;
    }
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    clearAutoMove();
    if (missFlashId !== null) {
      clearTimeout(missFlashId);
      missFlashId = null;
    }
    if (shakeTimeoutId !== null) {
      clearTimeout(shakeTimeoutId);
      shakeTimeoutId = null;
    }

    resetRoundRng();
    const mode = MODES[currentModeKey];
    score = 0;
    bestScore = loadBestScore(currentModeKey);
    brokeRecordThisRound = false;
    timeLeft = mode.seconds;
    streak = 0;
    bestStreak = 0;
    hits = 0;
    misses = 0;
    dotAppearedAt = null;
    pausedAt = null;
    reactionTimes = [];
    fastestMs = null;
    isPlaying = false;
    isPaused = false;
    isGameOver = false;

    scoreDisplay.textContent = score;
    bestScoreDisplay.textContent = bestScore;
    renderPrecisionStats();
    setGoldenState(false);
    hideExtras();
    updateDotSize();
    renderTimer();
    renderLeaderboard();
    updateIntroMeta();

    dot.disabled = false;
    pauseBtn.disabled = true;
    pauseBtn.textContent = "Pause";
    pauseOverlay.classList.add("hidden");
    board.classList.remove("miss-flash", "shake");
    recordBadge.classList.add("hidden");
    overlay.classList.add("hidden");
    board.querySelectorAll(".pop-text, .particle, .dot-trail").forEach((el) => el.remove());

    updateTurnBadge();
    if (isVersusMode) {
      hintText.textContent =
        activePlayer === 1
          ? "2P Pass & Play: Player 1 goes first—tap the dot to begin!"
          : "Player 2's turn—beat " + (p1Result ? p1Result.score : 0) + " points to win!";
    } else if (currentModeKey === "daily") {
      hintText.textContent = "Daily Challenge (" + getTodayShortLabel() + "): tap to play today's fixed pattern!";
    } else if (currentModeKey === "custom") {
      hintText.textContent = "Custom Mode: tweak the sliders in Options anytime, then tap the dot!";
    } else {
      hintText.textContent = "Tap the dot to start! Tap ? anytime for rules.";
    }
    centerDot();
  }

  // 19. Gameplay handlers
  dot.addEventListener("click", (event) => {
    event.stopPropagation();
    if (isGameOver || isPaused) return;

    if (!isPlaying) {
      resetRoundRng();
      startTimer();
    } else if (dotAppearedAt !== null) {
      const reactionMs = Math.max(1, Math.round(performance.now() - dotAppearedAt));
      reactionTimes.push(reactionMs);
      if (fastestMs === null || reactionMs < fastestMs) {
        fastestMs = reactionMs;
      }
      if (reactionMs < 350) {
        unlockAchievement("speed_demon");
      }
    }

    hits += 1;
    streak += 1;
    if (streak > bestStreak) {
      bestStreak = streak;
    }
    if (streak >= 10) {
      unlockAchievement("streak_10");
    }

    const multiplier = streak >= STREAK_THRESHOLD ? 2 : 1;
    const basePoints = isGolden ? 3 : 1;
    const points = basePoints * multiplier;

    const centerX = (parseFloat(dot.style.left) || 0) + dotSize / 2;
    const centerY = (parseFloat(dot.style.top) || 0) + dotSize / 2;
    const popVariant = isGolden ? "bonus" : multiplier > 1 ? "multiplier" : "";
    const popLabel = isGolden ? "+" + points + "!" : "+" + points;
    spawnPopText(centerX, centerY, popLabel, popVariant);

    if (isGolden) {
      spawnParticles(centerX, centerY, ["#fbbf24", "#fef08a", "#ffffff"], 14, 68);
      unlockAchievement("gold_hunter");
      playBonusSound();
    } else {
      const sparkColors =
        multiplier > 1 ? ["#34d399", "#fef08a", "#ffffff"] : ["var(--dot-light)", "#fef08a"];
      spawnParticles(centerX, centerY, sparkColors, 8, 48);
      if (streak > 0 && streak % STREAK_THRESHOLD === 0) {
        playStreakSound();
      } else {
        playPopSound(streak);
      }
    }

    score += points;
    scoreDisplay.textContent = score;
    renderPrecisionStats();

    if (!isVersusMode && score > bestScore) {
      bestScore = score;
      brokeRecordThisRound = true;
      bestScoreDisplay.textContent = bestScore;
      saveBestScore(currentModeKey, bestScore);
    }

    updateDotSize();
    setGoldenState(roundRng() < MODES[currentModeKey].bonusChance);
    moveDot();
    scheduleAutoMove();
  });

  powerup.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!isPlaying || isPaused || isGameOver) return;

    timeLeft += TIME_BOOST_SECONDS;
    renderTimer();
    playPowerupSound();
    unlockAchievement("time_bender");

    const centerX = (parseFloat(powerup.style.left) || 0) + POWERUP_SIZE / 2;
    const centerY = (parseFloat(powerup.style.top) || 0) + POWERUP_SIZE / 2;
    spawnParticles(centerX, centerY, ["#38bdf8", "#67e8f9", "#e0f2fe"], 12, 60);
    spawnPopText(centerX, centerY, "+" + TIME_BOOST_SECONDS + "s!", "time-boost");
    powerup.classList.add("hidden");
  });

  decoy.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!isPlaying || isPaused || isGameOver) return;

    misses += 1;
    streak = 0;
    score = Math.max(0, score - 2);
    scoreDisplay.textContent = score;
    renderPrecisionStats();
    playDecoySound();
    flashBoardRed();
    triggerBoardShake();

    const centerX = (parseFloat(decoy.style.left) || 0) + DECOY_SIZE / 2;
    const centerY = (parseFloat(decoy.style.top) || 0) + DECOY_SIZE / 2;
    spawnParticles(centerX, centerY, ["#ef4444", "#fca5a5", "#94a3b8"], 10, 52);
    spawnPopText(centerX, centerY, "-2!", "miss");
    decoy.classList.add("hidden");
  });

  board.addEventListener("click", (event) => {
    if (!isPlaying || isPaused || isGameOver || event.target !== board) return;

    misses += 1;
    streak = 0;
    renderPrecisionStats();
    playMissSound();
    flashBoardRed();

    const rect = board.getBoundingClientRect();
    spawnPopText(event.clientX - rect.left, event.clientY - rect.top, "Miss", "miss");
  });

  // 20. Controls, Modals, and Lifecycle Listeners
  customTimeInput.addEventListener("input", updateCustomModeFromInputs);
  customSizeInput.addEventListener("input", updateCustomModeFromInputs);
  customDecoyInput.addEventListener("input", updateCustomModeFromInputs);

  clearLbBtn.addEventListener("click", () => {
    lastSavedRunId = null;
    saveLeaderboard(currentModeKey, []);
    saveBestScore(currentModeKey, 0);
    bestScore = 0;
    bestScoreDisplay.textContent = "0";
    renderLeaderboard();
  });

  muteBtn.addEventListener("click", () => {
    userSettings.soundEnabled = !userSettings.soundEnabled;
    if (userSettings.soundEnabled && userSettings.volume === 0) {
      userSettings.volume = 100;
    }
    saveUserSettings();
    syncMuteUi();
  });

  pauseBtn.addEventListener("click", togglePause);
  resumeBtn.addEventListener("click", togglePause);
  resetBtn.addEventListener("click", () => resetGame(false));
  playAgainBtn.addEventListener("click", () => {
    if (isVersusMode && awaitingP2Handoff) {
      activePlayer = 2;
      awaitingP2Handoff = false;
      resetGame(true);
    } else {
      resetGame(false);
    }
  });
  shareBtn.addEventListener("click", copyScoreCard);

  function setVersusMode(enabled) {
    isVersusMode = enabled;
    syncOptionsUi();
    updateIntroMeta();
    resetGame(false);
  }

  helpBtn.addEventListener("click", openHelpModal);
  closeHelpBtn.addEventListener("click", closeHelpModal);
  helpModal.addEventListener("click", (event) => {
    if (event.target === helpModal) closeHelpModal();
  });

  resetStatsBtn.addEventListener("click", () => {
    if (!confirmResetStats) {
      confirmResetStats = true;
      resetStatsBtn.textContent = "Confirm?";
      resetStatsBtn.classList.add("confirming");
      if (confirmResetStatsTimer !== null) clearTimeout(confirmResetStatsTimer);
      confirmResetStatsTimer = setTimeout(() => {
        confirmResetStats = false;
        resetStatsBtn.textContent = "Reset Stats";
        resetStatsBtn.classList.remove("confirming");
      }, 3000);
      return;
    }

    confirmResetStats = false;
    if (confirmResetStatsTimer !== null) clearTimeout(confirmResetStatsTimer);
    resetStatsBtn.textContent = "Reset Stats";
    resetStatsBtn.classList.remove("confirming");
    careerStats = { rounds: 0, totalHits: 0, bestStreak: 0, fastestMs: null };
    saveCareerStats();
    renderCareerStats();
    showToast("Career stats reset.");
  });

  function dismissSplash() {
    if (splashScreen.classList.contains("hidden") || splashScreen.classList.contains("fade-out")) {
      return;
    }
    playIntroChime();
    splashScreen.classList.add("fade-out");
    introScreen.classList.remove("menu-enter");
    void introScreen.offsetWidth;
    introScreen.classList.add("menu-enter");

    if (splashHideTimer !== null) clearTimeout(splashHideTimer);
    splashHideTimer = setTimeout(() => {
      splashScreen.classList.add("hidden");
      splashScreen.classList.remove("fade-out");
    }, 460);
  }

  function playSplashIntro() {
    if (splashHideTimer !== null) clearTimeout(splashHideTimer);

    splashScreen.classList.remove("hidden", "fade-out");
    const animatedNodes = splashScreen.querySelectorAll(
      ".splash-ripple, .splash-logo-box, .splash-dot-actor, .splash-dot-shadow, .splash-title, .splash-tagline, .splash-skip"
    );
    animatedNodes.forEach((node) => {
      node.style.animation = "none";
      void node.offsetWidth;
      node.style.animation = "";
    });
  }

  splashScreen.addEventListener("click", dismissSplash);
  splashScreen.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " " || event.key === "Escape") {
      dismissSplash();
    }
  });
  replayIntroBtn.addEventListener("click", () => {
    playUiClick();
    playSplashIntro();
  });

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;
    if (
      btn.id === "dot" ||
      btn.id === "decoy" ||
      btn.id === "powerup" ||
      btn.id === "pause-btn" ||
      btn.id === "resume-btn" ||
      btn.id === "test-sound-btn" ||
      btn.id === "replay-intro-btn"
    ) {
      return;
    }
    playUiClick();
  });

  introStartBtn.addEventListener("click", showGameView);
  menuBtn.addEventListener("click", showIntroView);

  introLbBtn.addEventListener("click", () => {
    renderModalLeaderboard(currentModeKey);
    leaderboardModal.classList.remove("hidden");
  });
  closeLbModalBtn.addEventListener("click", () => leaderboardModal.classList.add("hidden"));
  leaderboardModal.addEventListener("click", (event) => {
    if (event.target === leaderboardModal) leaderboardModal.classList.add("hidden");
  });
  modalLbTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderModalLeaderboard(tab.dataset.lbMode));
  });
  modalClearLbBtn.addEventListener("click", () => {
    lastSavedRunId = null;
    saveLeaderboard(modalLbModeKey, []);
    saveBestScore(modalLbModeKey, 0);
    if (modalLbModeKey === currentModeKey) {
      bestScore = 0;
      bestScoreDisplay.textContent = "0";
      renderLeaderboard();
    }
    renderModalLeaderboard(modalLbModeKey);
  });
  lbPlayBtn.addEventListener("click", () => {
    selectMode(modalLbModeKey);
    showGameView();
  });

  function openOptionsModal() {
    if (isPlaying && !isPaused && !isGameOver) {
      togglePause();
    }
    syncOptionsUi();
    const inGame = !gameView.classList.contains("view-hidden");
    optStartBtn.textContent = inGame ? "Back to Game" : "Start Game";
    optionsModal.classList.remove("hidden");
  }

  introOptionsBtn.addEventListener("click", openOptionsModal);
  openOptionsBtn.addEventListener("click", openOptionsModal);
  closeOptionsModalBtn.addEventListener("click", () => optionsModal.classList.add("hidden"));
  optionsModal.addEventListener("click", (event) => {
    if (event.target === optionsModal) optionsModal.classList.add("hidden");
  });
  optModePills.forEach((pill) => {
    pill.addEventListener("click", () => selectMode(pill.dataset.optMode));
  });
  optSoloBtn.addEventListener("click", () => setVersusMode(false));
  optVersusBtn.addEventListener("click", () => setVersusMode(true));
  optHelpBtn.addEventListener("click", () => {
    optionsModal.classList.add("hidden");
    openHelpModal();
  });
  optStartBtn.addEventListener("click", () => {
    if (gameView.classList.contains("view-hidden")) {
      showGameView();
    } else {
      optionsModal.classList.add("hidden");
    }
  });

  function openSettingsModal() {
    if (isPlaying && !isPaused && !isGameOver) {
      togglePause();
    }
    syncSettingsUi();
    settingsModal.classList.remove("hidden");
  }

  introSettingsBtn.addEventListener("click", openSettingsModal);
  openSettingsBtn.addEventListener("click", openSettingsModal);
  closeSettingsModalBtn.addEventListener("click", () => settingsModal.classList.add("hidden"));
  settingsModal.addEventListener("click", (event) => {
    if (event.target === settingsModal) settingsModal.classList.add("hidden");
  });

  setShrinkInput.addEventListener("change", () => {
    userSettings.shrinkDot = setShrinkInput.checked;
    saveUserSettings();
    updateDotSize();
  });
  setDecoysInput.addEventListener("change", () => {
    userSettings.decoysEnabled = setDecoysInput.checked;
    saveUserSettings();
    if (!userSettings.decoysEnabled) decoy.classList.add("hidden");
  });
  setPowerupsInput.addEventListener("change", () => {
    userSettings.powerupsEnabled = setPowerupsInput.checked;
    saveUserSettings();
    if (!userSettings.powerupsEnabled) powerup.classList.add("hidden");
  });
  setThemePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const idx = THEMES.findIndex((t) => t.key === pill.dataset.themeKey);
      if (idx >= 0) {
        themeIndex = idx;
        applyTheme(themeIndex);
      }
    });
  });
  setParticlesInput.addEventListener("change", () => {
    userSettings.particles = setParticlesInput.checked;
    saveUserSettings();
  });
  setShakeInput.addEventListener("change", () => {
    userSettings.screenShake = setShakeInput.checked;
    saveUserSettings();
  });
  setPoptextInput.addEventListener("change", () => {
    userSettings.popText = setPoptextInput.checked;
    saveUserSettings();
  });
  setSoundInput.addEventListener("change", () => {
    userSettings.soundEnabled = setSoundInput.checked;
    saveUserSettings();
    syncMuteUi();
  });
  setVolumeInput.addEventListener("input", () => {
    userSettings.volume = clampInt(setVolumeInput.value, 0, 100, 0);
    if (userSettings.volume > 0 && !userSettings.soundEnabled) {
      userSettings.soundEnabled = true;
    }
    saveUserSettings();
    syncMuteUi();
  });
  testSoundBtn.addEventListener("click", () => {
    if (!userSettings.soundEnabled || userSettings.volume <= 0) return;
    playBonusSound();
  });

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (key === "escape" && isAnyModalOpen()) {
      closeAllModals();
      return;
    }
    if (key === "h" || event.key === "?") {
      if (helpModal.classList.contains("hidden")) {
        closeAllModals();
        openHelpModal();
      } else {
        closeHelpModal();
      }
      return;
    }
    if (isAnyModalOpen() || gameView.classList.contains("view-hidden")) return;
    if (key === "p" && isPlaying && !isGameOver) {
      togglePause();
    } else if (key === "r") {
      resetGame(false);
    }
  });

  window.addEventListener("resize", () => {
    const clampPosition = (el, size) => {
      if (el.classList.contains("hidden")) return;
      const maxX = Math.max(0, board.clientWidth - size);
      const maxY = Math.max(0, board.clientHeight - size);
      el.style.left = Math.min(parseFloat(el.style.left) || 0, maxX) + "px";
      el.style.top = Math.min(parseFloat(el.style.top) || 0, maxY) + "px";
    };

    clampPosition(dot, dotSize);
    syncDotShadow(parseFloat(dot.style.left) || 0, parseFloat(dot.style.top) || 0);
    clampPosition(decoy, DECOY_SIZE);
    clampPosition(powerup, POWERUP_SIZE);
  });

  function pauseForBackground() {
    if (isPlaying && !isPaused && !isGameOver) {
      togglePause();
    }
    if (audioCtx && audioCtx.state === "running") {
      audioCtx.suspend().catch(() => {});
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pauseForBackground();
    }
  });

  window.addEventListener("pagehide", pauseForBackground);

  // Android hardware back handler invoked safely via evaluateJavascript (no @JavascriptInterface)
  function handleAndroidBack() {
    if (!splashScreen.classList.contains("hidden")) {
      dismissSplash();
      return "handled";
    }
    if (isAnyModalOpen()) {
      closeAllModals();
      return "handled";
    }
    if (!gameView.classList.contains("view-hidden")) {
      showIntroView();
      return "handled";
    }
    return "exit";
  }

  Object.defineProperty(window, "__tapTheDotHandleBack", {
    value: handleAndroidBack,
    writable: false,
    configurable: false
  });

  // 21. Single-pass initialization on DOM load
  applyTheme(themeIndex);
  syncCustomInputsFromMode();
  bestScoreDisplay.textContent = bestScore;
  syncSettingsUi();
  syncOptionsUi();
  updateIntroMeta();
  resetRoundRng();
  updateDotSize();
  centerDot();
  renderLeaderboard();
  renderAchievements();
  renderCareerStats();
  playSplashIntro();
})();
