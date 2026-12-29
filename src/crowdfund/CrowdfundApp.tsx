import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAccount, useReadContract, useReadContracts, useSwitchChain } from 'wagmi'
import { buildAddressExplorerUrl } from '@/onchain-facts'
import { CHAIN_ID, ZERO } from '@/escrowTypes'
import { CROWDFUND_ABI } from '@/crowdfundAbi'
import { useNow } from '@/bounty/useNow'
import { CROWDFUND_ADDRESS, STATUS } from './crowdfundTypes'
import type { Campaign } from './crowdfundTypes'
import { AddrLink, Btn, T, WalletButton, sans } from './cf'
import { Ledger, backersByCampaign, buildRows, useCrowdfundEvents } from './ledger'
import { CampaignRow, campaignHref } from './CampaignRow'
import { CampaignPage } from './CampaignPage'
import { StartCampaignForm } from './StartCampaignForm'

type Tab = 'campaigns' | 'start' | 'mine' | 'history'
const TABS: { id: Tab; label: string }[] = [
  { id: 'campaigns', label: 'Campaigns' }, { id: 'start', label: 'Start' },
  { id: 'mine', label: 'My activity' }, { id: 'history', label: 'History' },
]
const LIST_PATH = '/?app=crowdfund'

function idFromUrl(): bigint | null {
  const v = new URLSearchParams(window.location.search).get('campaign')
  return v !== null && /^\d{1,9}$/.test(v) ? BigInt(v) : null
}

function TestToggle({ count, on, onChange }: { count: number; on: boolean; onChange: (v: boolean) => void }) {
  if (count === 0) return null
  return (
    <label className="mb-4 inline-flex min-h-11 items-center gap-2 text-[15px]" style={{ color: T.muted }}>
      <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} className="size-4" />
      Include {count} {count === 1 ? 'campaign' : 'campaigns'} made by automated test runs
    </label>
  )
}

