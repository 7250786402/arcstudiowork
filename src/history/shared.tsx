import type { ReactNode } from 'react'
import { isAddress } from 'viem'
import { AddressTag } from '@/ui/AddressAvatar'
import { usd } from '@/escrowTypes'
import type { Addr } from '@/escrowTypes'
import { asBig } from '@/lib/useContractEvents'
import type { ChainEvent } from '@/lib/useContractEvents'

export type HistoryKind = 'live' | 'done' | 'closed' | 'warn' | 'alert'

export interface HistoryItem {
  key: string
  ts?: number
  block: bigint
  logIndex: number
  hash: `0x${string}`
  kind: HistoryKind
  text: ReactNode
  /** Set when the item comes from an earlier contract version. */
  version?: string
  /** Every wallet that appears in this item, lower case. */
  wallets: string[]
}

export const addr = (v: unknown): Addr | null => (typeof v === 'string' && isAddress(v) ? (v) : null)
export const who = (v: unknown): ReactNode => { const a = addr(v); return a ? <AddressTag address={a} size={14} /> : 'someone' }
export const money = (v: unknown): ReactNode => <strong className="tabular-nums">{usd(asBig(v) ?? 0n)} USDC</strong>
export const quote = (t: string): ReactNode => <em>“{t}”</em>

export function walletsOf(e: ChainEvent): string[] {
  return Object.values(e.args).flatMap((v) => { const a = addr(v); return a ? [a.toLowerCase()] : [] })
}

export function newestFirst(items: HistoryItem[]): HistoryItem[] {
  return [...items].sort((a, b) => (a.block === b.block ? b.logIndex - a.logIndex : a.block < b.block ? 1 : -1))
}

export const idKey = (v: unknown): string => { const b = asBig(v); return b === undefined ? '?' : b.toString() }
