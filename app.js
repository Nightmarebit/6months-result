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

  // Tailored Reels Ideas (Discipline, Europe, AI/Vibe-coding, Sport, Brand, Views/Humor)
  // Strictly clean: no haram income, no dating/women topics, no insults, no politics.
  const REELS_IDEAS = [
    {
      cat: 'discipline', tag: 'Дисциплина', loc: 'На улице (прогулка)', dur: '60–90 сек',
      title: 'Почему я бросил блог через 2 месяца и как вернулся через игру',
      hook: '«Я уже пытался вести блог. Хватило ровно на два месяца. Вот почему я слился…»',
      outline: ['Честно расскажи про первый провал — без оправданий', 'Объясни ошибку: не было системы и игры, только мотивация', 'Покажи свой план: 30 рилсов за 60 дней и правило не пропускать 2 дня подряд']
    },
    {
      cat: 'discipline', tag: 'Дисциплина', loc: 'Дома за ноутом', dur: '60–90 сек',
      title: 'Правило «никогда не пропускать 2 дня подряд»',
      hook: '«Один пропущенный день ничего не ломает. А вот второй — убивает всё.»',
      outline: ['Развей миф о «жёстком режиме без поблажек»', 'Расскажи про яму 3-й недели, когда мозг просто забывает', 'Призови выбрать 1 главное дело и держать его хотя бы 60 дней']
    },
    {
      cat: 'discipline', tag: 'Дисциплина', loc: 'На улице (прогулка)', dur: '60 сек',
      title: 'Мотивация — ловушка. Энергия приходит ПОСЛЕ старта',
      hook: '«Если ждать настроения снять видео — ты не снимешь его никогда.»',
      outline: ['Ситуация: сидишь, лень, хочется отложить на завтра', 'Как включаешь режим действия на первые 5 минут', 'Мощный вывод: сначала шаг — потом энергия']
    },
    {
      cat: 'discipline', tag: 'Дисциплина', loc: 'Дома за ноутом', dur: '90–120 сек',
      title: 'Почему 10 целей на год дают НОЛЬ результата',
      hook: '«Хочешь гарантированно провалить год? Поставь себе сразу 10 целей.»',
      outline: ['Объясни ограниченный ресурс времени и силы воли', 'Покажи схему: 1 главная сфера + 1 фоновая + 1 что убираю', 'Назови свои 3 решения на эти 2 месяца']
    },
    {
      cat: 'europe', tag: 'Европа', loc: 'На улице (прогулка)', dur: '90–120 сек',
      title: 'Реальность жизни в Европе, о которой редко говорят честно',
      hook: '«Все видят красивые фотки из Европы. Но вот как выглядит обычный вторник…»',
      outline: ['1 ожидание vs 1 реальность (ритм, расходы, язык, дисциплина)', 'Как это закаляет характер и заставляет расти быстрее', 'Совет тем, кто строит себя с нуля на новом месте']
    },
    {
      cat: 'europe', tag: 'Европа', loc: 'На улице (прогулка)', dur: '60–90 сек',
      title: 'Выжить в Европе и не потерять амбиции',
      hook: '«Самая большая опасность здесь — не трудности, а застрять в зоне комфорта.»',
      outline: ['Когда закрыты базовые вещи, легко перестать развиваться', 'Почему важно держать свою игру и цели впереди', 'Финал с высокой энергией: не просто жить — строить себя']
    },
    {
      cat: 'europe', tag: 'Европа', loc: 'На улице (прогулка)', dur: '60 сек',
      title: 'Юмор + жиза: мой первый день, когда я пытался всё понять сам',
      hook: '«Когда переехал и думал, что разберусь со всем за неделю…»',
      outline: ['С лёгким юмором опиши 2–3 бытовые ситуации адаптации', 'Поворот: зато теперь я знаю, что могу вытянуть любую задачу', 'Вопрос в зал: а какой переезд или шаг стал самым жёстким у тебя?']
    },
    {
      cat: 'europe', tag: 'Европа', loc: 'Дома за ноутом', dur: '90 сек',
      title: 'Чему меня научила жизнь в чужой стране за последний год',
      hook: '«Здесь быстро понимаешь, кто ты на самом деле, когда никто не подсказывает.»',
      outline: ['3 коротких урока: ответственность, время, круг общения', 'Как это помогает строить сильный личный бренд', 'Призыв подписаться на честный путь']
    },
    {
      cat: 'ai', tag: 'ИИ / Вайб-кодинг', loc: 'Дома за ноутом', dur: '60–90 сек',
      title: 'Я собрал своё приложение-игру и Telegram-бота без команды разработчиков',
      hook: '«Раньше за это платили тысячи евро. Вчера я собрал это за вечер с ИИ.»',
      outline: ['Покажи экран своего трекера и Telegram-бота @aresoulBot', 'Объясни простым языком, как это помогает твоей дисциплине', 'Мысль: сейчас лучшее время учиться вайб-кодингу']
    },
    {
      cat: 'ai', tag: 'ИИ / Вайб-кодинг', loc: 'Дома за ноутом', dur: '60 сек',
      title: 'У меня пока одна подписка на ИИ — и вот как я выжимаю из неё максимум',
      hook: '«Не обязательно иметь 5 дорогих подписок, чтобы начать делать крутые вещи.»',
      outline: ['Скажи честно про бюджет и фокус на одном инструменте', 'Покажи 1 реальную задачу, которую закрыл за сегодня', 'Совет: инструмент не заменит ежедневную работу']
    },
    {
      cat: 'ai', tag: 'ИИ / Вайб-кодинг', loc: 'Дома за ноутом', dur: '90–120 сек',
      title: 'Как ИИ помогает мне вести блог и не выгорать на монтаже',
      hook: '«Снять видео — это 20% дела. Монтаж съедает остальное. Вот как я его ускоряю.»',
      outline: ['Расскажи про своё окно: съёмка 13:00–19:00, монтаж до 21:00', 'Покажи, как ИИ помогает со сценариями, структурой и идеями', 'Вывод: ИИ усиливает того, кто уже действует']
    },
    {
      cat: 'ai', tag: 'ИИ / Вайб-кодинг', loc: 'На улице (прогулка)', dur: '60–90 сек',
      title: 'Через 2 года ИИ разделит людей на 2 типа',
      hook: '«ИИ не заберёт твой шанс — он заберёт его у тех, кто не научится им управлять.»',
      outline: ['1 тип — просто листает новости. 2 тип — строит свои проекты', 'Почему я каждый день с 09:00 до 10:00 учу ИИ и личный бренд', 'Призыв начать изучать хотя бы по часу утром']
    },
    {
      cat: 'sport', tag: 'Спорт', loc: 'В зале', dur: '60 сек',
      title: 'Спорт — это не про кубики, это про управление головой',
      hook: '«Когда ты заставил себя прийти в зал после тяжёлого дня — тебя сложнее сломать.»',
      outline: ['Короткие кадры тренировки / подхода', 'Проведи связь: дисциплина в зале переносится в блог и работу', 'Энергичный финал: иди сделай свою тренировку сегодня']
    },
    {
      cat: 'sport', tag: 'Спорт', loc: 'В зале', dur: '60–90 сек',
      title: 'Почему тренировки у меня «фоном», а не главной целью',
      hook: '«Хочешь всё успеть — не ставь 5 главных целей сразу.»',
      outline: ['Объясни: главная сфера — блог, спорт — 3 раза в неделю фоном', 'Как это снимает чувство вины и помогает не бросить', 'Финал: стабильные 3× в неделю бьют 1 неделю героя']
    },
    {
      cat: 'sport', tag: 'Спорт', loc: 'На улице (прогулка)', dur: '60 сек',
      title: 'Жиза: проснулся с нулём энергии, а тренировка по плану',
      hook: '«В голове две версии тебя: одна хочет лечь обратно, вторая — стать сильнее.»',
      outline: ['С лёгкой самоиронией покажи внутренний диалог', 'Как ты просто одеваешься и выходишь из дома', 'Вывод: победа начинается до входа в зал']
    },
    {
      cat: 'brand', tag: 'Бренд и рост', loc: 'На улице (прогулка)', dur: '90–120 сек',
      title: 'Зачем строить личный бренд, даже если пока никто не знает твоё имя',
      hook: '«Самый сильный капитал в 2027 году — это не диплом, а доверие людей.»',
      outline: ['Твоя цель: сильная, финансово независимая, уважаемая личность', 'Почему документировать путь честнее, чем строить из себя гуру', 'Пригласи следить за твоим ростом в следующие 6 месяцев']
    },
    {
      cat: 'brand', tag: 'Бренд и рост', loc: 'Дома за ноутом', dur: '90 сек',
      title: 'Честно: сколько мне дадут мои первые 30 рилсов?',
      hook: '«Я не жду миллион подписчиков за месяц. Вот зачем я реально снимаю 30 видео.»',
      outline: ['Главная цель — навык, голос в кадре, дисциплина и люди рядом', 'Почему результат приходит к тем, кто не сходит с рельсов', 'Финал: встретимся через 60 дней и сравним точку А и точку Б']
    },
    {
      cat: 'brand', tag: 'Бренд и рост', loc: 'На улице (прогулка)', dur: '60–90 сек',
      title: 'Не рассказывай всем о планах — сначала сделай',
      hook: '«Когда ты всем рассказал о больших планах, мозг уже получил награду и расслабился.»',
      outline: ['Почему лайки за обещания убивают мотивацию', 'Исключение: 1 уважаемый человек, которому сдаёшь отчёт раз в неделю', 'Сделай первый шаг молча — покажи результат']
    },
    {
      cat: 'brand', tag: 'Бренд и рост', loc: 'Дома за ноутом', dur: '60–90 сек',
      title: 'Как я строю своё утро: 09:00–10:00 — время, которое меняет жизнь',
      hook: '«Один час утром решает, кем ты будешь через год.»',
      outline: ['Расскажи про свой утренний блок: бренд, ИИ, книги, духовное чтение', 'Почему важно кормить голову правильным контентом', 'Вопрос: а как проходит твой первый час дня?']
    },
    {
      cat: 'views', tag: 'Взгляды / Жиза', loc: 'На улице (прогулка)', dur: '60–90 сек',
      title: 'Сильный мужчина начинается с дисциплины над собой, а не с громких слов',
      hook: '«Настоящая сила — это когда ты держишь слово, которое дал самому себе.»',
      outline: ['Громкие обещания стоят дёшево, привычки — дорого', 'Пример из твоей жизни: подъём, фокус, чистый путь без грязи', 'Сильный, спокойный и достойный финал']
    },
    {
      cat: 'views', tag: 'Взгляды / Жиза', loc: 'На улице (прогулка)', dur: '60 сек',
      title: 'Как отличить нормальный отдых от бегства от своих целей',
      hook: '«После настоящего отдыха у тебя есть силы. После залипания — только пустота.»',
      outline: ['Жиза про «зайду на 5 минут в ленту — прошёл час»', 'Как ставить границу для телефона, чтобы вернуть контроль', 'Вывод: береги свою энергию для большого дела']
    },
    {
      cat: 'views', tag: 'Взгляды / Жиза', loc: 'Дома за ноутом', dur: '60–90 сек',
      title: 'Юмор + правда: я в 13:00 собираюсь снять идеальный Reels',
      hook: '«План: выйти и снять за 15 минут. Реальность: 40 минут ищу свет и ракурс…»',
      outline: ['С юмором покажи перфекционизм новичка', 'Остановись: лучше живое видео сегодня, чем идеальное никогда', 'Поддержи тех, кто тоже стесняется камеры']
    },
    {
      cat: 'views', tag: 'Взгляды / Жиза', loc: 'На улице (прогулка)', dur: '90–120 сек',
      title: 'Чистые принципы: почему я никогда не пойду лёгким, но грязным путём',
      hook: '«Можно быстро заработать на ерунде, но потом всю жизнь прятать глаза.»',
      outline: ['Честная позиция о чистом труде, уважении и достоинстве', 'Почему долгий, честный путь строит крепкий фундамент и репутацию', 'Энергичный вывод: строй то, чем будешь гордиться через 10 лет']
    },
    {
      cat: 'views', tag: 'Взгляды / Жиза', loc: 'На улице (прогулка)', dur: '60–90 сек',
      title: 'Окружение либо тянет вверх, либо тихо гасит огонь',
      hook: '«Не нужно всех удалять. Просто поставь расписание на своё внимание.»',
      outline: ['Раздели дни/часы: когда ты в фокусе и когда отдыхаешь с близкими', 'Почему люди уважают тех, у кого есть цель и границы', 'Финал: береги свой фокус']
    }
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
      accountabilityPerson: '',
      shieldDates: [],   // ['YYYY-MM-DD'] — Winterdienst 20–24ч
      recoverDates: [],  // ['YYYY-MM-DD'] — Восстановление
      dayModes: {},      // { 'YYYY-MM-DD': 'normal' | 'winter' | 'recover' }
      historyLog: [],    // [{ date, type: 'winter'|'recover'|'note', text }]
      checkpoints: {},   // { '1': { difficulties, changes }, '7': ..., '21': ... }
      ticktickTasks: []  // [{ id, title, done, mode }]
    };
  }

  const CHECKPOINTS_DEF = [
    { day: 1,  x: 58,  y: 286, label: 'Старт · 1д',     side: 'right', title: 'Старт пути (День 1)' },
    { day: 7,  x: 184, y: 244, label: 'Неделя 1 · 7д',  side: 'left',  title: 'Первая неделя (День 7)' },
    { day: 14, x: 76,  y: 198, label: 'День 14',        side: 'right', title: 'Две недели в ритме (День 14)' },
    { day: 21, x: 180, y: 152, label: '⚠ Яма · 21д',    side: 'left',  title: 'Яма 3-й недели (День 21)', danger: true },
    { day: 30, x: 76,  y: 108, label: 'Половина · 30д', side: 'right', title: 'Половина рывка (День 30)' },
    { day: 45, x: 180, y: 64,  label: 'День 45',        side: 'left',  title: 'Финишная прямая (День 45)' },
    { day: 60, x: 130, y: 26,  label: '🏆 Финал · 60д', side: 'right', title: 'Финал рывка (День 60)' }
  ];

  const DEFAULT_TT_BY_MODE = {
    normal: [
      { id: 'def_n1', title: '09:00 Изучение (бренд, ИИ, книги)', done: false, mode: 'normal' },
      { id: 'def_n2', title: '13:00 Снять Reels (60 сек – 2–3 мин)', done: false, mode: 'normal' },
      { id: 'def_n3', title: 'до 21:00 Монтаж (сам или через ИИ)', done: false, mode: 'normal' }
    ],
    winter: [
      { id: 'def_w1', title: '❄️ Смена Winterdienst (20–24 ч)', done: false, mode: 'winter' },
      { id: 'def_w2', title: '🛡️ Reels перенесён на завтра', done: true, mode: 'winter' },
      { id: 'def_w3', title: 'Вода, тепло, сон после смены', done: false, mode: 'winter' }
    ],
    recover: [
      { id: 'def_r1', title: 'Выспаться и восстановить силы', done: false, mode: 'recover' },
      { id: 'def_r2', title: '15 мин прогулка / 1 идея голосом', done: false, mode: 'recover' }
    ]
  };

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
  let editingCheckpointDay = null;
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
    const winterCount = (sprint.shieldDates || []).length;
    const recoverCount = (sprint.recoverDates || []).length;
    return doneVideos * XP_VIDEO + blocksCount * XP_BLOCK + workoutsCount * XP_WORKOUT + detoxCount * XP_DETOX + weeklyCount * XP_WEEKLY + winterCount * 25 + recoverCount * 40;
  }

  function getActiveDates(sprint) {
    const set = new Set();
    sprint.videos.forEach(v => { if (v.done && v.doneDate) set.add(v.doneDate); });
    Object.entries(sprint.dailyBlocks || {}).forEach(([date, map]) => {
      if (Object.values(map).some(Boolean)) set.add(date);
    });
    (sprint.workouts || []).forEach(w => set.add(w.date));
    (sprint.detoxCleanDates || []).forEach(d => set.add(d));
    (sprint.shieldDates || []).forEach(d => set.add(d));
    (sprint.recoverDates || []).forEach(d => set.add(d));
    return set;
  }

  function getTodayMode(sprint) {
    const today = isoToday();
    return (sprint.dayModes && sprint.dayModes[today]) || 'normal';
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

  function haptic(type = 'light') {
    try {
      const hf = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.HapticFeedback;
      if (!hf) return;
      if (type === 'success') hf.notificationOccurred('success');
      else hf.impactOccurred(type);
    } catch {
      // ignore
    }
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

  /* Interactive Winding Journey Map («Путник» — replaces static character!) */
  function renderJourneyMap(sprint, sprintDay, mode) {
    const svg = document.getElementById('journeyMapSvg');
    const stage = document.getElementById('mapStage');
    const snow = document.getElementById('mapSnowLayer');
    const pill = document.getElementById('mapCurrentDayPill');
    if (!svg) return;

    const currentDay = sprintDay.upcoming ? 1 : sprintDay.day;
    pill.textContent = sprintDay.upcoming
      ? `Старт скоро · Д1`
      : `День ${currentDay} / 60`;

    stage.classList.toggle('winter-mode', mode === 'winter');
    if (snow) snow.hidden = mode !== 'winter';

    // Winding road path passing exactly through all 7 checkpoints
    const fullPath = 'M 58 286 C 125 276, 178 262, 184 244 C 190 222, 82 220, 76 198 C 70 176, 174 174, 180 152 C 186 130, 82 130, 76 108 C 70 86, 174 84, 180 64 C 184 48, 156 36, 130 26';

    // Find active segment point along checkpoints based on day progress
    const checkpoints = CHECKPOINTS_DEF;
    let markerX = checkpoints[0].x;
    let markerY = checkpoints[0].y;
    for (let i = 0; i < checkpoints.length - 1; i++) {
      const a = checkpoints[i];
      const b = checkpoints[i + 1];
      if (currentDay >= a.day && currentDay <= b.day) {
        const frac = (currentDay - a.day) / Math.max(1, b.day - a.day);
        markerX = a.x + (b.x - a.x) * frac;
        markerY = a.y + (b.y - a.y) * frac;
        break;
      }
      if (currentDay > b.day) {
        markerX = b.x;
        markerY = b.y;
      }
    }

    // Approximate golden progress stroke using dasharray ratio
    const progressRatio = Math.max(0.03, Math.min(1, (currentDay - 1) / 59));
    const totalLen = 690;
    const dashDone = Math.round(totalLen * progressRatio);

    const cpSvg = checkpoints.map(cp => {
      const passed = !sprintDay.upcoming && currentDay >= cp.day;
      const hasNote = sprint.checkpoints && sprint.checkpoints[cp.day] &&
        (sprint.checkpoints[cp.day].difficulties || sprint.checkpoints[cp.day].changes);
      const stroke = cp.danger ? '#f43f5e' : (passed ? '#fbbf24' : '#64748b');
      const fill = passed ? (cp.danger ? '#fbbf24' : '#fbbf24') : '#121722';
      const labelX = cp.side === 'right' ? cp.x + 17 : cp.x - 17;
      const anchor = cp.side === 'right' ? 'start' : 'end';
      const labelColor = cp.danger ? '#fda4af' : (passed ? '#fef3c7' : '#94a3b8');

      return `
        <g class="cp-node" data-day="${cp.day}" role="button" tabindex="0" aria-label="${cp.title}">
          <circle class="cp-circle" cx="${cp.x}" cy="${cp.y}" r="${cp.day === 60 ? 10 : 8}" fill="${fill}" stroke="${stroke}" stroke-width="2.5" />
          ${hasNote ? `<circle cx="${cp.x}" cy="${cp.y}" r="3" fill="#111827" />` : ''}
          <text x="${labelX}" y="${cp.y + 4}" text-anchor="${anchor}" fill="${labelColor}" font-size="11.5" font-weight="${passed || cp.danger || cp.day === 60 ? '700' : '600'}">${cp.label}</text>
        </g>
      `;
    }).join('');

    const markerColor = mode === 'winter' ? '#60a5fa' : (mode === 'recover' ? '#10b981' : '#fbbf24');
    const markerGlyph = mode === 'winter' ? '🛡' : (mode === 'recover' ? '🔋' : '●');

    svg.innerHTML = `
      <!-- Track background -->
      <path d="${fullPath}" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="10" stroke-linecap="round" />
      <!-- Track progress -->
      <path d="${fullPath}" fill="none" stroke="${markerColor}" stroke-width="6" stroke-linecap="round"
            stroke-dasharray="${dashDone} ${totalLen}" />
      <!-- Checkpoints -->
      ${cpSvg}
      <!-- Active animated marker -->
      <circle class="cp-pulse" cx="${markerX}" cy="${markerY}" r="14" fill="${markerColor}" opacity="0.35" />
      <circle cx="${markerX}" cy="${markerY}" r="9" fill="${markerColor}" stroke="#0b0f17" stroke-width="2" />
      ${mode === 'normal'
        ? `<circle cx="${markerX}" cy="${markerY}" r="3" fill="#0b0f17" />`
        : `<text x="${markerX}" y="${markerY + 3.5}" text-anchor="middle" font-size="10">${markerGlyph}</text>`
      }
    `;

    svg.querySelectorAll('.cp-node').forEach(node => {
      node.addEventListener('click', () => {
        haptic('light');
        openCheckpointModal(Number(node.dataset.day));
      });
    });
  }

  function renderTickTickWidget(sprint, mode) {
    const listEl = document.getElementById('ticktickList');
    const badgeEl = document.getElementById('ticktickBadge');
    if (!listEl) return;

    if (!Array.isArray(sprint.ticktickTasks)) sprint.ticktickTasks = [];
    // Seed defaults for current mode if no tasks exist for it yet
    const modeTasks = sprint.ticktickTasks.filter(t => t.mode === mode || !t.mode);
    if (modeTasks.length === 0) {
      DEFAULT_TT_BY_MODE[mode].forEach(def => {
        sprint.ticktickTasks.push({ ...def, id: `${def.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}` });
      });
      saveState();
    }

    const visible = sprint.ticktickTasks.filter(t => t.mode === mode || !t.mode);
    const doneCount = visible.filter(t => t.done).length;
    badgeEl.textContent = `${doneCount} / ${visible.length}`;

    listEl.innerHTML = '';
    visible.forEach(task => {
      const row = document.createElement('div');
      row.className = 'tt-item' + (task.done ? ' done' : '');
      row.innerHTML = `
        <span class="tt-check">${task.done ? '✓' : ''}</span>
        <span class="tt-text">${escapeHtml(task.title)}</span>
        <button type="button" class="tt-del" title="Удалить">✕</button>
      `;
      row.addEventListener('click', e => {
        if (e.target.classList.contains('tt-del')) return;
        task.done = !task.done;
        saveState();
        if (task.done) {
          haptic('light');
          playChime();
          showToast('✓ Задача выполнена (TickTick)');
        }
        renderTickTickWidget(sprint, mode);
      });
      row.querySelector('.tt-del').addEventListener('click', e => {
        e.stopPropagation();
        sprint.ticktickTasks = sprint.ticktickTasks.filter(x => x.id !== task.id);
        saveState();
        renderTickTickWidget(sprint, mode);
      });
      listEl.appendChild(row);
    });
  }

  function renderDayModeBar(sprint, mode) {
    document.querySelectorAll('#dayModeBar .day-mode-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });

    const banner = document.getElementById('modeStatusBanner');
    if (mode === 'normal') {
      banner.hidden = true;
    } else if (mode === 'winter') {
      banner.hidden = false;
      banner.className = 'mode-status-banner';
      banner.innerHTML = '❄️ <strong>Режим Winterdienst (20–24 ч) — Щит серии включён!</strong> Сегодня тебя никто не штрафует за пропуск съёмки. Серия под защитой, задачи TickTick адаптированы под смену. Вода, тепло и безопасная работа.';
    } else {
      banner.hidden = false;
      banner.className = 'mode-status-banner recover';
      banner.innerHTML = '🔋 <strong>Режим восстановления после смены (+40 XP).</strong> Выспись, нормально поешь и если будут силы — запиши 1 мысль для Reels. Завтра спокойно вернёшься в полный ритм.';
    }
  }

  function openCheckpointModal(day) {
    const sprint = getSprint();
    editingCheckpointDay = day;
    const cp = CHECKPOINTS_DEF.find(c => c.day === day) || CHECKPOINTS_DEF[0];

    document.getElementById('cpModalEyebrow').textContent = `РЫВОК ${sprint.num} · ДЕНЬ ${cp.day}`;
    document.getElementById('cpModalTitle').textContent = cp.title;

    const doneVideos = sprint.videos.filter(v => v.done).length;
    const workouts = (sprint.workouts || []).length;
    const shifts = (sprint.shieldDates || []).length;
    const weekly = (sprint.weeklyReports || []).length;

    document.getElementById('cpStatsGrid').innerHTML = `
      <div class="cp-stat"><strong>${doneVideos}/${sprint.targetCount}</strong><span>Reels готово</span></div>
      <div class="cp-stat"><strong>${workouts}</strong><span>Тренировок</span></div>
      <div class="cp-stat"><strong>${shifts}</strong><span>Смен со щитом</span></div>
      <div class="cp-stat"><strong>${weekly}</strong><span>Отчётов недели</span></div>
    `;

    const saved = (sprint.checkpoints && sprint.checkpoints[cp.day]) || {};
    document.getElementById('cpDifficulties').value = saved.difficulties || '';
    document.getElementById('cpChanges').value = saved.changes || '';

    // Render full history feed
    const feed = document.getElementById('cpHistoryFeed');
    const items = [...(sprint.historyLog || [])].reverse();
    // Also include saved checkpoint reflections
    Object.entries(sprint.checkpoints || {}).forEach(([d, val]) => {
      if (val.difficulties || val.changes) {
        items.push({
          date: `День ${d}`,
          type: 'note',
          text: `${val.difficulties ? 'Трудности: ' + val.difficulties : ''}${val.difficulties && val.changes ? ' · ' : ''}${val.changes ? 'Меняю: ' + val.changes : ''}`
        });
      }
    });

    if (items.length === 0) {
      feed.innerHTML = `<div class="muted small">Пока записей нет — включай режим Winterdienst или сохраняй заметки на точках карты, и здесь соберётся вся история твоего пути!</div>`;
    } else {
      feed.innerHTML = items.map(it => {
        const icon = it.type === 'winter' ? '❄️' : (it.type === 'recover' ? '🔋' : '🗺');
        return `<div class="history-feed-item ${it.type}"><span>${icon} ${escapeHtml(it.text)}</span><span class="muted">${escapeHtml(it.date)}</span></div>`;
      }).join('');
    }

    document.getElementById('checkpointModalBackdrop').hidden = false;
  }

  function closeCheckpointModal() {
    document.getElementById('checkpointModalBackdrop').hidden = true;
    editingCheckpointDay = null;
  }

  /* Render Everything */
  function render() {
    const sprint = getSprint();
    const mode = getTodayMode(sprint);

    renderDayModeBar(sprint, mode);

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
    renderJourneyMap(sprint, sprintDay, mode);
    renderTickTickWidget(sprint, mode);

    // Streak
    const { streak, missedYesterday } = calculateStreak(sprint);
    const streakBox = document.getElementById('streakBox');
    const streakIcon = document.getElementById('streakIcon');
    streakBox.classList.toggle('warning', missedYesterday && mode === 'normal');
    streakIcon.textContent = mode === 'winter' ? '🛡️' : (mode === 'recover' ? '🔋' : '🔥');
    document.getElementById('streakCountText').textContent = mode === 'winter'
      ? `Серия защищена: ${streak} дн.`
      : `Серия: ${streak} дн.`;
    document.getElementById('streakRuleText').textContent = mode === 'winter'
      ? 'Щит Winterdienst активен — 0 штрафов за смену'
      : (missedYesterday
          ? 'Вчера был пропуск — сегодня сделай хотя бы 1 шаг!'
          : 'Правило: никогда не пропускать 2 дня подряд');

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
      haptic('success');
      playChime();
      launchConfetti();
      showToast(`+${XP_VIDEO} XP · Квадратик #${video.index} зажжён!`);
    } else {
      haptic('light');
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
        haptic('light');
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

    // Idea Generator modal
    let currentIdea = null;
    let activeIdeaCat = 'all';

    function pickRandomIdea() {
      const pool = activeIdeaCat === 'all'
        ? REELS_IDEAS
        : REELS_IDEAS.filter(x => x.cat === activeIdeaCat);
      if (!pool.length) return;
      let next = pool[Math.floor(Math.random() * pool.length)];
      if (pool.length > 1 && currentIdea && next.title === currentIdea.title) {
        next = pool[(pool.indexOf(next) + 1) % pool.length];
      }
      currentIdea = next;

      document.getElementById('ideaTag').textContent = next.tag;
      document.getElementById('ideaLocation').textContent = `📍 ${next.loc}`;
      document.getElementById('ideaDuration').textContent = `⏱ ${next.dur}`;
      document.getElementById('ideaTitle').textContent = next.title;
      document.getElementById('ideaHook').textContent = next.hook;
      document.getElementById('ideaOutline').innerHTML = next.outline.map(s => `<li>${escapeHtml(s)}</li>`).join('');

      const card = document.getElementById('ideaCard');
      card.classList.remove('shuffle');
      void card.offsetWidth;
      card.classList.add('shuffle');
    }

    document.getElementById('openIdeaBtn').addEventListener('click', () => {
      haptic('light');
      pickRandomIdea();
      document.getElementById('ideaModalBackdrop').hidden = false;
    });
    document.getElementById('closeIdeaModalBtn').addEventListener('click', () => {
      document.getElementById('ideaModalBackdrop').hidden = true;
    });
    document.getElementById('ideaModalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'ideaModalBackdrop') document.getElementById('ideaModalBackdrop').hidden = true;
    });
    document.getElementById('nextIdeaBtn').addEventListener('click', () => {
      haptic('light');
      pickRandomIdea();
    });
    document.querySelectorAll('#ideaFilters .idea-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        haptic('light');
        document.querySelectorAll('#ideaFilters .idea-chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeIdeaCat = btn.dataset.cat;
        pickRandomIdea();
      });
    });
    document.getElementById('useIdeaBtn').addEventListener('click', () => {
      if (!currentIdea) return;
      const sprint = getSprint();
      const target = sprint.videos.find(v => !v.done) || sprint.videos[0];
      target.title = currentIdea.title;
      target.notes = `Локация: ${currentIdea.loc} · Длительность: ${currentIdea.dur}\nХук: ${currentIdea.hook}`;
      target.script = [
        { block: `Хук: ${currentIdea.hook}`, time: '0:00–0:05' },
        ...currentIdea.outline.map((step, i) => ({
          block: step,
          time: i === 0 ? '0:05–0:25' : i === 1 ? '0:25–0:50' : '0:50–1:10'
        }))
      ];
      if (target.status === 'idea') target.status = 'script';
      saveState();
      document.getElementById('ideaModalBackdrop').hidden = true;
      render();
      haptic('success');
      showToast(`Идея добавлена в квадратик #${target.index}!`);
      openVideoModal(target.index);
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

    // Day mode switcher (Normal / Winterdienst / Recover)
    document.querySelectorAll('#dayModeBar .day-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sprint = getSprint();
        const today = isoToday();
        const newMode = btn.dataset.mode;
        if (!sprint.dayModes) sprint.dayModes = {};
        if (!sprint.shieldDates) sprint.shieldDates = [];
        if (!sprint.recoverDates) sprint.recoverDates = [];
        if (!sprint.historyLog) sprint.historyLog = [];

        sprint.dayModes[today] = newMode;
        if (newMode === 'winter' && !sprint.shieldDates.includes(today)) {
          sprint.shieldDates.push(today);
          sprint.historyLog.push({ date: formatRuDate(today), type: 'winter', text: 'Смена Winterdienst (20–24 ч) — Щит серии включён' });
          playChime();
          showToast('❄️ Щит серии включён (+25 XP) — держись на смене!');
        } else if (newMode === 'recover' && !sprint.recoverDates.includes(today)) {
          sprint.recoverDates.push(today);
          sprint.historyLog.push({ date: formatRuDate(today), type: 'recover', text: 'День восстановления после смены' });
          playChime();
          showToast('🔋 Режим восстановления (+40 XP) — береги силы!');
        } else {
          haptic('light');
        }
        saveState();
        render();
      });
    });

    // Open full history from map button
    document.getElementById('openHistoryBtn').addEventListener('click', () => {
      const sprint = getSprint();
      const sDay = getDayOfSprint(sprint);
      const cur = sDay.upcoming ? 1 : sDay.day;
      const nearest = [...CHECKPOINTS_DEF].reverse().find(c => cur >= c.day) || CHECKPOINTS_DEF[0];
      openCheckpointModal(nearest.day);
    });

    // Checkpoint modal events
    document.getElementById('closeCpModalBtn').addEventListener('click', closeCheckpointModal);
    document.getElementById('closeCpModalBtn2').addEventListener('click', closeCheckpointModal);
    document.getElementById('checkpointModalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'checkpointModalBackdrop') closeCheckpointModal();
    });
    document.getElementById('saveCpModalBtn').addEventListener('click', () => {
      if (editingCheckpointDay === null) return;
      const sprint = getSprint();
      if (!sprint.checkpoints) sprint.checkpoints = {};
      sprint.checkpoints[editingCheckpointDay] = {
        difficulties: document.getElementById('cpDifficulties').value.trim(),
        changes: document.getElementById('cpChanges').value.trim()
      };
      saveState();
      closeCheckpointModal();
      render();
      haptic('success');
      showToast(`Заметка для этапа «День ${editingCheckpointDay}» сохранена!`);
    });

    // TickTick quick add & info modal
    const addTtTask = () => {
      const input = document.getElementById('ticktickQuickInput');
      const title = input.value.trim();
      if (!title) return;
      const sprint = getSprint();
      const mode = getTodayMode(sprint);
      if (!Array.isArray(sprint.ticktickTasks)) sprint.ticktickTasks = [];
      sprint.ticktickTasks.push({ id: `tt_${Date.now()}`, title, done: false, mode });
      input.value = '';
      saveState();
      haptic('light');
      renderTickTickWidget(sprint, mode);
    };
    document.getElementById('ticktickAddBtn').addEventListener('click', addTtTask);
    document.getElementById('ticktickQuickInput').addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); addTtTask(); }
    });
    document.getElementById('openTicktickInfoBtn').addEventListener('click', () => {
      document.getElementById('ticktickModalBackdrop').hidden = false;
    });
    document.getElementById('closeTtModalBtn').addEventListener('click', () => {
      document.getElementById('ticktickModalBackdrop').hidden = true;
    });
    document.getElementById('closeTtModalBtn2').addEventListener('click', () => {
      document.getElementById('ticktickModalBackdrop').hidden = true;
    });
    document.getElementById('ticktickModalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'ticktickModalBackdrop') document.getElementById('ticktickModalBackdrop').hidden = true;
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
