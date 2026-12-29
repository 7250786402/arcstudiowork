import { useState } from 'react'
import { Lock, Send, Trophy, X } from 'lucide-react'
import { c, display, glass } from '@/escrow/theme'
import { FaucetLink } from '@/ui/FaucetLink'

const KEY = 'bounty_guide_seen'

const STEPS = [
  { icon: Lock, title: 'Post a task', body: 'Describe the work and lock the USDC reward in the contract.' },
  { icon: Send, title: 'People send finished work', body: 'Anyone except you can submit work before the deadline.' },
  { icon: Trophy, title: 'Pick one winner', body: 'The winner is paid right away, straight from the contract.' },
]

export function BountyGuide() {
  const [hidden, setHidden] = useState(() => localStorage.getItem(KEY) === '1')
  if (hidden) return null
  const dismiss = () => {
    localStorage.setItem(KEY, '1')
    setHidden(true)
  }
  return (
    <section className="rounded-3xl p-5" style={glass.card} aria-label="How the Bounty Board works">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-balance" style={{ ...display, color: c.ink }}>How the Bounty Board works</p>
          <p className="mt-0.5 text-xs" style={{ color: c.muted }}>Three steps. The reward is locked from the start.</p>
        </div>
        <button onClick={dismiss} aria-label="Hide guide" className="btn flex size-11 items-center justify-center rounded-xl" style={glass.inner}>
          <X className="size-4" style={{ color: c.muted }} />
        </button>
      </div>
      <ol className="mt-4 space-y-3">
        {STEPS.map(({ icon: Icon, title, body }, i) => (
          <li key={title} className="flex gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-xl" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <Icon className="size-4" style={{ color: c.accent }} />
            </div>
            <div>
              <p className="text-sm font-medium" style={{ color: c.ink }}>{i + 1}. {title}</p>
              <p className="text-xs text-pretty" style={{ color: c.muted }}>{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 rounded-2xl p-3 text-xs text-pretty" style={{ ...glass.inner, color: c.muted }}>
        This runs on Arc Testnet, so there is no real money. You need a wallet on Arc Testnet and a little testnet USDC (network fees are paid in USDC too). <FaucetLink />
      </p>
    </section>
  )
}
