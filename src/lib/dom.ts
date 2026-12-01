const TEXT_ENTRY = new Set(['INPUT', 'TEXTAREA', 'SELECT']);
const CONTROLS = new Set(['BUTTON', 'A', 'SUMMARY']);

/** True when a key press belongs to a text field, so page-wide shortcuts should ignore it. */
export function isTextEntry(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return TEXT_ENTRY.has(target.tagName) || target.isContentEditable;
}

/** True for text fields and for controls that already handle Space and Enter themselves. */
export function handlesOwnKeys(target: EventTarget | null): boolean {
  return isTextEntry(target) || (target instanceof HTMLElement && CONTROLS.has(target.tagName));
}
