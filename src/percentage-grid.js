import { resolveElement, validateColumns, validatePercentage } from "./validation.js";

const DEFAULTS = {
  value: 0, total: 100, columns: 10,
  filledColor: "#2563eb", emptyColor: "#e5e7eb",
  gap: "4px", label: "Completion"
};

/** Render a percentage as a responsive grid of filled and unfilled cells. */
export class PercentageGrid {
  constructor(target, options = {}) {
    this.element = resolveElement(target);
    this.options = { ...DEFAULTS, ...options };
    this.options.columns = validateColumns(this.options.columns);
    this._validateTotal(this.options.total);
    validatePercentage(this.options.value);

    this.element.replaceChildren();
    this.element.setAttribute("data-jsvisualize", "percentage-grid");

    this.root = document.createElement("div");
    this.root.className = "jsv-grid";
    this.root.style.display = "grid";
    this.root.style.gridTemplateColumns = `repeat(${this.options.columns}, minmax(0, 1fr))`;
    this.root.style.gap = this.options.gap;
    this.root.setAttribute("role", "img");

    this.label = document.createElement("span");
    this.label.className = "jsv-sr-only";
    Object.assign(this.label.style, {
      position: "absolute", width: "1px", height: "1px",
      padding: "0", margin: "-1px", overflow: "hidden",
      clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: "0"
    });

    this.cells = document.createElement("div");
    this.cells.style.display = "contents";
    this.root.append(this.label, this.cells);
    this.element.append(this.root);
    this.setValue(this.options.value);
  }

  _validateTotal(total) {
    if (!Number.isInteger(total) || total < 1 || total > 1000) {
      throw new RangeError("total must be an integer between 1 and 1000.");
    }
  }

  setValue(value) {
    validatePercentage(value);
    this.options.value = value;
    const filled = Math.round((value / 100) * this.options.total);
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < this.options.total; index += 1) {
      const cell = document.createElement("span");
      cell.className = "jsv-grid__cell";
      cell.setAttribute("aria-hidden", "true");
      cell.style.display = "block";
      cell.style.aspectRatio = "1";
      cell.style.borderRadius = "3px";
      cell.style.backgroundColor = index < filled ? this.options.filledColor : this.options.emptyColor;
      fragment.append(cell);
    }

    this.cells.replaceChildren(fragment);
    this.label.textContent = `${this.options.label}: ${value}%`;
    this.root.setAttribute("aria-label", this.label.textContent);
    return this;
  }

  destroy() {
    this.element.replaceChildren();
    this.element.removeAttribute("data-jsvisualize");
    this.root = null;
    this.cells = null;
    this.label = null;
  }
}
