import { HistoryFeed } from './HistoryFeed'
import { useBountyHistory } from './useBountyHistory'
import { useCrowdfundHistory } from './useCrowdfundHistory'
import { useEscrowHistory } from './useEscrowHistory'

export function BountyHistory() {
  const h = useBountyHistory()
  return <HistoryFeed kind="bounty" intro="On a bounty board, someone locks a USDC reward for a task, people submit work, and the creator picks one winner who gets paid. This is the full record of every bounty so far, including the earlier version of the contract." items={h.items} loading={h.loading} failed={h.failed} />
}

export function EscrowHistory() {
  const h = useEscrowHistory()
  return <HistoryFeed kind="escrow" intro="Escrow keeps USDC safe in a contract until both sides agree. This is the record of every deal: locked, accepted, delivered, released, refunded or sent to an arbiter." items={h.items} loading={h.loading} failed={h.failed} />
}

export function CrowdfundHistory() {
  const h = useCrowdfundHistory()
  return <HistoryFeed kind="crowdfund" intro="A crowdfund is all or nothing. If the goal is reached by the deadline, the money goes to the campaign wallet. If not, every backer can take their USDC back. This is the record of every campaign." items={h.items} loading={h.loading} failed={h.failed} />
}
