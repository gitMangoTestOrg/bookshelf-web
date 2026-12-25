export function qs(selector, root = document) {
  return root.querySelector(selector);
}

export function on(element, event, handler) {
  element?.addEventListener(event, handler);
}

export function setHtml(element, html) {
  element.innerHTML = html;
}
