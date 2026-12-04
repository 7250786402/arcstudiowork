import { useSyncExternalStore } from 'react'

/** A transaction the app is waiting on. It lives here, not inside a card or form, so it survives that component being removed. */
export interface TrackedTx {
  hash: `0x${string}`
  celebrate: boolean
  onConfirmed?: () => void
}

let items: TrackedTx[] = []
const subscribers = new Set<() => void>()
const emit = () => subscribers.forEach((fn) => fn())

export function trackTx(tx: TrackedTx) {
  if (items.some((i) => i.hash === tx.hash)) return
  items = [...items, tx]
  emit()
}

export function untrackTx(hash: `0x${string}`) {
  items = items.filter((i) => i.hash !== hash)
  emit()
}

export function useTrackedTxs(): readonly TrackedTx[] {
  return useSyncExternalStore(
    (cb) => { subscribers.add(cb); return () => { subscribers.delete(cb) } },
    () => items,
  )
}
