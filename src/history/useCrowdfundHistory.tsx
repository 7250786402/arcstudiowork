import { useMemo } from 'react'
import { useReadContracts } from 'wagmi'
import { asBig, useContractEvents } from '@/lib/useContractEvents'
import { CROWDFUND_ABI } from '@/crowdfundAbi'
import { CHAIN_ID } from '@/escrowTypes'
import { CROWDFUND_ADDRESS } from '@/crowdfund/crowdfundTypes'
import { idKey, money, newestFirst, quote, walletsOf, who } from './shared'
import type { HistoryItem } from './shared'

export function useCrowdfundHistory() {
  const ev = useContractEvents({ key: 'crowdfund', address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI })
  const ids = useMemo(() => [...new Set((ev.data ?? []).map((e) => asBig(e.args.id)).filter((v): v is bigint => v !== undefined))], [ev.data])
  const camps = useReadContracts({
    contracts: ids.map((id) => ({ address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI, functionName: 'getCampaign', args: [id], chainId: CHAIN_ID }) as const),
    query: { enabled: ids.length > 0 },
  })
  const items = useMemo(() => {
    const titles = new Map<string, string>()
    ids.forEach((id, i) => { const r = camps.data?.[i]; if (r?.status === 'success') titles.set(String(id), r.result.title) })
    const t = (id: unknown) => quote(titles.get(idKey(id)) ?? `campaign #${idKey(id)}`)
    const out: HistoryItem[] = []
    for (const e of ev.data ?? []) {
      const base = { key: `${e.transactionHash}-${e.logIndex}`, ts: e.timestamp, block: e.blockNumber, logIndex: e.logIndex, hash: e.transactionHash, wallets: walletsOf(e) }
      const a = e.args
      switch (e.eventName) {
        case 'CampaignCreated': out.push({ ...base, kind: 'live', text: <>{who(a.creator)} started the campaign {t(a.id)} with a {money(a.goal)} goal.</> }); break
        case 'Pledged': out.push({ ...base, kind: 'live', text: <>{who(a.backer)} pledged {money(a.amount)} to {t(a.id)}.</> }); break
        case 'FundsWithdrawn': out.push({ ...base, kind: 'done', text: <>The goal was reached. {money(a.amount)} raised for {t(a.id)} was sent to {who(a.beneficiary)}.</> }); break
        case 'Refunded': out.push({ ...base, kind: 'closed', text: <>{who(a.backer)} took back {money(a.amount)} from {t(a.id)}.</> }); break
        case 'CampaignCancelled': out.push({ ...base, kind: 'closed', text: <>The campaign {t(a.id)} was cancelled. Backers can take their USDC back.</> }); break
        case 'BeneficiaryUpdated': out.push({ ...base, kind: 'closed', text: <>The payout wallet for {t(a.id)} was changed to {who(a.newBeneficiary)}.</> }); break
        default: break
      }
    }
    return newestFirst(out)
  }, [ev.data, ids, camps.data])
  return { items, loading: ev.isLoading, failed: ev.isError }
}
