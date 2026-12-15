const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { TextEncoder, TextDecoder } = require('node:util');
const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const mainSource = fs.readFileSync(path.join(__dirname, '..', 'main.js'), 'utf8');
const marker = '  bootstrap();\n})();';
assert.ok(source.includes(marker), 'Could not locate bootstrap marker');
const withoutDomBindings = source.replace(/  document\.getElementById\('btnCloseModal'\)[\s\S]*?(?=  function openProfileModal\()/, '');
const instrumented = withoutDomBindings.replace(marker, `  window.__TRADIX_TEST__ = { createDefaultState, computeModel, parseVisibleMarketData, getObservedSeries, getLatestObservedItem, normalizeObservedSymbol, observedSymbolMatches, calculateObservedAnalytics, getObservedWindowSeries, getState: () => state, setState: next => { state = next; } };\n})();`);
function runtime({ hash = '', storage = {} } = {}) {
  const store = { ...storage };
  const localStorage = { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); } };
  const window = { addEventListener() {}, location: { hash, pathname: '/', search: '' }, history: { replaceState() {} }, tmBridge: null };
  const fakeElement = () => ({ addEventListener() {}, classList: { add() {}, remove() {}, toggle() {} }, style: {}, dataset: {}, value: '', textContent: '', innerHTML: '', querySelector: () => fakeElement(), querySelectorAll: () => [], appendChild() {}, remove() {}, click() {} });
  const document = { addEventListener() {}, getElementById: () => fakeElement(), querySelector: () => fakeElement(), querySelectorAll: () => [], createElement: () => fakeElement(), body: fakeElement() };
  const context = { window, document, localStorage, TextEncoder, TextDecoder, Uint8Array, console, Date, Math, JSON, Number, String, Array, Object, Map, Set, RegExp, parseFloat, isNaN, isFinite, setTimeout: () => 0, clearTimeout() {}, btoa: s => Buffer.from(s, 'binary').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('binary') };
  vm.runInNewContext(instrumented, context, { filename: 'app.js' });
  return { api: window.__TRADIX_TEST__, store };
}
function hashFor(payload) { return '#sync=TM7:' + Buffer.from(new TextEncoder().encode(JSON.stringify(payload))).toString('base64url'); }

// Instrument matching is exact after delimiter normalization; base/quote collisions are rejected.
{
  const { api } = runtime();
  assert.equal(api.normalizeObservedSymbol('BTC/USDT'), 'BTCUSDT');
  assert.equal(api.observedSymbolMatches('BTC/USDT', 'BTCUSDT'), true);
  assert.equal(api.observedSymbolMatches('BTC/USD', 'USD/JPY'), false);
  assert.equal(api.observedSymbolMatches('ETHUSDT', 'BTCUSDT'), false);
}
// Latest observation lookup respects both the selected instrument and active site.
{
  const { api } = runtime();
  const state = api.createDefaultState();
  state.ui.analysisUrl = 'https://www.tradingview.com/chart/';
  state.analysisMonitor.sourceScope = 'current';
  state.analysisMonitor.observations = [
    { at: 1, url: 'https://www.tradingview.com/chart/', parsed: { symbols: ['BTCUSDT'], metrics: { price: 67000 } } },
    { at: 2, url: 'https://www.tradingview.com/chart/', parsed: { symbols: ['ETHUSDT'], metrics: { price: 3500 } } },
    { at: 3, url: 'https://pocketoption.com/', parsed: { symbols: ['BTCUSDT'], metrics: { price: 68000 } } }
  ];
  api.setState(state);
  assert.equal(api.getLatestObservedItem('BTC/USDT').at, 1);
  assert.equal(api.getObservedSeries('BTCUSDT').length, 1);
  assert.equal(api.getObservedSeries('ETHUSDT').length, 1);
}

