import { useMemo, useState } from 'react'
import { useAccount } from 'wagmi'
import { isAddress } from 'viem'
import { parseAmount } from '@/onchain-money'
import { CHAIN_ID, USDC_ADDRESS, ZERO, short, usd } from '@/escrowTypes'
import { CROWDFUND_ABI } from '@/crowdfundAbi'
import { useTxFlow } from '@/escrow/useTxFlow'
import { CROWDFUND_ADDRESS } from './crowdfundTypes'
import { Btn, Field, T, WalletButton, inputCls, inputStyle, mono } from './cf'

const GOALS = ['50', '100', '500', '1000']
const DURATIONS: ReadonlyArray<readonly [string, number]> = [
  ['1 hour (for a quick test)', 3600],
  ['1 day', 86400],
  ['3 days', 3 * 86400],
  ['7 days', 7 * 86400],
  ['14 days', 14 * 86400],
  ['30 days', 30 * 86400],
]

export function StartCampaignForm({ onCreated }: { onCreated: () => void }) {
  const { address, isConnected } = useAccount()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [goal, setGoal] = useState('100')
  const [duration, setDuration] = useState(7 * 86400)
  const [beneficiary, setBeneficiary] = useState('')

  const goalRaw = useMemo(() => {
    try { const v = parseAmount(CHAIN_ID, goal).raw; return v > 0n ? v : null } catch { return null }
  }, [goal])
  const payTo = beneficiary.trim() || address || ''
  const payToOk = isAddress(payTo) && payTo !== ZERO && BigInt(payTo) >= 0x10000n && payTo.toLowerCase() !== USDC_ADDRESS.toLowerCase()
  const titleOk = title.trim().length > 0 && title.trim().length <= 100
  const descOk = description.trim().length <= 1000
  const ready = isConnected && titleOk && descOk && goalRaw !== null && payToOk
  const missing = [!titleOk && 'a title (up to 100 characters)', !descOk && 'a shorter story (up to 1000 characters)', goalRaw === null && 'a goal above 0', !payToOk && 'a valid payout wallet'].filter((m): m is string => typeof m === 'string')

  const create = useTxFlow(onCreated, { celebrate: false })
  const submit = () => {
    if (!ready || goalRaw === null || !isAddress(payTo)) return
    void create.run((w) => w({
      address: CROWDFUND_ADDRESS, abi: CROWDFUND_ABI, functionName: 'createCampaign', chainId: CHAIN_ID,
      args: [title.trim(), description.trim(), goalRaw, BigInt(duration), payTo],
    }))
  }
  const runs = duration >= 86400 ? `${Math.round(duration / 86400)} day${duration >= 2 * 86400 ? 's' : ''}` : `${Math.round(duration / 3600)} hour`

  return (
    <section className="max-w-xl space-y-6" aria-labelledby="start-h">
      <div>
        <h2 id="start-h" className="text-2xl font-bold" style={{ color: T.ink }}>Start a campaign</h2>
        <p className="mt-1 text-[17px]" style={{ color: T.muted }}>All or nothing. If the goal is not reached by the deadline, every backer can take their USDC back.</p>
      </div>

      <Field label="Title" hint={`${title.trim().length} of 100 characters`}>
        {(id) => <input id={id} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What are you raising for?" maxLength={100} className={inputCls} style={inputStyle} />}
      </Field>
      <Field label="Story" hint="What it is for and how the money will be used.">
        {(id) => <textarea id={id} value={description} onChange={(e) => setDescription(e.target.value)} rows={5} maxLength={1000} placeholder="Tell backers what you are building" className={`${inputCls} py-2.5`} style={inputStyle} />}
      </Field>

      <Field label="Goal in USDC" hint={goalRaw ? `The campaign succeeds at ${usd(goalRaw)} USDC.` : 'Enter an amount above 0.'}>
        {(id) => (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {GOALS.map((g) => (
                <button key={g} type="button" aria-pressed={goal === g} onClick={() => setGoal(g)} className="cf-btn min-h-11 min-w-16 rounded-md border px-3 text-[15px] font-semibold"
                  style={goal === g ? { background: T.accent, color: T.onAccent, borderColor: T.accent, fontFamily: mono } : { background: T.surface, color: T.ink, borderColor: T.line, fontFamily: mono }}>{g}</button>
              ))}
            </div>
            <input id={id} value={goal} onChange={(e) => setGoal(e.target.value)} inputMode="decimal" className={inputCls} style={{ ...inputStyle, fontFamily: mono }} />
          </div>
        )}
      </Field>

      <Field label="Runs for">
        {(id) => (
          <select id={id} value={duration} onChange={(e) => setDuration(Number(e.target.value))} className={inputCls} style={inputStyle}>
            {DURATIONS.map(([label, secs]) => <option key={secs} value={secs}>{label}</option>)}
          </select>
        )}
      </Field>

      <Field label="Send the money to" hint={beneficiary.trim() && !payToOk ? 'Enter a valid wallet address.' : 'Leave empty to use your connected wallet. You can change it later.'}>
        {(id) => <input id={id} value={beneficiary} onChange={(e) => setBeneficiary(e.target.value)} placeholder={address ?? '0x...'} className={`${inputCls} text-sm`} style={{ ...inputStyle, fontFamily: mono }} />}
      </Field>

      {create.error && <p role="alert" className="text-[15px]" style={{ color: T.bad }}>{create.error}</p>}

      {isConnected && (
        <p className="text-[15px]" style={{ color: T.muted }}>
          {missing.length > 0
            ? `Still needed: ${missing.join(', ')}.`
            : `You are about to start a campaign for ${goal} USDC that runs for ${runs}. If the goal is reached, the money goes to ${short(payTo)}. If not, every backer can take their USDC back.`}
        </p>
      )}

      {!isConnected ? <WalletButton /> : (
        <Btn onClick={submit} disabled={!ready} loading={create.pending || create.confirming}>
          {create.pending ? 'Confirm in wallet' : create.confirming ? 'Creating on Arc Testnet' : 'Start campaign'}
        </Btn>
      )}
    </section>
  )
}
