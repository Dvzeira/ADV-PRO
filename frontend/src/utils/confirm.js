export function confirm(msg) {
  return new Promise((resolve) => {
    window.dispatchEvent(new CustomEvent('app:confirm', { detail: { msg, resolve } }));
  });
}
