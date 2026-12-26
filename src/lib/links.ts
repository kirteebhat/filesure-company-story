/** Ctrl, Shift, Cmd, Alt and middle clicks act on a link somewhere else, so this page should stay as it is. */
export const opensElsewhere = (event: { button: number; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean; altKey: boolean }) =>
  event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey

/** An address as it was written. Browsers encode spaces and accents; one that cannot be decoded is left as it is. */
export const decodeHash = (hash: string) => {
  try {
    return decodeURIComponent(hash)
  } catch {
    return hash
  }
}
