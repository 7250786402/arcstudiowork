import { useMemo, useState } from 'react'
import { Check, ExternalLink, Circle, Clock, AlertTriangle, X } from 'lucide-react'
import { buildTxExplorerUrl } from '@/onchain-facts'
import { CHAIN_ID } from '@/escrowTypes'
import { c, display, glass } from '@/escrow/theme'
import { useNow } from '@/bounty/useNow'
import { Button } from '@/ui/Button'
import { EmptyState } from '@/ui/EmptyState'
import { Skeleton } from '@/ui/Skeleton'
import type { HistoryItem, HistoryKind } from './shared'

const PAGE = 25
const TONE: Record<HistoryKind, { bg: string; fg: string }> = {
  live: { bg: 'rgba(172,198,233,0.16)', fg: c.accent },
  done: { bg: 'rgba(141,216,159,0.16)', fg: c.success },
  closed: { bg: 'rgba(255,255,255,0.08)', fg: c.muted },
  warn: { bg: 'rgba(230,180,90,0.16)', fg: c.warn },
  alert: { bg: 'rgba(244,147,157,0.16)', fg: c.danger },
}

function Icon({ kind }: { kind: HistoryKind }) {
  const p = { className: 'size-3.5', 'aria-hidden': true } as const
  if (kind === 'done') return <Check {...p} />
  if (kind === 'closed') return <X {...p} />
  if (kind === 'warn') return <Clock {...p} />
  if (kind === 'alert') return <AlertTriangle {...p} />
  return <Circle {...p} fill="currentColor" />
}

function ago(nowSec: number, ts?: number): string {
  if (!ts) return ''
  const s = Math.max(0, nowSec - ts)
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)} min ago`
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`
  return `${Math.floor(s / 86400)} days ago`
}

interface Props {
  kind: 'bounty' | 'escrow' | 'crowdfund'
  intro: string
  items: HistoryItem[]
  loading: boolean
  failed: boolean
}

export function HistoryFeed({ kind, intro, items, loading, failed }: Props) {
  const nowSec = useNow()
  const [version, setVersion] = useState('All')
  const [shown, setShown] = useState(PAGE)
  const versions = useMemo(() => ['All', ...new Set(items.map((i) => i.version ?? 'Current'))], [items])
  const list = useMemo(() => items.filter((i) => version === 'All' || (i.version ?? 'Current') === version), [items, version])
  const wallets = useMemo(() => new Set(list.flatMap((i) => i.wallets)).size, [list])

  return (
    <section className="space-y-3" aria-label="History">
      <div className="rounded-3xl p-4" style={glass.card}>
        <h2 className="text-lg font-bold text-balance" style={{ ...display, color: c.ink }}>Everything that has happened</h2>
        <p className="mt-1 text-sm text-pretty" style={{ color: c.muted }}>{intro}</p>
        <p className="mt-2 text-xs tabular-nums" style={{ color: c.subtle }}>{list.length} {list.length === 1 ? 'event' : 'events'} from {wallets} {wallets === 1 ? 'wallet' : 'wallets'}. Newest first. Each line links to its transaction.</p>
        {versions.length > 2 && (
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Contract version">
            {versions.map((v) => (
              <button key={v} type="button" aria-pressed={version === v} onClick={() => { setVersion(v); setShown(PAGE) }} className="btn min-h-11 rounded-xl px-3 text-xs font-semibold"
                style={version === v ? { background: c.accent, color: c.onAccent } : { ...glass.inner, color: c.muted }}>{v}</button>
            ))}
          </div>
        )}
      </div>

      {loading && <div className="space-y-2">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-16 w-full rounded-2xl" />)}</div>}
      {!loading && failed && list.length === 0 && <p role="alert" className="rounded-2xl p-3 text-sm" style={{ ...glass.inner, color: c.danger }}>Could not load the history right now. Refresh in a moment.</p>}
      {!loading && !failed && list.length === 0 && <EmptyState kind={kind} title="Nothing here yet" body="When someone uses this app, every step shows up here with a link to its transaction." />}

      <ol className="space-y-2">
        {list.slice(0, shown).map((i) => (
          <li key={i.key} className="flex items-start gap-3 rounded-2xl p-3" style={glass.inner}>
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full" style={{ background: TONE[i.kind].bg, color: TONE[i.kind].fg }}><Icon kind={i.kind} /></span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-pretty" style={{ color: c.ink }}>{i.text}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs" style={{ color: c.subtle }}>
                {i.ts ? <time dateTime={new Date(i.ts * 1000).toISOString()} title={new Date(i.ts * 1000).toLocaleString()}>{ago(nowSec, i.ts)}</time> : null}
                {i.version ? <span className="rounded-md px-1.5 py-0.5" style={{ background: 'rgba(255,255,255,0.08)', color: c.muted }}>{i.version}</span> : null}
                <a href={buildTxExplorerUrl(CHAIN_ID, i.hash)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline underline-offset-2" style={{ color: c.accent }}>View transaction <ExternalLink className="size-3" aria-hidden /></a>
              </p>
            </div>
          </li>
        ))}
      </ol>
      {list.length > shown && <div className="flex justify-center"><Button variant="ghost" onClick={() => setShown((n) => n + PAGE)}>Show more</Button></div>}
    </section>
  )
}
