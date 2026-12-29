import { usd } from '@/escrowTypes'
import { Num, Progress, T, statusColor } from './cf'
import { STATUS, STATUS_LABEL, percent, timeLeft } from './crowdfundTypes'
import type { Campaign } from './crowdfundTypes'

export const campaignHref = (id: bigint) => `/?app=crowdfund&campaign=${id.toString()}`
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`

/** One campaign in the list: the facts a visitor needs, in one place, as a real link. */
export function CampaignRow({ campaign, status, backers, myPledge, nowSec, onOpen }: {
  campaign: Campaign; status: number; backers: number; myPledge: bigint; nowSec: number; onOpen: () => void
}) {
  const pct = percent(campaign.raised, campaign.goal)
  const done = status === STATUS.Succeeded || status === STATUS.Withdrawn
  const story = campaign.description.split('\n')[0]
  return (
    <li className="border-b" style={{ borderColor: T.line }}>
      <a href={campaignHref(campaign.id)} onClick={(e) => { e.preventDefault(); onOpen() }}
        className="cf-row block py-5 outline-none" style={{ color: T.ink }}>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-bold leading-snug text-balance">{campaign.title}</h3>
          <span className="shrink-0 pt-0.5 text-sm font-semibold" style={{ color: statusColor(status) }}>{STATUS_LABEL[status] ?? 'Unknown'}</span>
        </div>
        {story && <p className="mt-1 line-clamp-2 text-[15px]" style={{ color: T.muted }}>{story}</p>}
        <div className="mt-3"><Progress pct={pct} done={done} /></div>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[15px]">
          <span><Num className="font-bold">{usd(campaign.raised)}</Num> <span style={{ color: T.muted }}>of</span> <Num>{usd(campaign.goal)}</Num> <span style={{ color: T.muted }}>USDC</span></span>
          <span style={{ color: T.muted }}><Num>{Math.floor(pct)}%</Num></span>
          <span style={{ color: T.muted }}>{plural(backers, 'backer')}</span>
          <span style={{ color: T.muted }}>{status === STATUS.Active ? timeLeft(campaign.deadline, nowSec) : 'Ended'}</span>
        </p>
        {myPledge > 0n && <p className="mt-1 text-sm font-semibold" style={{ color: T.ok }}>You pledged <Num>{usd(myPledge)}</Num> USDC</p>}
      </a>
    </li>
  )
}
