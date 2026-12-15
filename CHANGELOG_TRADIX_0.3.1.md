# TRADIX 0.3.1

- Fixed Windows build script paths for the renamed TRADIX executable and installer.
- Added detailed NSIS and unpacked-build logs.
- Added a fallback that installs the unpacked TRADIX build if NSIS cannot be downloaded.
- Added a custom TRADIX orbital Windows icon.
- TRADIX now starts fullscreen; F11 toggles fullscreen and Escape exits it.
- Preserved the legacy Electron userData identity and database location.

Validation performed in this environment:
- Node syntax checks passed for main.js, app.js, preload.js and regression tests.
- Existing regression suite: 3 tests passed.
- A native Windows electron-builder packaging run was not available in this environment; the included batch file must be run on Windows to verify the installer on the user's machine.
