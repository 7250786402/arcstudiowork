import { useMemo } from 'react'
import { useReadContracts } from 'wagmi'
import { asBig } from '@/lib/useContractEvents'
import { useDealEvents } from '@/escrow/useDealEvents'
import { ESCROW_ABI } from '@/escrowAbi'
import { CHAIN_ID, ESCROW_ADDRESS } from '@/escrowTypes'
import { idKey, money, newestFirst, quote, walletsOf, who } from './shared'
import type { HistoryItem } from './shared'

export function useEscrowHistory() {
  const ev = useDealEvents()
  const ids = useMemo(() => [...new Set((ev.data ?? []).map((e) => asBig(e.args.id)).filter((v): v is bigint => v !== undefined))], [ev.data])
  const deals = useReadContracts({
    contracts: ids.map((id) => ({ address: ESCROW_ADDRESS, abi: ESCROW_ABI, functionName: 'getDeal', args: [id], chainId: CHAIN_ID }) as const),
    query: { enabled: ids.length > 0 },
  })
  const items = useMemo(() => {
    const titles = new Map<string, string>()
    ids.forEach((id, i) => { const r = deals.data?.[i]; if (r?.status === 'success') titles.set(String(id), r.result.title) })
    const t = (id: unknown) => quote(titles.get(idKey(id)) ?? `deal #${idKey(id)}`)
    const out: HistoryItem[] = []
    for (const e of ev.data ?? []) {
      const base = { key: `${e.transactionHash}-${e.logIndex}`, ts: e.timestamp, block: e.blockNumber, logIndex: e.logIndex, hash: e.transactionHash, wallets: walletsOf(e) }
      const a = e.args
      switch (e.eventName) {
        case 'DealCreated': out.push({ ...base, kind: 'live', text: <>{who(a.buyer)} locked {money(a.amount)} in escrow for {who(a.seller)}: {t(a.id)}.</> }); break
        case 'Accepted': out.push({ ...base, kind: 'live', text: <>{who(a.seller)} accepted the terms of {t(a.id)}.</> }); break
        case 'Delivered': out.push({ ...base, kind: 'live', text: <>The seller marked {t(a.id)} as delivered.</> }); break
        case 'Released': out.push({ ...base, kind: 'done', text: <>The buyer released {money(a.amount)} to the seller for {t(a.id)}.</> }); break
        case 'Refunded': out.push({ ...base, kind: 'closed', text: <>{money(a.amount)} for {t(a.id)} went back to the buyer.</> }); break
        case 'DisputeRaised': out.push({ ...base, kind: 'alert', text: <>A dispute was raised on {t(a.id)} and sent to the arbiter.</> }); break
        case 'DisputeResolved': out.push({ ...base, kind: 'done', text: <>The arbiter split {t(a.id)}: seller {money(a.toSeller)}, buyer {money(a.toBuyer)}.</> }); break
        case 'SellerWithdrawn': out.push({ ...base, kind: 'done', text: <>{money(a.amount)} for {t(a.id)} was paid out to the seller.</> }); break
        case 'BuyerWithdrawn': out.push({ ...base, kind: 'done', text: <>{money(a.amount)} for {t(a.id)} was paid back to the buyer.</> }); break
        case 'ResolvedClaimed': out.push({ ...base, kind: 'done', text: <>{who(a.beneficiary)} received {money(a.amount)} from the decision on {t(a.id)}.</> }); break
        case 'PayoutUpdated': out.push({ ...base, kind: 'closed', text: <>The seller changed the payout wallet for {t(a.id)}.</> }); break
        default: break
      }
    }
    return newestFirst(out)
  }, [ev.data, ids, deals.data])
  return { items, loading: ev.isLoading, failed: ev.isError }
}
