import { useMemo, useState } from 'react'
import { CROWDFUND_ABI } from '@/crowdfundAbi'
import { usd } from '@/escrowTypes'
import { asBig, asStr, useContractEvents } from '@/lib/useContractEvents'
import type { ChainEvent } from '@/lib/useContractEvents'
import { CROWDFUND_ADDRESS } from './crowdfundTypes'
import { AddrLink, Btn, Num, T, TxLink } from './cf'

export type LedgerRow = {
  key: string; id: bigint; block: bigint; index: number; hash: string; ts?: number
  what: string; who?: string; amount?: bigint
}

export function useCrowdfundEvents() {
  return useContractEvents({ key: 'crowdfund', address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI })
}

export function buildRows(events: readonly ChainEvent[] | undefined): LedgerRow[] {
  const out: LedgerRow[] = []
  for (const e of events ?? []) {
    const id = asBig(e.args.id)
    if (id === undefined) continue
    const base = { key: `${e.transactionHash}-${e.logIndex}`, id, block: e.blockNumber, index: e.logIndex, hash: e.transactionHash, ts: e.timestamp }
    switch (e.eventName) {
      case 'CampaignCreated': out.push({ ...base, what: `Campaign started, goal ${usd(asBig(e.args.goal) ?? 0n)} USDC`, who: asStr(e.args.creator) }); break
      case 'Pledged': out.push({ ...base, what: 'Pledge', who: asStr(e.args.backer), amount: asBig(e.args.amount) }); break
      case 'FundsWithdrawn': out.push({ ...base, what: 'Sent to the campaign wallet', who: asStr(e.args.beneficiary), amount: asBig(e.args.amount) }); break
      case 'Refunded': out.push({ ...base, what: 'Pledge taken back', who: asStr(e.args.backer), amount: asBig(e.args.amount) }); break
      case 'CampaignCancelled': out.push({ ...base, what: 'Cancelled by the creator' }); break
      case 'BeneficiaryUpdated': out.push({ ...base, what: 'Campaign wallet changed', who: asStr(e.args.newBeneficiary) }); break
    }
  }
  return out.sort((a, b) => (a.block === b.block ? b.index - a.index : a.block < b.block ? 1 : -1))
}

/** Number of different wallets that pledged to each campaign. */
export function backersByCampaign(events: readonly ChainEvent[] | undefined): Map<string, number> {
  const sets = new Map<string, Set<string>>()
  for (const e of events ?? []) {
    if (e.eventName !== 'Pledged') continue
    const id = asBig(e.args.id); const who = asStr(e.args.backer)
    if (id === undefined || !who) continue
    const k = id.toString()
    if (!sets.has(k)) sets.set(k, new Set())
    sets.get(k)?.add(who.toLowerCase())
  }
  return new Map([...sets].map(([k, s]) => [k, s.size]))
}

const when = (ts?: number) => (ts ? new Date(ts * 1000).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '')
const PAGE = 20

/** Every step as a plain table: time, what happened, wallet, amount, link. */
export function Ledger({ rows, titleOf, loading, failed }: { rows: LedgerRow[]; titleOf?: (id: bigint) => string; loading?: boolean; failed?: boolean }) {
  const [shown, setShown] = useState(PAGE)
  const visible = useMemo(() => rows.slice(0, shown), [rows, shown])
  if (loading) return <p style={{ color: T.muted }}>Loading from Arc Testnet.</p>
  if (failed) return <p role="alert" style={{ color: T.bad }}>Could not load the history. Try again in a moment.</p>
  if (rows.length === 0) return <p style={{ color: T.muted }}>Nothing has happened here yet.</p>
  return (
    <div>
      <table className="w-full border-collapse text-left text-[15px]">
        <caption className="sr-only">Onchain steps, newest first</caption>
        <thead className="hidden sm:table-header-group">
          <tr style={{ color: T.muted, borderBottom: `1px solid ${T.line}` }}>
            <th scope="col" className="py-2 pr-3 font-semibold">When</th>
            <th scope="col" className="py-2 pr-3 font-semibold">What</th>
            <th scope="col" className="py-2 pr-3 font-semibold">Wallet</th>
            <th scope="col" className="py-2 pr-3 text-right font-semibold">USDC</th>
            <th scope="col" className="py-2 font-semibold"><span className="sr-only">Transaction</span></th>
          </tr>
        </thead>
        <tbody>
          {visible.map((r) => (
            <tr key={r.key} className="block border-b py-3 sm:table-row sm:py-0" style={{ borderColor: T.line }}>
              <td className="block text-sm sm:table-cell sm:py-3 sm:pr-3 sm:align-top sm:whitespace-nowrap sm:text-[15px]" style={{ color: T.muted }}>{when(r.ts)}</td>
              <td className="block font-semibold sm:table-cell sm:py-3 sm:pr-3 sm:align-top sm:font-normal" style={{ color: T.ink }}>
                {r.what}
                {titleOf && <span className="block text-sm font-normal" style={{ color: T.muted }}>{titleOf(r.id)}</span>}
              </td>
              <td className="block sm:table-cell sm:py-3 sm:pr-3 sm:align-top">{r.who ? <AddrLink address={r.who} /> : null}</td>
              <td className="block sm:table-cell sm:py-3 sm:pr-3 sm:text-right sm:align-top">{r.amount !== undefined ? <Num>{usd(r.amount)}</Num> : null}</td>
              <td className="block pt-1 sm:table-cell sm:py-3 sm:pt-3 sm:align-top"><TxLink hash={r.hash} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length > shown && <div className="pt-4"><Btn tone="plain" onClick={() => setShown((n) => n + PAGE)}>Show more ({rows.length - shown} left)</Btn></div>}
    </div>
  )
}
