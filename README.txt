TRADIX 0.3.3 — Personal Trading Intelligence Platform

Windows build:
1. Install Node.js LTS: https://nodejs.org/
2. Extract the archive into a separate folder.
3. Run BUILD_EXE.bat.
4. If NSIS is available/can be downloaded, the script creates and launches the TRADIX Setup installer.
5. If NSIS cannot be downloaded, the script tries a portable unpacked build and installs it under %LOCALAPPDATA%\Programs\TRADIX.

Build diagnostics:
- build-nsis.log — NSIS installer attempt
- build-dir.log — unpacked fallback attempt

Window:
- TRADIX opens maximized in a normal resizable window.
- Use the window restore button to make it smaller, then drag its edges to resize.
- F11 toggles optional fullscreen; Escape exits fullscreen.

Data:
The legacy TradeModel Pro v9 userData folder and database filename are intentionally preserved to keep existing local data accessible.


TRADIX 0.3.3
- Основная иконка приложения обновлена на утверждённый орбитальный знак TRADIX.
- Настройки Google Gemini перенесены в Конструктор TRADIX → Конструктор моделей AI.
- История AI и существующие настройки сохраняются; неподключённые провайдеры отмечены как будущие.


TRADIX 0.3.4 — Workspace:
- Открой вкладку Workspace.
- Создавай несколько макетов и вкладок внутри каждого макета.
- Добавляй карточки, меняй размер S/M/L, перемещай перетаскиванием или стрелками.
- Заметки сохраняются вместе с макетом.
- Твоя выбранная иконка используется в Windows-сборке.


TRADIX v0.4.8: configurable passive-observer metric widgets and line/area/bar mini charts. See CHANGELOG_TRADIX_0.4.8.md.


TRADIX v0.5.0 — Passive Observer Market Widgets
- Workspace market widgets no longer require Twelve Data API keys or fetch external market candles.
- Open a site in Analysis; TRADIX passively reads visible text, table rows and visible accessibility labels.
- Select a detected instrument in Analysis to filter the mini chart and Workspace observer widgets.
- Market values are only displayed when they can be read from the visible page.
- Changing the app name updates the visible brand and Electron window title.

TRADIX v0.5.2: Performance maintenance. State persistence is debounced; passive Analysis sampling is throttled to 8 seconds with overlap protection and smaller snapshots; Workspace observation widgets refresh every 5 seconds.

TRADIX v0.5.4: cache canvas chart renders, avoid redundant observation scans while hidden, and remove array-copy overhead when finding the latest matching instrument. See CHANGELOG_TRADIX_0.5.4.md.

TRADIX 0.6.0
See CHANGELOG_TRADIX_0.6.0.md for passive observation history windows and instrument analytics.

TRADIX 0.7.0 — Analysis Market Intelligence Terminal
- Analysis now uses a desktop two-column terminal layout: embedded website on the left and passive market observation tools on the right.
- The observation sidebar includes a selected-sample summary (latest sampled price, sample change, min/max, sample count and update time), history chart, statistics and observation log.
- The layout stacks on narrow windows and retains the fullscreen browser option.
- Values remain limited to data visibly exposed by the active site. This is not a broker execution feed or a guaranteed exchange OHLC feed.
- See CHANGELOG_TRADIX_0.7.0.md.
