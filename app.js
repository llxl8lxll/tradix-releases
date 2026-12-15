
(() => {
  'use strict';

  const svgIco = (p, lg = false) => `<svg class="${lg ? 'ico-svg-lg' : 'ico-svg'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const ICO = {
    ai: svgIco('<path d="M12 2a4 4 0 0 1 4 4v2h2a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6a2 2 0 0 1 2-2h2V6a4 4 0 0 1 4-4z"/><circle cx="9.5" cy="13" r="1" fill="currentColor"/><circle cx="14.5" cy="13" r="1" fill="currentColor"/>'),
    chart: svgIco('<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>'),
    calendar: svgIco('<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'),
    globe: svgIco('<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
    grid: svgIco('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>'),
    flame: svgIco('<path d="M12 2c1 4 4 6 4 10a4 4 0 1 1-8 0c0-2 1-4 2-6 0 2 1 3 2 3 0-2 0-4 0-7z"/>'),
    layers: svgIco('<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>'),
    refresh: svgIco('<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>'),
    back: svgIco('<polyline points="15 18 9 12 15 6"/>'),
    fwd: svgIco('<polyline points="9 18 15 12 9 6"/>'),
    max: svgIco('<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>'),
    min: svgIco('<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>'),
    trash: svgIco('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>'),
    search: svgIco('<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'),
    db: svgIco('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>'),
    book: svgIco('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>', true),
    target: svgIco('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>', true),
    trend: svgIco('<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>', true),
    shield: svgIco('<path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/>'),
    check: svgIco('<polyline points="20 6 9 17 4 12"/>'),
    x: svgIco('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'),
    play: svgIco('<polygon points="5 3 19 12 5 21 5 3"/>'),
    pause: svgIco('<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'),
    dl: svgIco('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'),
    ul: svgIco('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>'),
    gear: svgIco('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>')
  };


  const STORAGE_KEY = 'trademodel_v9_state_v1';

  const DEFAULT_MODULES = {
    tab_dashboard: true,
    tab_journal: true,
    tab_plan: true,
    tab_liveplan: true,
    tab_tracker: true,
    tab_calc: true,
    tab_stats: true,
    tab_charts: true,
    tab_analysis: true,
    tab_ai: true,
    tab_diary: true,
    tab_settings: true,
    // Dashboard
    mod_dash_nextday: true,
    mod_dash_quickentry: true,
    mod_dash_timer: true,
    mod_dash_checklist: true,
    mod_dash_status: true,
    mod_dash_planvsfact: true,
    mod_dash_level: true,
    mod_dash_safety: true,
    mod_dash_insights: true,
    // Journal
    mod_jrn_stats: true,
    mod_jrn_stoploss: true,
    mod_jrn_search: true,
    // Calculator
    mod_calc_plan: true,
    mod_calc_loss: true,
    mod_calc_save: true,
    mod_calc_stress: true,
    // Stats v7
    mod_stat_hero5: true,
    mod_stat_equity_mini: true,
    mod_stat_reasons_emo: true,
    mod_stat_month_cmp: true,
    mod_stat_violations: true,
    mod_stat_bestworst: true,
    mod_stat_assets_bar: true,
    mod_stat_calendar: true,
    mod_stat_detail: true,
    mod_stat_recs: true,
    mod_stat_breakdowns: true,
    // Charts v7
    mod_chart_equity: true,
    mod_chart_winperf: true,
    mod_chart_avgpl: true,
    mod_chart_daily: true,
    mod_chart_dev: true,
    mod_chart_dd: true,
    mod_header_profile: true,
    mod_plan_chart: true,
    mod_plan_table: true,
    mod_set_sync: true
  };

  const MODULE_META = [
    { group: 'Вкладки навигации', items: [
      { id: 'tab_dashboard', name: 'Вкладка «Дашборд»' },
      { id: 'tab_journal', name: 'Вкладка «Журнал»' },
      { id: 'tab_plan', name: 'Вкладка «План»' },
      { id: 'tab_liveplan', name: 'Вкладка «Живой план»' },
      { id: 'tab_tracker', name: 'Вкладка «Трекер»' },
      { id: 'tab_calc', name: 'Вкладка «Калькулятор»' },
      { id: 'tab_stats', name: 'Вкладка «Статистика»' },
      { id: 'tab_charts', name: 'Вкладка «Графики»' },
      { id: 'tab_analysis', name: 'Вкладка «Анализ (сайты и график)»' },
      { id: 'tab_ai', name: 'Вкладка «AI-Аналитик»' },
      { id: 'tab_diary', name: 'Вкладка «Дневник»' },
      { id: 'tab_settings', name: 'Вкладка «Правила и Настройки»' }
    ]},
    { group: 'Блоки на Дашборде', items: [
      { id: 'mod_dash_nextday', name: 'Следующий торговый день (ставки 1–3)' },
      { id: 'mod_dash_quickentry', name: 'Быстрый ввод сделки (2 клика)' },
      { id: 'mod_dash_timer', name: 'Таймер длительности сделки' },
      { id: 'mod_dash_checklist', name: 'Чек-лист перед сессией (допуск)' },
      { id: 'mod_dash_status', name: 'Состояние, стоп-лосс и оборот' },
      { id: 'mod_dash_planvsfact', name: 'План против факта и прогноз' },
      { id: 'mod_dash_level', name: 'Уровень, лимит и поддержка' },
      { id: 'mod_dash_safety', name: 'Таблица запаса прочности' },
      { id: 'mod_dash_insights', name: 'Аналитика и Профиль' }
    ]},
    { group: 'Блоки в Журнале', items: [
      { id: 'mod_jrn_stats', name: 'Сводка статистики журнала' },
      { id: 'mod_jrn_stoploss', name: 'Настройки стоп-лосса и статуса дня' },
      { id: 'mod_jrn_search', name: 'Поиск и управление днями' }
    ]},
    { group: 'Блоки в Калькуляторе', items: [
      { id: 'mod_calc_plan', name: 'Калькулятор возврата на план' },
      { id: 'mod_calc_loss', name: 'Калькулятор возврата убытка' },
      { id: 'mod_calc_save', name: 'Спасение дня (после 1-го минуса)' },
      { id: 'mod_calc_stress', name: 'Стресс-тест реального винрейта' }
    ]},
    { group: 'Блоки в Статистике v7', items: [
      { id: 'mod_stat_hero5', name: '5 главных KPI-карточек (сверху)' },
      { id: 'mod_stat_equity_mini', name: 'Неоновый график результата vs план' },
      { id: 'mod_stat_reasons_emo', name: 'Рейтинг причин входа и Эмоций' },
      { id: 'mod_stat_month_cmp', name: 'Сравнение месяцев (столбцы)' },
      { id: 'mod_stat_violations', name: 'Анализ нарушений правил' },
      { id: 'mod_stat_bestworst', name: 'Лучшие и худшие дни' },
      { id: 'mod_stat_assets_bar', name: 'Активы и Дни недели с прогресс-барами' },
      { id: 'mod_stat_calendar', name: 'Календарь результатов' },
      { id: 'mod_stat_detail', name: 'Детальная статистика (серии, мин/макс)' },
      { id: 'mod_stat_recs', name: 'Умные рекомендации' },
      { id: 'mod_stat_breakdowns', name: 'Срезы по времени, длительности и направлению' }
    ]},
    { group: 'Графики v7', items: [
      { id: 'mod_chart_equity', name: 'Кривая капитала (План vs Факт)' },
      { id: 'mod_chart_winperf', name: 'Winning Performance (кольцо %)' },
      { id: 'mod_chart_avgpl', name: 'Средний плюс vs Средний минус' },
      { id: 'mod_chart_daily', name: 'Результат по дням (%)' },
      { id: 'mod_chart_dev', name: 'Отклонение от плана (%)' },
      { id: 'mod_chart_dd', name: 'Просадка от пика (%)' }
    ]},
    { group: 'План, Шапка и Сервис', items: [
      { id: 'mod_header_profile', name: 'Профиль (ник, фото, баланс) в шапке' },
      { id: 'mod_plan_chart', name: 'График сравнения во вкладке «План»' },
      { id: 'mod_plan_table', name: 'Таблица по дням во вкладке «План»' },
      { id: 'mod_set_sync', name: 'Блок Excel и переноса в «Настройках»' }
    ]}
  ];

  function createDefaultState() {
    const todayStr = new Date().toISOString().slice(0, 10);
    return {
      activeTab: 'dashboard',
      params: {
        initialBalance: 100,
        dailyPct: 0.302170688,
        planDays: 31,
        startDate: '',
        payoutPct: 0.92,
        totalFunds: '',
        supportActive: false,
        stopLossStreak: 2,
        stopLossDailyPct: 0.20,
        targetDealsPerDay: 3,
        lockOnStopLoss: true
      },
      ui: { theme: 'darkpro', density: 'standard', chartMode: 'balance', journalMode: 'pj', analysisSite: 'tv', analysisUrl: 'https://www.tradingview.com/chart/', analysisFullscreen: false, winNotifications: false },
      analysisMonitor: { observations: [], lastFingerprint: '', selectedSymbol: '', sourceScope: 'all', comparisonSymbols: [], comparisonSets: [], activeComparisonSetId: '', priceSnapshots: [] },
      modeParams: {
        pj: { initialBalance: 100, totalFunds: '', supportActive: false },
        tj: { initialBalance: 0, totalFunds: '', supportActive: false },
        tjplus: { initialBalance: 0, totalFunds: '', supportActive: false }
      },
      profile: {
        traderName: 'Трейдер',
        avatarDataUrl: '',
        mainSession: 'Европа, США',
        sessions: ['Европа', 'США'],
        mainRule: '3 сделки, без догона',
        checklist: [true, true, true, true]
      },
      levels: [
        { name: 'Начинающий', minBal: 0, maxStake: 500 },
        { name: 'Про', minBal: 100, maxStake: 1000 },
        { name: 'Мастер', minBal: 1000, maxStake: 2000 },
        { name: 'Гуру', minBal: 10000, maxStake: 3000 },
        { name: 'VIP', minBal: 10000, maxStake: 5000 },
        { name: 'VIP Elite', minBal: 100000, maxStake: 20000 }
      ],
      rules: [
        'Не более 3 сделок в день (ни на кураже, ни в минус)',
        'Стоп-лосс дня: 2 минуса подряд или -20% — сразу закрыть терминал',
        'Ставка строго по «Живому плану» (без догона и мартингейла)',
        'Вход только по торговому плану (без эмоций и чужих сигналов)',
        'Не торговать за ±15 минут до и после важных новостей',
        'Не входить при тильте, усталости или отвлечении',
        'Проверять % выплаты и спред до открытия сделки',
        'Фиксировать причину входа, эмоцию и вывод сессии в журнале'
      ],
      lists: {
        reasons: ['Отскок от уровня', 'Пробой уровня', 'По плану', 'Тренд', 'Откат', 'Отыгрыш минуса', 'Азарт'],
        emotions: ['Спокойствие', 'Уверенность', 'Азарт', 'Спешка', 'Стресс', 'Усталость'],
        assets: ['EUR/USD', 'GBP/USD', 'USD/JPY', 'EUR/JPY', 'AUD/USD', 'USD/CAD', 'BTC/USDT', 'ETH/USDT', 'XAU/USD', 'GBP/JPY'],
        durations: [
          { label: '5 сек', sec: 5 }, { label: '15 сек', sec: 15 }, { label: '30 сек', sec: 30 },
          { label: '1 мин', sec: 60 }, { label: '3 мин', sec: 180 }, { label: '5 мин', sec: 300 },
          { label: '15 мин', sec: 900 }, { label: '30 мин', sec: 1800 }, { label: '1 час', sec: 3600 }, { label: '4 часа', sec: 14400 }
        ]
      },
      days: [
        { id: 'day_1', date: todayStr, targetSlots: 3, expanded: false, sessionSummary: '', dayRating: 5, entries: [] }
      ],
      calcInputs: { planDealNum: 10, actualBalance: 100, lossBefore: 100, lossAmount: 10, stressWinrate: 70 },
      ai: { apiKey: '', model: 'gemini-flash-latest', webSearch: true, history: [] },
      statsFilter: {
        period: 'Всё время',
        refDate: todayStr,
        fromDate: todayStr,
        toDate: todayStr,
        calMonth: '',
        asset: 'Все',
        reason: 'Все',
        emotion: 'Все'
      },
      modules: { ...DEFAULT_MODULES },
      workspace: {
        active: 'main',
        blankMode: false,
        showBrand: true,
        showProfile: true,
        showBalance: true,
        showNav: true,
        layouts: [{ id: 'main', name: 'Основное', cards: [
          { id: 'balance', type: 'balance', size: 'large' },
          { id: 'today', type: 'today', size: 'medium' },
          { id: 'journal', type: 'journal', size: 'medium' },
          { id: 'quick', type: 'quick', size: 'small' }
        ] }]
      }
    };
  }

  function encodeSyncPayload(obj) {
    const compact = {
      params: obj.params,
      profile: { ...(obj.profile || {}), avatarDataUrl: (obj.profile?.avatarDataUrl || '').length < 6000 ? (obj.profile?.avatarDataUrl || '') : '' },
      days: obj.days,
      ui: obj.ui,
      modeParams: obj.modeParams,
      workspace: obj.workspace
    };
    const json = JSON.stringify(compact);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return 'TM7:' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeSyncPayload(str) {
    let s = (str || '').trim();
    if (s.includes('#sync=')) s = s.split('#sync=')[1].split('&')[0];
    if (s.startsWith('TM7:')) s = s.slice(4);
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function loadState() {
    try {
      if (window.location.hash && window.location.hash.includes('sync=')) {
        try {
          const imported = decodeSyncPayload(window.location.hash);
          const def = createDefaultState();
          const merged = {
            ...def, ...imported,
            params: { ...def.params, ...(imported.params || {}) },
            profile: { ...def.profile, ...(imported.profile || {}) },
            lists: { ...def.lists, ...(imported.lists || {}) },
            calcInputs: { ...def.calcInputs, ...(imported.calcInputs || {}) },
            ai: { ...def.ai, ...(imported.ai || {}) },
            statsFilter: { ...def.statsFilter, ...(imported.statsFilter || {}) },
            modules: { ...def.modules, ...(imported.modules || {}) },
            workspace: imported.workspace || def.workspace,
            analysisMonitor: { ...def.analysisMonitor, ...(imported.analysisMonitor || {}) }
          };
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
          setTimeout(() => showToast(' Данные загружены по публичной ссылке!', 'green'), 350);
          return merged;
        } catch (err) {}
      }
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('trademodel_v6_state_v1');
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return {
        ...def,
        ...parsed,
        params: { ...def.params, ...(parsed.params || {}) },
        profile: { ...def.profile, ...(parsed.profile || {}) },
        lists: { ...def.lists, ...(parsed.lists || {}) },
        calcInputs: { ...def.calcInputs, ...(parsed.calcInputs || {}) },
        ai: { ...def.ai, ...(parsed.ai || {}) },
        statsFilter: { ...def.statsFilter, ...(parsed.statsFilter || {}) },
        ui: { ...def.ui, ...(parsed.ui || {}) },
        modeParams: { ...def.modeParams, ...(parsed.modeParams || {}) },
        modules: { ...def.modules, ...(parsed.modules || {}) },
        workspace: parsed.workspace || def.workspace,
        analysisMonitor: { ...def.analysisMonitor, ...(parsed.analysisMonitor || {}) }
      };
    } catch (e) {
      return createDefaultState();
    }
  }

  let state = loadState();
  let fileHandle = null, fileNeedsPerm = false, pendingHandle = null, lastFileSave = '', saveTimer = null, fileSaving = false, filePending = false;
  let searchHighlightDate = null;
  let chartInstances = {};
  let analysisMonitorTimer = null;

  let timerInterval = null;
  let timerRemaining = 60;
  let timerTotal = 60;
  let timerRunning = false;


  function switchJournalModeGlobal(jm) {
    const prevJm = (state.ui && state.ui.journalMode) || 'pj';
    if (!state.modeParams) {
      state.modeParams = {
        pj: { initialBalance: 100, totalFunds: '', supportActive: false },
        tj: { initialBalance: 0, totalFunds: '', supportActive: false },
        tjplus: { initialBalance: 0, totalFunds: '', supportActive: false }
      };
    }
    state.modeParams[prevJm] = {
      initialBalance: state.params.initialBalance,
      totalFunds: state.params.totalFunds,
      supportActive: state.params.supportActive
    };
    state.ui.journalMode = jm;
    const targetMp = state.modeParams[jm] || (jm === 'pj' ? { initialBalance: 100, totalFunds: '', supportActive: false } : { initialBalance: 0, totalFunds: '', supportActive: false });
    state.params.initialBalance = targetMp.initialBalance;
    state.params.totalFunds = targetMp.totalFunds;
    state.params.supportActive = targetMp.supportActive;

    if (jm === 'tj') {
      state.modules.tab_plan = false;
      state.modules.tab_liveplan = false;
      state.modules.tab_tracker = false;
      state.modules.tab_analysis = false;
    } else if (jm === 'tjplus') {
      state.modules.tab_plan = false;
      state.modules.tab_liveplan = false;
      state.modules.tab_tracker = false;
      state.modules.tab_analysis = true;
    } else {
      state.modules.tab_plan = true;
      state.modules.tab_liveplan = true;
      state.modules.tab_tracker = true;
      state.modules.tab_analysis = false;
    }
    saveState();
  
  function updateNetStatus() {
    const b = document.getElementById('netStatusBadge');
    if (!b) return;
    if (navigator.onLine) {
      b.className = 'badge badge-green';
      b.innerHTML = ICO.globe + ' Онлайн';
    } else {
      b.className = 'badge badge-amber';
      b.textContent = ' Офлайн';
    }
  }
  window.addEventListener('online', () => { updateNetStatus(); if (state.activeTab === 'analysis') renderAnalysis(computeModel()); });
  window.addEventListener('offline', () => { updateNetStatus(); if (state.activeTab === 'analysis') renderAnalysis(computeModel()); });
  updateNetStatus();

  renderAll();
    showToast('Режим: ' + (jm === 'tj' ? 'TJ (Обычный)' : jm === 'tjplus' ? 'TJ+ (Биржи)' : 'PJ (Плановый)'), 'green');
  }

  let dbSaveTimer = null;
  let localSaveTimer = null;
  let saveRevision = 0;
  function saveState() {
    state.meta = state.meta || {}; state.meta.savedAt = Date.now();
    const revision = ++saveRevision;
    // Coalesce bursts of UI changes (sliders, inspector edits, observer updates)
    // so the full state is serialized and written once after the user pauses.
    clearTimeout(localSaveTimer);
    clearTimeout(dbSaveTimer);
    localSaveTimer = setTimeout(() => {
      if (revision !== saveRevision) return;
      let serialized;
      try { serialized = JSON.stringify(state); localStorage.setItem(STORAGE_KEY, serialized); } catch (e) { console.warn('Local cache unavailable',e); }
      if (window.tmBridge && window.tmBridge.saveDb) {
        dbSaveTimer = setTimeout(() => {
          if (revision !== saveRevision) return;
          window.tmBridge.saveDb(state).then(r=>{ if(!r.ok) throw Error(r.error); }).catch(e=>showToast('Ошибка сохранения: '+e.message,'red'));
        }, 150);
      }
    }, 350);
  }
  function sendWinNotify(title, body) {
    if (state.ui && state.ui.winNotifications && window.tmBridge && window.tmBridge.notify) {
      window.tmBridge.notify(title, body);
    }
  }

  // ==================== UTILITIES ====================
  const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  const roundN = (n, d) => { const f = Math.pow(10, d); return Math.round((Number(n) + Number.EPSILON) * f) / f; };
  // ===== Рынки: расчёт PnL и символы TradingView (добавлено в v8) =====
  const toTvSymbol = (asset) => {
    const a = String(asset || '').toUpperCase().replace(/\s+/g, '');
    if (!a) return 'BINANCE:BTCUSDT';
    if (a.includes(':')) return a;
    const parts = a.split('/'); const b = parts[0] || '', q = parts[1] || '';
    const pair = b + q;
    if (['USDT', 'USDC', 'BUSD'].includes(q)) return 'BINANCE:' + pair;
    if (['BTC','ETH','SOL','XRP','BNB','DOGE','ADA','LTC','TON'].includes(b) && (q === 'USD' || q === '')) return 'BINANCE:' + b + 'USDT';
    if (b === 'XAU' || b === 'XAG') return 'OANDA:' + pair;
    const idx = { SPX: 'OANDA:SPX500USD', SPX500: 'OANDA:SPX500USD', NAS100: 'OANDA:NAS100USD', US30: 'OANDA:US30USD', DAX: 'OANDA:DE30EUR', GER40: 'OANDA:DE30EUR' };
    if (idx[a]) return idx[a];
    if (b && q && b.length === 3 && q.length === 3) return 'FX:' + pair;
    return a.replace('/', '');
  };
  const calcMarketPnl = (o) => {
    const n = (x) => { const v = parseFloat(String(x === undefined || x === null ? '' : x).replace(',', '.')); return isFinite(v) ? v : 0; };
    const mk = o.market || 'crypto';
    const d = String(o.dir || '').toLowerCase();
    const sign = (d.startsWith('вни') || d === 'short' || d === 'down' || d === 'sell') ? -1 : 1;
    const entry = n(o.entryPrice), exit = n(o.exitPrice), comm = n(o.comm);
    let pnl = 0, roiPct = 0, posSize = 0;
    if (entry > 0 && exit > 0) {
      const diff = (exit - entry) * sign;
      if (mk === 'crypto') {
        const margin = n(o.margin), lev = Math.max(1, n(o.leverage) || 1);
        posSize = margin * lev; pnl = posSize * diff / entry;
        roiPct = margin > 0 ? roundN((pnl - comm) / margin * 100, 1) : 0;
      } else if (mk === 'forex') {
        const lots = n(o.lots), pipVal = n(o.pipVal) || 10;
        const pipSize = entry < 20 ? 0.0001 : entry < 500 ? 0.01 : 0.1;
        pnl = (diff / pipSize) * pipVal * lots;
      } else if (mk === 'futures') {
        pnl = diff * n(o.pipVal) * n(o.lots);
      }
    }
    return { pnl: round2(pnl - comm), roiPct, posSize: round2(posSize) };
  };
  function mountTv(hostId, file, cfg) {
    const host = document.getElementById(hostId); if (!host) return;
    if (!navigator.onLine) {
      host.innerHTML = '<div style="padding:40px;text-align:center;color:#a69cc4;"><div style="font-size:26px;margin-bottom:8px;"> Нет подключения к интернету</div><div style="font-size:13px;margin-bottom:14px;">Для загрузки графиков TradingView с сайта требуется интернет.</div><button class="btn btn-sm btn-primary" onclick="location.reload()"> Обновить</button></div>';
      return;
    }
    host.innerHTML = '<div class="tradingview-widget-container__widget" style="height:100%;width:100%;"></div>';
    const sc = document.createElement('script');
    sc.type = 'text/javascript'; sc.async = true;
    sc.src = 'https://s3.tradingview.com/external-embedding/' + file;
    sc.innerHTML = JSON.stringify(cfg);
    sc.onerror = () => { host.innerHTML = '<div style="padding:30px;text-align:center;color:#a69cc4;">Нет соединения с TradingView. Проверьте интернет и обновите страницу (F5).</div>'; };
    host.appendChild(sc);
  }
  const fmtMoney = (n) => {
    if (n === '' || n === null || n === undefined || isNaN(n)) return '—';
    const num = Number(n);
    const sign = num < 0 ? '-' : '';
    return sign + '$' + Math.abs(num).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  const fmtPct = (n, dec = 1) => (n === '' || n === null || isNaN(n)) ? '—' : (Number(n) * 100).toFixed(dec) + '%';
  const addDays = (dateStr, offset) => {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    d.setDate(d.getDate() + offset);
    return d.toISOString().slice(0, 10);
  };
  const fmtDateRu = (dateStr) => {
    if (!dateStr) return '—';
    const [y, m, d] = dateStr.split('-');
    return `${d}.${m}.${y}`;
  };
  const getWeekdayRu = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    return ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'][d.getDay()];
  };
  const getSessionFromTime = (timeStr) => {
    if (!timeStr) return '—';
    const h = Number(timeStr.split(':')[0]);
    if (isNaN(h)) return '—';
    if (h >= 0 && h < 8) return 'Азия';
    if (h >= 8 && h < 14) return 'Европа';
    if (h >= 14 && h < 22) return 'США';
    return 'Ночь';
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

  function showToast(msg, type = 'info') {
    const wrap = document.getElementById('toastWrap');
    const el = document.createElement('div');
    el.className = 'toast';
    if (type === 'green') el.style.borderColor = 'var(--green-border)';
    if (type === 'red') el.style.borderColor = 'var(--red-border)';
    if (type === 'amber') el.style.borderColor = 'var(--amber-border)';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  function playBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.32);
    } catch (e) {}
  }

  // ==================== CORE MATH ENGINE ====================
  function computeModel() {
    const p = state.params;
    const initBal = (p.initialBalance !== '' && p.initialBalance !== null && p.initialBalance !== undefined && !isNaN(p.initialBalance)) ? Math.max(0, Number(p.initialBalance)) : 0;
    const dailyPct = Math.max(0.0001, Number(p.dailyPct) || 0.302170688);
    const planDays = Math.min(120, Math.max(1, Math.round(Number(p.planDays) || 31)));
    const payoutPct = Math.max(0.01, Number(p.payoutPct) || 0.92);
    const stakePct = roundN((Math.pow(1 + dailyPct, 1 / 3) - 1) / payoutPct, 8);
    const totalPlanDeals = 3 * planDays;

    const sortedDays = [...state.days].sort((a, b) => (a.date || '').localeCompare(b.date || ''));

    let runningBal = initBal;
    let runningNoViol = initBal;
    let cumProfit = 0;
    let peakProfit = 0;
    let lossStreak = 0, maxLossStreak = 0;
    let winStreak = 0, maxWinStreak = 0;
    let dealCounter = 0;
    let supportTaken = 0, cashNet = 0;
    let totalWins = 0, totalLosses = 0, totalTurnover = 0;
    let maxDrawdownPct = 0, maxDrawdownUsd = 0, currentDrawdownPct = 0;
    let hadAnyLoss = false, returnedCount = 0;

    const flatRows = [];
    const dayStatsMap = {};

    sortedDays.forEach((day, dIdx) => {
      const ds = {
        id: day.id, date: day.date, dayNum: dIdx + 1,
        targetSlots: day.targetSlots || 3, expanded: !!day.expanded,
        sessionSummary: day.sessionSummary || '', dayRating: day.dayRating || 5,
        dayStartBal: runningBal, pnl: 0, dealsCount: 0, turnover: 0, slots: [], entries: []
      };

      (day.entries || []).forEach((entry) => {
        const res = entry.result;
        const stake = Number(entry.stake) || 0;
        const cash = Number(entry.cashAmount) || 0;
        let effPayout = payoutPct;
        if (entry.payoutOverride !== '' && entry.payoutOverride !== null && entry.payoutOverride !== undefined && !isNaN(entry.payoutOverride)) {
          const po = Number(entry.payoutOverride);
          if (po > 0) effPayout = po > 1 ? po / 100 : po;
        }

        const balBefore = runningBal;
        let pnl = 0, balAfter = balBefore;

        const hasManualPnl = entry.pnlOverride !== undefined && entry.pnlOverride !== null && entry.pnlOverride !== '' && !isNaN(entry.pnlOverride);
        if (res === '+') {
          pnl = hasManualPnl ? round2(Math.abs(Number(entry.pnlOverride))) : round2(stake * effPayout);
          balAfter = round2(balBefore + pnl);
          totalWins++; dealCounter++; totalTurnover += stake; ds.dealsCount++; ds.turnover += stake; ds.slots.push('+');
          lossStreak = 0; winStreak++; if (winStreak > maxWinStreak) maxWinStreak = winStreak;
          if (hadAnyLoss) returnedCount++;
        } else if (res === '-') {
          pnl = hasManualPnl ? -round2(Math.abs(Number(entry.pnlOverride))) : -round2(stake);
          balAfter = round2(balBefore + pnl);
          totalLosses++; dealCounter++; totalTurnover += stake; ds.dealsCount++; ds.turnover += stake; ds.slots.push('-');
          lossStreak++; winStreak = 0; hadAnyLoss = true; if (lossStreak > maxLossStreak) maxLossStreak = lossStreak;
        } else if (res === '0') {
          pnl = 0; balAfter = balBefore;
        } else if (res === 'П') {
          pnl = round2(cash); balAfter = round2(balBefore + pnl);
          supportTaken += cash; lossStreak = Math.max(0, lossStreak - 1);
          if (hadAnyLoss) returnedCount++;
        } else if (res === 'В') {
          pnl = 0; balAfter = round2(balBefore - cash); supportTaken -= cash;
        } else if (res === 'Ввод') {
          pnl = 0; balAfter = round2(balBefore + cash); cashNet += cash;
        } else if (res === 'Вывод') {
          pnl = 0; balAfter = round2(balBefore - cash); cashNet -= cash;
        }

        runningBal = balAfter;
        if (res === '+' || res === '-' || res === 'П') {
          cumProfit = round2(cumProfit + pnl);
          ds.pnl = round2(ds.pnl + pnl);
        }
        if (cumProfit > peakProfit) peakProfit = cumProfit;
        const ddUsd = Math.max(0, round2(peakProfit - cumProfit));
        const ddPct = (initBal + peakProfit) > 0 ? ddUsd / (initBal + peakProfit) : 0;
        currentDrawdownPct = ddPct;
        if (ddUsd > maxDrawdownUsd) maxDrawdownUsd = ddUsd;
        if (ddPct > maxDrawdownPct) maxDrawdownPct = ddPct;

        const viol = Number(entry.violatedRule) || 0;
        if (viol === 0) {
          if (res === 'В' || res === 'Вывод') runningNoViol = round2(runningNoViol - cash);
          else if (res === 'Ввод') runningNoViol = round2(runningNoViol + cash);
          else if (res === '+' || res === '-' || res === 'П') runningNoViol = round2(runningNoViol + pnl);
        }

        const computedEntry = {
          ...entry, date: day.date, dayNum: dIdx + 1,
          dealNumGlobal: (res === '+' || res === '-') ? dealCounter : null,
          slotInDay: (res === '+' || res === '-') ? ds.dealsCount : null,
          sessionName: getSessionFromTime(entry.entryTime),
          balBefore, pnl, balAfter, lossStreak, winStreak, cumProfit, ddUsd, ddPct, runningNoViol
        };
        ds.entries.push(computedEntry);
        flatRows.push(computedEntry);
      });
      dayStatsMap[day.date] = ds;
    });

    const unreturnedLosses = Math.max(0, totalLosses - returnedCount);
    const totalDealsWithResult = Math.max(0, totalWins + totalLosses);
    const winrate = totalDealsWithResult > 0 ? totalWins / totalDealsWithResult : 0;
    const avgStake = totalDealsWithResult > 0 ? totalTurnover / totalDealsWithResult : 0;

    const totalFundsVal = (p.totalFunds !== '' && !isNaN(p.totalFunds)) ? Number(p.totalFunds) : initBal;
    const remainder = Math.max(0, totalFundsVal - initBal);
    const availRemainder = Math.max(0, remainder - supportTaken);
    const frozenFunds = p.supportActive ? 0 : availRemainder;
    const supportFunds = p.supportActive ? availRemainder : 0;

    const getLevelInfo = (bal) => {
      const eff = bal + supportFunds;
      let chosen = state.levels[0] || { name: 'Начинающий', minBal: 0, maxStake: 500 };
      let idx = 0;
      for (let i = 0; i < state.levels.length; i++) {
        if (Number(state.levels[i].minBal) <= eff) { chosen = state.levels[i]; idx = i; }
      }
      return { level: chosen, nextLevel: idx + 1 < state.levels.length ? state.levels[idx + 1] : null, idx };
    };

    const origDeals = [];
    let dBal = initBal, splitDealsCount = 0;
    for (let i = 1; i <= totalPlanDeals; i++) {
      const lvlInfo = getLevelInfo(dBal);
      const limit = Number(lvlInfo.level.maxStake) || 500;
      const stake = round2(dBal * stakePct);
      const parts = Math.max(1, Math.ceil(roundN(stake / limit, 6)));
      const profit = round2(stake * payoutPct);
      const balAfter = round2(dBal + profit);
      if (parts > 1) splitDealsCount++;
      origDeals.push({ num: i, day: Math.floor((i-1)/3)+1, balBefore: dBal, limit, stake, parts, profit, balAfter, levelName: lvlInfo.level.name });
      dBal = balAfter;
    }

    const origDays = [];
    for (let d = 1; d <= planDays; d++) {
      const s1 = origDeals[(d-1)*3], s2 = origDeals[(d-1)*3+1], s3 = origDeals[(d-1)*3+2];
      origDays.push({ day: d, balBefore: s1.balBefore, s1, s2, s3, balAfter: s3.balAfter, profit: round2(s3.balAfter - s1.balBefore), levelName: s1.levelName });
    }
    const origFinalBal = origDeals.length ? origDeals[origDeals.length - 1].balAfter : initBal;

    const firstJournalDate = sortedDays.find(d => (d.entries || []).length > 0)?.date || sortedDays[0]?.date || '';
    const effectiveStartDate = p.startDate || firstJournalDate || new Date().toISOString().slice(0, 10);

    const activeJournalDays = sortedDays.filter(d => (d.entries || []).some(e => e.result === '+' || e.result === '-'));
    const lastDayObj = activeJournalDays.length ? dayStatsMap[activeJournalDays[activeJournalDays.length - 1].date] : null;
    const lastDayDate = lastDayObj ? lastDayObj.date : '';
    const lastDayStartBal = lastDayObj ? lastDayObj.dayStartBal : runningBal;
    const lastDayPnl = lastDayObj ? lastDayObj.pnl : 0;
    const lastDayDeals = lastDayObj ? lastDayObj.dealsCount : 0;

    let stopStatus = 'Сделок пока нет', stopStatusType = 'muted';
    if (totalDealsWithResult > 0) {
      if (lossStreak >= p.stopLossStreak || (lastDayStartBal > 0 && lastDayPnl <= -p.stopLossDailyPct * lastDayStartBal)) {
        stopStatus = 'СТОП: хватит на сегодня'; stopStatusType = 'red';
      } else if (lastDayDeals >= p.targetDealsPerDay || (lastDayStartBal > 0 && lastDayPnl >= dailyPct * lastDayStartBal)) {
        stopStatus = (lastDayStartBal > 0 && lastDayPnl >= dailyPct * lastDayStartBal) ? 'ЦЕЛЬ ДНЯ ВЫПОЛНЕНА — СТОП' : 'ЛИМИТ СДЕЛОК НА ДЕНЬ — СТОП'; stopStatusType = 'amber';
      } else {
        stopStatus = 'Можно торговать'; stopStatusType = 'green';
      }
    }

    const liveDays = [];
    let liveBal = initBal;
    for (let d = 1; d <= planDays; d++) {
      const dateForDay = effectiveStartDate ? addDays(effectiveStartDate, d - 1) : '';
      const ds = dateForDay ? dayStatsMap[dateForDay] : null;
      const factBal = ds && ds.entries.length > 0 ? ds.entries[ds.entries.length - 1].balAfter : null;
      const factDeals = ds ? ds.dealsCount : 0;
      let source = 'план';
      if (factBal !== null) source = (dateForDay === lastDayDate && factDeals < 3) ? 'в процессе' : 'факт';
      else if (dateForDay && lastDayDate && dateForDay <= lastDayDate) source = 'пропуск';

      let s1 = 0, s2 = 0, s3 = 0, balAfter = liveBal;
      if (source === 'факт') {
        const te = ds.entries.filter(e => e.result === '+' || e.result === '-');
        s1 = te[0] ? Number(te[0].stake) : 0; s2 = te[1] ? Number(te[1].stake) : 0; s3 = te[2] ? Number(te[2].stake) : 0;
        balAfter = factBal;
      } else if (source === 'в процессе') {
        const te = ds.entries.filter(e => e.result === '+' || e.result === '-');
        s1 = te[0] ? Number(te[0].stake) : round2(liveBal * stakePct);
        if (factDeals >= 2 && te[1]) {
          s2 = Number(te[1].stake); s3 = round2(factBal * stakePct); balAfter = round2(factBal + round2(s3 * payoutPct));
        } else if (factDeals === 1) {
          s2 = round2(factBal * stakePct); s3 = round2((factBal + round2(s2 * payoutPct)) * stakePct);
          balAfter = round2(factBal + round2(s2 * payoutPct) + round2(s3 * payoutPct));
        } else {
          s2 = round2((liveBal + round2(s1 * payoutPct)) * stakePct);
          s3 = round2((liveBal + round2(s1 * payoutPct) + round2(s2 * payoutPct)) * stakePct);
          balAfter = round2(liveBal + round2(s1 * payoutPct) + round2(s2 * payoutPct) + round2(s3 * payoutPct));
        }
      } else if (source === 'пропуск') {
        balAfter = liveBal;
      } else {
        s1 = round2(liveBal * stakePct);
        s2 = round2((liveBal + round2(s1 * payoutPct)) * stakePct);
        s3 = round2((liveBal + round2(s1 * payoutPct) + round2(s2 * payoutPct)) * stakePct);
        balAfter = round2(liveBal + round2(s1 * payoutPct) + round2(s2 * payoutPct) + round2(s3 * payoutPct));
      }
      const dayProfit = source === 'факт' ? ds.pnl : round2(balAfter - liveBal);
      const origDay = origDays[d - 1];
      liveDays.push({
        day: d, date: dateForDay, dealsCount: source === 'факт' ? factDeals : (source === 'пропуск' ? 0 : 3),
        balBefore: liveBal, s1, s2, s3, balAfter, profit: dayProfit, source,
        origBalAfter: origDay ? origDay.balAfter : origFinalBal,
        consequenceUsd: round2(balAfter - (origDay ? origDay.balAfter : origFinalBal))
      });
      liveBal = balAfter;
    }

    const liveFinalBal = liveDays.length ? liveDays[liveDays.length - 1].balAfter : initBal;
    const planConsequenceUsd = round2(liveFinalBal - origFinalBal);
    const planConsequencePct = origFinalBal > 0 ? planConsequenceUsd / origFinalBal : 0;

    let nextDate = effectiveStartDate;
    if (lastDayDate) nextDate = (lastDayDeals < 3 && stopStatus !== 'СТОП: хватит на сегодня') ? lastDayDate : addDays(lastDayDate, 1);
    const nextDayNum = Math.max(1, Math.round((new Date(nextDate + 'T00:00:00') - new Date(effectiveStartDate + 'T00:00:00')) / 86400000) + 1);
    const nextLiveDay = (nextDayNum >= 1 && nextDayNum <= planDays) ? liveDays[nextDayNum - 1] : null;
    const nextRecommendedStake = round2(runningBal * stakePct);
    const curLevelInfo = getLevelInfo(runningBal);

    const planAtDealCount = totalDealsWithResult === 0 ? initBal : origDeals[Math.min(totalDealsWithResult, totalPlanDeals) - 1].balAfter;
    const devUsd = round2(runningBal - planAtDealCount);
    const devPct = planAtDealCount > 0 ? devUsd / planAtDealCount : 0;

    const dealsRemaining = Math.max(0, totalPlanDeals - totalDealsWithResult);
    const daysRemainingPlan = Math.ceil(dealsRemaining / 3);
    const withdrawTotal = flatRows.filter(r => r.result === 'В').reduce((s, r) => s + (Number(r.cashAmount) || 0), 0);
    let pacePerDeal = null, daysAtPace = null;
    if (totalDealsWithResult > 0 && (runningBal + withdrawTotal) > 0) {
      pacePerDeal = Math.pow((runningBal + withdrawTotal) / initBal, 1 / totalDealsWithResult) - 1;
      if (runningBal >= origFinalBal) daysAtPace = 0;
      else if (pacePerDeal > 0) daysAtPace = Math.ceil(Math.log(origFinalBal / runningBal) / Math.log(1 + pacePerDeal) / 3);
    }

    return {
      initBal, dailyPct, planDays, payoutPct, stakePct, totalPlanDeals,
      sortedDays, flatRows, dayStatsMap,
      runningBal, runningNoViol, cumProfit, peakProfit,
      lossStreak, maxLossStreak, winStreak, maxWinStreak,
      totalWins, totalLosses, totalDealsWithResult, winrate,
      totalTurnover, avgStake, supportTaken, cashNet,
      maxDrawdownPct, maxDrawdownUsd, currentDrawdownPct, unreturnedLosses,
      remainder, availRemainder, frozenFunds, supportFunds,
      curLevelInfo, getLevelInfo, origDeals, origDays, origFinalBal, splitDealsCount,
      effectiveStartDate, lastDayDate, lastDayStartBal, lastDayPnl, lastDayDeals,
      stopStatus, stopStatusType, liveDays, liveFinalBal, planConsequenceUsd, planConsequencePct,
      nextDate, nextDayNum, nextLiveDay, nextRecommendedStake,
      planAtDealCount, devUsd, devPct, dealsRemaining, daysRemainingPlan, pacePerDeal, daysAtPace
    };
  }

  // ==================== NAVIGATION ====================
  const TABS_DEF = [
    { id: 'dashboard', label: 'Дашборд', modKey: 'tab_dashboard' },
    { id: 'journal', label: 'Журнал', modKey: 'tab_journal' },
    { id: 'plan', label: 'План', modKey: 'tab_plan' },
    { id: 'liveplan', label: 'Живой план', modKey: 'tab_liveplan' },
    { id: 'tracker', label: 'Трекер', modKey: 'tab_tracker' },
    { id: 'calc', label: 'Калькулятор', modKey: 'tab_calc' },
    { id: 'stats', label: 'Статистика', modKey: 'tab_stats' },
    { id: 'charts', label: 'Графики', modKey: 'tab_charts' },
    { id: 'analysis', label: 'Анализ' },
    { id: 'ai', label: 'AI-Аналитик', modKey: 'tab_ai' },
    { id: 'diary', label: 'Дневник', modKey: 'tab_diary' },
    { id: 'settings', label: 'Настройки', modKey: 'tab_settings' },
    {id:'terminal',label:'Панель'}
  ];

  function renderNav(m) {
    const nav = document.getElementById('navTabs');
    nav.innerHTML = '';
    let summary=document.getElementById('tdSummary');
    if(!summary){
      summary=document.createElement('div');summary.id='tdSummary';
      document.querySelector('.topbar-row-top').insertBefore(summary,document.querySelector('.header-actions'));
    }
    summary.innerHTML='<span>Баланс <b>'+esc(fmtMoney(m.runningBal))+'</b></span><span>Сделки <b>'+Number(m.totalDealsWithResult||0)+'</b></span><span>Результат <b class="'+(m.runningBal>=Number(state.params.initialBalance)?'td-up':'td-down')+'">'+esc(fmtMoney(m.runningBal-Number(state.params.initialBalance||0)))+'</b></span>';
    const workspaceBtn = document.getElementById('btnOpenWorkspace');
    if (workspaceBtn) {
      workspaceBtn.classList.toggle('active', state.activeTab === 'workspace');
      workspaceBtn.onclick = () => { state.activeTab = 'workspace'; saveState(); renderAll(); };
    }
    const curJm = (state.ui && state.ui.journalMode) || 'pj';
    TABS_DEF.forEach(t => {
      if (t.onlyMode && t.onlyMode !== curJm) return;
      if (t.modKey && !state.modules[t.modKey]) return;
      const btn = document.createElement('button');
      btn.className = 'nav-tab' + (state.activeTab === t.id ? ' active' : '') + (t.id === 'dev' ? ' dev-tab' : '');
      btn.dataset.section = t.id;
      btn.textContent = t.label;
      btn.addEventListener('click', () => { state.activeTab = t.id; saveState(); renderAll(); });
      nav.appendChild(btn);
    });
    const activeDef = TABS_DEF.find(t => t.id === state.activeTab);
    if (state.activeTab === 'workspace' && workspaceBtn) { /* standalone destination */ }
    else if (activeDef && ((activeDef.onlyMode && activeDef.onlyMode !== curJm) || (activeDef.modKey && !state.modules[activeDef.modKey]))) {
      state.activeTab = 'dashboard';
    }
    const jm = (state.ui && state.ui.journalMode) || 'pj';
    const lvlName = m.curLevelInfo.level.name;
    const ringColors = {
      'Начинающий': { color: '#94a3b8', glow: 'rgba(148,163,184,0.45)' },
      'Про': { color: '#10b981', glow: 'rgba(16,185,129,0.55)' },
      'Мастер': { color: '#38bdf8', glow: 'rgba(56,189,248,0.6)' },
      'Гуру': { color: '#a855f7', glow: 'rgba(168,85,247,0.6)' },
      'VIP': { color: '#f59e0b', glow: 'rgba(245,158,11,0.65)' },
      'VIP Elite': { color: '#f43f5e', glow: 'rgba(244,63,94,0.75)' }
    };
    const ring = ringColors[lvlName] || ringColors['Про'];

    const subEl = document.getElementById('headerSubInfo');
    if (jm !== 'tj' && m.origFinalBal > 0) {
      subEl.textContent = `Цель: ${fmtMoney(m.origFinalBal)}`;
      subEl.style.display = 'block';
    } else {
      subEl.textContent = '';
      subEl.style.display = 'none';
    }

    const nick = (state.profile.traderName || 'Трейдер').trim() || 'Трейдер';
    const initials = nick.slice(0, 2).toUpperCase();
    const avEl = document.getElementById('headerAvatar');
    if (avEl) {
      avEl.innerHTML = state.profile.avatarDataUrl
        ? `<img src="${state.profile.avatarDataUrl}" alt="${esc(nick)}">`
        : esc(initials);
      avEl.style.borderColor = ring.color;
      avEl.style.boxShadow = `0 0 12px ${ring.glow}`;
    }
    const nkEl = document.getElementById('headerNick');
    if (nkEl) nkEl.textContent = nick;
    const blEl = document.getElementById('headerBal');
    if (blEl) blEl.textContent = fmtMoney(m.runningBal);
    const profBtn = document.getElementById('btnOpenProfile');
    if (profBtn) profBtn.classList.toggle('mod-hidden', !state.modules.mod_header_profile || state.workspace?.showProfile===false);
    const gearBtn = document.getElementById('btnOpenDevGear');
    if (gearBtn) gearBtn.classList.toggle('active', state.activeTab === 'dev');
    const _validThemes = ['darkpro','obsidian','bloomberg','neonblue','minimal']; document.body.dataset.theme = (state.ui && _validThemes.includes(state.ui.theme)) ? state.ui.theme : 'darkpro';
    document.body.dataset.density = (state.ui && state.ui.density) || 'standard';

    const appName='TRADIX';
    const brandNameEl = document.getElementById('brandAppName');
    if (brandNameEl) brandNameEl.textContent = appName;
    const brandTitle = document.querySelector('.brand-title');
    if (brandTitle) {
      const edition = brandTitle.querySelector('.brand-edition');
      if (edition) edition.textContent = 'PERSONAL TRADING INTELLIGENCE';
    }
    document.title = appName + ' — Personal Trading Intelligence';
    if (window.tmBridge?.setWindowTitle) window.tmBridge.setWindowTitle(appName);
    const profileButton=document.getElementById('btnOpenProfile'); if(profileButton) profileButton.classList.toggle('mod-hidden', state.workspace?.showProfile===false || !state.modules.mod_header_profile);
    const supportButton=document.getElementById('btnOpenSupport'); if(supportButton) supportButton.classList.toggle('mod-hidden', state.workspace?.showBalance===false);
    const navElement=document.getElementById('navTabs'); if(navElement) navElement.classList.toggle('mod-hidden', state.workspace?.showNav===false || !!state.workspace?.blankMode);
    const logoEl = document.getElementById('brandLogoIcon');
    const badgeEl = document.getElementById('brandModeBadge');
    if (logoEl && badgeEl) {
      // TRADIX identity stays constant; only the active journal mode changes.
      if (jm === 'tj') {
        badgeEl.textContent = 'Обычный';
        badgeEl.className = 'badge badge-purple';
      } else if (jm === 'tjplus') {
        badgeEl.textContent = 'Биржи';
        badgeEl.className = 'badge badge-amber';
      } else {
        badgeEl.textContent = 'План';
        badgeEl.className = 'badge badge-cyan';
      }
    }
    window.TradixShell?.render({
      workspace: state.workspace ||= createDefaultState().workspace,
      balance:fmtMoney(m.runningBal),profileEnabled:!!state.modules.mod_header_profile,
      tabs:TABS_DEF,active:state.activeTab,
      save(){saveState(); renderNav(computeModel()); if(['workspace','terminal'].includes(state.activeTab))renderWorkspace(computeModel());},
      focusCard(card){state.workspace.selectedCardId=card.id;state.workspace.panelInspect=false;state.workspace.panelAdd=false;state.workspace.terminal.scrollY=card.box?.y||0;state.workspace.terminal.scrollX=card.box?.x||0;state.activeTab='terminal';saveState();renderAll();},
      visit(id){state.workspace.active=id;state.workspace.selectedCardId=null;state.activeTab='workspace';saveState();renderAll();}
    });
    document.querySelectorAll('#modeSwitcherMenu .mode-opt').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.jm === jm);
    });
  }

  function modCls(modKey, extra = '') { return 'td-key-'+modKey+' '+(state.modules[modKey] ? '' : 'mod-hidden ') + extra; }

  function renderAll() {
    const m = computeModel();
    renderNav(m);
    renderModePills(); setSavePill();
    document.querySelectorAll('.tab-view').forEach(el => el.classList.add('hidden'));
    window.TradixMarkets?.stop();window.TradixTerminal?.stop();
    if(!['workspace','terminal'].includes(state.activeTab))document.getElementById('tab-workspace')?.replaceChildren();
    document.body.dataset.section=state.activeTab;
    const activeEl = document.getElementById('tab-' + (state.activeTab==='terminal'?'workspace':state.activeTab));
    if (activeEl) activeEl.classList.remove('hidden');

    // Analysis webviews remain mounted while another app section is selected; their observers continue in background.
    if (state.activeTab !== 'workspace') { if (wsMarketSocket) { try { wsMarketSocket.close(); } catch (_) {} wsMarketSocket = null; } if (wsMarketDepthSocket) { try { wsMarketDepthSocket.close(); } catch (_) {} wsMarketDepthSocket = null; } if (wsMarketTimer) { clearInterval(wsMarketTimer); wsMarketTimer = null; } }
    if (['workspace','terminal'].includes(state.activeTab)) renderWorkspace(m);
    else if (state.activeTab === 'dashboard') renderDashboard(m);
    else if (state.activeTab === 'journal') renderJournal(m);
    else if (state.activeTab === 'plan') renderPlan(m);
    else if (state.activeTab === 'liveplan') renderLivePlan(m);
    else if (state.activeTab === 'tracker') renderTracker(m);
    else if (state.activeTab === 'calc') renderCalc(m);
    else if (state.activeTab === 'stats') renderStats(m);
    else if (state.activeTab === 'charts') renderCharts(m);
    else if (state.activeTab === 'analysis') renderAnalysis(m);
    else if (state.activeTab === 'ai') renderAiAnalyst(m);
    else if (state.activeTab === 'diary') renderDiary(m);
    else if (state.activeTab === 'settings') renderSettings(m);
    else if (state.activeTab === 'dev') renderDev(m);
    window.TradixSections?.render(state.activeTab,state.workspace,saveState);
  }

  // ==================== WORKSPACE ====================
  let wsMarketSocket = null;
  let wsMarketDepthSocket = null;
  let wsMarketTimer = null;
  const WS_INTERVALS = ['1m','3m','5m','15m','30m','1h','4h','1d'];
  const WS_WIDGETS = [
    ...(window.TradixMarkets?.widgets||[]),
    ...(window.TradixTerminal?.widgets||[]).filter(([type])=>type.startsWith('spot_')).map(([type,title])=>({type,title,size:'large',category:'Binance Spot'})),
    { type: 'custom', title: 'Свободная карточка / конструктор', size: 'large', category: 'Конструктор' },
    { type: 'balance', title: 'Баланс и результат', size: 'medium', category: 'Финансы' },
    { type: 'equity', title: 'Эквити / капитал', size: 'medium', category: 'Финансы' },
    { type: 'today', title: 'Сегодня', size: 'small', category: 'Финансы' },
    { type: 'performance', title: 'Эффективность / Win Rate', size: 'medium', category: 'Аналитика' },
    { type: 'profitfactor', title: 'Profit Factor', size: 'small', category: 'Аналитика' },
    { type: 'drawdown', title: 'Просадка', size: 'small', category: 'Аналитика' },
    { type: 'journal', title: 'Последние сделки', size: 'large', category: 'Журнал' },
    { type: 'quick', title: 'Быстрые переходы', size: 'small', category: 'Организация' },
    { type: 'notes', title: 'Заметки трейдера', size: 'medium', category: 'Организация' },
    { type: 'text', title: 'Текстовый блок', size: 'medium', category: 'Организация' },
    { type: 'market', title: 'Рыночные котировки', size: 'medium', category: 'Рынок' },
    { type: 'orderbook', title: 'Стакан заявок', size: 'medium', category: 'Рынок' },
    { type: 'tape', title: 'Лента сделок', size: 'medium', category: 'Рынок' },
    { type: 'volume', title: 'Объёмы', size: 'medium', category: 'Рынок' },
    { type: 'chart_candles', title: 'Свечной график', size: 'large', category: 'Графики' },
    { type: 'chart_line', title: 'Линейный график', size: 'large', category: 'Графики' },
    { type: 'chart_area', title: 'Area-график', size: 'large', category: 'Графики' },
    { type: 'chart_bar', title: 'Столбчатый график', size: 'medium', category: 'Графики' },
    { type: 'diagram_pie', title: 'Круговая диаграмма', size: 'medium', category: 'Диаграммы' },
    { type: 'diagram_donut', title: 'Кольцевая диаграмма', size: 'medium', category: 'Диаграммы' },
    { type: 'risk', title: 'Калькулятор позиции', size: 'medium', category: 'Риск' },
    { type: 'rr', title: 'Risk / Reward', size: 'medium', category: 'Риск' },
    { type: 'sessions', title: 'Торговые сессии', size: 'medium', category: 'Время' },
    { type: 'calendar', title: 'Экономический календарь', size: 'medium', category: 'Время' },
    { type: 'binary', title: 'Бинарные опционы', size: 'medium', category: 'Рынки' },
    { type: 'futures', title: 'Фьючерсный контракт', size: 'medium', category: 'Рынки' },
    { type: 'crypto', title: 'Крипто-инструменты', size: 'medium', category: 'Рынки' },
    { type: 'backtest', title: 'Backtest / тест стратегии', size: 'medium', category: 'Песочница' },
    { type: 'demo', title: 'Demo-баланс', size: 'small', category: 'Песочница' },
    { type: 'ai', title: 'AI-анализ результатов', size: 'medium', category: 'AI' },
    { type: 'observer_status', title: 'Статус мониторинга', size: 'small', category: 'Мониторинг' },
    { type: 'observer_log', title: 'Блокнот наблюдений', size: 'large', category: 'Мониторинг' },
    { type: 'observer_symbols', title: 'Обнаруженные инструменты', size: 'medium', category: 'Мониторинг' },
    { type:'viewport_feed', title:'Лента открытых страниц',size:'large',category:'Мониторинг' },
    { type: 'observer_rows', title: 'Табличные данные сайта', size: 'large', category: 'Мониторинг' },
    { type: 'observer_chart', title: 'Мини-график наблюдаемых значений', size: 'medium', category: 'Мониторинг' },
    { type: 'observer_metric', title: 'Показатель наблюдения', size: 'small', category: 'Мониторинг' },
    { type: 'observer_analytics', title: 'Рыночная статистика', size: 'large', category: 'Мониторинг' },
    { type: 'module_dashboard', title: 'Модуль: Дашборд', size: 'large', category: 'Модули приложения' },
    { type: 'module_journal', title: 'Модуль: Журнал', size: 'large', category: 'Модули приложения' },
    { type: 'module_calc', title: 'Модуль: Калькулятор', size: 'medium', category: 'Модули приложения' },
    { type: 'module_stats', title: 'Модуль: Статистика', size: 'large', category: 'Модули приложения' },
    { type: 'module_charts', title: 'Модуль: Графики', size: 'large', category: 'Модули приложения' },
    { type: 'module_analysis', title: 'Модуль: Анализ и браузер', size: 'large', category: 'Модули приложения' },
    { type: 'module_plan', title: 'Модуль: План', size: 'medium', category: 'Модули приложения' },
    { type: 'module_diary', title: 'Модуль: Дневник', size: 'medium', category: 'Модули приложения' },
    { type: 'module_tracker', title: 'Модуль: Трекер', size: 'large', category: 'Модули приложения' },
    { type: 'module_liveplan', title: 'Модуль: Живой план', size: 'large', category: 'Модули приложения' },
    { type: 'module_ai', title: 'Модуль: AI-аналитик', size: 'medium', category: 'Модули приложения' },
    { type: 'module_settings', title: 'Модуль: Настройки', size: 'medium', category: 'Модули приложения' },
    { type: 'trader_profile', title: 'Профиль трейдера', size: 'small', category: 'Панель приложения' },
    { type: 'account_balance', title: 'Баланс аккаунта', size: 'small', category: 'Панель приложения' },
  ];

  function getWorkspaceLayout() {
    if (!state.workspace || typeof state.workspace !== 'object') state.workspace = createDefaultState().workspace;
    if (!Array.isArray(state.workspace.layouts)) state.workspace.layouts = createDefaultState().workspace.layouts;
    let layout = state.workspace.layouts.find(x => x.id === state.workspace.active);
    if (!layout) { layout = state.workspace.layouts[0]; state.workspace.active = layout.id; }
    if (!Array.isArray(layout.cards)) layout.cards = [];
    if (!layout.marketContext) layout.marketContext = 'all';
    if (!layout.symbol) layout.symbol = 'BTCUSDT';
    if (!layout.interval || !WS_INTERVALS.includes(layout.interval)) layout.interval = '1m';
    if (!layout.sandboxMode) layout.sandboxMode = 'live';
    if (!layout.demo) layout.demo = { balance: 10000, currency: 'USD' };
    return layout;
  }

  function normalizeObservedSymbol(value) {
    return String(value || '').replace(/[^A-Z0-9]/gi, '').toUpperCase();
  }

  function observedSymbolMatches(candidate, wanted) {
    const a = normalizeObservedSymbol(candidate), b = normalizeObservedSymbol(wanted);
    if (!b) return true;
    // Exact normalized identity only: substring matching mixed BTC/USD with USD/JPY.
    return !!a && a === b;
  }

  function getActiveAnalysisHost() {
    const activeUrl = String(state.ui?.analysisUrl || '');
    return ((activeUrl.match(/^https?:\/\/[^/]+/i) || [''])[0]).toLowerCase();
  }

  function getLatestObservedItem(symbol, options = {}) {
    const observations = state.analysisMonitor?.observations || [];
    const wanted = normalizeObservedSymbol(symbol || state.analysisMonitor?.selectedSymbol || '');
    const activeHost = options.ignoreHost || state.analysisMonitor?.sourceScope !== 'current' ? '' : getActiveAnalysisHost();
    for (let i = observations.length - 1; i >= 0; i--) {
      const item = observations[i];
      const itemHost = ((String(item.url || '').match(/^https?:\/\/[^/]+/i) || [''])[0]).toLowerCase();
      if (activeHost && itemHost && activeHost !== itemHost) continue;
      const symbols = item.parsed?.symbols || [];
      if (!wanted || symbols.some(candidate => observedSymbolMatches(candidate, wanted))) return item;
    }
    return null;
  }

  function getObservedSeries(symbol, metricKey = 'price', limit = 120) {
    const observations = state.analysisMonitor?.observations || [];
    const wanted = normalizeObservedSymbol(symbol || state.analysisMonitor?.selectedSymbol || '');
    const activeHost = state.analysisMonitor?.sourceScope === 'current' ? getActiveAnalysisHost() : '';
    const series = [];
    observations.forEach(item => {
      const itemHost = ((String(item.url || '').match(/^https?:\/\/[^/]+/i) || [''])[0]).toLowerCase();
      if (activeHost && itemHost && activeHost !== itemHost) return;
      const parsed = item.parsed || {};
      const symbols = parsed.symbols || [];
      if (wanted && !symbols.some(candidate => observedSymbolMatches(candidate, wanted))) return;
      const symbolKey = normalizeObservedSymbol(symbols.find(candidate => observedSymbolMatches(candidate, wanted)) || symbols[0] || wanted);
      const scopedMetrics = parsed.bySymbol?.[symbolKey]?.metrics;
      // Multi-instrument pages must use row-attributed values; legacy page-wide metrics are safe only for a single detected instrument.
      const value = scopedMetrics?.[metricKey] ?? (symbols.length <= 1 ? parsed.metrics?.[metricKey] : null);
      if (Number.isFinite(Number(value)) && value !== null && value !== '') series.push({ at: item.at, value: Number(value), symbol: symbols.find(candidate => observedSymbolMatches(candidate, wanted)) || symbols[0] || wanted });
    });
    return series.slice(-Math.max(1, Math.min(500, Number(limit) || 120)));
  }

  function calculateObservedAnalytics(series, tolerancePct = 0.15) {
    const points = (Array.isArray(series) ? series : []).filter(p => Number.isFinite(Number(p.value)) && Number.isFinite(Number(p.at))).map(p => ({ at: Number(p.at), value: Number(p.value) })).sort((a,b) => a.at-b.at);
    if (!points.length) return { count: 0, first: null, last: null, change: null, changePct: null, min: null, max: null, average: null, rangePct: null, volatilityPct: null, trend: 'Нет данных', support: null, resistance: null, supportTouches: 0, resistanceTouches: 0, durationMs: 0 };
    const values = points.map(p=>p.value), first=values[0], last=values[values.length-1], min=Math.min(...values), max=Math.max(...values), average=values.reduce((a,b)=>a+b,0)/values.length;
    const change=last-first, changePct=first!==0?change/Math.abs(first)*100:null;
    const returns=[]; for(let i=1;i<values.length;i++) if(values[i-1]!==0) returns.push((values[i]-values[i-1])/Math.abs(values[i-1])*100);
    const volatilityPct=returns.length?Math.sqrt(returns.reduce((a,b)=>a+b*b,0)/returns.length):null;
    const rangePct=average!==0?(max-min)/Math.abs(average)*100:null;
    const tolerance=Math.max(Math.abs(average)*Math.max(0,Number(tolerancePct)||0)/100, Number.EPSILON);
    const countTouches=level=>points.reduce((n,p)=>n+(Math.abs(p.value-level)<=tolerance?1:0),0);
    const supportTouches=countTouches(min), resistanceTouches=countTouches(max);
    return { count: points.length, first, last, change, changePct, min, max, average, rangePct, volatilityPct, trend: change>0?'Восходящее':change<0?'Нисходящее':'Боковое', support:min, resistance:max, supportTouches, resistanceTouches, durationMs:Math.max(0,points[points.length-1].at-points[0].at), tolerance };
  }

  function getObservedWindowSeries(symbol, metricKey = 'price', limit = 500, range = 'all', now = Date.now()) {
    const series = getObservedSeries(symbol, metricKey, limit);
    const durations = { '1h': 3600000, '24h': 86400000, '7d': 604800000, '30d': 2592000000 };
    const duration = durations[range];
    return duration ? series.filter(point => point.at >= now - duration) : series;
  }

  const observerCanvasCache = new WeakMap();
  function drawObserverLine(canvas, points, style = 'line') {
    if (!canvas) return;
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;
    const source = points || [];
    const last = source[source.length - 1];
    const signature = `${style}|${source.length}|${last ? last.at + ':' + last.value : ''}|${canvas.clientWidth || 0}`;
    if (observerCanvasCache.get(canvas) === signature) return;
    observerCanvasCache.set(canvas, signature);
    const w = canvas.width = Math.max(240, canvas.clientWidth || 420), h = 150;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,.09)'; ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) { const y = i * h / 4; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    if (!points || points.length < 2) {
      ctx.fillStyle = 'rgba(220,225,235,.55)'; ctx.font = '12px sans-serif'; ctx.fillText('Недостаточно наблюдений для графика', 12, h / 2); return;
    }
    const vals = points.map(p => Number(p.value)).filter(Number.isFinite);
    if (vals.length < 2) return;
    const min = Math.min(...vals), max = Math.max(...vals), span = max - min || 1, pad = 12;
    const xy = (v, i) => [pad + i * (w - pad * 2) / (vals.length - 1), h - pad - (v - min) / span * (h - pad * 2)];
    if (style === 'bar') {
      const bw = Math.max(2, (w - pad * 2) / vals.length * .62);
      vals.forEach((v, i) => { const [x, y] = xy(v, i); ctx.fillStyle = '#35c98a'; ctx.globalAlpha = .8; ctx.fillRect(x - bw / 2, y, bw, h - pad - y); }); ctx.globalAlpha = 1; return;
    }
    ctx.beginPath(); vals.forEach((v, i) => { const [x, y] = xy(v, i); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    if (style === 'area') { ctx.lineTo(w - pad, h - pad); ctx.lineTo(pad, h - pad); ctx.closePath(); ctx.fillStyle = 'rgba(53,201,138,.16)'; ctx.fill(); }
    ctx.beginPath(); vals.forEach((v, i) => { const [x, y] = xy(v, i); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.strokeStyle = '#35c98a'; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke();
  }

  // Workspace never calls a market-data API. It only renders values observed on the open Analysis page.
  function connectWorkspaceMarket(symbol, root) {
    if (wsMarketSocket) { try { wsMarketSocket.close(); } catch (_) {} wsMarketSocket = null; }
    if (wsMarketDepthSocket) { try { wsMarketDepthSocket.close(); } catch (_) {} wsMarketDepthSocket = null; }
    if (wsMarketTimer) { clearInterval(wsMarketTimer); wsMarketTimer = null; }
    const update = () => {
      if (!root?.isConnected) return;
      const wanted = normalizeObservedSymbol(state.analysisMonitor?.selectedSymbol || symbol || '');
      const latest = getLatestObservedItem(wanted);
      const metrics = latest?.parsed?.metrics || {};
      const series = getObservedSeries(wanted, 'price', 120);
      const statusText = latest ? `Наблюдение: ${new Date(latest.at).toLocaleTimeString()} · ${latest.site || 'открытая страница'}` : 'Открой источник во вкладке «Анализ» — мониторинг пока не запущен';
      root.querySelectorAll('[data-ws-live-market]').forEach(el => {
        const price = el.querySelector('[data-live-price]'); if (price) price.textContent = metrics.price != null ? Number(metrics.price).toLocaleString('en-US', { maximumFractionDigits: 8 }) : 'Нет распознанной цены';
        const change = el.querySelector('[data-live-change]'); if (change) change.textContent = metrics.change != null ? `${metrics.change > 0 ? '+' : ''}${metrics.change}%` : 'Нет данных';
        const volume = el.querySelector('[data-live-volume]'); if (volume) volume.textContent = metrics.volume != null ? Number(metrics.volume).toLocaleString('en-US') : 'Нет данных';
        const range = el.querySelector('[data-live-range]'); if (range) range.textContent = 'Нет данных';
        const status = el.querySelector('[data-live-status]'); if (status) status.textContent = statusText;
      });
      root.querySelectorAll('[data-ws-chart]').forEach(el => {
        const canvas = el.querySelector('canvas'); if (canvas) drawObserverLine(canvas, series, 'line');
        const price = el.querySelector('[data-chart-price]'); if (price) price.textContent = series.length ? Number(series[series.length - 1].value).toLocaleString('en-US', { maximumFractionDigits: 8 }) : '—';
        const status = el.querySelector('[data-live-status]'); if (status) status.textContent = series.length ? `Пассивное наблюдение · ${series.length} точек · ${symbol}` : 'Нет истории цены в наблюдениях. API-ключ не требуется.';
      });
      root.querySelectorAll('[data-ws-orderbook]').forEach(el => {
        const status = el.querySelector('[data-live-status]'); if (status) status.textContent = latest?.parsed?.rows?.length ? `Строки исходной страницы: ${latest.parsed.rows.length} · это не подтверждённый стакан` : 'Стакан не распознан на открытой странице';
        const asks = el.querySelector('[data-book-asks]'); const bids = el.querySelector('[data-book-bids]');
        if (asks) asks.innerHTML = '<div class="ws-muted">' + (latest?.parsed?.rows?.length ? 'Данные таблицы доступны в наблюдениях; уровни стакана не классифицированы.' : 'Нет видимых уровней стакана.') + '</div>';
        if (bids) bids.innerHTML = '';
      });
      root.querySelectorAll('[data-ws-trades]').forEach(el => {
        const list = el.querySelector('[data-trade-list]'); if (list) list.innerHTML = (latest?.parsed?.rows || []).slice(-8).map(row => `<div class="ws-row"><span>${new Date(latest.at).toLocaleTimeString()}</span><b>${String(row).replace(/[<>]/g, '')}</b></div>`).join('') || '<div class="ws-muted">Видимая лента сделок не обнаружена.</div>';
        const status = el.querySelector('[data-live-status]'); if (status) status.textContent = statusText;
      });
    };
    update();
    // Workspace widgets are visual summaries, not tick-by-tick feeds. A slower
    // refresh avoids repeated DOM scans and canvas redraws on every short interval.
    wsMarketTimer = setInterval(() => { if (!document.hidden && root?.isConnected) update(); }, 5000);
  }

  function drawWorkspaceCandles(canvas, candles) {
    const ctx=canvas.getContext && canvas.getContext('2d'); if(!ctx || !candles.length)return;
    const w=canvas.width= Math.max(320,canvas.clientWidth||520), h=canvas.height=190; ctx.clearRect(0,0,w,h);
    const lo=Math.min(...candles.map(x=>x.l)), hi=Math.max(...candles.map(x=>x.h)), span=hi-lo||1, pad=12, step=(w-pad*2)/candles.length, body=Math.max(2,step*.58);
    ctx.strokeStyle='rgba(255,255,255,.08)';ctx.lineWidth=1;for(let i=1;i<4;i++){const y=pad+(h-pad*2)*i/4;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
    candles.forEach((c,i)=>{const x=pad+i*step+step/2, y=v=>h-pad-(v-lo)/span*(h-pad*2), up=c.c>=c.o;ctx.strokeStyle=up?'#35c98a':'#f06464';ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.moveTo(x,y(c.h));ctx.lineTo(x,y(c.l));ctx.stroke();const top=Math.min(y(c.o),y(c.c)),height=Math.max(1,Math.abs(y(c.o)-y(c.c)));ctx.fillRect(x-body/2,top,body,height);});
  }

  function viewportHTML() {
    const monitor=state.analysisMonitor || {};
    return ANALYSIS_SITES.map(site=>{
      const item=monitor.pages?.[site.id];
      if (!item) return '';
      const age=Math.max(0,Math.floor((Date.now()-item.at)/1000));
      const status=age>15 || monitor.sourceHealth?.[site.id]?.status!=='live'?'Архив':'Обновляется';
      return '<details><summary>'+esc(site.name)+' · '+status+' · '+age+' с</summary><div style="max-height:260px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere">'+esc(item.text)+'<hr>'+esc(item.rows.join('\n'))+'</div></details>';
    }).join('') || '<div class="ws-empty">Откройте страницу в разделе «Анализ» для записи видимого текста и таблиц.</div>';
  }
  function renderWorkspace(m) {
    window.TradixMarkets?.stop();
    const root = document.getElementById('tab-workspace');
    if (!root) return;
    const panel=state.activeTab==='terminal';
    const normal=getWorkspaceLayout(),ws=state.workspace;
    const layout=panel?window.TradixTerminal.board(ws):normal;
    root.classList.toggle('td-panel',panel);
    root.classList.toggle('td-inspecting',panel&&!!ws.panelInspect);
    root.classList.toggle('td-adding',panel&&!!ws.panelAdd);
    ws.theme = ws.theme || { accent: '#ff9638', background: '#0b0c0e', surface: '#151719', text: '#eceef2', border: '#30343a', radius: 12, gap: 12 };
    const global=state.workspace.shell||{};
    const colours=Object.fromEntries(['accent','background','surface','text','border'].map(k=>[k,window.getComputedStyle(document.body).getPropertyValue('--td-'+k).trim()]));
    const palette={...colours,radius:global.round??4,gap:global.space??4};
    if(ws.useCustomTheme===undefined)ws.useCustomTheme=themeWasEdited(ws.theme);
    function themeWasEdited(t){return Object.entries({accent:'#ff9638',background:'#0b0c0e',surface:'#151719',text:'#eceef2',border:'#30343a',radius:12,gap:12}).some(([k,v])=>t[k]!==v)}
    if(!ws.useCustomTheme)ws.theme=palette;
    const theme=panel?(ws.panelTheme ||= {}):ws.theme;
    if(panel&&!ws.customPanelTheme)Object.assign(theme,palette);
    const safeColor = (value, fallback) => /^#[0-9a-f]{6}$/i.test(value || '') ? value : fallback;
    theme.accent = safeColor(theme.accent, '#ff9638');
    theme.background = safeColor(theme.background, '#0b0c0e');
    theme.surface = safeColor(theme.surface, '#151719');
    theme.text = safeColor(theme.text, '#eceef2');
    theme.border = safeColor(theme.border, '#30343a');
    const selected = layout.cards.find(c => c.id === ws.selectedCardId) || null;
    const today = new Date().toISOString().slice(0, 10);
    const todayRows = (m.flatRows || []).filter(r => r.date === today);
    const recent = [...(m.flatRows || [])].slice(-8).reverse();
    const wins = todayRows.filter(r => Number(r.pnl) > 0).length;
    const losses = todayRows.filter(r => Number(r.pnl) < 0).length;
    const disconnected = (provider) => `<div class="ws-data-state"><span class="ws-data-dot"></span><b>Источник не подключён</b><p>${provider}. Виджет готов к подключению реального провайдера; фиктивные котировки не отображаются.</p></div>`;
    const demo = layout.demo || (layout.demo = { balance: 10000, currency: 'USD' });
    const activeObserverHost = getActiveAnalysisHost();
    const observerItems = (state.analysisMonitor?.observations || []).filter(item => { const host = ((String(item.url || '').match(/^https?:\/\/[^/]+/i) || [''])[0]).toLowerCase(); return state.analysisMonitor?.sourceScope !== 'current' || !activeObserverHost || !host || host === activeObserverHost; });
    const observerLatest = getLatestObservedItem(state.analysisMonitor?.selectedSymbol || layout.symbol || '') || null;
    const observerRows = observerLatest?.parsed?.rows || [];
    const observerSymbols = observerLatest?.parsed?.symbols || [];
    const widgetContent = (card) => {
      const pnlRows = (m.flatRows || []).map(r => Number(r.pnl) || 0);
      const grossWin = pnlRows.filter(v => v > 0).reduce((a,b) => a+b, 0);
      const grossLoss = Math.abs(pnlRows.filter(v => v < 0).reduce((a,b) => a+b, 0));
      const peak = Math.max(Number(state.params.initialBalance) || 0, ...pnlRows.reduce((a,v) => { a.push((a[a.length-1] || Number(state.params.initialBalance) || 0) + v); return a; }, []));
      const dd = peak > 0 ? Math.max(0, (peak - Number(m.runningBal || 0)) / peak * 100) : 0;
      if(window.TradixMarkets?.widgets.some(w=>w.type===card.type))return `<div class="mx" style="height:100%;overflow:auto;background:#191c24" data-mx="${esc(card.id)}"></div>`;
      switch (card.type) {
        case 'spot_watch':case 'spot_candle':case 'spot_line':case 'spot_depth':
          return '<div class="td-spot" data-spot="'+card.type.slice(5)+'">Binance Spot · Загрузка…</div>';
        case 'custom': {
          const blocks = Array.isArray(card.blocks) ? card.blocks : (card.blocks = []);
          if (!blocks.length) return '<div class="ws-empty">Карточка пустая. Выбери элементы в конструкторе справа и добавь их сюда.</div>';
          return `<div class="ws-composite-grid">${blocks.map((block, index) => {
            if (block.type === 'custom_text') return `<section class="ws-composite-block" data-ws-preview-block="${index}" style="grid-column:span ${Math.max(1,Math.min(12,Number(block.columns)||12))}"><div class="ws-composite-label"><span class="ws-block-grip" aria-hidden="true">⠿</span>${esc(block.title || 'Текст')}</div><div class="ws-composite-text">${esc(block.text || '')}</div></section>`;
            const html = widgetContent({ ...block, id: `${card.id}_block_${index}` });
            return `<section class="ws-composite-block" data-ws-preview-block="${index}" style="grid-column:span ${Math.max(1,Math.min(12,Number(block.columns)||6))}"><div class="ws-composite-label"><span class="ws-block-grip" aria-hidden="true">⠿</span>${esc(block.title || (WS_WIDGETS.find(w=>w.type===block.type)?.title || block.type))}</div>${html}</section>`;
          }).join('')}</div>`;
        }
        case 'balance': case 'equity': return `<div class="ws-metric">${fmtMoney(m.runningBal)}</div><div class="ws-muted">${card.type === 'equity' ? 'Расчётный капитал по журналу' : 'Баланс торгового журнала'}</div><div class="ws-pair"><span>Общий результат</span><b class="${m.runningBal >= Number(state.params.initialBalance) ? 'text-green' : 'text-red'}">${fmtMoney(m.runningBal - Number(state.params.initialBalance || 0))}</b></div><div class="ws-pair"><span>Всего сделок</span><b>${m.totalDealsWithResult}</b></div>`;
        case 'today': return `<div class="ws-metric">${todayRows.length}</div><div class="ws-muted">Сделок сегодня</div><div class="ws-pair"><span>Плюсовые</span><b class="text-green">${wins}</b></div><div class="ws-pair"><span>Минусовые</span><b class="text-red">${losses}</b></div>`;
        case 'journal': return '<table class="td-journal"><thead><tr><th>Инструмент</th><th>Направление</th><th>Дата и время</th><th>Сумма</th><th>Результат</th></tr></thead><tbody>'+recent.map(r=>'<tr><td>'+esc(r.asset||'—')+'</td><td>'+esc(r.direction||'—')+'</td><td>'+esc(r.date||'—')+' '+esc(r.entryTime||'')+'</td><td>'+esc(fmtMoney(r.stake))+'</td><td class="'+(Number(r.pnl)>=0?'td-up':'td-down')+'">'+esc(fmtMoney(r.pnl))+'</td></tr>').join('')+'</tbody></table>'+(recent.length?'':'<div class="ws-empty">Журнал пуст. <button class="btn btn-xs" data-ws-go="journal">Открыть журнал</button></div>');
        case 'quick': return `<div class="ws-links"><button class="btn btn-sm" data-ws-go="journal">Журнал</button><button class="btn btn-sm" data-ws-go="stats">Статистика</button><button class="btn btn-sm" data-ws-go="charts">Графики</button><button class="btn btn-sm" data-ws-go="calc">Калькулятор</button></div>`;
        case 'performance': return `<div class="ws-metric">${fmtPct(m.winrate || 0)}</div><div class="ws-muted">Общий Win rate</div><div class="ws-pair"><span>Победы</span><b class="text-green">${m.totalWins}</b></div><div class="ws-pair"><span>Поражения</span><b class="text-red">${m.totalLosses}</b></div>`;
        case 'profitfactor': return `<div class="ws-metric">${grossLoss ? (grossWin/grossLoss).toFixed(2) : grossWin ? '∞' : '—'}</div><div class="ws-muted">Gross profit / gross loss по журналу</div><div class="ws-pair"><span>Прибыль</span><b class="text-green">${fmtMoney(grossWin)}</b></div><div class="ws-pair"><span>Убыток</span><b class="text-red">${fmtMoney(grossLoss)}</b></div>`;
        case 'drawdown': return `<div class="ws-metric">${dd.toFixed(2)}%</div><div class="ws-muted">Оценка текущей просадки от расчётного пика журнала</div>`;
        case 'notes': return `<textarea class="input ws-notes" data-ws-notes="${esc(card.id)}" placeholder="Торговые наблюдения, идеи и выводы...">${esc(card.notes || '')}</textarea>`;
        case 'text': return `<textarea class="input ws-notes" data-ws-notes="${esc(card.id)}" placeholder="Твой текст, план, правила или описание...">${esc(card.notes || '')}</textarea>`;
        case 'risk': return `<div class="ws-calc-grid"><label>Баланс<input class="input" type="number" min="0" step="0.01" data-ws-calc="balance" value="${Number(card.calcBalance ?? m.runningBal) || 0}"></label><label>Риск, %<input class="input" type="number" min="0" max="100" step="0.1" data-ws-calc="risk" value="${Number(card.calcRisk ?? 1)}"></label><div class="ws-calc-result">Размер риска: <b data-ws-risk-result>${fmtMoney((Number(card.calcBalance ?? m.runningBal)||0)*(Number(card.calcRisk ?? 1)||0)/100)}</b></div></div>`;
        case 'rr': return `<div class="ws-calc-grid"><label>Риск<input class="input" type="number" min="0" step="0.01" data-ws-calc="rrRisk" value="${Number(card.rrRisk ?? 10)}"></label><label>Потенциальная прибыль<input class="input" type="number" min="0" step="0.01" data-ws-calc="rrReward" value="${Number(card.rrReward ?? 20)}"></label><div class="ws-calc-result">Risk / Reward: <b data-ws-rr-result>${Number(card.rrRisk)>0?(Number(card.rrReward??20)/Number(card.rrRisk)).toFixed(2):'—'}</b></div></div>`;
        case 'demo': return `<div class="ws-muted">Виртуальный баланс · не связан с реальными средствами</div><div class="ws-metric">${fmtMoney(demo.balance)}</div><label class="ws-field-label">Изменить виртуальный баланс</label><input class="input" type="number" min="0" step="0.01" data-ws-demo-balance value="${Number(demo.balance)||0}">`;
        case 'market': return `<div class="ws-live-market" data-ws-live-market><div class="ws-live-price" data-live-price>Подключение…</div><div class="ws-pair"><span>Изменение за 24 ч.</span><b data-live-change>—</b></div><div class="ws-pair"><span>Объём за 24 ч.</span><b data-live-volume>—</b></div><div class="ws-pair"><span>Максимум / минимум</span><b data-live-range>—</b></div><div class="ws-live-status" data-live-status>Binance · подключение</div></div>`;
        case 'volume': return `<div class="ws-live-market" data-ws-live-market><div class="ws-metric" data-live-volume>Подключение…</div><div class="ws-muted">Объём за 24 часа · ${esc(layout.symbol)}</div><div class="ws-live-status" data-live-status>Binance · подключение</div></div>`;
        case 'orderbook': return `<div class="ws-orderbook" data-ws-orderbook><div class="ws-book-columns"><span>Цена (USDT)</span><span>Объём</span></div><div data-book-asks><div class="ws-muted">Ожидание стакана…</div></div><div class="ws-book-mid" data-book-mid>—</div><div data-book-bids></div><div class="ws-live-status" data-live-status>Binance · подключение</div><div class="ws-muted">Топ-10 уровней из публичного depth20-потока; это не полный синхронизированный стакан.</div></div>`;
        case 'tape': return `<div class="ws-trades" data-ws-trades><div class="ws-book-columns"><span>Время / Цена</span><span>Количество</span></div><div data-trade-list><div class="ws-muted">Ожидание сделок…</div></div><div class="ws-live-status" data-live-status>Binance · подключение</div></div>`;
        case 'chart_candles': case 'chart_line': case 'chart_area': case 'chart_bar': return `<div data-ws-chart><div class="ws-chart-head"><b>${esc(layout.symbol || state.analysisMonitor?.selectedSymbol || 'Выбери инструмент')} · наблюдение</b><strong data-chart-price>—</strong></div><canvas class="ws-candle-canvas" aria-label="График по наблюдаемым значениям"></canvas><div class="ws-live-status" data-live-status>Источник — открытая страница во вкладке Анализ</div></div>`;
        case 'diagram_pie': case 'diagram_donut': {
          const total = Math.max(0, Number(m.totalDealsWithResult) || 0);
          if (!total) return '<div class="ws-empty">Добавь завершённые сделки в журнал — здесь появится распределение результатов.</div>';
          const winPct = Math.max(0, Math.min(100, (Number(m.totalWins) || 0) / total * 100));
          const lossPct = Math.max(0, Math.min(100 - winPct, (Number(m.totalLosses) || 0) / total * 100));
          const lossEnd = winPct + lossPct;
          const gradient = `conic-gradient(#43d49a 0 ${winPct}%, #f16d72 ${winPct}% ${lossEnd}%, #e6a34f ${lossEnd}% 100%)`;
          return `<div class="ws-result-diagram ${card.type==='diagram_donut'?'is-donut':''}"><div class="ws-result-ring" style="background:${gradient}">${card.type==='diagram_donut'?`<div><b>${fmtPct(winPct/100)}</b><small>Win rate</small></div>`:''}</div><div class="ws-result-legend"><div><i class="is-win"></i><span>Победы</span><b>${m.totalWins} · ${winPct.toFixed(1)}%</b></div><div><i class="is-loss"></i><span>Поражения</span><b>${m.totalLosses} · ${lossPct.toFixed(1)}%</b></div><small>${total} сделок с результатом · данные журнала</small></div></div>`;
        }
        case 'sessions': return `<div class="ws-pair"><span>Азиатская</span><b>00:00–09:00 UTC</b></div><div class="ws-pair"><span>Лондонская</span><b>08:00–17:00 UTC</b></div><div class="ws-pair"><span>Нью-Йоркская</span><b>13:00–22:00 UTC</b></div><div class="ws-muted">Расписание ориентировочное; учитывай сезонный перевод времени.</div>`;
        case 'calendar': return disconnected('Поставщик экономического календаря');
        case 'binary': return `<div class="ws-pair"><span>Тип рынка</span><b>Бинарные опционы</b></div><div class="ws-pair"><span>Экспирация</span><b>${esc(card.expiry || '1 мин')}</b></div><div class="ws-pair"><span>Выплата</span><b>${Number(card.payout ?? 80)}%</b></div><div class="ws-muted">Настройки для анализа; автоматические сигналы и обещания доходности не предоставляются.</div>`;
        case 'futures': return `<div class="ws-pair"><span>Контракт</span><b>${esc(card.contract || 'Выбери контракт')}</b></div><div class="ws-pair"><span>Маржа / плечо</span><b>Настраивается после подключения</b></div>${disconnected('Поставщик фьючерсных данных')}`;
        case 'crypto': return `<div class="ws-pair"><span>Рынок</span><b>Криптовалюты</b></div><div class="ws-pair"><span>Спот / Perpetual</span><b>Настраиваемый тип</b></div>${disconnected('Криптовалютная биржа или агрегатор')}`;
        case 'backtest': return `<div class="ws-data-state"><b>Backtest — подготовка данных</b><p>Модуль ожидает исторический набор котировок и формализованные правила стратегии. Результаты не рассчитываются на вымышленных данных.</p></div>`;
        case 'ai': return `<div class="ws-muted">Анализ журнала TRADIX</div><div class="ws-pair"><span>Сделок с результатом</span><b>${m.totalDealsWithResult}</b></div><div class="ws-pair"><span>Win Rate</span><b>${fmtPct(m.winrate || 0)}</b></div><div class="ws-muted">Для AI-выводов открой раздел AI-Аналитик и настрой провайдера.</div>`;
        case 'module_dashboard': case 'module_journal': case 'module_calc': case 'module_stats': case 'module_charts': case 'module_analysis': case 'module_plan': case 'module_diary': case 'module_tracker': case 'module_liveplan': case 'module_ai': case 'module_settings': {
          const map = { module_dashboard:['dashboard','Дашборд'], module_journal:['journal','Журнал'], module_calc:['calc','Калькулятор'], module_stats:['stats','Статистика'], module_charts:['charts','Графики'], module_analysis:['analysis','Анализ и браузер'], module_plan:['plan','План'], module_diary:['diary','Дневник'], module_tracker:['tracker','Трекер'], module_liveplan:['liveplan','Живой план'], module_ai:['ai','AI-аналитик'], module_settings:['settings','Настройки'] };
          const [tab,label] = map[card.type];
          return `<div class="ws-module-launch"><div class="ws-module-symbol">${label.slice(0,1)}</div><div><b>${label}</b><div class="ws-muted">Связанный модуль TRADIX · общие данные приложения</div></div><button class="btn btn-primary btn-sm" data-ws-go="${tab}">Открыть модуль</button></div>`;
        }
        case 'trader_profile': return `<div class="ws-profile-widget"><div class="ws-profile-avatar">${state.profile.avatarDataUrl ? `<img src="${state.profile.avatarDataUrl}" alt="">` : esc((state.profile.traderName||'ТР').slice(0,2).toUpperCase())}</div><div><b>${esc(state.profile.traderName||'Трейдер')}</b><div class="ws-muted">Профиль трейдера</div></div><button class="btn btn-sm" data-ws-profile>Изменить</button></div>`;
        case 'account_balance': return `<div class="ws-metric">${fmtMoney(m.runningBal)}</div><div class="ws-muted">Баланс по торговому журналу</div><button class="btn btn-sm" data-ws-balance>Изменить начальный баланс</button>`;
        case 'app_identity': return '<strong>TRADIX</strong>';
        case 'observer_status': return `<div class="ws-metric">${observerItems.length}</div><div class="ws-muted">Сохранённых снимков изменений</div><div class="ws-pair"><span>Последний источник</span><b>${esc(observerLatest?.site || 'Нет наблюдений')}</b></div><div class="ws-pair"><span>Последнее обновление</span><b>${observerLatest ? new Date(observerLatest.at).toLocaleTimeString() : '—'}</b></div><div class="ws-muted">Мониторинг работает только во вкладке «Анализ» при открытом сайте.</div>`;
        case 'observer_log': return observerItems.length ? observerItems.slice(-8).reverse().map(item => `<div class="ws-row"><span>${new Date(item.at).toLocaleTimeString()} · ${esc(item.site || 'Сайт')}</span><b>${esc((item.insights || []).slice(0,2).join(' · ') || 'Изменение страницы')}</b></div>`).join('') : '<div class="ws-empty">Нет наблюдений. Открой сайт во вкладке «Анализ».</div>';
        case 'observer_symbols': return observerSymbols.length ? observerSymbols.map(symbol => `<div class="ws-pair"><span>Инструмент</span><b>${esc(symbol)}</b></div>`).join('') : '<div class="ws-empty">Инструменты пока не распознаны на открытой странице.</div>';
        case 'viewport_feed': return '<div data-live-viewport>'+viewportHTML()+'</div>';
        case 'observer_rows': return observerRows.length ? observerRows.slice(0,10).map(row => `<div class="ws-row"><span>${esc(row.slice(0,110))}</span></div>`).join('') : '<div class="ws-empty">Видимые строки таблиц не обнаружены.</div>';
        case 'observer_metric': {
          const key = card.metricKey || 'price';
          const labels = { price: 'Цена (кандидат)', volume: 'Объём (кандидат)', bid: 'Bid (кандидат)', ask: 'Ask (кандидат)', change: 'Изменение (кандидат)', payout: 'Выплата (кандидат)', numeric: 'Числовое значение' };
          const selected = state.analysisMonitor?.selectedSymbol || '';
          const items = observerItems.filter(item => {
            const syms=(item.parsed?.symbols||[]).map(x=>String(x).replace(/[^A-Z0-9]/gi,'').toUpperCase());
            const wanted=String(selected).replace(/[^A-Z0-9]/gi,'').toUpperCase();
            return item.url === (observerLatest?.url || '') && (!wanted || syms.some(x=>x===wanted || x.includes(wanted) || wanted.includes(x))) && Number.isFinite(Number(item.parsed?.metrics?.[key]));
          });
          const latest = items[items.length - 1];
          return latest ? `<div class="ws-metric">${Number(latest.parsed.metrics[key]).toLocaleString('ru-RU',{maximumFractionDigits:8})}</div><div class="ws-muted">${labels[key] || labels.numeric}</div><div class="ws-pair"><span>Точек наблюдения</span><b>${items.length}</b></div><div class="ws-muted">${esc(latest.site || 'Источник')} · ${new Date(latest.at).toLocaleTimeString()} · не подтверждённая котировка</div>` : '<div class="ws-empty">Показатель ещё не распознан на открытой странице.</div>';
        }
        case 'observer_analytics': {
          const selected = state.analysisMonitor?.selectedSymbol || layout.symbol || '';
          const series = getObservedWindowSeries(selected, 'price', 500, state.analysisMonitor?.range || 'all');
          const a = calculateObservedAnalytics(series);
          const n = v => v===null || !Number.isFinite(v) ? '—' : Number(v).toLocaleString('ru-RU',{maximumFractionDigits:8});
          return a.count ? `<div class="ws-metric">${n(a.last)}</div><div class="ws-muted">${esc(selected || 'Инструмент')} · последняя наблюдаемая цена</div><div class="ws-pair"><span>Изменение за период</span><b class="${a.change>=0?'text-green':'text-red'}">${a.change>=0?'+':''}${n(a.change)} (${a.changePct===null?'—':a.changePct.toFixed(3)+'%'})</b></div><div class="ws-pair"><span>Диапазон минимум / максимум</span><b>${n(a.min)} / ${n(a.max)}</b></div><div class="ws-pair"><span>Среднее значение</span><b>${n(a.average)}</b></div><div class="ws-pair"><span>Размах диапазона</span><b>${a.rangePct===null?'—':a.rangePct.toFixed(3)+'%'}</b></div><div class="ws-pair"><span>Оценка колебаний*</span><b>${a.volatilityPct===null?'—':a.volatilityPct.toFixed(3)+'%'}</b></div><div class="ws-pair"><span>Касания минимума / максимума*</span><b>${a.supportTouches} / ${a.resistanceTouches}</b></div><div class="ws-muted">${a.count} наблюдений · ${a.trend} · *Расчёт по выборке наблюдений, не биржевые уровни и не прогноз.</div>` : '<div class="ws-empty">Недостаточно наблюдений цены. Оставь инструмент открытым во вкладке «Анализ».</div>';
        }
        case 'observer_chart': {
          const key = card.metricKey || 'price';
          const metricLabels = { price: 'Цена', volume: 'Объём', bid: 'Bid', ask: 'Ask', change: 'Изменение', payout: 'Выплата', numeric: 'Числовой кандидат' };
          const selected = state.analysisMonitor?.selectedSymbol || layout.symbol || '';
          const series = getObservedSeries(selected, key, Math.max(8, Math.min(120, Number(card.points) || 40)));
          if (series.length < 2) return `<div class="ws-empty">Для графика «${esc(metricLabels[key] || 'показатель')}» нужны минимум два наблюдения. Оставь источник открытым во вкладке «Анализ».</div><div class="ws-muted">График строится только по реально считанным значениям.</div>`;
          const vals = series.map(x => x.value), min = Math.min(...vals), max = Math.max(...vals), span = max - min || Math.abs(max) * .01 || 1;
          const pts = vals.map((v,i) => ({x: i/(vals.length-1)*100, y: 42-(v-min)/span*34}));
          const line = pts.map((pt,i) => `${i?'L':'M'}${pt.x.toFixed(2)},${pt.y.toFixed(2)}`).join(' ');
          const area = `${line} L100,48 L0,48 Z`;
          const first = vals[0], last = vals[vals.length-1], delta = last-first, positive = delta >= 0;
          const bars = card.chartStyle === 'bar' ? pts.map(pt => `<rect x="${(pt.x-1.1).toFixed(2)}" y="${pt.y.toFixed(2)}" width="2.2" height="${(48-pt.y).toFixed(2)}" rx=".5" class="ws-observer-chart-bar"/>`).join('') : '';
          const isPrice = key === 'price';
          const localLow = Math.min(...vals), localHigh = Math.max(...vals);
          const levelY = value => 42-(value-min)/span*34;
          const levels = isPrice && vals.length >= 5 ? `<line x1="0" y1="${levelY(localHigh).toFixed(2)}" x2="100" y2="${levelY(localHigh).toFixed(2)}" class="ws-observer-level-resistance"/><line x1="0" y1="${levelY(localLow).toFixed(2)}" x2="100" y2="${levelY(localLow).toFixed(2)}" class="ws-observer-level-support"/>` : '';
          const shape = `${levels}${card.chartStyle === 'bar' ? bars : `${card.chartStyle === 'area' ? `<path class="ws-observer-chart-area" d="${area}"></path>` : ''}<path class="ws-observer-chart-line ${positive?'is-up':'is-down'}" d="${line}"></path>`}`;
          return `<div class="ws-observer-chart"><div class="ws-observer-chart-meta"><strong>${esc(card.metricLabel || metricLabels[key] || 'Наблюдаемый показатель')}</strong><span class="${positive?'text-green':'text-red'}">${positive?'+':''}${delta.toLocaleString('ru-RU',{maximumFractionDigits:8})}</span></div><svg viewBox="0 0 100 50" preserveAspectRatio="none" role="img" aria-label="График ${esc(metricLabels[key] || 'наблюдаемого показателя')}">${shape}</svg><div class="ws-observer-chart-foot"><span>${vals.length} точек · ${new Date(series[0].at).toLocaleTimeString()}</span><b>${last.toLocaleString('ru-RU',{maximumFractionDigits:8})}</b></div>${isPrice && vals.length>=5 ? `<div class="ws-pair"><span>Локальное сопротивление*</span><b>${localHigh.toLocaleString('ru-RU',{maximumFractionDigits:8})}</b></div><div class="ws-pair"><span>Локальная поддержка*</span><b>${localLow.toLocaleString('ru-RU',{maximumFractionDigits:8})}</b></div>` : ''}<div class="ws-muted">${esc(observerLatest?.site || 'Источник')} · ${esc(metricLabels[key] || 'числовой кандидат')} · наблюдаемые экстремумы, не гарантированные уровни</div></div>`;
        }
        default: return '<div class="ws-empty">Виджет пока не поддерживается.</div>';
      }
    };
    const colorField = (key, label) => { const value = key === 'cardBackground' ? safeColor(selected?.background, theme.surface) : key === 'cardAccent' ? safeColor(selected?.accent, theme.accent) : key === 'cardText' ? safeColor(selected?.textColor, theme.text) : theme[key]; return `<label class="ws-color-field"><span>${label}</span><input type="color" data-ws-theme="${key}" value="${value}"><input class="input ws-hex" data-ws-hex="${key}" value="${value}" maxlength="7" spellcheck="false" aria-label="HEX ${label}"></label>`; };
    root.innerHTML = `<div class="ws-shell" style="--ws-accent:${theme.accent};--ws-bg:${theme.background};--ws-surface:${theme.surface};--ws-text:${theme.text};--ws-border:${theme.border};--ws-radius:${Math.max(4,Math.min(28,Number(theme.radius)||12))}px;--ws-gap:${Math.max(4,Math.min(28,Number(theme.gap)||12))}px">
      <header class="ws-toolbar"><div><div class="ws-eyebrow">TRADIX / PERSONAL WORKSPACE</div><h1>${esc(layout.name || 'Workspace')}</h1><p>Собери собственную торговую панель — от структуры до мельчайших деталей оформления.</p></div>
      <div class="ws-toolbar-actions"><button class="btn btn-sm" id="tdSendAll">Макет → Панель</button><button class="btn btn-sm" id="tdOpen">Открыть панель</button><select class="input ws-layout-select" id="wsLayoutSelect" aria-label="Выбрать макет">${ws.layouts.map(x => `<option value="${esc(x.id)}" ${x.id === layout.id ? 'selected' : ''}>${esc(x.name || 'Рабочее пространство')}</option>`).join('')}</select><select class="input ws-context-select" id="wsMarketContext" aria-label="Рынок"><option value="all" ${layout.marketContext === 'all' ? 'selected' : ''}>Все рынки</option><option value="binary" ${layout.marketContext === 'binary' ? 'selected' : ''}>Бинарные опционы</option><option value="futures" ${layout.marketContext === 'futures' ? 'selected' : ''}>Фьючерсы</option><option value="crypto" ${layout.marketContext === 'crypto' ? 'selected' : ''}>Криптовалюты</option><option value="forex" ${layout.marketContext === 'forex' ? 'selected' : ''}>Forex</option><option value="stocks" ${layout.marketContext === 'stocks' ? 'selected' : ''}>Акции</option><option value="commodities" ${layout.marketContext === 'commodities' ? 'selected' : ''}>Сырьё</option></select><select class="input ws-context-select" id="wsSymbolSelect" aria-label="Торговый инструмент">${(['forex','binary'].includes(layout.marketContext) ? ['EUR/USD','GBP/USD','USD/JPY','USD/CHF','AUD/USD','USD/CAD','NZD/USD','EUR/GBP','EUR/JPY'] : layout.marketContext === 'commodities' ? ['XAU/USD','XAG/USD','WTI','BRENT','NATGAS'] : layout.marketContext === 'stocks' ? ['AAPL','MSFT','NVDA','TSLA','AMZN','GOOGL','SPY','QQQ'] : layout.marketContext === 'futures' ? ['BTCUSDT','ETHUSDT','BNBUSDT','SOLUSDT'] : ['BTCUSDT','ETHUSDT','BNBUSDT','SOLUSDT','XRPUSDT','DOGEUSDT']).map(sym => `<option value="${sym}" ${layout.symbol === sym ? 'selected' : ''}>${sym}</option>`).join('')}</select><select class="input ws-context-select" id="wsIntervalSelect" aria-label="Таймфрейм">${WS_INTERVALS.map(tf=>`<option value="${tf}" ${(layout.interval||'1m')===tf?'selected':''}>${tf}</option>`).join('')}</select><select class="input ws-context-select" id="wsSandboxMode" aria-label="Режим"><option value="live" ${layout.sandboxMode === 'live' ? 'selected' : ''}>Live</option><option value="demo" ${layout.sandboxMode === 'demo' ? 'selected' : ''}>Demo</option><option value="custom" ${layout.sandboxMode === 'custom' ? 'selected' : ''}>Custom</option><option value="backtest" ${layout.sandboxMode === 'backtest' ? 'selected' : ''}>Backtest</option></select><button class="btn btn-sm" id="wsNewLayout">＋ Создать интерфейс</button><button class="btn btn-sm" id="wsBlankLayout">＋ Чистый лист</button><button class="btn btn-sm btn-red" id="wsClearCanvas">Очистить холст</button>${Array.isArray(layout.lastClearedCards) && layout.lastClearedCards.length ? '<button class="btn btn-sm" id="wsRestoreCanvas">↶ Восстановить виджеты</button>' : ''}<input class="input ws-context-select" id="templateName" maxlength="40" placeholder="Имя шаблона"><button class="btn btn-sm" id="wsSaveTemplate">Сохранить шаблон</button><select class="input ws-context-select" id="wsTemplateSelect" aria-label="Загрузить шаблон"><option value="">Мои шаблоны…</option>${(ws.templates||[]).map((t,i)=>`<option value="${i}">${esc(t.name)}</option>`).join('')}</select><button class="btn btn-sm" id="wsDuplicateLayout">Дублировать</button><button class="btn btn-sm" id="wsDeleteLayout">Удалить интерфейс</button><button class="btn btn-primary btn-sm" id="wsAddToggle">＋ Библиотека</button></div></header>
      <div class="ws-builder ${ws.addOpen ? 'is-adding' : ''}"><aside class="ws-library"><div class="ws-panel-title">БИБЛИОТЕКА ВИДЖЕТОВ</div>${[...new Set(WS_WIDGETS.map(w => w.category))].map(cat => `<details class="ws-library-group" data-ws-library-group="${esc(cat)}" ${ws.libraryOpenCategory === cat ? 'open' : ''}><summary class="ws-library-category"><span>${esc(cat)}</span><span class="ws-library-count">${WS_WIDGETS.filter(w => w.category === cat).length}</span><i aria-hidden="true">⌄</i></summary><div class="ws-library-group-items">${WS_WIDGETS.filter(w => w.category === cat).map(w => `<button class="ws-library-item" data-ws-add="${w.type}"><span class="ws-library-glyph">▧</span><span><b>${w.title}</b><small>Добавить на рабочий стол</small></span><i>＋</i></button>`).join('')}</div></details>`).join('')}</aside>
      <section class="ws-canvas"><div class="ws-canvas-head"><span>${esc(layout.name || 'Основное')}</span><label class="ws-snap-control"><input type="checkbox" id="wsSnap"> Сетка · 10 px</label><button type="button" class="btn btn-xs" id="wsFit">Разместить заново</button><span class="ws-card-count">${layout.cards.length} виджетов · выбери карточку для настройки</span></div><div class="workspace-grid" id="workspaceGrid">${layout.cards.map((card, i) => { const def = WS_WIDGETS.find(w => w.type === card.type) || { title: card.type }; const cardStyle = `--ws-card-bg:${safeColor(card.background, theme.surface)};--ws-card-accent:${safeColor(card.accent, theme.accent)};--ws-card-text:${safeColor(card.textColor, theme.text)};--ws-card-opacity:${Math.max(.25,Math.min(1,Number(card.opacity ?? 1)))};--ws-card-radius:${Math.max(0,Math.min(32,Number(card.radius ?? theme.radius)))}px;--ws-card-font:${Math.max(10,Math.min(22,Number(card.fontSize ?? global.font ?? 12)))}px;`; return `<article class="workspace-card ws-${['small','medium','large'].includes(card.size) ? card.size : 'medium'} ${ws.selectedCardId === card.id ? 'ws-selected' : ''}" style="${cardStyle}${card.shadow===true?'box-shadow:0 6px 16px #0005;':''}" data-ws-card="${esc(card.id)}" data-ws-index="${i}"><header class="ws-card-head"><span class="ws-drag" aria-label="Перетащить карточку">⠿</span><b>${esc(card.title || def.title)}</b><div class="ws-actions"><button type="button" data-card-style title="Стиль и содержимое">⚙</button><button type="button" data-to-panel title="Добавить копию на панель">↗</button><button type="button" data-ws-size="small" data-tooltip="Компактный размер">S</button><button type="button" data-ws-size="medium" data-tooltip="Средний размер">M</button><button type="button" data-ws-size="large" data-tooltip="Широкий размер">L</button><button type="button" data-ws-clone title="Дублировать виджет">⧉</button><button type="button" data-ws-remove data-tooltip="Удалить виджет">×</button></div></header><div class="ws-card-body">${card.description ? `<div class="ws-card-description">${esc(card.description)}</div>` : ''}${widgetContent(card)}</div><span class="ws-resize-handle" data-ws-resize title="Изменить размер" aria-label="Изменить размер виджета"></span></article>`; }).join('') || `<div class="ws-empty-state"><div class="ws-empty-icon">▦</div><h2>Рабочее пространство пока пустое</h2><p>Добавь виджеты из библиотеки слева и собери панель под свой стиль торговли.</p><button class="btn btn-primary" id="wsEmptyAdd">Добавить первый виджет</button>${Array.isArray(layout.lastClearedCards) && layout.lastClearedCards.length ? '<button class="btn btn-sm" id="wsEmptyRestore">Восстановить предыдущий холст</button>' : ''}</div>`}</div></section>
      <aside class="ws-inspector"><div class="ws-panel-title">ОФОРМЛЕНИЕ <button class="btn btn-xs" id="tdStyles">Стиль приложения</button></div><button type="button" id="tdSingle" class="btn btn-primary btn-sm">Добавить на панель</button><h3>${selected ? 'Настройки виджета' : 'Настройки пространства'}</h3><p>${selected ? 'Выбери оформление и параметры этой карточки.' : 'Настрой общую тему. Выбери карточку, чтобы изменить её отдельно.'}</p>
      ${selected ? `<label class="ws-field-label" for="wsCardTitle">Название карточки</label><input class="input" id="wsCardTitle" value="${esc(selected.title || '')}" maxlength="48"><label class="ws-field-label" for="wsCardDescription">Описание виджета</label><textarea class="input ws-card-description-input" id="wsCardDescription" maxlength="240" placeholder="Краткое описание или назначение">${esc(selected.description || '')}</textarea>${selected.type==='custom' ? `<div class="ws-color-group"><div class="ws-panel-title">СОДЕРЖИМОЕ КАРТОЧКИ</div><p>Собирай одну большую карточку из нескольких независимых элементов. Ширину каждого элемента можно настроить ниже.</p><label class="ws-field-label">Добавить элемент<select class="input" id="wsCompositeAddType"><option value="">Выбрать элемент…</option><option value="custom_text">Текст / заметка</option>${WS_WIDGETS.filter(w=>!['custom','module_dashboard','module_journal','module_calc','module_stats','module_charts','module_analysis','module_plan','module_diary','module_tracker','module_liveplan','module_ai','module_settings'].includes(w.type)).map(w=>`<option value="${w.type}">${esc(w.title)}</option>`).join('')}</select></label><div class="ws-composite-editor">${(selected.blocks||[]).map((block,i)=>`<div class="ws-composite-edit-row" draggable="true" data-ws-block-row="${i}"><div class="ws-composite-row-head"><span class="ws-block-grip" title="Перетащи, чтобы изменить порядок">⠿</span><b>${esc(block.title || (WS_WIDGETS.find(w=>w.type===block.type)?.title || (block.type==='custom_text'?'Текст':block.type)))}</b><div class="ws-block-order"><button type="button" class="btn btn-xs" data-ws-block-move="${i}" data-ws-block-dir="-1" title="Вверх" ${i===0?'disabled':''}>↑</button><button type="button" class="btn btn-xs" data-ws-block-move="${i}" data-ws-block-dir="1" title="Вниз" ${i===(selected.blocks.length-1)?'disabled':''}>↓</button></div></div><input class="input" data-ws-block-title="${i}" value="${esc(block.title || (WS_WIDGETS.find(w=>w.type===block.type)?.title || (block.type==='custom_text'?'Текстовый блок':block.type)))}" placeholder="Название элемента"><select class="input" data-ws-block-columns="${i}">${[1,2,3,4,5,6,7,8,9,10,11,12].map(n=>`<option value="${n}" ${Number(block.columns||6)===n?'selected':''}>Ширина ${n}/12</option>`).join('')}</select>${block.type==='custom_text'?`<textarea class="input" data-ws-block-text="${i}" placeholder="Содержимое…">${esc(block.text||'')}</textarea>`:''}<button class="btn btn-sm btn-red" data-ws-block-remove="${i}">Убрать элемент</button></div>`).join('') || '<div class="ws-muted">Пока нет элементов.</div>'}</div></div>`:''}${['observer_chart','observer_metric'].includes(selected.type) ? `<div class="ws-color-group"><div class="ws-panel-title">ДАННЫЕ ВИДЖЕТА</div><label class="ws-field-label">Показатель<select class="input" id="wsObserverMetric"><option value="price" ${(selected.metricKey||'price')==='price'?'selected':''}>Цена</option><option value="volume" ${selected.metricKey==='volume'?'selected':''}>Объём</option><option value="bid" ${selected.metricKey==='bid'?'selected':''}>Bid</option><option value="ask" ${selected.metricKey==='ask'?'selected':''}>Ask</option><option value="change" ${selected.metricKey==='change'?'selected':''}>Изменение</option><option value="payout" ${selected.metricKey==='payout'?'selected':''}>Выплата</option><option value="numeric" ${selected.metricKey==='numeric'?'selected':''}>Первое числовое значение</option></select></label>${selected.type==='observer_chart'?`<label class="ws-field-label">Тип графика<select class="input" id="wsObserverChartStyle"><option value="line" ${(selected.chartStyle||'line')==='line'?'selected':''}>Линия</option><option value="area" ${selected.chartStyle==='area'?'selected':''}>Область</option><option value="bar" ${selected.chartStyle==='bar'?'selected':''}>Столбцы</option></select></label><label class="ws-field-label">Количество точек<input class="input" id="wsObserverPoints" type="number" min="8" max="120" step="1" value="${Number(selected.points)||40}"></label>`:''}<div class="ws-inspector-note">Источник — текущая открытая страница во вкладке «Анализ». Недоступные поля остаются пустыми.</div></div>`:''}<div class="ws-layout-controls"><label class="ws-field-label">X · px<input class="input" type="number" step="1" min="0" id="wsBox_x"></label><label class="ws-field-label">Y · px<input class="input" type="number" step="1" min="0" id="wsBox_y"></label><label class="ws-field-label">Ширина · px<input class="input" type="number" step="1" min="80" id="wsBox_w"></label><label class="ws-field-label">Высота · px<input class="input" type="number" step="1" min="50" id="wsBox_h"></label><button type="button" class="btn btn-sm" id="wsFront">На передний план</button><label class="ws-field-label">Прозрачность <b id="wsCardOpacityValue">${Math.round(Number(selected.opacity??1)*100)}%</b><input class="ws-range" id="wsCardOpacity" type="range" min="25" max="100" value="${Math.round(Number(selected.opacity??1)*100)}"></label><label class="ws-field-label">Размер текста <b id="wsCardFontValue">${Number(selected.fontSize)||12}px</b><input class="ws-range" id="wsCardFont" type="range" min="10" max="22" value="${Number(selected.fontSize)||12}"></label><label class="ws-field-label">Скругление <b id="wsCardRadiusValue">${Number(selected.radius??theme.radius)}px</b><input class="ws-range" id="wsCardRadius" type="range" min="0" max="32" value="${Number(selected.radius??theme.radius)}"></label><label class="ws-field-label"><input type="checkbox" id="wsCardShadow" ${selected.shadow===true?'checked':''}> Тень виджета</label></div><div class="ws-color-group"><div class="ws-panel-title">ЦВЕТА КАРТОЧКИ</div>${colorField('cardBackground','Фон карточки').replace('data-ws-theme','data-ws-card-theme').replace('data-ws-hex','data-ws-card-hex')}${colorField('cardAccent','Акцент').replace('data-ws-theme','data-ws-card-theme').replace('data-ws-hex','data-ws-card-hex')}${colorField('cardText','Текст').replace('data-ws-theme','data-ws-card-theme').replace('data-ws-hex','data-ws-card-hex')}</div><button class="btn btn-sm ws-full" id="wsResetCard">Сбросить оформление карточки</button>` : `<label class="ws-field-label" for="wsLayoutName">Название макета</label><input class="input" id="wsLayoutName" value="${esc(layout.name || '')}" maxlength="32"><button class="btn btn-sm ws-full" id="wsRenameLayout">Сохранить название</button>`}
      <div class="ws-color-group"><div class="ws-panel-title">ИНТЕРФЕЙС ПРИЛОЖЕНИЯ</div><label class="ws-toggle-line"><input type="checkbox" id="wsShowProfile" ${ws.showProfile===false?'':'checked'}> Показывать профиль</label><label class="ws-toggle-line"><input type="checkbox" id="wsShowBalance" ${ws.showBalance===false?'':'checked'}> Показывать баланс</label><label class="ws-toggle-line"><input type="checkbox" id="wsShowNav" ${ws.showNav===false?'':'checked'}> Показывать стандартную навигацию</label><label class="ws-toggle-line"><input type="checkbox" id="wsBlankMode" ${ws.blankMode?'checked':''}> Чистый интерфейс: скрыть стандартные вкладки</label><div class="ws-inspector-note">В чистом режиме стандартные разделы не удаляются из базы: их можно вернуть или добавить в рабочее пространство как модули.</div></div>
      <div class="ws-color-group"><div class="ws-panel-title">ГЛОБАЛЬНАЯ ТЕМА</div>${colorField('accent','Акцентный цвет')}${colorField('background','Фон пространства')}${colorField('surface','Фон карточек')}${colorField('text','Основной текст')}${colorField('border','Границы')}</div>
      <label class="ws-field-label" for="wsRadius">Скругление карточек <b id="wsRadiusValue">${theme.radius}px</b></label><input id="wsRadius" class="ws-range" type="range" min="4" max="28" value="${theme.radius}">
      <label class="ws-field-label" for="wsGap">Отступ при новом размещении <b id="wsGapValue">${theme.gap}px</b></label><input id="wsGap" class="ws-range" type="range" min="4" max="28" value="${theme.gap}">
      <button class="btn btn-sm ws-full" id="wsResetTheme">Вернуть стандартную тему</button><div class="ws-color-group"><div class="ws-panel-title">ИСТОЧНИК ДАННЫХ</div><div class="ws-inspector-note">Котировки, свечи и стакан Binance Spot запрашиваются каждые 15 секунд. Остальные рыночные виджеты используют наблюдения из вкладки «Анализ».</div></div><div class="ws-inspector-note"><b>Гибкая настройка</b><span>Можно вводить HEX-код вручную или выбрать любой оттенок через палитру. Настройки сохраняются в текущем профиле.</span></div></aside></div></div>`;

    const persist = () => saveState();
    const customTheme=()=>{if(panel)ws.customPanelTheme=true;else ws.useCustomTheme=true;};
    const repaint = () => { persist(); const model=computeModel(); renderNav(model); renderWorkspace(model); };
    const goPanel=()=>{state.activeTab='terminal';ws.panelInspect=false;ws.panelAdd=false;saveState();renderAll()};
    const send=cards=>{
      if(!cards.length)return;
      const id=window.TradixTerminal.copy(ws,layout,cards,theme);
      ws.selectedCardId=id;goPanel();showToast('Добавлено на панель · '+cards.length,'green');
    };
    const getCard=btn=>layout.cards.find(c=>c.id===btn.closest('[data-ws-card]').dataset.wsCard);
    root.querySelector('#tdStyles').onclick=()=>window.TradixShell.open();
    root.querySelector('#tdOpen').onclick=goPanel;
    root.querySelector('#tdSendAll').disabled=!layout.cards.length;
    root.querySelector('#tdSendAll').onclick=()=>send(layout.cards);
    root.querySelector('#tdSingle').hidden=panel||!selected;
    root.querySelector('#tdSingle').onclick=()=>send([selected]);
    if(panel&&selected){
      const toggle=document.createElement('button');toggle.className='btn btn-sm ws-full';
      toggle.id='tdShortcut';toggle.textContent=selected.shortcut?'Убрать из верхнего меню':'Закрепить в верхнем меню';
      toggle.onclick=()=>{selected.shortcut=!selected.shortcut;repaint()};
      root.querySelector('#tdSingle').after(toggle);
    }
    root.querySelectorAll('[data-to-panel]').forEach(b=>{b.hidden=panel;b.onclick=()=>send([getCard(b)])});
    root.querySelectorAll('[data-card-style]').forEach(b=>b.onclick=()=>{
      ws.selectedCardId=getCard(b).id;if(panel){ws.panelInspect=true;ws.panelAdd=false}
      repaint();root.querySelector('.ws-inspector').scrollIntoView?.({block:'nearest'});
    });
    if(panel){
      root.querySelector('.ws-toolbar').hidden=true;
      const head=root.querySelector('.ws-canvas-head');
      head.firstElementChild.textContent='Торговая панель';
      const period=document.createElement('select');
      period.className='input td-period';period.title='Интервал графиков Binance Spot';
      for(const [value,text] of [['5m','5 мин'],['15m','15 мин'],['1h','1 час'],['4h','4 часа'],['1d','1 день']]){
        const option=document.createElement('option');option.value=value;option.textContent=text;period.append(option);
      }
      period.value=layout.spotPeriod||'1h';
      period.onchange=()=>{layout.spotPeriod=period.value;persist();window.TradixTerminal.connect(root,layout,persist)};
      head.append(period);
      const add=(title,fn)=>{const btn=document.createElement('button');btn.className='btn btn-xs';btn.textContent=title;btn.onclick=fn;head.append(btn)};
      add('График',()=>root.querySelector('[data-ws-add="mx_chart"]').click());
      add('Показатели',()=>{ws.libraryOpenCategory='Показатели';ws.panelAdd=true;ws.panelInspect=false;repaint()});
      add('Workspace',()=>{state.activeTab='workspace';saveState();renderAll()});
      add('Стиль',()=>window.TradixShell.open());
      add(ws.panelAdd?'Закрыть библиотеку':'＋ Виджет',()=>{ws.panelAdd=!ws.panelAdd;ws.panelInspect=false;repaint()});
      if(ws.panelInspect)add('Готово',()=>{ws.panelInspect=false;repaint()});
      for(const [selector,flag] of [['.ws-inspector','panelInspect'],['.ws-library','panelAdd']]){
        const exit=document.createElement('button');exit.className='btn btn-xs td-close';exit.textContent='Закрыть ×';
        exit.onclick=()=>{ws[flag]=false;repaint()};root.querySelector(selector).prepend(exit);
      }
      window.TradixTerminal.seed(layout,root.querySelector('#workspaceGrid').clientWidth);
      root.querySelectorAll('[data-ws-add]').forEach(btn=>btn.addEventListener('click',()=>{ws.panelAdd=false},{capture:true}));
    }
    window.TradixTerminal?.connect(root,layout,persist);
    root.querySelector('#wsBlankLayout')?.addEventListener('click', () => { const id='layout_'+Date.now(); ws.layouts.push({id,name:'Чистый интерфейс',cards:[],marketContext:'all',symbol:'BTCUSDT',interval:'1m',sandboxMode:'live',demo:{balance:10000,currency:'USD'}}); ws.active=id; ws.selectedCardId=null; ws.blankMode=true; repaint(); });
    root.querySelector('#wsClearCanvas')?.addEventListener('click',()=>{if(!layout.cards.length)return;if(!window.confirm('Убрать все виджеты с этого холста? Их можно будет восстановить одной кнопкой.'))return;layout.lastClearedCards=JSON.parse(JSON.stringify(layout.cards));layout.cards=[];ws.selectedCardId=null;repaint();});
    const restoreCanvas = () => { if(!Array.isArray(layout.lastClearedCards)||!layout.lastClearedCards.length)return; layout.cards=JSON.parse(JSON.stringify(layout.lastClearedCards));layout.lastClearedCards=[];ws.selectedCardId=null;repaint(); };
    root.querySelector('#wsRestoreCanvas')?.addEventListener('click',restoreCanvas);
    root.querySelector('#wsEmptyRestore')?.addEventListener('click',restoreCanvas);

    [['wsShowProfile','showProfile'],['wsShowBalance','showBalance'],['wsShowNav','showNav'],['wsBlankMode','blankMode']].forEach(([id,key])=>root.querySelector('#'+id)?.addEventListener('change',e=>{ws[key]=e.target.checked;persist();renderNav(computeModel());}));

    root.querySelectorAll('[data-ws-library-group]').forEach(group => group.addEventListener('toggle', () => {
      if (group.open) {
        root.querySelectorAll('[data-ws-library-group]').forEach(other => { if (other !== group) other.open = false; });
        ws.libraryOpenCategory = group.dataset.wsLibraryGroup || null;
      } else if (ws.libraryOpenCategory === group.dataset.wsLibraryGroup) {
        ws.libraryOpenCategory = null;
      }
      saveState();
    }));
    root.querySelectorAll('[data-ws-add]').forEach(btn => btn.addEventListener('click', () => { const def = WS_WIDGETS.find(w => w.type === btn.dataset.wsAdd); if (!def) return; const card = { id: 'ws_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7), type: def.type, title: def.title, size: def.size }; layout.cards.push(card); ws.selectedCardId = card.id; ws.addOpen = false; repaint(); if(panel){const grid=root.querySelector("#workspaceGrid");grid.scrollTop=card.box.y;grid.scrollLeft=card.box.x;}
    root.querySelectorAll('[data-ws-card]').forEach(n=>{if(n.dataset.wsCard===card.id)n.scrollIntoView?.({block:'nearest',inline:'nearest'})}); }));
    root.querySelector('#wsAddToggle')?.addEventListener('click', () => { ws.addOpen = !ws.addOpen; root.querySelector('.ws-builder')?.classList.toggle('is-adding', ws.addOpen); });
    root.querySelector('#wsEmptyAdd')?.addEventListener('click', () => { if(panel)ws.panelAdd=true; ws.addOpen = true; renderWorkspace(computeModel()); root.querySelector('.ws-library')?.scrollIntoView({behavior:'smooth',block:'nearest'}); });
    root.querySelector('#wsLayoutSelect')?.addEventListener('change', e => { ws.active = e.target.value; ws.selectedCardId = null; repaint(); });
    root.querySelector('#wsNewLayout')?.addEventListener('click', () => { const id = 'layout_' + Date.now(); ws.layouts.push({ id, name: 'Новый интерфейс', cards: [], marketContext: 'all', sandboxMode: 'live', demo: { balance: 10000, currency: 'USD' } }); ws.active = id; ws.selectedCardId = null; repaint(); });
    root.querySelector('#wsSaveTemplate')?.addEventListener('click', () => { const name = root.querySelector('#templateName').value.trim() || (layout.name || 'Интерфейс')+' — шаблон'; if (!name || !name.trim()) return; if (!Array.isArray(ws.templates)) ws.templates=[]; ws.templates.push({name:name.trim().slice(0,40), layout:JSON.parse(JSON.stringify(layout)), savedAt:new Date().toISOString()}); persist(); renderWorkspace(computeModel()); });
    root.querySelector('#wsTemplateSelect')?.addEventListener('change', e => { const index=Number(e.target.value); if(!e.target.value || !ws.templates?.[index])return; const copy=JSON.parse(JSON.stringify(ws.templates[index].layout)); copy.id='layout_'+Date.now(); copy.name=ws.templates[index].name; ws.layouts.push(copy); ws.active=copy.id; ws.selectedCardId=null; repaint(); });
    root.querySelector('#wsDuplicateLayout')?.addEventListener('click', () => { const copy = JSON.parse(JSON.stringify(layout)); copy.id = 'layout_' + Date.now(); copy.name = (layout.name || 'Интерфейс') + ' — копия'; ws.layouts.push(copy); ws.active = copy.id; ws.selectedCardId = null; repaint(); });
    root.querySelector('#wsDeleteLayout')?.addEventListener('click', () => { if (!window.confirm('Удалить весь этот интерфейс и все его виджеты? Данные журнала и других разделов приложения не удаляются.')) return; ws.layouts = ws.layouts.filter(x => x.id !== layout.id); if (!ws.layouts.length) { const fresh={id:'layout_'+Date.now(),name:'Чистый интерфейс',cards:[],marketContext:'all',symbol:'BTCUSDT',interval:'1m',sandboxMode:'live',demo:{balance:10000,currency:'USD'}}; ws.layouts=[fresh]; ws.active=fresh.id; ws.blankMode=true; } else ws.active=ws.layouts[0].id; ws.selectedCardId=null; repaint(); });
    root.querySelector('#wsMarketContext')?.addEventListener('change', e => { layout.marketContext = e.target.value; const defaults={forex:'EUR/USD',commodities:'XAU/USD',stocks:'AAPL',crypto:'BTCUSDT',futures:'BTCUSDT',all:'BTCUSDT',binary:'EUR/USD'}; layout.symbol=defaults[layout.marketContext]||'BTCUSDT'; state.analysisMonitor=state.analysisMonitor||{observations:[]}; state.analysisMonitor.selectedSymbol=layout.symbol; repaint(); });
    root.querySelector('#wsSymbolSelect')?.addEventListener('change', e => { layout.symbol = e.target.value; state.analysisMonitor=state.analysisMonitor||{observations:[]}; state.analysisMonitor.selectedSymbol=layout.symbol; repaint(); });
    root.querySelector('#wsIntervalSelect')?.addEventListener('change', e => { layout.interval = WS_INTERVALS.includes(e.target.value) ? e.target.value : '1m'; repaint(); });
    connectWorkspaceMarket(layout.symbol, root, layout.marketContext);
    root.querySelector('#wsSandboxMode')?.addEventListener('change', e => { layout.sandboxMode = e.target.value; persist(); });
    root.querySelectorAll('[data-ws-calc]').forEach(input => input.addEventListener('input', () => { const card = layout.cards.find(x => x.id === input.closest('[data-ws-card]')?.dataset.wsCard); if (!card) return; const key = input.dataset.wsCalc; const val = Math.max(0, Number(input.value) || 0); if (key === 'balance') card.calcBalance = val; if (key === 'risk') card.calcRisk = Math.min(100, val); if (key === 'rrRisk') card.rrRisk = val; if (key === 'rrReward') card.rrReward = val; const risk = input.closest('[data-ws-card]').querySelector('[data-ws-risk-result]'); if (risk) risk.textContent = fmtMoney((Number(card.calcBalance ?? m.runningBal)||0)*(Number(card.calcRisk ?? 1)||0)/100); const rr = input.closest('[data-ws-card]').querySelector('[data-ws-rr-result]'); if (rr) rr.textContent = Number(card.rrRisk)>0?(Number(card.rrReward||0)/Number(card.rrRisk)).toFixed(2):'—'; persist(); }));
    root.querySelectorAll('[data-ws-demo-balance]').forEach(input => input.addEventListener('change', () => { demo.balance = Math.max(0, Number(input.value) || 0); persist(); }));
    root.querySelector('#wsRenameLayout')?.addEventListener('click', () => { const name = root.querySelector('#wsLayoutName')?.value.trim(); if (name) { layout.name = name; repaint(); } });
    root.querySelectorAll('[data-ws-card]').forEach(cardEl => cardEl.addEventListener('click', e => { if (e.target.closest('button,textarea,input,.mx')) return; ws.selectedCardId = cardEl.dataset.wsCard; persist(); renderWorkspace(computeModel()); }));
    root.querySelectorAll('[data-ws-clone]').forEach(btn => btn.onclick = e => {
      e.stopPropagation();
      const copy = TradixCore.duplicate(layout, btn.closest('[data-ws-card]').dataset.wsCard, 'ws_'+crypto.randomUUID());
      if (copy) { if(copy.box){copy.box.x+=24;copy.box.y+=24} copy.layer=layout.cards.length+1; ws.selectedCardId = copy.id; repaint(); }
    });
    root.querySelectorAll('[data-ws-remove]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); const card = btn.closest('[data-ws-card]'); layout.cards = layout.cards.filter(x => x.id !== card.dataset.wsCard); if (ws.selectedCardId === card.dataset.wsCard) ws.selectedCardId = null; repaint(); }));
    root.querySelectorAll('[data-ws-size]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); const card = layout.cards.find(x => x.id === btn.closest('[data-ws-card]').dataset.wsCard); if (card) { card.size = btn.dataset.wsSize; if(card.box)card.box.w=Math.max(80,Math.round((root.querySelector('#workspaceGrid').clientWidth||840)*({small:0.33,medium:0.5,large:1}[card.size]))); ws.selectedCardId = card.id; repaint(); } }));
    root.querySelectorAll('[data-ws-go]').forEach(btn => btn.addEventListener('click', () => { state.activeTab = btn.dataset.wsGo; persist(); renderAll(); }));
    root.querySelectorAll('[data-ws-profile]').forEach(btn=>btn.addEventListener('click',()=>openProfileModal()));
    root.querySelectorAll('[data-ws-balance]').forEach(btn=>btn.addEventListener('click',()=>openSupportModal()));
    root.querySelectorAll('[data-ws-notes]').forEach(el => el.addEventListener('change', () => { const card = layout.cards.find(x => x.id === el.dataset.wsNotes); if (card) { card.notes = el.value; persist(); } }));
    const themeVars = { accent: '--ws-accent', background: '--ws-bg', surface: '--ws-surface', text: '--ws-text', border: '--ws-border' };
    const applyThemeValue = (key, value, cardLevel = false) => {
      if (!/^#[0-9a-f]{6}$/i.test(value)) return;
      if (cardLevel && selected) { const prop = key === 'cardBackground' ? 'background' : key === 'cardAccent' ? 'accent' : 'textColor'; selected[prop] = value; const el = root.querySelector(`[data-ws-card="${selected.id}"]`); if (el) el.style.setProperty(key === 'cardBackground' ? '--ws-card-bg' : key === 'cardAccent' ? '--ws-card-accent' : '--ws-card-text', value); }
      else { customTheme(); theme[key] = value; if (themeVars[key]) root.querySelector('.ws-shell')?.style.setProperty(themeVars[key], value); }
      persist();
    };
    root.querySelectorAll('[data-ws-theme]').forEach(input => input.addEventListener('input', () => { const key = input.dataset.wsTheme; applyThemeValue(key, input.value); const hex = root.querySelector(`[data-ws-hex="${key}"]`); if (hex) hex.value = input.value; }));
    root.querySelectorAll('[data-ws-hex]').forEach(input => input.addEventListener('change', () => { const key = input.dataset.wsHex; const value = input.value.trim(); if (!/^#[0-9a-f]{6}$/i.test(value)) { input.value = theme[key]; return; } applyThemeValue(key, value); const picker = root.querySelector(`[data-ws-theme="${key}"]`); if (picker) picker.value = value; }));
    root.querySelectorAll('[data-ws-card-theme]').forEach(input => input.addEventListener('input', () => { const key = input.dataset.wsCardTheme; applyThemeValue(key, input.value, true); const hex = root.querySelector(`[data-ws-card-hex="${key}"]`); if (hex) hex.value = input.value; }));
    root.querySelectorAll('[data-ws-card-hex]').forEach(input => input.addEventListener('change', () => { const key = input.dataset.wsCardHex; const value = input.value.trim(); if (!/^#[0-9a-f]{6}$/i.test(value)) { input.value = selected?.[key === 'cardBackground' ? 'background' : key === 'cardAccent' ? 'accent' : 'textColor'] || '#151719'; return; } applyThemeValue(key, value, true); const picker = root.querySelector(`[data-ws-card-theme="${key}"]`); if (picker) picker.value = value; }));
    root.querySelector('#wsCardTitle')?.addEventListener('change', e => { if (selected && e.target.value.trim()) { selected.title = e.target.value.trim(); repaint(); } });
    root.querySelector('#wsCardDescription')?.addEventListener('change', e => { if (selected) { selected.description = e.target.value.trim(); persist(); } });
    root.querySelector('#wsCompositeAddType')?.addEventListener('change', e => { if(!selected || !e.target.value)return; const type=e.target.value; const def=WS_WIDGETS.find(w=>w.type===type); if(!Array.isArray(selected.blocks))selected.blocks=[]; selected.blocks.push(type==='custom_text'?{type,title:'Текстовый блок',text:'',columns:12}:{type,title:def?.title||type,size:def?.size||'medium',columns:6}); repaint(); });
    root.querySelectorAll('[data-ws-block-remove]').forEach(btn=>btn.addEventListener('click',()=>{if(!selected)return;selected.blocks.splice(Number(btn.dataset.wsBlockRemove),1);repaint();}));
    root.querySelectorAll('[data-ws-block-move]').forEach(btn=>btn.addEventListener('click',()=>{if(!selected?.blocks)return;const from=Number(btn.dataset.wsBlockMove),to=from+Number(btn.dataset.wsBlockDir);if(to<0||to>=selected.blocks.length)return;const [item]=selected.blocks.splice(from,1);selected.blocks.splice(to,0,item);repaint();}));
    root.querySelectorAll('[data-ws-block-row]').forEach(row=>{
      row.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',row.dataset.wsBlockRow);e.dataTransfer.effectAllowed='move';row.classList.add('is-dragging');});
      row.addEventListener('dragend',()=>row.classList.remove('is-dragging'));
      row.addEventListener('dragover',e=>{e.preventDefault();row.classList.add('is-drop-target');});
      row.addEventListener('dragleave',()=>row.classList.remove('is-drop-target'));
      row.addEventListener('drop',e=>{e.preventDefault();row.classList.remove('is-drop-target');if(!selected?.blocks)return;const from=Number(e.dataTransfer.getData('text/plain')),to=Number(row.dataset.wsBlockRow);if(!Number.isInteger(from)||from===to||from<0||to<0||from>=selected.blocks.length||to>=selected.blocks.length)return;const [item]=selected.blocks.splice(from,1);selected.blocks.splice(to,0,item);repaint();});
    });
    root.querySelectorAll('[data-ws-block-columns]').forEach(el=>el.addEventListener('change',()=>{if(!selected?.blocks?.[Number(el.dataset.wsBlockColumns)])return;selected.blocks[Number(el.dataset.wsBlockColumns)].columns=Number(el.value);repaint();}));
    root.querySelectorAll('[data-ws-block-title]').forEach(el=>el.addEventListener('change',()=>{if(selected?.blocks?.[Number(el.dataset.wsBlockTitle)]){selected.blocks[Number(el.dataset.wsBlockTitle)].title=el.value.trim()||'Элемент';repaint();}}));
    root.querySelectorAll('[data-ws-block-text]').forEach(el=>el.addEventListener('change',()=>{if(selected?.blocks?.[Number(el.dataset.wsBlockText)]){selected.blocks[Number(el.dataset.wsBlockText)].text=el.value;persist();}}));
    root.querySelector('#wsObserverMetric')?.addEventListener('change', e => { if(selected){selected.metricKey=e.target.value;repaint();} });
    root.querySelector('#wsObserverChartStyle')?.addEventListener('change', e => { if(selected){selected.chartStyle=e.target.value;repaint();} });
    root.querySelector('#wsObserverPoints')?.addEventListener('change', e => { if(selected){selected.points=Math.max(8,Math.min(120,Number(e.target.value)||40));repaint();} });
    root.querySelector('#wsCardOpacity')?.addEventListener('input', e => { if (selected) { selected.opacity = Number(e.target.value)/100; root.querySelector('#wsCardOpacityValue').textContent=`${e.target.value}%`; const el=root.querySelector(`[data-ws-card="${selected.id}"]`); if(el)el.style.opacity=selected.opacity; persist(); } });
    root.querySelector('#wsCardFont')?.addEventListener('input', e => { if (selected) { selected.fontSize=Number(e.target.value); root.querySelector('#wsCardFontValue').textContent=`${selected.fontSize}px`; const el=root.querySelector(`[data-ws-card="${selected.id}"]`); if(el)el.style.setProperty('--ws-card-font',`${selected.fontSize}px`); persist(); } });
    root.querySelector('#wsCardRadius')?.addEventListener('input', e => { if (selected) { selected.radius=Number(e.target.value); root.querySelector('#wsCardRadiusValue').textContent=`${selected.radius}px`; const el=root.querySelector(`[data-ws-card="${selected.id}"]`); if(el)el.style.setProperty('--ws-card-radius',`${selected.radius}px`); persist(); } });
    root.querySelector('#wsCardShadow')?.addEventListener('change', e => { if(selected){selected.shadow=e.target.checked;const el=root.querySelector(`[data-ws-card="${selected.id}"]`);if(el)el.style.boxShadow=selected.shadow?'0 10px 28px rgba(0,0,0,.22)':'none';persist();} });
    root.querySelector('#wsResetCard')?.addEventListener('click', () => { if (!selected) return; delete selected.background; delete selected.accent; delete selected.textColor; repaint(); });
    root.querySelector('#wsResetTheme')?.addEventListener('click',()=>{if(panel)ws.customPanelTheme=false;else ws.useCustomTheme=false;repaint()});
    root.querySelector('#wsRadius')?.addEventListener('input', e => { customTheme();theme.radius = Number(e.target.value); root.querySelector('#wsRadiusValue').textContent = `${theme.radius}px`; root.querySelector('.ws-shell')?.style.setProperty('--ws-radius', `${theme.radius}px`); persist(); });
    root.querySelector('#wsGap')?.addEventListener('input', e => { customTheme();theme.gap = Number(e.target.value); root.querySelector('#wsGapValue').textContent = `${theme.gap}px`; root.querySelector('.ws-shell')?.style.setProperty('--ws-gap', `${theme.gap}px`); persist(); });
    window.TradixFree.attach(root,layout,ws,persist,repaint);
    window.TradixMarkets?.mount(root,layout,ws,persist,repaint);
    if(!panel)window.TradixLayouts?.attach(root,ws,layout,WS_WIDGETS.map(w=>w.type),repaint);

  }

  // ==================== TAB 1: ДАШБОРД ====================
  function renderDashboard(m) {
    const container = document.getElementById('tab-dashboard');
    const checksOk = state.profile.checklist.filter(Boolean).length;
    const isStopped = m.stopStatusType === 'red' && state.params.lockOnStopLoss;

    const neededToday = m.nextLiveDay ? Math.max(0, round2(m.nextLiveDay.balAfter - m.runningBal)) : 0;
    const neededTodayPct = m.runningBal > 0 ? neededToday / m.runningBal : 0;
    const lvl = m.curLevelInfo.level;
    const nextLvl = m.curLevelInfo.nextLevel;
    const effBal = m.runningBal + m.supportFunds;
    const leftToLvl = nextLvl ? Math.max(0, round2(nextLvl.minBal - effBal)) : 0;
    const growthToLvl = (nextLvl && effBal > 0) ? (nextLvl.minBal / effBal - 1) : 0;
    const dealsToLvl = (nextLvl && effBal > 0) ? Math.max(0, Math.ceil(Math.log(nextLvl.minBal / effBal) / Math.log(1 + m.stakePct * m.payoutPct))) : 0;
    const safetyRecoverable = Math.floor(Math.log(1 / (1 + m.payoutPct)) / Math.log(1 - m.stakePct));

    const statsData = computeStatsBreakdowns(m, { period: 'Всё время' });
    const bestAsset = statsData.assets.length ? [...statsData.assets].sort((a,b) => b.pnl - a.pnl)[0].name : 'нет данных';
    const worstAsset = statsData.assets.length ? [...statsData.assets].sort((a,b) => a.pnl - b.pnl)[0].name : 'нет данных';
    const bestTime = statsData.times.some(t => t.deals > 0) ? [...statsData.times].filter(t => t.deals > 0).sort((a,b) => b.pnl - a.pnl)[0].name : 'нет данных';
    const violRows = m.flatRows.filter(r => Number(r.violatedRule) > 0);
    const violLoss = violRows.reduce((s, r) => s + (Number(r.pnl) || 0), 0);

    if (m.stopStatusType === 'red') {
      sendWinNotify('TRADIX — Стоп-лосс', `Достигнут стоп-лосс дня (${m.lossStreak} мин. подряд).`);
    }
    container.innerHTML = `
      <div class="market-strip-card"><button id="tdDashboardPanel" class="btn btn-sm">Открыть панель</button>
        <div class="market-ticker-list" id="dashMarketStrip">
          <span class="text-muted" style="font-size:12px;">Загрузка котировок...</span>
        </div>
        <div class="flex-row" style="gap:8px;">
          <button class="btn btn-xs" id="btnRefreshDashMarket" title="Обновить котировки">${ICO.refresh}</button>
          <button class="btn btn-xs btn-primary" id="btnDashAiDay">${ICO.ai} AI-разбор дня</button>
        </div>
      </div>
      ${m.stopStatusType === 'red' ? `
        <div class="card span-full mb-3" style="border-color:var(--red-border);background:linear-gradient(135deg, rgba(244,63,94,0.18), rgba(18,16,29,0.95));">
          <div class="flex-between">
            <div>
              <strong class="text-red" style="font-size:15px;">СТОП-ЛОСС ДОСТИГНУТ: хватит на сегодня</strong>
              <div class="text-muted" style="font-size:12.5px;margin-top:2px;">Серия минусов: ${m.lossStreak} (лимит ${state.params.stopLossStreak}) • Итог последнего дня: ${fmtMoney(m.lastDayPnl)}.</div>
            </div>
            <span class="badge badge-red">${state.params.lockOnStopLoss ? 'Быстрый ввод заблокирован' : 'Предупреждение'}</span>
          </div>
        </div>
      ` : ''}

      <div class="module-grid">
        ${(state.ui && state.ui.journalMode === 'pj') ? `
        <div class="card ${modCls('mod_dash_nextday')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot"></span>Следующий торговый день</div>
            <span class="badge badge-purple">День №${m.nextDayNum} • ${fmtDateRu(m.nextDate)}</span>
          </div>
          <div class="kpi-row">
            <div class="kpi-box">
              <div class="kpi-label">Баланс сейчас</div>
              <div class="kpi-val text-purple">${fmtMoney(m.runningBal)}</div>
              <div class="kpi-sub">Лимит ставки: ${fmtMoney(lvl.maxStake)}</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Цель конца дня</div>
              <div class="kpi-val">${m.nextLiveDay ? fmtMoney(m.nextLiveDay.balAfter) : 'Вне плана'}</div>
              <div class="kpi-sub">Набрать: ${fmtMoney(neededToday)} (${fmtPct(neededTodayPct)})</div>
            </div>
          </div>
          <div class="grid-3 mt-3">
            <div class="kpi-box" style="text-align:center;"><div class="kpi-label">Ставка 1</div><div style="font-weight:800;font-size:15px;" class="text-cyan">${m.nextLiveDay ? fmtMoney(m.nextLiveDay.s1) : fmtMoney(m.nextRecommendedStake)}</div></div>
            <div class="kpi-box" style="text-align:center;"><div class="kpi-label">Ставка 2</div><div style="font-weight:800;font-size:15px;" class="text-cyan">${m.nextLiveDay ? fmtMoney(m.nextLiveDay.s2) : '—'}</div></div>
            <div class="kpi-box" style="text-align:center;"><div class="kpi-label">Ставка 3</div><div style="font-weight:800;font-size:15px;" class="text-cyan">${m.nextLiveDay ? fmtMoney(m.nextLiveDay.s3) : '—'}</div></div>
          </div>
        </div>
        ` : `
        <div class="card ${modCls('mod_dash_nextday')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot"></span>Баланс и Сводка</div>
            <span class="badge badge-purple">${state.ui?.journalMode === 'tjplus' ? 'TJ+ Биржи' : 'TJ Обычный'}</span>
          </div>
          <div class="kpi-row">
            <div class="kpi-box">
              <div class="kpi-label">Текущий баланс</div>
              <div class="kpi-val text-green">${fmtMoney(m.runningBal)}</div>
              <div class="kpi-sub">Старт: ${fmtMoney(m.initBal)}</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Чистый результат</div>
              <div class="kpi-val ${m.cumProfit >= 0 ? 'text-green' : 'text-red'}">${m.cumProfit >= 0 ? '+' : ''}${fmtMoney(m.cumProfit)}</div>
              <div class="kpi-sub">Сделок: ${m.totalDealsWithResult} (${m.totalWins}+ / ${m.totalLosses}-)</div>
            </div>
          </div>
          <div class="grid-3 mt-3">
            <div class="kpi-box"><div class="kpi-label">Винрейт</div><div class="kpi-val" style="font-size:15px;">${fmtPct(m.winrate)}</div></div>
            <div class="kpi-box"><div class="kpi-label">Оборот</div><div class="kpi-val" style="font-size:15px;color:var(--cyan);">${fmtMoney(m.totalTurnover)}</div></div>
            <div class="kpi-box"><div class="kpi-label">Ср. ставка</div><div class="kpi-val" style="font-size:15px;">${fmtMoney(m.avgStake)}</div></div>
          </div>
        </div>
        `}

        <div class="card ${modCls('mod_dash_quickentry')}">
          ${(state.ui && state.ui.journalMode === 'tjplus') ? `
            <div class="card-header">
              <div class="card-title"><span class="card-title-dot" style="background:var(--amber);"></span>Быстрый ввод TJ+ (Биржи)</div>
              <button class="btn btn-xs btn-cyan" id="qeOpenChartBtn">График актива</button>
            </div>
            <div class="grid-3">
              <div>
                <label class="field-label">Рынок</label>
                <select id="qePlusMarket" class="select">
                  <option value="crypto">Крипто (плечо ×)</option>
                  <option value="forex">Форекс (лоты)</option>
                  <option value="futures" ${layout.marketContext === 'futures' ? 'selected' : ''}>Фьючерсы</option>
                </select>
              </div>
              <div>
                <label class="field-label">Актив</label>
                <input type="text" id="qeAsset" list="qeAssetList" class="input" value="${esc(state.ui.analysisAsset || 'BTC/USDT')}">
                <datalist id="qeAssetList">${state.lists.assets.map(a => `<option value="${esc(a)}">`).join('')}</datalist>
              </div>
              <div>
                <label class="field-label">Направление</label>
                <select id="qeDir" class="select"><option value="Вверх"> LONG</option><option value="Вниз"> SHORT</option></select>
              </div>
              <div><label class="field-label">Дата</label><input type="date" id="qeDate" class="input" value="${esc(m.nextDate)}"></div>
              <div><label class="field-label" id="qePlusLbl1">Маржа ($)</label><input type="number" step="0.01" id="qePlusMargin" class="input input-cyan" value="100"></div>
              <div><label class="field-label" id="qePlusLbl2">Плечо (×)</label><input type="number" step="1" id="qePlusLev" class="input input-cyan" value="10"></div>
              <div><label class="field-label">Цена входа</label><input type="number" step="any" id="qePlusEntry" class="input" value="100000"></div>
              <div><label class="field-label">Цена выхода</label><input type="number" step="any" id="qePlusExit" class="input" value="101000"></div>
              <div><label class="field-label">Комиссия ($)</label><input type="number" step="0.01" id="qePlusComm" class="input" value="0"></div>
            </div>
            <div class="flex-between mt-3" style="padding:8px 12px;border-radius:10px;background:var(--surface-input);border:1px solid var(--border-subtle);">
              <span style="font-size:12px;" class="text-muted">Расчёт по сделке:</span>
              <strong id="qePlusPreview" class="text-green" style="font-size:13.5px;">+$100.00 (+10.0% ROI)</strong>
            </div>
            <div class="grid-2 mt-3">
              <button class="btn btn-primary" id="qePlusSaveBtn" ${isStopped ? 'disabled' : ''}>Записать сделку в TJ+</button>
              <button class="btn" id="qeBtnDetail" ${isStopped ? 'disabled' : ''}>Подробнее</button>
            </div>
          ` : `
            <div class="card-header">
              <div class="card-title"><span class="card-title-dot"></span>Быстрый ввод сделки (2 клика)</div>
              <span class="badge badge-cyan">${state.ui?.journalMode === 'pj' ? 'Рек. ставка: ' + fmtMoney(m.nextRecommendedStake) : 'Свободная ставка'}</span>
            </div>
            <div class="grid-2">
              <div><label class="field-label">Дата</label><input type="date" id="qeDate" class="input input-cyan" value="${esc(m.nextDate)}"></div>
              <div><label class="field-label">Ставка ($)</label><input type="number" step="0.01" id="qeStake" class="input input-cyan" value="${m.nextRecommendedStake}"></div>
              <div><label class="field-label">Актив</label><select id="qeAsset" class="select">${state.lists.assets.map(a => `<option value="${esc(a)}">${esc(a)}</option>`).join('')}</select></div>
              <div>
                <label class="field-label">Направление / Выплата %</label>
                <div class="flex-row">
                  <select id="qeDir" class="select" style="flex:1;"><option value="Вверх"> Вверх</option><option value="Вниз"> Вниз</option></select>
                  <input type="number" id="qePayout" class="input" style="width:74px;" value="${Math.round(m.payoutPct*100)}">
                </div>
              </div>
            </div>
            <div class="grid-3 mt-3">
              <button class="btn btn-green" id="qeBtnPlus" ${isStopped ? 'disabled' : ''}>+ Плюс (WIN)</button>
              <button class="btn btn-red" id="qeBtnMinus" ${isStopped ? 'disabled' : ''}>- Минус (LOSS)</button>
              <button class="btn" id="qeBtnDetail" ${isStopped ? 'disabled' : ''}>Подробнее</button>
            </div>
          `}
        </div>

        <div class="card ${modCls('mod_dash_timer')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot"></span>Таймер сделки</div>
            <span class="badge ${timerRunning ? 'badge-green' : 'badge-muted'}">${timerRunning ? 'Идёт отсчёт' : 'Готов'}</span>
          </div>
          <div class="flex-between">
            <div class="timer-display" id="timerDisplay">${formatTimer(timerRemaining)}</div>
            <div class="flex-row">
              <button class="btn btn-primary btn-sm" id="btnTimerToggle">${timerRunning ? 'Пауза' : 'Старт'}</button>
              <button class="btn btn-sm" id="btnTimerReset">Сброс</button>
            </div>
          </div>
          <div class="flex-row mt-3">
            ${[15, 30, 60, 180, 300, 900].map(sec => `<button class="btn btn-xs timer-preset" data-sec="${sec}">${sec < 60 ? sec + 'с' : (sec/60) + 'м'}</button>`).join('')}
          </div>
        </div>

        <div class="card ${modCls('mod_dash_checklist')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot"></span>Чек-лист перед сессией</div>
            <span class="badge ${checksOk === 4 ? 'badge-green' : 'badge-amber'}">${checksOk === 4 ? 'ГОТОВ К ТОРГОВЛЕ' : 'ПРОВЕРЬТЕ УСЛОВИЯ'}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:9px;">
            ${['Ясный тренд / уровень входа','Нет важных новостей (±15 мин)','Спокойное состояние (без тильта)','Дневной стоп-лосс не достигнут'].map((txt, idx) => `
              <label class="flex-between" style="cursor:pointer;padding:7px 10px;background:var(--surface-input);border-radius:9px;border:1px solid var(--border-subtle);">
                <span style="font-size:12.5px;">${txt}</span>
                <label class="switch"><input type="checkbox" class="dash-check" data-idx="${idx}" ${state.profile.checklist[idx] ? 'checked' : ''}><span class="slider"></span></label>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="card ${modCls('mod_dash_status')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot"></span>Состояние и Оборот</div>
            <span class="badge badge-${m.stopStatusType}">${m.stopStatus}</span>
          </div>
          <div class="kpi-row">
            <div class="kpi-box"><div class="kpi-label">Серия минусов</div><div class="kpi-val ${m.lossStreak >= state.params.stopLossStreak ? 'text-red' : ''}">${m.lossStreak}</div><div class="kpi-sub">Макс. серия: ${m.maxLossStreak}</div></div>
            <div class="kpi-box"><div class="kpi-label">Итог посл. дня</div><div class="kpi-val ${m.lastDayPnl >= 0 ? 'text-green' : 'text-red'}">${fmtMoney(m.lastDayPnl)}</div><div class="kpi-sub">Сделок: ${m.lastDayDeals}</div></div>
          </div>
          <div class="mt-3" style="font-size:12.5px;display:flex;flex-direction:column;gap:6px;">
            <div class="flex-between"><span class="text-muted">Оборот за всё время:</span><strong>${fmtMoney(m.totalTurnover)}</strong></div>
            <div class="flex-between"><span class="text-muted">Средняя ставка:</span><strong>${fmtMoney(m.avgStake)}</strong></div>
            <div class="flex-between"><span class="text-muted">Винрейт:</span><strong>${fmtPct(m.winrate)} (${m.totalWins}+ / ${m.totalLosses}-)</strong></div>
          </div>
        </div>

        <div class="card ${(state.ui && state.ui.journalMode !== 'pj') ? 'mod-hidden' : modCls('mod_dash_planvsfact')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot"></span>План против факта</div>
            <span class="badge ${m.planConsequenceUsd >= 0 ? 'badge-green' : 'badge-red'}">${m.planConsequenceUsd > 0.01 ? 'Опережение' : m.planConsequenceUsd < -0.01 ? 'Отставание' : 'По плану'}</span>
          </div>
          <div class="kpi-row">
            <div class="kpi-box"><div class="kpi-label">План после ${m.totalDealsWithResult} сд.</div><div class="kpi-val">${fmtMoney(m.planAtDealCount)}</div><div class="kpi-sub">Отклонение: ${fmtMoney(m.devUsd)} (${fmtPct(m.devPct)})</div></div>
            <div class="kpi-box"><div class="kpi-label">Живой итог цели</div><div class="kpi-val text-purple">${fmtMoney(m.liveFinalBal)}</div><div class="kpi-sub">К исходному: ${fmtMoney(m.planConsequenceUsd)}</div></div>
          </div>
          <div class="mt-3" style="font-size:12.5px;display:flex;flex-direction:column;gap:6px;">
            <div class="flex-between"><span class="text-muted">Осталось сделок / дней по плану:</span><strong>${m.dealsRemaining} сд. / ${m.daysRemainingPlan} дн.</strong></div>
            <div class="flex-between"><span class="text-muted">Ваш темп на сделку:</span><strong>${m.pacePerDeal !== null ? fmtPct(m.pacePerDeal, 2) : 'нет данных'}</strong></div>
            <div class="flex-between"><span class="text-muted">Дней до цели по темпу:</span><strong>${m.daysAtPace !== null ? m.daysAtPace + ' дн.' : 'нет данных'}</strong></div>
          </div>
        </div>

        <div class="card ${modCls('mod_dash_level')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot"></span>Уровень и Поддержка</div>
            <span class="badge badge-purple">${esc(lvl.name)}</span>
          </div>
          <div style="font-size:12.5px;display:flex;flex-direction:column;gap:7px;">
            <div class="flex-between"><span class="text-muted">Лимит ставки сейчас:</span><strong>${fmtMoney(lvl.maxStake)}</strong></div>
            <div class="flex-between"><span class="text-muted">Следующий порог:</span><strong>${nextLvl ? `${esc(nextLvl.name)} (${fmtMoney(nextLvl.minBal)})` : 'Максимум'}</strong></div>
            <div class="flex-between"><span class="text-muted">Осталось набрать:</span><strong>${nextLvl ? `${fmtMoney(leftToLvl)} (+${fmtPct(growthToLvl, 0)}, ~${dealsToLvl} сд.)` : '—'}</strong></div>
            <div class="flex-between"><span class="text-muted">Поддержка активна:</span><span class="badge ${state.params.supportActive ? 'badge-green' : 'badge-muted'}">${state.params.supportActive ? 'Да (+' + fmtMoney(m.supportFunds) + ')' : 'Нет (заморожено ' + fmtMoney(m.frozenFunds) + ')'}</span></div>
          </div>
          <div class="grid-2 mt-3">
            <button class="btn btn-xs btn-cyan" id="btnDashOpenBalance">Баланс / Ввод</button>
            <button class="btn btn-xs btn-primary" id="btnDashOpenSupport">Поддержка (П / В)</button>
          </div>
        </div>

        <div class="card ${(state.ui && state.ui.journalMode !== 'pj') ? 'mod-hidden' : modCls('mod_dash_safety')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot"></span>Запас прочности</div>
            <span class="badge badge-cyan">1 сд. отбивает до ${safetyRecoverable} мин.</span>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Минусов</th><th>Баланс</th><th>Потеряно</th><th>Возврат</th><th>% бал.</th></tr></thead>
              <tbody>
                ${[1,2,3,4,5].map(k => {
                  const b = round2(m.runningBal * Math.pow(1 - m.stakePct, k));
                  const lost = round2(m.runningBal - b);
                  const recStake = Math.ceil(roundN(lost / m.payoutPct, 6) * 100) / 100;
                  return `<tr><td>${k}</td><td>${fmtMoney(b)}</td><td class="text-red">${fmtMoney(lost)}</td><td class="text-amber">${fmtMoney(recStake)}</td><td>${fmtPct(b>0?recStake/b:0)}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card ${modCls('mod_dash_insights')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot"></span>Аналитика и Профиль</div>
            <span class="badge badge-muted">${esc(state.profile.traderName)}</span>
          </div>
          <div style="font-size:12.5px;display:flex;flex-direction:column;gap:7px;">
            <div class="flex-between"><span class="text-muted">Лучший / худший актив:</span><strong><span class="text-green">${esc(bestAsset)}</span> / <span class="text-red">${esc(worstAsset)}</span></strong></div>
            <div class="flex-between"><span class="text-muted">Лучшее время суток:</span><strong>${esc(bestTime)}</strong></div>
            <div class="flex-between"><span class="text-muted">Нарушений правил:</span><strong class="${violRows.length ? 'text-red' : 'text-green'}">${violRows.length} шт (${fmtMoney(violLoss)})</strong></div>
            <div class="flex-between"><span class="text-muted">Сессия / Правило:</span><strong>${esc(state.profile.mainSession)} • ${esc(state.profile.mainRule)}</strong></div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btnDashOpenBalance')?.addEventListener('click', openSupportModal);
    document.getElementById('btnDashOpenSupport')?.addEventListener('click', openSupportModal);
    container.querySelectorAll('.dash-check').forEach(chk => {
      chk.addEventListener('change', (e) => { state.profile.checklist[Number(e.target.dataset.idx)] = e.target.checked; saveState(); renderDashboard(computeModel()); });
    });

    const doQuickTrade = (res) => {
      const date = document.getElementById('qeDate').value || new Date().toISOString().slice(0, 10);
      const stake = Number(document.getElementById('qeStake').value) || m.nextRecommendedStake;
      const asset = document.getElementById('qeAsset').value;
      const direction = document.getElementById('qeDir').value;
      const payout = Number(document.getElementById('qePayout').value);
      addEntryToDay(date, {
        id: 'e_' + Date.now() + '_' + Math.random().toString(36).slice(2,6),
        result: res, stake, cashAmount: 0, payoutOverride: payout !== Math.round(m.payoutPct*100) ? payout : '',
        entryTime: new Date().toTimeString().slice(0,5),
        durationLabel: state.lists.durations[3]?.label || '1 мин',
        durationSec: state.lists.durations[3]?.sec || 60,
        direction, asset,
        reason: state.lists.reasons[0] || 'Отскок от уровня',
        emotion: state.lists.emotions[0] || 'Спокойствие',
        violatedRule: 0, rating: 5, note: ''
      });
      showToast(res === '+' ? `WIN (+${fmtMoney(round2(stake*(payout/100)))})` : `LOSS (-${fmtMoney(stake)})`, res === '+' ? 'green' : 'red');
      renderAll();
    };

    document.getElementById('qeBtnPlus')?.addEventListener('click', () => doQuickTrade('+'));
    document.getElementById('qeBtnMinus')?.addEventListener('click', () => doQuickTrade('-'));
    document.getElementById('qeOpenChartBtn')?.addEventListener('click', () => {
      state.ui.analysisAsset = document.getElementById('qeAsset')?.value || 'BTC/USDT';
      state.activeTab = 'analysis';
      saveState(); renderAll();
    });
    const updateQePlus = () => {
      const mk = document.getElementById('qePlusMarket')?.value;
      if (!mk) return;
      document.getElementById('qePlusLbl1').textContent = mk === 'crypto' ? 'Маржа ($)' : mk === 'forex' ? 'Объём (лоты)' : 'Контракты';
      document.getElementById('qePlusLbl2').textContent = mk === 'crypto' ? 'Плечо (×)' : 'Цена п. / тика ($)';
      const r = calcMarketPnl({
        market: mk,
        dir: document.getElementById('qeDir').value,
        margin: document.getElementById('qePlusMargin').value,
        leverage: document.getElementById('qePlusLev').value,
        lots: document.getElementById('qePlusMargin').value,
        pipVal: document.getElementById('qePlusLev').value,
        entryPrice: document.getElementById('qePlusEntry').value,
        exitPrice: document.getElementById('qePlusExit').value,
        comm: document.getElementById('qePlusComm').value
      });
      const prevEl = document.getElementById('qePlusPreview');
      if (prevEl) {
        prevEl.className = r.pnl >= 0 ? 'text-green' : 'text-red';
        prevEl.textContent = (r.pnl >= 0 ? '+' : '') + fmtMoney(r.pnl) + (mk === 'crypto' ? ` (${r.roiPct >= 0 ? '+' : ''}${r.roiPct}% ROI • Поз: ${fmtMoney(r.posSize)})` : '');
      }
      return r;
    };
    if (document.getElementById('qePlusMarket')) {
      updateQePlus();
      ['qePlusMarket','qeDir','qePlusMargin','qePlusLev','qePlusEntry','qePlusExit','qePlusComm'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', updateQePlus);
        document.getElementById(id)?.addEventListener('change', updateQePlus);
      });
      document.getElementById('qePlusSaveBtn')?.addEventListener('click', () => {
        const r = updateQePlus();
        const mk = document.getElementById('qePlusMarket').value;
        const date = document.getElementById('qeDate').value || m.nextDate;
        const mrg = Number(document.getElementById('qePlusMargin').value) || 0;
        addEntryToDay(date, {
          id: 'e_' + Date.now() + '_' + Math.random().toString(36).slice(2,6),
          result: r.pnl >= 0 ? '+' : '-',
          stake: mk === 'crypto' ? mrg : Math.abs(r.pnl),
          cashAmount: 0,
          pnlOverride: r.pnl,
          market: mk,
          entryTime: new Date().toTimeString().slice(0,5),
          durationLabel: state.lists.durations[3]?.label || '15 мин',
          durationSec: 900,
          direction: document.getElementById('qeDir').value,
          asset: document.getElementById('qeAsset').value || 'BTC/USDT',
          reason: state.lists.reasons[0] || 'По плану',
          emotion: state.lists.emotions[0] || 'Спокойствие',
          violatedRule: 0, rating: 5,
          note: `${mk.toUpperCase()} | Вход: ${document.getElementById('qePlusEntry').value} → Выход: ${document.getElementById('qePlusExit').value}`
        });
        saveState();
        showToast(`Сделка TJ+ сохранена (${r.pnl >= 0 ? '+' : ''}${fmtMoney(r.pnl)})`, r.pnl >= 0 ? 'green' : 'red');
        renderAll();
      });
    }
    document.getElementById('qeBtnDetail')?.addEventListener('click', () => {
      const date = document.getElementById('qeDate')?.value || new Date().toISOString().slice(0, 10);
      const stakeEl = document.getElementById('qeStake') || document.getElementById('qePlusMargin');
      const payoutEl = document.getElementById('qePayout');
      openDealModal(date, null, {
        stake: Number(stakeEl?.value) || m.nextRecommendedStake,
        asset: document.getElementById('qeAsset')?.value || state.lists.assets[0],
        direction: document.getElementById('qeDir')?.value || 'Вверх',
        payoutOverride: payoutEl ? Number(payoutEl.value) : ''
      });
    });

    document.getElementById('btnTimerToggle')?.addEventListener('click', () => {
      if (timerRunning) { clearInterval(timerInterval); timerRunning = false; }
      else {
        if (timerRemaining <= 0) timerRemaining = timerTotal;
        timerRunning = true;
        timerInterval = setInterval(() => {
          timerRemaining--;
          const disp = document.getElementById('timerDisplay');
          if (disp) disp.textContent = formatTimer(Math.max(0, timerRemaining));
          if (timerRemaining <= 0) {
            clearInterval(timerInterval); timerRunning = false; playBeep();
            showToast('Время сделки вышло!', 'amber');
            sendWinNotify('TRADIX — Таймер', 'Время сделки вышло!');
            if (state.activeTab === 'dashboard') renderDashboard(computeModel());
          }
        }, 1000);
      }
      renderDashboard(computeModel());
    });
    document.getElementById('btnTimerReset')?.addEventListener('click', () => {
      clearInterval(timerInterval); timerRunning = false; timerRemaining = timerTotal; renderDashboard(computeModel());
    });
    container.querySelectorAll('.timer-preset').forEach(b => {
      b.addEventListener('click', () => { clearInterval(timerInterval); timerRunning = false; timerTotal = Number(b.dataset.sec); timerRemaining = timerTotal; renderDashboard(computeModel()); });
    });
    document.getElementById('btnDashAiDay')?.addEventListener('click', () => {
      state.activeTab = 'ai';
      state.ui.pendingAiPrompt = 'Сделай подробный AI-разбор сегодняшнего торгового дня, укажи сильные стороны, ошибки и план на следующую сессию.';
      saveState(); renderAll();
    });
    document.getElementById('tdDashboardPanel').onclick=()=>{state.activeTab='terminal';saveState();renderAll()};
    document.getElementById('btnRefreshDashMarket')?.addEventListener('click', loadDashMarketStrip);
    loadDashMarketStrip();
  }

  async function loadDashMarketStrip() {
    const el = document.getElementById('dashMarketStrip');
    if (!el) return;
    const chips = [];
    try {
      const syms = encodeURIComponent(JSON.stringify(['BTCUSDT','ETHUSDT','SOLUSDT','BNBUSDT']));
      const r = await fetch('https://api.binance.com/api/v3/ticker/24hr?symbols=' + syms);
      if (r.ok) {
        const arr = await r.json();
        arr.forEach(x => {
          const sym = x.symbol.replace('USDT', '/USDT');
          const p = Number(x.lastPrice);
          const chg = Number(x.priceChangePercent);
          chips.push(`<span class="ticker-chip" data-open-sym="${esc(sym)}"><span>${esc(sym)}</span><strong>$${p.toLocaleString('en-US',{maximumFractionDigits:2})}</strong><span class="${chg>=0?'text-green':'text-red'}">${chg>=0?'+':''}${chg.toFixed(2)}%</span></span>`);
        });
      }
    } catch (e) {}
    try {
      const fx = await fetch('https://open.er-api.com/v6/latest/USD');
      if (fx.ok) {
        const d = await fx.json();
        if (d && d.rates) {
          if (d.rates.EUR) chips.push(`<span class="ticker-chip" data-open-sym="EUR/USD"><span>EUR/USD</span><strong>${(1/d.rates.EUR).toFixed(4)}</strong></span>`);
          if (d.rates.GBP) chips.push(`<span class="ticker-chip" data-open-sym="GBP/USD"><span>GBP/USD</span><strong>${(1/d.rates.GBP).toFixed(4)}</strong></span>`);
          if (d.rates.JPY) chips.push(`<span class="ticker-chip" data-open-sym="USD/JPY"><span>USD/JPY</span><strong>${Number(d.rates.JPY).toFixed(2)}</strong></span>`);
        }
      }
    } catch (e) {}
    if (!chips.length) {
      el.innerHTML = '<span class="text-red" style="font-size:12px;">Нет подключения к интернету для загрузки живых котировок</span>';
      return;
    }
    el.innerHTML = chips.join('');
    el.querySelectorAll('.ticker-chip').forEach(ch => {
      ch.addEventListener('click', () => {
        const sym = ch.dataset.openSym;
        if (state.ui.journalMode === 'tjplus') {
          state.ui.analysisSite = 'tv';
          state.ui.analysisUrl = 'https://www.tradingview.com/chart/?symbol=' + encodeURIComponent(toTvSymbol(sym));
          state.activeTab = 'analysis';
          saveState(); renderAll();
        }
      });
    });
  }

  function formatTimer(sec) {
    return `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;
  }

  // ==================== TAB 2: ЖУРНАЛ (v7 Color-Coded Accordion) ====================
  function renderJournal(m) {
    const container = document.getElementById('tab-journal');
    const sortedDays = [...state.days].sort((a, b) => (a.date || '').localeCompare(b.date || ''));

    container.innerHTML = `
      <div class="module-grid mb-3">
        <div class="card ${modCls('mod_jrn_stats')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Статистика журнала</div><span class="badge badge-purple">${m.totalDealsWithResult} сд.</span></div>
          <div class="kpi-row">
            <div class="kpi-box"><div class="kpi-label">Текущий баланс</div><div class="kpi-val text-purple">${fmtMoney(m.runningBal)}</div></div>
            <div class="kpi-box"><div class="kpi-label">Прибыль всего</div><div class="kpi-val ${m.cumProfit >= 0 ? 'text-green' : 'text-red'}">${fmtMoney(m.cumProfit)}</div></div>
            <div class="kpi-box"><div class="kpi-label">Винрейт</div><div class="kpi-val">${fmtPct(m.winrate)}</div></div>
            <div class="kpi-box"><div class="kpi-label">Поддержка / Ввод</div><div class="kpi-val text-cyan">${fmtMoney(m.supportTaken)} / ${fmtMoney(m.cashNet)}</div></div>
          </div>
        </div>

        <div class="card ${modCls('mod_jrn_stoploss')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Стоп-лосс дня</div><span class="badge badge-${m.stopStatusType}">${m.stopStatus}</span></div>
          <div class="grid-3">
            <div><label class="field-label">Минусов подряд</label><input type="number" id="jrnSlStreak" class="input input-cyan" value="${state.params.stopLossStreak}" min="1"></div>
            <div><label class="field-label">Лимит потерь, %</label><input type="number" id="jrnSlPct" class="input input-cyan" value="${Math.round(state.params.stopLossDailyPct*100)}" min="1" max="100"></div>
            <div><label class="field-label">Цель сделок/день</label><input type="number" id="jrnTargetDeals" class="input input-cyan" value="${state.params.targetDealsPerDay}" min="1"></div>
          </div>
          <div class="flex-between mt-3">
            <span class="text-muted" style="font-size:12px;">Блокировать быстрый ввод при стопе</span>
            <label class="switch"><input type="checkbox" id="jrnLockStop" ${state.params.lockOnStopLoss ? 'checked' : ''}><span class="slider"></span></label>
          </div>
        </div>

        <div class="card ${modCls('mod_jrn_search')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Управление днями</div></div>
          <div class="flex-row">
            <input type="date" id="jrnSearchDate" class="input" style="flex:1;" value="${esc(searchHighlightDate || '')}">
            <button class="btn btn-sm" id="btnJrnFind">Найти</button>
            <button class="btn btn-primary btn-sm" id="btnJrnAddDay">+ Новый день</button>
          </div>
          <div class="flex-row mt-3" style="flex-wrap:wrap;gap:6px;">
            <button class="btn btn-xs" id="btnExpandAll">▾ Раскрыть все</button>
            <button class="btn btn-xs" id="btnCollapseAll">▸ Свернуть все</button>
            <button class="btn btn-xs btn-cyan" id="btnJrnSupportModal">Поддержка (П/В) и Баланс</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title"><span class="card-title-dot"></span>Дни торговли (стрелка раскрывает сделки дня)</div>
          <span class="text-muted" style="font-size:12px;">Всего дней: ${sortedDays.length}</span>
        </div>

        <div id="daysAccordion">
          ${sortedDays.map((day, idx) => {
            const ds = m.dayStatsMap[day.date] || { pnl: 0, dealsCount: 0, entries: [], dayStartBal: m.runningBal };
            const slotsCount = Math.max(day.targetSlots || 3, ds.entries.length);
            const isHighlighted = searchHighlightDate && day.date === searchHighlightDate;
            const dayPct = ds.dayStartBal > 0 ? ds.pnl / ds.dayStartBal : 0;

            return `
              <div class="day-card ${day.expanded ? 'expanded' : ''} ${isHighlighted ? 'highlighted' : ''}" data-day-id="${esc(day.id)}">
                <div class="day-header" data-toggle-day="${esc(day.id)}">
                  <div class="flex-row">
                    <span class="day-chevron">▸</span>
                    <strong style="font-size:14px;">День ${idx + 1}</strong>
                    <span class="badge badge-purple">${fmtDateRu(day.date)}</span>
                    <span class="text-muted" style="font-size:12px;">${getWeekdayRu(day.date)}</span>
                  </div>
                  <div class="flex-row">
                    <span class="badge badge-muted">Сделок: ${ds.dealsCount} / ${slotsCount}</span>
                    <span class="badge ${ds.pnl > 0 ? 'badge-green' : ds.pnl < 0 ? 'badge-red' : 'badge-muted'}">
                      ${ds.pnl > 0 ? '+' : ''}${fmtMoney(ds.pnl)} (${fmtPct(dayPct)})
                    </span>
                    <button class="btn btn-xs btn-del-day" data-del-day="${esc(day.id)}" title="Удалить день">${ICO.trash}</button>
                  </div>
                </div>

                <div class="day-body">
                  <div class="flex-between mt-2 mb-2">
                    <span class="text-muted" style="font-size:12px;">Баланс на начало: <strong class="text-primary">${fmtMoney(ds.dayStartBal)}</strong></span>
                    <div class="flex-row">
                      <button class="btn btn-xs btn-primary" data-add-slot="${esc(day.id)}">+ Добавить слот</button>
                      <button class="btn btn-xs btn-cyan" data-add-cash="${esc(day.date)}">+ П / В / Ввод / Вывод</button>
                    </div>
                  </div>

                  ${Array.from({ length: slotsCount }).map((_, sIdx) => {
                    const entry = ds.entries[sIdx];
                    if (!entry) {
                      return `
                        <div class="deal-slot empty-slot">
                          <span class="badge badge-muted">Слот ${sIdx + 1}</span>
                          <span class="text-muted" style="font-size:12.5px;">Свободный слот • Рек. ставка: ${fmtMoney(m.nextRecommendedStake)}</span>
                          <div class="flex-row">
                            <button class="btn btn-xs btn-green" data-quick-slot="${esc(day.date)}" data-res="+">+</button>
                            <button class="btn btn-xs btn-red" data-quick-slot="${esc(day.date)}" data-res="-">-</button>
                            <button class="btn btn-xs" data-open-modal="${esc(day.date)}">Заполнить</button>
                          </div>
                        </div>
                      `;
                    }
                    const badgeCls = entry.result === '+' ? 'badge-green' : entry.result === '-' ? 'badge-red' : entry.result === 'П' || entry.result === 'В' ? 'badge-amber' : 'badge-cyan';
                    const resText = entry.result === '+' ? 'WIN (+)' : entry.result === '-' ? 'LOSS (-)' : entry.result;
                    const isCash = ['П', 'В', 'Ввод', 'Вывод'].includes(entry.result);
                    return `
                      <div class="deal-slot">
                        <div>
                          <span class="badge ${badgeCls}" style="font-size:11px;">${esc(resText)}</span>
                          <div class="text-muted" style="font-size:10.5px;margin-top:3px;">${entry.entryTime || ''} • ${entry.sessionName || ''}</div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:4px;">
                          <div class="flex-row">
                            <strong>${isCash ? fmtMoney(entry.cashAmount) : 'Ставка: ' + fmtMoney(entry.stake)}</strong>
                            <span class="${entry.pnl > 0 ? 'text-green' : entry.pnl < 0 ? 'text-red' : 'text-cyan'}" style="font-weight:800;">
                              ${entry.pnl !== 0 ? (entry.pnl > 0 ? '+' : '') + fmtMoney(entry.pnl) : ''}
                            </span>
                            <span class="text-muted" style="font-size:12px;">→ ${fmtMoney(entry.balAfter)}</span>
                            ${entry.direction && !isCash ? `<span class="badge ${entry.direction==='Вверх'?'badge-green':'badge-red'}" style="font-size:10px;padding:1px 6px;">${entry.direction==='Вверх'?'LONG ':'SHORT '}</span>` : ''}
                          </div>
                          <div class="flex-row text-muted" style="font-size:11.5px;">
                            ${entry.asset ? `<span class="text-primary">${esc(entry.asset)}</span>` : ''}
                            ${entry.durationLabel ? `<span>• ${esc(entry.durationLabel)}</span>` : ''}
                            ${entry.reason ? `<span>• ${esc(entry.reason)}</span>` : ''}
                            ${entry.emotion ? `<span>• ${esc(entry.emotion)}</span>` : ''}
                            ${Number(entry.violatedRule) > 0 ? `<span class="badge badge-red">Нарушено №${entry.violatedRule}</span>` : ''}
                            ${entry.note ? `<span>• «${esc(entry.note)}»</span>` : ''}
                          </div>
                        </div>
                        <div class="flex-row">
                          <button class="btn btn-xs" data-edit-entry="${esc(entry.id)}" data-day-date="${esc(day.date)}">Изм.</button>
                          <button class="btn btn-xs btn-red" data-del-entry="${esc(entry.id)}" data-day-id="${esc(day.id)}">${ICO.x}</button>
                        </div>
                      </div>
                    `;
                  }).join('')}

                  <div class="mt-3 flex-row" style="padding-top:10px;border-top:1px solid rgba(167,139,250,0.08);">
                    <input type="text" class="input day-summary-inp" data-day-id="${esc(day.id)}" value="${esc(day.sessionSummary || '')}" placeholder="Вывод сессии за день..." style="flex:1;font-size:12px;">
                    <select class="select day-rating-sel" data-day-id="${esc(day.id)}" style="width:90px;font-size:12px;">
                      ${[5,4,3,2,1].map(r => `<option value="${r}" ${(day.dayRating||5)===r?'selected':''}>* ${r}</option>`).join('')}
                    </select>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    document.getElementById('jrnSlStreak')?.addEventListener('change', e => { state.params.stopLossStreak = Math.max(1, Number(e.target.value)); saveState(); renderJournal(computeModel()); });
    document.getElementById('jrnSlPct')?.addEventListener('change', e => { state.params.stopLossDailyPct = Math.max(0.01, Number(e.target.value)/100); saveState(); renderJournal(computeModel()); });
    document.getElementById('jrnTargetDeals')?.addEventListener('change', e => { state.params.targetDealsPerDay = Math.max(1, Number(e.target.value)); saveState(); renderJournal(computeModel()); });
    document.getElementById('jrnLockStop')?.addEventListener('change', e => { state.params.lockOnStopLoss = e.target.checked; saveState(); });

    document.getElementById('btnJrnFind')?.addEventListener('click', () => {
      const d = document.getElementById('jrnSearchDate').value;
      if (!d) return;
      searchHighlightDate = d;
      const found = state.days.find(x => x.date === d);
      if (found) { found.expanded = true; saveState(); showToast('День найден: ' + fmtDateRu(d), 'amber'); }
      else showToast('День не найден', 'red');
      renderJournal(computeModel());
    });

    document.getElementById('btnJrnAddDay')?.addEventListener('click', () => {
      const sorted = [...state.days].sort((a,b) => a.date.localeCompare(b.date));
      const nextD = sorted.length ? addDays(sorted[sorted.length - 1].date, 1) : new Date().toISOString().slice(0,10);
      state.days.push({ id: 'day_' + Date.now(), date: nextD, targetSlots: 3, expanded: true, sessionSummary: '', dayRating: 5, entries: [] });
      saveState(); renderJournal(computeModel());
    });

    document.getElementById('btnJrnSupportModal')?.addEventListener('click', openSupportModal);
    document.getElementById('btnExpandAll')?.addEventListener('click', () => { state.days.forEach(d => d.expanded = true); saveState(); renderJournal(computeModel()); });
    document.getElementById('btnCollapseAll')?.addEventListener('click', () => { state.days.forEach(d => d.expanded = false); saveState(); renderJournal(computeModel()); });

    container.querySelectorAll('[data-toggle-day]').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.btn-del-day')) return;
        const d = state.days.find(x => x.id === el.dataset.toggleDay);
        if (d) { d.expanded = !d.expanded; saveState(); renderJournal(computeModel()); }
      });
    });

    container.querySelectorAll('[data-del-day]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.days.length <= 1) { showToast('Должен остаться хотя бы 1 день', 'amber'); return; }
        state.days = state.days.filter(x => x.id !== el.dataset.delDay);
        saveState(); renderAll();
      });
    });

    container.querySelectorAll('.day-summary-inp').forEach(el => {
      el.addEventListener('change', e => { const d = state.days.find(x => x.id === el.dataset.dayId); if (d) { d.sessionSummary = e.target.value; saveState(); } });
    });
    container.querySelectorAll('.day-rating-sel').forEach(el => {
      el.addEventListener('change', e => { const d = state.days.find(x => x.id === el.dataset.dayId); if (d) { d.dayRating = Number(e.target.value); saveState(); } });
    });

    container.querySelectorAll('[data-add-slot]').forEach(el => {
      el.addEventListener('click', () => { const d = state.days.find(x => x.id === el.dataset.addSlot); if (d) { d.targetSlots = (d.targetSlots || 3) + 1; saveState(); renderJournal(computeModel()); } });
    });

    container.querySelectorAll('[data-quick-slot]').forEach(el => {
      el.addEventListener('click', () => {
        addEntryToDay(el.dataset.quickSlot, {
          id: 'e_' + Date.now() + '_' + Math.random().toString(36).slice(2,6),
          result: el.dataset.res, stake: m.nextRecommendedStake, cashAmount: 0, payoutOverride: '',
          entryTime: new Date().toTimeString().slice(0,5),
          durationLabel: state.lists.durations[3]?.label || '1 мин',
          durationSec: state.lists.durations[3]?.sec || 60,
          direction: 'Вверх', asset: state.lists.assets[0] || 'EUR/USD',
          reason: state.lists.reasons[0] || 'Отскок от уровня',
          emotion: state.lists.emotions[0] || 'Спокойствие',
          violatedRule: 0, rating: 5, note: ''
        });
        renderAll();
      });
    });

    container.querySelectorAll('[data-open-modal]').forEach(el => el.addEventListener('click', () => openDealModal(el.dataset.openModal, null)));
    container.querySelectorAll('[data-add-cash]').forEach(el => el.addEventListener('click', () => openDealModal(el.dataset.addCash, null, { result: 'П' })));
    container.querySelectorAll('[data-edit-entry]').forEach(el => el.addEventListener('click', () => openDealModal(el.dataset.dayDate, el.dataset.editEntry)));
    container.querySelectorAll('[data-del-entry]').forEach(el => el.addEventListener('click', () => {
      const d = state.days.find(x => x.id === el.dataset.dayId);
      if (d) { d.entries = d.entries.filter(en => en.id !== el.dataset.delEntry); saveState(); renderAll(); }
    }));
  }

  function addEntryToDay(dateStr, entry) {
    let day = state.days.find(d => d.date === dateStr);
    if (!day) {
      day = { id: 'day_' + Date.now(), date: dateStr, targetSlots: 3, expanded: true, sessionSummary: '', dayRating: 5, entries: [] };
      state.days.push(day);
    }
    day.entries.push(entry);
    saveState();
  }

  function openDealModal(dateStr, entryId = null, prefill = {}) {
    const m = computeModel();
    let existing = null;
    if (entryId) {
      for (const d of state.days) {
        const found = (d.entries || []).find(e => e.id === entryId);
        if (found) { existing = found; break; }
      }
    }
    const v = existing || {
      result: prefill.result || '+', stake: prefill.stake ?? m.nextRecommendedStake, cashAmount: prefill.cashAmount ?? 0,
      payoutOverride: prefill.payoutOverride ?? '', entryTime: new Date().toTimeString().slice(0,5),
      durationLabel: state.lists.durations[3]?.label || '1 мин', direction: prefill.direction || 'Вверх',
      asset: prefill.asset || state.lists.assets[0] || 'EUR/USD',
      reason: state.lists.reasons[0] || 'Отскок от уровня',
      emotion: state.lists.emotions[0] || 'Спокойствие',
      violatedRule: 0, rating: 5, note: ''
    };

    document.getElementById('modalTitle').textContent = existing ? 'Редактировать запись' : 'Новая запись в журнал';
    document.getElementById('modalBody').innerHTML = `
      <div class="grid-2">
        <div><label class="field-label">Дата</label><input type="date" id="mdDate" class="input" value="${esc(dateStr)}"></div>
        <div>
          <label class="field-label">Итог / Операция</label>
          <select id="mdResult" class="select">
            <option value="+" ${v.result==='+'?'selected':''}>+ Выигрыш (WIN)</option>
            <option value="-" ${v.result==='-'?'selected':''}>- Проигрыш (LOSS)</option>
            <option value="0" ${v.result==='0'?'selected':''}>0 Возврат</option>
            <option value="П" ${v.result==='П'?'selected':''}>П (Поддержка +)</option>
            <option value="В" ${v.result==='В'?'selected':''}>В (Возврат поддержки -)</option>
            <option value="Ввод" ${v.result==='Ввод'?'selected':''}>Ввод (Пополнение)</option>
            <option value="Вывод" ${v.result==='Вывод'?'selected':''}>Вывод (Снятие)</option>
          </select>
        </div>
        <div><label class="field-label">Ставка ($)</label><input type="number" step="0.01" id="mdStake" class="input input-cyan" value="${v.stake || 0}"></div>
        <div><label class="field-label">Движение средств (П/В/Ввод/Вывод)</label><input type="number" step="0.01" id="mdCash" class="input input-cyan" value="${v.cashAmount || 0}"></div>
        <div><label class="field-label">Время входа</label><input type="time" id="mdTime" class="input" value="${esc(v.entryTime || '')}"></div>
        <div><label class="field-label">Длительность</label><select id="mdDuration" class="select">${state.lists.durations.map(d => `<option value="${esc(d.label)}" data-sec="${d.sec}" ${v.durationLabel===d.label?'selected':''}>${esc(d.label)}</option>`).join('')}</select></div>
        <div><label class="field-label">Направление</label><select id="mdDir" class="select"><option value="Вверх" ${v.direction==='Вверх'?'selected':''}>Вверх (LONG)</option><option value="Вниз" ${v.direction==='Вниз'?'selected':''}>Вниз (SHORT)</option></select></div>
        <div><label class="field-label">Актив / Тикер</label><input type="text" id="mdAsset" list="mdAssetList" class="input" value="${esc(v.asset || 'EUR/USD')}"><datalist id="mdAssetList">${state.lists.assets.map(a => `<option value="${esc(a)}">`).join('')}</datalist></div>
        <div><label class="field-label">Причина входа</label><select id="mdReason" class="select">${state.lists.reasons.map(r => `<option value="${esc(r)}" ${v.reason===r?'selected':''}>${esc(r)}</option>`).join('')}</select></div>
        <div><label class="field-label">Эмоция</label><select id="mdEmotion" class="select">${state.lists.emotions.map(em => `<option value="${esc(em)}" ${v.emotion===em?'selected':''}>${esc(em)}</option>`).join('')}</select></div>
        <div><label class="field-label">Нарушено правило №</label><select id="mdRule" class="select"><option value="0" ${Number(v.violatedRule)===0?'selected':''}>0 — Без нарушений</option>${state.rules.map((r, i) => `<option value="${i+1}" ${Number(v.violatedRule)===(i+1)?'selected':''}>№${i+1}: ${esc(r.slice(0,38))}</option>`).join('')}</select></div>
        <div><label class="field-label">Выплата % / Оценка</label><div class="flex-row"><input type="number" id="mdPayout" class="input" placeholder="92" value="${v.payoutOverride ?? ''}" style="flex:1;"><select id="mdRating" class="select" style="width:82px;">${[5,4,3,2,1].map(rt => `<option value="${rt}" ${Number(v.rating)===rt?'selected':''}>* ${rt}</option>`).join('')}</select></div></div>
      </div>
      <div class="mt-3" style="padding:10px;border-radius:12px;background:var(--surface-input);border:1px solid var(--border-subtle);">
        <div class="flex-between mb-2">
          <label class="field-label" style="margin:0;">Биржа / Расчёт PnL (TJ+)</label>
          <span class="badge badge-amber" id="mdMarketCalcPreview">${v.pnlOverride ? 'PnL: ' + fmtMoney(Number(v.pnlOverride)) : 'Авто по ставке'}</span>
        </div>
        <div class="grid-2">
          <div>
            <label class="field-label">Рынок</label>
            <select id="mdMarket" class="select">
              <option value="binary" ${(v.market||'binary')==='binary'?'selected':''}>Бинарные опционы (%)</option>
              <option value="forex" ${v.market==='forex'?'selected':''}>Форекс (лоты × пипсы)</option>
              <option value="futures" ${v.market==='futures'?'selected':''}>Фьючерсы (контракты × тики)</option>
              <option value="crypto" ${v.market==='crypto'?'selected':''}>Крипто (маржа × плечо × %)</option>
            </select>
          </div>
          <div>
            <label class="field-label">Итог PnL вручную ($)</label>
            <input type="number" step="0.01" id="mdPnlOverride" class="input input-cyan" placeholder="Авто" value="${v.pnlOverride ?? ''}">
          </div>
        </div>
        <div id="mdMarketFields" class="grid-3 mt-2 ${(v.market||'binary')==='binary'?'hidden':''}">
          <div><label class="field-label" id="mdMkLbl1">Маржа ($) / Лоты</label><input type="number" step="any" id="mdMkV1" class="input" value="${v.mkV1 ?? 100}"></div>
          <div><label class="field-label" id="mdMkLbl2">Плечо (×) / Цена п.</label><input type="number" step="any" id="mdMkV2" class="input" value="${v.mkV2 ?? 10}"></div>
          <div><label class="field-label">Комиссия ($)</label><input type="number" step="0.01" id="mdMkComm" class="input" value="${v.mkComm ?? 0}"></div>
          <div><label class="field-label">Цена входа</label><input type="number" step="any" id="mdMkEntry" class="input" value="${v.mkEntry ?? ''}"></div>
          <div><label class="field-label">Цена выхода</label><input type="number" step="any" id="mdMkExit" class="input" value="${v.mkExit ?? ''}"></div>
        </div>
      </div>
      <div class="mt-3"><label class="field-label">Заметка</label><input type="text" id="mdNote" class="input" value="${esc(v.note || '')}" placeholder="Комментарий к сделке..."></div>
      <div class="flex-between mt-4"><button class="btn" id="mdCancel">Отмена</button><button class="btn btn-primary" id="mdSave"> Сохранить</button></div>
    `;

    const mkSel = document.getElementById('mdMarket');
    const mkFields = document.getElementById('mdMarketFields');
    const updateMkLabels = () => {
      const mk = mkSel.value;
      mkFields.classList.toggle('hidden', mk === 'binary');
      if (mk === 'forex') {
        document.getElementById('mdMkLbl1').textContent = 'Объём (лоты)';
        document.getElementById('mdMkLbl2').textContent = 'Цена пипса ($)';
      } else if (mk === 'futures') {
        document.getElementById('mdMkLbl1').textContent = 'Контракты';
        document.getElementById('mdMkLbl2').textContent = 'Цена пункта ($)';
      } else if (mk === 'crypto') {
        document.getElementById('mdMkLbl1').textContent = 'Маржа ($)';
        document.getElementById('mdMkLbl2').textContent = 'Плечо (×)';
      }
      if (mk !== 'binary') {
        const res = calcMarketPnl({
          market: mk,
          dir: document.getElementById('mdDir').value,
          margin: document.getElementById('mdMkV1').value,
          leverage: document.getElementById('mdMkV2').value,
          lots: document.getElementById('mdMkV1').value,
          pipVal: document.getElementById('mdMkV2').value,
          entryPrice: document.getElementById('mdMkEntry').value,
          exitPrice: document.getElementById('mdMkExit').value,
          comm: document.getElementById('mdMkComm').value
        });
        document.getElementById('mdPnlOverride').value = res.pnl;
        document.getElementById('mdResult').value = res.pnl >= 0 ? '+' : '-';
        document.getElementById('mdMarketCalcPreview').textContent = 'Расчёт: ' + fmtMoney(res.pnl);
      } else {
        document.getElementById('mdMarketCalcPreview').textContent = 'Авто по ставке';
      }
    };
    mkSel.addEventListener('change', updateMkLabels);
    ['mdMkV1', 'mdMkV2', 'mdMkEntry', 'mdMkExit', 'mdMkComm', 'mdDir'].forEach(id => document.getElementById(id)?.addEventListener('input', updateMkLabels));
    document.getElementById('dealModal').classList.add('open');
    document.getElementById('mdCancel').addEventListener('click', () => document.getElementById('dealModal').classList.remove('open'));
    document.getElementById('mdSave').addEventListener('click', () => {
      const targetDate = document.getElementById('mdDate').value || dateStr;
      const durSel = document.getElementById('mdDuration');
      const durSec = Number(durSel.options[durSel.selectedIndex]?.dataset.sec || 60);
      const newObj = {
        id: existing ? existing.id : ('e_' + Date.now() + '_' + Math.random().toString(36).slice(2,6)),
        result: document.getElementById('mdResult').value,
        stake: Number(document.getElementById('mdStake').value) || 0,
        cashAmount: Number(document.getElementById('mdCash').value) || 0,
        payoutOverride: document.getElementById('mdPayout').value,
        entryTime: document.getElementById('mdTime').value,
        durationLabel: durSel.value, durationSec: durSec,
        direction: document.getElementById('mdDir').value, asset: document.getElementById('mdAsset').value,
        reason: document.getElementById('mdReason').value, emotion: document.getElementById('mdEmotion').value,
        violatedRule: Number(document.getElementById('mdRule').value) || 0,
        rating: Number(document.getElementById('mdRating').value) || 5,
        market: document.getElementById('mdMarket').value,
        pnlOverride: document.getElementById('mdPnlOverride').value,
        mkV1: document.getElementById('mdMkV1').value,
        mkV2: document.getElementById('mdMkV2').value,
        mkEntry: document.getElementById('mdMkEntry').value,
        mkExit: document.getElementById('mdMkExit').value,
        mkComm: document.getElementById('mdMkComm').value,
        note: document.getElementById('mdNote').value
      };
      if (existing) state.days.forEach(d => { d.entries = (d.entries || []).filter(e => e.id !== existing.id); });
      addEntryToDay(targetDate, newObj);
      document.getElementById('dealModal').classList.remove('open');
      showToast('Запись сохранена', 'green');
      renderAll();
    });
  }

  // ==================== TAB: ПЛАН (КАЛЬКУЛЯТОР ТАБЛИЦЫ И СРАВНЕНИЕ) ====================
  function renderPlan(m) {
    const container = document.getElementById('tab-plan');
    Object.values(chartInstances).forEach(c => { try { c.destroy(); } catch(e){} });
    chartInstances = {};

    const p = state.params;
    const totalGrowthPct = m.initBal > 0 ? (m.origFinalBal / m.initBal - 1) : 0;
    const liveVsPlanDiff = round2(m.liveFinalBal - m.origFinalBal);
    const factVsCurPlan = m.liveDays.find(d => d.source === 'в процессе') || m.liveDays.filter(d => d.source === 'факт').slice(-1)[0] || m.origDays[0];
    const factDayIdx = factVsCurPlan ? factVsCurPlan.day - 1 : 0;
    const planAtCurDay = m.origDays[factDayIdx] ? m.origDays[factDayIdx].balAfter : m.initBal;
    const factDiff = round2(m.runningBal - planAtCurDay);
    const factDiffPct = planAtCurDay > 0 ? (m.runningBal / planAtCurDay - 1) : 0;

    container.innerHTML = `
      <div class="module-grid cols-2 mb-3">
        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot" style="background:var(--purple);"></span>Конструктор торгового плана</div>
            <span class="badge badge-purple">Синхронизирован со всей моделью</span>
          </div>
          <div class="grid-3 mb-3">
            <div><label class="field-label">Начальная сумма ($)</label><input type="number" step="0.01" id="planInitBal" class="input input-cyan" value="${p.initialBalance}"></div>
            <div><label class="field-label">% прибыли за день</label><input type="number" step="0.01" id="planDailyPct" class="input input-cyan" value="${roundN(p.dailyPct * 100, 3)}"></div>
            <div><label class="field-label">Период (дней)</label><input type="number" id="planDaysInp" class="input input-cyan" value="${p.planDays}" min="1" max="120"></div>
            <div><label class="field-label">Выплата (%)</label><input type="number" step="0.1" id="planPayoutInp" class="input" value="${roundN(p.payoutPct * 100, 1)}"></div>
            <div><label class="field-label">Сделок в день</label><input type="number" id="planDealsInp" class="input" value="${p.targetDealsPerDay}" min="1" max="20"></div>
            <div><label class="field-label">Дата старта</label><input type="date" id="planStartInp" class="input" value="${esc(p.startDate)}"></div>
          </div>
          <div class="flex-between" style="flex-wrap:wrap;gap:8px;">
            <div class="flex-row" style="gap:6px;flex-wrap:wrap;">
              <button class="btn btn-xs plan-preset" data-pct="5">+5%/день</button>
              <button class="btn btn-xs plan-preset" data-pct="10">+10%/день</button>
              <button class="btn btn-xs plan-preset" data-pct="20">+20%/день</button>
              <button class="btn btn-xs plan-preset" data-pct="30.217">+30.22%/день</button>
            </div>
            <button class="btn btn-sm btn-primary" id="btnApplyPlan">Рассчитать и применить</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot" style="background:var(--green);"></span>Сравнение: План vs Живой план vs Факт</div>
            <span class="badge ${factDiff >= 0 ? 'badge-green' : 'badge-red'}">${factDiff >= 0 ? 'Опережение' : 'Отставание'}</span>
          </div>
          <div class="kpi-row">
            <div class="kpi-box">
              <div class="kpi-label">Итоговая цель (План)</div>
              <div class="kpi-val text-purple">${fmtMoney(m.origFinalBal)}</div>
              <div class="kpi-sub">Рост: +${fmtPct(totalGrowthPct, 1)} за ${p.planDays} дн.</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Живой план (актуально)</div>
              <div class="kpi-val text-cyan">${fmtMoney(m.liveFinalBal)}</div>
              <div class="kpi-sub">${liveVsPlanDiff >= 0 ? '+' : ''}${fmtMoney(liveVsPlanDiff)} к исх. плану</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Факт vs План (День ${factDayIdx + 1})</div>
              <div class="kpi-val ${factDiff >= 0 ? 'text-green' : 'text-red'}">${fmtMoney(m.runningBal)}</div>
              <div class="kpi-sub">${factDiff >= 0 ? '+' : ''}${fmtMoney(factDiff)} (${factDiffPct >= 0 ? '+' : ''}${fmtPct(factDiffPct, 1)})</div>
            </div>
            <div class="kpi-box">
              <div class="kpi-label">Ставка по модели</div>
              <div class="kpi-val">${fmtPct(m.stakePct, 2)}</div>
              <div class="kpi-sub">1-я ставка: ${fmtMoney(m.runningBal * m.stakePct)}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card mb-3">
        <div class="flex-between" style="flex-wrap:wrap;gap:10px;">
          <div>
            <div style="font-size:13px;font-weight:700;">Прогресс к цели плана: <span class="text-green">${fmtMoney(m.runningBal)}</span> из ${fmtMoney(m.origFinalBal)}</div>
            <div class="text-muted" style="font-size:11.5px;margin-top:2px;">Запас прочности при ставке ${fmtPct(m.stakePct, 2)}: до ${Math.floor(Math.log(1 / (1 + m.payoutPct)) / Math.log(1 - m.stakePct))} мин. подряд отбиваются 1 сделкой</div>
          </div>
          <span class="badge badge-purple">${m.origFinalBal > m.initBal ? Math.min(100, Math.max(0, round2(((m.runningBal - m.initBal) / (m.origFinalBal - m.initBal)) * 100))).toFixed(1) : '0.0'}% пути</span>
        </div>
        <div class="plan-progress-track"><div class="plan-progress-fill" style="width:${m.origFinalBal > m.initBal ? Math.min(100, Math.max(0, ((m.runningBal - m.initBal) / (m.origFinalBal - m.initBal)) * 100)) : 0}%;"></div></div>
      </div>

      <div class="card mb-3 ${modCls('mod_plan_chart')}">
        <div class="card-header">
          <div class="card-title"><span class="card-title-dot" style="background:var(--cyan);"></span>Кривая роста: Исходный план vs Живой план vs Факт</div>
        </div>
        <div class="chart-box"><canvas id="planCmpChart"></canvas></div>
      </div>

      <div class="card ${modCls('mod_plan_table')}">
        <div class="card-header">
          <div class="card-title"><span class="card-title-dot"></span>Таблица плана по дням (${p.planDays} дн.)</div>
          <div class="flex-row" style="gap:8px;">
            <span class="badge badge-muted">Сделок: ${m.totalPlanDeals}</span>
            <button class="btn btn-xs" id="btnExportPlanCsv">Экспорт CSV</button>
          </div>
        </div>
        <div class="table-wrap" style="max-height:520px;overflow-y:auto;">
          <table>
            <thead>
              <tr>
                <th>День</th>
                <th>Дата</th>
                <th>План: Старт</th>
                <th>План: Цель дня</th>
                <th>План: Финиш</th>
                <th>Живой план: Цель</th>
                <th>Факт: Баланс</th>
                <th>Отклонение</th>
                <th>Статус</th>
              </tr>
            </thead>
            <tbody>
              ${m.origDays.map((od, idx) => {
                const ld = m.liveDays[idx] || {};
                const hasFact = ld.source === 'факт' || ld.source === 'в процессе';
                const factVal = hasFact ? ld.balAfter : null;
                const diff = hasFact ? round2(factVal - od.balAfter) : null;
                const stBadge = ld.source === 'факт'
                  ? (diff >= 0 ? '<span class="badge badge-green">Выполнен</span>' : '<span class="badge badge-amber">Закрыт</span>')
                  : ld.source === 'в процессе'
                    ? '<span class="badge badge-cyan">В процессе</span>'
                    : '<span class="badge badge-muted">Ожидание</span>';
                return `
                  <tr>
                    <td><strong>День ${od.day}</strong></td>
                    <td class="text-muted">${ld.date ? fmtDateRu(ld.date) : '—'}</td>
                    <td class="num">${fmtMoney(od.balBefore)}</td>
                    <td class="num text-green">+${fmtMoney(od.profit)} <span class="text-muted" style="font-size:11px;">(${fmtPct(p.dailyPct, 1)})</span></td>
                    <td class="num"><strong>${fmtMoney(od.balAfter)}</strong></td>
                    <td class="num text-cyan">${ld.balAfter ? fmtMoney(ld.balAfter) : '—'}</td>
                    <td class="num">${factVal !== null ? `<strong>${fmtMoney(factVal)}</strong>` : '<span class="text-muted">—</span>'}</td>
                    <td class="num ${diff === null ? '' : diff >= 0 ? 'text-green' : 'text-red'}">${diff === null ? '—' : (diff >= 0 ? '+' : '') + fmtMoney(diff)}</td>
                    <td>${stBadge}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const applyPlan = () => {
      state.params.initialBalance = Math.max(0, Number(document.getElementById('planInitBal').value) || 0);
      state.params.dailyPct = Math.max(0.001, (Number(document.getElementById('planDailyPct').value) || 30.217) / 100);
      state.params.planDays = Math.min(120, Math.max(1, parseInt(document.getElementById('planDaysInp').value, 10) || 31));
      state.params.payoutPct = Math.min(1, Math.max(0.1, (Number(document.getElementById('planPayoutInp').value) || 92) / 100));
      state.params.targetDealsPerDay = Math.min(20, Math.max(1, parseInt(document.getElementById('planDealsInp').value, 10) || 3));
      state.params.startDate = document.getElementById('planStartInp').value || '';
      saveState();
      renderAll();
      showToast('План пересчитан и синхронизирован!', 'green');
    };

    document.getElementById('btnApplyPlan').addEventListener('click', applyPlan);
    document.getElementById('btnExportPlanCsv')?.addEventListener('click', () => {
      const rows = [['День', 'Дата', 'План старт', 'Цель дня', 'План финиш', 'Живой план', 'Факт']];
      m.origDays.forEach((od, idx) => {
        const ld = m.liveDays[idx] || {};
        const hasF = ld.source === 'факт' || ld.source === 'в процессе';
        rows.push([od.day, ld.date || '', od.balBefore, od.profit, od.balAfter, ld.balAfter || '', hasF ? ld.balAfter : '']);
      });
      const csv = rows.map(r => r.join(';')).join('\n');
      const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = `trading_plan_${p.planDays}d.csv`; a.click();
      URL.revokeObjectURL(url); showToast('Таблица плана экспортирована в CSV', 'green');
    });
    container.querySelectorAll('.plan-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('planDailyPct').value = btn.dataset.pct;
        applyPlan();
      });
    });

    if (typeof Chart !== 'undefined' && document.getElementById('planCmpChart')) {
      const cPl = document.getElementById('planCmpChart');
      const labels = m.origDays.map(d => 'Д' + d.day);
      const origS = m.origDays.map(d => d.balAfter);
      const liveS = m.liveDays.map(d => d.balAfter);
      const factS = m.liveDays.map(d => (d.source === 'факт' || d.source === 'в процессе') ? d.balAfter : null);
      chartInstances.planCmp = new Chart(cPl, {
        type: 'line',
        plugins: [neonGlowPlugin],
        data: {
          labels,
          datasets: [
            { label: 'Исходный план ($)', data: origS, borderColor: '#a78bfa', borderWidth: 2, borderDash: [6, 5], tension: 0.35, pointRadius: 0, pointHoverRadius: 5 },
            { label: 'Живой план ($)', data: liveS, borderColor: '#22d3ee', borderWidth: 2.3, neonColor: 'rgba(34,211,238,0.7)', tension: 0.35, pointRadius: 0, pointHoverRadius: 5 },
            { label: 'Факт ($)', data: factS, borderColor: '#34d399', borderWidth: 2.8, neonColor: 'rgba(52,211,153,0.85)', backgroundColor: makeAreaGrad(cPl, 'rgba(16,185,129,0.28)', 'rgba(16,185,129,0.0)'), fill: true, tension: 0.35, pointRadius: 4, pointHoverRadius: 7, pointBackgroundColor: '#34d399', pointHoverBackgroundColor: '#fff' }
          ]
        },
        options: makeChartOpts({ unit: '$' })
      });
    }
  }

  // ==================== TAB 3: ЖИВОЙ ПЛАН ====================
  function renderLivePlan(m) {
    document.getElementById('tab-liveplan').innerHTML = `
      <div class="card mb-3">
        <div class="flex-between">
          <div><div class="card-title"><span class="card-title-dot"></span>Живой план vs Исходный план</div><div class="card-subtitle mt-2">Мгновенный пересчёт ставок после каждой сделки в журнале.</div></div>
          <div class="flex-row">
            <div class="kpi-box"><div class="kpi-label">Живой итог</div><div style="font-weight:800;font-size:16px;" class="text-purple">${fmtMoney(m.liveFinalBal)}</div></div>
            <div class="kpi-box"><div class="kpi-label">По плану</div><div style="font-weight:800;font-size:16px;">${fmtMoney(m.origFinalBal)}</div></div>
            <div class="kpi-box"><div class="kpi-label">Последствие</div><div style="font-weight:800;font-size:16px;" class="${m.planConsequenceUsd>=0?'text-green':'text-red'}">${fmtMoney(m.planConsequenceUsd)} (${fmtPct(m.planConsequencePct)})</div></div>
          </div>
        </div>
      </div>
      <div class="card"><div class="table-wrap"><table>
        <thead><tr><th>День</th><th>Дата</th><th>Статус</th><th>Сд.</th><th>Баланс до</th><th>Ставка 1</th><th>Ставка 2</th><th>Ставка 3</th><th>Баланс после</th><th>Прибыль</th><th>План (как был)</th><th>Последствие</th></tr></thead>
        <tbody>${m.liveDays.map(r => {
          const stBadge = r.source === 'факт' ? 'badge-green' : r.source === 'в процессе' ? 'badge-cyan' : r.source === 'пропуск' ? 'badge-amber' : 'badge-muted';
          return `<tr><td><strong>${r.day}</strong></td><td>${fmtDateRu(r.date)}</td><td><span class="badge ${stBadge}">${r.source}</span></td><td>${r.dealsCount}</td><td>${fmtMoney(r.balBefore)}</td><td>${r.s1?fmtMoney(r.s1):'—'}</td><td>${r.s2?fmtMoney(r.s2):'—'}</td><td>${r.s3?fmtMoney(r.s3):'—'}</td><td><strong>${fmtMoney(r.balAfter)}</strong></td><td class="${r.profit>=0?'text-green':'text-red'}">${fmtMoney(r.profit)}</td><td class="text-muted">${fmtMoney(r.origBalAfter)}</td><td class="${r.consequenceUsd>=0?'text-green':'text-red'}">${fmtMoney(r.consequenceUsd)}</td></tr>`;
        }).join('')}</tbody>
      </table></div></div>
    `;
  }

  // ==================== TAB 4: ТРЕКЕР ====================
  function renderTracker(m) {
    const pctDeals = Math.min(1, m.totalWins / Math.max(1, m.totalPlanDeals));
    const devClamped = Math.max(-0.2, Math.min(0.2, m.devPct));
    const barHalfWidth = (Math.abs(devClamped) / 0.2) * 50;
    document.getElementById('tab-tracker').innerHTML = `
      <div class="card mb-3">
        <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Трекер: путь к цели</div><span class="badge badge-purple">Цель: ${fmtMoney(m.origFinalBal)}</span></div>
        <div class="grid-2">
          <div>
            <div class="flex-between mb-2" style="font-size:12.5px;"><span>Выполнено сделок (${m.totalWins} / ${m.totalPlanDeals})</span><strong>${fmtPct(pctDeals)}</strong></div>
            <div class="progress-track"><div class="progress-fill" style="width:${(pctDeals*100).toFixed(1)}%"></div></div>
          </div>
          <div>
            <div class="flex-between mb-2" style="font-size:12.5px;"><span>Баланс к плану (±20%)</span><strong class="${m.devPct>=0?'text-green':'text-red'}">${fmtPct(m.devPct)}</strong></div>
            <div class="diverge-track"><div class="diverge-center"></div><div class="diverge-bar" style="${m.devPct>=0?`left:50%;width:${barHalfWidth}%;background:var(--green);`:`right:50%;width:${barHalfWidth}%;background:var(--red);`}"></div></div>
          </div>
        </div>
        <div class="kpi-row mt-3">
          <div class="kpi-box"><div class="kpi-label">Сделок отмечено</div><div class="kpi-val">${m.totalDealsWithResult}</div></div>
          <div class="kpi-box"><div class="kpi-label">Плюсов / Минусов</div><div class="kpi-val"><span class="text-green">${m.totalWins}</span> / <span class="text-red">${m.totalLosses}</span></div></div>
          <div class="kpi-box"><div class="kpi-label">Не возвращено</div><div class="kpi-val text-amber">${m.unreturnedLosses}</div></div>
          <div class="kpi-box"><div class="kpi-label">Живой прогноз</div><div class="kpi-val text-purple">${fmtMoney(m.liveFinalBal)}</div></div>
        </div>
      </div>
      <div class="card"><div class="table-wrap"><table>
        <thead><tr><th>День</th><th>Дата</th><th>План (баланс)</th><th>Сделка 1</th><th>Сделка 2</th><th>Сделка 3</th><th>Результат дня</th></tr></thead>
        <tbody>${m.origDays.map(od => {
          const dDate = m.effectiveStartDate ? addDays(m.effectiveStartDate, od.day - 1) : '';
          const ds = dDate ? m.dayStatsMap[dDate] : null;
          const sl = ds ? ds.slots : [];
          const cell = (v) => v==='+'?'<td class="cell-plus" style="text-align:center;">+</td>':v==='-'?'<td class="cell-minus" style="text-align:center;">-</td>':'<td class="text-muted" style="text-align:center;">—</td>';
          return `<tr><td><strong>${od.day}</strong></td><td>${fmtDateRu(dDate)}</td><td>${fmtMoney(od.balAfter)}</td>${cell(sl[0])}${cell(sl[1])}${cell(sl[2])}<td class="${ds&&ds.pnl>0?'text-green':ds&&ds.pnl<0?'text-red':'text-muted'}">${ds&&ds.entries.length?fmtMoney(ds.pnl):'—'}</td></tr>`;
        }).join('')}</tbody>
      </table></div></div>
    `;
  }

  // ==================== TAB 5: КАЛЬКУЛЯТОР ====================
  function renderCalc(m) {
    const container = document.getElementById('tab-calc');
    const ci = state.calcInputs;
    const dNum = Math.min(m.totalPlanDeals, Math.max(1, Math.round(Number(ci.planDealNum) || 1)));
    const targetPlanBal = m.origDeals[dNum - 1]?.balAfter || m.initBal;
    const factBal = Number(ci.actualBalance) || 0;
    const lackPlan = round2(targetPlanBal - factBal);
    const reqStakePlan = lackPlan <= 0 ? 0 : Math.ceil(roundN(lackPlan / m.payoutPct, 6) * 100) / 100;
    const lvlPlan = m.getLevelInfo(factBal).level;
    const partsPlan = Math.max(1, Math.ceil(roundN(reqStakePlan / lvlPlan.maxStake, 6)));

    const lossBefore = Number(ci.lossBefore) || 0, lossAmt = Number(ci.lossAmount) || 0;
    const balNowLoss = round2(lossBefore - lossAmt), needProfitLoss = round2(lossBefore - balNowLoss);
    const reqStakeLoss = needProfitLoss <= 0 ? 0 : Math.ceil(roundN(needProfitLoss / m.payoutPct, 6) * 100) / 100;
    const lvlLoss = m.getLevelInfo(balNowLoss).level;
    const partsLoss = Math.max(1, Math.ceil(roundN(reqStakeLoss / lvlLoss.maxStake, 6)));

    const dayStart = m.lastDayStartBal > 0 ? m.lastDayStartBal : m.runningBal, curBal = m.runningBal;
    const varA2 = round2(curBal * m.stakePct);
    const varA3 = round2((curBal + round2(varA2 * m.payoutPct)) * m.stakePct);
    const varAEnd = round2(curBal + round2(varA2 * m.payoutPct) + round2(varA3 * m.payoutPct));
    const varBStake = dayStart > curBal ? Math.ceil(roundN((dayStart - curBal) / m.payoutPct, 6) * 100) / 100 : 0;

    const wr = Math.min(1, Math.max(0.01, (Number(ci.stressWinrate) || 70) / 100));
    const breakeven = 1 / (1 + m.payoutPct);
    const evPerDeal = Math.pow(1 + m.stakePct * m.payoutPct, wr) * Math.pow(1 - m.stakePct, 1 - wr) - 1;
    const evPerDay = Math.pow(1 + evPerDeal, 3) - 1;
    const forecastEnd = m.initBal * Math.pow(1 + evPerDay, m.planDays);
    const realDays = evPerDay <= 0 ? 'нет роста' : Math.ceil(Math.log(m.origFinalBal / m.initBal) / Math.log(1 + evPerDay)) + ' дн.';

    container.innerHTML = `
      <div class="module-grid cols-2">
        <div class="card ${modCls('mod_calc_plan')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Калькулятор возврата на план</div></div>
          <div class="grid-2">
            <div><label class="field-label">Баланс по плану после сделки №</label><input type="number" id="cPlanDeal" class="input input-amber" value="${dNum}" min="1" max="${m.totalPlanDeals}"></div>
            <div><label class="field-label">Фактический баланс сейчас ($)</label><input type="number" step="0.01" id="cFactBal" class="input input-amber" value="${factBal}"></div>
          </div>
          <div class="mt-3" style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div class="flex-between"><span class="text-muted">План после сделки №${dNum}:</span><strong>${fmtMoney(targetPlanBal)}</strong></div>
            <div class="flex-between"><span class="text-muted">Не хватает до плана:</span><strong class="${lackPlan>0?'text-red':'text-green'}">${fmtMoney(lackPlan)}</strong></div>
            <div class="flex-between"><span class="text-muted">Нужная ставка:</span><strong class="text-amber">${fmtMoney(reqStakePlan)} (${factBal>0?fmtPct(reqStakePlan/factBal):'0%'})</strong></div>
            <div class="flex-between"><span class="text-muted">Как открыть (${esc(lvlPlan.name)}):</span><strong class="text-cyan">${lackPlan<=0?'Уже на плане':partsPlan===1?fmtMoney(reqStakePlan):`${partsPlan}× ${fmtMoney(round2(reqStakePlan/partsPlan))}`}</strong></div>
          </div>
        </div>

        <div class="card ${modCls('mod_calc_loss')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Калькулятор возврата убытка</div></div>
          <div class="grid-2">
            <div><label class="field-label">Баланс до проигрыша ($)</label><input type="number" step="0.01" id="cLossBefore" class="input input-amber" value="${lossBefore}"></div>
            <div><label class="field-label">Сумма проигрыша ($)</label><input type="number" step="0.01" id="cLossAmt" class="input input-amber" value="${lossAmt}"></div>
          </div>
          <div class="mt-3" style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div class="flex-between"><span class="text-muted">Баланс сейчас:</span><strong>${fmtMoney(balNowLoss)}</strong></div>
            <div class="flex-between"><span class="text-muted">Нужная прибыль:</span><strong class="text-amber">${fmtMoney(needProfitLoss)}</strong></div>
            <div class="flex-between"><span class="text-muted">Нужная ставка:</span><strong class="text-cyan">${fmtMoney(reqStakeLoss)}</strong></div>
            <div class="flex-between"><span class="text-muted">Как открыть (${esc(lvlLoss.name)}):</span><strong>${needProfitLoss<=0?'Нечего возвращать':partsLoss===1?fmtMoney(reqStakeLoss):`${partsLoss}× ${fmtMoney(round2(reqStakeLoss/partsLoss))}`}</strong></div>
          </div>
        </div>

        <div class="card ${modCls('mod_calc_save')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Спасение дня (после 1-го минуса)</div></div>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:7px;">
            <div class="flex-between"><span class="text-muted">Старт дня / Сейчас:</span><strong>${fmtMoney(dayStart)} → ${fmtMoney(curBal)}</strong></div>
            <div class="flex-between"><span class="text-muted">Вариант А (сд. 2 и 3 по системе):</span><strong class="text-cyan">${fmtMoney(varA2)} и ${fmtMoney(varA3)}</strong></div>
            <div class="flex-between"><span class="text-muted">Итог дня по Варианту А:</span><strong class="text-green">${fmtMoney(varAEnd)} (${dayStart>0?fmtPct((varAEnd-dayStart)/dayStart):'0%'})</strong></div>
            <div class="flex-between"><span class="text-muted">Вариант Б (выход в 0):</span><strong class="text-amber">${fmtMoney(varBStake)}</strong></div>
            <div class="flex-between"><span class="text-muted">Вариант В (СТОП сейчас):</span><strong class="${curBal-dayStart>=0?'text-green':'text-red'}">${fmtMoney(curBal - dayStart)}</strong></div>
          </div>
        </div>

        <div class="card ${modCls('mod_calc_stress')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Стресс-тест винрейта</div><span class="badge ${wr<=breakeven?'badge-red':'badge-green'}">${wr<=breakeven?'НИЖЕ БЕЗУБЫТКА':'В ПЛЮСЕ'}</span></div>
          <div><label class="field-label">Ваш реальный винрейт, %</label><input type="number" id="cStressWr" class="input input-amber" value="${Math.round(wr*100)}" min="1" max="100"></div>
          <div class="mt-3" style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div class="flex-between"><span class="text-muted">Точка безубыточности:</span><strong>${fmtPct(breakeven)}</strong></div>
            <div class="flex-between"><span class="text-muted">Ожидаемый рост (сделка / день):</span><strong>${fmtPct(evPerDeal, 2)} / ${fmtPct(evPerDay, 2)}</strong></div>
            <div class="flex-between"><span class="text-muted">Прогноз за ${m.planDays} дн.:</span><strong class="text-purple">${fmtMoney(forecastEnd)}</strong></div>
            <div class="flex-between"><span class="text-muted">Реальных дней до цели:</span><strong>${realDays}</strong></div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('cPlanDeal')?.addEventListener('change', e => { state.calcInputs.planDealNum = Number(e.target.value); saveState(); renderCalc(computeModel()); });
    document.getElementById('cFactBal')?.addEventListener('change', e => { state.calcInputs.actualBalance = Number(e.target.value); saveState(); renderCalc(computeModel()); });
    document.getElementById('cLossBefore')?.addEventListener('change', e => { state.calcInputs.lossBefore = Number(e.target.value); saveState(); renderCalc(computeModel()); });
    document.getElementById('cLossAmt')?.addEventListener('change', e => { state.calcInputs.lossAmount = Number(e.target.value); saveState(); renderCalc(computeModel()); });
    document.getElementById('cStressWr')?.addEventListener('change', e => { state.calcInputs.stressWinrate = Number(e.target.value); saveState(); renderCalc(computeModel()); });
  }

  // ==================== TAB 6: СТАТИСТИКА v7 (26456.png + 26458.png) ====================
  function computeStatsBreakdowns(m, customFilter = null) {
    const sf = customFilter || state.statsFilter;
    let fromD = '0000-00-00', toD = '9999-99-99';
    const ref = sf.refDate || m.lastDayDate || new Date().toISOString().slice(0,10);
    const pm = sf.period || 'Всё время';

    if (pm === 'День') { fromD = ref; toD = ref; }
    else if (pm === 'Неделя') {
      const dt = new Date(ref + 'T00:00:00');
      const wd = (dt.getDay() + 6) % 7;
      fromD = addDays(ref, -wd); toD = addDays(fromD, 6);
    } else if (pm === 'Месяц') {
      fromD = ref.slice(0, 7) + '-01';
      toD = new Date(Number(ref.slice(0,4)), Number(ref.slice(5,7)), 0).toISOString().slice(0, 10);
    } else if (pm === 'Свой период') {
      fromD = sf.fromDate || '0000-00-00'; toD = sf.toDate || '9999-99-99';
    }

    let rows = m.flatRows.filter(r => r.date >= fromD && r.date <= toD);
    if (sf.asset && sf.asset !== 'Все') rows = rows.filter(r => r.asset === sf.asset);
    if (sf.reason && sf.reason !== 'Все') rows = rows.filter(r => r.reason === sf.reason);
    if (sf.emotion && sf.emotion !== 'Все') rows = rows.filter(r => r.emotion === sf.emotion);

    const trades = rows.filter(r => r.result === '+' || r.result === '-');
    const wins = trades.filter(r => r.result === '+');
    const losses = trades.filter(r => r.result === '-');
    const pnlSum = rows.filter(r => r.result === '+' || r.result === '-' || r.result === 'П').reduce((s, r) => s + r.pnl, 0);
    const grossWin = wins.reduce((s, r) => s + r.pnl, 0);
    const grossLoss = Math.abs(losses.reduce((s, r) => s + r.pnl, 0));
    const profitFactor = grossLoss > 0 ? grossWin / grossLoss : 0;
    const ev = trades.length > 0 ? (grossWin - grossLoss) / trades.length : 0;
    const turnover = trades.reduce((s, r) => s + (Number(r.stake) || 0), 0);
    const noViolTrades = trades.filter(r => !Number(r.violatedRule));
    const disciplinePct = trades.length > 0 ? noViolTrades.length / trades.length : 1;

    // Best & worst trade
    let bestTrade = 0, worstTrade = 0;
    trades.forEach(t => { if (t.pnl > bestTrade) bestTrade = t.pnl; if (t.pnl < worstTrade) worstTrade = t.pnl; });

    // Best & worst day in filtered range
    const dayAgg = {};
    rows.filter(r => r.result === '+' || r.result === '-' || r.result === 'П').forEach(r => {
      dayAgg[r.date] = round2((dayAgg[r.date] || 0) + r.pnl);
    });
    const dayPairs = Object.entries(dayAgg).map(([date, pnl]) => ({ date, pnl }));
    const bestDay = dayPairs.length ? [...dayPairs].sort((a,b) => b.pnl - a.pnl)[0] : null;
    const worstDay = dayPairs.length ? [...dayPairs].sort((a,b) => a.pnl - b.pnl)[0] : null;

    const groupBy = (list, keyFn) => {
      const map = {};
      list.forEach(r => {
        const k = keyFn(r) || 'Не указано';
        if (!map[k]) map[k] = { name: k, deals: 0, wins: 0, pnl: 0 };
        map[k].deals++; if (r.result === '+') map[k].wins++; map[k].pnl = round2(map[k].pnl + r.pnl);
      });
      return Object.values(map).sort((a,b) => b.pnl - a.pnl);
    };

    const times = [
      { name: 'Ночь 00-06', min: 0, max: 6 }, { name: 'Утро 06-12', min: 6, max: 12 },
      { name: 'День 12-18', min: 12, max: 18 }, { name: 'Вечер 18-24', min: 18, max: 24 }
    ].map(b => {
      const sub = trades.filter(r => { if (!r.entryTime) return false; const h = Number(r.entryTime.split(':')[0]); return h >= b.min && h < b.max; });
      return { name: b.name, deals: sub.length, wins: sub.filter(x=>x.result==='+').length, pnl: round2(sub.reduce((s,x)=>s+x.pnl,0)) };
    });

    const durations = [
      { name: 'До 10 сек', min: 1, max: 10 }, { name: '11-60 сек', min: 11, max: 60 },
      { name: '1-5 мин', min: 61, max: 300 }, { name: '5-60 мин', min: 301, max: 3600 }, { name: 'Больше часа', min: 3601, max: 9999999 }
    ].map(b => {
      const sub = trades.filter(r => { const s = Number(r.durationSec) || 0; return s >= b.min && s <= b.max; });
      return { name: b.name, deals: sub.length, wins: sub.filter(x=>x.result==='+').length, pnl: round2(sub.reduce((s,x)=>s+x.pnl,0)) };
    });

    const weekdaysOrder = ['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
    const wdMap = groupBy(trades, r => getWeekdayRu(r.date));
    const weekdays = weekdaysOrder.map(w => wdMap.find(x => x.name === w) || { name: w, deals: 0, wins: 0, pnl: 0 });

    return {
      fromD, toD, deals: trades.length, wins: wins.length, losses: losses.length,
      winrate: trades.length ? wins.length / trades.length : 0,
      pnl: round2(pnlSum), grossWin, grossLoss, turnover,
      avgStake: trades.length ? turnover / trades.length : 0,
      profitFactor, ev, disciplinePct,
      avgWin: wins.length ? grossWin / wins.length : 0,
      avgLoss: losses.length ? -grossLoss / losses.length : 0,
      bestTrade, worstTrade, bestDay, worstDay,
      directions: groupBy(trades, r => r.direction),
      reasons: groupBy(trades, r => r.reason),
      emotions: groupBy(trades, r => r.emotion),
      assets: groupBy(trades, r => r.asset),
      times, durations, weekdays,
      withViol: trades.filter(r => Number(r.violatedRule) > 0),
      noViol: noViolTrades,
      trades, dayPairs
    };
  }

  // Neon glow plugin + gradient & interactive tooltip helpers for Chart.js
  const neonGlowPlugin = {
    id: 'neonGlow',
    beforeDatasetDraw(chart, args) {
      const ds = chart.data.datasets[args.index];
      if (ds && ds.neonColor) {
        chart.ctx.save();
        chart.ctx.shadowColor = ds.neonColor;
        chart.ctx.shadowBlur = 16;
      }
    },
    afterDatasetDraw(chart, args) {
      const ds = chart.data.datasets[args.index];
      if (ds && ds.neonColor) chart.ctx.restore();
    }
  };

  function makeAreaGrad(canvas, topColor, botColor) {
    const ctx = canvas.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, canvas.parentElement ? canvas.parentElement.clientHeight || 260 : 260);
    g.addColorStop(0, topColor);
    g.addColorStop(1, botColor);
    return g;
  }

  function makeChartOpts({ unit = '$', showLegend = true, horizontal = false } = {}) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 550, easing: 'easeOutQuart' },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          display: showLegend,
          labels: { color: '#c4b5fd', usePointStyle: true, pointStyle: 'circle', boxWidth: 8, font: { size: 11.5, weight: '600' } }
        },
        tooltip: {
          backgroundColor: 'rgba(13, 10, 26, 0.96)',
          titleColor: '#f5f3ff',
          bodyColor: '#e2d9f3',
          borderColor: 'rgba(167, 139, 250, 0.45)',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 10,
          displayColors: true,
          callbacks: {
            label: (ctx) => {
              const v = horizontal ? ctx.parsed.x : ctx.parsed.y;
              if (v === null || v === undefined) return '';
              const formatted = unit === '$' ? fmtMoney(v) : unit === '%' ? v.toFixed(2) + '%' : v;
              return ` ${ctx.dataset.label}: ${formatted}`;
            }
          }
        }
      },
      scales: horizontal ? {
        x: { grid: { color: 'rgba(167, 139, 250, 0.07)' }, ticks: { color: '#a69cc4', callback: v => unit === '$' ? '$' + v : v + unit } },
        y: { grid: { display: false }, ticks: { color: '#c4b5fd' } }
      } : {
        x: { grid: { color: 'rgba(167, 139, 250, 0.04)' }, ticks: { color: '#8b7fb0', maxRotation: 0, autoSkip: true, maxTicksLimit: 10 } },
        y: { grid: { color: 'rgba(167, 139, 250, 0.08)' }, ticks: { color: '#a69cc4', callback: v => unit === '$' ? '$' + Number(v).toLocaleString('en-US') : unit === '%' ? v + '%' : v } }
      }
    };
  }

  function renderStats(m) {
    const container = document.getElementById('tab-stats');
    Object.values(chartInstances).forEach(c => { try { c.destroy(); } catch(e){} });
    chartInstances = {};

    const sf = state.statsFilter;
    const st = computeStatsBreakdowns(m);

    // Month comparison (current vs previous)
    const curMonthStr = (sf.refDate || m.lastDayDate || new Date().toISOString().slice(0,7)).slice(0, 7);
    const [cy, cm] = curMonthStr.split('-').map(Number);
    const prevMonthDate = new Date(cy, cm - 2, 15);
    const prevMonthStr = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth()+1).padStart(2,'0')}`;
    const stCurM = computeStatsBreakdowns(m, { period: 'Месяц', refDate: curMonthStr + '-15' });
    const stPrevM = computeStatsBreakdowns(m, { period: 'Месяц', refDate: prevMonthStr + '-15' });

    // Calendar month
    const calBase = sf.calMonth || curMonthStr;
    const [calY, calM] = calBase.split('-').map(Number);
    const firstOfMonth = new Date(calY, calM - 1, 1);
    const startOffset = (firstOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(calY, calM, 0).getDate();
    const calCells = [];
    for (let i = 0; i < startOffset; i++) calCells.push({ empty: true });
    for (let d = 1; d <= daysInMonth; d++) {
      const dsStr = `${calY}-${String(calM).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const dayObj = m.dayStatsMap[dsStr];
      calCells.push({ day: d, date: dsStr, pnl: dayObj && dayObj.entries.length ? dayObj.pnl : null });
    }

    // Smart Recommendations
    const recs = [];
    if (st.deals === 0) {
      recs.push({ text: 'Добавьте первые сделки в Журнал или загрузите демо-данные, чтобы получить персональные рекомендации.', warn: false });
    } else {
      if (st.reasons.length) {
        const bestR = st.reasons[0];
        if (bestR.pnl > 0) recs.push({ text: `Продолжайте использовать «${bestR.name}» — лучший результат (${fmtMoney(bestR.pnl)}, винрейт ${fmtPct(bestR.wins/bestR.deals)}).`, warn: false });
      }
      const badEmo = [...st.emotions].sort((a,b) => a.pnl - b.pnl)[0];
      if (badEmo && badEmo.pnl < 0) recs.push({ text: `Избегайте торговли в состоянии «${badEmo.name}» — оно принесло ${fmtMoney(badEmo.pnl)}.`, warn: true });
      if (st.withViol.length > 0) recs.push({ text: `Нарушения правил (${st.withViol.length} сд.) обошлись в ${fmtMoney(m.runningNoViol - m.runningBal)} упущенной выгоды.`, warn: true });
      else recs.push({ text: `Отличная дисциплина: 0 нарушений правил за выбранный период.`, warn: false });
      if (st.assets.length) {
        const topA = st.assets[0];
        recs.push({ text: `Лучший актив: ${topA.name} (${fmtMoney(topA.pnl)} за ${topA.deals} сд.).`, warn: false });
      }
    }

    const renderBarTable = (title, list, maxDeals = null) => {
      const mx = maxDeals || Math.max(1, ...list.map(x => x.deals));
      return `
        <div class="table-wrap"><table>
          <thead><tr><th>${title}</th><th>Сделок</th><th>Винрейт</th><th>Прибыль</th></tr></thead>
          <tbody>
            ${list.length ? list.map(x => {
              const wr = x.deals ? x.wins / x.deals : 0;
              return `<tr>
                <td><strong>${esc(x.name)}</strong></td>
                <td><div class="inline-bar-wrap"><div class="inline-bar-fill" style="width:${(x.deals/mx)*100}%;background:var(--cyan);"></div><span class="inline-bar-txt">${x.deals}</span></div></td>
                <td><div class="inline-bar-wrap"><div class="inline-bar-fill" style="width:${wr*100}%;background:${wr>=0.55?'var(--green)':'var(--amber)'};"></div><span class="inline-bar-txt">${x.deals?fmtPct(wr):'—'}</span></div></td>
                <td class="${x.pnl>0?'text-green':x.pnl<0?'text-red':'text-muted'}"><strong>${x.deals?fmtMoney(x.pnl):'—'}</strong></td>
              </tr>`;
            }).join('') : '<tr><td colspan="4" class="text-muted">Нет данных</td></tr>'}
          </tbody>
        </table></div>
      `;
    };

    const violPnl = st.withViol.reduce((s,x)=>s+x.pnl,0);
    const noViolPnl = st.noViol.reduce((s,x)=>s+x.pnl,0);

    container.innerHTML = `
      <!-- Top Filter Bar -->
      <div class="filter-bar">
        <div class="filter-item">
          <label>Период:</label>
          <select id="stPeriod" class="select">
            ${['Всё время','Месяц','Неделя','День','Свой период'].map(p => `<option value="${p}" ${sf.period===p?'selected':''}>${p}</option>`).join('')}
          </select>
        </div>
        ${sf.period !== 'Всё время' && sf.period !== 'Свой период' ? `<div class="filter-item"><label>Дата:</label><input type="date" id="stRefDate" class="input" value="${esc(sf.refDate)}"></div>` : ''}
        ${sf.period === 'Свой период' ? `
          <div class="filter-item"><label>С:</label><input type="date" id="stFromDate" class="input" value="${esc(sf.fromDate)}"></div>
          <div class="filter-item"><label>По:</label><input type="date" id="stToDate" class="input" value="${esc(sf.toDate)}"></div>
        ` : ''}
        <div class="filter-item">
          <label>Актив:</label>
          <select id="stAsset" class="select">
            <option value="Все">Все</option>
            ${state.lists.assets.map(a => `<option value="${esc(a)}" ${sf.asset===a?'selected':''}>${esc(a)}</option>`).join('')}
          </select>
        </div>
        <div class="filter-item">
          <label>Причина:</label>
          <select id="stReason" class="select">
            <option value="Все">Все</option>
            ${state.lists.reasons.map(r => `<option value="${esc(r)}" ${sf.reason===r?'selected':''}>${esc(r)}</option>`).join('')}
          </select>
        </div>
        <div class="filter-item">
          <label>Эмоции:</label>
          <select id="stEmotion" class="select">
            <option value="Все">Все</option>
            ${state.lists.emotions.map(em => `<option value="${esc(em)}" ${sf.emotion===em?'selected':''}>${esc(em)}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- 5 Hero KPIs -->
      <div class="kpi-hero-grid ${modCls('mod_stat_hero5')}">
        <div class="kpi-hero-card">
          <div class="kpi-hero-icon" style="background:rgba(16,185,129,0.16);color:#34d399;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
          </div>
          <div>
            <div class="kpi-hero-val ${st.pnl>=0?'text-green':'text-red'}">${st.pnl>0?'+':''}${fmtMoney(st.pnl)}</div>
            <div class="kpi-hero-meta"><span>Общий результат</span><span class="text-purple">PF ${st.profitFactor.toFixed(2)}</span></div>
          </div>
        </div>
        <div class="kpi-hero-card">
          <div class="kpi-hero-icon" style="background:rgba(34,211,238,0.15);color:#22d3ee;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="6"/></svg>
          </div>
          <div>
            <div class="kpi-hero-val">${fmtPct(st.winrate)}</div>
            <div class="kpi-hero-meta"><span>Винрейт</span><span class="text-green">${st.wins}+ / ${st.losses}-</span></div>
          </div>
        </div>
        <div class="kpi-hero-card">
          <div class="kpi-hero-icon" style="background:rgba(168,85,247,0.16);color:#c084fc;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="7" width="4" height="14" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/></svg>
          </div>
          <div>
            <div class="kpi-hero-val">${st.deals}</div>
            <div class="kpi-hero-meta"><span>Сделки</span><span class="text-cyan">EV ${fmtMoney(st.ev)}</span></div>
          </div>
        </div>
        <div class="kpi-hero-card">
          <div class="kpi-hero-icon" style="background:rgba(245,158,11,0.16);color:#fbbf24;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.7 0-3 1-3 2.2 0 1.4 1.3 2 3 2.3 1.7.3 3 1 3 2.3 0 1.3-1.3 2.2-3 2.2-1.3 0-2.3-.5-2.8-1.5"/><line x1="12" y1="6.5" x2="12" y2="17.5"/></svg>
          </div>
          <div>
            <div class="kpi-hero-val">${fmtMoney(st.avgStake)}</div>
            <div class="kpi-hero-meta"><span>Средняя ставка</span><span class="text-muted">Оборот ${fmtMoney(st.turnover)}</span></div>
          </div>
        </div>
        <div class="kpi-hero-card">
          <div class="kpi-hero-icon" style="background:rgba(16,185,129,0.16);color:#34d399;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/><polyline points="9 12 11 14 15 10"/></svg>
          </div>
          <div>
            <div class="kpi-hero-val">${fmtPct(st.disciplinePct)}</div>
            <div class="kpi-hero-meta"><span>Дисциплина</span><span class="${st.withViol.length?'text-red':'text-green'}">${st.withViol.length} нар.</span></div>
          </div>
        </div>
      </div>

      <!-- Main Analytics Grid -->
      <div class="module-grid">
        <!-- Result Chart -->
        <div class="card span-full ${modCls('mod_stat_equity_mini')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot" style="background:var(--green);"></span>График результата (Накопленная прибыль vs План)</div>
            <span class="badge ${st.pnl>=0?'badge-green':'badge-red'}">${st.pnl>0?'+':''}${fmtMoney(st.pnl)}</span>
          </div>
          <div class="chart-box"><canvas id="stChartResult"></canvas></div>
        </div>

        <!-- Reasons & Emotions -->
        <div class="card ${modCls('mod_stat_reasons_emo')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--amber);"></span>Рейтинг причин входа</div></div>
          ${renderBarTable('Причина', st.reasons)}
        </div>
        <div class="card ${modCls('mod_stat_reasons_emo')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--cyan);"></span>По эмоциям</div></div>
          ${renderBarTable('Эмоция', st.emotions)}
        </div>

        <!-- Month Comparison -->
        <div class="card ${modCls('mod_stat_month_cmp')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot"></span>Сравнение месяцев</div>
            <span class="badge badge-muted">${prevMonthStr} vs ${curMonthStr}</span>
          </div>
          <div class="chart-box-sm"><canvas id="stChartMonthCmp"></canvas></div>
        </div>

        <!-- Violations Analysis -->
        <div class="card ${modCls('mod_stat_violations')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--amber);"></span>Анализ нарушений</div></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Статус</th><th>Сделок</th><th>Прибыль</th></tr></thead>
            <tbody>
              <tr><td>Без нарушений</td><td>${st.noViol.length}</td><td class="text-green"><strong>${fmtMoney(noViolPnl)}</strong></td></tr>
              <tr><td>С нарушениями</td><td>${st.withViol.length}</td><td class="${violPnl>=0?'text-green':'text-red'}"><strong>${fmtMoney(violPnl)}</strong></td></tr>
            </tbody>
          </table></div>
          <div class="flex-between mt-3" style="padding:10px 12px;background:var(--surface-input);border-radius:10px;border:1px solid var(--border-subtle);">
            <span class="text-muted" style="font-size:12.5px;">Баланс без нарушений / Цена нарушений:</span>
            <strong class="text-red">${fmtMoney(m.runningNoViol)} / ${fmtMoney(m.runningNoViol - m.runningBal)}</strong>
          </div>
        </div>

        <!-- Best & Worst Days -->
        <div class="card ${modCls('mod_stat_bestworst')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--amber);"></span>Лучшие и худшие дни</div></div>
          <div class="kpi-box mb-2 flex-between">
            <div><div class="kpi-label">Лучший день</div><div style="font-size:12px;" class="text-muted">${st.bestDay ? fmtDateRu(st.bestDay.date) : '—'}</div></div>
            <div class="kpi-val text-green">${st.bestDay ? '+' + fmtMoney(st.bestDay.pnl) : '—'}</div>
          </div>
          <div class="kpi-box flex-between">
            <div><div class="kpi-label">Худший день</div><div style="font-size:12px;" class="text-muted">${st.worstDay ? fmtDateRu(st.worstDay.date) : '—'}</div></div>
            <div class="kpi-val text-red">${st.worstDay ? fmtMoney(st.worstDay.pnl) : '—'}</div>
          </div>
        </div>

        <!-- Assets & Weekdays with progress bars -->
        <div class="card ${modCls('mod_stat_assets_bar')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--green);"></span>Активы</div></div>
          ${renderBarTable('Актив', st.assets)}
        </div>
        <div class="card ${modCls('mod_stat_assets_bar')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--cyan);"></span>Дни недели (Day Win Rate)</div></div>
          ${renderBarTable('День недели', st.weekdays)}
        </div>

        <!-- Calendar -->
        <div class="card ${modCls('mod_stat_calendar')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot" style="background:var(--green);"></span>Календарь результатов</div>
            <input type="month" id="stCalMonth" class="input" style="width:145px;" value="${esc(calBase)}">
          </div>
          <div class="cal-grid">
            ${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d => `<div class="cal-head">${d}</div>`).join('')}
            ${calCells.map(c => {
              if (c.empty) return `<div class="cal-cell other-month"></div>`;
              const cls = c.pnl > 0 ? 'cal-plus' : c.pnl < 0 ? 'cal-minus' : '';
              return `<div class="cal-cell ${cls}"><span class="text-muted">${c.day}</span><strong class="${c.pnl>0?'text-green':c.pnl<0?'text-red':'text-muted'}" style="font-size:10.5px;">${c.pnl !== null ? (c.pnl>0?'+':'') + fmtMoney(c.pnl).replace('.00','') : ''}</strong></div>`;
            }).join('')}
          </div>
        </div>

        <!-- Detailed Stats -->
        <div class="card ${modCls('mod_stat_detail')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Детальная статистика</div></div>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:8px;">
            <div class="flex-between"><span class="text-muted">Макс. серия плюсов / минусов:</span><strong><span class="text-green">${m.maxWinStreak}</span> / <span class="text-red">${m.maxLossStreak}</span></strong></div>
            <div class="flex-between"><span class="text-muted">Лучшая сделка:</span><strong class="text-green">${fmtMoney(st.bestTrade)}</strong></div>
            <div class="flex-between"><span class="text-muted">Худшая сделка:</span><strong class="text-red">${fmtMoney(st.worstTrade)}</strong></div>
            <div class="flex-between"><span class="text-muted">Средний плюс ($):</span><strong class="text-green">${fmtMoney(st.avgWin)}</strong></div>
            <div class="flex-between"><span class="text-muted">Средний минус ($):</span><strong class="text-red">${fmtMoney(st.avgLoss)}</strong></div>
            <div class="flex-between"><span class="text-muted">Макс. просадка от пика:</span><strong class="text-red">${fmtPct(m.maxDrawdownPct)} (${fmtMoney(m.maxDrawdownUsd)})</strong></div>
          </div>
        </div>

        <!-- Recommendations -->
        <div class="card rec-card ${modCls('mod_stat_recs')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--amber);"></span>Рекомендации системы</div></div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${recs.map(r => `
              <div class="rec-item ${r.warn ? 'warn' : ''}">
                <span style="font-size:14px;">${r.warn ? '!' : '+'}</span>
                <span>${esc(r.text)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Other Breakdowns -->
        <div class="card span-full ${modCls('mod_stat_breakdowns')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Срезы по времени, длительности и направлению</div></div>
          <div class="module-grid">
            ${renderBarTable('Время суток', st.times)}
            ${renderBarTable('Длительность', st.durations)}
            ${renderBarTable('Направление', st.directions)}
          </div>
        </div>
      </div>
    `;

    // Bind filters
    document.getElementById('stPeriod')?.addEventListener('change', e => { state.statsFilter.period = e.target.value; saveState(); renderStats(computeModel()); });
    document.getElementById('stRefDate')?.addEventListener('change', e => { state.statsFilter.refDate = e.target.value; saveState(); renderStats(computeModel()); });
    document.getElementById('stFromDate')?.addEventListener('change', e => { state.statsFilter.fromDate = e.target.value; saveState(); renderStats(computeModel()); });
    document.getElementById('stToDate')?.addEventListener('change', e => { state.statsFilter.toDate = e.target.value; saveState(); renderStats(computeModel()); });
    document.getElementById('stAsset')?.addEventListener('change', e => { state.statsFilter.asset = e.target.value; saveState(); renderStats(computeModel()); });
    document.getElementById('stReason')?.addEventListener('change', e => { state.statsFilter.reason = e.target.value; saveState(); renderStats(computeModel()); });
    document.getElementById('stEmotion')?.addEventListener('change', e => { state.statsFilter.emotion = e.target.value; saveState(); renderStats(computeModel()); });
    document.getElementById('stCalMonth')?.addEventListener('change', e => { state.statsFilter.calMonth = e.target.value; saveState(); renderStats(computeModel()); });

    if (typeof Chart === 'undefined') return;
    Chart.defaults.color = '#a69cc4';
    Chart.defaults.borderColor = 'rgba(167, 139, 250, 0.1)';

    // Chart 1: Result vs Plan
    if (state.modules.mod_stat_equity_mini && document.getElementById('stChartResult')) {
      const c1 = document.getElementById('stChartResult');
      let acc = 0;
      const pts = st.trades.map((t, i) => { acc = round2(acc + t.pnl); return { x: `#${i+1} (${fmtDateRu(t.date)})`, y: acc }; });
      const planPts = st.trades.map((_, i) => m.origDeals[i] ? round2(m.origDeals[i].balAfter - m.initBal) : null);
      chartInstances.stRes = new Chart(c1, {
        type: 'line',
        plugins: [neonGlowPlugin],
        data: {
          labels: pts.length ? pts.map(p => p.x) : ['Старт'],
          datasets: [
            { label: 'Результат ($)', data: pts.length ? pts.map(p => p.y) : [0], borderColor: '#34d399', borderWidth: 2.6, neonColor: 'rgba(52,211,153,0.85)', backgroundColor: makeAreaGrad(c1, 'rgba(16,185,129,0.32)', 'rgba(16,185,129,0.0)'), fill: true, tension: 0.35, pointRadius: pts.length > 25 ? 2 : 4, pointHoverRadius: 7, pointBackgroundColor: '#34d399', pointHoverBackgroundColor: '#fff' },
            { label: 'План ($)', data: pts.length ? planPts : [0], borderColor: '#a78bfa', borderWidth: 1.8, borderDash: [6,5], tension: 0.35, pointRadius: 0, pointHoverRadius: 4 }
          ]
        },
        options: makeChartOpts({ unit: '$' })
      });
    }

    // Chart 2: Month Comparison
    if (state.modules.mod_stat_month_cmp && document.getElementById('stChartMonthCmp')) {
      chartInstances.stCmp = new Chart(document.getElementById('stChartMonthCmp'), {
        type: 'bar',
        data: {
          labels: ['Результат ($)', 'Винрейт (%)', 'Сделки', 'Ср. ставка ($)'],
          datasets: [
            { label: prevMonthStr, data: [stPrevM.pnl, round2(stPrevM.winrate*100), stPrevM.deals, round2(stPrevM.avgStake)], backgroundColor: 'rgba(139, 92, 246, 0.45)', borderColor: '#8b5cf6', borderWidth: 1, borderRadius: 8 },
            { label: curMonthStr, data: [stCurM.pnl, round2(stCurM.winrate*100), stCurM.deals, round2(stCurM.avgStake)], backgroundColor: 'rgba(16, 185, 129, 0.85)', borderColor: '#34d399', borderWidth: 1, borderRadius: 8 }
          ]
        },
        options: makeChartOpts({ unit: '' })
      });
    }
  }

  // ==================== TAB 7: ГРАФИКИ v7 ====================
  function renderCharts(m) {
    const container = document.getElementById('tab-charts');
    Object.values(chartInstances).forEach(c => { try { c.destroy(); } catch(e){} });
    chartInstances = {};

    const st = computeStatsBreakdowns(m, { period: 'Всё время' });

    const cm = (state.ui && state.ui.chartMode) || 'balance';
    container.innerHTML = `
      <div class="card mb-3">
        <div class="flex-between" style="flex-wrap:wrap;gap:10px;">
          <div class="card-title"><span class="card-title-dot" style="background:var(--green);"></span>Режим кривой капитала</div>
          <div class="flex-row" style="gap:6px;">
            <button class="btn btn-xs ${cm==='balance'?'btn-primary':''} ch-mode-btn" data-cm="balance">Баланс ($)</button>
            <button class="btn btn-xs ${cm==='profit'?'btn-primary':''} ch-mode-btn" data-cm="profit">Прибыль ($)</button>
            <button class="btn btn-xs ${cm==='pct'?'btn-primary':''} ch-mode-btn" data-cm="pct">Рост (%)</button>
          </div>
        </div>
      </div>
      <div class="module-grid cols-2">
        <div class="card ${modCls('mod_chart_equity')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--green);"></span>Кривая капитала: План vs Факт (${cm==='pct'?'%':'$'})</div></div>
          <div class="chart-box"><canvas id="chEquity"></canvas></div>
        </div>
        <div class="card ${modCls('mod_chart_winperf')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--cyan);"></span>Winning Performance (Винрейт)</div><span class="badge badge-purple">${fmtPct(m.winrate)}</span></div>
          <div class="chart-box"><canvas id="chWinPerf"></canvas></div>
        </div>
        <div class="card ${modCls('mod_chart_avgpl')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--amber);"></span>Средний плюс vs Средний минус ($)</div></div>
          <div class="chart-box"><canvas id="chAvgPL"></canvas></div>
        </div>
        <div class="card ${modCls('mod_chart_daily')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Результат по дням (%)</div></div>
          <div class="chart-box"><canvas id="chDaily"></canvas></div>
        </div>
        <div class="card ${modCls('mod_chart_dev')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--cyan);"></span>Отклонение от плана (%)</div></div>
          <div class="chart-box"><canvas id="chDev"></canvas></div>
        </div>
        <div class="card ${modCls('mod_chart_dd')}">
          <div class="card-header"><div class="card-title"><span class="card-title-dot" style="background:var(--red);"></span>Просадка от пика (%)</div></div>
          <div class="chart-box"><canvas id="chDd"></canvas></div>
        </div>
      </div>
    `;

    if (typeof Chart === 'undefined') return;
    Chart.defaults.color = '#a69cc4';
    Chart.defaults.borderColor = 'rgba(167, 139, 250, 0.1)';

    const labelsDays = m.liveDays.map(d => 'Д' + d.day);
    const planSeries = m.origDays.map(d => d.balAfter);
    const factSeries = m.liveDays.map(d => (d.source === 'факт' || d.source === 'в процессе') ? d.balAfter : null);
    const dailyPctSeries = m.liveDays.map(d => (d.source === 'факт' || d.source === 'в процессе') && d.balBefore > 0 ? round2((d.profit / d.balBefore) * 100) : null);
    const devPctSeries = m.liveDays.map((d, i) => (d.source === 'факт' || d.source === 'в процессе') && planSeries[i] > 0 ? round2((d.balAfter / planSeries[i] - 1) * 100) : null);

    container.querySelectorAll('.ch-mode-btn').forEach(b => {
      b.addEventListener('click', () => { state.ui.chartMode = b.dataset.cm; saveState(); renderCharts(computeModel()); });
    });
    if (state.modules.mod_chart_equity && document.getElementById('chEquity')) {
      const cEq = document.getElementById('chEquity');
      const mapVal = v => v === null ? null : cm === 'profit' ? round2(v - m.initBal) : cm === 'pct' ? round2((v / m.initBal - 1) * 100) : v;
      const unitLbl = cm === 'pct' ? '%' : '$';
      chartInstances.eq = new Chart(cEq, {
        type: 'line', plugins: [neonGlowPlugin],
        data: {
          labels: labelsDays,
          datasets: [
            { label: `План (${unitLbl})`, data: planSeries.map(mapVal), borderColor: '#a78bfa', borderWidth: 1.8, borderDash: [6,5], tension: 0.35, pointRadius: 0, pointHoverRadius: 4 },
            { label: `Факт (${unitLbl})`, data: factSeries.map(mapVal), borderColor: '#34d399', borderWidth: 2.6, neonColor: 'rgba(52,211,153,0.85)', backgroundColor: makeAreaGrad(cEq, 'rgba(16,185,129,0.32)', 'rgba(16,185,129,0.0)'), fill: true, tension: 0.35, pointRadius: 4, pointHoverRadius: 7, pointBackgroundColor: '#34d399', pointHoverBackgroundColor: '#fff' }
          ]
        },
        options: makeChartOpts({ unit: unitLbl })
      });
    }

    if (state.modules.mod_chart_winperf && document.getElementById('chWinPerf')) {
      chartInstances.wp = new Chart(document.getElementById('chWinPerf'), {
        type: 'doughnut',
        data: {
          labels: ['Плюсы (WIN)', 'Минусы (LOSS)'],
          datasets: [{ data: [m.totalWins || 0, m.totalLosses || 0], backgroundColor: ['#10b981', '#f43f5e'], borderColor: 'rgba(15,11,29,0.9)', borderWidth: 3, hoverOffset: 8 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '66%', plugins: { legend: { labels: { color: '#c4b5fd', usePointStyle: true } } } }
      });
    }

    if (state.modules.mod_chart_avgpl && document.getElementById('chAvgPL')) {
      chartInstances.avgpl = new Chart(document.getElementById('chAvgPL'), {
        type: 'bar',
        data: {
          labels: ['Средний результат ($)'],
          datasets: [
            { label: 'Средний убыток', data: [round2(st.avgLoss)], backgroundColor: 'rgba(244,63,94,0.85)', borderColor: '#fb7185', borderWidth: 1, borderRadius: 8 },
            { label: 'Средняя прибыль', data: [round2(st.avgWin)], backgroundColor: 'rgba(16,185,129,0.85)', borderColor: '#34d399', borderWidth: 1, borderRadius: 8 }
          ]
        },
        options: makeChartOpts({ unit: '$', horizontal: true })
      });
    }

    if (state.modules.mod_chart_daily && document.getElementById('chDaily')) {
      chartInstances.daily = new Chart(document.getElementById('chDaily'), {
        type: 'bar',
        data: {
          labels: labelsDays,
          datasets: [{ label: 'Итог дня (%)', data: dailyPctSeries, backgroundColor: dailyPctSeries.map(v => v===null?'transparent':v>=0?'rgba(16,185,129,0.82)':'rgba(244,63,94,0.82)'), borderRadius: 6 }]
        },
        options: makeChartOpts({ unit: '%' })
      });
    }

    if (state.modules.mod_chart_dev && document.getElementById('chDev')) {
      const cDev = document.getElementById('chDev');
      chartInstances.dev = new Chart(cDev, {
        type: 'line', plugins: [neonGlowPlugin],
        data: {
          labels: labelsDays,
          datasets: [{ label: 'Отклонение (%)', data: devPctSeries, borderColor: '#22d3ee', borderWidth: 2.5, neonColor: 'rgba(34,211,238,0.85)', backgroundColor: makeAreaGrad(cDev, 'rgba(34,211,238,0.28)', 'rgba(34,211,238,0.0)'), fill: true, tension: 0.35, pointRadius: 3.5, pointHoverRadius: 7 }]
        },
        options: makeChartOpts({ unit: '%' })
      });
    }

    if (state.modules.mod_chart_dd && document.getElementById('chDd')) {
      const cDd = document.getElementById('chDd');
      const tradesOnly = m.flatRows.filter(r => r.result === '+' || r.result === '-');
      chartInstances.dd = new Chart(cDd, {
        type: 'line', plugins: [neonGlowPlugin],
        data: {
          labels: tradesOnly.map((_, i) => '#' + (i + 1)),
          datasets: [{ label: 'Просадка (%)', data: tradesOnly.map(r => round2(-r.ddPct * 100)), borderColor: '#fb7185', borderWidth: 2.5, neonColor: 'rgba(244,63,94,0.85)', backgroundColor: makeAreaGrad(cDd, 'rgba(244,63,94,0.28)', 'rgba(244,63,94,0.0)'), fill: true, tension: 0.3, pointRadius: 3, pointHoverRadius: 6 }]
        },
        options: makeChartOpts({ unit: '%' })
      });
    }
  }

  // ==================== TAB: АНАЛИЗ (ВСТРОЕННЫЙ БРАУЗЕР ВНУТРИ ПРИЛОЖЕНИЯ) ====================
  const ANALYSIS_SITES = [
    { id: 'tv', ico: ICO.chart, name: 'TradingView', url: 'https://www.tradingview.com/chart/' },
    { id: 'inv', ico: ICO.calendar, name: 'Investing.com', url: 'https://www.investing.com/economic-calendar/' },
    { id: 'ff', ico: ICO.globe, name: 'Forex Factory', url: 'https://www.forexfactory.com/calendar' },
    { id: 'fv', ico: ICO.grid, name: 'Finviz Forex', url: 'https://finviz.com/forex.ashx' },
    { id: 'cg', ico: ICO.flame, name: 'CoinGlass', url: 'https://www.coinglass.com/' },
    { id: 'bn', ico: ICO.layers, name: 'Binance Futures', url: 'https://www.binance.com/en/futures/BTCUSDT' },
    { id: 'po', ico: ICO.chart, name: 'Pocket Option', url: 'https://pocketoption.com/' }
  ];

  // Parse only information already rendered visibly in the embedded page.
  // These are observation candidates, never broker-confirmed journal trades.
  function parseVisibleMarketData(text, rows = []) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    const pick = (re) => { const m = clean.match(re); return m ? m[1] : ''; };
    const symbols = [...new Set((clean.match(/\b[A-Z]{3,6}\s*[\/_-]\s*[A-Z]{3,6}\b|\b[A-Z]{2,10}USDT\b|\b(?:BTC|ETH|BNB|SOL|XRP|DOGE|ADA|LTC|EUR|GBP|USD|JPY|AUD|CAD|CHF|NZD|XAU|XAG)[A-Z]{3,4}\b/g) || []).map(x => x.replace(/\s+/g, '')))].slice(0, 20);
    const prices = [...new Set((clean.match(/(?:\$|€|£)?\b\d{1,7}(?:[.,]\d{1,8})?\b/g) || []).filter(x => /[.,]/.test(x) || /^[0-9]{3,}$/.test(x)))].slice(0, 30);
    const volumes = [...new Set((clean.match(/\b\d+(?:[.,]\d+)?\s*(?:K|M|B|тыс\.?|млн\.?|млрд\.?)\b/gi) || []))].slice(0, 20);
    const direction = /\b(call|buy|long|вверх|покупка)\b/i.test(clean) ? 'Вверх / Buy' : (/\b(put|sell|short|вниз|продажа)\b/i.test(clean) ? 'Вниз / Sell' : '');
    const outcome = /\b(win|won|profit|прибыль|выигрыш)\b/i.test(clean) ? 'Победа (кандидат)' : (/\b(loss|lost|проигрыш|убыток)\b/i.test(clean) ? 'Поражение (кандидат)' : '');
    const toNumber = raw => { if (!raw) return null; const n=Number(String(raw).replace(/\s/g,'').replace(/,(?=\d{1,2}$)/,'.').replace(/,/g,'')); return Number.isFinite(n)?n:null; };
    const labeled = (patterns) => { for (const re of patterns) { const match=clean.match(re); if(match){const n=toNumber(match[1]);if(n!==null)return n;} } return null; };
    const metrics = {
      price: labeled([/(?:last\s*price|price|цена|курс|close|последняя\s*цена)\s*[:=]?\s*[$€£]?\s*([0-9][0-9,.]*)/i]),
      volume: labeled([/(?:volume|объ[её]м|оборот)\s*[:=]?\s*([0-9][0-9,.]*)\s*([KMB]|тыс\.?|млн\.?)?/i]),
      bid: labeled([/(?:best\s*bid|bid|покупка|заявки\s*на\s*покупку)\s*[:=]?\s*[$€£]?\s*([0-9][0-9,.]*)/i]),
      ask: labeled([/(?:best\s*ask|ask|продажа|заявки\s*на\s*продажу)\s*[:=]?\s*[$€£]?\s*([0-9][0-9,.]*)/i]),
      change: labeled([/(?:change|изменение|изменение\s*за\s*24\s*ч)\s*[:=]?\s*([+-]?[0-9][0-9,.]*)\s*%?/i]),
      payout: labeled([/(?:payout|выплата|доходность)\s*[:=]?\s*([0-9][0-9,.]*)\s*%?/i]),
      numeric: prices.length ? toNumber(prices[0]) : null
    };
    // Expand compact volume units only when the visible label explicitly identifies volume.
    const volumeMatch=clean.match(/(?:volume|объ[её]м|оборот)\s*[:=]?\s*([0-9][0-9,.]*)\s*(K|M|B|тыс\.?|млн\.?|млрд\.?)?/i);
    if(volumeMatch && metrics.volume!==null){const unit=(volumeMatch[2]||'').toLowerCase();metrics.volume*=/^(k|тыс)/.test(unit)?1e3:/^(m|млн)/.test(unit)?1e6:/^(b|млрд)/.test(unit)?1e9:1;}
    const cleanRows = (Array.isArray(rows) ? rows : []).map(x => String(x || '').replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 30);
    const bySymbol = {};
    const metricPatterns = {
      price: /(?:last\s*price|price|цена|курс|close|последняя\s*цена)\s*[:=]?\s*[$€£]?\s*([0-9][0-9,.]*)/i,
      volume: /(?:volume|объ[её]м|оборот)\s*[:=]?\s*([0-9][0-9,.]*)\s*(K|M|B|тыс\.?|млн\.?|млрд\.?)?/i,
      bid: /(?:best\s*bid|bid|покупка)\s*[:=]?\s*[$€£]?\s*([0-9][0-9,.]*)/i,
      ask: /(?:best\s*ask|ask|продажа)\s*[:=]?\s*[$€£]?\s*([0-9][0-9,.]*)/i,
      change: /(?:change|изменение)\s*[:=]?\s*([+-]?[0-9][0-9,.]*)\s*%?/i
    };
    for (const row of cleanRows) {
      const rowSymbol = symbols.find(sym => row.toUpperCase().includes(sym.toUpperCase()));
      if (!rowSymbol) continue;
      const key = normalizeObservedSymbol(rowSymbol);
      const rowMetrics = {};
      for (const [metric, pattern] of Object.entries(metricPatterns)) {
        const match = row.match(pattern);
        if (match) { const value = toNumber(match[1]); if (value !== null) rowMetrics[metric] = value; }
      }
      if (!Number.isFinite(rowMetrics.price)) {
        const symbolAt = row.toUpperCase().indexOf(rowSymbol.toUpperCase());
        const afterSymbol = row.slice(symbolAt + rowSymbol.length);
        const priceCandidate = afterSymbol.match(/(?:^|\s)[$€£]?([0-9]{1,7}(?:[.,][0-9]{1,8})?)/);
        if (priceCandidate) { const value = toNumber(priceCandidate[1]); if (value !== null) rowMetrics.price = value; }
      }
      const vol = row.match(metricPatterns.volume);
      if (vol && Number.isFinite(rowMetrics.volume)) { const unit=(vol[2]||'').toLowerCase(); rowMetrics.volume *= /^(k|тыс)/.test(unit)?1e3:/^(m|млн)/.test(unit)?1e6:/^(b|млрд)/.test(unit)?1e9:1; }
      if (Object.keys(rowMetrics).length) bySymbol[key] = { symbol: rowSymbol, metrics: rowMetrics, row };
    }
    if (symbols.length === 1 && !bySymbol[normalizeObservedSymbol(symbols[0])]) bySymbol[normalizeObservedSymbol(symbols[0])] = { symbol: symbols[0], metrics: { ...metrics }, row: '' };
    return {
      symbols, prices, volumes, direction, outcome, metrics, bySymbol,
      rows: cleanRows,
      candidates: [symbols.length ? `Инструменты: ${symbols.join(', ')}` : '', prices.length ? `Числовые значения: ${prices.join(', ')}` : '', volumes.length ? `Объёмы: ${volumes.join(', ')}` : '', direction ? `Направление: ${direction}` : '', outcome ? `Результат: ${outcome}` : ''].filter(Boolean)
    };
  }

  function openMarkets(){
     const ws=state.workspace;
     state.activeTab='terminal';ws.panelAdd=true;ws.panelInspect=false;ws.libraryOpenCategory='Рынки';
     saveState();renderAll()
    };
function renderAnalysis(m) {
    const root=document.getElementById('tab-analysis'),ws=state.workspace;
    const d=ws.analysisDesk||={active:'mx_chart',cards:[],width:210};
    if(!window.TradixMarkets)return renderSources(m,root);
    if(!root.querySelector('.analysisDesk')){
      root.innerHTML='<div class="analysisDesk"><aside></aside><div class="divider"></div><section><div class="railHead"><button class="btn" aria-label="Панель инструментов">☰</button><strong></strong></div><div class="deskViews"></div><div class="legacyViews"></div></section></div>';
    }
    const desk=root.querySelector('.analysisDesk'),rail=desk.querySelector('aside'),views=desk.querySelector('.deskViews'),legacy=desk.querySelector('.legacyViews'),divider=desk.querySelector('.divider');
    const resize=()=>{
      desk.style.height=Math.max(240,innerHeight-desk.getBoundingClientRect().top-(document.getElementById('bottomBar')?.offsetHeight||0)-14)+'px';
      rail.style.width=Math.min(d.width,desk.clientWidth*.38)+'px';
      rail.hidden=divider.hidden=!!d.fold;
    };
    window.removeEventListener('resize',root.fitDesk);
    root.fitDesk=resize;window.addEventListener('resize',resize);resize();
    divider.onpointerdown=e=>divider.setPointerCapture(e.pointerId);
    divider.onpointermove=e=>{if(divider.hasPointerCapture(e.pointerId)){d.width=Math.max(125,e.clientX-desk.getBoundingClientRect().left);resize()}};
    divider.onpointerup=()=>saveState();
    desk.querySelector('.railHead button').onclick=()=>{d.fold=!d.fold;resize();saveState()};
    const items=[['mx_chart','График'],['pair','Два графика'],['mx_search','Поиск активов'],['mx_site','Браузер'],['legacy','Окна источников'],['mx_depth','Стакан · Heatmap'],['mx_flow','Лента · Footprint · Volume Profile'],['mx_value_CVD','CVD'],['mx_value_DELTA','Delta'],['mx_futures','Open Interest · Funding Rate'],['mx_liq','Ликвидации'],...TradixMarkets.widgets.filter(x=>!['mx_chart','mx_search','mx_site','mx_depth','mx_flow','mx_value_CVD','mx_value_DELTA','mx_futures','mx_liq'].includes(x.type)).map(x=>[x.type,x.title])];
    rail.replaceChildren();
    function show(id){
      TradixMarkets.stop();views.replaceChildren();d.active=id;
      legacy.hidden=id!=='legacy';views.hidden=!legacy.hidden;
      desk.querySelector('strong').textContent=items.find(x=>x[0]===id)?.[1]||'';
      for(const b of rail.children)b.classList.toggle('active',b.dataset.desk===id);
      if(!legacy.hidden){renderSources(m,legacy);saveState();return}
      for(const key of id==='pair'?['mx_chart','second']:[id]){
        if(!d.cards.some(x=>x.id===key))d.cards.push({id:key,type:key==='second'?'mx_chart':key});
        const el=document.createElement('div');el.className='mx';el.dataset.mx=key;views.append(el)
      }
      const count=d.cards.length;
      TradixMarkets.mount(views,d,ws,saveState,()=>{
        if(d.cards.length>count){const added=d.cards.pop();d.cards=d.cards.filter(x=>x.id!=='mx_chart');added.id='mx_chart';d.cards.push(added);show('mx_chart')}
        else if(document.fullscreenElement?.matches('.deskViews .mx')){const update=()=>{TradixMarkets.stop();for(const el of views.children)el.replaceChildren();TradixMarkets.mount(views,d,ws,saveState,update);saveState()};update()}else show(id)
      });saveState()
    }
    for(const [id,label] of items){
      const b=document.createElement('button');b.className='btn';b.dataset.desk=id;b.textContent=label;b.onclick=()=>show(id);rail.append(b)
    }
    const panel=document.createElement('button');panel.className='btn';panel.textContent='Добавить в панель…';panel.onclick=openMarkets;rail.append(panel);
    show(d.active)
  }
  function renderSources(m,container) {
    if(container.querySelector('#analysisWebviewPool')?.dataset.bound==='yes')return;
    const activeSiteId = ANALYSIS_SITES.some(s=>s.id===state.ui.analysisSite)?state.ui.analysisSite:'tv';
    state.ui.analysisSite=activeSiteId;
    state.ui.analysisSources = state.ui.analysisSources && typeof state.ui.analysisSources === 'object' ? state.ui.analysisSources : {};
    const currentUrl = state.ui.analysisSources[activeSiteId] || state.ui.analysisUrl || ANALYSIS_SITES[0].url;
    const isFs = !!state.ui.analysisFullscreen;

    container.innerHTML = `
      <div class="browser-shell analysis-terminal ${isFs ? 'webview-fullscreen' : ''}" id="browserShell">
        <div class="analysis-terminal-head">
          <div><div class="analysis-eyebrow">TRADIX / MARKET INTELLIGENCE</div><strong>Analysis Terminal</strong><span class="analysis-head-sub">Просмотр сайтов · рыночные данные доступны через «Рынки»</span></div>
          <div class="analysis-live-indicator" id="analysisTerminalStatus"><i></i><span>OBSERVER WAITING</span></div>
        </div>
        <div class="browser-tabs-bar">
          ${ANALYSIS_SITES.map(s => `
            <button class="browser-site-tab ${activeSiteId===s.id?'active':''}" data-site-id="${s.id}" data-site-url="${esc(state.ui.analysisSources[s.id] || s.url)}">
              <span>${s.ico}</span><span>${esc(s.name)}</span>
            </button>
          `).join('')}
          <div style="flex:1;"></div>
          <button class="btn btn-xs ${isFs?'btn-red':'btn-primary'}" id="btnBrowserFullscreen">
            ${isFs ? `${ICO.min} Свернуть` : `${ICO.max} Во весь экран`}
          </button>
        </div>
        <div class="browser-nav-bar">
          <button class="btn btn-xs" id="wvBack" title="Назад">${ICO.back}</button>
          <button class="btn btn-xs" id="wvFwd" title="Вперёд">${ICO.fwd}</button>
          <button class="btn btn-xs" id="wvReload" title="Обновить">${ICO.refresh}</button>
          <input type="text" class="input" id="wvUrlInput" value="${esc(currentUrl)}" placeholder="https://..." style="flex:1;padding:6px 10px;font-size:12.5px;">
          <button class="btn btn-xs btn-cyan" id="wvGo">Перейти</button>
        </div>
        <div class="browser-viewport">
          ${window.tmBridge && window.tmBridge.isElectron
            ? `<div id="analysisWebviewPool" class="analysis-webview-pool">${ANALYSIS_SITES.map(site => { const src = state.ui.analysisSources[site.id] || (site.id === activeSiteId ? currentUrl : ''); return `<webview id="analysisWebview-${site.id}" data-analysis-source="${site.id}" ${src ? `src="${esc(src)}"` : ''} class="analysis-source-view ${site.id===activeSiteId?'active':''}" allowpopups></webview>`; }).join('')}</div>`
            : `<div style="padding:40px;text-align:center;color:#a69cc4;">Встроенный браузер сайтов работает в приложении Electron (.exe).</div>`
          }
        </div>
        <section class="card analysis-observer-panel" id="analysisObserverPanel" style="padding:12px;"><label><input type="checkbox" id="poImport"> Pocket Option · импорт видимых закрытых сделок реального счёта (экспериментально, без пересчёта валюты)</label> <small id="poCount"></small>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <strong>Пассивный мониторинг</strong><span class="badge badge-amber" id="observerStatus">Ожидание страницы</span>
            <span class="text-muted" style="font-size:11px;">Только чтение видимого текста · без кликов и команд сайту</span>
            <div style="flex:1;"></div><button class="btn btn-xs" id="observerClear">Очистить блокнот</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-top:10px;">
            <div class="card" style="padding:8px;"><div class="text-muted" style="font-size:10px;">Снимки</div><strong id="observerCount">0</strong></div>
            <div class="card" style="padding:8px;"><div class="text-muted" style="font-size:10px;">Инструменты</div><strong id="observerSymbols">0</strong></div>
            <div class="card" style="padding:8px;"><div class="text-muted" style="font-size:10px;">Строки таблиц</div><strong id="observerRows">0</strong></div>
            <div class="card" style="padding:8px;"><div class="text-muted" style="font-size:10px;">Обновление</div><strong id="observerUpdated">—</strong></div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <label for="observerSourceScope" style="font-size:12px;color:var(--text-muted);">Источники</label><select id="observerSourceScope" class="input" style="min-width:145px;max-width:190px;"><option value="all">Все сайты</option><option value="current">Текущий сайт</option></select>
            <label for="observerSymbolSelect" style="font-size:12px;color:var(--text-muted);">Инструмент наблюдения</label>
            <select id="observerSymbolSelect" class="input" style="min-width:150px;max-width:240px;"><option value="">Все обнаруженные</option></select>
            <label for="observerRangeSelect" class="text-muted" style="font-size:11px;">Период</label><select id="observerRangeSelect" class="input" style="min-width:110px;max-width:150px;"><option value="1h">1 час</option><option value="24h">24 часа</option><option value="7d">7 дней</option><option value="30d">30 дней</option><option value="all">Всё время</option></select>
            <span id="observerSelectedStatus" class="text-muted" style="font-size:11px;">Выбери инструмент, который уже виден на сайте.</span>
          </div>
          <div class="analysis-watchlist-wrap"><div class="analysis-section-title"><span>Обнаруженные инструменты</span><small>ALL SOURCES</small></div><div id="analysisWatchlist" class="analysis-watchlist"><span class="ws-muted">Ожидание распознанных инструментов…</span></div><div id="analysisSourceHealth" class="analysis-source-health" aria-live="polite"></div></div>
          <div class="analysis-memory card" id="analysisMemory" style="padding:11px;margin-top:10px;">
            <div class="analysis-section-title"><span>Память сравнения</span><small>СОХРАНЯЕТСЯ ЛОКАЛЬНО</small></div>
            <div class="analysis-memory-toolbar">
              <button class="btn btn-xs btn-primary" id="analysisCompareAdd">+ Добавить выбранный инструмент</button>
              <input class="input" id="analysisCompareName" maxlength="48" placeholder="Название сравнения, например BTC vs ETH" />
              <button class="btn btn-xs" id="analysisCompareSave">Сохранить набор</button>
              <select class="input" id="analysisCompareLoad"><option value="">Мои сравнения…</option></select>
              <button class="btn btn-xs btn-red" id="analysisCompareClear">Очистить</button>
            </div>
            <div class="analysis-memory-hint" id="analysisCompareHint">Добавляй 2–4 инструмента: TRADIX сохранит их в памяти и покажет отдельные графики для быстрого сопоставления.</div>
            <div id="analysisCompareCards" class="analysis-compare-grid"><div class="ws-empty">Пока нет инструментов для сравнения.</div></div>
          </div>
          <div class="analysis-snapshot-panel card" id="analysisSnapshotPanel" style="padding:11px;margin-top:10px;">
            <div class="analysis-section-title"><span>Зафиксированные цены</span><small>PRICE MEMORY</small></div>
            <div class="analysis-memory-toolbar"><button class="btn btn-xs btn-primary" id="analysisSavePriceSnapshot">Зафиксировать текущую цену</button><span class="analysis-memory-hint" style="margin:0;">Снимок сохраняет цену, источник и время независимо от будущих котировок.</span></div>
            <div id="analysisPriceSnapshots" class="analysis-snapshots-list"><div class="ws-empty">Пока нет сохранённых ценовых снимков.</div></div>
          </div>
          <div class="analysis-quote-strip" id="analysisQuoteStrip">
            <div class="analysis-quote-tile"><span>ПОСЛЕДНЯЯ ЦЕНА</span><b id="analysisQuoteLast">—</b><small id="analysisQuoteSymbol">Нет выбранного инструмента</small></div>
            <div class="analysis-quote-tile"><span>ИЗМЕНЕНИЕ В ВЫБОРКЕ</span><b id="analysisQuoteChange">—</b><small>От первой точки к последней</small></div>
            <div class="analysis-quote-tile"><span>ДИАПАЗОН НАБЛЮДЕНИЙ</span><b id="analysisQuoteRange">—</b><small>Минимум / максимум</small></div>
            <div class="analysis-quote-tile"><span>ТОЧЕК В ВЫБОРКЕ</span><b id="analysisQuoteCount">0</b><small id="analysisQuoteAge">Ожидание данных</small></div>
          </div>
          <div class="card" style="padding:10px;margin-top:9px;">
            <div class="analysis-chart-heading"><b id="observerChartTitle">История наблюдаемой цены</b><strong id="observerChartValue">—</strong></div>
            <canvas id="observerMiniChart" style="width:100%;height:130px;display:block;margin-top:5px;" aria-label="Мини-график наблюдаемой цены"></canvas>
            <div class="text-muted" id="observerChartStatus" style="font-size:10px;">График появится, когда страница покажет распознаваемую цену.</div>
          </div>
          <div class="card" style="padding:10px;margin-top:9px;">
            <div class="analysis-section-title"><span>Статистика инструмента</span><small>OBSERVED DATA</small></div>
            <div id="observerAnalytics" class="ws-muted">Ожидание достаточного количества наблюдений.</div>
          </div>
          <div id="observerInsights" style="margin-top:9px;font-size:11.5px;color:var(--text-muted);"></div>
          <div id="observerLog" style="margin-top:9px;max-height:180px;overflow:auto;font-size:11.5px;color:var(--text-muted);white-space:pre-wrap;"></div>
        </section>
      </div>
    `;

    let activeSourceId = state.ui.analysisSite || 'tv';
    const getSourceView = (id = activeSourceId) => document.getElementById(`analysisWebview-${id}`);
    let wv = getSourceView(activeSourceId);
    const urlInp = document.getElementById('wvUrlInput');
    const poToggle = document.getElementById('poImport');
    if (poToggle) {
      poToggle.disabled=true;poToggle.title='Автозапись недоступна без разрешённого подключения Pocket Option. Используйте ручной журнал.';
      poToggle.checked=false;
      poToggle.onchange = () => { state.poEnabled = poToggle.checked; saveState(); };
    }
    const observerStatus = document.getElementById('observerStatus');
    const terminalStatus = document.getElementById('analysisTerminalStatus');
    const setTerminalStatus = (label, mode = 'waiting') => { if (!terminalStatus) return; terminalStatus.dataset.state = mode; const text = terminalStatus.querySelector('span'); if (text) text.textContent = label; };
    const observerLog = document.getElementById('observerLog');
    const observerInsights = document.getElementById('observerInsights');
    const observerCount = document.getElementById('observerCount');
    const observerSymbols = document.getElementById('observerSymbols');
    const observerRows = document.getElementById('observerRows');
    const observerUpdated = document.getElementById('observerUpdated');
    const observerSymbolSelect = document.getElementById('observerSymbolSelect');
    const observerMiniChart = document.getElementById('observerMiniChart');
    const observerChartValue = document.getElementById('observerChartValue');
    const observerChartTitle = document.getElementById('observerChartTitle');
    const observerChartStatus = document.getElementById('observerChartStatus');
    const observerAnalytics = document.getElementById('observerAnalytics');
    const observerWatchlist = document.getElementById('analysisWatchlist');
    const sourceViews = ANALYSIS_SITES.map(site => ({ site, view: getSourceView(site.id) })).filter(x => x.view);
    state.analysisMonitor = state.analysisMonitor || { observations: [], lastFingerprint: '' };
    state.analysisMonitor.observations = state.analysisMonitor.observations || [];
    state.analysisMonitor.selectedSymbol = state.analysisMonitor.selectedSymbol || '';
    state.analysisMonitor.range = state.analysisMonitor.range || 'all';
    state.analysisMonitor.sourceScope = state.analysisMonitor.sourceScope || 'all';
    state.analysisMonitor.comparisonSymbols = Array.isArray(state.analysisMonitor.comparisonSymbols) ? state.analysisMonitor.comparisonSymbols : [];
    state.analysisMonitor.comparisonSets = Array.isArray(state.analysisMonitor.comparisonSets) ? state.analysisMonitor.comparisonSets : [];
    state.analysisMonitor.activeComparisonSetId = state.analysisMonitor.activeComparisonSetId || '';
    state.analysisMonitor.priceSnapshots = Array.isArray(state.analysisMonitor.priceSnapshots) ? state.analysisMonitor.priceSnapshots : [];
    state.analysisMonitor.sourceHealth = state.analysisMonitor.sourceHealth && typeof state.analysisMonitor.sourceHealth === 'object' ? state.analysisMonitor.sourceHealth : {};
    if (analysisMonitorTimer) { clearInterval(analysisMonitorTimer); analysisMonitorTimer = null; }
    let observerRenderFingerprint = '';
    const fmtWatch = value => Number(value).toLocaleString('ru-RU', { maximumFractionDigits: 8 });
    const renderPriceSnapshots = () => {
      const root = document.getElementById('analysisPriceSnapshots');
      if (!root) return;
      const snapshots = (state.analysisMonitor.priceSnapshots || []).slice().sort((a,b) => Number(b.at)-Number(a.at));
      root.innerHTML = snapshots.length ? snapshots.slice(0,80).map(item => `<div class="analysis-snapshot-row"><div><b>${esc(item.symbol || 'Инструмент')}</b><small>${esc(item.site || item.host || 'Источник неизвестен')} · ${new Date(item.at).toLocaleString()}</small></div><strong>${fmtWatch(item.price)}</strong><button class="analysis-compare-remove" type="button" data-snapshot-remove="${esc(item.id)}" title="Удалить снимок">×</button></div>`).join('') : '<div class="ws-empty">Пока нет сохранённых ценовых снимков.</div>';
    };
    const renderObserverLog = () => {
      const items = state.analysisMonitor.observations || [];
      const activeHost = getActiveAnalysisHost();
      const sourceScope = state.analysisMonitor.sourceScope || 'all';
      const siteItems = items.filter(item => { const host = ((String(item.url || '').match(/^https?:\/\/[^/]+/i) || [''])[0]).toLowerCase(); return sourceScope !== 'current' || !activeHost || !host || host === activeHost; });
      const latest = siteItems[siteItems.length - 1];
      const rangeMs = ({'1h':3600000,'24h':86400000,'7d':604800000,'30d':2592000000})[state.analysisMonitor.range || 'all'];
      const selectedSymbol = normalizeObservedSymbol(state.analysisMonitor.selectedSymbol || '');
      const visibleItems = siteItems.filter(x => (!rangeMs || x.at >= Date.now()-rangeMs) && (!selectedSymbol || (x.parsed?.symbols || []).some(sym => observedSymbolMatches(sym, selectedSymbol))));
      if (observerLog) observerLog.textContent = visibleItems.length ? visibleItems.slice(-30).reverse().map(x => `[${new Date(x.at).toLocaleString()}] ${x.site}\n${(x.insights || []).join(' · ') || x.text}`).join('\n\n') : 'Нет наблюдений для выбранного инструмента и периода.';
      const found = [...new Set(siteItems.flatMap(x => x.parsed?.symbols || []))].slice(-80);
      if (observerCount) observerCount.textContent = String(siteItems.length);
      if (observerSymbols) observerSymbols.textContent = String(found.length);
      if (observerRows) observerRows.textContent = String(latest?.parsed?.rows?.length || 0);
      if (observerUpdated) observerUpdated.textContent = latest ? new Date(latest.at).toLocaleTimeString() : '—';
      if (observerInsights) observerInsights.textContent = latest ? `${latest.site || 'Сайт'} · ${((latest.insights || []).join('  •  ') || 'Изменения текста обнаружены, структурированные показатели пока не распознаны.')}` : 'Ожидание видимых данных.';
      const sourceScopeSelect = document.getElementById('observerSourceScope');
      if (sourceScopeSelect) sourceScopeSelect.value = sourceScope;
      const selectedStillVisible = !state.analysisMonitor.selectedSymbol || found.some(symbol => observedSymbolMatches(symbol, state.analysisMonitor.selectedSymbol));
      if (!selectedStillVisible) { state.analysisMonitor.selectedSymbol = latest?.parsed?.symbols?.[0] || ''; saveState(); }
      if (!state.analysisMonitor.selectedSymbol && latest?.parsed?.symbols?.length) state.analysisMonitor.selectedSymbol = latest.parsed.symbols[0];
      if (observerSymbolSelect) {
        const current = state.analysisMonitor.selectedSymbol || '';
        observerSymbolSelect.innerHTML = '<option value="">Все обнаруженные</option>' + found.map(sym => `<option value="${esc(sym)}" ${sym===current?'selected':''}>${esc(sym)}</option>`).join('');
        if (current && !found.includes(current)) observerSymbolSelect.value = current;
      }
      const healthRoot = document.getElementById('analysisSourceHealth');
      if (healthRoot) {
        const now = Date.now();
        healthRoot.innerHTML = sourceViews.map(({site,view}) => {
          const health = state.analysisMonitor.sourceHealth[site.id];
          const opened = !!(view.getAttribute("src"));
          const age = health?.checkedAt ? Math.max(0, Math.round((now-health.checkedAt)/1000)) : null;
          const stale = age === null || age > 15 || health?.status !== 'live';
          const label = !opened ? 'Не открывался' : !health ? 'Ожидание данных' : stale ? `Нет свежих данных · ${age ?? '—'}с` : `Обновляется · ${age}с`;
          return `<span class="analysis-source-health-item ${stale?'is-stale':'is-live'}"><i></i><b>${esc(site.name)}</b><small>${label}</small></span>`;
        }).join('');
      }
      if (observerWatchlist) {
        const watchRows = found.map(symbol => {
          const symbolItems = siteItems.filter(item => (item.parsed?.symbols || []).some(value => observedSymbolMatches(value, symbol)));
          const symbolSeries = getObservedWindowSeries(symbol, 'price', 500, state.analysisMonitor.range || 'all');
          const last = symbolSeries[symbolSeries.length - 1];
          const previous = symbolSeries.length > 1 ? symbolSeries[symbolSeries.length - 2] : null;
          const delta = last && previous ? ((last.value / previous.value) - 1) * 100 : null;
          return `<button type="button" class="analysis-watch-item ${state.analysisMonitor.selectedSymbol===symbol?'active':''}" data-analysis-symbol="${esc(symbol)}"><span class="analysis-watch-symbol">${esc(symbol)}</span><span class="analysis-watch-meta"><b>${last ? fmtWatch(last.value) : '—'}</b><small>${symbolItems.length} наблюд.</small></span><span class="analysis-watch-change ${delta===null?'':delta>=0?'is-up':'is-down'}">${delta===null?'—':`${delta>=0?'+':''}${delta.toFixed(2)}%`}</span></button>`;
        });
        observerWatchlist.innerHTML = watchRows.length ? watchRows.join('') : '<span class="ws-muted">Инструменты появятся после распознавания видимого содержимого любого открытого сайта.</span>';
      }
      const selected = state.analysisMonitor.selectedSymbol || '';
      const series = getObservedWindowSeries(selected, 'price', 500, state.analysisMonitor.range || 'all');
      const analytics = calculateObservedAnalytics(series);
      const fmtObserved = v => v===null || !Number.isFinite(v) ? '—' : Number(v).toLocaleString('ru-RU',{maximumFractionDigits:8});
      const quoteLast = document.getElementById('analysisQuoteLast');
      const quoteSymbol = document.getElementById('analysisQuoteSymbol');
      const quoteChange = document.getElementById('analysisQuoteChange');
      const quoteRange = document.getElementById('analysisQuoteRange');
      const quoteCount = document.getElementById('analysisQuoteCount');
      const quoteAge = document.getElementById('analysisQuoteAge');
      if (quoteLast) quoteLast.textContent = analytics.count ? fmtObserved(analytics.last) : '—';
      if (quoteSymbol) quoteSymbol.textContent = selected || 'Все обнаруженные инструменты';
      if (quoteChange) { quoteChange.textContent = analytics.count > 1 ? `${analytics.change>=0?'+':''}${fmtObserved(analytics.change)} (${analytics.changePct===null?'—':analytics.changePct.toFixed(3)+'%'})` : '—'; quoteChange.className = analytics.count > 1 ? (analytics.change>=0?'is-up':'is-down') : ''; }
      if (quoteRange) quoteRange.textContent = analytics.count ? `${fmtObserved(analytics.min)} / ${fmtObserved(analytics.max)}` : '—';
      if (quoteCount) quoteCount.textContent = String(analytics.count);
      if (quoteAge) { const lastPoint=series[series.length-1]; quoteAge.textContent = lastPoint ? `Обновлено ${new Date(lastPoint.at).toLocaleTimeString()}` : 'Ожидание данных'; }
      if (observerAnalytics) observerAnalytics.innerHTML = analytics.count ? `<div class="ws-pair"><span>Изменение</span><b class="${analytics.change>=0?'text-green':'text-red'}">${analytics.change>=0?'+':''}${fmtObserved(analytics.change)} (${analytics.changePct===null?'—':analytics.changePct.toFixed(3)+'%'})</b></div><div class="ws-pair"><span>Мин. / макс.</span><b>${fmtObserved(analytics.min)} / ${fmtObserved(analytics.max)}</b></div><div class="ws-pair"><span>Среднее</span><b>${fmtObserved(analytics.average)}</b></div><div class="ws-pair"><span>Диапазон</span><b>${analytics.rangePct===null?'—':analytics.rangePct.toFixed(3)+'%'}</b></div><div class="ws-pair"><span>Колебания*</span><b>${analytics.volatilityPct===null?'—':analytics.volatilityPct.toFixed(3)+'%'}</b></div><div class="ws-pair"><span>Касания мин. / макс.*</span><b>${analytics.supportTouches} / ${analytics.resistanceTouches}</b></div><div class="ws-muted">${analytics.count} точек · ${analytics.trend}. *Статистика выборки, не прогноз.</div>` : 'Пока недостаточно распознанных цен для расчёта.';
      if (observerChartTitle) observerChartTitle.textContent = `История наблюдаемой цены${selected ? ' · '+selected : ''}`;
      if (observerChartValue) observerChartValue.textContent = series.length ? Number(series[series.length-1].value).toLocaleString('en-US',{maximumFractionDigits:8}) : '—';
      if (observerChartStatus) observerChartStatus.textContent = series.length ? `${series.length} распознанных точек · только данные видимой страницы` : 'Цена не распознана. График не использует внешние API.';
      const chartFingerprint = `${selected}|${series.length}|${series.length ? series[series.length - 1].at + ':' + series[series.length - 1].value : ''}`;
      if (chartFingerprint !== observerRenderFingerprint) { drawObserverLine(observerMiniChart, series, 'line'); observerRenderFingerprint = chartFingerprint; }
      renderComparisonMemory();
      renderPriceSnapshots();
      const rangeSelect = document.getElementById('observerRangeSelect');
      if (rangeSelect) rangeSelect.value = state.analysisMonitor.range || 'all';
      const selectedStatus = document.getElementById('observerSelectedStatus');
      if (selectedStatus) selectedStatus.textContent = selected ? 'Показаны наблюдения выбранного инструмента.' : 'Показаны все распознанные инструменты.';
    };
    const comparisonCards = document.getElementById('analysisCompareCards');
    const comparisonLoad = document.getElementById('analysisCompareLoad');
    const renderComparisonMemory = () => {
      const monitor = state.analysisMonitor;
      const symbols = (monitor.comparisonSymbols || []).slice(0, 6);
      if (comparisonLoad) {
        const active = monitor.activeComparisonSetId || '';
        comparisonLoad.innerHTML = '<option value="">Мои сравнения…</option>' + (monitor.comparisonSets || []).map(set => `<option value="${esc(set.id)}" ${set.id===active?'selected':''}>${esc(set.name)}</option>`).join('');
      }
      if (!comparisonCards) return;
      comparisonCards.innerHTML = symbols.length ? symbols.map((symbol, index) => {
        const series = getObservedWindowSeries(symbol, 'price', 500, monitor.range || 'all');
        const last = series[series.length - 1];
        const first = series[0];
        const change = first && last && first.value !== 0 ? (last.value / first.value - 1) * 100 : null;
        const canvasId = `analysisCompareChart${index}`;
        return `<article class="analysis-compare-card"><div class="analysis-compare-head"><b>${esc(symbol)}</b><button type="button" class="analysis-compare-remove" data-compare-remove="${esc(symbol)}" title="Убрать из сравнения">×</button></div><strong class="analysis-compare-price">${last ? fmtWatch(last.value) : 'Нет данных'}</strong><span class="analysis-compare-change ${change===null?'':change>=0?'is-up':'is-down'}">${change===null?'Недостаточно точек':`${change>=0?'+':''}${change.toFixed(3)}% за выбранный период`}</span><canvas id="${canvasId}" class="analysis-compare-chart" aria-label="График ${esc(symbol)}"></canvas><small>${series.length} наблюдений · ${last ? new Date(last.at).toLocaleTimeString() : 'ожидание данных'}</small></article>`;
      }).join('') : '<div class="ws-empty">Добавь инструмент из списка выше. Наборы сравнений можно сохранить и открыть позже.</div>';
      symbols.forEach((symbol, index) => {
        const canvas = document.getElementById(`analysisCompareChart${index}`);
        const series = getObservedWindowSeries(symbol, 'price', 500, monitor.range || 'all');
        drawObserverLine(canvas, series, 'line');
      });
      const hint = document.getElementById('analysisCompareHint');
      if (hint) hint.textContent = symbols.length ? `${symbols.length} инструмент(а) в сравнении. История и состав набора сохраняются между запусками TRADIX.` : 'Добавляй 2–4 инструмента: TRADIX сохранит их в памяти и покажет отдельные графики для быстрого сопоставления.';
    };
    document.getElementById('analysisCompareAdd')?.addEventListener('click', () => {
      const symbol = normalizeObservedSymbol(state.analysisMonitor.selectedSymbol || '');
      if (!symbol) { showToast('Сначала выбери обнаруженный инструмент.', 'amber'); return; }
      const list = state.analysisMonitor.comparisonSymbols;
      if (list.includes(symbol)) { showToast('Этот инструмент уже в сравнении.', 'amber'); return; }
      if (list.length >= 6) { showToast('В одном сравнении максимум 6 инструментов.', 'amber'); return; }
      list.push(symbol); state.analysisMonitor.activeComparisonSetId = ''; saveState(); renderComparisonMemory();
    });
    document.getElementById('analysisCompareSave')?.addEventListener('click', () => {
      const symbols = state.analysisMonitor.comparisonSymbols || [];
      if (symbols.length < 2) { showToast('Для набора нужно минимум два инструмента.', 'amber'); return; }
      const name = (document.getElementById('analysisCompareName')?.value || '').trim() || symbols.join(' / ');
      const set = { id: `cmp_${Date.now()}_${Math.random().toString(36).slice(2,7)}`, name: name.slice(0,48), symbols: [...symbols], range: state.analysisMonitor.range || 'all', savedAt: Date.now() };
      state.analysisMonitor.comparisonSets = [...(state.analysisMonitor.comparisonSets || []).filter(x => x.name !== set.name), set].slice(-30);
      state.analysisMonitor.activeComparisonSetId = set.id; saveState(); renderComparisonMemory(); showToast('Набор сравнения сохранён.', 'green');
    });
    comparisonLoad?.addEventListener('change', e => {
      const set = (state.analysisMonitor.comparisonSets || []).find(x => x.id === e.target.value);
      if (!set) return;
      state.analysisMonitor.comparisonSymbols = [...(set.symbols || [])].slice(0,6); state.analysisMonitor.activeComparisonSetId = set.id; state.analysisMonitor.range = set.range || state.analysisMonitor.range || 'all'; saveState(); renderComparisonMemory();
    });
    comparisonCards?.addEventListener('click', e => {
      const remove = e.target.closest('[data-compare-remove]'); if (!remove) return;
      state.analysisMonitor.comparisonSymbols = (state.analysisMonitor.comparisonSymbols || []).filter(x => x !== remove.dataset.compareRemove);
      state.analysisMonitor.activeComparisonSetId = ''; saveState(); renderComparisonMemory();
    });
    document.getElementById('analysisCompareClear')?.addEventListener('click', () => {
      state.analysisMonitor.comparisonSymbols = []; state.analysisMonitor.activeComparisonSetId = ''; saveState(); renderComparisonMemory();
    });
    document.getElementById('analysisSavePriceSnapshot')?.addEventListener('click', () => {
      const symbol = normalizeObservedSymbol(state.analysisMonitor.selectedSymbol || '');
      if (!symbol) { showToast('Сначала выбери инструмент с распознанной ценой.', 'amber'); return; }
      const series = getObservedWindowSeries(symbol, 'price', 500, 'all');
      const point = series[series.length - 1];
      if (!point || !Number.isFinite(Number(point.value))) { showToast('Для этого инструмента пока нет распознанной цены.', 'amber'); return; }
      const source = getLatestObservedItem(symbol, { ignoreHost: true });
      const url = source?.url || state.ui.analysisUrl || '';
      const host = ((String(url).match(/^https?:\/\/[^/]+/i) || [''])[0]).toLowerCase();
      state.analysisMonitor.priceSnapshots = [...(state.analysisMonitor.priceSnapshots || []), { id: `px_${Date.now()}_${Math.random().toString(36).slice(2,7)}`, symbol, price: Number(point.value), at: Number(point.at) || Date.now(), url, host, site: source?.site || host || 'Analysis' }].slice(-500);
      saveState(); renderPriceSnapshots(); showToast(`Цена ${symbol} зафиксирована.`, 'green');
    });
    document.getElementById('analysisPriceSnapshots')?.addEventListener('click', e => {
      const remove = e.target.closest('[data-snapshot-remove]'); if (!remove) return;
      state.analysisMonitor.priceSnapshots = (state.analysisMonitor.priceSnapshots || []).filter(item => item.id !== remove.dataset.snapshotRemove);
      saveState(); renderPriceSnapshots();
    });
    renderComparisonMemory();
    renderPriceSnapshots();
    renderObserverLog();
    document.getElementById('observerSourceScope')?.addEventListener('change', e => { state.analysisMonitor.sourceScope = e.target.value === 'current' ? 'current' : 'all'; saveState(); renderObserverLog(); const root = document.getElementById('tab-workspace'); if (root && state.activeTab === 'workspace') renderWorkspace(computeModel()); });
    document.getElementById('observerRangeSelect')?.addEventListener('change', e => { state.analysisMonitor.range = e.target.value || 'all'; saveState(); renderObserverLog(); const workspaceRoot = document.getElementById('tab-workspace'); if (workspaceRoot && state.activeTab === 'workspace') renderWorkspace(computeModel()); });
    observerSymbolSelect?.addEventListener('change', e => { state.analysisMonitor.selectedSymbol = e.target.value || '';  const activeLayout = getWorkspaceLayout(); if (state.analysisMonitor.selectedSymbol) activeLayout.symbol = state.analysisMonitor.selectedSymbol; saveState(); renderObserverLog(); const workspaceRoot = document.getElementById('tab-workspace'); if (workspaceRoot && state.activeTab === 'workspace') renderWorkspace(computeModel()); });
    observerWatchlist?.addEventListener('click', e => { const button = e.target.closest('[data-analysis-symbol]'); if (!button) return; state.analysisMonitor.selectedSymbol = button.dataset.analysisSymbol || ''; const activeLayout = getWorkspaceLayout(); if (state.analysisMonitor.selectedSymbol) activeLayout.symbol = state.analysisMonitor.selectedSymbol; saveState(); renderObserverLog(); });
    document.getElementById('observerClear')?.addEventListener('click', () => {
      state.analysisMonitor.observations = []; state.analysisMonitor.lastFingerprint = ''; saveState(); renderObserverLog();
    });

    if (!sourceViews.length) setTerminalStatus('ELECTRON BROWSER REQUIRED', 'blocked');
    const observerLocks = new WeakSet();
    const refreshSourceHealthUI = () => {
      const root=document.getElementById('analysisSourceHealth'); if(!root) return;
      const now=Date.now();
      root.innerHTML=sourceViews.map(({site,view})=>{
        const h=state.analysisMonitor.sourceHealth[site.id];
        const opened=!!(view.getAttribute("src"));
        const age=h?.checkedAt?Math.max(0,Math.floor((now-h.checkedAt)/1000)):null;
        const live=opened && h?.status==='live' && age!==null && age<=15;
        const label=!opened?'Не открывался':!h?'Ожидание данных':live?`Обновляется · ${age}с`:`Устарело / недоступно · ${age??'—'}с`;
        return `<span class="analysis-source-health-item ${live?'is-live':'is-stale'}"><i></i><b>${esc(site.name)}</b><small>${label}</small></span>`;
      }).join('');
    };
    const updateActiveView = (id, url) => {
      activeSourceId = id;
      state.ui.analysisSite = id;
      state.ui.analysisUrl = url || state.ui.analysisSources[id] || '';
      wv = getSourceView(id);
      sourceViews.forEach(({site,view}) => {view.classList.toggle('active',site.id===id);view.style.visibility=site.id===id?'visible':'hidden'});
      container.querySelectorAll('.browser-site-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.siteId === id));
      if (urlInp) urlInp.value = state.ui.analysisUrl;
      const statusText = document.getElementById('analysisTerminalStatus');
      if(statusText)statusText.querySelector('span').textContent='Просмотр · '+id.toUpperCase();
      saveState();
    };
    const observeSource = async (sourceView, siteId) => {
      if (!sourceView?.isConnected || observerLocks.has(sourceView)) return;
      if(sourceView.dataset.ready!=='1')return;
      const currentSrc = sourceView.getURL?.() || '';
      if (!/^https?:\/\//i.test(currentSrc)) return;
      // Third-party pages remain available for ordinary browsing.
      if(!['localhost','127.0.0.1'].includes(new URL(currentSrc).hostname))return;
      observerLocks.add(sourceView);
      try {
        const snapshot = await sourceView.executeJavaScript('('+readViewport.toString()+')()');
        if (!sourceView.isConnected || sourceView.getURL()!==currentSrc) return;
        if (!snapshot || (!snapshot.text && !snapshot.semantic)) { state.analysisMonitor.sourceHealth[siteId]={status:'no_data',checkedAt:Date.now(),url:currentSrc}; if(state.activeTab==='analysis') renderObserverLog(); return; }
        state.analysisMonitor.sourceHealth[siteId]={status:'live',checkedAt:Date.now(),url:snapshot.url,title:snapshot.title||siteId};
        if (siteId==='po' && state.poEnabled && /^https:\/\/(?:[a-z0-9-]+\.)*pocketoption\.com\//i.test(currentSrc)) {
          const n=TradixCore.ingest(state,snapshot.deals || [],addEntryToDay,Date.now());
          const label=document.getElementById('poCount');
          if(label) label.textContent='Импортировано всего: '+state.pocketImported.length+' · строк таблиц: '+(snapshot.deals || []).length;
          if(n) { saveState(); showToast('Pocket Option · добавлено: '+n,'green'); }
        }
        const pages=state.analysisMonitor.pages ||= {};
        const oldPage=pages[siteId];
        pages[siteId]={text:snapshot.text,rows:snapshot.rows,at:Date.now(),url:snapshot.url};
        if (!oldPage || oldPage.text!==snapshot.text || oldPage.url!==snapshot.url || JSON.stringify(oldPage.rows)!==JSON.stringify(snapshot.rows)) saveState();
        const normalized=[snapshot.text||'',snapshot.semantic||''].join(' ').replace(/\s+/g,' ').trim();
        const parsed=parseVisibleMarketData(normalized,snapshot.rows||[]);
        const fingerprint=[normalized.slice(0,3500),parsed.rows.join('|')].join('::');
        const previous=(state.analysisMonitor.observations||[]).findLast?.(x=>x.sourceId===siteId) || [...(state.analysisMonitor.observations||[])].reverse().find(x=>x.sourceId===siteId);
        if (fingerprint !== (previous?.fingerprint || '')) {
          state.analysisMonitor.observations.push({at:Date.now(),sourceId:siteId,site:snapshot.title||snapshot.url,url:snapshot.url,fingerprint,text:normalized.slice(0,1600),parsed,insights:parsed.candidates,visibleRows:parsed.rows.length,canvasCount:snapshot.canvases||0,tableCount:snapshot.tables||0});
          if(state.analysisMonitor.observations.length>2400) state.analysisMonitor.observations.splice(0,state.analysisMonitor.observations.length-2400);
          saveState();
          if (state.activeTab==='analysis') renderObserverLog();
        }
        if (siteId===activeSourceId && observerStatus) { observerStatus.className='badge badge-green'; observerStatus.textContent=`${sourceViews.length} источников · ${parsed.rows.length} строк · обновлено ${new Date().toLocaleTimeString()}`; }
        if (siteId===activeSourceId) setTerminalStatus('OBSERVER ACTIVE', 'active');
        if (state.activeTab==='analysis') { const healthRoot=document.getElementById('analysisSourceHealth'); if(healthRoot) { const age=0; const chip=healthRoot.querySelectorAll('.analysis-source-health-item'); const idx=ANALYSIS_SITES.findIndex(x=>x.id===siteId); if(chip[idx]) { chip[idx].classList.remove('is-stale'); chip[idx].classList.add('is-live'); const small=chip[idx].querySelector('small'); if(small) small.textContent='Обновляется · 0с'; } } }
      } catch (_) {
        if (siteId===activeSourceId && observerStatus) { observerStatus.className='badge badge-amber'; observerStatus.textContent='Источник ограничивает чтение видимого содержимого'; }
        state.analysisMonitor.sourceHealth[siteId]={status:'blocked',checkedAt:Date.now(),url:currentSrc};
        if (siteId===activeSourceId) setTerminalStatus('PAGE READ BLOCKED', 'blocked');
      } finally { observerLocks.delete(sourceView); }
    };
    const bindSource = ({site,view}) => {
      view.addEventListener('dom-ready',()=>{
       view.dataset.ready='1';
       try{view.setZoomFactor(1)}catch(e){window.TDLog?.error('browser',e)}
       if(site.id===activeSourceId)setTerminalStatus('Просмотр · '+site.name,'active')
      });
      view.addEventListener('did-fail-load',e=>{
       if(e.isMainFrame&&e.errorCode!==-3){
        window.TDLog?.error('browser',site.id+' '+e.errorDescription);
        if(site.id===activeSourceId)setTerminalStatus(e.errorDescription,'blocked')
       }
      });
      if (view.dataset.observerBound === '1') return;
      view.dataset.observerBound='1';
      view.addEventListener('did-navigate', e => {
        if(!/^https?:/.test(e.url))return;
        state.ui.analysisSources[site.id]=e.url;
        if(site.id===activeSourceId){state.ui.analysisUrl=e.url;if(urlInp)urlInp.value=e.url;}
        saveState();
      });
      view.addEventListener('did-navigate-in-page', e => { if(e.isMainFrame&&/^https?:/.test(e.url)){state.ui.analysisSources[site.id]=e.url;if(site.id===activeSourceId){state.ui.analysisUrl=e.url;if(urlInp)urlInp.value=e.url;}saveState();} });
      view.addEventListener('did-finish-load', () => observeSource(view,site.id));
      view.addEventListener('dom-ready', () => observeSource(view,site.id));
      view.addEventListener('did-start-loading', () => { if(site.id===activeSourceId && observerStatus){observerStatus.className='badge badge-amber';observerStatus.textContent='Страница загружается';} });
    };
    sourceViews.forEach(bindSource);
    sourceViews.forEach(({site,view}) => { if(view.getAttribute("src")) observeSource(view,site.id); });
    analysisMonitorTimer=setInterval(() => {
      sourceViews.forEach(({site,view}) => { if(view.getAttribute("src")) observeSource(view,site.id); });
      refreshSourceHealthUI();
      document.querySelectorAll('[data-live-viewport]').forEach(el=>{
        const expanded=Array.from(el.querySelectorAll('details'),d=>[d.open,d.lastElementChild.scrollTop]);
        el.innerHTML=viewportHTML();
        el.querySelectorAll('details').forEach((d,i)=>{if(expanded[i]){d.open=expanded[i][0];d.lastElementChild.scrollTop=expanded[i][1];}});
      });
    }, 5000);
    refreshSourceHealthUI();
    updateActiveView(activeSourceId,currentUrl);

    container.querySelectorAll('.browser-site-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const id=btn.dataset.siteId;
        const site=ANALYSIS_SITES.find(x=>x.id===id);
        const view=getSourceView(id);
        if(!view) return;
        updateActiveView(id,state.ui.analysisSources[id] || site?.url || '');
        if(!view.getAttribute("src")) {
          const target=state.ui.analysisSources[id] || site?.url;
          if(target) view.setAttribute('src',target);
        }
        if(view.getAttribute("src")) observeSource(view,id);
      });
    });

    document.getElementById('btnBrowserFullscreen').addEventListener('click', () => {
      state.ui.analysisFullscreen = !state.ui.analysisFullscreen;
      saveState();
      const shell = document.getElementById('browserShell');
      const fsBtn = document.getElementById('btnBrowserFullscreen');
      if (shell) shell.classList.toggle('webview-fullscreen', state.ui.analysisFullscreen);
      if (fsBtn) {
        fsBtn.className = 'btn btn-xs ' + (state.ui.analysisFullscreen ? 'btn-red' : 'btn-primary');
        fsBtn.innerHTML = state.ui.analysisFullscreen ? `${ICO.min} Свернуть` : `${ICO.max} Во весь экран`;
      }
    });

    const pool=document.getElementById('analysisWebviewPool');
    if(pool)pool.dataset.bound='yes';
    document.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&state.activeTab==='analysis'&&state.ui.analysisFullscreen)document.getElementById('btnBrowserFullscreen')?.click()
    });
    document.getElementById('wvBack')?.addEventListener('click', () => { const v=getSourceView(activeSourceId); if(v?.dataset.ready==='1' && v.canGoBack()) v.goBack(); });
    document.getElementById('wvFwd')?.addEventListener('click', () => { const v=getSourceView(activeSourceId); if(v?.dataset.ready==='1' && v.canGoForward()) v.goForward(); });
    document.getElementById('wvReload')?.addEventListener('click', () => { const v=getSourceView(activeSourceId); if(v?.dataset.ready==='1')v.reload();else if(v?.src)v.setAttribute('src',v.src); });
    const goUrl = () => {
      let u = (urlInp?.value || '').trim();
      if (!u) return;
      if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
      try{const parsed=new URL(u);if(parsed.username||parsed.password)throw Error();u=parsed.href}catch{setTerminalStatus('Некорректный адрес','blocked');return}
      state.ui.analysisUrl = u;
      state.ui.analysisSources[activeSourceId] = u;
      saveState();
      const v=getSourceView(activeSourceId); if(v) v.setAttribute('src',u);
    };
    document.getElementById('wvGo')?.addEventListener('click', goUrl);
    urlInp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') goUrl(); });
  }

  // ==================== TAB: AI-АНАЛИТИК (ЖИВОЙ ЧАТ С GEMINI) ====================
  function buildJournalAiSummary(m) {
    const st = computeStatsBreakdowns(m, { period: 'Всё время' });
    const recent = m.flatRows.slice(-30).map(r =>
      `${r.date} ${r.entryTime||''} | ${r.asset||'—'} | ${r.direction||'—'} | Ставка:${r.stake} | Итог:${r.result} (${r.pnl>=0?'+':''}${r.pnl}) | Причина:${r.reason||'—'} | Эмоция:${r.emotion||'—'} | Наруш.правило:${r.violatedRule||0}${r.note ? ' | Заметка:' + r.note : ''}`
    ).join('\n');
    return [
      `Режим: ${(state.ui.journalMode||'pj').toUpperCase()}`,
      `Начальный баланс: $${m.initBal}, Текущий баланс: $${m.runningBal}, Чистый PnL: $${m.cumProfit}`,
      `Сделок: ${m.totalDealsWithResult} (Плюсов: ${m.totalWins}, Минусов: ${m.totalLosses}, Винрейт: ${(m.winrate*100).toFixed(1)}%)`,
      `Profit Factor: ${st.profitFactor.toFixed(2)}, Expectancy: $${st.ev.toFixed(2)}, Дисциплина: ${(st.disciplinePct*100).toFixed(1)}%, Макс. просадка: ${(m.maxDrawdownPct*100).toFixed(1)}%`,
      `Правила трейдера: ${state.rules.map((r,i)=>`${i+1}) ${r}`).join('; ')}`,
      `Последние сделки (до 30):\n${recent || 'Сделок пока нет'}`
    ].join('\n\n');
  }

  function renderAiMarkdown(txt) {
    let s = esc(txt || '');
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.08);padding:1px 5px;border-radius:4px;">$1</code>');
    s = s.replace(/^###\s+(.+)$/gm, '<div style="font-weight:700;font-size:13.5px;margin:8px 0 4px;color:var(--accent-light);">$1</div>');
    s = s.replace(/^##\s+(.+)$/gm, '<div style="font-weight:800;font-size:14.5px;margin:10px 0 4px;color:var(--accent-light);">$1</div>');
    s = s.replace(/^[\-\*]\s+(.+)$/gm, '<div style="padding-left:10px;">• $1</div>');
    return s;
  }

  function renderAiAnalyst(m) {
    const container = document.getElementById('tab-ai');
    if (!state.ai) state.ai = { apiKey: '', model: 'gemini-flash-latest', webSearch: true, history: [] };
    if (!state.ai.model || state.ai.model.startsWith('gpt-') || state.ai.model.startsWith('gemini-2.0') || state.ai.model.startsWith('gemini-1.')) {
      state.ai.model = 'gemini-flash-latest';
    }
    const st = computeStatsBreakdowns(m, { period: 'Всё время' });
    const hasKey = !!(state.ai.apiKey || '').trim();

    container.innerHTML = `
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap;gap:10px;">
          <div class="flex-row" style="gap:10px;flex-wrap:wrap;">
            <div class="card-title"><span class="card-title-dot" style="background:var(--cyan);"></span>AI-Аналитик Gemini</div>
            <span class="badge ${hasKey ? 'badge-green' : 'badge-amber'}">${hasKey ? esc(state.ai.model) + (state.ai.webSearch !== false ? ' + Поиск' : '') : 'Ключ не указан'}</span>
            <span class="badge badge-muted">PF ${st.profitFactor.toFixed(2)}</span>
            <span class="badge badge-muted">EV ${fmtMoney(st.ev)}</span>
            <span class="badge badge-muted">Дисциплина ${fmtPct(st.disciplinePct)}</span>
          </div>
          <div class="flex-row" style="gap:6px;flex-wrap:wrap;">
            <button class="btn btn-xs ai-quick-q" data-q="Разбери мои последние сделки и скажи, где я теряю деньги.">Разбор сделок</button>
            <button class="btn btn-xs ai-quick-q" data-q="Проверь, есть ли в моей торговле признаки тильта или нарушения правил.">Проверка на тильт</button>
            <button class="btn btn-xs" id="btnAiGoSettings">${ICO.gear} Настройки AI</button>
            <button class="btn btn-xs btn-red" id="btnClearAiChat">${ICO.trash} Новый диалог</button>
          </div>
        </div>

        ${!hasKey ? `
          <div class="mb-3" style="padding:12px 14px;border-radius:12px;background:rgba(245,158,11,0.1);border:1px solid var(--amber-border);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <span style="font-size:12.5px;">Чтобы общаться с Gemini, укажите ваш API-ключ в разделе «Настройки».</span>
            <button class="btn btn-xs btn-primary" id="btnAiGoSettingsWarn">Открыть настройки</button>
          </div>
        ` : ''}

        <div class="ai-chat-box mb-3" id="aiChatBox" style="min-height:420px;max-height:58vh;">
          ${state.ai.history.length ? state.ai.history.map(msg => `
            <div class="ai-msg ${msg.role === 'user' ? 'user' : 'assistant'}">${msg.role === 'user' ? esc(msg.content) : renderAiMarkdown(msg.content)}</div>
          `).join('') : `<div class="ai-msg assistant">Спрашивайте что угодно: можно обсудить торговую стратегию, новости рынка (через поиск Google), психологию, риск-менеджмент или попросить разобрать ваши сделки из журнала.</div>`}
        </div>

        <div class="flex-row" style="gap:8px;align-items:flex-end;">
          <textarea id="aiUserInput" class="textarea" rows="2" placeholder="Напишите сообщение... (Enter — отправить, Shift+Enter — перенос строки)" style="flex:1;resize:vertical;"></textarea>
          <button class="btn btn-primary" id="btnSendAi" style="height:44px;">Отправить</button>
        </div>
      </div>
    `;

    const chatBox = document.getElementById('aiChatBox');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;

    const goSet = () => { state.activeTab = 'settings'; saveState(); renderAll(); };
    document.getElementById('btnAiGoSettings')?.addEventListener('click', goSet);
    document.getElementById('btnAiGoSettingsWarn')?.addEventListener('click', goSet);

    document.getElementById('btnClearAiChat').addEventListener('click', () => {
      state.ai.history = [];
      saveState();
      renderAiAnalyst(computeModel());
    });

    const askAi = async (questionText) => {
      const q = (questionText || '').trim();
      if (!q) return;
      const key = (state.ai.apiKey || '').trim();
      const model = state.ai.model || 'gemini-flash-latest';
      if (!key) {
        showToast('Укажите Gemini API ключ в Настройках', 'amber');
        return;
      }
      state.ai.history.push({ role: 'user', content: q });
      saveState();
      renderAiAnalyst(computeModel());

      const box = document.getElementById('aiChatBox');
      const loadingEl = document.createElement('div');
      loadingEl.className = 'ai-msg assistant';
      loadingEl.textContent = 'Думаю...';
      box?.appendChild(loadingEl);
      if (box) box.scrollTop = box.scrollHeight;

      try {
        const sysPrompt = [
          'Ты умный, живой AI-ассистент и торговый аналитик внутри приложения TRADIX.',
          'Отвечай естественно на русском языке, именно на запрос пользователя — как в живом диалоге.',
          'Можно обсуждать любые темы: стратегии, рынок, психологию, математику, настройки или конкретные сделки.',
          'Ниже приведены актуальные данные из торгового журнала пользователя. Обращайся к ним только тогда, когда вопрос касается его торговли, статистики, баланса или сделок; не пересказывай их без повода.',
          '',
          buildJournalAiSummary(computeModel())
        ].join('\n');

        const rawHist = state.ai.history
          .filter(m => !String(m.content || '').startsWith('Ошибка Gemini API:') && String(m.content || '').trim())
          .slice(-20);

        const contents = [];
        for (const msg of rawHist) {
          const role = msg.role === 'user' ? 'user' : 'model';
          if (contents.length === 0 && role !== 'user') continue;
          if (contents.length > 0 && contents[contents.length - 1].role === role) {
            contents[contents.length - 1].parts[0].text += '\n\n' + msg.content;
          } else {
            contents.push({ role, parts: [{ text: msg.content }] });
          }
        }
        if (contents.length === 0) {
          contents.push({ role: 'user', parts: [{ text: q }] });
        }

        const useWeb = state.ai.webSearch !== false;
        const makePayload = (withWeb) => {
          const p = {
            systemInstruction: { parts: [{ text: sysPrompt }] },
            contents,
            generationConfig: { temperature: 0.7 }
          };
          if (withWeb) p.tools = [{ google_search: {} }];
          return p;
        };

        const callModel = async (mdl, pl) => {
          if (window.tmBridge && window.tmBridge.askGemini) {
            return await window.tmBridge.askGemini({ apiKey: key, model: mdl, payload: pl });
          }
          const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(mdl)}:generateContent`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-goog-api-key': key },
            body: JSON.stringify(pl)
          });
          const data = await resp.json();
          return { ok: resp.ok, status: resp.status, data };
        };

        let res = await callModel(model, makePayload(useWeb));
        const errTxt = () => String(res?.data?.error?.message || res?.error || '');
        if (!res.ok && useWeb && /tool|google_search|search|quota|limit|429/i.test(errTxt() + ' ' + res.status)) {
          res = await callModel(model, makePayload(false));
        }
        if (!res.ok && /no longer available|not found|not supported|quota|limit|exceeded|429/i.test(errTxt() + ' ' + res.status)) {
          for (const fb of ['gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-flash-latest']) {
            if (fb === model) continue;
            res = await callModel(fb, makePayload(false));
            if (res.ok) { state.ai.model = fb; break; }
          }
        }
        if (!res.ok) {
          const msg = errTxt() || ('HTTP ' + res.status);
          if (/quota|exceeded|rate|429/i.test(msg + ' ' + res.status)) {
            throw new Error(msg + '\n\nПодсказка: Google AI Studio исчерпал бесплатную квоту для этого ключа/проекта (или стоит лимит 0). Проверьте лимиты на https://ai.dev/rate-limit, отключите «Поиск в Google» в Настройках или подключите биллинг/новый ключ.');
          }
          throw new Error(msg);
        }
        const cand = res.data?.candidates?.[0];
        let answer = cand?.content?.parts?.map(p => p.text || '').join('') || 'Пустой ответ от Gemini.';
        const chunks = cand?.groundingMetadata?.groundingChunks || [];
        const srcList = chunks.map(c => c.web).filter(w => w && w.uri).slice(0, 5);
        if (srcList.length) {
          answer += '\n\nИсточники из интернета:\n' + srcList.map(w => '- ' + (w.title || w.uri) + ' (' + w.uri + ')').join('\n');
        }
        state.ai.history.push({ role: 'assistant', content: answer });
      } catch (err) {
        state.ai.history.push({ role: 'assistant', content: 'Ошибка Gemini API: ' + err.message });
      }
      saveState();
      renderAiAnalyst(computeModel());
    };

    document.getElementById('btnSendAi').addEventListener('click', () => {
      const inp = document.getElementById('aiUserInput');
      const txt = inp.value;
      inp.value = '';
      askAi(txt);
    });
    document.getElementById('aiUserInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        const txt = e.target.value;
        e.target.value = '';
        askAi(txt);
      }
    });
    container.querySelectorAll('.ai-quick-q').forEach(b => {
      b.addEventListener('click', () => askAi(b.dataset.q));
    });

    if (state.ui.pendingAiPrompt) {
      const p = state.ui.pendingAiPrompt;
      state.ui.pendingAiPrompt = '';
      saveState();
      askAi(p);
    }
  }

  // ==================== TAB 8: ДНЕВНИК (v7 New Tab) ====================
  function renderDiary(m) {
    const container = document.getElementById('tab-diary');
    const sortedDays = [...state.days].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    container.innerHTML = `
      <div class="card mb-3">
        <div class="flex-between" style="flex-wrap:wrap;gap:12px;">
          <div>
            <div class="card-title"><span class="card-title-dot" style="background:var(--cyan);"></span>Дневник торговых сессий <span class="badge badge-purple" style="margin-left:8px;">Дней: ${sortedDays.length}</span></div>
            <div class="card-subtitle mt-2">Лента разборов, эмоций и выводов по каждому торговому дню.</div>
          </div>
          <div class="diary-profile-box" id="diaryProfileCard" title="Нажмите, чтобы изменить ник или фото">
            <div class="profile-avatar" style="width:42px;height:42px;font-size:14px;">
              ${state.profile.avatarDataUrl ? `<img src="${state.profile.avatarDataUrl}" alt="${esc(state.profile.traderName || 'Трейдер')}">` : esc((state.profile.traderName || 'ТР').slice(0,2).toUpperCase())}
            </div>
            <div>
              <div style="font-size:13.5px;font-weight:700;color:var(--text-primary);">${esc(state.profile.traderName || 'Трейдер')} <span class="badge badge-muted" style="font-size:10px;margin-left:4px;">${esc(m.curLevelInfo.level.name)}</span></div>
              <div style="font-size:14px;font-weight:800;color:#34d399;font-variant-numeric:tabular-nums;">Баланс: ${fmtMoney(m.runningBal)}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="module-grid">
        ${sortedDays.map(day => {
          const ds = m.dayStatsMap[day.date] || { pnl: 0, dealsCount: 0, entries: [], dayStartBal: m.runningBal };
          const wins = ds.entries.filter(e => e.result === '+').length;
          const losses = ds.entries.filter(e => e.result === '-').length;
          return `
            <div class="card">
              <div class="card-header">
                <div class="card-title"><span>${fmtDateRu(day.date)}</span><span class="text-muted" style="font-size:12px;">(${getWeekdayRu(day.date)})</span></div>
                <span class="badge ${ds.pnl>0?'badge-green':ds.pnl<0?'badge-red':'badge-muted'}">${ds.pnl>0?'+':''}${fmtMoney(ds.pnl)}</span>
              </div>
              <div class="flex-row mb-2" style="font-size:12px;">
                <span class="badge badge-muted">Сделок: ${ds.dealsCount} (${wins}+ / ${losses}-)</span>
                <span class="badge badge-amber">Оценка: * ${day.dayRating || 5}</span>
              </div>
              <label class="field-label">Вывод сессии</label>
              <textarea class="textarea diary-sum" data-day-id="${esc(day.id)}" rows="3" placeholder="Что получилось хорошо? Какие ошибки допущены?">${esc(day.sessionSummary || '')}</textarea>
            </div>
          `;
        }).join('')}
      </div>
    `;

    const dp = document.getElementById('diaryProfileCard');
    if (dp) dp.addEventListener('click', openProfileModal);
    container.querySelectorAll('.diary-sum').forEach(el => {
      el.addEventListener('change', e => {
        const d = state.days.find(x => x.id === el.dataset.dayId);
        if (d) { d.sessionSummary = e.target.value; saveState(); showToast('Запись дневника сохранена', 'green'); }
      });
    });
  }

  // ==================== TAB 9: НАСТРОЙКИ И ПРАВИЛА ====================
  function renderSettings(m) {
    const container = document.getElementById('tab-settings');
    const p = state.params;
    container.innerHTML = `
      <div class="module-grid cols-2">
        <div class="card span-full">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot" style="background:var(--purple);"></span>Режим журнала (TJ / PJ / TJ+)</div>
            <span class="badge badge-purple">${(state.ui?.journalMode||'pj')==='tj'?'TJ (Обычный)':state.ui?.journalMode==='tjplus'?'TJ+ (Биржи)':'PJ (Плановый)'}</span>
          </div>
          <div class="flex-row" style="gap:10px;flex-wrap:wrap;">
            <button class="btn btn-sm ${(state.ui?.journalMode||'pj')==='tj'?'btn-primary':''} set-jmode-btn" data-jm="tj">TJ — Обычный (без плана)</button>
            <button class="btn btn-sm ${(state.ui?.journalMode||'pj')==='pj'?'btn-primary':''} set-jmode-btn" data-jm="pj">PJ — Плановый (модель)</button>
            <button class="btn btn-sm ${(state.ui?.journalMode||'pj')==='tjplus'?'btn-primary':''} set-jmode-btn" data-jm="tjplus">TJ+ — Разные биржи</button>
          </div>
          <div class="text-muted mt-2" style="font-size:11.5px;">Меняет иконку, обозначение рядом с Trading Journal и акцентирует нужные разделы.</div>
        </div>
        <div class="card span-full ${modCls('mod_set_sync')}">
          <div class="card-header">
            <div class="card-title"><span class="card-title-dot" style="background:var(--cyan);"></span>Excel, Резервные копии и Публичный доступ</div>
            <span class="badge badge-purple">Синхронизация</span>
          </div>
          <div class="flex-row" style="gap:10px;flex-wrap:wrap;">
            <button class="btn btn-sm" id="setImportXlsx">Импорт из Excel (.xlsx)</button>
            <button class="btn btn-sm" id="setExportXlsx">Экспорт в Excel (.xlsx)</button>
            <button class="btn btn-sm btn-primary" id="setOpenDataModal">Бэкап и База ПК</button>
            <label class="flex-row" style="gap:8px;cursor:pointer;margin-left:auto;">
              <span style="font-size:12px;">Уведомления Windows</span>
              <label class="switch"><input type="checkbox" id="setWinNotify" ${state.ui.winNotifications ? 'checked' : ''}><span class="slider"></span></label>
            </label>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Параметры модели и поддержки</div></div>
          <div class="grid-2">
            <div><label class="field-label">Начальный баланс ($)</label><input type="number" step="0.01" id="setInitBal" class="input input-cyan" value="${p.initialBalance}"></div>
            <div><label class="field-label">Дневной рост (%)</label><input type="number" step="0.001" id="setDailyPct" class="input input-cyan" value="${roundN(p.dailyPct*100, 4)}"></div>
            <div><label class="field-label">Срок плана (дней, до 120)</label><input type="number" id="setDays" class="input input-cyan" value="${p.planDays}" min="1" max="120"></div>
            <div><label class="field-label">Прибыль при выигрыше (%)</label><input type="number" step="0.1" id="setPayout" class="input input-cyan" value="${roundN(p.payoutPct*100, 2)}"></div>
            <div><label class="field-label">Дата старта</label><input type="date" id="setStartDate" class="input" value="${esc(p.startDate)}"></div>
            <div><label class="field-label">Всего средств (пусто = старт)</label><input type="number" step="0.01" id="setTotalFunds" class="input input-cyan" value="${esc(p.totalFunds)}"></div>
          </div>
          <div class="flex-between mt-3" style="padding:10px;background:var(--surface-input);border-radius:10px;border:1px solid var(--border-subtle);">
            <div><div style="font-size:13px;font-weight:700;">Поддержка активна</div><div class="text-muted" style="font-size:11.5px;">Заморожено: ${fmtMoney(m.frozenFunds)} • Остаток: ${fmtMoney(m.availRemainder)}</div></div>
            <label class="switch"><input type="checkbox" id="setSupportActive" ${p.supportActive ? 'checked' : ''}><span class="slider"></span></label>
          </div>
          <div class="mt-3 text-muted" style="font-size:12px;">Ставка: <strong>${fmtPct(m.stakePct, 3)}</strong> • Сделок: <strong>${m.totalPlanDeals}</strong> • С разбивкой: <strong>${m.splitDealsCount}</strong></div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Уровни и лимиты ставки</div></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Уровень</th><th>Баланс от ($)</th><th>Макс. ставка ($)</th></tr></thead>
            <tbody>${state.levels.map((l, i) => `<tr><td><input type="text" class="input lvl-name" data-i="${i}" value="${esc(l.name)}"></td><td><input type="number" class="input input-cyan lvl-min" data-i="${i}" value="${l.minBal}"></td><td><input type="number" class="input input-cyan lvl-max" data-i="${i}" value="${l.maxStake}"></td></tr>`).join('')}</tbody>
          </table></div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Мои правила торговли</div><button class="btn btn-xs btn-primary" id="btnAddRule">+ Правило</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${state.rules.map((r, i) => {
              const violCount = m.flatRows.filter(x => Number(x.violatedRule) === i + 1).length;
              return `<div class="flex-row"><span class="badge badge-purple" style="width:32px;justify-content:center;">${i+1}</span><input type="text" class="input rule-inp" data-i="${i}" value="${esc(r)}" style="flex:1;"><span class="badge ${violCount>0?'badge-red':'badge-muted'}">${violCount} нар.</span><button class="btn btn-xs btn-red del-rule" data-i="${i}">${ICO.x}</button></div>`;
            }).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>Списки журнала и Профиль</div></div>
          <div class="grid-3 mb-3">
            <div><label class="field-label">Трейдер</label><input type="text" id="profName" class="input" value="${esc(state.profile.traderName)}"></div>
            <div><label class="field-label">Сессия</label><input type="text" id="profSess" class="input" value="${esc(state.profile.mainSession)}"></div>
            <div><label class="field-label">Правило дня</label><input type="text" id="profRule" class="input" value="${esc(state.profile.mainRule)}"></div>
          </div>
          <div class="grid-2">
            <div><label class="field-label">Активы (через запятую)</label><textarea id="listAssets" class="textarea" rows="3">${esc(state.lists.assets.join(', '))}</textarea></div>
            <div><label class="field-label">Причины входа (через запятую)</label><textarea id="listReasons" class="textarea" rows="3">${esc(state.lists.reasons.join(', '))}</textarea></div>
            <div class="span-full"><label class="field-label">Эмоции (через запятую)</label><input type="text" id="listEmotions" class="input" value="${esc(state.lists.emotions.join(', '))}"></div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('.set-jmode-btn').forEach(btn => {
      btn.addEventListener('click', () => switchJournalModeGlobal(btn.dataset.jm));
    });
    document.getElementById('setImportXlsx').addEventListener('click', () => document.getElementById('fileInputXlsx').click());
    document.getElementById('setExportXlsx').addEventListener('click', exportToXlsx);
    document.getElementById('setOpenDataModal').addEventListener('click', () => { document.getElementById('jsonModal').classList.add('open'); });
    document.getElementById('setWinNotify')?.addEventListener('change', e => { state.ui.winNotifications = e.target.checked; saveState(); });
    const saveAndRe = () => { saveState(); renderSettings(computeModel()); };
    document.getElementById('setInitBal')?.addEventListener('change', e => { p.initialBalance = Math.max(0, Number(e.target.value) || 0); saveAndRe(); });
    document.getElementById('setDailyPct')?.addEventListener('change', e => { p.dailyPct = (Number(e.target.value) || 30.217) / 100; saveAndRe(); });
    document.getElementById('setDays')?.addEventListener('change', e => { p.planDays = Math.min(120, Math.max(1, Number(e.target.value) || 31)); saveAndRe(); });
    document.getElementById('setPayout')?.addEventListener('change', e => { p.payoutPct = (Number(e.target.value) || 92) / 100; saveAndRe(); });
    document.getElementById('setStartDate')?.addEventListener('change', e => { p.startDate = e.target.value; saveAndRe(); });
    document.getElementById('setTotalFunds')?.addEventListener('change', e => { p.totalFunds = e.target.value; saveAndRe(); });
    document.getElementById('setSupportActive')?.addEventListener('change', e => { p.supportActive = e.target.checked; saveAndRe(); });

    container.querySelectorAll('.lvl-name').forEach(el => el.addEventListener('change', e => { state.levels[el.dataset.i].name = e.target.value; saveState(); }));
    container.querySelectorAll('.lvl-min').forEach(el => el.addEventListener('change', e => { state.levels[el.dataset.i].minBal = Number(e.target.value) || 0; saveState(); }));
    container.querySelectorAll('.lvl-max').forEach(el => el.addEventListener('change', e => { state.levels[el.dataset.i].maxStake = Number(e.target.value) || 100; saveState(); }));

    document.getElementById('btnAddRule')?.addEventListener('click', () => { state.rules.push('Новое правило'); saveAndRe(); });
    container.querySelectorAll('.rule-inp').forEach(el => el.addEventListener('change', e => { state.rules[el.dataset.i] = e.target.value; saveState(); }));
    container.querySelectorAll('.del-rule').forEach(el => el.addEventListener('click', () => { state.rules.splice(Number(el.dataset.i), 1); saveAndRe(); }));

    document.getElementById('profName')?.addEventListener('change', e => { state.profile.traderName = e.target.value; saveState(); });
    document.getElementById('profSess')?.addEventListener('change', e => { state.profile.mainSession = e.target.value; saveState(); });
    document.getElementById('profRule')?.addEventListener('change', e => { state.profile.mainRule = e.target.value; saveState(); });

    const parseCsv = (val) => val.split(',').map(s => s.trim()).filter(Boolean);
    document.getElementById('listAssets')?.addEventListener('change', e => { state.lists.assets = parseCsv(e.target.value); saveState(); showToast('Активы обновлены'); });
    document.getElementById('listReasons')?.addEventListener('change', e => { state.lists.reasons = parseCsv(e.target.value); saveState(); showToast('Причины обновлены'); });
    document.getElementById('listEmotions')?.addEventListener('change', e => { state.lists.emotions = parseCsv(e.target.value); saveState(); showToast('Эмоции обновлены'); });
  }

  // ==================== TAB 10: РАЗРАБОТЧИК ====================
  function renderDev(m) {
    const container = document.getElementById('tab-dev');
    const enabledCount = Object.values(state.modules).filter(Boolean).length;
    const totalCount = Object.keys(state.modules).length;

    container.innerHTML = `
      <div class="card mb-3">
        <div class="flex-between" style="gap:12px;flex-wrap:wrap;">
          <div>
            <div class="card-title"><span class="card-title-dot" style="background:var(--gold,#f5b942);"></span>Конструктор моделей AI</div>
            <div class="card-subtitle mt-2">Подключения, API-ключи и выбор модели собраны здесь. Сейчас активен провайдер Google Gemini.</div>
          </div>
          <span class="badge ${state.ai?.apiKey ? 'badge-green' : 'badge-amber'}">${state.ai?.apiKey ? 'Gemini подключён' : 'Gemini не настроен'}</span>
        </div>
        <div class="grid-3 mt-3">
          <div class="card" style="background:var(--surface-input);">
            <div class="flex-between mb-2"><strong>Google Gemini</strong><span class="badge badge-green">Доступен</span></div>
            <label class="field-label">API Key</label>
            <input type="password" id="devAiKey" class="input input-cyan" value="${esc(state.ai?.apiKey || '')}" placeholder="Вставьте ключ Google AI Studio..." autocomplete="off">
            <div class="text-muted mt-1" style="font-size:11px;">Ключ используется только для запросов AI-Аналитика.</div>
          </div>
          <div class="card" style="background:var(--surface-input);">
            <strong>Параметры модели</strong>
            <label class="field-label mt-2">Модель Gemini</label>
            <select id="devAiModel" class="select">
              <option value="gemini-flash-latest" ${(state.ai?.model||'gemini-flash-latest')==='gemini-flash-latest'?'selected':''}>gemini-flash-latest</option>
              <option value="gemini-3.8-flash" ${state.ai?.model==='gemini-3.8-flash'?'selected':''}>gemini-3.8-flash</option>
              <option value="gemini-2.5-flash-lite" ${state.ai?.model==='gemini-2.5-flash-lite'?'selected':''}>gemini-2.5-flash-lite</option>
              <option value="gemini-2.5-flash" ${state.ai?.model==='gemini-2.5-flash'?'selected':''}>gemini-2.5-flash</option>
              <option value="gemini-2.5-pro" ${state.ai?.model==='gemini-2.5-pro'?'selected':''}>gemini-2.5-pro</option>
            </select>
            <label class="flex-row mt-3" style="gap:8px;cursor:pointer;">
              <label class="switch"><input type="checkbox" id="devAiWeb" ${state.ai?.webSearch !== false ? 'checked' : ''}><span class="slider"></span></label>
              <span style="font-size:12px;">Разрешить поиск в Google</span>
            </label>
          </div>
          <div class="card" style="background:var(--surface-input);">
            <strong>Другие провайдеры</strong>
            <div class="flex-between mt-3"><span style="font-size:12px;">OpenAI</span><span class="badge badge-muted">Позже</span></div>
            <div class="flex-between mt-2"><span style="font-size:12px;">Anthropic Claude</span><span class="badge badge-muted">Позже</span></div>
            <div class="flex-between mt-2"><span style="font-size:12px;">Локальные модели</span><span class="badge badge-muted">Позже</span></div>
            <div class="text-muted mt-2" style="font-size:11px;">Неактивные провайдеры пока не имитируют подключение.</div>
          </div>
        </div>
        <div class="flex-between mt-3" style="gap:10px;flex-wrap:wrap;">
          <span class="text-muted" style="font-size:11px;">Существующая история AI и настройки сохраняются.</span>
          <button class="btn btn-sm btn-primary" id="btnDevSaveAi">Сохранить настройки модели</button>
        </div>
      </div>
      <div class="card mb-3">
        <div class="flex-between" style="flex-wrap:wrap;gap:12px;">
          <div>
            <div class="card-title"><span class="card-title-dot" style="background:var(--cyan);box-shadow:0 0 10px var(--cyan);"></span>Конструктор TRADIX</div>
            <div class="card-subtitle mt-2">Настраивайте AI-модели, включайте или скрывайте вкладки и блоки. Положение карточек можно настроить в разделе (${enabledCount} из ${totalCount} активно).</div>
          </div>
          <div class="flex-row" style="flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" data-preset="all">Всё включено</button>
            <button class="btn btn-sm" data-preset="focus">Фокус на торговле</button>
            <button class="btn btn-sm" data-preset="minimal">Минимализм</button>
            <button class="btn btn-sm btn-green" id="devLoadDemo">Демо-сделки</button>
          </div>
        </div>
        <div class="grid-2 mt-3" style="padding-top:12px;border-top:1px solid var(--border-subtle);">
          <div>
            <div class="field-label mb-1">Цветовая тема</div>
            <div class="flex-row" style="gap:6px;flex-wrap:wrap;">
              <button class="btn btn-xs dev-theme-btn" data-theme="slate">Графит</button>
              <button class="btn btn-xs dev-theme-btn" data-theme="ocean">Океан</button>
              <button class="btn btn-xs dev-theme-btn" data-theme="carbon">Янтарь</button>
            </div>
          </div>
          <div>
            <div class="field-label mb-1">Плотность карточек</div>
            <div class="flex-row" style="gap:6px;flex-wrap:wrap;">
              <button class="btn btn-xs ${(state.ui?.density||'standard')==='standard'?'btn-primary':''} dev-dens-btn" data-dens="standard">Стандарт</button>
              <button class="btn btn-xs ${state.ui?.density==='compact'?'btn-primary':''} dev-dens-btn" data-dens="compact">Компактный (телефон)</button>
            </div>
          </div>
        </div>
      </div>

      <div class="module-grid">
        ${MODULE_META.map(grp => `
          <div class="card">
            <div class="card-header"><div class="card-title"><span class="card-title-dot"></span>${esc(grp.group)}</div></div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${grp.items.map(item => `
                <label class="flex-between" style="cursor:pointer;padding:8px 11px;background:var(--surface-input);border-radius:10px;border:1px solid var(--border-subtle);">
                  <span style="font-size:12.5px;">${esc(item.name)}</span>
                  <label class="switch"><input type="checkbox" class="dev-mod-toggle" data-mod="${item.id}" ${state.modules[item.id] ? 'checked' : ''}><span class="slider"></span></label>
                </label>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    const saveModelConfig = () => {
      if (!state.ai) state.ai = { apiKey: '', model: 'gemini-flash-latest', webSearch: true, history: [] };
      state.ai.apiKey = (document.getElementById('devAiKey')?.value || '').trim();
      state.ai.model = document.getElementById('devAiModel')?.value || 'gemini-flash-latest';
      state.ai.webSearch = !!document.getElementById('devAiWeb')?.checked;
      saveState();
      showToast('Настройки AI-модели сохранены', 'green');
      renderDev(computeModel());
    };
    document.getElementById('btnDevSaveAi')?.addEventListener('click', saveModelConfig);
    document.getElementById('devAiModel')?.addEventListener('change', () => {
      if (!state.ai) state.ai = { apiKey: '', model: 'gemini-flash-latest', webSearch: true, history: [] };
      state.ai.model = document.getElementById('devAiModel').value; saveState();
    });
    document.getElementById('devAiWeb')?.addEventListener('change', e => {
      if (!state.ai) state.ai = { apiKey: '', model: 'gemini-flash-latest', webSearch: true, history: [] };
      state.ai.webSearch = e.target.checked; saveState();
    });

    container.querySelectorAll('.dev-mod-toggle').forEach(chk => {
      chk.addEventListener('change', e => { state.modules[e.target.dataset.mod] = e.target.checked; saveState(); renderNav(computeModel()); renderDev(computeModel()); });
    });
    document.getElementById('devLoadDemo')?.addEventListener('click', loadDemoTrades);
    container.querySelectorAll('.dev-theme-btn').forEach(b => b.addEventListener('click', () => {
      const skin=b.dataset.theme; const shell=state.workspace.shell ||= {};shell.skin=skin;shell.paint={};shell.accent=window.TradixTerminal.presets[skin][5];saveState();renderAll();
    }));
    container.querySelectorAll('.dev-dens-btn').forEach(b => b.addEventListener('click', () => {
      state.ui.density = b.dataset.dens; saveState(); renderAll();
    }));
    container.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        if (p === 'all') Object.keys(state.modules).forEach(k => state.modules[k] = true);
        else if (p === 'focus') {
          Object.keys(state.modules).forEach(k => state.modules[k] = false);
          ['tab_dashboard','tab_journal','tab_liveplan','tab_settings','mod_dash_nextday','mod_dash_quickentry','mod_dash_timer','mod_dash_status','mod_dash_checklist','mod_jrn_stoploss','mod_jrn_stats'].forEach(k => state.modules[k] = true);
        } else if (p === 'minimal') {
          Object.keys(state.modules).forEach(k => state.modules[k] = false);
          ['tab_dashboard','tab_journal','mod_dash_nextday','mod_dash_quickentry','mod_jrn_stats'].forEach(k => state.modules[k] = true);
        }
        saveState(); showToast('Пресет применён', 'cyan'); renderAll();
      });
    });
  }

  function loadDemoTrades() {
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - 10);
    const demoDays = [];
    const assets = ['EUR/USD', 'GBP/USD', 'BTC/USDT', 'XAU/USD'];
    const reasons = ['Отскок от уровня', 'Пробой уровня', 'Тренд', 'Откат'];
    const emotions = ['Спокойствие', 'Уверенность', 'Спешка', 'Азарт'];
    const pattern = [
      ['+', '+', '+'], ['+', '-', '+'], ['+', '+', '-'], ['-', '-', '+'], ['+', '+', '+'],
      ['+', '-', '+'], ['+', '+', '+'], ['-', '+', '+'], ['+', '+', '+'], ['+', '-', '+']
    ];
    let bal = state.params.initialBalance || 100;
    const pPct = state.params.payoutPct || 0.92;
    const sPct = roundN((Math.pow(1 + (state.params.dailyPct || 0.30217), 1/3) - 1) / pPct, 8);

    for (let i = 0; i < 10; i++) {
      const dt = new Date(baseDate);
      dt.setDate(dt.getDate() + i);
      const dStr = dt.toISOString().slice(0, 10);
      const entries = [];
      pattern[i].forEach((res, idx) => {
        const stake = round2(bal * sPct);
        const viol = (i === 3 && idx === 1) ? 3 : 0;
        entries.push({
          id: `demo_${i}_${idx}`,
          result: res, stake, cashAmount: 0, payoutOverride: '',
          entryTime: `${String(10 + idx * 3).padStart(2,'0')}:15`,
          durationLabel: '1 мин', durationSec: 60,
          direction: idx % 2 === 0 ? 'Вверх' : 'Вниз',
          asset: assets[(i + idx) % assets.length],
          reason: reasons[(i + idx) % reasons.length],
          emotion: res === '-' ? emotions[2 + (idx % 2)] : emotions[idx % 2],
          violatedRule: viol, rating: res === '+' ? 5 : 3, note: ''
        });
        bal = res === '+' ? round2(bal + stake * pPct) : round2(bal - stake);
      });
      demoDays.push({
        id: `demo_day_${i}`, date: dStr, targetSlots: 3, expanded: false,
        sessionSummary: i % 2 === 0 ? 'Хорошая дисциплина, входы строго по уровням.' : 'Был один импульсивный вход, вовремя остановился.',
        dayRating: pattern[i].filter(x=>x==='+').length >= 2 ? 5 : 3,
        entries
      });
    }
    state.days = demoDays;
    state.params.startDate = demoDays[0].date;
    state.statsFilter.calMonth = demoDays[demoDays.length - 1].date.slice(0, 7);
    saveState();
    document.getElementById('jsonModal').classList.remove('open');
    showToast('Загружено 10 демо-дней (30 сделок)', 'green');
    renderAll();
  }

  // ==================== PURE-JS XLSX IMPORTER & EXPORTER ====================
  async function unzipFiles(arrayBuffer) {
    const view = new DataView(arrayBuffer), bytes = new Uint8Array(arrayBuffer);
    let eocdOffset = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocdOffset = i; break; }
    }
    if (eocdOffset < 0) throw new Error('Неверный формат .xlsx');
    const cdOffset = view.getUint32(eocdOffset + 16, true), totalEntries = view.getUint16(eocdOffset + 10, true);
    const files = {}, decoder = new TextDecoder('utf-8');
    let ptr = cdOffset;
    for (let i = 0; i < totalEntries; i++) {
      if (view.getUint32(ptr, true) !== 0x02014b50) break;
      const compMethod = view.getUint16(ptr + 10, true), compSize = view.getUint32(ptr + 20, true);
      const nameLen = view.getUint16(ptr + 28, true), extraLen = view.getUint16(ptr + 30, true), commentLen = view.getUint16(ptr + 32, true);
      const localOffset = view.getUint32(ptr + 42, true);
      const name = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
      ptr += 46 + nameLen + extraLen + commentLen;
      const lNameLen = view.getUint16(localOffset + 26, true), lExtraLen = view.getUint16(localOffset + 28, true);
      const dataStart = localOffset + 30 + lNameLen + lExtraLen;
      const compData = bytes.subarray(dataStart, dataStart + compSize);
      if (compMethod === 0) files[name] = compData;
      else if (compMethod === 8) {
        const ds = new DecompressionStream('deflate-raw');
        const w = ds.writable.getWriter(); w.write(compData); w.close();
        files[name] = new Uint8Array(await new Response(ds.readable).arrayBuffer());
      }
    }
    return files;
  }

  function excelSerialToDate(serial) {
    const n = Number(serial); if (!n || isNaN(n)) return '';
    return new Date(Math.floor(n - 25569) * 86400 * 1000).toISOString().slice(0, 10);
  }
  function excelTimeToHHMM(val) {
    const n = Number(val); if (isNaN(n)) return String(val || '');
    const totMin = Math.round((n % 1) * 1440);
    return `${String(Math.floor(totMin/60)).padStart(2,'0')}:${String(totMin%60).padStart(2,'0')}`;
  }

  async function importFromXlsx(file) {
    try {
      const files = await unzipFiles(await file.arrayBuffer());
      const dec = new TextDecoder('utf-8'), parser = new DOMParser();
      const sharedStrings = [];
      if (files['xl/sharedStrings.xml']) {
        parser.parseFromString(dec.decode(files['xl/sharedStrings.xml']), 'application/xml').querySelectorAll('si').forEach(si => {
          let txt = ''; si.querySelectorAll('t').forEach(t => txt += t.textContent); sharedStrings.push(txt);
        });
      }
      const wbDoc = parser.parseFromString(dec.decode(files['xl/workbook.xml']), 'application/xml');
      const relsDoc = parser.parseFromString(dec.decode(files['xl/_rels/workbook.xml.rels']), 'application/xml');
      const relMap = {};
      relsDoc.querySelectorAll('Relationship').forEach(r => { relMap[r.getAttribute('Id')] = 'xl/' + r.getAttribute('Target').replace(/^\/?xl\//, ''); });
      const sheetCells = {};
      wbDoc.querySelectorAll('sheet').forEach(sh => {
        const name = sh.getAttribute('name'), path = relMap[sh.getAttribute('r:id')];
        if (!path || !files[path]) return;
        const cells = {};
        parser.parseFromString(dec.decode(files[path]), 'application/xml').querySelectorAll('c').forEach(c => {
          const ref = c.getAttribute('r'), t = c.getAttribute('t'), vEl = c.querySelector('v'), isEl = c.querySelector('is t');
          let val = vEl ? vEl.textContent : (isEl ? isEl.textContent : '');
          if (t === 's' && val !== '') val = sharedStrings[Number(val)] ?? '';
          cells[ref] = val;
        });
        sheetCells[name] = cells;
      });

      const sdelki = sheetCells['Сделки'] || {}, itogi = sheetCells['Итоги'] || {}, jrn = sheetCells['Журнал'] || {};
      if (sdelki['A2']) state.params.initialBalance = Number(sdelki['A2']) || 100;
      if (sdelki['B2']) state.params.dailyPct = Number(sdelki['B2']) || 0.302170688;
      if (sdelki['C2']) state.params.planDays = Number(sdelki['C2']) || 31;
      if (sdelki['D2']) state.params.startDate = excelSerialToDate(sdelki['D2']);
      if (itogi['B6']) state.params.payoutPct = Number(itogi['B6']) || 0.92;
      if (itogi['F13']) state.params.totalFunds = itogi['F13'];
      if (itogi['F16']) state.params.supportActive = itogi['F16'] === '+';
      if (jrn['J5']) state.params.stopLossStreak = Number(jrn['J5']) || 2;
      if (jrn['J6']) state.params.stopLossDailyPct = Number(jrn['J6']) || 0.2;
      if (jrn['I11']) state.params.targetDealsPerDay = Number(jrn['I11']) || 3;

      const dayMap = {};
      for (let r = 15; r <= 164; r++) {
        const dSerial = jrn['B' + r];
        if (dSerial) {
          const dStr = isNaN(dSerial) ? String(dSerial) : excelSerialToDate(dSerial);
          if (dStr) dayMap[dStr] = { id: 'day_imp_' + r, date: dStr, targetSlots: Number(jrn['C' + r]) || 3, expanded: false, sessionSummary: '', dayRating: 5, entries: [] };
        }
      }
      for (let r = 15; r <= 814; r++) {
        const res = jrn['K' + r], hDate = jrn['H' + r];
        if (!res || !hDate) continue;
        const dStr = isNaN(hDate) ? String(hDate) : excelSerialToDate(hDate);
        if (!dStr) continue;
        if (!dayMap[dStr]) dayMap[dStr] = { id: 'day_imp_' + dStr, date: dStr, targetSlots: 3, expanded: false, sessionSummary: '', dayRating: 5, entries: [] };
        const durLabel = jrn['Q' + r] || '1 мин', durObj = state.lists.durations.find(x => x.label === durLabel);
        dayMap[dStr].entries.push({
          id: 'e_imp_' + r, result: String(res).trim(), stake: Number(jrn['J' + r]) || 0, cashAmount: Number(jrn['L' + r]) || 0,
          payoutOverride: jrn['AM' + r] ?? '', entryTime: jrn['P' + r] ? excelTimeToHHMM(jrn['P' + r]) : '',
          durationLabel: durLabel, durationSec: durObj ? durObj.sec : (Number(jrn['AI' + r]) || 60),
          direction: jrn['S' + r] || 'Вверх', asset: jrn['T' + r] || state.lists.assets[0],
          reason: jrn['U' + r] || state.lists.reasons[0], emotion: jrn['V' + r] || state.lists.emotions[0],
          violatedRule: Number(jrn['W' + r]) || 0, rating: Number(jrn['AP' + r]) || 5, note: jrn['X' + r] || ''
        });
      }
      const importedDays = Object.values(dayMap);
      if (importedDays.length > 0) state.days = importedDays;
      saveState(); showToast(`Импорт из ${file.name} выполнен!`, 'green'); renderAll();
    } catch (err) { showToast('Ошибка импорта Excel: ' + err.message, 'red'); }
  }

  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1); t[n] = c; }
    return t;
  })();
  function crc32(buf) { let c = -1; for (let i = 0; i < buf.length; i++) c = (c >>> 8) ^ CRC_TABLE[(c ^ buf[i]) & 0xff]; return (c ^ -1) >>> 0; }
  function buildZip(entries) {
    const enc = new TextEncoder(), localParts = [], cdParts = [];
    let offset = 0;
    entries.forEach(e => {
      const nameBytes = enc.encode(e.name), data = typeof e.data === 'string' ? enc.encode(e.data) : e.data, crc = crc32(data);
      const lh = new Uint8Array(30 + nameBytes.length), lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(8, 0, true);
      lv.setUint32(14, crc, true); lv.setUint32(18, data.length, true); lv.setUint32(22, data.length, true); lv.setUint16(26, nameBytes.length, true);
      lh.set(nameBytes, 30); localParts.push(lh, data);
      const ch = new Uint8Array(46 + nameBytes.length), cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true); cv.setUint16(10, 0, true);
      cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true); cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true); cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46); cdParts.push(ch); offset += lh.length + data.length;
    });
    const cdSize = cdParts.reduce((s, p) => s + p.length, 0), eocd = new Uint8Array(22), ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, entries.length, true); ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true); ev.setUint32(16, offset, true);
    const out = new Uint8Array(offset + cdSize + 22); let p = 0;
    [...localParts, ...cdParts, eocd].forEach(arr => { out.set(arr, p); p += arr.length; });
    return new Blob([out], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  const xmlEsc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  function makeSheetXml(rows) {
    const colName = (idx) => { let s = ''; idx++; while (idx > 0) { const r = (idx-1)%26; s = String.fromCharCode(65+r)+s; idx = Math.floor((idx-1)/26); } return s; };
    const body = rows.map((row, rIdx) => `<row r="${rIdx+1}">${row.map((val, cIdx) => {
      if (val===null||val===undefined||val==='') return '';
      const ref = colName(cIdx)+(rIdx+1);
      return (typeof val==='number' && !isNaN(val)) ? `<c r="${ref}"><v>${val}</v></c>` : `<c r="${ref}" t="inlineStr"><is><t>${xmlEsc(val)}</t></is></c>`;
    }).join('')}</row>`).join('');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${body}</sheetData></worksheet>`;
  }

  function exportToXlsx() {
    const m = computeModel();
    const sheets = [
      { name: 'Сделки', rows: [
        ['Начальная сумма','Дневной %','Дней','Дата старта','','Исходный план','Живой план','Последствие ($)'],
        [m.initBal, m.dailyPct, m.planDays, m.effectiveStartDate, '', m.origFinalBal, m.liveFinalBal, m.planConsequenceUsd], [],
        ['День','Баланс до','Сделка 1','Сделка 2','Сделка 3','Баланс после','Прибыль дня','Уровень'],
        ...m.origDays.map(d => [d.day, d.balBefore, d.s1.stake, d.s2.stake, d.s3.stake, d.balAfter, d.profit, d.levelName])
      ]},
      { name: 'Журнал', rows: [
        ['День','Сделка','Дата','Баланс до','Ставка','Итог','Движение средств','Баланс после','Прибыль/убыток','Время','Длительность','Направление','Актив','Причина','Эмоция','Нарушено правило','Заметка'],
        ...m.flatRows.map(r => [r.dayNum, r.slotInDay||'', r.date, r.balBefore, r.stake, r.result, r.cashAmount, r.balAfter, r.pnl, r.entryTime, r.durationLabel, r.direction, r.asset, r.reason, r.emotion, r.violatedRule, r.note])
      ]},
      { name: 'Живой план', rows: [
        ['День','Дата','Сделок','Баланс до','Сделка 1','Сделка 2','Сделка 3','Баланс после','Прибыль дня','Источник','План (как был)','Последствие ($)'],
        ...m.liveDays.map(d => [d.day, d.date, d.dealsCount, d.balBefore, d.s1, d.s2, d.s3, d.balAfter, d.profit, d.source, d.origBalAfter, d.consequenceUsd])
      ]}
    ];
    const entries = [
      { name: '[Content_Types].xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>` },
      { name: '_rels/.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>` },
      { name: 'xl/workbook.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${xmlEsc(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>` },
      { name: 'xl/_rels/workbook.xml.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}</Relationships>` },
      ...sheets.map((s, i) => ({ name: `xl/worksheets/sheet${i+1}.xml`, data: makeSheetXml(s.rows) }))
    ];
    const blob = buildZip(entries), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = `trades_model_v7_export_${new Date().toISOString().slice(0,10)}.xlsx`; a.click();
    URL.revokeObjectURL(url); showToast('Файл Excel (.xlsx) экспортирован', 'green');
  }


  document.getElementById('btnCloseModal').addEventListener('click', () => document.getElementById('dealModal').classList.remove('open'));
  document.getElementById('fileInputXlsx').addEventListener('change', (e) => { if (e.target.files[0]) importFromXlsx(e.target.files[0]); e.target.value = ''; });
  document.getElementById('btnCloseJsonModal').addEventListener('click', () => document.getElementById('jsonModal').classList.remove('open'));

  document.getElementById('btnDownloadJson').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = `trademodel_v7_backup_${new Date().toISOString().slice(0,10)}.json`; a.click();
    URL.revokeObjectURL(url); showToast('JSON бэкап скачан', 'green');
  });

  document.getElementById('btnUploadJson').addEventListener('click', () => document.getElementById('fileInputJson').click());
  document.getElementById('fileInputJson').addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      state = { ...createDefaultState(), ...JSON.parse(await f.text()) };
      saveState(); document.getElementById('jsonModal').classList.remove('open');
      showToast('JSON бэкап восстановлен', 'green'); renderAll();
    } catch (err) { showToast('Ошибка чтения JSON', 'red'); }
    e.target.value = '';
  });

  document.getElementById('btnLoadDemoData').addEventListener('click', loadDemoTrades);
  document.getElementById('btnResetAllData').addEventListener('click', () => {
    state = createDefaultState(); saveState();
    document.getElementById('jsonModal').classList.remove('open');
    showToast('Данные сброшены к исходной модели', 'amber'); renderAll();
  });

  function openProfileModal() {
    const m = computeModel();
    const nick = (state.profile.traderName || 'Трейдер').trim() || 'Трейдер';
    const lvl = m.curLevelInfo.level;
    const ringMap = { 'Начинающий':'#94a3b8', 'Про':'#10b981', 'Мастер':'#38bdf8', 'Гуру':'#a855f7', 'VIP':'#f59e0b', 'VIP Elite':'#f43f5e' };
    const rc = ringMap[lvl.name] || '#10b981';
    const av = document.getElementById('modalAvatarPreview');
    av.innerHTML = state.profile.avatarDataUrl
      ? `<img src="${state.profile.avatarDataUrl}" alt="${esc(nick)}">`
      : esc(nick.slice(0, 2).toUpperCase());
    av.style.borderColor = rc;
    av.style.boxShadow = `0 0 18px ${rc}88`;
    document.getElementById('profModalNick').value = state.profile.traderName || '';
    document.getElementById('profModalBal').value = round2(state.params.initialBalance ?? 0);
    document.getElementById('profModalStatusInfo').textContent = `${lvl.name} • Макс. ставка: ${fmtMoney(lvl.maxStake)}`;
    document.getElementById('profModalStatusInfo').style.color = rc;
    const selSess = Array.isArray(state.profile.sessions) ? state.profile.sessions : (state.profile.mainSession || '').split(/[,/]+/).map(s => s.trim()).filter(Boolean);
    document.querySelectorAll('#profModalSessChips .sess-chip').forEach(ch => {
      ch.classList.toggle('active', selSess.includes(ch.dataset.sess));
    });
    document.getElementById('profModalRule').value = state.profile.mainRule || '';
    document.getElementById('profileModal').classList.add('open');
  }

  function buildCleanShareText() {
    const code = encodeSyncPayload(state);
    const href = window.location.href.split('#')[0];
    const isRealHost = /^https?:\/\//i.test(href) && !href.includes('googleusercontent.com') && !href.startsWith('about:');
    return isRealHost ? (href + '#sync=' + code) : code;
  }

  function populateReadySyncLink() {
    try {
      const inp = document.getElementById('syncLinkReady');
      if (inp) inp.value = buildCleanShareText();
    } catch (e) {}
  }

  document.getElementById('btnOpenProfile').addEventListener('click', openProfileModal);
  document.getElementById('btnCloseProfileModal').addEventListener('click', () => document.getElementById('profileModal').classList.remove('open'));
  document.getElementById('modalAvatarPreview').addEventListener('click', () => document.getElementById('fileInputAvatar').click());
  document.getElementById('btnUploadAvatar').addEventListener('click', () => document.getElementById('fileInputAvatar').click());
  document.getElementById('btnRemoveAvatar').addEventListener('click', () => {
    state.profile.avatarDataUrl = '';
    saveState();
    openProfileModal();
    renderAll();
    showToast('Фото удалено', 'amber');
  });

  document.getElementById('fileInputAvatar').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const size = 128;
        const canvas = document.createElement('canvas');
        canvas.width = size; canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        state.profile.avatarDataUrl = canvas.toDataURL('image/jpeg', 0.82);
        saveState();
        openProfileModal();
        renderAll();
        showToast('Фото профиля обновлено!', 'green');
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  document.querySelectorAll('#profModalSessChips .sess-chip').forEach(ch => {
    ch.addEventListener('click', () => ch.classList.toggle('active'));
  });

  document.getElementById('btnSaveProfileModal').addEventListener('click', () => {
    state.profile.traderName = document.getElementById('profModalNick').value.trim() || 'Трейдер';
    const newInitBal = Math.max(0, Number(document.getElementById('profModalBal').value) || 0);
    state.params.initialBalance = newInitBal;
    const picked = Array.from(document.querySelectorAll('#profModalSessChips .sess-chip.active')).map(c => c.dataset.sess);
    state.profile.sessions = picked;
    state.profile.mainSession = picked.join(', ') || 'Европа';
    state.profile.mainRule = document.getElementById('profModalRule').value.trim();
    saveState();
    document.getElementById('profileModal').classList.remove('open');
    renderAll();
    showToast('Профиль сохранён', 'green');
  });

  document.getElementById('btnProfileOpenBackup')?.addEventListener('click', () => {
    document.getElementById('profileModal').classList.remove('open');
    document.getElementById('jsonModal').classList.add('open');
  });

  document.getElementById('btnToggleThemeQuick')?.addEventListener('click', () => {
    window.TradixShell.open();
  });

  document.getElementById('brandSwitcherBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('modeSwitcherMenu').classList.toggle('open');
  });
  document.addEventListener('click', () => document.getElementById('modeSwitcherMenu').classList.remove('open'));
  document.querySelectorAll('#modeSwitcherMenu .mode-opt').forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      document.getElementById('modeSwitcherMenu').classList.remove('open');
      switchJournalModeGlobal(opt.dataset.jm);
    });
  });

  function openSupportModal() {
    const m = computeModel();
    document.getElementById('supInitBal').value = state.params.initialBalance ?? 0;
    document.getElementById('supTotalFunds').value = state.params.totalFunds ?? '';
    document.getElementById('supActiveChk').checked = !!state.params.supportActive;
    document.getElementById('supStatusText').textContent =
      `Заморожено: ${fmtMoney(m.frozenFunds)} • Доступно в поддержке: ${fmtMoney(m.supportFunds)} • Использовано П: ${fmtMoney(m.supportTaken)}`;
    document.getElementById('supOpDate').value = new Date().toISOString().slice(0, 10);
    document.getElementById('supportModal').classList.add('open');
  }

  document.getElementById('btnOpenSupport').addEventListener('click', openSupportModal);
  document.getElementById('btnCloseSupportModal').addEventListener('click', () => document.getElementById('supportModal').classList.remove('open'));
  document.getElementById('btnSupZeroBal').addEventListener('click', () => {
    document.getElementById('supInitBal').value = 0;
    document.getElementById('supTotalFunds').value = '';
    document.getElementById('supActiveChk').checked = false;
    state.params.initialBalance = 0; state.params.totalFunds = ''; state.params.supportActive = false;
    saveState(); openSupportModal(); renderAll(); showToast('Стартовый баланс обнулён ($0.00)', 'amber');
  });
  document.getElementById('btnSupSaveBal').addEventListener('click', () => {
    state.params.initialBalance = Math.max(0, Number(document.getElementById('supInitBal').value) || 0);
    state.params.totalFunds = document.getElementById('supTotalFunds').value;
    state.params.supportActive = document.getElementById('supActiveChk').checked;
    saveState(); document.getElementById('supportModal').classList.remove('open'); renderAll();
    showToast('Баланс и поддержка обновлены!', 'green');
  });

  function addSupportJournalOp(opType) {
    const dateVal = document.getElementById('supOpDate').value || new Date().toISOString().slice(0, 10);
    const amt = Math.max(0.01, Number(document.getElementById('supOpAmount').value) || 0);
    if (!amt) { showToast('Укажите сумму больше 0', 'red'); return; }
    addEntryToDay(dateVal, {
      id: 'e_' + Date.now() + '_' + Math.random().toString(36).slice(2,6),
      result: opType, stake: 0, cashAmount: amt, entryTime: new Date().toTimeString().slice(0,5),
      asset: '—', direction: '—',
      reason: opType === 'П' ? 'Возмещение из поддержки' : opType === 'В' ? 'Возврат в поддержку' : opType,
      emotion: 'Спокойствие', violatedRule: 0, rating: 5, note: ''
    });
    saveState(); document.getElementById('supportModal').classList.remove('open'); renderAll();
    showToast(`Операция «${opType}» на ${fmtMoney(amt)} добавлена в журнал`, 'green');
  }
  document.getElementById('btnSupOpP').addEventListener('click', () => addSupportJournalOp('П'));
  document.getElementById('btnSupOpV').addEventListener('click', () => addSupportJournalOp('В'));
  document.getElementById('btnSupOpIn').addEventListener('click', () => addSupportJournalOp('Ввод'));
  document.getElementById('btnSupOpOut').addEventListener('click', () => addSupportJournalOp('Вывод'));

  document.getElementById('btnOpenDevGear').addEventListener('click', () => {
    state.activeTab = state.activeTab === 'dev' ? 'dashboard' : 'dev';
    saveState(); renderAll();
  });

  document.addEventListener('keydown', (e) => {
    if (!e.altKey) return;
    if (e.code === 'KeyD') {
      e.preventDefault();
      state.activeTab = state.activeTab === 'dev' ? 'dashboard' : 'dev';
      saveState(); renderAll();
    } else if (/^Digit[1-9]$/.test(e.code)) {
      const idx = parseInt(e.code.replace('Digit', ''), 10) - 1;
      const curJm = (state.ui && state.ui.journalMode) || 'pj';
      const visibleTabs = TABS_DEF.filter(t => (!t.onlyMode || t.onlyMode === curJm) && (!t.modKey || state.modules[t.modKey]));
      if (visibleTabs[idx]) { e.preventDefault(); state.activeTab = visibleTabs[idx].id; saveState(); renderAll(); }
    }
  });

  function setSavePill() {
    const el = document.getElementById('saveStatusPill');
    if (!el) return;
    if (window.tmBridge && window.tmBridge.isElectron) {
      el.className = 'save-pill ok';
      el.innerHTML = ICO.db + ' База на ПК';
    } else {
      el.className = 'save-pill warn';
      el.innerHTML = ICO.db + ' Браузер';
    }
  }

  function updateNetStatus() {
    const b = document.getElementById('netStatusBadge');
    if (!b) return;
    if (navigator.onLine) {
      b.className = 'badge badge-green';
      b.innerHTML = ICO.globe + ' Онлайн';
    } else {
      b.className = 'badge badge-red';
      b.innerHTML = ICO.globe + ' Нет сети';
    }
  }
  window.addEventListener('online', () => { updateNetStatus(); if (state.activeTab === 'dashboard') loadDashMarketStrip(); });
  window.addEventListener('offline', updateNetStatus);

  
  document.getElementById('btnWinMin')?.addEventListener('click', () => window.tmBridge?.winMinimize?.());
  document.getElementById('btnWinMax')?.addEventListener('click', () => window.tmBridge?.winMaximize?.());
  document.getElementById('btnWinClose')?.addEventListener('click', () => window.tmBridge?.winClose?.());

  document.getElementById('saveStatusPill')?.addEventListener('click', () => {
    document.getElementById('jsonModal').classList.add('open');
  });

  function renderModePills() {
    const box = document.getElementById('modePills'); if (!box) return;
    const cur = (state.ui && state.ui.journalMode) || 'pj';
    box.innerHTML = [['tj', 'Обычный'], ['pj', 'По плану'], ['tjplus', 'Биржа']].map(([k, l]) => `<button class="mode-pill ${cur === k ? 'active' : ''}" data-jm="${k}">${l}</button>`).join('');
    box.querySelectorAll('.mode-pill').forEach(b => b.addEventListener('click', () => { if (b.dataset.jm !== cur) { state.activeTab = 'dashboard'; switchJournalModeGlobal(b.dataset.jm); } }));
  }

  function initModeChooser() {
    if (state.ui && state.ui.modeChosen) return;
    const ov = document.createElement('div'); ov.id = 'modeChooser'; ov.className = 'mode-chooser';
    ov.innerHTML = `<div class="mode-chooser-box">
      <h2>TRADIX</h2><p>Выберите режим работы (можно переключать в любой момент вверху):</p>
      <div class="mode-cards">
        <button class="mode-card" data-jm="tj"><img class="mode-card-image" src="assets/mode-1.webp" alt="Рабочее место для обычного дневника"><b>Обычный дневник (TJ)</b><span>Свободная торговля с нуля, без плана. Журнал, статистика, графики и AI-аналитик.</span></button>
        <button class="mode-card" data-jm="pj"><img class="mode-card-image" src="assets/mode-2.webp" alt="Рабочее место для торговли по плану"><b>Дневник по плану (PJ)</b><span>План, Живой план, Трекер и расчёт ставок с AI-аналитиком.</span></button>
        <button class="mode-card" data-jm="tjplus"><img class="mode-card-image" src="assets/mode-3.webp" alt="Многомониторный биржевой терминал"><b>Биржевой терминал (TJ+)</b><span>Крипто/Форекс/Фьючерсы, встроенный браузер сайтов анализа и AI-аналитик.</span></button>
      </div>
      <button class="btn btn-xs" id="mcSkip">Продолжить</button></div>`;
    document.body.appendChild(ov);
    ov.querySelectorAll('.mode-card').forEach(b => b.addEventListener('click', () => { state.ui.modeChosen = true; state.activeTab = 'terminal'; ov.remove(); switchJournalModeGlobal(b.dataset.jm); }));
    ov.querySelector('#mcSkip').addEventListener('click', () => { state.ui.modeChosen = true;state.activeTab='terminal';saveState(); ov.remove(); renderAll(); });
  }

  function installPremiumTooltips() {
    const convert = (node) => {
      if (!node || node.nodeType !== 1) return;
      if (node.matches && node.matches('[title]')) {
        const value = node.getAttribute('title');
        if (value && !node.hasAttribute('data-tooltip')) node.setAttribute('data-tooltip', value);
        node.removeAttribute('title');
      }
      if (node.querySelectorAll) node.querySelectorAll('[title]').forEach(el => {
        const value = el.getAttribute('title');
        if (value && !el.hasAttribute('data-tooltip')) el.setAttribute('data-tooltip', value);
        el.removeAttribute('title');
      });
    };
    if (typeof document !== 'undefined') convert(document.documentElement);
    if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined' && document.documentElement) {
      const observer = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(convert)));
      observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['title'] });
    }
  }

  async function bootstrap() {
    installPremiumTooltips();
    if (window.tmBridge && window.tmBridge.loadDb) {
      try {
        const dbData = await window.tmBridge.loadDb();
        if (dbData && Array.isArray(dbData.days) && (dbData.meta?.savedAt || 0) >= (state.meta?.savedAt || 0)) {
          const def = createDefaultState();
          state = {
            ...def, ...dbData,
            params: { ...def.params, ...(dbData.params || {}) },
            profile: { ...def.profile, ...(dbData.profile || {}) },
            lists: { ...def.lists, ...(dbData.lists || {}) },
            calcInputs: { ...def.calcInputs, ...(dbData.calcInputs || {}) },
            statsFilter: { ...def.statsFilter, ...(dbData.statsFilter || {}) },
            ui: { ...def.ui, ...(dbData.ui || {}) },
            ai: { ...def.ai, ...(dbData.ai || {}) },
            modeParams: { ...def.modeParams, ...(dbData.modeParams || {}) },
            modules: { ...def.modules, ...(dbData.modules || {}) },
            workspace: dbData.workspace || def.workspace
          };
        } else {
          await window.tmBridge.saveDb(state);
        }
        const p = await window.tmBridge.getDbPath();
        const dp = document.getElementById('dbPathDisplay');
        if (dp && p) dp.textContent = 'Файл базы данных на ПК: ' + p;
      } catch (e) { alert("Не удалось открыть базу. Проверьте файл и резервную копию .bak. " + e.message); return; }
    }
    updateNetStatus();
    renderAll();
    initModeChooser();
    window.addEventListener('beforeunload', () => {
      if (saveRevision && window.tmBridge?.flush) window.tmBridge.flush(state);
    });
    window.tmBridge?.ready?.();
  }

  bootstrap();
})();
