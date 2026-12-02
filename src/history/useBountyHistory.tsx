import { useMemo } from 'react'
import { useContractEvents } from '@/lib/useContractEvents'
import type { ChainEvent } from '@/lib/useContractEvents'
import { BOUNTY_EVENTS_ABI } from '@/bountyEvents'
import { CONTRACT_ADDRESS, LEGACY_BOUNTY_ADDRESS } from '@/bountyTypes'
import { idKey, money, newestFirst, quote, walletsOf, who } from './shared'
import type { HistoryItem } from './shared'

function build(events: readonly ChainEvent[] | undefined, version?: string): HistoryItem[] {
  if (!events) return []
  const titles = new Map<string, string>()
  for (const e of events) if (e.eventName === 'BountyCreated') titles.set(idKey(e.args.id), typeof e.args.title === 'string' ? e.args.title : '')
  const isTest = (e: ChainEvent) => (titles.get(idKey(e.args.id ?? e.args.bountyId)) ?? '').startsWith('E2E ')
  const t = (id: unknown) => quote(titles.get(idKey(id)) ?? `bounty #${idKey(id)}`)
  const out: HistoryItem[] = []
  for (const e of events) {
    const base = { key: `${version ?? 'now'}-${e.transactionHash}-${e.logIndex}`, ts: e.timestamp, block: e.blockNumber, logIndex: e.logIndex, hash: e.transactionHash, version: isTest(e) ? 'Automated test' : version, wallets: walletsOf(e) }
    const a = e.args
    switch (e.eventName) {
      case 'BountyCreated': out.push({ ...base, kind: 'live', text: <>{who(a.creator)} posted a bounty {t(a.id)} and locked a {money(a.reward)} reward.</> }); break
      case 'WorkSubmitted': out.push({ ...base, kind: 'live', text: <>{who(a.submitter)} submitted work for {t(a.bountyId)}.</> }); break
      case 'SubmissionWithdrawn': out.push({ ...base, kind: 'closed', text: <>{who(a.submitter)} withdrew their submission for {t(a.bountyId)}.</> }); break
      case 'BountyClaimed': out.push({ ...base, kind: 'done', text: <>{who(a.claimer)} was picked as the winner of {t(a.bountyId)} and was paid {money(a.reward)}.</> }); break
      case 'BountyCancelled': out.push({ ...base, kind: 'closed', text: <>The bounty {t(a.id)} was closed and the reward went back to its creator.</> }); break
      case 'WinnerTipped': out.push({ ...base, kind: 'done', text: <>{who(a.tipper)} tipped {who(a.winner)} {money(a.amount)} for {t(a.bountyId)}.</> }); break
      case 'EmergencyModeUpdated': out.push({ ...base, kind: 'warn', text: <>The owner {a.enabled === true ? 'switched emergency mode on' : 'switched emergency mode off'}.</> }); break
      default: break
    }
  }
  return out
}

export function useBountyHistory() {
  const now = useContractEvents({ key: 'bounty', address: CONTRACT_ADDRESS, abi: BOUNTY_EVENTS_ABI })
  const old = useContractEvents({ key: 'bounty-legacy', address: LEGACY_BOUNTY_ADDRESS, abi: BOUNTY_EVENTS_ABI })
  const items = useMemo(() => newestFirst([...build(now.data), ...build(old.data, 'Earlier version')]), [now.data, old.data])
  return { items, loading: now.isLoading || old.isLoading, failed: now.isError && old.isError }
}
