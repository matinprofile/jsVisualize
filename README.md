# jsVisualize

Small, accessible, dependency-free visual components for the web.

**Version 2.0.0** is a modernized continuation of the original 2018 percentage-grid experiment. It keeps the original goal—simple visual communication in the browser—while introducing a documented API, input validation, component lifecycle methods, automated tests and CI.

## Components

- **PercentageGrid** — a responsive grid of filled and unfilled cells.
- **ProgressBar** — an accessible horizontal progress indicator.

No runtime dependencies are required. The source uses native browser APIs and ES modules.

## Quick start

```html
<div id="completion"></div>
<script type="module">
  import { PercentageGrid } from "./src/index.js";

  const completion = new PercentageGrid("#completion", {
    value: 56,
    columns: 10,
    label: "Project completion"
  });

  // Update without adding duplicate DOM elements.
  completion.setValue(72);

  // Remove the component when it is no longer needed.
  // completion.destroy();
</script>
```

For a progress bar:

```js
import { ProgressBar } from "./src/index.js";

const upload = new ProgressBar("#upload", {
  value: 25,
  label: "Upload progress",
  fillColor: "#15803d"
});

upload.setValue(80);
```

## API

### `new PercentageGrid(target, options)`

| Option | Default | Description |
|---|---:|---|
| `value` | `0` | Percentage from 0 to 100. |
| `total` | `100` | Number of cells, from 1 to 1000. |
| `columns` | `10` | Number of columns, from 1 to 100. |
| `filledColor` | `#2563eb` | Filled-cell colour. |
| `emptyColor` | `#e5e7eb` | Empty-cell colour. |
| `gap` | `4px` | CSS grid gap. |
| `label` | `Completion` | Accessible description. |

Methods: `setValue(number)`, `destroy()`.

### `new ProgressBar(target, options)`

Options: `value`, `label`, `height`, `trackColor`, and `fillColor`.

Methods: `setValue(number)`, `destroy()`.

Both components accept a CSS selector or an existing DOM element. Percentage values must be finite numbers from 0 through 100. Invalid values throw a `RangeError`.

## Development

Requires Node.js 18 or newer.

```bash
npm test
npm run check
```

Open `index.html` through a local static server to run the browser demo (ES modules are not reliably loaded from `file://` URLs).

## Compatibility

The library uses ES modules, `replaceChildren`, and standard DOM APIs. Use a modern browser with ES module support.

## Project history

The original 2018 implementation used embedded PNG icons and created 100 image elements per call. Version 2 replaces that approach with configurable DOM components, validation, accessible text alternatives and explicit lifecycle methods. The original `_jsV(...).showPercent(...)` API is not retained; see the quick-start examples for the new API.

## License

MIT. Copyright (c) 2018 Mahmood Matin.
