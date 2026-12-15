Закрыть TRADIX, распаковать TRADIX-NativeCheck.zip в отдельную папку. Запустить Check-TRADIX.cmd внутри NativeCheck. Для другого пути перетащить TRADIX.exe на этот файл. Временный профиль, окно не трогать. Итог report.txt и native-artifacts/packaged. Exit 0 и Native checks passed означают прохождение. Отчёт может содержать локальные пути. Тест использует встроенный Node только для контроллера, приложение запускается штатно. Нужны доступ к example.org, example.com, Binance и Bybit. Внешний отказ также прерывает сценарий.

Исходники Windows с Node 22
npm ci
npm install --prefix .native-tools --ignore-scripts --no-save playwright-core@1.56.1
$env:NODE_PATH="$PWD\.native-tools\node_modules"
node tests/native-probe.cjs
node tests/stamp.cjs
node tests/native-ui.cjs
node tests/native-ui.cjs "$env:LOCALAPPDATA\Programs\TRADIX\TRADIX.exe"

Workflow native.yml запускается вручную на windows-2022. Проверять только на одноразовом runner, установка выполняется автоматически. Проверка viewport не заменяет системный DPI. Проба native-probe завершает TRADIX по таймауту, критерием минимального запуска служит marker window, приложение проверяется отдельно native-ui.