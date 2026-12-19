import { useSyncExternalStore } from 'react'

/* Which PrintSheets are on the page right now, so ActivityFrame knows to offer "Print worksheet". */
let sheets = 0
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

/** Used by PrintSheet. Returns the function that unregisters it. */
export function registerPrintSheet(): () => void {
  sheets += 1
  emit()
  return () => {
    sheets -= 1
    emit()
  }
}

/** True while at least one PrintSheet is mounted. */
export function usePrintSheetPresent(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => sheets > 0,
    () => false,
  )
}

/** Prints only the activity's PrintSheet (the page itself is hidden while printing). */
export function printSheet() {
  const body = document.body
  const done = () => {
    body.classList.remove('printing-sheet')
    window.removeEventListener('afterprint', done)
  }
  body.classList.add('printing-sheet')
  window.addEventListener('afterprint', done)
  window.print()
}
