# TRADIX Launcher 1.0.0

- Added a separate Windows desktop launcher interface.
- Added detection and launch of the default TRADIX installation.
- Added configurable public GitHub Releases source.
- Added latest-release lookup and Windows installer download.
- Installation is delegated to the standard Windows installer; no silent install or privilege escalation.
- Added a Windows batch file to build the launcher installer.

Limitations: remote update checks require a configured public GitHub repository with a published `.exe` installer asset. Windows packaging and runtime have not been executed in this environment.
