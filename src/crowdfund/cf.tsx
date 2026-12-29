import { useId } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { ConnectKitButton } from 'connectkit'
import { useReadContract } from 'wagmi'
import { erc20Abi } from 'viem'
import { Loader2 } from 'lucide-react'
import { buildAddressExplorerUrl, buildTxExplorerUrl } from '@/onchain-facts'
import { CHAIN_ID, USDC_ADDRESS, short, usd } from '@/escrowTypes'
import { STATUS } from './crowdfundTypes'

/*
 * Crowdfund look: flat, one accent, data first.
 * Type: Public Sans for text. It was designed for clear public information and reads well on a projector or a shared screen.
 * The system monospace is used only for numbers, addresses and transaction links, because those are real data.
 * Colors are plain values with measured contrast (body text is at least 7:1 on white). No gradients, glow or glass.
 */
export const T = {
  bg: '#F5F6F7', surface: '#FFFFFF', ink: '#11161C', muted: '#47525E', line: '#D6DBE0', track: '#E1E5E9',
  accent: '#173B73', onAccent: '#FFFFFF', ok: '#1B6B3A', bad: '#A12B2B', warnBg: '#FBF3E4', warnInk: '#6B4300',
}
export const sans = "'Public Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
export const mono = "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace"

export const statusColor = (s: number) => (s === STATUS.Succeeded || s === STATUS.Withdrawn ? T.ok : s === STATUS.Active ? T.accent : T.muted)

export function Num({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={className} style={{ fontFamily: mono, fontVariantNumeric: 'tabular-nums' }}>{children}</span>
}

export function AddrLink({ address }: { address: string }) {
  return (
    <a href={buildAddressExplorerUrl(CHAIN_ID, address)} target="_blank" rel="noreferrer" title={address}
      className="underline decoration-transparent underline-offset-2 hover:decoration-current focus-visible:decoration-current" style={{ fontFamily: mono, color: T.accent }}>
      {short(address)}
    </a>
  )
}

export function TxLink({ hash, label = 'View' }: { hash: string; label?: string }) {
  return (
    <a href={buildTxExplorerUrl(CHAIN_ID, hash)} target="_blank" rel="noreferrer" className="underline underline-offset-2" style={{ color: T.accent }}>
      {label}<span className="sr-only"> transaction on the explorer</span>
    </a>
  )
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'primary' | 'plain' | 'danger'; loading?: boolean; block?: boolean }
export function Btn({ tone = 'primary', loading, block, disabled, children, className = '', style, ...rest }: BtnProps) {
  const look = tone === 'primary'
    ? { background: T.accent, color: T.onAccent, border: `1px solid ${T.accent}` }
    : tone === 'danger'
      ? { background: T.surface, color: T.bad, border: `1px solid ${T.bad}` }
      : { background: T.surface, color: T.ink, border: `1px solid ${T.line}` }
  return (
    <button {...rest} disabled={disabled || loading}
      className={`cf-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-[15px] font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${block ? 'w-full' : ''} ${className}`}
      style={{ ...look, ...style }}>
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}{children}
    </button>
  )
}

export function Progress({ pct, done }: { pct: number; done?: boolean }) {
  const w = Math.min(100, Math.max(0, pct))
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.floor(w)} aria-label="Funded"
      className="h-2 w-full overflow-hidden rounded-sm" style={{ background: T.track }}>
      <div className="h-full" style={{ width: `${w}%`, background: done ? T.ok : T.accent }} />
    </div>
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: (id: string) => ReactNode }) {
  const id = useId()
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[15px] font-semibold" style={{ color: T.ink }}>{label}</label>
      {children(id)}
      {hint && <p className="text-sm" style={{ color: T.muted }}>{hint}</p>}
    </div>
  )
}
export const inputCls = 'block min-h-11 w-full rounded-md border px-3 text-base outline-none'
export const inputStyle = { background: T.surface, color: T.ink, borderColor: '#8C97A3' }

/** Wallet button in the same flat style. Shows the address and the USDC balance once connected. */
export function WalletButton() {
  return (
    <ConnectKitButton.Custom>
      {({ isConnected, show, address }) => (isConnected && address ? <Connected show={show} address={address} /> : (
        <Btn tone="primary" onClick={show}>Connect wallet</Btn>
      ))}
    </ConnectKitButton.Custom>
  )
}
function Connected({ show, address }: { show?: () => void; address: `0x${string}` }) {
  const { data } = useReadContract({ address: USDC_ADDRESS, abi: erc20Abi, functionName: 'balanceOf', args: [address], chainId: CHAIN_ID, query: { refetchInterval: 20000 } })
  return (
    <button onClick={show} className="cf-btn inline-flex min-h-11 items-center gap-2.5 rounded-md border px-3 text-sm font-semibold" style={{ background: T.surface, borderColor: T.line, color: T.ink }}>
      <Num>{short(address)}</Num>
      {data !== undefined && <span style={{ color: T.muted }}><Num>{usd(data)}</Num> USDC</span>}
    </button>
  )
}
