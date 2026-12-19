/**
 * True when a keyboard shortcut (e.g. J / N) should be ignored: a modifier is held, the visitor is typing
 * in a field, or a dialog is open (or has focus).
 */
export function ignoreShortcut(e: KeyboardEvent): boolean {
  if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return true
  const el = e.target instanceof HTMLElement ? e.target : null
  if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return true
  if (el?.closest('dialog, [role="dialog"], [role="alertdialog"]')) return true
  return document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]') !== null
}
