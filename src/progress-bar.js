import { resolveElement, validatePercentage } from "./validation.js";

const DEFAULTS = {
  value: 0, label: "Progress", height: "12px",
  trackColor: "#e5e7eb", fillColor: "#2563eb"
};

/** Render an accessible horizontal progress bar. */
export class ProgressBar {
  constructor(target, options = {}) {
    this.element = resolveElement(target);
    this.options = { ...DEFAULTS, ...options };
    validatePercentage(this.options.value);

    this.element.replaceChildren();
    this.track = document.createElement("div");
    this.track.className = "jsv-progress";
    this.track.style.height = this.options.height;
    this.track.style.backgroundColor = this.options.trackColor;
    this.track.style.borderRadius = "999px";
    this.track.style.overflow = "hidden";
    this.track.setAttribute("role", "progressbar");
    this.track.setAttribute("aria-valuemin", "0");
    this.track.setAttribute("aria-valuemax", "100");

    this.fill = document.createElement("div");
    this.fill.style.height = "100%";
    this.fill.style.width = "0%";
    this.fill.style.backgroundColor = this.options.fillColor;
    this.fill.style.transition = "width 180ms ease";
    this.track.append(this.fill);
    this.element.append(this.track);
    this.setValue(this.options.value);
  }

  setValue(value) {
    validatePercentage(value);
    this.options.value = value;
    this.fill.style.width = `${value}%`;
    this.track.setAttribute("aria-valuenow", String(value));
    this.track.setAttribute("aria-label", `${this.options.label}: ${value}%`);
    return this;
  }

  destroy() {
    this.element.replaceChildren();
    this.track = null;
    this.fill = null;
  }
}
