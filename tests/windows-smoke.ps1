$ErrorActionPreference = 'Stop'
$pkg = Get-Content package.json -Raw | ConvertFrom-Json
$root = Join-Path ([IO.Path]::GetTempPath()) ('TradixSmoke-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $root | Out-Null
$profileDir = Join-Path $root 'profile'
New-Item -ItemType Directory -Path $profileDir | Out-Null
$db = Join-Path $profileDir 'trademodel_v9_db.json'
@{ days = @(); profile = @{name='Smoke'}; meta = @{savedAt=100}; probe = 'retained' } | ConvertTo-Json -Depth 10 | Set-Content $db -Encoding utf8NoBOM
$exe = Join-Path $PWD 'dist/win-unpacked/TRADIX.exe'
if ($env:GITHUB_ACTIONS -eq 'true' -and $env:RUNNER_ENVIRONMENT -eq 'github-hosted') {
  $exe = Join-Path $env:LOCALAPPDATA 'Programs/TRADIX/TRADIX.exe'
  if (Test-Path $exe) {throw 'Clean runner required'}
  $installer = Start-Process -FilePath (Join-Path $PWD 'dist/TRADIX Setup.exe') -ArgumentList '/S',('/D=' + (Split-Path $exe)) -PassThru -WindowStyle Hidden
  if (!$installer.WaitForExit(180000) -or $installer.ExitCode -ne 0) {throw 'Installer failure'}
}
foreach ($round in 1,2) {
  $env:TRADIX_HEALTH = [guid]::NewGuid().ToString('N')
  $marker = Join-Path ([IO.Path]::GetTempPath()) ('tradix-' + $env:TRADIX_HEALTH + '.ready')
  $child = Start-Process -FilePath $exe -ArgumentList ('"--user-data-dir=' + $profileDir + '"') -WindowStyle Hidden -PassThru
  try {
    $timer=[Diagnostics.Stopwatch]::StartNew()
    while (!(Test-Path $marker)) {
      if ($child.HasExited) {throw "TRADIX exited with code $($child.ExitCode) before app:ready"}
      if ($timer.Elapsed.TotalSeconds -gt 45) {throw 'Startup timeout'}
      Start-Sleep -Milliseconds 300
    }
    if ((Get-Content $marker -Raw) -ne $pkg.version) {throw 'Unexpected app version'}
    if (!$child.CloseMainWindow() -or !$child.WaitForExit(15000)) {throw 'Unable to close app'}
    if ((Get-Content $db -Raw | ConvertFrom-Json).probe -ne 'retained') {throw 'Profile data lost'}
    Write-Host "Launch $round passed"
  } finally {
    if (!$child.HasExited) {$child.Kill()}
    Remove-Item Env:TRADIX_HEALTH -ErrorAction SilentlyContinue
  }
}
