# TRADIX 0.5.6

## Observed market charts
- Workspace observer charts now use the shared exact-instrument and active-Analysis-host series selector, avoiding the previous local partial-match/source selection path.
- Price charts can show the observed range extrema as provisional local support/resistance references after at least five price observations.
- Volume and other labeled metrics remain selectable chart series when the open page visibly exposes those values. No synthetic market values are generated.

## Recoverable Workspace canvas
- Clearing a canvas now stores a snapshot of its widgets on that layout.
- Restore actions are available from the toolbar and the empty-canvas state.
- The empty-canvas action reopens the widget library so widgets can be added again.
- Restoring the canvas does not alter journal records or other workspace layouts.

## Validation
- JavaScript syntax checks and regression suite pass.
- This is a source archive; Windows Electron runtime and live broker/site compatibility have not been verified in this environment.