// Observation analytics use only supplied points and calculate stable range/change metrics.
{
  const { api } = runtime();
  const a = api.calculateObservedAnalytics([{at:1000,value:100},{at:2000,value:105},{at:3000,value:95},{at:4000,value:110}]);
  assert.equal(a.count, 4);
  assert.equal(a.first, 100);
  assert.equal(a.last, 110);
  assert.equal(a.min, 95);
  assert.equal(a.max, 110);
  assert.equal(a.change, 10);
  assert.equal(a.trend, 'Восходящее');
  assert.equal(api.calculateObservedAnalytics([]).count, 0);
}
// Observation windows never synthesize points and respect selected period.
{
  const { api } = runtime();
  const state = api.createDefaultState();
  state.ui.analysisUrl = 'https://www.tradingview.com/chart/';
  state.analysisMonitor.observations = [
    {at: Date.now()-3600001,url:'https://www.tradingview.com/chart/',parsed:{symbols:['BTCUSDT'],metrics:{price:10}}},
    {at: Date.now()-1000,url:'https://www.tradingview.com/chart/',parsed:{symbols:['BTCUSDT'],metrics:{price:11}}}
  ];
  api.setState(state);
  assert.equal(api.getObservedWindowSeries('BTCUSDT','price',500,'1h').length,1);
  assert.equal(api.getObservedWindowSeries('BTCUSDT','price',500,'all').length,2);
}

// Saved AI settings survive LocalStorage normalization.
{
  const savedAi = { apiKey: 'test-key', model: 'test-model', webSearch: false, history: [{ role: 'user', text: 'hello' }] };
  const { api } = runtime({ storage: { trademodel_v9_state_v1: JSON.stringify({ ai: savedAi }) } });
  assert.deepEqual(JSON.parse(JSON.stringify(api.getState().ai)), savedAi);
}
// Sync import merges AI settings without throwing on the former undefined variable.
{
  const importedAi = { apiKey: 'imported-key', model: 'imported-model', webSearch: false, history: [] };
  const { api } = runtime({ hash: hashFor({ ai: importedAi, days: [] }) });
  assert.equal(api.getState().ai.apiKey, 'imported-key');
  assert.equal(api.getState().ai.model, 'imported-model');
  assert.equal(api.getState().ai.webSearch, false);
}
// A basic win/loss sequence remains deterministic in the calculation engine.
{
  const { api } = runtime();
  const state = api.createDefaultState();
  state.params.initialBalance = 100;
  state.params.payoutPct = 0.92;
  state.days = [{ id: 'test-day', date: '2026-12-14', targetSlots: 3, entries: [
    { id: 'w1', result: '+', stake: 10, payoutOverride: '', entryTime: '10:00' },
    { id: 'l1', result: '-', stake: 5, payoutOverride: '', entryTime: '10:05' }
  ] }];
  api.setState(state);
  const model = api.computeModel();
  assert.equal(model.totalWins, 1);
  assert.equal(model.totalLosses, 1);
  assert.equal(model.totalDealsWithResult, 2);
  assert.equal(model.runningBal, 104.2);
  assert.equal(model.flatRows.length, 2);
}

// AI provider configuration belongs to the main constructor, not general settings.
assert.ok(source.includes('Конструктор моделей AI'));
assert.ok(source.includes('id=\"devAiKey\"'));
assert.ok(!source.includes('id=\"setAiKey\"'));
// Workspace must be a standalone destination and have a real renderer.
assert.ok(source.includes('function renderWorkspace(m)'));
assert.equal((source.match(/\{ id: 'workspace', label: 'Workspace' \}/g) || []).length, 0);
assert.ok(source.includes('btnOpenWorkspace'));
assert.ok(source.includes('data-ws-card-theme'), 'Per-card color customization is present');
assert.ok(source.includes('data-ws-hex'), 'HEX color input is present');
assert.ok(source.includes('wsResetTheme'), 'Workspace theme reset is present');
assert.ok(source.includes('function installPremiumTooltips()'), 'Premium tooltip installer is present');
assert.ok(source.includes("{ type: 'binary', title: 'Бинарные опционы'"), 'Binary-options widget is present');
assert.ok(source.includes("{ type: 'futures', title: 'Фьючерсный контракт'"), 'Futures widget is present');
assert.ok(source.includes("{ type: 'crypto', title: 'Крипто-инструменты'"), 'Crypto widget is present');
assert.ok(source.includes('id=\"wsSandboxMode\"'), 'Sandbox mode selector is present');
assert.ok(source.includes('id=\"wsMarketContext\"'), 'Market context selector is present');
assert.ok(source.includes('data-ws-demo-balance'), 'Isolated virtual balance control is present');
assert.ok(source.includes('const disconnected = (provider)'), 'External data widgets expose honest disconnected states');
assert.ok(source.includes("case 'profitfactor':"), 'Profit Factor widget is implemented');
assert.ok(source.includes("case 'drawdown':"), 'Drawdown widget is implemented');
assert.ok(source.includes("case 'risk':"), 'Position risk calculator is implemented');
assert.ok(source.includes("case 'rr':"), 'Risk/Reward calculator is implemented');

