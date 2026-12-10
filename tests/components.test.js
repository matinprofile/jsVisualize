import test from "node:test";
import assert from "node:assert/strict";
import { PercentageGrid } from "../src/percentage-grid.js";
import { ProgressBar } from "../src/progress-bar.js";

class FakeElement {
  constructor(tagName = "div", nodeType = 1) {
    this.tagName = tagName;
    this.nodeType = nodeType;
    this.children = [];
    this.attributes = new Map();
    this.style = {};
    this.className = "";
    this.textContent = "";
  }
  append(...nodes) {
    for (const node of nodes) {
      if (node.nodeType === 11) this.children.push(...node.children);
      else this.children.push(node);
    }
  }
  replaceChildren(...nodes) { this.children = []; this.append(...nodes); }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  getAttribute(name) { return this.attributes.has(name) ? this.attributes.get(name) : null; }
  removeAttribute(name) { this.attributes.delete(name); }
}

const targets = new Map();
globalThis.document = {
  querySelector(selector) {
    if (!targets.has(selector)) targets.set(selector, new FakeElement());
    return targets.get(selector);
  },
  createElement: (tag) => new FakeElement(tag),
  createDocumentFragment: () => new FakeElement("#fragment", 11)
};

test("PercentageGrid renders the expected number of filled cells", () => {
  const component = new PercentageGrid("#grid", { value: 56, total: 10, columns: 5 });
  assert.equal(component.cells.children.length, 10);
  assert.equal(component.cells.children.filter((cell) => cell.style.backgroundColor === "#2563eb").length, 6);
  assert.equal(component.root.getAttribute("aria-label"), "Completion: 56%");
});

test("PercentageGrid updates in place and supports teardown", () => {
  const component = new PercentageGrid("#grid-update", { value: 20, total: 10 });
  assert.equal(component.cells.children.filter((cell) => cell.style.backgroundColor === "#2563eb").length, 2);
  assert.equal(component.setValue(80), component);
  assert.equal(component.cells.children.length, 10);
  assert.equal(component.cells.children.filter((cell) => cell.style.backgroundColor === "#2563eb").length, 8);
  component.destroy();
  assert.equal(component.element.children.length, 0);
  assert.equal(component.element.getAttribute("data-jsvisualize"), null);
});

test("PercentageGrid rejects invalid options", () => {
  assert.throws(() => new PercentageGrid("#bad-value", { value: 101 }), RangeError);
  assert.throws(() => new PercentageGrid("#bad-total", { total: 0 }), RangeError);
  assert.throws(() => new PercentageGrid("#bad-columns", { columns: 101 }), RangeError);
});

test("ProgressBar exposes its value accessibly and updates its width", () => {
  const component = new ProgressBar("#bar-test", { value: 25, label: "Upload" });
  assert.equal(component.fill.style.width, "25%");
  assert.equal(component.track.getAttribute("aria-valuenow"), "25");
  assert.equal(component.setValue(75), component);
  assert.equal(component.fill.style.width, "75%");
  assert.equal(component.track.getAttribute("aria-label"), "Upload: 75%");
  component.destroy();
  assert.equal(component.element.children.length, 0);
});

test("ProgressBar rejects invalid values", () => {
  assert.throws(() => new ProgressBar("#bad-progress", { value: -1 }), RangeError);
  const component = new ProgressBar("#valid-progress");
  assert.throws(() => component.setValue(NaN), RangeError);
});
