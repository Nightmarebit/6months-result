(() => {
  'use strict';

  const STORAGE_KEY = 'six_months_game_v1';
  const XP_VIDEO = 100;
  const XP_BLOCK = 15;
  const XP_WORKOUT = 30;
  const XP_DETOX = 20;
  const XP_WEEKLY = 50;
  const XP_PER_LEVEL = 300;

  const RANKS = [
    { level: 1, name: 'НОВИЧОК' },
    { level: 2, name: 'ИСКАТЕЛЬ' },
    { level: 3, name: 'ПРАКТИК' },
    { level: 4, name: 'КРЕАТОР' },
    { level: 5, name: 'АВТОР' },
    { level: 6, name: 'ПРОФИ' },
    { level: 7, name: 'МАСТЕР' },
    { level: 8, name: 'ЛЕГЕНДА' }
  ];

  const STATUS_LABELS = {
    idea: '💡 Идея',
    script: '✍️ Сценарий',
    filmed: '🎥 Снято',
    editing: '🤖 Монтаж',
    published: '✅ Опубликовано'
  };

  const DEFAULT_SCRIPT_TEMPLATE = [
    { block: 'Холодный старт (Хук)', time: '0:00–0:05' },
    { block: 'Почему это важно / боль', time: '0:05–0:15' },
    { block: 'Главная мысль или история', time: '0:15–0:40' },
    { block: 'Пример / ИИ-фишка / доказательство', time: '0:40–0:55' },
    { block: 'Финал: вывод и призыв к действию', time: '0:55–1:05' }
  ];

  const DAILY_BLOCKS_DEF = [
    { id: 'study', time: '09:00–10:00', name: 'Изучение: личный бренд, ИИ, книги, духовное' },
    { id: 'shoot', time: '13:00–19:00', name: 'Блок съёмки видео (главный фокус)' },
    { id: 'edit', time: 'до 20:00–21:00', name: 'Монтаж (самостоятельно или через ИИ)' },
    { id: 'sport', time: 'Фон', name: 'Тренировка / движение (без давления)' }
  ];

  const PILLARS_DEF = [
    {
      key: 'around',
      title: '1. То, что стоит вокруг тебя',
      hint: 'С вечера подготовь тему, свет/штатив, одежду и убери лишнее со стола, чтобы в 13:00 просто начать снимать.'
    },
    {
      key: 'commitments',
      title: '2. Обязательства',
      hint: 'Календарные слоты 09:00–10:00 и 13:00–19:00, абонемент в зал или подписка на ИИ-инструменты.'
    },
    {
      key: 'people',
      title: '3. Человек для отчётности',
      hint: 'Кому одному ты отправляешь воскресный отчёт? (Не рассказывай всем подряд — только одному уважаемому человеку.)'
    },
    {
      key: 'info',
      title: '4. Информационная среда',
      hint: 'Подпишись на сильных авторов по личному бренду и ИИ, чтобы лента каждый день напоминала о твоём пути.'
    }
  ];

  function isoToday() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function addDays(iso, days) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + days);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function formatRuDate(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-');
    return `${d}.${m}.${y}`;
  }

  function diffDays(isoA, isoB) {
    const [y1, m1, d1] = isoA.split('-').map(Number);
    const [y2, m2, d2] = isoB.split('-').map(Number);
    const t1 = Date.UTC(y1, m1 - 1, d1);
    const t2 = Date.UTC(y2, m2 - 1, d2);
    return Math.round((t2 - t1) / 86400000);
  }

  function getMondayOfWeek(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const day = dt.getDay(); // 0 Sun..6 Sat
    const delta = day === 0 ? -6 : 1 - day;
    dt.setDate(dt.getDate() + delta);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function createEmptyVideo(index) {
    return {
      index,
      done: false,
      doneDate: '',
      status: 'idea',
      format: 'reels',
      title: '',
      url: '',
      notes: '',
      script: []
    };
  }

  function createSprint(num, startDate) {
    const titles = {
      1: 'Блог · 30 рилсов за 60 дней',
      2: 'Рост блога и система контента',
      3: 'Масштаб личного бренда и ИИ'
    };
    const targetCount = 30;
    const videos = Array.from({ length: targetCount }, (_, i) => createEmptyVideo(i + 1));
    return {
      num,
      startDate,
      mainGoal: num === 1 ? 'Блог (личный бренд)' : `Блог — этап ${num}`,
      sideGoal: 'Тренировки 3× в неделю',
      removeGoal: 'Залипание в рилсах',
      pointA: num === 1 ? 'Возвращаюсь после перерыва. Нужно выстроить дисциплину через игру и стабильный график.' : '',
      pointB: num === 1 ? '30 готовых видео за 60 дней, выстроенная привычка съёмки после обеда и утреннего изучения.' : '',
      targetCount,
      videos,
      dailyBlocks: {}, // { 'YYYY-MM-DD': { study: true, shoot: false, ... } }
      workouts: [], // [{ date, note }]
      detoxCleanDates: [], // ['YYYY-MM-DD']
      detoxStartDate: startDate,
      environment: {
        around: 'С вечера выбираю тему и готовлю место для съёмки. Утром с 09:00 книга/ИИ под рукой.',
        commitments: 'Блоки 09:00–10:00 (изучение), 13:00–19:00 (съёмка), до 20:30 (монтаж).',
        people: '',
        info: 'Каналы по личному бренду, новостям ИИ и вайб-кодингу.'
      },
      weeklyReports: [], // [{ weekStart, weekSquares: [bool x7], blocker, change, partner, savedAt }]
      accountabilityPerson: ''
    };
  }

  function createDefaultState() {
    return {
      activeSprint: 1,
      soundEnabled: true,
      calendar: {
        studyStart: '09:00',
        studyEnd: '10:00',
        shootStart: '13:00',
        shootEnd: '19:00',
        editDeadline: '20:30',
        reviewTime: '19:00',
        shootDays: [2, 4, 6] // Tue, Thu, Sat (1=Mon..7=Sun)
      },
      sprints: {
        1: createSprint(1, '2027-01-01'),
        2: createSprint(2, '2027-03-02'),
        3: createSprint(3, '2027-05-01')
      }
    };
  }

  let state = loadState();
  let editingVideoIndex = null;
  let lastUnlockedAwards = new Set();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(createDefaultState(), parsed);
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save state', e);
    }
  }

  function getSprint() {
    return state.sprints[state.activeSprint];
  }

  function syncVideosLength(sprint, newCount) {
    if (newCount > sprint.videos.length) {
      for (let i = sprint.videos.length + 1; i <= newCount; i++) {
        sprint.videos.push(createEmptyVideo(i));
      }
    } else if (newCount < sprint.videos.length) {
      sprint.videos = sprint.videos.slice(0, newCount);
    }
    sprint.targetCount = newCount;
  }

  function calculateXp(sprint) {
    const doneVideos = sprint.videos.filter(v => v.done).length;
    let blocksCount = 0;
    Object.values(sprint.dailyBlocks || {}).forEach(dayMap => {
      Object.values(dayMap).forEach(v => { if (v) blocksCount++; });
    });
    const workoutsCount = (sprint.workouts || []).length;
    const detoxCount = (sprint.detoxCleanDates || []).length;
    const weeklyCount = (sprint.weeklyReports || []).length;
    return doneVideos * XP_VIDEO + blocksCount * XP_BLOCK + workoutsCount * XP_WORKOUT + detoxCount * XP_DETOX + weeklyCount * XP_WEEKLY;
  }

  function getActiveDates(sprint) {
    const set = new Set();
    sprint.videos.forEach(v => { if (v.done && v.doneDate) set.add(v.doneDate); });
    Object.entries(sprint.dailyBlocks || {}).forEach(([date, map]) => {
      if (Object.values(map).some(Boolean)) set.add(date);
    });
    (sprint.workouts || []).forEach(w => set.add(w.date));
    (sprint.detoxCleanDates || []).forEach(d => set.add(d));
    return set;
  }

  function calculateStreak(sprint) {
    const active = getActiveDates(sprint);
    const today = isoToday();
    let streak = 0;
    let cursor = active.has(today) ? today : addDays(today, -1);
    while (active.has(cursor)) {
      streak++;
      cursor = addDays(cursor, -1);
    }
    const missedYesterday = !active.has(addDays(today, -1)) && !active.has(today) && active.size > 0;
    return { streak, missedYesterday, activeToday: active.has(today) };
  }

  function getDayOfSprint(sprint) {
    const today = isoToday();
    const diff = diffDays(sprint.startDate, today) + 1;
    if (diff < 1) return { day: 1, upcoming: true, daysUntil: 1 - diff };
    if (diff > 60) return { day: 60, finished: true, daysUntil: 0 };
    return { day: diff, upcoming: false, finished: false, daysUntil: 0 };
  }

  function computeAwards(sprint) {
    const done = sprint.videos.filter(v => v.done).length;
    const target = sprint.targetCount;
    const half = Math.ceil(target / 2);
    const { streak } = calculateStreak(sprint);
    const workouts = (sprint.workouts || []).length;
    const weekly = (sprint.weeklyReports || []).length;
    const sprintDay = getDayOfSprint(sprint);

    return [
      { id: 'first', icon: '🥇', name: 'Первый рилс', desc: 'старт положен', unlocked: done >= 1 },
      { id: 'three', icon: '⚡', name: 'Первые 3 видео', desc: 'разогнался', unlocked: done >= 3 },
      { id: 'week', icon: '📋', name: 'Итог недели', desc: 'первый отчёт сдан', unlocked: weekly >= 1 },
      { id: 'pit', icon: '🛡️', name: 'Яма 3-й недели', desc: 'дошёл до 21 дня', unlocked: (!sprintDay.upcoming && sprintDay.day >= 21) || done >= 10 },
      { id: 'half', icon: '🔥', name: 'Половина пути', desc: `${half} из ${target}`, unlocked: done >= half },
      { id: 'streak', icon: '💎', name: 'Без пропусков', desc: 'серия 7+ дней', unlocked: streak >= 7 },
      { id: 'sport', icon: '💪', name: 'Железный фон', desc: '12+ тренировок', unlocked: workouts >= 12 },
      { id: 'finish', icon: '🏆', name: `${target} рилсов`, desc: 'финал рывка', unlocked: done >= target }
    ];
  }

  /* Web Audio reward chime */
  function playChime() {
    if (!state.soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        const start = ctx.currentTime + i * 0.065;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.28);
      });
    } catch {
      // ignore if audio blocked
    }
  }

  /* Confetti Burst */
  function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#fbbf24', '#f59e0b', '#fde68a', '#10b981', '#60a5fa'];
    const particles = Array.from({ length: 42 }, () => ({
      x: canvas.width * 0.5 + (Math.random() - 0.5) * 180,
      y: canvas.height * 0.42,
      vx: (Math.random() - 0.5) * 9,
      vy: -Math.random() * 8 - 3,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      life: 1
    }));

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.26;
        p.life -= 0.018;
        p.rot += 6;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      });
      if (alive) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  function showToast(msg) {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  /* Evolving Hero SVG Avatar (inspired by Screenshot 2) */
  function renderHeroAvatar(level) {
    const svg = document.getElementById('heroAvatarSvg');
    const glow = document.getElementById('avatarGlow');
    if (!svg) return;

    const jacketColor = level >= 5 ? '#1f2937' : level >= 3 ? '#334155' : '#4b5563';
    const accentColor = level >= 2 ? '#fbbf24' : 'transparent';
    const hasCape = level >= 4;
    const hasAura = level >= 5;
    const hasCrown = level >= 7;
    const hasMic = level >= 3;

    glow.style.transform = `scale(${1 + Math.min(level * 0.14, 0.9)})`;
    glow.style.opacity = String(Math.min(0.45 + level * 0.1, 1));

    svg.innerHTML = `
      <!-- Shadow -->
      <ellipse cx="80" cy="194" rx="44" ry="8" fill="rgba(0,0,0,0.45)" />
      ${hasAura ? `<circle cx="80" cy="95" r="64" fill="none" stroke="rgba(251,191,36,0.28)" stroke-width="2" stroke-dasharray="6 6" />` : ''}
      ${hasCape ? `<path d="M46 78 L28 168 L80 156 L132 168 L114 78 Z" fill="#92400e" opacity="0.72" />` : ''}
      <!-- Legs -->
      <rect x="61" y="138" width="16" height="48" rx="7" fill="#374151" />
      <rect x="83" y="138" width="16" height="48" rx="7" fill="#374151" />
      <!-- Shoes -->
      <rect x="57" y="179" width="21" height="10" rx="5" fill="#1f2937" />
      <rect x="82" y="179" width="21" height="10" rx="5" fill="#1f2937" />
      <!-- Arms -->
      <rect x="38" y="80" width="16" height="54" rx="8" fill="${jacketColor}" />
      <rect x="106" y="80" width="16" height="54" rx="8" fill="${jacketColor}" />
      <!-- Body -->
      <rect x="50" y="74" width="60" height="72" rx="16" fill="${jacketColor}" />
      <!-- Shirt / Emblem -->
      <path d="M68 74 L80 98 L92 74 Z" fill="#111827" />
      ${level >= 2 ? `<circle cx="80" cy="112" r="7" fill="${accentColor}" opacity="0.95" />` : ''}
      ${hasMic ? `<rect x="111" y="64" width="8" height="16" rx="4" fill="#fbbf24" /><rect x="113" y="80" width="4" height="10" fill="#9ca3af" />` : ''}
      <!-- Head -->
      <circle cx="80" cy="48" r="22" fill="#f1c8a5" />
      <!-- Hair -->
      <path d="M58 46 C58 26, 102 26, 102 46 C96 36, 64 36, 58 46 Z" fill="#27272a" />
      ${hasCrown ? `<path d="M62 28 L68 14 L80 23 L92 14 L98 28 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.5" />` : ''}
    `;
  }

  /* Render Everything */
  function render() {
    const sprint = getSprint();

    // Topbar
    document.querySelectorAll('.sprint-pill').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.sprint) === state.activeSprint);
    });
    document.getElementById('topbarTitle').textContent = `${sprint.mainGoal} · ${sprint.targetCount} рилсов за 60 дней`;

    const sprintDay = getDayOfSprint(sprint);
    const dayCounter = document.getElementById('dayCounter');
    if (sprintDay.upcoming) {
      dayCounter.textContent = `Старт через ${sprintDay.daysUntil} дн. (${formatRuDate(sprint.startDate)})`;
    } else if (sprintDay.finished) {
      dayCounter.textContent = `Рывок завершён (60 / 60)`;
    } else {
      dayCounter.textContent = `День ${sprintDay.day} из 60`;
    }

    // Hero panel
    const xp = calculateXp(sprint);
    const level = Math.floor(xp / XP_PER_LEVEL) + 1;
    const xpInLevel = xp % XP_PER_LEVEL;
    const xpPct = Math.min(100, Math.round((xpInLevel / XP_PER_LEVEL) * 100));
    const rankObj = [...RANKS].reverse().find(r => level >= r.level) || RANKS[0];

    document.getElementById('heroRank').textContent = rankObj.name;
    document.getElementById('heroLevelNum').textContent = String(level);
    document.getElementById('xpBarFill').style.width = `${xpPct}%`;
    document.getElementById('xpValueText').textContent = `${xpInLevel} / ${XP_PER_LEVEL} XP (всего ${xp})`;

    const pipsEl = document.getElementById('levelPips');
    pipsEl.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
      const pip = document.createElement('span');
      pip.className = 'level-pip' + (i <= Math.min(level, 5) ? ' filled' : '');
      pipsEl.appendChild(pip);
    }
    renderHeroAvatar(level);

    // Streak
    const { streak, missedYesterday } = calculateStreak(sprint);
    const streakBox = document.getElementById('streakBox');
    streakBox.classList.toggle('warning', missedYesterday);
    document.getElementById('streakCountText').textContent = `Серия: ${streak} дн.`;
    document.getElementById('streakRuleText').textContent = missedYesterday
      ? 'Вчера был пропуск — сегодня сделай хотя бы 1 шаг!'
      : 'Правило: никогда не пропускать 2 дня подряд';

    document.getElementById('miniMainGoal').textContent = sprint.mainGoal || 'Не задано';
    document.getElementById('miniSideGoal').textContent = sprint.sideGoal || 'Не задано';
    document.getElementById('miniRemoveGoal').textContent = sprint.removeGoal || 'Не задано';

    // Quest Grid
    const doneCount = sprint.videos.filter(v => v.done).length;
    document.getElementById('questTitle').textContent = `Квест: ${sprint.targetCount} рилсов`;
    document.getElementById('questDoneCount').textContent = String(doneCount);
    document.getElementById('questTotalCount').textContent = String(sprint.targetCount);

    const grid = document.getElementById('squaresGrid');
    grid.innerHTML = '';
    const nextIdx = sprint.videos.find(v => !v.done)?.index || null;

    sprint.videos.forEach(video => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quest-square';
      if (video.done) btn.classList.add('done');
      else if (video.index === nextIdx) btn.classList.add('next-up');

      const hasScript = video.title || (video.script && video.script.length > 0);
      btn.title = video.title
        ? `#${video.index}: ${video.title}`
        : `Видео #${video.index} — нажми, чтобы открыть карточку`;

      if (video.done) {
        btn.innerHTML = `<span class="sq-num-mini">${video.index}</span><span class="sq-check">✓</span>${hasScript ? '<span class="sq-dot"></span>' : ''}`;
      } else {
        btn.innerHTML = `<span>${video.index}</span>${hasScript ? '<span class="sq-dot"></span>' : ''}`;
      }

      btn.addEventListener('click', () => openVideoModal(video.index));
      grid.appendChild(btn);
    });

    // Today blocks
    const today = isoToday();
    document.getElementById('todayDateLabel').textContent = formatRuDate(today);
    const dayBlocks = (sprint.dailyBlocks && sprint.dailyBlocks[today]) || {};
    const blocksList = document.getElementById('dailyBlocksList');
    blocksList.innerHTML = '';
    DAILY_BLOCKS_DEF.forEach(b => {
      const checked = Boolean(dayBlocks[b.id]);
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'block-item' + (checked ? ' checked' : '');
      el.innerHTML = `
        <span class="block-checkbox">${checked ? '✓' : ''}</span>
        <div>
          <div class="block-time">${b.time}</div>
          <div class="block-name">${b.name}</div>
        </div>
      `;
      el.addEventListener('click', () => {
        if (!sprint.dailyBlocks[today]) sprint.dailyBlocks[today] = {};
        sprint.dailyBlocks[today][b.id] = !checked;
        saveState();
        if (!checked) {
          playChime();
          showToast(`+${XP_BLOCK} XP · Блок «${b.time}» закрыт!`);
        }
        render();
      });
      blocksList.appendChild(el);
    });

    // Awards
    const awards = computeAwards(sprint);
    const unlockedCount = awards.filter(a => a.unlocked).length;
    document.getElementById('awardsCountText').textContent = `${unlockedCount} / ${awards.length}`;
    const awardsList = document.getElementById('awardsList');
    awardsList.innerHTML = '';
    awards.forEach(a => {
      const item = document.createElement('div');
      item.className = 'award-item' + (a.unlocked ? ' unlocked' : '');
      item.innerHTML = `
        <div class="award-medal">${a.icon}</div>
        <div>
          <div class="award-name">${a.name}</div>
          <div class="award-status">${a.unlocked ? 'открыто' : a.desc}</div>
        </div>
      `;
      awardsList.appendChild(item);
    });

    // Track newly unlocked awards
    const currentUnlocked = new Set(awards.filter(a => a.unlocked).map(a => a.id));
    if (lastUnlockedAwards.size > 0) {
      currentUnlocked.forEach(id => {
        if (!lastUnlockedAwards.has(id)) {
          const found = awards.find(x => x.id === id);
          if (found) showToast(`🏅 Новая награда: ${found.name}!`);
        }
      });
    }
    lastUnlockedAwards = currentUnlocked;

    // Week 3 pit bar
    const pitDay = sprintDay.upcoming ? 0 : Math.min(21, sprintDay.day);
    document.getElementById('pitBarFill').style.width = `${Math.round((pitDay / 21) * 100)}%`;
    document.getElementById('pitDayLabel').textContent = `${pitDay} / 21`;

    renderPlanTab(sprint);
    renderEnvTab(sprint);
    renderWeeklyTab(sprint);
    renderCalendarTab(sprint);
  }

  function renderPlanTab(sprint) {
    const names = { 1: 'Первый рывок', 2: 'Второй рывок', 3: 'Третий рывок' };
    document.getElementById('planSprintHeading').textContent = `${names[sprint.num]} · 2 месяца`;
    document.getElementById('planDateRange').textContent = `${formatRuDate(sprint.startDate)} → ${formatRuDate(addDays(sprint.startDate, 60))}`;

    document.getElementById('inputMainGoal').value = sprint.mainGoal;
    document.getElementById('inputSideGoal').value = sprint.sideGoal;
    document.getElementById('inputRemoveGoal').value = sprint.removeGoal;
    document.getElementById('inputStartDate').value = sprint.startDate;
    document.getElementById('inputTargetCount').value = String(sprint.targetCount);
    document.getElementById('inputPointA').value = sprint.pointA || '';
    document.getElementById('inputPointB').value = sprint.pointB || '';

    // Timeline
    const cal = state.calendar;
    const timeline = document.getElementById('scheduleTimeline');
    timeline.innerHTML = `
      <div class="timeline-row">
        <div class="timeline-time">${cal.studyStart}–${cal.studyEnd}</div>
        <div>
          <div class="timeline-title">Утреннее изучение</div>
          <div class="timeline-desc">Личный бренд, новости ИИ / вайб-кодинг, чтение книг, духовное чтение</div>
        </div>
      </div>
      <div class="timeline-row">
        <div class="timeline-time">${cal.shootStart}–${cal.shootEnd}</div>
        <div>
          <div class="timeline-title">Дневной блок съёмок</div>
          <div class="timeline-desc">Главный фокус дня — запись видео в спокойном темпе после обеда</div>
        </div>
      </div>
      <div class="timeline-row">
        <div class="timeline-time">до ${cal.editDeadline}</div>
        <div>
          <div class="timeline-title">Монтаж (сам или через ИИ)</div>
          <div class="timeline-desc">Закончить монтаж и публикацию до 20:00–21:00, чтобы вечер был свободным</div>
        </div>
      </div>
      <div class="timeline-row">
        <div class="timeline-time">Вс · ${cal.reviewTime}</div>
        <div>
          <div class="timeline-title">Итог недели (10 минут)</div>
          <div class="timeline-desc">Закрыть квадратики, разобрать что мешало и выбрать 1 улучшение</div>
        </div>
      </div>
    `;

    // Video list
    const list = document.getElementById('videoListTable');
    list.innerHTML = '';
    sprint.videos.forEach(v => {
      const row = document.createElement('div');
      row.className = 'video-list-row';
      row.innerHTML = `
        <div class="video-list-left">
          <span class="video-idx-badge ${v.done ? 'done' : ''}">${v.done ? '✓' : v.index}</span>
          <span class="video-list-title">${v.title || `Видео #${v.index} — без темы`}</span>
        </div>
        <span class="video-status-pill ${v.done ? 'done' : v.status}">${v.done ? 'Готово' : (STATUS_LABELS[v.status] || 'Идея')}</span>
      `;
      row.addEventListener('click', () => openVideoModal(v.index));
      list.appendChild(row);
    });
  }

  function renderEnvTab(sprint) {
    const grid = document.getElementById('pillarsGrid');
    grid.innerHTML = '';
    PILLARS_DEF.forEach(p => {
      const box = document.createElement('div');
      box.className = 'pillar-box';
      box.innerHTML = `
        <div class="pillar-head">${p.title}</div>
        <p class="muted small" style="margin-bottom:8px;">${p.hint}</p>
        <textarea data-pillar="${p.key}" rows="2" placeholder="Запиши своё решение...">${(sprint.environment && sprint.environment[p.key]) || ''}</textarea>
      `;
      grid.appendChild(box);
    });

    // Workouts
    const wList = sprint.workouts || [];
    document.getElementById('workoutTotalBadge').textContent = `${wList.length} тренировок`;
    const wHistory = document.getElementById('workoutHistory');
    if (wList.length === 0) {
      wHistory.innerHTML = `<div class="muted small">Пока записей нет — отметь первую тренировку!</div>`;
    } else {
      wHistory.innerHTML = [...wList].reverse().slice(0, 12).map(w => `
        <div class="workout-entry">
          <span>💪 ${w.note || 'Тренировка'}</span>
          <span class="muted">${formatRuDate(w.date)}</span>
        </div>
      `).join('');
    }

    // Detox
    document.getElementById('detoxTitle').textContent = sprint.removeGoal || 'Одно ограничение';
    const cleanDays = (sprint.detoxCleanDates || []).length;
    document.getElementById('detoxDaysBadge').textContent = `${cleanDays} дн.`;
  }

  function getCurrentWeekDraft(sprint) {
    const weekStart = getMondayOfWeek(isoToday());
    const existing = (sprint.weeklyReports || []).find(r => r.weekStart === weekStart);
    if (existing) return existing;

    // Auto-check days from active dates
    const active = getActiveDates(sprint);
    const weekSquares = Array.from({ length: 7 }, (_, i) => active.has(addDays(weekStart, i)));
    return {
      weekStart,
      weekSquares,
      blocker: '',
      change: '',
      partner: sprint.accountabilityPerson || ''
    };
  }

  function renderWeeklyTab(sprint) {
    const draft = getCurrentWeekDraft(sprint);
    const weekEnd = addDays(draft.weekStart, 6);
    document.getElementById('weeklyRangeLabel').textContent = `Неделя ${formatRuDate(draft.weekStart)} — ${formatRuDate(weekEnd)}`;

    const dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    const wrap = document.getElementById('weekSquares');
    wrap.innerHTML = '';
    draft.weekSquares.forEach((val, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'week-sq-btn' + (val ? ' done' : '');
      btn.dataset.dayIdx = String(i);
      btn.innerHTML = `<span>${dayNames[i]}</span><span>${val ? '✓' : '·'}</span>`;
      btn.addEventListener('click', () => {
        btn.classList.toggle('done');
        const on = btn.classList.contains('done');
        btn.innerHTML = `<span>${dayNames[i]}</span><span>${on ? '✓' : '·'}</span>`;
      });
      wrap.appendChild(btn);
    });

    document.getElementById('weeklyBlocker').value = draft.blocker || '';
    document.getElementById('weeklyChange').value = draft.change || '';
    document.getElementById('accountabilityPerson').value = sprint.accountabilityPerson || draft.partner || '';

    const hist = document.getElementById('weeklyHistoryList');
    const reports = [...(sprint.weeklyReports || [])].reverse();
    if (reports.length === 0) {
      hist.innerHTML = `<div class="muted small">Здесь будут сохраняться твои воскресные итоги за 10 минут.</div>`;
    } else {
      hist.innerHTML = reports.map(r => {
        const closed = (r.weekSquares || []).filter(Boolean).length;
        return `
          <div class="history-item">
            <div class="history-head">
              <span>${formatRuDate(r.weekStart)}</span>
              <span>${closed}/7 дн.</span>
            </div>
            ${r.blocker ? `<div><strong>Мешало:</strong> ${escapeHtml(r.blocker)}</div>` : ''}
            ${r.change ? `<div style="margin-top:4px;"><strong>Меняю:</strong> ${escapeHtml(r.change)}</div>` : ''}
          </div>
        `;
      }).join('');
    }
  }

  function renderCalendarTab(sprint) {
    const cal = state.calendar;
    document.getElementById('calStudyStart').value = cal.studyStart;
    document.getElementById('calStudyEnd').value = cal.studyEnd;
    document.getElementById('calShootStart').value = cal.shootStart;
    document.getElementById('calShootEnd').value = cal.shootEnd;
    document.getElementById('calEditDeadline').value = cal.editDeadline;
    document.getElementById('calReviewTime').value = cal.reviewTime;

    document.querySelectorAll('#shootDaysChips .day-chip').forEach(btn => {
      const d = Number(btn.dataset.day);
      btn.classList.toggle('active', cal.shootDays.includes(d));
    });

    // Google Calendar quick links
    const container = document.getElementById('gcalLinksContainer');
    const start = sprint.startDate.replace(/-/g, '');
    const dayMap = { 1: 'MO', 2: 'TU', 3: 'WE', 4: 'TH', 5: 'FR', 6: 'SA', 7: 'SU' };
    const shootByDay = cal.shootDays.map(d => dayMap[d]).join(',') || 'TU,TH,SA';

    const makeGcalUrl = (title, startTime, endTime, details, rrule) => {
      const s = startTime.replace(':', '') + '00';
      const e = endTime.replace(':', '') + '00';
      const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: title,
        dates: `${start}T${s}/${start}T${e}`,
        details,
        recur: `RRULE:${rrule}`
      });
      return `https://calendar.google.com/calendar/render?${params.toString()}`;
    };

    const events = [
      {
        title: '📚 Утреннее изучение (бренд, ИИ, книги)',
        sub: `Каждый день · ${cal.studyStart}–${cal.studyEnd}`,
        url: makeGcalUrl(
          'Утреннее изучение (личный бренд, ИИ, книги)',
          cal.studyStart,
          cal.studyEnd,
          'Утренний фокус-блок из плана «6 месяцев». Чтение, ИИ, личный бренд, духовное чтение.',
          'FREQ=DAILY;COUNT=60'
        )
      },
      {
        title: '🎥 Сними Reels (60 сек — 2–3 мин)',
        sub: `Выбранные дни · ${cal.shootStart}–${cal.shootEnd}`,
        url: makeGcalUrl(
          'Сними Reels (60 сек — 2–3 мин)',
          cal.shootStart,
          cal.shootEnd,
          `Обязательно сними видео! Выйди на улицу или сними дома Reels (от 60 секунд до 2–3 минут).\nГлавная цель: ${sprint.mainGoal}.\nПосле съёмки отметь квадратик в трекере!`,
          `FREQ=WEEKLY;BYDAY=${shootByDay};COUNT=${sprint.targetCount}`
        )
      },
      {
        title: '🤖 Дедлайн монтажа (сам / ИИ)',
        sub: `Выбранные дни · к ${cal.editDeadline}`,
        url: makeGcalUrl(
          'Закончить монтаж видео',
          addMinutesToTime(cal.editDeadline, -30),
          cal.editDeadline,
          'Финальная проверка монтажа и публикация до 20:00–21:00.',
          `FREQ=WEEKLY;BYDAY=${shootByDay};COUNT=${sprint.targetCount}`
        )
      },
      {
        title: '📋 Итог недели (10 минут)',
        sub: `Каждое воскресенье · ${cal.reviewTime}`,
        url: makeGcalUrl(
          'Итог недели — трекер 6 месяцев',
          cal.reviewTime,
          addMinutesToTime(cal.reviewTime, 15),
          '1) Сколько квадратиков закрыл\n2) Что мешало\n3) Что одно меняю на следующей неделе',
          'FREQ=WEEKLY;BYDAY=SU;COUNT=9'
        )
      }
    ];

    container.innerHTML = events.map(ev => `
      <div class="gcal-link-card">
        <div>
          <div class="gcal-link-title">${ev.title}</div>
          <div class="gcal-link-sub">${ev.sub}</div>
        </div>
        <a class="btn btn-xs btn-gold" href="${ev.url}" target="_blank" rel="noopener noreferrer">Открыть</a>
      </div>
    `).join('');
  }

  function addMinutesToTime(hhmm, delta) {
    const [h, m] = hhmm.split(':').map(Number);
    const total = (h * 60 + m + delta + 1440) % 1440;
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, s => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[s]));
  }

  /* Video Modal */
  function openVideoModal(index) {
    const sprint = getSprint();
    const video = sprint.videos.find(v => v.index === index);
    if (!video) return;
    editingVideoIndex = index;

    document.getElementById('videoModalBadge').textContent = `РЫВОК ${sprint.num} · РИЛС #${index}`;
    document.getElementById('videoModalTitle').textContent = video.title ? video.title : `Карточка видео #${index}`;
    document.getElementById('modalDoneCheckbox').checked = Boolean(video.done);
    document.getElementById('modalDoneDate').value = video.doneDate || isoToday();
    document.getElementById('modalStatus').value = video.status || 'idea';
    document.getElementById('modalFormat').value = video.format || 'reels';
    document.getElementById('modalTitle').value = video.title || '';
    document.getElementById('modalUrl').value = video.url || '';
    document.getElementById('modalNotes').value = video.notes || '';

    renderScriptRows(video.script || []);
    document.getElementById('videoModalBackdrop').hidden = false;
  }

  function closeVideoModal() {
    document.getElementById('videoModalBackdrop').hidden = true;
    editingVideoIndex = null;
  }

  function renderScriptRows(rows) {
    const container = document.getElementById('modalScriptTable');
    container.innerHTML = '';
    const list = rows.length ? rows : [];
    list.forEach((r, i) => appendScriptRow(r.block || '', r.time || '', i));
    if (list.length === 0) {
      container.innerHTML = `<div class="muted small" id="emptyScriptHint">Пока пусто. Нажми «Подставить шаблон» или «+ Добавить блок сценария».</div>`;
    }
  }

  function appendScriptRow(blockText, timeText, idx) {
    const hint = document.getElementById('emptyScriptHint');
    if (hint) hint.remove();
    const container = document.getElementById('modalScriptTable');
    const row = document.createElement('div');
    row.className = 'script-row';
    const num = typeof idx === 'number' ? idx : container.children.length;
    row.innerHTML = `
      <span class="script-row-num">${num}</span>
      <input type="text" class="script-block-input" value="${escapeHtml(blockText)}" placeholder="Блок сценария..." />
      <input type="text" class="script-time-input" value="${escapeHtml(timeText)}" placeholder="0:00–0:15" />
      <button type="button" class="script-row-del" title="Удалить">✕</button>
    `;
    row.querySelector('.script-row-del').addEventListener('click', () => {
      row.remove();
      Array.from(container.querySelectorAll('.script-row-num')).forEach((el, i) => {
        el.textContent = String(i);
      });
    });
    container.appendChild(row);
  }

  function saveVideoModal() {
    if (editingVideoIndex === null) return;
    const sprint = getSprint();
    const video = sprint.videos.find(v => v.index === editingVideoIndex);
    if (!video) return;

    const wasDone = video.done;
    video.done = document.getElementById('modalDoneCheckbox').checked;
    video.doneDate = video.done ? (document.getElementById('modalDoneDate').value || isoToday()) : '';
    video.status = document.getElementById('modalStatus').value;
    video.format = document.getElementById('modalFormat').value;
    video.title = document.getElementById('modalTitle').value.trim();
    video.url = document.getElementById('modalUrl').value.trim();
    video.notes = document.getElementById('modalNotes').value.trim();

    if (video.done && video.status === 'idea') video.status = 'published';

    const scriptRows = [];
    document.querySelectorAll('#modalScriptTable .script-row').forEach(row => {
      const block = row.querySelector('.script-block-input').value.trim();
      const time = row.querySelector('.script-time-input').value.trim();
      if (block || time) scriptRows.push({ block, time });
    });
    video.script = scriptRows;

    saveState();
    closeVideoModal();
    render();

    if (!wasDone && video.done) {
      playChime();
      launchConfetti();
      showToast(`+${XP_VIDEO} XP · Квадратик #${video.index} зажжён!`);
    } else {
      showToast(`Карточка видео #${video.index} сохранена`);
    }
  }

  /* ICS Export Generator */
  function buildIcsFile(onlyWeekly = false) {
    const sprint = getSprint();
    const cal = state.calendar;
    const dayMap = { 1: 'MO', 2: 'TU', 3: 'WE', 4: 'TH', 5: 'FR', 6: 'SA', 7: 'SU' };
    const shootByDay = cal.shootDays.map(d => dayMap[d]).join(',') || 'TU,TH,SA';
    const dtStartBase = sprint.startDate.replace(/-/g, '');
    const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const makeEvent = ({ uid, summary, desc, startHHMM, endHHMM, rrule }) => {
      const st = startHHMM.replace(':', '') + '00';
      const en = endHHMM.replace(':', '') + '00';
      return [
        'BEGIN:VEVENT',
        `UID:${uid}@six-months-game`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART:${dtStartBase}T${st}`,
        `DTEND:${dtStartBase}T${en}`,
        `RRULE:${rrule}`,
        `SUMMARY:${summary}`,
        `DESCRIPTION:${desc.replace(/\n/g, '\\n')}`,
        'BEGIN:VALARM',
        'TRIGGER:-PT15M',
        'ACTION:DISPLAY',
        `DESCRIPTION:Напоминание: ${summary}`,
        'END:VALARM',
        'END:VEVENT'
      ].join('\r\n');
    };

    const events = [];
    if (!onlyWeekly) {
      events.push(makeEvent({
        uid: `study-s${sprint.num}`,
        summary: '📚 Утреннее изучение (бренд, ИИ, книги)',
        desc: 'Утренний блок: личный бренд, новости ИИ / вайб-кодинг, книги, духовное чтение.',
        startHHMM: cal.studyStart,
        endHHMM: cal.studyEnd,
        rrule: 'FREQ=DAILY;COUNT=60'
      }));
      events.push(makeEvent({
        uid: `shoot-s${sprint.num}`,
        summary: `🎥 Сними Reels (60 сек — 2–3 мин)`,
        desc: 'Обязательно сними видео! Выйди на улицу или сними дома Reels (от 60 секунд до 2–3 минут). После съёмки поставь галочку в трекере!',
        startHHMM: cal.shootStart,
        endHHMM: cal.shootEnd,
        rrule: `FREQ=WEEKLY;BYDAY=${shootByDay};COUNT=${sprint.targetCount}`
      }));
      events.push(makeEvent({
        uid: `edit-s${sprint.num}`,
        summary: '🤖 Закончить монтаж видео (сам или ИИ)',
        desc: 'Дедлайн монтажа и публикации до вечера.',
        startHHMM: addMinutesToTime(cal.editDeadline, -30),
        endHHMM: cal.editDeadline,
        rrule: `FREQ=WEEKLY;BYDAY=${shootByDay};COUNT=${sprint.targetCount}`
      }));
    }
    events.push(makeEvent({
      uid: `weekly-s${sprint.num}`,
      summary: '📋 Итог недели (10 минут)',
      desc: '1) Сколько квадратиков закрыл\n2) Что мешало\n3) Что одно меняю на следующей неделе',
      startHHMM: cal.reviewTime,
      endHHMM: addMinutesToTime(cal.reviewTime, 15),
      rrule: 'FREQ=WEEKLY;BYDAY=SU;COUNT=9'
    }));

    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//6 Months Game//RU',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:6 Месяцев — Блог',
      ...events,
      'END:VCALENDAR'
    ].join('\r\n');
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  /* Bind Events */
  function bindEvents() {
    // Tabs
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
      });
    });

    // Sprint switcher
    document.querySelectorAll('.sprint-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeSprint = Number(btn.dataset.sprint);
        saveState();
        lastUnlockedAwards = new Set();
        render();
      });
    });

    // Plan form
    document.getElementById('sprintDecisionsForm').addEventListener('submit', e => {
      e.preventDefault();
      const sprint = getSprint();
      sprint.mainGoal = document.getElementById('inputMainGoal').value.trim() || 'Блог';
      sprint.sideGoal = document.getElementById('inputSideGoal').value.trim() || 'Тренировки';
      sprint.removeGoal = document.getElementById('inputRemoveGoal').value.trim() || 'Лишнее отвлечение';
      sprint.startDate = document.getElementById('inputStartDate').value || isoToday();
      sprint.pointA = document.getElementById('inputPointA').value.trim();
      sprint.pointB = document.getElementById('inputPointB').value.trim();
      const newCount = Number(document.getElementById('inputTargetCount').value) || 30;
      syncVideosLength(sprint, newCount);
      saveState();
      render();
      const hint = document.getElementById('planSavedHint');
      hint.textContent = '✓ Сохранено!';
      setTimeout(() => hint.textContent = '', 2500);
    });

    // Video modal
    document.getElementById('closeVideoModalBtn').addEventListener('click', closeVideoModal);
    document.getElementById('closeVideoModalBtn2').addEventListener('click', closeVideoModal);
    document.getElementById('saveVideoModalBtn').addEventListener('click', saveVideoModal);
    document.getElementById('videoModalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'videoModalBackdrop') closeVideoModal();
    });
    document.getElementById('fillTemplateScriptBtn').addEventListener('click', () => {
      renderScriptRows(DEFAULT_SCRIPT_TEMPLATE);
    });
    document.getElementById('addScriptRowBtn').addEventListener('click', () => {
      appendScriptRow('', '');
    });

    // Environment save
    document.getElementById('saveEnvBtn').addEventListener('click', () => {
      const sprint = getSprint();
      sprint.environment = sprint.environment || {};
      document.querySelectorAll('#pillarsGrid textarea').forEach(ta => {
        sprint.environment[ta.dataset.pillar] = ta.value.trim();
      });
      saveState();
      const hint = document.getElementById('envSavedHint');
      hint.textContent = '✓ Среда сохранена!';
      setTimeout(() => hint.textContent = '', 2500);
    });

    // Workout add
    document.getElementById('addWorkoutBtn').addEventListener('click', () => {
      const sprint = getSprint();
      const note = document.getElementById('workoutNoteInput').value.trim() || 'Тренировка';
      sprint.workouts.push({ date: isoToday(), note });
      document.getElementById('workoutNoteInput').value = '';
      saveState();
      playChime();
      showToast(`+${XP_WORKOUT} XP · Тренировка отмечена!`);
      render();
    });

    // Detox
    document.getElementById('detoxCleanDayBtn').addEventListener('click', () => {
      const sprint = getSprint();
      const today = isoToday();
      if (!sprint.detoxCleanDates.includes(today)) {
        sprint.detoxCleanDates.push(today);
        saveState();
        playChime();
        showToast(`+${XP_DETOX} XP · Чистый день зафиксирован!`);
        render();
      } else {
        showToast('Сегодня уже отмечено как чистый день ✓');
      }
    });
    document.getElementById('detoxResetBtn').addEventListener('click', () => {
      if (confirm('Начать отсчёт ограничения заново?')) {
        const sprint = getSprint();
        sprint.detoxCleanDates = [];
        sprint.detoxStartDate = isoToday();
        saveState();
        render();
      }
    });

    // Weekly save
    document.getElementById('saveWeeklyBtn').addEventListener('click', () => {
      const sprint = getSprint();
      const weekStart = getMondayOfWeek(isoToday());
      const weekSquares = Array.from(document.querySelectorAll('#weekSquares .week-sq-btn'))
        .map(btn => btn.classList.contains('done'));
      const blocker = document.getElementById('weeklyBlocker').value.trim();
      const change = document.getElementById('weeklyChange').value.trim();
      const partner = document.getElementById('accountabilityPerson').value.trim();
      sprint.accountabilityPerson = partner;

      const idx = sprint.weeklyReports.findIndex(r => r.weekStart === weekStart);
      const report = { weekStart, weekSquares, blocker, change, partner, savedAt: isoToday() };
      const isNew = idx === -1;
      if (isNew) sprint.weeklyReports.push(report);
      else sprint.weeklyReports[idx] = report;

      saveState();
      render();
      if (isNew) {
        playChime();
        showToast(`+${XP_WEEKLY} XP · Итог недели сохранён!`);
      } else {
        document.getElementById('weeklySavedHint').textContent = '✓ Отчёт обновлён';
        setTimeout(() => document.getElementById('weeklySavedHint').textContent = '', 2500);
      }
    });

    // Copy weekly report
    document.getElementById('copyWeeklyReportBtn').addEventListener('click', () => {
      const sprint = getSprint();
      const closed = Array.from(document.querySelectorAll('#weekSquares .week-sq-btn.done')).length;
      const doneTotal = sprint.videos.filter(v => v.done).length;
      const blocker = document.getElementById('weeklyBlocker').value.trim() || '—';
      const change = document.getElementById('weeklyChange').value.trim() || '—';
      const text = [
        `📋 Итог недели · Рывок ${sprint.num} (${sprint.mainGoal})`,
        `• Квадратики за неделю: ${closed} / 7`,
        `• Прогресс квеста: ${doneTotal} / ${sprint.targetCount} видео`,
        `• Что мешало: ${blocker}`,
        `• Что меняю (одно): ${change}`
      ].join('\n');
      navigator.clipboard.writeText(text).then(() => {
        showToast('Отчёт скопирован — можно отправить в Telegram!');
      }).catch(() => {
        alert(text);
      });
    });

    // Calendar settings live sync
    const syncCal = () => {
      state.calendar.studyStart = document.getElementById('calStudyStart').value || '09:00';
      state.calendar.studyEnd = document.getElementById('calStudyEnd').value || '10:00';
      state.calendar.shootStart = document.getElementById('calShootStart').value || '13:00';
      state.calendar.shootEnd = document.getElementById('calShootEnd').value || '19:00';
      state.calendar.editDeadline = document.getElementById('calEditDeadline').value || '20:30';
      state.calendar.reviewTime = document.getElementById('calReviewTime').value || '19:00';
      saveState();
      renderPlanTab(getSprint());
      renderCalendarTab(getSprint());
    };
    ['calStudyStart', 'calStudyEnd', 'calShootStart', 'calShootEnd', 'calEditDeadline', 'calReviewTime']
      .forEach(id => document.getElementById(id).addEventListener('change', syncCal));

    document.querySelectorAll('#shootDaysChips .day-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const d = Number(btn.dataset.day);
        const list = state.calendar.shootDays;
        const pos = list.indexOf(d);
        if (pos === -1) list.push(d);
        else list.splice(pos, 1);
        list.sort();
        saveState();
        renderCalendarTab(getSprint());
      });
    });

    document.getElementById('downloadIcsBtn').addEventListener('click', () => {
      downloadFile(buildIcsFile(false), '6-months-blog-schedule.ics', 'text/calendar;charset=utf-8');
      showToast('Файл .ics скачан — импортируй в Google/Apple Календарь!');
    });

    document.getElementById('downloadWeeklyMailBtn').addEventListener('click', () => {
      downloadFile(buildIcsFile(true), '6-months-weekly-review.ics', 'text/calendar;charset=utf-8');
      showToast('Напоминание о воскресном отчёте скачано!');
    });

    // Settings modal
    document.getElementById('openSettingsBtn').addEventListener('click', () => {
      document.getElementById('soundToggle').checked = state.soundEnabled;
      document.getElementById('settingsModalBackdrop').hidden = false;
    });
    document.getElementById('closeSettingsModalBtn').addEventListener('click', () => {
      document.getElementById('settingsModalBackdrop').hidden = true;
    });
    document.getElementById('settingsModalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'settingsModalBackdrop') document.getElementById('settingsModalBackdrop').hidden = true;
    });
    document.getElementById('soundToggle').addEventListener('change', e => {
      state.soundEnabled = e.target.checked;
      saveState();
    });
    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      downloadFile(JSON.stringify(state, null, 2), '6-months-backup.json', 'application/json');
      showToast('Резервная копия сохранена!');
    });
    document.getElementById('importJsonInput').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && parsed.sprints) {
            state = parsed;
            saveState();
            render();
            showToast('Данные успешно импортированы!');
            document.getElementById('settingsModalBackdrop').hidden = true;
          }
        } catch {
          showToast('Ошибка: неверный формат JSON');
        }
      };
      reader.readAsText(file);
    });
    document.getElementById('resetAllBtn').addEventListener('click', () => {
      if (confirm('Точно сбросить весь прогресс всех 3 рывков? Это действие необратимо.')) {
        state = createDefaultState();
        saveState();
        lastUnlockedAwards = new Set();
        render();
        document.getElementById('settingsModalBackdrop').hidden = true;
        showToast('Прогресс сброшен');
      }
    });
  }

  // Telegram Mini App initialization (safe in normal browser too)
  if (window.Telegram && window.Telegram.WebApp) {
    try {
      window.Telegram.WebApp.ready();
      window.Telegram.WebApp.expand();
      if (window.Telegram.WebApp.setHeaderColor) {
        window.Telegram.WebApp.setHeaderColor('#080b11');
      }
      if (window.Telegram.WebApp.setBackgroundColor) {
        window.Telegram.WebApp.setBackgroundColor('#080b11');
      }
    } catch {
      // ignore
    }
  }

  bindEvents();
  render();
})();