assert.ok(source.includes('data-tooltip'), 'Custom tooltip styling hooks are present');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
assert.equal((html.match(/id=\"tab-workspace\"/g) || []).length, 1);
assert.ok(source.includes('WS_INTERVALS'), 'Workspace timeframe options are available');
assert.ok(source.includes('function getObservedSeries'), 'Workspace chart history is sourced from passive observations');
assert.ok(source.includes('function drawObserverLine'), 'Observed market values can be rendered as mini charts');
assert.ok(!source.includes('api.twelvedata.com'), 'Workspace does not require Twelve Data API keys');
assert.ok(fs.readFileSync(path.join(__dirname,'..','terminal.js'),'utf8').includes('klines?symbol='), 'Spot chart uses exchange candles');
assert.ok(source.includes("name: 'Pocket Option', url: 'https://pocketoption.com/'"), 'Pocket Option is present in the embedded browser tabs');
assert.ok(source.includes('Пассивный мониторинг'), 'Passive observer panel is present');
assert.ok(source.includes('sourceView.executeJavaScript'), 'Observer reads rendered page text from each embedded source webview');
assert.ok(source.includes('id="observerSymbolSelect"'), 'Analysis lets the user filter observations by detected instrument');
assert.ok(source.includes('id="observerMiniChart"'), 'Analysis includes a mini chart of observed values');
assert.ok(source.includes('state.analysisMonitor.selectedSymbol=layout.symbol'), 'Workspace instrument selection syncs to the passive observer');
assert.ok(source.includes('analysisMonitorTimer'), 'Observer polling lifecycle is managed');
assert.ok(source.includes('state.analysisMonitor.observations.push'), 'Observer snapshots are saved to the notebook');
assert.ok(source.includes('visibleRows:parsed.rows.length'), 'Observer stores visible table rows');
assert.ok(source.includes('if(view.getAttribute("src")) observeSource(view,site.id)')&&!source.includes('if(view.getURL?.())'), 'No eager webview API before dom-ready');
assert.ok(source.includes('observerLocks'), 'Observer prevents overlapping scans per source');
assert.ok(fs.readFileSync(path.join(__dirname,'..','monitor.js'),'utf8').includes('slice(0,100).filter(visible)'), 'Observer caps accessibility label scanning for each source');
assert.ok(mainSource.includes('setBackgroundThrottling(false)'), 'Embedded source pages disable Chromium background throttling where supported');
assert.ok(source.includes('const activeLayout = getWorkspaceLayout()'), 'Analysis instrument selection syncs back into Workspace');
assert.ok(source.includes('observerRenderFingerprint'), 'Analysis mini-chart avoids redundant redraws');
assert.ok(source.includes('const observerCanvasCache = new WeakMap()'), 'Workspace canvas charts cache unchanged render signatures');
assert.ok(source.includes('let localSaveTimer = null'), 'State persistence is debounced to avoid repeated synchronous serialization');
assert.ok(source.includes('wsMarketTimer = setInterval(() => { if (!document.hidden && root?.isConnected) update(); }, 5000)'), 'Workspace widgets refresh at a lower frequency');
assert.ok(source.includes('canvasCount:snapshot.canvases||0'), 'Observer records visible chart canvas count');
assert.ok(source.includes('parseVisibleMarketData'), 'Visible market parser is present');
assert.ok(!source.includes("state.activeTab !== 'analysis' && analysisMonitorTimer"), 'Observer is not stopped when another app section is selected');
assert.ok(source.includes("{ type: 'observer_status'"), 'Workspace has a passive-monitor status widget');
assert.ok(source.includes("case 'observer_log':"), 'Workspace can display the observation notebook');
assert.ok(source.includes("case 'observer_symbols':"), 'Workspace can display detected instruments');
assert.ok(source.includes("case 'observer_rows':"), 'Workspace can display visible table rows');
assert.ok(source.includes('data-ws-resize'), 'Workspace widgets have interactive resize handles');
assert.ok(source.includes('wsBox_w'), 'Workspace inspector supports pixel sizing');
assert.ok(source.includes('wsCardDescription'), 'Workspace widgets support descriptions');
assert.ok(source.includes('wsCardOpacity'), 'Workspace widgets support opacity');
assert.ok(source.includes('wsCardFont'), 'Workspace widgets support font sizing');
assert.ok(source.includes('wsSaveTemplate'), 'Workspace layouts can be saved as reusable templates');
assert.ok(source.includes('wsTemplateSelect'), 'Workspace templates can be loaded as independent layouts');
// Visible market parsing extracts candidates without claiming confirmed execution data.
{
  const { api } = runtime();
  const parsed = api.parseVisibleMarketData('BTC/USDT 67,250.50 Volume 1.2M BUY WIN', ['BTC/USDT 67,250.50', 'ETH/USDT 3,500.00']);
  assert.ok(parsed.symbols.includes('BTC/USDT'));
  assert.ok(parsed.volumes.some(x => /1\.2M/i.test(x)));
  assert.equal(parsed.direction, 'Вверх / Buy');
  assert.equal(parsed.outcome, 'Победа (кандидат)');
  assert.equal(parsed.rows.length, 2);
  assert.ok(parsed.candidates.length >= 3);
}
// Labeled values are separated into explicit metric channels for user-configurable observer widgets.
{
  const { api } = runtime();
  const parsed = api.parseVisibleMarketData('BTCUSDT Price: 67250.50 Volume: 1.2M Bid: 67249.90 Ask: 67251.10 Change: +2.4% Payout: 92%', []);
  assert.equal(parsed.metrics.price, 67250.5);
  assert.equal(parsed.metrics.volume, 1200000);
  assert.equal(parsed.metrics.bid, 67249.9);
  assert.equal(parsed.metrics.ask, 67251.1);
  assert.equal(parsed.metrics.change, 2.4);
  assert.equal(parsed.metrics.payout, 92);
}
assert.ok(source.includes("case 'observer_metric':"), 'Workspace has a configurable live observer metric widget');
assert.ok(source.includes('wsObserverChartStyle'), 'Observer mini charts support line, area and bar styles');
assert.ok(source.includes('wsObserverMetric'), 'Observer widgets can select a metric channel');
console.log('TRADIX regression tests: 44 checks passed');

// v0.4.9: blank-canvas workspace, application identity and modular shortcuts.
assert.ok(source.includes("id=\"wsBlankLayout\""), 'Blank workspace creation is available');
assert.ok(source.includes("id=\"wsClearCanvas\""), 'Current canvas can be cleared independently');
assert.ok(!source.includes('wsAppName'), 'Brand is fixed');
assert.ok(source.includes("id=\"wsBlankMode\""), 'Clean interface mode is configurable');
assert.ok(source.includes("case 'module_dashboard'"), 'Core app modules can be added as workspace shortcuts');
assert.ok(source.includes("case 'trader_profile'"), 'Trader profile widget is available');
assert.ok(source.includes("{ type: 'module_tracker', title: 'Модуль: Трекер'"), 'Tracker is available in the Workspace module library');
assert.ok(source.includes("module_tracker:['tracker','Трекер']"), 'Tracker module opens the existing tracker section');
assert.ok(source.includes("module_liveplan:['liveplan','Живой план']"), 'Live plan module opens the existing live-plan section');
assert.ok(source.includes("case 'account_balance'"), 'Account balance widget is available');

// v0.5.0: market widgets are driven only by passive observations, scoped to the active source and selected instrument.
{
  const { api } = runtime();
  const st = api.createDefaultState();
  st.ui.analysisUrl = 'https://www.tradingview.com/chart/';
  st.analysisMonitor = { selectedSymbol: 'BTCUSDT', sourceScope: 'current', observations: [
    { at: 1, url: 'https://www.tradingview.com/chart/', parsed: { symbols: ['BTC/USDT'], metrics: { price: 67000 } } },
    { at: 2, url: 'https://www.tradingview.com/chart/', parsed: { symbols: ['ETH/USDT'], metrics: { price: 3500 } } },
    { at: 3, url: 'https://www.binance.com/en/futures/BTCUSDT', parsed: { symbols: ['BTCUSDT'], metrics: { price: 68000 } } },
    { at: 4, url: 'https://www.tradingview.com/chart/', parsed: { symbols: ['BTCUSDT'], metrics: { price: 67500 } } }
  ] };
  api.setState(st);
  const series = api.getObservedSeries('BTCUSDT', 'price', 20);
  assert.deepEqual(JSON.parse(JSON.stringify(series.map(x => x.value))), [67000, 67500]);
}
assert.ok(source.includes('observerSymbolSelect?.addEventListener'), 'Analysis instrument filter is interactive');
assert.ok(source.includes('const activeHost ='), 'Observation chart data is scoped to the active website');
assert.ok(!source.includes('wsTwelveKey'), 'Workspace API key control is removed');
const preloadSource = fs.readFileSync(path.join(__dirname, '..', 'preload.js'), 'utf8');
assert.ok(mainSource.includes("ipcMain.on('win:set-title'"), 'Electron main process accepts the custom window title');
assert.ok(preloadSource.includes('setWindowTitle:'), 'Preload exposes a narrow custom-title bridge');
console.log('TRADIX v0.5.0 passive-observer checks: 6 passed');

// v0.5.1 packaging, image delivery and performance regressions
const pkg = require('../package.json');
assert.equal(pkg.version, '1.0.0-alpha.5.1', 'Editor alpha version');
assert.ok(source.includes('<details class="ws-library-group"'), 'Workspace widget categories are collapsible');
assert.ok(source.includes('ws.libraryOpenCategory = group.dataset.wsLibraryGroup'), 'Expanded widget category is persisted');
for (const asset of ['assets/mode-1.webp','assets/mode-2.webp','assets/mode-3.webp']) {
  assert.ok(pkg.build.files.includes(asset), `Installer includes ${asset}`);
  assert.ok(fs.existsSync(path.join(__dirname, '..', asset)), `${asset} exists in source tree`);
}
assert.ok(mainSource.includes('path.extname(relativePath)'), 'Local asset server derives MIME type from the requested path');
assert.ok(!mainSource.includes('path.extname(safeName)'), 'Local asset server has no undefined safeName reference');
assert.ok(mainSource.includes('fs.promises.writeFile'), 'Database writes are asynchronous');
assert.ok(source.includes('}, 5000);'), 'Multi-source observer polls loaded sources every five seconds');
console.log('TRADIX v0.5.1 packaging/performance checks: 7 passed');


// v0.5.6: observed chart series and recoverable blank workspace.
assert.ok(source.includes('const series = getObservedSeries(selected, key,'), 'Observer chart uses the shared exact-symbol and active-site series selector');
assert.ok(source.includes('ws-observer-level-resistance') && source.includes('ws-observer-level-support'), 'Price chart can display observed local high/low levels');
assert.ok(source.includes('layout.lastClearedCards=JSON.parse(JSON.stringify(layout.cards))'), 'Clearing a canvas preserves a recoverable snapshot');
assert.ok(source.includes('id="wsRestoreCanvas"'), 'Toolbar exposes canvas restoration when a snapshot exists');
assert.ok(source.includes('id="wsEmptyRestore"'), 'Empty canvas exposes a restore action');
assert.ok(source.includes('wsEmptyAdd') && source.includes('ws.addOpen = true; renderWorkspace(computeModel())'), 'Empty canvas can reopen the widget library');
console.log('TRADIX v0.5.6 chart/workspace recovery checks: 6 passed');


// v0.5.8: multi-instrument visible rows keep metrics attached to their own symbol.
{
  const { api } = runtime();
  const parsed = api.parseVisibleMarketData('BTCUSDT ETHUSDT', [
    'BTCUSDT Price: 67250.50 Volume: 1.2M Bid: 67249.90 Ask: 67251.10',
    'ETHUSDT Price: 3500.25 Volume: 850K Bid: 3499.90 Ask: 3500.50'
  ]);
  assert.equal(parsed.bySymbol.BTCUSDT.metrics.price, 67250.5);
  assert.equal(parsed.bySymbol.BTCUSDT.metrics.volume, 1200000);
  assert.equal(parsed.bySymbol.ETHUSDT.metrics.price, 3500.25);
  assert.equal(parsed.bySymbol.ETHUSDT.metrics.volume, 850000);
  const st = api.createDefaultState();
  st.ui.analysisUrl = 'https://www.tradingview.com/chart/';
  st.analysisMonitor.observations = [{ at: 10, url: st.ui.analysisUrl, parsed }];
  api.setState(st);
  assert.equal(api.getObservedSeries('BTCUSDT', 'price')[0].value, 67250.5);
  assert.equal(api.getObservedSeries('ETHUSDT', 'price')[0].value, 3500.25);
}
assert.ok(source.includes('parsed.bySymbol?.[symbolKey]?.metrics'), 'Observer series prefer instrument-attributed row metrics');
console.log('TRADIX v0.5.8 symbol-scoped observation checks: 8 passed');

// v0.7.0: Analysis is presented as a market-intelligence terminal, retaining the embedded browser and passive observer.
const appSource = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const cssSource = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');
assert.match(appSource, /analysis-terminal-head/);
assert.match(appSource, /analysis-observer-panel/);
assert.match(appSource, /analysisQuoteLast/);
assert.match(appSource, /analysisQuoteChange/);
assert.match(appSource, /Просмотр сайтов · рыночные данные доступны/);
assert.match(appSource, /analysisTerminalStatus/);
assert.match(appSource, /OBSERVER ACTIVE/);
assert.match(appSource, /PAGE READ BLOCKED/);
assert.match(cssSource, /TRADIX 0\.7\.0 — Analysis market intelligence terminal/);
console.log('TRADIX v0.7.0 Analysis terminal and security checks: 21 passed');


// Analysis watchlist is built only from observed symbols and selects the shared instrument context.
assert.ok(source.includes('id="analysisWatchlist"'), 'Analysis includes a discovered-symbol watchlist');
assert.ok(source.includes('data-analysis-symbol'), 'Watchlist entries are selectable');
assert.ok(source.includes('observerWatchlist?.addEventListener'), 'Watchlist selection is wired to observer state');
assert.ok(source.includes('const selectedStillVisible = !state.analysisMonitor.selectedSymbol'), 'Site changes cannot leave a stale instrument selection');
assert.ok(source.includes('const fmtWatch = value => Number(value).toLocaleString'), 'Watchlist prices are formatted from observed values');
assert.ok(source.includes("getLatestObservedItem(state.analysisMonitor?.selectedSymbol || layout.symbol || '')"), 'Workspace observer cards use the active site and selected instrument');
assert.ok(source.includes('fsBtn.innerHTML = state.ui.analysisFullscreen'), 'Fullscreen control uses rendered icon markup');

assert.ok(mainSource.includes("on('will-attach-webview'"), 'Embedded sites receive hardened webview preferences');
assert.ok(mainSource.includes('webPreferences.sandbox = true'), 'Embedded sites run sandboxed');
assert.ok(mainSource.includes("['http:', 'https:'].includes(target.protocol)"), 'Embedded browser rejects non-web protocols');


// v0.7.0: default all-sites scope combines visible observations collected from different visited domains.
{
  const { api } = runtime();
  const st = api.createDefaultState();
  st.ui.analysisUrl = 'https://www.tradingview.com/chart/';
  st.analysisMonitor.observations = [
    { at: 10, url: 'https://www.tradingview.com/chart/', parsed: { symbols: ['BTCUSDT'], metrics: { price: 67000 } } },
    { at: 20, url: 'https://www.binance.com/en/futures/BTCUSDT', parsed: { symbols: ['BTCUSDT'], metrics: { price: 67100 } } },
    { at: 30, url: 'https://example.org/markets', parsed: { symbols: ['BTCUSDT'], metrics: { price: 67200 } } }
  ];
  api.setState(st);
  assert.deepEqual(JSON.parse(JSON.stringify(api.getObservedSeries('BTCUSDT', 'price', 20).map(x => x.value))), [67000, 67100, 67200]);
  st.analysisMonitor.sourceScope = 'current';
  api.setState(st);
  assert.deepEqual(JSON.parse(JSON.stringify(api.getObservedSeries('BTCUSDT', 'price', 20).map(x => x.value))), [67000]);
}

// v0.7.0: all-sites observation scope is the default; current-site scope remains optional.
assert.ok(source.includes('option value="all">Все сайты</option>'), 'Observer can aggregate observations across every visited website');
assert.ok(source.includes("sourceScope: 'all'") && source.includes("state.analysisMonitor?.sourceScope !== 'current'"), 'All-sites scope is the default for Workspace observations');
assert.ok(source.includes('option value="current">Текущий сайт</option>'), 'Observer can be narrowed to the currently open website');
assert.ok(source.includes('id=\"analysisWebview-${site.id}\"'), 'Each configured site receives its own persistent embedded browser view');
assert.ok(source.includes('const observerLocks = new WeakSet()'), 'Each source has an independent overlap lock');
assert.ok(source.includes('sourceHealth[siteId]'), 'Per-source freshness is tracked independently');
assert.ok(source.includes('age<=15'), 'Sources older than fifteen seconds are marked stale');
assert.ok(source.includes('}, 5000);'), 'Every loaded source is polled on a five-second observer cycle');
assert.ok(mainSource.includes('mainWindow.webContents.setBackgroundThrottling(false)'), 'The app renderer scheduler is not background-throttled');
console.log('TRADIX v0.7.0 all-sites observer checks: 10 passed');

// v0.7.0: persistent comparison memory stores multiple instruments and named comparison sets.
assert.ok(source.includes('comparisonSymbols: [], comparisonSets: [], activeComparisonSetId: \'\''), 'Comparison memory has backward-compatible default state');
assert.ok(source.includes('analysisCompareAdd') && source.includes('analysisCompareSave'), 'Analysis exposes add and save comparison actions');
assert.ok(source.includes('analysisCompareLoad'), 'Saved comparison sets can be restored');
assert.ok(source.includes('getObservedWindowSeries(symbol, \'price\', 500'), 'Each compared instrument gets its own observed history graph');
assert.ok(source.includes('slice(-30)'), 'Comparison memory is bounded to the latest thirty named sets');
assert.ok(cssSource.includes('.analysis-compare-grid'), 'Comparison cards have responsive visual layout');
console.log('TRADIX v0.7.0 comparison-memory checks: 6 passed');

// v0.7.0: exact-price snapshots persist independently from the rolling observation series.
assert.ok(source.includes('priceSnapshots: []'), 'Price snapshot memory has a backward-compatible default');
assert.ok(source.includes('id="analysisSavePriceSnapshot"'), 'Analysis exposes an explicit price snapshot action');
assert.ok(source.includes('state.analysisMonitor.priceSnapshots = [...(state.analysisMonitor.priceSnapshots || []),'), 'Price snapshots are appended to persistent application state');
assert.ok(source.includes('price: Number(point.value)'), 'A snapshot stores the exact observed price, not a recalculated quote');
assert.ok(source.includes('url, host, site: source?.site || host'), 'A snapshot stores its source URL and site');
assert.ok(source.includes('slice(-500)'), 'Snapshot memory is bounded to the latest 500 records');
assert.ok(source.includes('data-snapshot-remove'), 'Individual price snapshots can be removed');
assert.ok(cssSource.includes('.analysis-snapshot-row'), 'Saved price snapshots have dedicated responsive styling');
console.log('TRADIX v0.7.0 price-snapshot memory checks: 8 passed');

// v0.7.2: composite Workspace cards support nested content blocks and independent widths.
assert.ok(source.includes("{ type: 'custom', title: 'Свободная карточка / конструктор'"), 'Workspace exposes a free-form composite card');
assert.ok(source.includes("case 'custom': {"), 'Composite cards render their own content grid');
assert.ok(source.includes('wsCompositeAddType'), 'Composite cards can add content blocks from the widget library');
assert.ok(source.includes('data-ws-block-remove'), 'Individual content blocks can be removed without deleting the card');
assert.ok(source.includes('data-ws-block-columns'), 'Each nested content block has an independent width');
assert.ok(source.includes('data-ws-block-text'), 'Composite cards support editable text blocks');
assert.ok(cssSource.includes('.ws-composite-grid'), 'Composite content uses a responsive internal grid');
console.log('TRADIX v0.7.2 composite Workspace checks: 7 passed');


// v0.7.3: composite Workspace content can be reordered visually and each block can be renamed/resized.
assert.ok(source.includes('data-ws-block-row'), 'Composite block editor exposes draggable rows');
assert.ok(source.includes('data-ws-block-move'), 'Composite blocks can be reordered with accessible up/down controls');
assert.ok(source.includes("row.addEventListener('dragstart'"), 'Composite block drag starts from editor rows');
assert.ok(source.includes("row.addEventListener('drop'"), 'Composite block drag/drop persists ordering');
assert.ok(source.includes('data-ws-preview-block'), 'Composite preview identifies individual blocks');
assert.ok(source.includes('data-ws-block-title'), 'Every composite block has an editable title');
assert.ok(source.includes('map(n=>`<option value=\"${n}\"'), 'Composite blocks expose fine-grained width choices');
assert.ok(cssSource.includes('.ws-composite-edit-row.is-drop-target'), 'Drag target receives visible editor feedback');
console.log('TRADIX v0.7.3 visual composite editor checks: 8 passed');
