export function validatePercentage(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 100) {
    throw new RangeError("value must be a finite number between 0 and 100.");
  }
  return value;
}

export function resolveElement(target) {
  if (typeof document === "undefined") {
    throw new Error("jsVisualize components must be created in a browser environment.");
  }
  const element = typeof target === "string" ? document.querySelector(target) : target;
  if (!element || element.nodeType !== 1) {
    throw new TypeError("target must be a valid CSS selector or DOM element.");
  }
  return element;
}

export function validateColumns(columns) {
  if (!Number.isInteger(columns) || columns < 1 || columns > 100) {
    throw new RangeError("columns must be an integer between 1 and 100.");
  }
  return columns;
}
