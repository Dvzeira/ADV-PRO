export function toast(msg, type = 'success') {
  window.dispatchEvent(new CustomEvent('app:toast', { detail: { msg, type } }));
}
