import { useCallback, useMemo, useState } from 'react'
import { useReadContract } from 'wagmi'
import { erc20Abi, isAddress } from 'viem'
import { parseAmount } from '@/onchain-money'
import { buildAddressExplorerUrl } from '@/onchain-facts'
import { CHAIN_ID, USDC_ADDRESS, ZERO, fmtDate, usd } from '@/escrowTypes'
import type { Addr } from '@/escrowTypes'
import { CROWDFUND_ABI } from '@/crowdfundAbi'
import { useTxFlow } from '@/escrow/useTxFlow'
import { buildShareLink } from '@/lib/share'
import { CROWDFUND_ADDRESS, STATUS, STATUS_LABEL, percent, timeLeft } from './crowdfundTypes'
import type { Campaign } from './crowdfundTypes'
import { AddrLink, Btn, Num, Progress, T, inputCls, inputStyle, mono, statusColor } from './cf'
import { Ledger } from './ledger'
import type { LedgerRow } from './ledger'
import { campaignHref } from './CampaignRow'

const QUICK = ['5', '10', '25']

function nextSteps(status: number, goal: bigint, deadline: bigint): string {
  const when = fmtDate(deadline)
  switch (status) {
    case STATUS.Active: return `If the goal of ${usd(goal)} USDC is reached by ${when}, anyone can send the money to the campaign wallet. If it is not, every backer can take their pledge back from this page. Neither the creator nor anyone else can block a refund.`
    case STATUS.Succeeded: return 'The goal was reached. Anyone can now send the money to the campaign wallet. Pledges can no longer be taken back.'
    case STATUS.Withdrawn: return 'The money was sent to the campaign wallet.'
    case STATUS.Failed: return 'The goal was not reached. Every backer can take their pledge back.'
    default: return 'The creator cancelled this campaign. Every backer can take their pledge back.'
  }
}

