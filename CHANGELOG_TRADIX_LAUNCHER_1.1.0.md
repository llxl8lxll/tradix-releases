# TRADIX Launcher 1.1.0

- Reworked the launcher UI into a simple open/check/review/install flow.
- Added release notes and installer size display.
- Added strict HTTPS host allow-list and redirect limits for GitHub release downloads.
- Added installer size limits and temporary-file cleanup on failure.
- Requires GitHub Releases SHA-256 asset digest and verifies the downloaded installer before execution.
- Creates a timestamped backup of `%APPDATA%\\TradeModel Pro v9` before an update.
- Added operation locking and explicit confirmation before installation.
- Hardened renderer isolation with sandboxed BrowserWindow settings.

Limitations:
- A public GitHub release repository and a Windows installer asset are still required.
- Code signing and real Windows build/runtime verification remain required before production distribution.
- The launcher starts the standard NSIS installer; it does not silently force-close TRADIX or promise automatic rollback.
- On launcher startup, automatically checks the configured release channel; if already current, launches TRADIX. If an update exists, asks before downloading/installing.
- After the standard installer exits successfully, automatically starts TRADIX.
- Blocks update while TRADIX.exe is running to avoid backing up a database during writes.