export default function CrowdfundApp() {
  const nowSec = useNow()
  const events = useCrowdfundEvents()
  const rows = useMemo(() => buildRows(events.data), [events.data])
  const backers = useMemo(() => backersByCampaign(events.data), [events.data])
  const { address, chainId, isConnected } = useAccount()
  const { switchChain } = useSwitchChain()
  const [tab, setTab] = useState<Tab>('campaigns')
  const [openOnly, setOpenOnly] = useState(true)
  const [selected, setSelected] = useState<bigint | null>(idFromUrl)
  const [showTests, setShowTests] = useState(false)
  const wrongChain = isConnected && chainId !== CHAIN_ID

  const { data: count, refetch: refetchCount, isLoading } = useReadContract({
    address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI, functionName: 'campaignCount', chainId: CHAIN_ID,
    query: { refetchInterval: 15000 },
  })
  const ids = useMemo(() => Array.from({ length: Number(count ?? 0n) }, (_, i) => BigInt(i)), [count])
  const contracts = useMemo(() => ids.flatMap((id) => [
    { address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI, functionName: 'getCampaign', args: [id], chainId: CHAIN_ID } as const,
    { address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI, functionName: 'statusOf', args: [id], chainId: CHAIN_ID } as const,
    { address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI, functionName: 'pledgeOf', args: [id, address ?? ZERO], chainId: CHAIN_ID } as const,
  ]), [ids, address])
  const { data: res, refetch: refetchAll } = useReadContracts({ contracts, query: { enabled: ids.length > 0, refetchInterval: 15000 } })
  const refresh = useCallback(() => { void refetchCount(); void refetchAll() }, [refetchCount, refetchAll])

  const items = ids.flatMap((_, i) => {
    const a = res?.[i * 3]; const s = res?.[i * 3 + 1]; const p = res?.[i * 3 + 2]
    if (!a || a.status !== 'success' || !s || s.status !== 'success') return []
    return [{ campaign: a.result as Campaign, status: Number(s.result), pledge: p && p.status === 'success' ? (p.result as bigint) : 0n }]
  }).reverse()

  const meL = address?.toLowerCase()
  // Campaigns made by the automated browser tests are hidden unless asked for, so a visitor sees real content first.
  const isTest = (title: string) => title.startsWith('E2E ')
  const testCount = items.filter((i) => isTest(i.campaign.title)).length
  const visible = showTests ? items : items.filter((i) => !isTest(i.campaign.title))
  const open = visible.filter((i) => i.status === STATUS.Active)
  const shown = openOnly ? open : visible
  const mine = items.filter((i) => i.campaign.creator.toLowerCase() === meL || i.pledge > 0n)
  const visibleRows = showTests ? rows : rows.filter((r) => !isTest(items.find((i) => i.campaign.id === r.id)?.campaign.title ?? ''))
  const titleOf = (id: bigint) => items.find((i) => i.campaign.id === id)?.campaign.title ?? `Campaign ${id.toString()}`
  const current = selected === null ? undefined : items.find((i) => i.campaign.id === selected)

  const goList = useCallback((next: Tab) => {
    setTab(next); setSelected(null)
    if (window.location.search.includes('campaign=')) window.history.pushState(null, '', LIST_PATH)
    window.scrollTo({ top: 0 })
  }, [])
  const openCampaign = (id: bigint) => { setSelected(id); window.history.pushState(null, '', campaignHref(id)); window.scrollTo({ top: 0 }) }
  useEffect(() => {
    const onPop = () => setSelected(idFromUrl())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  useEffect(() => { document.title = current ? `${current.campaign.title} | Crowdfund on Arc Testnet` : 'Crowdfund on Arc Testnet' }, [current])

  const onCreated = useCallback(() => { refresh(); goList('campaigns'); setOpenOnly(true) }, [refresh, goList])
  const list = (rowsIn: typeof items) => (
    <ul>
      {rowsIn.map((i) => (
        <CampaignRow key={i.campaign.id.toString()} campaign={i.campaign} status={i.status} backers={backers.get(i.campaign.id.toString()) ?? 0} myPledge={i.pledge} nowSec={nowSec} onOpen={() => openCampaign(i.campaign.id)} />
      ))}
    </ul>
  )
  const startBtn = <Btn onClick={() => goList('start')}>Start a campaign</Btn>

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6" style={{ fontFamily: sans, color: T.ink }}>
      <header className="flex flex-wrap items-center justify-between gap-3 py-5">
        <div>
          <h1 className="text-2xl font-bold">Crowdfund</h1>
          <p className="text-[15px]" style={{ color: T.muted }}>USDC campaigns on Arc Testnet</p>
        </div>
        <WalletButton />
      </header>

      <nav aria-label="Sections" className="flex gap-1 overflow-x-auto border-b" style={{ borderColor: T.line }}>
        {TABS.map((t) => {
          const on = tab === t.id && !current
          return (
            <button key={t.id} onClick={() => goList(t.id)} aria-current={on ? 'page' : undefined}
              className="cf-tab -mb-px min-h-11 shrink-0 border-b-2 px-3 text-[15px] font-semibold"
              style={{ borderColor: on ? T.accent : 'transparent', color: on ? T.ink : T.muted }}>{t.label}</button>
          )
        })}
      </nav>

      <main className="pt-8">
        {wrongChain && (
          <div role="alert" className="mb-6 flex flex-wrap items-center gap-3 rounded-md border px-4 py-3" style={{ background: T.warnBg, borderColor: '#D9B77A', color: T.warnInk }}>
            <p className="text-[15px] font-semibold">Your wallet is on another network.</p>
            <Btn tone="plain" onClick={() => switchChain({ chainId: CHAIN_ID })}>Switch to Arc Testnet</Btn>
          </div>
        )}

        {current ? (
          <CampaignPage campaign={current.campaign} status={current.status} myPledge={current.pledge} me={address} backers={backers.get(current.campaign.id.toString()) ?? 0}
            nowSec={nowSec} rows={rows.filter((r) => r.id === current.campaign.id)} ledgerLoading={events.isLoading} onBack={() => goList('campaigns')} onChanged={refresh} />
        ) : selected !== null && !isLoading ? (
          <p style={{ color: T.muted }}>There is no campaign number {selected.toString()}. <button className="cf-link font-semibold" style={{ color: T.accent }} onClick={() => goList('campaigns')}>See all campaigns</button></p>
        ) : tab === 'start' ? (
          <StartCampaignForm onCreated={onCreated} />
        ) : tab === 'history' ? (
          <section aria-labelledby="hist-h">
            <h2 id="hist-h" className="mb-1 text-2xl font-bold">History</h2>
            <p className="mb-5 max-w-[65ch] text-[17px]" style={{ color: T.muted }}>Everything that has happened in this contract, newest first. Each line links to the transaction.</p>
            <TestToggle count={testCount} on={showTests} onChange={setShowTests} />
            <Ledger rows={visibleRows} titleOf={titleOf} loading={events.isLoading} failed={events.isError} />
          </section>
        ) : tab === 'mine' ? (
          <section aria-labelledby="mine-h">
            <h2 id="mine-h" className="mb-3 text-2xl font-bold">My activity</h2>
            {!isConnected ? <div className="space-y-3"><p style={{ color: T.muted }}>Connect a wallet to see the campaigns you started or backed.</p><WalletButton /></div>
              : mine.length === 0 ? <div className="space-y-3"><p style={{ color: T.muted }}>You have not started or backed a campaign yet.</p>{startBtn}</div>
                : list(mine)}
          </section>
        ) : (
          <>
            <section aria-labelledby="intro-h" className="max-w-2xl">
              <h2 id="intro-h" className="text-3xl font-bold leading-tight text-balance">Back an idea. If it falls short, you get your USDC back.</h2>
              <p className="mt-3 text-[17px] leading-relaxed" style={{ color: T.muted }}>Every campaign has a goal and a deadline. The money stays in a contract until the deadline. Reach the goal and it goes to the campaign wallet. Miss it and each backer takes their own pledge back.</p>
              <div className="mt-5">{startBtn}</div>
            </section>

            <section aria-labelledby="list-h" className="mt-12">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b pb-2" style={{ borderColor: T.line }}>
                <h2 id="list-h" className="text-xl font-bold">{openOnly ? `Open campaigns (${open.length})` : `All campaigns (${visible.length})`}</h2>
                <div className="flex gap-1" role="group" aria-label="Which campaigns to show">
                  {[['Open', true], ['All', false]].map(([label, v]) => (
                    <button key={String(label)} aria-pressed={openOnly === v} onClick={() => setOpenOnly(v as boolean)} className="cf-btn min-h-11 rounded-md px-3 text-[15px] font-semibold"
                      style={{ background: openOnly === v ? T.ink : 'transparent', color: openOnly === v ? '#fff' : T.muted }}>{String(label)}</button>
                  ))}
                </div>
              </div>
              {isLoading ? <p className="py-6" style={{ color: T.muted }}>Loading campaigns from Arc Testnet.</p>
                : shown.length === 0 ? (
                  <div className="space-y-3 py-6">
                    <p style={{ color: T.muted }}>{visible.length === 0 ? 'No campaign has been started yet.' : 'No campaign is open right now. Choose All to see finished ones.'}</p>
                    {startBtn}
                  </div>
                ) : list(shown)}
              {!openOnly && <TestToggle count={testCount} on={showTests} onChange={setShowTests} />}
            </section>

            <section aria-labelledby="how-h" className="mt-14 max-w-2xl">
              <h2 id="how-h" className="text-xl font-bold">How it works</h2>
              <ul className="mt-3 space-y-3 text-[17px] leading-relaxed">
                <li><strong>The creator sets the terms.</strong> A goal in USDC, a deadline, and the wallet that receives the money.</li>
                <li><strong>Backers pledge.</strong> The USDC is held by the contract, not by the creator.</li>
                <li><strong>At the deadline.</strong> If the goal is reached, anyone can send the money to the campaign wallet. If not, each backer takes their own pledge back.</li>
              </ul>
              <h2 className="mt-8 text-xl font-bold">What the contract enforces</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[17px] leading-relaxed">
                <li>There is no owner or admin, and no fee. You only pay network gas, in USDC.</li>
                <li>The creator can cancel before the deadline. That refunds every backer.</li>
                <li>Duration is from 1 hour to 90 days. A title is up to 100 characters and a story up to 1,000.</li>
                <li>It is an unaudited testnet contract. Do not treat testnet USDC as real money.</li>
              </ul>
            </section>
          </>
        )}
      </main>

      <footer className="mt-16 space-y-2 border-t pt-6 text-[15px]" style={{ borderColor: T.line, color: T.muted }}>
        <p>Contract: <AddrLink address={CROWDFUND_ADDRESS} /> (verified on the <a className="cf-link underline" style={{ color: T.accent }} href={buildAddressExplorerUrl(CHAIN_ID, CROWDFUND_ADDRESS)} target="_blank" rel="noreferrer">Arc explorer</a>) · <a className="cf-link underline" style={{ color: T.accent }} href="https://github.com/7250786402/arcstudiowork" target="_blank" rel="noreferrer">Source on GitHub</a></p>
        <p>Need test USDC? <a className="cf-link underline" style={{ color: T.accent }} href="https://faucet.circle.com" target="_blank" rel="noreferrer">Circle faucet</a>. Other apps from the same project: <a className="cf-link underline" style={{ color: T.accent }} href="/?app=bounty">Bounty Board</a>, <a className="cf-link underline" style={{ color: T.accent }} href="/?app=escrow">Escrow</a> (Beta).</p>
        <p>An independent project built with Arc Studio. It is not an official Circle or Arc product. Testnet only, no audit.</p>
      </footer>
    </div>
  )
}
