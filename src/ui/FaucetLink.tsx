import { c } from '@/escrow/theme'

export const FAUCET_URL = 'https://faucet.circle.com'

/** A link to Circle's public testnet faucet. Visitors outside Arc Studio have no sidebar button, so this is how they get testnet USDC. */
export function FaucetLink({ children = "Get testnet USDC from Circle's faucet" }: { children?: string }) {
  return (
    <a href={FAUCET_URL} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-2" style={{ color: c.accent }}>
      {children}
    </a>
  )
}
