/**
 * Smooth-scroll helper.
 *
 * Anchor hrefs alone are unreliable in the single-file preview and in
 * embedded viewers (fragment navigation can be blocked or jump without
 * animation), so every in-page link calls this instead. The href is kept
 * on the link for accessibility / fallback, and the handler prevents the
 * default jump and scrolls with JS. scroll-padding-top in CSS keeps the
 * target clear of the fixed navbar.
 */
export function scrollToId(id) {
  const targetId = String(id || '').replace(/^#/, '');
  const el = targetId ? document.getElementById(targetId) : null;
  if (el) {
    try {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    } catch {
      // Fall through to the instant fallback below.
    }
    const y = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: Math.max(y, 0), behavior: 'smooth' });
    return;
  }
  // No target (e.g. "home"): scroll to the very top.
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function handleAnchorClick(e, id) {
  e.preventDefault();
  scrollToId(id);
}