export function CampaignPage({ campaign, status, myPledge, me, backers, nowSec, rows, ledgerLoading, onBack, onChanged }: {
  campaign: Campaign; status: number; myPledge: bigint; me?: Addr; backers: number; nowSec: number
  rows: LedgerRow[]; ledgerLoading: boolean; onBack: () => void; onChanged: () => void
}) {
  const [amount, setAmount] = useState('10')
  const [newPayout, setNewPayout] = useState('')
  const [copied, setCopied] = useState(false)
  const isCreator = !!me && me.toLowerCase() === campaign.creator.toLowerCase()
  const live = status === STATUS.Active
  const pct = percent(campaign.raised, campaign.goal)
  const done = status === STATUS.Succeeded || status === STATUS.Withdrawn

  const pledgeRaw = useMemo(() => {
    try { const v = parseAmount(CHAIN_ID, amount).raw; return v > 0n ? v : null } catch { return null }
  }, [amount])
  const { data: allowance, refetch: refetchAllowance } = useReadContract({
    address: USDC_ADDRESS, abi: erc20Abi, functionName: 'allowance', args: [me ?? ZERO, CROWDFUND_ADDRESS], chainId: CHAIN_ID,
    query: { enabled: !!me && live },
  })
  const needsApproval = pledgeRaw !== null && (allowance ?? 0n) < pledgeRaw
  const onApproved = useCallback(() => { void refetchAllowance() }, [refetchAllowance])
  const onPledged = useCallback(() => { onChanged(); void refetchAllowance() }, [onChanged, refetchAllowance])
  const approve = useTxFlow(onApproved, { celebrate: false })
  const pledge = useTxFlow(onPledged, { celebrate: false })
  const act = useTxFlow(onChanged, { celebrate: false })
  const error = approve.error || pledge.error || act.error

  const doApprove = () => {
    if (pledgeRaw === null) return
    void approve.run((w) => w({ address: USDC_ADDRESS, abi: erc20Abi, functionName: 'approve', args: [CROWDFUND_ADDRESS, pledgeRaw], chainId: CHAIN_ID }))
  }
  const doPledge = () => {
    if (pledgeRaw === null) return
    void pledge.run((w) => w({ address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI, functionName: 'pledge', args: [campaign.id, pledgeRaw], chainId: CHAIN_ID }))
  }
  const idCall = (fn: 'withdrawFunds' | 'refund' | 'cancelCampaign') => () => {
    void act.run((w) => w({ address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI, functionName: fn, args: [campaign.id], chainId: CHAIN_ID }))
  }
  const doUpdate = () => {
    if (!isAddress(newPayout)) return
    void act.run((w) => w({ address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI, functionName: 'updateBeneficiary', args: [campaign.id, newPayout], chainId: CHAIN_ID }))
  }
  const copyLink = () => {
    void buildShareLink(campaignHref(campaign.id)).then((url) => navigator.clipboard.writeText(url)).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 2000) }).catch(() => undefined)
  }
  const canRefund = (status === STATUS.Failed || status === STATUS.Cancelled) && myPledge > 0n

  return (
    <article className="grid items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:grid-rows-[auto_1fr]">
      <div className="order-1 min-w-0 lg:order-none lg:col-start-1">
        <div>
          <button onClick={onBack} className="cf-link -ml-1 mb-4 min-h-11 px-1 text-[15px] font-semibold" style={{ color: T.accent }}>Back to all campaigns</button>
          <h2 className="text-3xl font-bold leading-tight text-balance" style={{ color: T.ink }}>{campaign.title}</h2>
          <p className="mt-2 text-[15px]" style={{ color: T.muted }}>
            Started by <AddrLink address={campaign.creator} /> · {live ? `ends ${fmtDate(campaign.deadline)}` : `ended ${fmtDate(campaign.deadline)}`}
          </p>
        </div>
      </div>

      <div className="order-3 min-w-0 space-y-8 lg:order-none lg:col-start-1 lg:row-start-2">
        {campaign.description && <p className="max-w-[65ch] whitespace-pre-line text-[17px] leading-relaxed" style={{ color: T.ink }}>{campaign.description}</p>}

        <section aria-labelledby="next-h">
          <h3 id="next-h" className="text-lg font-bold" style={{ color: T.ink }}>What happens next</h3>
          <p className="mt-1 max-w-[65ch] text-[17px] leading-relaxed" style={{ color: T.ink }}>{nextSteps(status, campaign.goal, campaign.deadline)}</p>
        </section>

        <section aria-labelledby="led-h">
          <h3 id="led-h" className="mb-2 text-lg font-bold" style={{ color: T.ink }}>Every step, onchain</h3>
          <Ledger rows={rows} loading={ledgerLoading} />
        </section>
      </div>

      <aside className="order-2 h-fit space-y-5 rounded-md border p-5 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-6" style={{ background: T.surface, borderColor: T.line }} aria-label="Funding and actions">
        <div>
          <p className="text-[15px] font-semibold" style={{ color: statusColor(status) }}>{STATUS_LABEL[status] ?? 'Unknown'}</p>
          <p className="mt-1"><Num className="text-3xl font-bold">{usd(campaign.raised)}</Num> <span style={{ color: T.muted }}>of <Num>{usd(campaign.goal)}</Num> USDC</span></p>
          <div className="mt-3"><Progress pct={pct} done={done} /></div>
        </div>
        <dl className="grid grid-cols-2 gap-y-1 text-[15px]">
          <dt style={{ color: T.muted }}>Funded</dt><dd className="text-right"><Num>{Math.floor(pct)}%</Num></dd>
          <dt style={{ color: T.muted }}>Backers</dt><dd className="text-right"><Num>{backers}</Num></dd>
          <dt style={{ color: T.muted }}>{live ? 'Time left' : 'Status'}</dt><dd className="text-right">{live ? timeLeft(campaign.deadline, nowSec).replace(/ left$/, '') : 'Ended'}</dd>
          <dt style={{ color: T.muted }}>Money goes to</dt><dd className="text-right"><AddrLink address={campaign.beneficiary} /></dd>
        </dl>

        {myPledge > 0n && <p className="text-[15px] font-semibold" style={{ color: T.ok }}>You pledged <Num>{usd(myPledge)}</Num> USDC.</p>}

        {live && !me && <p className="text-[15px]" style={{ color: T.muted }}>Connect a wallet to back this campaign.</p>}
        {live && me && (
          <div className="space-y-3">
            <p className="text-[15px] font-semibold" style={{ color: T.ink }}>Back this campaign</p>
            <div className="flex flex-wrap gap-2">
              {QUICK.map((q) => (
                <button key={q} aria-pressed={amount === q} onClick={() => setAmount(q)} className="cf-btn min-h-11 w-14 shrink-0 rounded-md border text-[15px] font-semibold"
                  style={amount === q ? { background: T.accent, color: T.onAccent, borderColor: T.accent, fontFamily: mono } : { background: T.surface, color: T.ink, borderColor: T.line, fontFamily: mono }}>{q}</button>
              ))}
              <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" aria-label="Pledge amount in USDC" className={`${inputCls} min-w-24 flex-1 text-right`} style={{ ...inputStyle, fontFamily: mono }} />
            </div>
            {needsApproval ? (
              <Btn block onClick={doApprove} loading={approve.busy} disabled={pledgeRaw === null}>{approve.pending ? 'Confirm in wallet' : approve.confirming ? 'Approving' : `Step 1 of 2: allow ${amount || '0'} USDC`}</Btn>
            ) : (
              <Btn block onClick={doPledge} loading={pledge.busy} disabled={pledgeRaw === null}>{pledge.pending ? 'Confirm in wallet' : pledge.confirming ? 'Pledging' : `Pledge ${amount || '0'} USDC`}</Btn>
            )}
            <p className="text-sm" style={{ color: T.muted }}>You are about to pledge {amount || '0'} USDC. If the goal is not reached by the deadline, you can take it back here.</p>
          </div>
        )}

        {status === STATUS.Succeeded && (
          <div className="space-y-2">
            <p className="text-[15px]" style={{ color: T.muted }}>Anyone can send the money to the campaign wallet.</p>
            <Btn block onClick={idCall('withdrawFunds')} loading={act.busy}>Send {usd(campaign.raised)} USDC to the campaign wallet</Btn>
          </div>
        )}
        {canRefund && <Btn block onClick={idCall('refund')} loading={act.busy}>Take back my {usd(myPledge)} USDC</Btn>}

        {isCreator && status !== STATUS.Withdrawn && status !== STATUS.Cancelled && (
          <div className="space-y-3 border-t pt-4" style={{ borderColor: T.line }}>
            <p className="text-[15px] font-semibold" style={{ color: T.ink }}>Your controls</p>
            <div className="flex gap-2">
              <input value={newPayout} onChange={(e) => setNewPayout(e.target.value)} placeholder="New payout wallet 0x..." aria-label="New payout wallet" className={`${inputCls} min-w-0 flex-1 text-sm`} style={{ ...inputStyle, fontFamily: mono }} />
              <Btn tone="plain" onClick={doUpdate} disabled={!isAddress(newPayout)} loading={act.busy}>Update</Btn>
            </div>
            {live && <Btn tone="danger" block onClick={idCall('cancelCampaign')} loading={act.busy}>Cancel campaign and refund backers</Btn>}
          </div>
        )}

        {error && <p role="alert" className="text-[15px]" style={{ color: T.bad }}>{error}</p>}

        <div className="flex flex-wrap gap-x-5 gap-y-1 border-t pt-4 text-[15px]" style={{ borderColor: T.line }}>
          <button onClick={copyLink} className="cf-link min-h-11 font-semibold" style={{ color: T.accent }}>{copied ? 'Link copied' : 'Copy link'}</button>
          <a href={buildAddressExplorerUrl(CHAIN_ID, CROWDFUND_ADDRESS)} target="_blank" rel="noreferrer" className="cf-link inline-flex min-h-11 items-center font-semibold" style={{ color: T.accent }}>Contract on the explorer</a>
        </div>
      </aside>
    </article>
  )
}
